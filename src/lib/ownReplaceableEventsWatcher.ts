import { createRxBackwardReq, type RxNostr } from "rx-nostr";
import type { LazyFilter } from "rx-nostr";
import { getAppStorage } from "./appStorage";
import { STORAGE_KEYS } from "./constants";
import { useRelayQuery, type RelayQuerySummary } from "./relay/query";
import { verifyRelatedEvent } from "./relatedEventVerification";
import type { NostrEvent } from "./types";

/**
 * How often the account's own replaceable lists are checked while the app is used.
 * A check without changes costs one REQ and an EOSE per relay.
 */
export const OWN_REPLACEABLE_CHECK_INTERVAL_MS = 12 * 60 * 60 * 1_000;
/** A failed check (offline, every relay timed out) is retried on a later resume after this delay. */
export const OWN_REPLACEABLE_RETRY_INTERVAL_MS = 5 * 60 * 1_000;
/** Covers clock skew and late-propagating events for targets that only have the last check time. */
export const OWN_REPLACEABLE_CHECK_OVERLAP_SECONDS = 10 * 60;
/** Events dated further ahead are ignored so they cannot push `since` into the future. */
const FUTURE_TOLERANCE_SECONDS = 10 * 60;

export interface OwnReplaceableTarget {
    /** Stable key for the persisted "already handled" timestamp. */
    id: string;
    kinds: readonly number[];
    /** created_at of the locally stored event, when the owner records it. */
    getKnownCreatedAt?: () => Promise<number | undefined>;
    /**
     * Without a known or handled created_at, ask for the current event instead of
     * only those after the last check. For small single events (kind 0, 10002) so
     * that changes made before the first check are still found.
     */
    fetchWithoutBaseline?: boolean;
    /**
     * Receives the newest verified event newer than what was handled and updates
     * the owner, either by applying it or by running the owner's remote refresh.
     * Resolves true when the update completed; otherwise the next check retries.
     */
    refresh: (event: NostrEvent) => Promise<boolean>;
}

export type OwnReplaceableCheckResult = "skipped" | "checked" | "failed";

interface CheckState {
    /** Last successful check, in milliseconds. */
    checkedAt?: number;
    /** created_at (seconds) of the newest event already handled, per target id. */
    seen: Record<string, number>;
}

export interface OwnReplaceableEventsWatcherOptions {
    rxNostr: RxNostr;
    pubkeyHex: string;
    signal: AbortSignal;
    targets: OwnReplaceableTarget[];
    getRelays: () => string[];
    storage?: Pick<Storage, "getItem" | "setItem">;
    now?: () => number;
    intervalMs?: number;
    retryIntervalMs?: number;
}

export function getOwnReplaceableCheckStorageKey(pubkeyHex: string): string {
    return STORAGE_KEYS.OWN_REPLACEABLE_CHECK_PREFIX + pubkeyHex;
}

