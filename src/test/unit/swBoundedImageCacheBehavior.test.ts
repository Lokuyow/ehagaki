import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ServiceWorkerBoundedImageCache } from '../../lib/swBoundedImageCache';
import { OPAQUE_CACHE_RETENTION_MS } from '../../lib/cacheRetention';
import type { ServiceWorkerImageCachePolicy } from '../../lib/swImageCachePolicy';
import { CUSTOM_EMOJI_IMAGE_CACHE_POLICY } from '../../lib/swImageCachePolicy';
import { cacheCustomEmojiImagesBatch } from '../../lib/swCustomEmojiCacheUtils';

// Safety net for #705: these tests pin the observable retention behaviour of
// ServiceWorkerBoundedImageCache (which URLs are evicted, which entries remain)
// and record how often the metadata cache is read in full, so that a metadata
// index can replace the per-put full read without changing the results.

const MIGRATION_KEY = 'https://ehagaki.invalid/image-cache/migrated';
const metadataKey = (url: string) => 'https://ehagaki.invalid/image-cache/entry?url=' + encodeURIComponent(url);
const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;

type CacheKey = Request | string;
const keyUrl = (key: CacheKey) => typeof key === 'string' ? key : key.url;

/** An in-memory Cache with Cache API ordering (put moves the key to the end) and call counters. */
class CountingCache {
    readonly entries = new Map<string, Response>();
    readonly calls = { keys: 0, matchAll: 0, match: 0, put: 0, delete: 0 };
    /** Runs once before the next matchAll() takes its snapshot, e.g. another worker's write. */
    beforeMatchAllSnapshot?: () => Promise<void> | void;

    async keys() {
        this.calls.keys++;
        return [...this.entries.keys()].map(url => new Request(url));
    }
    async matchAll() {
        this.calls.matchAll++;
        const hook = this.beforeMatchAllSnapshot;
        this.beforeMatchAllSnapshot = undefined;
        await hook?.();
        return [...this.entries.values()].map(response => response.clone());
    }
    async match(key: CacheKey) {
        this.calls.match++;
        return this.entries.get(keyUrl(key))?.clone();
    }
    async delete(key: CacheKey) {
        this.calls.delete++;
        return this.entries.delete(keyUrl(key));
    }
    async put(key: CacheKey, response: Response) {
        this.calls.put++;
        const url = keyUrl(key);
        this.entries.delete(url);
        this.entries.set(url, response.clone());
    }
    resetCalls() {
        for (const name of Object.keys(this.calls) as Array<keyof typeof this.calls>) this.calls[name] = 0;
    }
    urls() { return [...this.entries.keys()]; }
}

const SMALL_POLICY: ServiceWorkerImageCachePolicy = {
    bodyName: 'body', metadataName: 'meta', maxEntries: 3, maxReadableBytes: 6,
    maxImageBytes: 4, maxOpaqueEntries: 1,
};

const IMAGE = 'https://images.example/';
const request = (name: string) => new Request(IMAGE + name);
const readable = (size: number) => new Response(new Uint8Array(size));
const opaque = (): Response => ({ type: 'opaque', clone: opaque }) as Response;

function setup(policy: ServiceWorkerImageCachePolicy = SMALL_POLICY) {
    const body = new CountingCache();
    const metadata = new CountingCache();
    let now = 100;
    const storage = {
        open: async (name: string) => name === policy.bodyName ? body : metadata,
        delete: async (name: string) => {
            const cache = name === policy.bodyName ? body : metadata;
            const had = cache.entries.size > 0;
            cache.entries.clear();
            return had;
        },
    } as unknown as CacheStorage;
    const createCache = () => new ServiceWorkerBoundedImageCache(storage, policy, () => true, () => now);
    const bodyNames = () => body.urls().map(url => url.slice(IMAGE.length)).sort();
    const metadataEntries = async () => {
        const result = [];
        for (const [key, response] of metadata.entries) {
            if (key === MIGRATION_KEY) continue;
            const entry = JSON.parse(await response.clone().text());
            result.push({ ...entry, url: entry.url.slice(IMAGE.length) });
        }
        return result.sort((a, b) => a.url.localeCompare(b.url));
    };
    return {
        body, metadata, storage, createCache, bodyNames, metadataEntries,
        advance: (ms: number) => { now += ms; },
        now: () => now,
    };
}

