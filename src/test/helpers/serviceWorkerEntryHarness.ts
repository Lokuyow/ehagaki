import { IDBFactory } from 'fake-indexeddb';
import { vi } from 'vitest';

// Loads the production `public/sw.js` entry (not a copy) on a fake
// ServiceWorkerGlobalScope, so Workbox routes and eHagaki listeners run
// together exactly as they are registered in the real worker.

const SERVICE_WORKER_ENTRY: string = '../../../public/sw.js';

export class MemoryCache {
    readonly entries = new Map<string, Response>();

    private key(request: RequestInfo | URL): string {
        if (typeof request === 'string') return new URL(request).href;
        return request instanceof URL ? request.href : request.url;
    }

    match = vi.fn(async (request: RequestInfo | URL) => this.entries.get(this.key(request))?.clone());
    matchAll = vi.fn(async () => [...this.entries.values()].map((response) => response.clone()));
    put = vi.fn(async (request: RequestInfo | URL, response: Response) => {
        this.entries.set(this.key(request), response.clone());
    });
    delete = vi.fn(async (request: RequestInfo | URL) => this.entries.delete(this.key(request)));
    keys = vi.fn(async () => [...this.entries.keys()].map((url) => new Request(url)));
}

export class MemoryCacheStorage {
    readonly stores = new Map<string, MemoryCache>();

    open = vi.fn(async (name: string) => {
        let cache = this.stores.get(name);
        if (!cache) {
            cache = new MemoryCache();
            this.stores.set(name, cache);
        }
        return cache;
    });
    has = vi.fn(async (name: string) => this.stores.has(name));
    delete = vi.fn(async (name: string) => this.stores.delete(name));
    keys = vi.fn(async () => [...this.stores.keys()]);
    match = vi.fn(async (request: RequestInfo | URL, options?: { cacheName?: string }) => {
        const names = options?.cacheName ? [options.cacheName] : [...this.stores.keys()];
        for (const name of names) {
            const response = await this.stores.get(name)?.match(request);
            if (response) return response;
        }
        return undefined;
    });
}

export interface FakeWindowClient {
    id: string;
    url: string;
    type: 'window';
    postMessage: ReturnType<typeof vi.fn>;
    focus: ReturnType<typeof vi.fn>;
    navigate: ReturnType<typeof vi.fn>;
}

export function createFakeWindowClient(id: string, url: string): FakeWindowClient {
    const client: FakeWindowClient = {
        id,
        url,
        type: 'window',
        postMessage: vi.fn(),
        focus: vi.fn(async () => client),
        navigate: vi.fn(async () => client),
    };
    return client;
}

export interface DispatchedEvent<TEvent> {
    event: TEvent;
    waitUntil: Promise<unknown>[];
    respondWith: Promise<Response | undefined>[];
    /** Errors thrown synchronously by individual listeners (the browser reports them and continues). */
    listenerErrors: unknown[];
    /** Every promise passed to waitUntil/respondWith, settled. */
    settled: () => Promise<PromiseSettledResult<unknown>[]>;
}

export interface ServiceWorkerEntryHarness {
    scope: string;
    caches: MemoryCacheStorage;
    indexedDB: IDBFactory;
    clientList: FakeWindowClient[];
    clients: {
        matchAll: ReturnType<typeof vi.fn>;
        claim: ReturnType<typeof vi.fn>;
        openWindow: ReturnType<typeof vi.fn>;
        get: ReturnType<typeof vi.fn>;
    };
    fetch: ReturnType<typeof vi.fn>;
    skipWaiting: ReturnType<typeof vi.fn>;
    logger: Record<'log' | 'info' | 'warn' | 'error' | 'debug', ReturnType<typeof vi.fn>>;
    listenerTypes: () => string[];
    listenerCount: (type: string) => number;
    dispatch: <TEvent extends object>(type: string, init: TEvent) => DispatchedEvent<TEvent & {
        waitUntil: (promise: Promise<unknown>) => void;
        respondWith: (promise: Promise<Response | undefined> | Response) => void;
    }>;
    install: () => DispatchedEvent<object>;
    activate: () => DispatchedEvent<object>;
    fetchEvent: (request: Request, destination?: RequestDestination) => DispatchedEvent<{ request: Request }>;
    message: (init: {
        data: unknown;
        source?: unknown;
        ports?: unknown[];
    }) => DispatchedEvent<{ data: unknown; source?: unknown; ports: unknown[] }>;
}

// Stand-ins for the worker event classes that Workbox checks with instanceof.
class FakeExtendableEvent {}
class FakeFetchEvent extends FakeExtendableEvent {}

export function withDestination(request: Request, destination: RequestDestination): Request {
    Object.defineProperty(request, 'destination', { value: destination, configurable: true });
    return request;
}

export function createMessagePort() {
    return { postMessage: vi.fn() };
}

