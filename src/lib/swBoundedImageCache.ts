import { OPAQUE_CACHE_RETENTION_MS, selectCacheEvictions } from './cacheRetention';
import type { ServiceWorkerImageCachePolicy } from './swImageCachePolicy';

const READABLE_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;
const MAINTENANCE_INTERVAL_MS = 60 * 60 * 1000;
const MIGRATION_KEY = 'https://ehagaki.invalid/image-cache/migrated';

interface ImageMetadata {
    url: string;
    size: number | null;
    savedAt: number;
    lastAccessedAt: number;
}

interface CachePair {
    body: Cache;
    metadata: Cache;
}

export type RegisterImageCacheWork = (work: Promise<unknown>) => void;

interface EntryAccess {
    readers: number;
    version: number;
    writing: boolean;
}

interface PendingTouch {
    savedAt: number;
    accessedAt: number;
    work: Promise<void>;
}

function metadataKey(url: string): string {
    return 'https://ehagaki.invalid/image-cache/entry?url=' + encodeURIComponent(url);
}

function expiresAt(entry: ImageMetadata): number {
    return entry.size === null
        ? entry.savedAt + OPAQUE_CACHE_RETENTION_MS
        : entry.lastAccessedAt + READABLE_RETENTION_MS;
}

function forRetention(entry: ImageMetadata) {
    return { ...entry, expiresAt: expiresAt(entry) };
}

async function measureImage(response: Response, maxBytes: number, preserveBody: boolean): Promise<number | null> {
    if (response.type === 'opaque') return null;
    if (!response.ok) throw new TypeError('Image response is not cacheable');

    const body = preserveBody ? response.clone().body : response.body;
    const reader = body?.getReader();
    if (!reader) return 0;
    let size = 0;
    try {
        while (true) {
            const chunk = await reader.read();
            if (chunk.done) return size;
            size += chunk.value.byteLength;
            if (size > maxBytes) {
                // Cancellation can wait on another branch of the response stream.
                void reader.cancel().catch(() => undefined);
                throw new RangeError('Image exceeds the cache item limit');
            }
        }
    } finally {
        reader.releaseLock();
    }
}

/** Keeps each current image cache and its private metadata in step. */
export class ServiceWorkerBoundedImageCache {
    private queue: Promise<unknown> = Promise.resolve();
    private nextSweepAt = 0;
    private reconciliation?: Promise<void>;
    private metadataIndex: Map<string, ImageMetadata> | null = null;
    private readonly entriesInUse = new Map<string, EntryAccess>();
    private readonly pendingTouches = new Map<string, PendingTouch>();
    private clearVersion = 0;
    private clearing = false;

    constructor(
        private readonly storage: CacheStorage,
        private readonly policy: ServiceWorkerImageCachePolicy,
        private readonly isAllowedUrl: (url: string) => boolean,
        private readonly now = Date.now,
    ) {}

    private serialize<T>(operation: () => Promise<T>): Promise<T> {
        const task = this.queue.then(operation);
        this.queue = task.catch(() => undefined);
        return task;
    }

    private async open(): Promise<CachePair> {
        const [body, metadata] = await Promise.all([
            this.storage.open(this.policy.bodyName),
            this.storage.open(this.policy.metadataName),
        ]);
        return { body, metadata };
    }

    private async readMetadata(response: Response | undefined, key: string): Promise<ImageMetadata | undefined> {
        try {
            const entry: ImageMetadata | null = await response?.json() ?? null;
            if (entry && typeof entry.url === 'string' && metadataKey(entry.url) === key
                && (entry.size === null || (Number.isSafeInteger(entry.size) && entry.size >= 0
                    && entry.size <= this.policy.maxImageBytes))
                && Number.isFinite(entry.savedAt) && Number.isFinite(entry.lastAccessedAt)) return entry;
        } catch {
            // Treat unreadable metadata like a missing cache entry.
        }
    }