let json: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
    json = vi.spyOn(Response.prototype, 'json');
});
afterEach(() => {
    vi.restoreAllMocks();
});

/** Calls match and waits for any background work it registers (touch, reconcile). */
async function matchAndSettle(cache: ServiceWorkerBoundedImageCache, req: Request) {
    const work: Promise<unknown>[] = [];
    const response = await cache.match(req, item => work.push(item));
    await Promise.all(work);
    return response;
}

describe('bounded image cache: eviction equivalence (pinned for the metadata index)', () => {
    it('evicts the same URLs and keeps the same entries for a fixed operation sequence', async () => {
        const env = setup();
        let cache = createCacheFrom(env);
        const steps: Array<[string, string[]]> = [];
        const step = (label: string) => steps.push([label, env.bodyNames()]);

        await cache.put(request('a'), readable(2)); env.advance(1); step('put a(2)');
        await cache.put(request('b'), readable(2)); env.advance(1); step('put b(2)');
        await cache.put(request('op1'), opaque()); env.advance(1); step('put op1(opaque)');
        expect(await matchAndSettle(cache, request('a'))).toBeDefined(); env.advance(1); step('touch a');
        await cache.put(request('c'), readable(2)); env.advance(1); step('put c(2): count limit');
        await cache.put(request('op2'), opaque()); env.advance(1); step('put op2(opaque): opaque limit');
        await cache.put(request('a'), readable(3)); env.advance(1); step('replace a(3)');
        await cache.put(request('d'), readable(4)); env.advance(1); step('put d(4): byte limit');
        await expect(cache.put(request('huge'), readable(5))).rejects.toThrow(RangeError); step('reject huge(5)');
        await cache.put(request('e'), readable(0)); env.advance(1); step('put e(0)');
        env.advance(OPAQUE_CACHE_RETENTION_MS);
        await cache.put(request('f'), readable(1)); env.advance(1); step('put f(1) after opaque expiry');
        await cache.delete(request('f')); step('delete f');
        cache = createCacheFrom(env); // Service Worker restart.
        await cache.put(request('g'), readable(1)); env.advance(1); step('restart, put g(1)');
        expect(await matchAndSettle(cache, request('e'))).toBeDefined(); env.advance(1); step('touch e');
        env.advance(30 * DAY - 2);
        await cache.put(request('h'), readable(1)); env.advance(1); step('put h(1) after readable expiry');

        expect(steps).toEqual([
            ['put a(2)', ['a']],
            ['put b(2)', ['a', 'b']],
            ['put op1(opaque)', ['a', 'b', 'op1']],
            ['touch a', ['a', 'b', 'op1']],
            ['put c(2): count limit', ['a', 'c', 'op1']],
            ['put op2(opaque): opaque limit', ['a', 'c', 'op2']],
            ['replace a(3)', ['a', 'c', 'op2']],
            ['put d(4): byte limit', ['d', 'op2']],
            ['reject huge(5)', ['d', 'op2']],
            ['put e(0)', ['d', 'e', 'op2']],
            ['put f(1) after opaque expiry', ['d', 'e', 'f']],
            ['delete f', ['d', 'e']],
            ['restart, put g(1)', ['d', 'e', 'g']],
            ['touch e', ['d', 'e', 'g']],
            ['put h(1) after readable expiry', ['e', 'h']],
        ]);
        expect(await env.metadataEntries()).toEqual([
            { url: 'e', size: 0, savedAt: 108, lastAccessedAt: 86_400_111 },
            { url: 'h', size: 1, savedAt: 2_678_400_110, lastAccessedAt: 2_678_400_110 },
        ]);
    });

    it('keeps exactly the limits without evicting and evicts the least recently used one past them', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('a'), readable(2)); env.advance(1);
        await cache.put(request('b'), readable(2)); env.advance(1);
        await cache.put(request('o'), opaque()); env.advance(1);
        // Exactly maxEntries (3), maxOpaqueEntries (1) and under maxReadableBytes.
        expect(env.bodyNames()).toEqual(['a', 'b', 'o']);

        await cache.delete(request('o'));
        await cache.put(request('c'), readable(2)); env.advance(1);
        // Exactly maxReadableBytes (6) and maxEntries (3).
        expect(env.bodyNames()).toEqual(['a', 'b', 'c']);

        await matchAndSettle(cache, request('a')); env.advance(1);
        await cache.put(request('d'), readable(1)); env.advance(1);
        expect(env.bodyNames()).toEqual(['a', 'c', 'd']);
    });

    it('keeps one entry for consecutive saves of the same URL', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('a'), readable(1)); env.advance(1);
        await cache.put(request('b'), readable(1)); env.advance(1);
        for (const size of [1, 2, 3, 4]) {
            await cache.put(request('same'), readable(size)); env.advance(1);
        }
        await Promise.all([cache.put(request('same'), readable(2)), cache.put(request('same'), readable(3))]);
        expect(env.bodyNames()).toEqual(['a', 'b', 'same']);
        expect((await env.metadataEntries()).map(entry => [entry.url, entry.size])).toEqual([
            ['a', 1], ['b', 1], ['same', 3],
        ]);
        expect(await (await cache.match(request('same')))?.arrayBuffer()).toHaveProperty('byteLength', 3);
    });
});