export async function loadServiceWorkerEntry({
    scope = 'https://app.example/ehagaki/',
    manifest = [],
    fetchImplementation,
}: {
    scope?: string;
    manifest?: Array<string | { url: string; revision: string | null; integrity?: string }>;
    fetchImplementation?: (request: Request) => Promise<Response>;
} = {}): Promise<ServiceWorkerEntryHarness> {
    vi.resetModules();

    const listeners = new Map<string, Array<(event: unknown) => void>>();
    const caches = new MemoryCacheStorage();
    const indexedDB = new IDBFactory();
    const clientList: FakeWindowClient[] = [];
    const clients = {
        matchAll: vi.fn(async () => [...clientList]),
        claim: vi.fn(async () => undefined),
        openWindow: vi.fn(async (url: string) => createFakeWindowClient('opened', url)),
        get: vi.fn(async (id: string) => clientList.find((client) => client.id === id)),
    };
    const fetch = vi.fn(async (input: RequestInfo | URL) => {
        const request = input instanceof Request ? input : new Request(input);
        return fetchImplementation
            ? await fetchImplementation(request)
            : new Response(`network:${request.url}`, { headers: { 'Content-Type': 'text/plain' } });
    });
    const logger = {
        log: vi.fn(),
        info: vi.fn(),
        warn: vi.fn(),
        error: vi.fn(),
        debug: vi.fn(),
    };
    const skipWaiting = vi.fn(async () => undefined);
    const location = new URL('sw.js', scope);
    const registration = { scope };

    const serviceWorkerGlobal = {
        location,
        registration,
        caches,
        indexedDB,
        clients,
        fetch,
        console: logger,
        navigator: { onLine: true },
        setTimeout: globalThis.setTimeout,
        skipWaiting,
        __WB_MANIFEST: manifest,
        addEventListener: (type: string, listener: (event: unknown) => void) => {
            listeners.set(type, [...(listeners.get(type) ?? []), listener]);
        },
    };

    // Run Workbox in its production mode, as it is in the built dist/sw.js.
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubGlobal('ExtendableEvent', FakeExtendableEvent);
    vi.stubGlobal('FetchEvent', FakeFetchEvent);
    vi.stubGlobal('self', serviceWorkerGlobal);
    // In a worker, `new Request('index.html')` resolves against sw.js; Node's does not.
    const NativeRequest = globalThis.Request;
    vi.stubGlobal('Request', class extends NativeRequest {
        constructor(input: RequestInfo | URL, init?: RequestInit) {
            super(typeof input === 'string' ? new URL(input, location.href).href : input, init);
        }
    });
    vi.stubGlobal('location', location);
    vi.stubGlobal('registration', registration);
    vi.stubGlobal('caches', caches);
    vi.stubGlobal('fetch', fetch);

    // A non-literal specifier keeps the plain-JavaScript entry out of the
    // TypeScript program while Vite still resolves it relative to this file.
    await import(/* @vite-ignore */ SERVICE_WORKER_ENTRY);

    function dispatch<TEvent extends object>(type: string, init: TEvent) {
        const waitUntil: Promise<unknown>[] = [];
        const respondWith: Promise<Response | undefined>[] = [];
        const prototype = type === 'fetch' ? FakeFetchEvent.prototype : FakeExtendableEvent.prototype;
        const event = Object.assign(Object.setPrototypeOf(init, prototype), {
            type,
            waitUntil: (promise: Promise<unknown>) => {
                waitUntil.push(Promise.resolve(promise));
            },
            respondWith: (promise: Promise<Response | undefined> | Response) => {
                // A second respondWith on the same event throws InvalidStateError.
                if (respondWith.length > 0) {
                    throw new DOMException('respondWith already called', 'InvalidStateError');
                }
                respondWith.push(Promise.resolve(promise));
            },
        });
        const listenerErrors: unknown[] = [];
        for (const listener of listeners.get(type) ?? []) {
            try {
                listener(event);
            } catch (error) {
                listenerErrors.push(error);
            }
            // respondWith() sets the stop (immediate) propagation flags, so later
            // listeners never see an event that has already been answered.
            if (respondWith.length > 0) break;
        }
        return {
            event,
            waitUntil,
            respondWith,
            listenerErrors,
            settled: () => Promise.allSettled([...waitUntil, ...respondWith]),
        };
    }

    return {
        scope,
        caches,
        indexedDB,
        clientList,
        clients,
        fetch,
        skipWaiting,
        logger,
        listenerTypes: () => [...listeners.keys()],
        listenerCount: (type) => listeners.get(type)?.length ?? 0,
        dispatch,
        install: () => dispatch('install', {}),
        activate: () => dispatch('activate', {}),
        fetchEvent: (request, destination) => dispatch('fetch', {
            request: destination ? withDestination(request, destination) : request,
        }),
        message: ({ data, source = null, ports = [] }) => dispatch('message', { data, source, ports }),
    };
}