    private async listMetadata(cache: Cache): Promise<ImageMetadata[]> {
        const [keys, values] = await Promise.all([cache.keys(), cache.matchAll()]);
        const entries = await Promise.all(keys.map(async (key, index) => {
            if (key.url === MIGRATION_KEY) return undefined;
            // Another worker can write between keys() and matchAll(), so the lists may not line up:
            // read the key itself before treating its metadata as unusable.
            const entry = await this.readMetadata(values[index], key.url)
                ?? await this.readMetadata(await cache.match(key), key.url);
            if (!entry) await cache.delete(key);
            return entry;
        }));
        return entries.filter(entry => entry !== undefined);
    }

    private setIndexEntry(index: Map<string, ImageMetadata>, entry: ImageMetadata): void {
        // Re-inserting keeps Map iteration order aligned with Cache API put ordering.
        index.delete(entry.url);
        index.set(entry.url, entry);
    }

    private async ensureMetadataIndex(cache: Cache): Promise<Map<string, ImageMetadata>> {
        if (this.metadataIndex) return this.metadataIndex;
        const index = new Map<string, ImageMetadata>();
        for (const entry of await this.listMetadata(cache)) {
            index.set(entry.url, entry);
        }
        this.metadataIndex = index;
        return index;
    }

    private writeMetadata(cache: Cache, entry: ImageMetadata): Promise<void> {
        return cache.put(metadataKey(entry.url), new Response(JSON.stringify(entry)));
    }

    private async removePair(pair: CachePair, url: string): Promise<boolean> {
        try {
            const deleted = await pair.body.delete(url, { ignoreVary: true });
            await pair.metadata.delete(metadataKey(url));
            this.metadataIndex?.delete(url);
            return deleted;
        } catch (error) {
            this.metadataIndex = null;
            throw error;
        }
    }

    private access(url: string): EntryAccess {
        let entry = this.entriesInUse.get(url);
        if (!entry) {
            entry = { readers: 0, version: 0, writing: false };
            this.entriesInUse.set(url, entry);
        }
        return entry;
    }

    private release(url: string, entry: EntryAccess): void {
        if (!entry.readers && !entry.writing) this.entriesInUse.delete(url);
    }

    private async mutate<T>(url: string, operation: () => Promise<T>): Promise<T> {
        const entry = this.access(url);
        entry.version++;
        entry.writing = true;
        this.pendingTouches.delete(url);
        try {
            return await operation();
        } finally {
            entry.writing = false;
            this.release(url, entry);
        }
    }

    private remove(pair: CachePair, url: string): Promise<boolean> {
        return this.mutate(url, () => this.removePair(pair, url));
    }

    private withPendingAccess(entry: ImageMetadata): ImageMetadata {
        const pending = this.pendingTouches.get(entry.url);
        return pending?.savedAt === entry.savedAt
            ? { ...entry, lastAccessedAt: Math.max(entry.lastAccessedAt, pending.accessedAt) }
            : entry;
    }

    private touch(entry: ImageMetadata, now: number): Promise<void> {
        const pending = this.pendingTouches.get(entry.url);
        if (pending) {
            pending.accessedAt = Math.max(pending.accessedAt, now);
            return pending.work;
        }
        const touch: PendingTouch = { savedAt: entry.savedAt, accessedAt: now, work: this.serialize(async () => {
            if (this.pendingTouches.get(entry.url) !== touch) return;
            try {
                const cache = await this.storage.open(this.policy.metadataName);
                const key = metadataKey(entry.url);
                const current = await this.readMetadata(await cache.match(key), key);
                this.pendingTouches.delete(entry.url);
                if (!current) {
                    this.metadataIndex?.delete(entry.url);
                    return;
                }
                if (current.savedAt === touch.savedAt && touch.accessedAt > current.lastAccessedAt) {
                    const updated = { ...current, lastAccessedAt: touch.accessedAt };
                    await this.writeMetadata(cache, updated);
                    if (this.metadataIndex) this.setIndexEntry(this.metadataIndex, updated);
                } else if (this.metadataIndex) {
                    this.metadataIndex.set(entry.url, current);
                }
            } catch (error) {
                this.metadataIndex = null;
                throw error;
            } finally {
                if (this.pendingTouches.get(entry.url) === touch) this.pendingTouches.delete(entry.url);
            }
        }).catch(() => undefined) };
        this.pendingTouches.set(entry.url, touch);
        return touch.work;
    }

