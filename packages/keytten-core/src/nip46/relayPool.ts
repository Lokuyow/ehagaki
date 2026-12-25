/**
 * The relay connections of one connection to a remote signer. Everything that
 * listens for the signer does it through here, so an answer is not lost with
 * the WebSocket it was expected on: a phone drops the page's WebSockets while
 * the user approves in the signer app.
 */
import type { SimplePool } from 'nostr-tools/pool';
import type { LoginLogger } from '../logger';

type SubscribeParams = Parameters<SimplePool['subscribe']>[2];
type CloseReasons = Parameters<NonNullable<SubscribeParams['onclose']>>[0];

interface KeptSubscription {
    relays: string[];
    filter: Parameters<SimplePool['subscribe']>[1];
    params: SubscribeParams;
    closer?: ReturnType<SimplePool['subscribe']>;
    /** Events already passed on: old and new connections can bring the same one. */
    seen: Set<string>;
    openedAt: number;
    /** Its relays are gone, and the subscriber has not been told yet. */
    lost: CloseReasons | null;
    closed: boolean;
}

/** How long to wait before each new attempt after the connections were lost. */
export const NIP46_RELAY_RETRY_MS: readonly number[] = [500, 1000, 2000, 5000, 10000];
/** Connections that lasted this long were good, so the next loss starts a new round of attempts. */
const LASTING_CONNECTION_MS = 30_000;
/** Old connections stay this long beside the new ones, in case the answer is on its way on them. */
const OVERLAP_MS = 5_000;
/**
 * How far back to ask for answers that came while nothing was connected.
 * Relays keep NIP-46's ephemeral events for minutes, if at all; the rest is
 * for a clock that differs.
 */
const CATCH_UP_SECONDS = 15 * 60;

/** How many events to remember: enough for two connections that bring the same ones, without growing for good. */
const MAX_SEEN_EVENTS = 1000;

/** The established session that a pool belongs to. */
export interface Nip46PoolOwner {
    /** Whether a request is open. */
    isWaiting(): boolean;
    /** The connections were made again while a request was open. */
    onReconnect(): void;
    /** The relays stay away although a request is open. */
    onGivenUp(): void;
}

/** During a login, an answer is always expected, and each step has its own time limit. */
const LOGIN: Nip46PoolOwner = { isWaiting: () => true, onReconnect() {}, onGivenUp() {} };

export class Nip46RelayPool {
    private pool: SimplePool;
    private readonly subscriptions = new Set<KeptSubscription>();
    private readonly replaced = new Map<SimplePool, ReturnType<typeof setTimeout>>();
    private retryTimer: ReturnType<typeof setTimeout> | null = null;
    private attempts = 0;
    private owner = LOGIN;
    private destroyed = false;

    constructor(
        private readonly createPool: () => SimplePool,
        private readonly logger: Pick<LoginLogger, 'debug' | 'warn'>,
        private readonly onDestroy: () => void = () => {},
    ) {
        this.pool = createPool();
    }

    /** The login that made the pool has become a session. */
    handOver(owner: Nip46PoolOwner): void {
        this.owner = owner;
    }

    ensureRelay(...args: Parameters<SimplePool['ensureRelay']>): ReturnType<SimplePool['ensureRelay']> {
        return this.pool.ensureRelay(...args);
    }

    publish(...args: Parameters<SimplePool['publish']>): ReturnType<SimplePool['publish']> {
        return this.pool.publish(...args);
    }

    subscribe(...[relays, filter, params]: Parameters<SimplePool['subscribe']>): ReturnType<SimplePool['subscribe']> {
        const kept: KeptSubscription = {
            relays, filter, params, seen: new Set(), openedAt: 0, lost: null, closed: false,
        };
        this.subscriptions.add(kept);
        this.open(kept, filter, params);
        return {
            close: (reason) => {
                if (kept.closed) return;
                kept.closed = true;
                this.subscriptions.delete(kept);
                kept.closer?.close(reason);
            },
        };
    }