describe('bounded image cache: edge cases', () => {
    it('writes the migration marker on the first save into an empty cache and never treats it as an entry', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('a'), readable(1));
        expect(env.metadata.entries.has(MIGRATION_KEY)).toBe(true);
        for (const name of ['b', 'c', 'd', 'e']) {
            env.advance(1);
            await cache.put(request(name), readable(1));
        }
        expect(env.metadata.entries.has(MIGRATION_KEY)).toBe(true);
        expect(env.bodyNames()).toEqual(['c', 'd', 'e']);
        expect((await env.metadataEntries()).map(entry => entry.url)).toEqual(['c', 'd', 'e']);
    });

    it('drops corrupted metadata without counting it and removes its body at the next sweep', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('valid'), readable(1));
        const corrupt: Array<[string, string]> = [
            ['not-json', '{'],
            ['wrong-key', JSON.stringify({ url: IMAGE + 'other', size: 1, savedAt: 100, lastAccessedAt: 100 })],
            ['too-large', JSON.stringify({ url: IMAGE + 'too-large', size: 5, savedAt: 100, lastAccessedAt: 100 })],
            ['negative', JSON.stringify({ url: IMAGE + 'negative', size: -1, savedAt: 100, lastAccessedAt: 100 })],
            ['no-time', JSON.stringify({ url: IMAGE + 'no-time', size: 1, savedAt: 'x', lastAccessedAt: 100 })],
        ];
        for (const [name, value] of corrupt) {
            await env.body.put(request(name), readable(1));
            await env.metadata.put(metadataKey(IMAGE + name), new Response(value));
        }
        for (const [name] of corrupt) expect(await cache.match(request(name))).toBeUndefined();

        env.advance(1);
        await cache.put(request('next'), readable(1));
        // Corrupted entries do not count toward maxEntries, so nothing valid is evicted.
        expect((await env.metadataEntries()).map(entry => entry.url)).toEqual(['next', 'valid']);

        env.advance(HOUR);
        await cache.reconcile();
        expect(env.bodyNames()).toEqual(['next', 'valid']);
    });

    it('removes metadata whose body is missing at the next sweep', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('a'), readable(1));
        await cache.put(request('b'), readable(1));
        await env.body.delete(request('a'));
        expect(await cache.match(request('a'))).toBeUndefined();
        env.advance(HOUR);
        await cache.reconcile();
        expect((await env.metadataEntries()).map(entry => entry.url)).toEqual(['b']);
    });

    it('rolls back a failed body write, drops the previous version of that URL and sweeps on the next save', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('keep'), readable(1));
        await cache.put(request('image'), readable(1));
        env.advance(1);
        vi.spyOn(env.body, 'put').mockRejectedValueOnce(new DOMException('quota', 'QuotaExceededError'));
        await expect(cache.put(request('image'), readable(2))).rejects.toThrow('quota');
        expect(env.bodyNames()).toEqual(['keep']);
        expect((await env.metadataEntries()).map(entry => entry.url)).toEqual(['keep']);
        expect(await cache.match(request('image'))).toBeUndefined();

        env.body.resetCalls();
        await cache.put(request('image'), readable(2));
        // A failed write forces the next save to run the full maintenance sweep.
        expect(env.body.calls.keys).toBe(1);
        expect(env.bodyNames()).toEqual(['image', 'keep']);
    });

    it('clears a save that was already writing and keeps a save queued after the clear', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('old'), readable(1));
        const write = env.metadata.put.bind(env.metadata);
        const held = Promise.withResolvers<void>();
        const release = Promise.withResolvers<void>();
        vi.spyOn(env.metadata, 'put').mockImplementationOnce(async (key, response) => {
            held.resolve();
            await release.promise;
            await write(key, response);
        });
        const put = cache.put(request('during-clear'), readable(1));
        await held.promise;
        const clear = cache.clear();
        // The entry being written is never served, nor is anything once the clear is queued.
        expect(await cache.match(request('during-clear'))).toBeUndefined();
        release.resolve();
        await Promise.all([put, clear]);
        expect(env.bodyNames()).toEqual([]);
        await cache.put(request('after-clear'), readable(1));
        expect(env.bodyNames()).toEqual(['after-clear']);
        expect((await env.metadataEntries()).map(entry => entry.url)).toEqual(['after-clear']);
        expect(env.metadata.entries.has(MIGRATION_KEY)).toBe(true);
        expect(await cache.match(request('old'))).toBeUndefined();
    });

    it('drops a pending touch when the same URL is saved again', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('a'), readable(1));
        env.advance(5);
        const work: Promise<unknown>[] = [];
        expect(await cache.match(request('a'), item => work.push(item))).toBeDefined();
        env.advance(5);
        await cache.put(request('a'), readable(2));
        await Promise.all(work);
        expect(await env.metadataEntries()).toEqual([{ url: 'a', size: 2, savedAt: 110, lastAccessedAt: 110 }]);
    });

    it('returns nothing for an expired entry and schedules a sweep that removes it', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('o'), opaque());
        await cache.put(request('r'), readable(1));
        env.advance(OPAQUE_CACHE_RETENTION_MS);
        expect(await matchAndSettle(cache, request('o'))).toBeUndefined();
        expect(env.bodyNames()).toEqual(['r']);
    });

    it('rebuilds its view after a Service Worker restart and enforces the limits on the next save', async () => {
        const env = setup();
        const first = createCacheFrom(env);
        for (const name of ['a', 'b', 'c']) {
            await first.put(request(name), readable(1));
            env.advance(1);
        }
        const restarted = createCacheFrom(env);
        await matchAndSettle(restarted, request('a'));
        env.advance(1);
        await restarted.put(request('d'), readable(1));
        expect(env.bodyNames()).toEqual(['a', 'c', 'd']);
    });

    it('stays within the limits when an old and a new Service Worker write the same caches', async () => {
        const env = setup();
        const oldWorker = createCacheFrom(env);
        const newWorker = createCacheFrom(env);
        await oldWorker.put(request('a'), readable(2)); env.advance(1);
        await newWorker.put(request('b'), readable(2)); env.advance(1);
        await oldWorker.put(request('c'), readable(2)); env.advance(1);
        await newWorker.put(request('d'), readable(2)); env.advance(1);
        await oldWorker.put(request('e'), opaque()); env.advance(1);
        await newWorker.put(request('f'), opaque()); env.advance(1);

        // Whatever each worker believed, a maintenance sweep restores every limit.
        env.advance(HOUR);
        await newWorker.reconcile();
        const entries = await env.metadataEntries();
        expect(entries.length).toBeLessThanOrEqual(SMALL_POLICY.maxEntries);
        expect(entries.filter(entry => entry.size === null).length).toBeLessThanOrEqual(SMALL_POLICY.maxOpaqueEntries);
        expect(entries.reduce((sum, entry) => sum + (entry.size ?? 0), 0)).toBeLessThanOrEqual(SMALL_POLICY.maxReadableBytes);
        expect(env.bodyNames()).toEqual(entries.map(entry => entry.url));

        // Neither worker serves an entry the other one evicted.
        for (const name of ['a', 'b', 'c', 'd', 'e', 'f']) {
            const kept = env.bodyNames().includes(name);
            expect(Boolean(await oldWorker.match(request(name)))).toBe(kept);
            expect(Boolean(await newWorker.match(request(name)))).toBe(kept);
        }
    });

    it('keeps valid metadata that another worker rewrites while the metadata is being listed', async () => {
        const env = setup();
        const oldWorker = createCacheFrom(env);
        const newWorker = createCacheFrom(env);
        await newWorker.put(request('a'), readable(1)); env.advance(1);
        await newWorker.put(request('b'), readable(1)); env.advance(1);
        await matchAndSettle(oldWorker, request('a')); env.advance(1);

        // Metadata order is now [migration, b, a]. The old worker rewrites "b" (as its
        // touch would) between keys() and matchAll(), so the two lists no longer line up.
        env.metadata.beforeMatchAllSnapshot = async () => {
            const key = metadataKey(IMAGE + 'b');
            await env.metadata.put(key, (await env.metadata.match(key))!);
        };
        await newWorker.put(request('c'), readable(1));
        expect((await env.metadataEntries()).map(entry => entry.url)).toEqual(['a', 'b', 'c']);
        expect(await newWorker.match(request('a'))).toBeDefined();
        expect(await newWorker.match(request('b'))).toBeDefined();
    });
});