    async match(request: Request, registerWork?: RegisterImageCacheWork): Promise<Response | undefined> {
        const url = request.url;
        if (this.clearing || this.entriesInUse.get(url)?.writing) return undefined;

        const access = this.access(url);
        const version = access.version;
        const clearVersion = this.clearVersion;
        access.readers++;
        try {
            const pair = await this.open();
            const key = metadataKey(url);
            const [rawMetadata, response] = await Promise.all([
                pair.metadata.match(key),
                pair.body.match(request),
            ]);
            const metadata = await this.readMetadata(rawMetadata, key);
            if (access.writing || access.version !== version || this.clearVersion !== clearVersion) return undefined;
            const now = this.now();
            const entry = metadata && this.withPendingAccess(metadata);
            const corrupt = rawMetadata !== undefined && metadata === undefined;
            const expired = entry !== undefined && expiresAt(entry) <= now;
            // Another worker saved this entry after the index was built, so the index no longer
            // matches the caches and may underestimate what they hold: rebuild it soon.
            const drifted = metadata !== undefined && response !== undefined && this.metadataIndex !== null
                && this.metadataIndex.get(url)?.savedAt !== metadata.savedAt;
            if (corrupt || expired || drifted) this.nextSweepAt = 0;
            if (registerWork && now >= this.nextSweepAt) {
                registerWork(this.reconcile().catch(() => undefined));
            }
            if (!entry || expired || !response) return undefined;
            if (registerWork && now > entry.lastAccessedAt) registerWork(this.touch(entry, now));
            return response;
        } finally {
            access.readers--;
            this.release(url, access);
        }
    }

    async put(request: Request, response: Response): Promise<void> {
        const size = await measureImage(response, this.policy.maxImageBytes, true);
        await this.serialize(async () => {
            const pair = await this.open();
            await this.sweepIfDue(pair);
            const now = this.now();
            const entry: ImageMetadata = { url: request.url, size, savedAt: now, lastAccessedAt: now };
            const index = await this.ensureMetadataIndex(pair.metadata);
            const existing = [];
            for (const item of index.values()) {
                if (item.url !== entry.url) existing.push(forRetention(this.withPendingAccess(item)));
            }
            for (const victim of selectCacheEvictions(existing, this.policy, now, forRetention(entry))) {
                await this.remove(pair, victim.url);
            }
            await this.mutate(entry.url, async () => {
                try {
                    await this.removePair(pair, entry.url);
                    await pair.body.put(request, response);
                    await this.writeMetadata(pair.metadata, entry);
                    this.setIndexEntry(index, entry);
                } catch (error) {
                    this.nextSweepAt = 0;
                    this.metadataIndex = null;
                    await this.removePair(pair, entry.url).catch(() => undefined);
                    throw error;
                }
            });
        });
    }

    async clear(): Promise<boolean> {
        return this.serialize(async () => {
            this.nextSweepAt = 0;
            this.clearVersion++;
            this.clearing = true;
            this.pendingTouches.clear();
            this.metadataIndex = null;
            try {
                const deleted = await this.storage.delete(this.policy.bodyName);
                await this.storage.delete(this.policy.metadataName);
                return deleted;
            } finally {
                this.clearing = false;
            }
        });
    }

    async keys(): Promise<readonly Request[]> {
        return this.serialize(async () => {
            const pair = await this.open();
            await this.sweepIfDue(pair);
            return pair.body.keys();
        });
    }

    async delete(request: Request): Promise<boolean> {
        return this.serialize(async () => this.remove(await this.open(), request.url));
    }