    private open(kept: KeptSubscription, filter: KeptSubscription['filter'], params: SubscribeParams): void {
        const { pool } = this;
        kept.lost = null;
        kept.openedAt = Date.now();
        kept.closer = pool.subscribe(kept.relays, filter, {
            ...params,
            onevent: (event) => {
                if (kept.closed || kept.seen.has(event.id)) return;
                kept.seen.add(event.id);
                // A Set keeps the order, so this is the oldest.
                if (kept.seen.size > MAX_SEEN_EVENTS) kept.seen.delete(kept.seen.values().next().value!);
                return kept.params.onevent?.(event);
            },
            onclose: (reasons) => {
                // A replaced connection says nothing about the current one.
                if (pool !== this.pool) return;
                return this.handleClose(kept, reasons);
            },
        });
    }

    private handleClose(kept: KeptSubscription, reasons: CloseReasons): void {
        if (kept.closed || this.destroyed || !this.owner.isWaiting()) return this.tellClosed(kept, reasons);
        kept.lost = reasons;
        if (Date.now() - kept.openedAt >= LASTING_CONNECTION_MS) this.attempts = 0;
        if (this.retryTimer !== null) return;

        const wait = NIP46_RELAY_RETRY_MS[this.attempts];
        if (wait === undefined) {
            this.logger.warn('[NIP-46] relay connections lost', { attempts: this.attempts });
            this.attempts = 0;
            this.owner.onGivenUp();
            for (const lost of [...this.subscriptions]) {
                if (lost.lost) this.tellClosed(lost, lost.lost);
            }
            return;
        }
        this.attempts += 1;
        this.retryTimer = setTimeout(() => {
            this.retryTimer = null;
            this.reconnect();
        }, wait);
    }

    private tellClosed(kept: KeptSubscription, reasons: CloseReasons): void {
        kept.closed = true;
        this.subscriptions.delete(kept);
        return kept.params.onclose?.(reasons);
    }

    /**
     * For a page that was in the background, where connections die without a
     * sign. While an answer is expected, it connects again and asks for what
     * came meanwhile. Otherwise it lets go of the connections, and the next
     * request makes new ones.
     */
    renew(): void {
        // Without a subscription, the first connections are still being made.
        if (this.destroyed || (this.subscriptions.size === 0 && this.owner.isWaiting())) return;
        this.attempts = 0;
        this.reconnect();
    }

    private reconnect(): void {
        if (this.destroyed) return;
        this.clearRetry();
        const waiting = this.owner.isWaiting();
        const previous = this.pool;
        this.pool = this.createPool();
        this.logger.debug('[NIP-46] relay connections renewed', { waiting, subscriptions: this.subscriptions.size });
        if (!waiting) {
            for (const kept of [...this.subscriptions]) this.tellClosed(kept, []);
            previous.destroy();
            return;
        }
        this.replaced.set(previous, setTimeout(() => {
            this.replaced.delete(previous);
            previous.destroy();
        }, OVERLAP_MS));
        for (const kept of this.subscriptions) {
            // Not `limit: 0`, which asks for new events only.
            const { limit: _limit, ...filter } = kept.filter;
            this.open(
                kept,
                { ...filter, since: Math.floor(Date.now() / 1000) - CATCH_UP_SECONDS },
                // `maxWait` would also be the time to connect.
                { ...kept.params, maxWait: undefined },
            );
        }
        this.owner.onReconnect();
    }

    private clearRetry(): void {
        if (this.retryTimer !== null) clearTimeout(this.retryTimer);
        this.retryTimer = null;
    }

    destroy(): void {
        if (this.destroyed) return;
        this.destroyed = true;
        this.onDestroy();
        this.clearRetry();
        for (const [pool, timer] of this.replaced) {
            clearTimeout(timer);
            pool.destroy();
        }
        this.replaced.clear();
        this.pool.destroy();
        // The pool tells the others itself.
        for (const kept of [...this.subscriptions]) {
            if (kept.lost) this.tellClosed(kept, kept.lost);
        }
    }
}