describe('bounded image cache: metadata read counts (recorded, not targets)', () => {
    // Current values are upper bounds only: the metadata index (#705) is expected to lower them.
    it('records full metadata reads for consecutive saves into a non-empty cache', async () => {
        const policy = { ...SMALL_POLICY, maxEntries: 64, maxReadableBytes: 1024 };
        const env = setup(policy);
        const cache = createCacheFrom(env);
        const existing = 32;
        const saves = 8;
        for (let index = 0; index < existing; index++) {
            await cache.put(request('existing-' + index), readable(1));
            env.advance(1);
        }
        env.metadata.resetCalls();
        json.mockClear();

        for (let index = 0; index < saves; index++) {
            await cache.put(request('new-' + index), readable(1));
            env.advance(1);
        }
        const counts = { matchAll: env.metadata.calls.matchAll, keys: env.metadata.calls.keys, json: json.mock.calls.length };
        console.info('[#705] %d saves into %d entries:', saves, existing, counts);
        // Today: one full read per save; json() = 32 + 33 + ... + 39.
        expect(counts.matchAll).toBeLessThanOrEqual(saves);
        expect(counts.keys).toBeLessThanOrEqual(saves);
        expect(counts.json).toBeLessThanOrEqual(284);
        expect(env.bodyNames()).toHaveLength(existing + saves);
    });

    it('records full metadata reads for a 300-image custom emoji batch', async () => {
        const env = setup(CUSTOM_EMOJI_IMAGE_CACHE_POLICY);
        const cache = createCacheFrom(env, CUSTOM_EMOJI_IMAGE_CACHE_POLICY);
        const urls = Array.from({ length: 300 }, (_, index) => IMAGE + 'emoji-' + index + '.png');
        env.metadata.resetCalls();
        json.mockClear();

        const started = performance.now();
        const result = await cacheCustomEmojiImagesBatch({
            urls,
            // public/sw.js passes the bounded cache itself; wrap it for the TypeScript signature.
            cacheStorage: { open: async () => ({
                match: (req: Request) => cache.match(req),
                put: (req: Request, response: unknown) => cache.put(req, response as Response),
            }) },
            cacheName: CUSTOM_EMOJI_IMAGE_CACHE_POLICY.bodyName,
            fetchRequest: async () => new Response(new Uint8Array(4), { headers: { 'Content-Type': 'image/png' } }),
            createRequest: (url, init) => new Request(url, init),
            getBaseUrl: url => url,
            maxImageBytes: CUSTOM_EMOJI_IMAGE_CACHE_POLICY.maxImageBytes,
            cacheOpaqueImage: async () => false,
            logger: { warn: () => undefined },
        });
        const elapsed = performance.now() - started;
        const counts = { matchAll: env.metadata.calls.matchAll, keys: env.metadata.calls.keys, json: json.mock.calls.length };
        console.info('[#705] 300-image emoji batch: %s ms', elapsed.toFixed(1), counts);
        expect(result).toEqual({ success: true, cached: 300, failed: 0 });
        expect(env.body.entries.size).toBe(300);
        // Today: one initial sweep plus one full read per save; json() = 0 + 1 + ... + 299.
        expect(counts.matchAll).toBeLessThanOrEqual(301);
        expect(counts.json).toBeLessThanOrEqual(44_850);
    });
});