    reconcile(): Promise<void> {
        this.reconciliation ??= this.serialize(async () => this.sweepIfDue(await this.open()))
            .finally(() => { this.reconciliation = undefined; });
        return this.reconciliation;
    }

    private async sweepIfDue(pair: CachePair): Promise<void> {
        const now = this.now();
        if (now < this.nextSweepAt) return;

        // Rebuild the index from Cache API on sweep so cross-worker mutations converge.
        this.metadataIndex = null;
        const bodyRequests = await pair.body.keys();
        const bodyUrls = new Set(bodyRequests.map(request => request.url));
        const entries = await this.listMetadata(pair.metadata);
        const index = new Map<string, ImageMetadata>();
        const present = [];
        for (const entry of entries) {
            if (bodyUrls.has(entry.url)) {
                index.set(entry.url, entry);
                present.push(forRetention(this.withPendingAccess(entry)));
            } else {
                await pair.metadata.delete(metadataKey(entry.url));
            }
        }
        const victims = selectCacheEvictions(present, this.policy, now);
        for (const victim of victims) {
            await this.remove(pair, victim.url);
            bodyUrls.delete(victim.url);
            index.delete(victim.url);
        }

        const managed = new Set(entries.map(entry => entry.url));
        const unmanaged = bodyRequests.filter(request => !managed.has(request.url));
        if (!await pair.metadata.match(MIGRATION_KEY)) {
            const adopted = await this.adoptLegacyEntries(pair, unmanaged, present.filter(entry => bodyUrls.has(entry.url)), now);
            for (const entry of adopted) {
                this.setIndexEntry(index, entry);
            }
            await pair.metadata.put(MIGRATION_KEY, new Response('1'));
        } else {
            for (const url of new Set(unmanaged.map(request => request.url))) {
                await this.remove(pair, url);
            }
        }
        this.metadataIndex = index;
        this.nextSweepAt = now + MAINTENANCE_INTERVAL_MS;
    }

    private async adoptLegacyEntries(
        pair: CachePair,
        requests: Request[],
        retained: Array<ReturnType<typeof forRetention>>,
        now: number,
    ): Promise<ImageMetadata[]> {
        const variants = new Map<string, Request[]>();
        for (const request of requests.reverse()) {
            const group = variants.get(request.url) ?? [];
            group.push(request);
            variants.set(request.url, group);
        }
        const adopted = [];
        for (const [url, group] of variants) {
            if (retained.length >= this.policy.maxEntries || !this.isAllowedUrl(url)) {
                await this.remove(pair, url);
                continue;
            }
            const request = group[0];
            const response = await pair.body.match(request);
            let entry: ReturnType<typeof forRetention> | undefined;
            if (response) {
                try {
                    const size = await measureImage(response, this.policy.maxImageBytes, false);
                    entry = forRetention({ url, size, savedAt: now, lastAccessedAt: now });
                } catch {
                    // Evict responses that cannot be measured safely.
                }
            }
            if (!response || !entry || selectCacheEvictions(retained, this.policy, now, entry).length > 0) {
                await this.remove(pair, url);
                continue;
            }
            retained.push(entry);
            adopted.push({ entry, request, hasVariants: group.length > 1 });
        }
        // Free space from excluded legacy entries before writing new metadata.
        const persisted: ImageMetadata[] = [];
        for (const { entry, request, hasVariants } of adopted) {
            await this.mutate(entry.url, async () => {
                if (hasVariants) {
                    const response = await pair.body.match(request);
                    await pair.body.delete(entry.url, { ignoreVary: true });
                    if (!response) return;
                    await pair.body.put(request, response);
                }
                const metadata: ImageMetadata = {
                    url: entry.url,
                    size: entry.size,
                    savedAt: entry.savedAt,
                    lastAccessedAt: entry.lastAccessedAt,
                };
                await this.writeMetadata(pair.metadata, metadata);
                persisted.push(metadata);
            });
        }
        return persisted;
    }
}