function isTimestamp(value: unknown): value is number {
    return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function readState(storage: Pick<Storage, "getItem"> | undefined, key: string): CheckState {
    try {
        const raw = storage?.getItem(key);
        const parsed = raw ? JSON.parse(raw) as Partial<CheckState> : null;
        const seen: Record<string, number> = {};
        if (parsed?.seen && typeof parsed.seen === "object") {
            for (const [id, value] of Object.entries(parsed.seen)) {
                if (isTimestamp(value)) seen[id] = value;
            }
        }
        return { ...(isTimestamp(parsed?.checkedAt) ? { checkedAt: parsed.checkedAt } : {}), seen };
    } catch {
        return { seen: {} };
    }
}

function writeState(storage: Pick<Storage, "setItem"> | undefined, key: string, state: CheckState): void {
    try {
        storage?.setItem(key, JSON.stringify(state));
    } catch {
        // The next check falls back to the stored or default baseline.
    }
}

/**
 * Detects changes to the account's own replaceable events (relay list, profile,
 * follow list, emoji list) made by other clients, then delegates to the existing
 * refresh path of each changed owner. Unchanged lists are never downloaded:
 * each target asks only for events newer than what was already handled.
 */
export function createOwnReplaceableEventsWatcher(options: OwnReplaceableEventsWatcherOptions) {
    const {
        rxNostr, pubkeyHex, signal, targets, getRelays,
        storage = getAppStorage(),
        now = Date.now,
        intervalMs = OWN_REPLACEABLE_CHECK_INTERVAL_MS,
        retryIntervalMs = OWN_REPLACEABLE_RETRY_INTERVAL_MS,
    } = options;
    const storageKey = getOwnReplaceableCheckStorageKey(pubkeyHex);
    let running: Promise<OwnReplaceableCheckResult> | undefined;
    let lastAttemptAt: number | undefined;

    async function planTargets(state: CheckState) {
        const plans = await Promise.all(targets.map(async target => {
            const known = await target.getKnownCreatedAt?.().catch(() => undefined);
            const handled = [known, state.seen[target.id]].filter(isTimestamp);
            if (handled.length) return { target, since: Math.max(...handled) + 1 };
            if (target.fetchWithoutBaseline) return { target, since: undefined };
            // Without any baseline a check would download the whole current list;
            // the owner's own startup load covers that case.
            if (state.checkedAt === undefined) return null;
            return {
                target,
                since: Math.max(0, Math.floor(state.checkedAt / 1_000) - OWN_REPLACEABLE_CHECK_OVERLAP_SECONDS),
            };
        }));
        return plans.filter((plan): plan is { target: OwnReplaceableTarget; since: number | undefined } => plan !== null);
    }

    function query(relays: string[], filters: LazyFilter[]) {
        return new Promise<{ events: NostrEvent[]; summary?: RelayQuerySummary }>(resolve => {
            const events: NostrEvent[] = [];
            let summary: RelayQuerySummary | undefined;
            const request = createRxBackwardReq();
            const subscription = useRelayQuery(rxNostr, request, { on: { relays } }, {
                signal,
                quorum: false,
                onEnd: result => { summary = result; },
            }).subscribe({
                next: packet => {
                    const verified = verifyRelatedEvent(packet.event);
                    if (verified) events.push(verified.event as NostrEvent);
                },
                complete: () => resolve({ events, summary }),
                error: () => resolve({ events, summary }),
            });
            if (!subscription.closed) {
                request.emit(filters);
                request.over();
            }
        });
    }

    async function run(): Promise<OwnReplaceableCheckResult> {
        const startedAt = now();
        const state = readState(storage, storageKey);
        const relays = getRelays();
        if (!relays.length) return "skipped";
        lastAttemptAt = startedAt;

        const plans = await planTargets(state);
        if (signal.aborted) return "skipped";
        if (!plans.length) {
            writeState(storage, storageKey, { ...state, checkedAt: startedAt });
            return "checked";
        }

        const { events, summary } = await query(relays, plans.map(({ target, since }) => ({
            authors: [pubkeyHex],
            kinds: [...target.kinds],
            ...(since === undefined ? {} : { since }),
        })));
        if (signal.aborted) return "skipped";
        if (!summary?.eoseRelays.length) return "failed";

        const latestAllowed = Math.floor(startedAt / 1_000) + FUTURE_TOLERANCE_SECONDS;
        const next: CheckState = { ...state, seen: { ...state.seen } };
        let failed = false;
        for (const { target, since = 0 } of plans) {
            const newest = events.reduce<NostrEvent | undefined>((current, event) => (
                event.pubkey === pubkeyHex
                && target.kinds.includes(event.kind)
                && isTimestamp(event.created_at)
                && event.created_at >= since
                && event.created_at <= latestAllowed
                && (current === undefined || event.created_at > current.created_at)
            ) ? event : current, undefined);
            if (!newest) continue;
            const refreshed = await target.refresh(newest).catch(() => false);
            if (signal.aborted) return "skipped";
            if (refreshed) next.seen[target.id] = newest.created_at;
            else failed = true;
        }
        // Keeping the previous check time keeps a failed update inside the next
        // check's window, which may come after the retry delay instead of the interval.
        if (failed) {
            writeState(storage, storageKey, next);
            return "failed";
        }
        next.checkedAt = startedAt;
        writeState(storage, storageKey, next);
        return "checked";
    }

    /** Checks when the interval has passed since the last successful check. */
    function check(): Promise<OwnReplaceableCheckResult> {
        if (running) return running;
        if (signal.aborted) return Promise.resolve("skipped");
        const current = now();
        const { checkedAt } = readState(storage, storageKey);
        if (checkedAt !== undefined && current >= checkedAt && current - checkedAt < intervalMs) {
            return Promise.resolve("skipped");
        }
        if (lastAttemptAt !== undefined && current - lastAttemptAt < retryIntervalMs) {
            return Promise.resolve("skipped");
        }
        running = run().catch((): OwnReplaceableCheckResult => "failed").finally(() => { running = undefined; });
        return running;
    }

    /** Checks now and whenever the document becomes visible again, until the signal aborts. */
    function start(doc: Pick<Document, "addEventListener" | "removeEventListener" | "visibilityState"> | undefined =
        typeof document === "undefined" ? undefined : document): void {
        if (signal.aborted) return;
        const onVisibilityChange = () => {
            if (doc?.visibilityState === "visible") void check();
        };
        doc?.addEventListener("visibilitychange", onVisibilityChange);
        signal.addEventListener("abort", () => doc?.removeEventListener("visibilitychange", onVisibilityChange), { once: true });
        if (!doc || doc.visibilityState === "visible") void check();
    }

    return { check, start };
}