describe('bounded image cache: Step 2 metadata index optimization', () => {
    it('avoids full metadata scans for consecutive puts on a warm index and loads only once after restart', async () => {
        const policy = { ...SMALL_POLICY, maxEntries: 64, maxReadableBytes: 1024 };
        const env = setup(policy);
        const warm = createCacheFrom(env);
        for (let index = 0; index < 32; index++) {
            await warm.put(request('existing-' + index), readable(1));
            env.advance(1);
        }

        // Warm index: 0 full scans across 8 consecutive saves.
        env.metadata.resetCalls();
        json.mockClear();
        for (let index = 0; index < 8; index++) {
            await warm.put(request('warm-' + index), readable(1));
            env.advance(1);
        }
        expect(env.metadata.calls.matchAll).toBe(0);
        expect(env.metadata.calls.keys).toBe(0);
        expect(json.mock.calls.length).toBe(0);
        expect(env.bodyNames()).toHaveLength(40);

        // Restarted SW instance with 32 entries: loads once on initial sweep, then 0 scans.
        const envRestart = setup(policy);
        const initial = createCacheFrom(envRestart);
        for (let index = 0; index < 32; index++) {
            await initial.put(request('existing-' + index), readable(1));
            envRestart.advance(1);
        }
        const restarted = createCacheFrom(envRestart);
        envRestart.metadata.resetCalls();
        json.mockClear();
        for (let index = 0; index < 8; index++) {
            await restarted.put(request('cold-' + index), readable(1));
            envRestart.advance(1);
        }
        expect(envRestart.metadata.calls.matchAll).toBe(1);
        expect(envRestart.metadata.calls.keys).toBe(1);
        expect(json.mock.calls.length).toBe(32);
        expect(envRestart.bodyNames()).toHaveLength(40);
    });

    it('completes a 300-image custom emoji batch with 1 initial metadata scan and 0 Response.json calls', async () => {
        const env = setup(CUSTOM_EMOJI_IMAGE_CACHE_POLICY);
        const cache = createCacheFrom(env, CUSTOM_EMOJI_IMAGE_CACHE_POLICY);
        const urls = Array.from({ length: 300 }, (_, index) => IMAGE + 'batch-' + index + '.png');
        env.metadata.resetCalls();
        json.mockClear();

        const result = await cacheCustomEmojiImagesBatch({
            urls,
            cacheStorage: { open: async () => ({
                match: (req: Request) => cache.match(req),
                put: (req: Request, response: unknown) => cache.put(req, response as Response),
            }) },
            cacheName: CUSTOM_EMOJI_IMAGE_CACHE_POLICY.bodyName,
            fetchRequest: async () => new Response(new Uint8Array(4), { headers: { 'Content-Type': 'image/png' } }),
            createRequest: (url, init) => new Request(url, init),
            getBaseUrl: url => url,
            maxImageBytes: CUSTOM_EMOJI_IMAGE_CACHE_POLICY.maxImageBytes,
            cacheOpaqueImage: async () => false,
            logger: { warn: () => undefined },
        });

        expect(result).toEqual({ success: true, cached: 300, failed: 0 });
        expect(env.body.entries.size).toBe(300);
        expect(env.metadata.calls.matchAll).toBe(1);
        expect(env.metadata.calls.keys).toBe(1);
        expect(json.mock.calls.length).toBe(0);
    });

    it('keeps index in sync on touch, delete and equal-timestamp replacement without full scans', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('a'), readable(1)); env.advance(1);
        await cache.put(request('b'), readable(1)); env.advance(1);
        await cache.put(request('c'), readable(1)); env.advance(1);

        env.metadata.resetCalls();
        json.mockClear();
        await matchAndSettle(cache, request('a'));
        env.advance(1);
        await cache.put(request('d'), readable(1));
        expect(env.metadata.calls.matchAll).toBe(0);
        expect(env.metadata.calls.keys).toBe(0);
        // match() + touch() each read the single touched entry's metadata.
        expect(json.mock.calls.length).toBe(2);
        expect(env.bodyNames()).toEqual(['a', 'c', 'd']);

        await cache.delete(request('c'));
        env.advance(1);
        await cache.put(request('e'), readable(1));
        expect(env.metadata.calls.matchAll).toBe(0);
        expect(env.bodyNames()).toEqual(['a', 'd', 'e']);

        // Equal-timestamp replacement moves the key to the end just like Cache API put order.
        await cache.clear();
        await cache.put(request('x'), readable(1));
        await cache.put(request('y'), readable(1));
        await cache.put(request('z'), readable(1));
        await cache.put(request('x'), readable(1));
        await cache.put(request('w'), readable(1));
        expect(env.bodyNames()).toEqual(['w', 'x', 'z']);
    });

    it('keeps valid metadata when another worker rewrites an entry during reconcile listMetadata', async () => {
        const env = setup();
        const oldWorker = createCacheFrom(env);
        const newWorker = createCacheFrom(env);
        await newWorker.put(request('a'), readable(1)); env.advance(1);
        await newWorker.put(request('b'), readable(1)); env.advance(1);
        await matchAndSettle(oldWorker, request('a')); env.advance(HOUR);

        env.metadata.beforeMatchAllSnapshot = async () => {
            const key = metadataKey(IMAGE + 'b');
            await env.metadata.put(key, (await env.metadata.match(key))!);
        };
        await newWorker.reconcile();
        expect((await env.metadataEntries()).map(entry => entry.url)).toEqual(['a', 'b']);
        expect(await newWorker.match(request('a'))).toBeDefined();
        expect(await newWorker.match(request('b'))).toBeDefined();
    });
});

