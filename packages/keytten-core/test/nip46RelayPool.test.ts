import type { Event } from 'nostr-tools';
import type { SimplePool } from 'nostr-tools/pool';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Nip46RelayPool, NIP46_RELAY_RETRY_MS } from '../src/nip46/relayPool';

type Subscribe = Parameters<SimplePool['subscribe']>;

const RELAYS = ['wss://relay.example.com/'];
const FILTER: Subscribe[1] = { kinds: [24133], '#p': ['client'], limit: 0 };
const LOST = [{ url: RELAYS[0], reason: 'relay connection closed' }];

/** Stands in for the connections of nostr-tools. */
class FakePool {
    readonly subscriptions: { filter: Subscribe[1]; params: Subscribe[2]; close: ReturnType<typeof vi.fn> }[] = [];
    readonly destroy = vi.fn();
    subscribe(_relays: Subscribe[0], filter: Subscribe[1], params: Subscribe[2]) {
        const close = vi.fn();
        this.subscriptions.push({ filter, params, close });
        return { close };
    }
    deliver(id: string): void {
        for (const { params } of this.subscriptions) params.onevent?.({ id } as Event);
    }
    lose(): void {
        for (const { params } of this.subscriptions) params.onclose?.(LOST);
    }
}

let made: FakePool[];
const current = () => made.at(-1)!;

function create() {
    return new Nip46RelayPool(() => {
        const pool = new FakePool();
        made.push(pool);
        return pool as unknown as SimplePool;
    }, { debug: vi.fn(), warn: vi.fn() });
}

function listen(pool: Nip46RelayPool) {
    const received: string[] = [];
    const onclose = vi.fn();
    const subscription = pool.subscribe(RELAYS, FILTER, { onevent: ({ id }) => { received.push(id); }, onclose, maxWait: 300_000 });
    return { received, onclose, close: () => subscription.close() };
}

beforeEach(() => {
    vi.useFakeTimers();
    made = [];
});

afterEach(() => {
    vi.useRealTimers();
});

describe('Nip46RelayPool', () => {
    it('asks new connections for what came meanwhile, and passes each event on once', () => {
        const pool = create();
        const { received } = listen(pool);
        expect(current().subscriptions[0].filter).toEqual(FILTER);
        const old = current();

        pool.renew();
        expect(made).toHaveLength(2);
        const [{ filter, params }] = current().subscriptions;
        expect(filter).not.toHaveProperty('limit');
        expect(filter).toMatchObject({ kinds: [24133], '#p': ['client'] });
        expect(filter.since).toBeLessThan(Date.now() / 1000 - 60);
        expect(params.maxWait).toBeUndefined();

        // The old connections may still work for a moment.
        old.deliver('a');
        current().deliver('a');
        current().deliver('b');
        expect(received).toEqual(['a', 'b']);
        expect(old.destroy).not.toHaveBeenCalled();
        vi.advanceTimersByTime(5_000);
        expect(old.destroy).toHaveBeenCalledOnce();
        expect(vi.getTimerCount()).toBe(0);
    });

    it('remembers a limited number of the events it passed on', () => {
        const pool = create();
        const { received } = listen(pool);
        for (let i = 0; i <= 1000; i++) current().deliver(`event-${i}`);
        current().deliver('event-1000');
        expect(received).toHaveLength(1001);
        current().deliver('event-0');
        expect(received).toHaveLength(1002);
    });

    it('tries again while an answer is expected, and then says that it is over', () => {
        const pool = create();
        const owner = { isWaiting: () => true, onReconnect: vi.fn(), onGivenUp: vi.fn() };
        pool.handOver(owner);
        const { onclose } = listen(pool);
        for (const wait of NIP46_RELAY_RETRY_MS) {
            current().lose();
            expect(onclose).not.toHaveBeenCalled();
            vi.advanceTimersByTime(wait);
        }
        expect(made).toHaveLength(NIP46_RELAY_RETRY_MS.length + 1);
        current().lose();
        expect(owner.onReconnect).toHaveBeenCalledTimes(NIP46_RELAY_RETRY_MS.length);
        expect(owner.onGivenUp).toHaveBeenCalledOnce();
        expect(onclose).toHaveBeenCalledExactlyOnceWith(LOST);
    });

    it('starts the attempts over after connections that lasted, and when the page is back', () => {
        const pool = create();
        const { onclose } = listen(pool);
        for (let round = 0; round < NIP46_RELAY_RETRY_MS.length * 2; round += 1) {
            vi.advanceTimersByTime(30_000);
            current().lose();
            vi.advanceTimersByTime(NIP46_RELAY_RETRY_MS[0]);
        }
        for (let round = 0; round < NIP46_RELAY_RETRY_MS.length * 2; round += 1) {
            current().lose();
            pool.renew();
        }
        expect(onclose).not.toHaveBeenCalled();
    });

    it('lets go of the connections when no answer is expected', () => {
        const pool = create();
        const onReconnect = vi.fn();
        pool.handOver({ isWaiting: () => false, onReconnect, onGivenUp: vi.fn() });
        const first = listen(pool);
        current().lose();
        expect(first.onclose).toHaveBeenCalledExactlyOnceWith(LOST);

        const second = listen(pool);
        const old = current();
        pool.renew();
        expect(second.onclose).toHaveBeenCalledOnce();
        expect(old.destroy).toHaveBeenCalledOnce();
        expect(current().subscriptions).toEqual([]);
        expect(onReconnect).not.toHaveBeenCalled();
        // Destroying them says so again, to nobody.
        old.lose();
        expect(second.onclose).toHaveBeenCalledOnce();
        expect(vi.getTimerCount()).toBe(0);
    });

    it('does nothing while the first connections are being made, nor after its end', () => {
        const pool = create();
        pool.renew();
        expect(made).toHaveLength(1);

        const { onclose } = listen(pool);
        pool.renew();
        current().lose();
        pool.destroy();
        expect(made.map(({ destroy }) => destroy.mock.calls.length)).toEqual([1, 1]);
        expect(onclose).toHaveBeenCalledOnce();
        expect(vi.getTimerCount()).toBe(0);
        pool.renew();
        expect(made).toHaveLength(2);
    });

    it('closes a subscription on the connections it has now', () => {
        const pool = create();
        const { received, close } = listen(pool);
        const old = current();
        pool.renew();
        close();
        close();
        expect(current().subscriptions[0].close).toHaveBeenCalledOnce();
        old.deliver('late');
        expect(received).toEqual([]);
        pool.destroy();
    });
});