describe('bounded image cache: metadata index consistency', () => {
    it('rebuilds a stale index as soon as it serves an entry another worker saved', async () => {
        const env = setup();
        const newWorker = createCacheFrom(env);
        const oldWorker = createCacheFrom(env);
        await newWorker.put(request('a'), readable(1)); env.advance(1);
        await newWorker.put(request('b'), readable(1)); env.advance(1);
        // The old worker's waitUntil work keeps saving after the new worker built its index.
        await oldWorker.put(request('c'), readable(1)); env.advance(1);
        await oldWorker.put(request('d'), readable(1)); env.advance(1);
        expect(env.bodyNames()).toEqual(['b', 'c', 'd']);

        // The new worker's index still holds a and b only, so this save cannot see the overflow.
        await newWorker.put(request('e'), readable(1)); env.advance(1);
        expect(env.bodyNames()).toEqual(['b', 'c', 'd', 'e']);

        // Serving an entry the index does not know reveals the drift and sweeps right away.
        expect(await matchAndSettle(newWorker, request('c'))).toBeDefined();
        expect(env.bodyNames()).toEqual(['c', 'd', 'e']);
        expect((await env.metadataEntries()).map(entry => entry.url)).toEqual(['c', 'd', 'e']);

        // The rebuilt index is used again without another full read.
        env.metadata.resetCalls();
        env.advance(1);
        await newWorker.put(request('f'), readable(1));
        expect(env.metadata.calls.matchAll).toBe(0);
        expect(env.bodyNames()).toEqual(['c', 'e', 'f']);
    });

    it('does not sweep on hits that agree with the index', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('a'), readable(1)); env.advance(1);
        await cache.put(request('b'), readable(1)); env.advance(1);
        await matchAndSettle(cache, request('a')); env.advance(1);
        env.body.resetCalls();
        env.metadata.resetCalls();
        expect(await matchAndSettle(cache, request('a'))).toBeDefined();
        expect(await matchAndSettle(cache, request('b'))).toBeDefined();
        expect(env.body.calls.keys).toBe(0);
        expect(env.metadata.calls.matchAll).toBe(0);
    });

    it('discards the index after a failed touch and rebuilds it once on the next save', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('a'), readable(1)); env.advance(1);
        await cache.put(request('b'), readable(1)); env.advance(1);
        await cache.put(request('c'), readable(1)); env.advance(1);
        const match = env.metadata.match.bind(env.metadata);
        let calls = 0;
        vi.spyOn(env.metadata, 'match').mockImplementation(async key => {
            // The first call is the lookup itself, the second one the queued touch.
            if (++calls === 2) throw new DOMException('broken', 'UnknownError');
            return match(key);
        });
        expect(await matchAndSettle(cache, request('a'))).toBeDefined();
        vi.mocked(env.metadata.match).mockRestore();

        env.metadata.resetCalls();
        await cache.put(request('d'), readable(1)); env.advance(1);
        await cache.put(request('e'), readable(1)); env.advance(1);
        expect(env.metadata.calls.matchAll).toBe(1);
        // The touch was lost, so a is still the least recently used entry.
        expect(env.bodyNames()).toEqual(['c', 'd', 'e']);
    });

    it('discards the index after a failed eviction and keeps the limits on the next save', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('a'), readable(1)); env.advance(1);
        await cache.put(request('b'), readable(1)); env.advance(1);
        await cache.put(request('c'), readable(1)); env.advance(1);
        vi.spyOn(env.metadata, 'delete').mockRejectedValueOnce(new DOMException('broken', 'UnknownError'));
        await expect(cache.put(request('d'), readable(1))).rejects.toThrow('broken');
        // The body of a is gone but its metadata stayed behind.
        expect(env.bodyNames()).toEqual(['b', 'c']);

        env.metadata.resetCalls();
        await cache.put(request('e'), readable(1)); env.advance(1);
        await cache.put(request('f'), readable(1)); env.advance(1);
        expect(env.metadata.calls.matchAll).toBe(1);
        expect(env.bodyNames()).toEqual(['c', 'e', 'f']);
    });

    it('indexes adopted legacy entries so later saves evict them without another full read', async () => {
        const env = setup();
        await env.body.put(request('legacy-1'), readable(1));
        await env.body.put(request('legacy-2'), readable(1));
        const cache = createCacheFrom(env);
        env.metadata.resetCalls();
        await cache.put(request('a'), readable(1)); env.advance(1);
        expect(env.bodyNames()).toEqual(['a', 'legacy-1', 'legacy-2']);
        expect(env.metadata.entries.has(MIGRATION_KEY)).toBe(true);

        await cache.put(request('b'), readable(1)); env.advance(1);
        await cache.put(request('c'), readable(1)); env.advance(1);
        expect(env.metadata.calls.matchAll).toBe(1);
        expect(env.bodyNames()).toEqual(['a', 'b', 'c']);
    });

    it('starts from an empty index after a clear', async () => {
        const env = setup();
        const cache = createCacheFrom(env);
        await cache.put(request('a'), readable(1)); env.advance(1);
        await cache.put(request('b'), readable(1)); env.advance(1);
        await cache.clear();
        await cache.put(request('c'), readable(1)); env.advance(1);
        await cache.put(request('d'), readable(1)); env.advance(1);
        await cache.put(request('e'), readable(1)); env.advance(1);
        // Entries from before the clear must not count toward the limits.
        expect(env.bodyNames()).toEqual(['c', 'd', 'e']);
    });
});

function createCacheFrom(env: ReturnType<typeof setup>, _policy?: ServiceWorkerImageCachePolicy) {
    return env.createCache();
}
