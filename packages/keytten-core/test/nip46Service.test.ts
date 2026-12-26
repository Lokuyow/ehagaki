import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Nip46Service } from 'keytten-core/nip46Service';
import { Nip46SignerAdapter } from '../src/nip46/signerAdapter';
import {
    NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS,
    NIP46_INITIAL_RELAY_COLLECTION_WINDOW_MS,
    NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS,
    NIP46_INITIAL_READINESS_RETRY_WINDOW_MS,
    NIP46_SESSION_SAVE_WAIT_MS,
} from 'keytten-core/nip46/constants';
import { normalizeSupportedNip46FinalRelay, sanitizeNip46NostrConnectRelays } from 'keytten-core/nip46/relayUrls';
import { NIP46_DEFAULT_PERMISSIONS } from '../src/nip46/permissions';
import { NIP46_RELAY_RETRY_MS } from '../src/nip46/relayPool';
import { Nip46Error } from 'keytten-core/nip46ErrorMessages';
import { createDeviceBoundClientKeyProtection } from 'keytten-core/nip46/clientKeyProtection';
import { DECOMMISSIONED_RELAYS } from 'keytten-core/relayUrl';
import type { Nip46SessionData } from 'keytten-core/nip46/types';
import { createDeferred, expectConsoleCallsNotToContain, MockStorage, TEST_STORAGE_KEYS } from './support';

/** What a service made without `permissions` asks the remote signer for. */
const DEFAULT_PERMS = NIP46_DEFAULT_PERMISSIONS.join(',');

const TEST_USER_PUBKEY = 'b'.repeat(64);
const TEST_RECONNECT_PUBKEY = 'c'.repeat(64);
const TEST_NEW_USER_PUBKEY = 'e'.repeat(64);
const EXPECTED_NIP46_CLIENT_METADATA = {
    name: 'eHagaki',
    url: 'https://lokuyow.github.io/ehagaki/',
    image: 'https://lokuyow.github.io/ehagaki/ehagaki_icon.webp',
};

/** The loaded protocol runtime behind the facade, for checks on its internal state. */
function runtimeOf(service: Nip46Service): any {
    const runtime = (service as any).runtime;
    if (!runtime) throw new Error('The NIP-46 runtime has not been loaded');
    return runtime;
}

describe('sanitizeNip46NostrConnectRelays', () => {
    it('サービス終了 relay を Nostr Connect 候補から除外する', () => {
        expect(sanitizeNip46NostrConnectRelays([
            DECOMMISSIONED_RELAYS[0],
            'wss://relay.example.com',
        ])).toEqual(['wss://relay.example.com']);
    });
});

vi.mock('nostr-tools', () => ({
    kinds: {
        NostrConnect: 24133,
    },
    nip44: {
        getConversationKey: vi.fn(() => new Uint8Array([1, 2, 3])),
        decrypt: vi.fn(),
    },
    utils: {
        normalizeURL: vi.fn((url: string) => url),
    },
}));

// nostr-tools/nip46 をモック
vi.mock('nostr-tools/nip46', () => ({
    BunkerSigner: {
        fromBunker: vi.fn(),
    },
    parseBunkerInput: vi.fn(),
    createNostrConnectURI: vi.fn((params: {
        clientPubkey: string;
        relays: string[];
        secret: string;
        name?: string;
        url?: string;
        image?: string;
    }) => {
        const query = new URLSearchParams();
        for (const relay of params.relays) {
            query.append('relay', relay);
        }
        query.set('secret', params.secret);
        if (params.name) {
            query.set('name', params.name);
        }
        if (params.url) {
            query.set('url', params.url);
        }
        if (params.image) {
            query.set('image', params.image);
        }
        return `nostrconnect://${params.clientPubkey}?${query.toString()}`;
    }),
    BUNKER_REGEX: /^bunker:\/\/[0-9a-f]{64}\??[?\/\w:.=&%-]*$/,
}));

// nostr-tools/pool をモック
const mockPool = {
    ensureRelay: vi.fn().mockResolvedValue({}),
    subscribe: vi.fn(),
    destroy: vi.fn(),
};
vi.mock('nostr-tools/pool', () => ({
    SimplePool: vi.fn(function () {
        return mockPool;
    }),
    useWebSocketImplementation: vi.fn(),
}));

// nostr-tools/utils をモック
vi.mock('nostr-tools/utils', () => ({
    bytesToHex: vi.fn((bytes: Uint8Array) => Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('')),
    hexToBytes: vi.fn((hex: string) => new Uint8Array(hex.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16)))),
    // relayUrl imports normalizeURL from this subpath.
    normalizeURL: vi.fn((url: string) => url),
}));

// nostr-tools/pure をモック
vi.mock('nostr-tools/pure', () => ({
    generateSecretKey: vi.fn(() => new Uint8Array(32).fill(0xab)),
    getPublicKey: vi.fn(() => 'c'.repeat(64)),
}));

// --- Nip46SignerAdapter テスト ---
describe('Nip46SignerAdapter', () => {
    let mockBunkerSigner: any;
    let adapter: Nip46SignerAdapter;

    beforeEach(() => {
        mockBunkerSigner = {
            signEvent: vi.fn().mockResolvedValue({
                id: 'signed-event-id',
                sig: 'signature',
                kind: 1,
                tags: [],
                pubkey: 'user-pubkey',
                content: 'hello',
                created_at: 1000,
            }),
            getPublicKey: vi.fn().mockResolvedValue('user-pubkey'),
        };
        adapter = new Nip46SignerAdapter(mockBunkerSigner);
    });

    it('signEvent: EventParametersをEventTemplateに変換してBunkerSignerに委譲', async () => {
        const params = {
            kind: 1 as const,
            content: 'hello',
            tags: [['t', 'test']],
            created_at: 1000,
            pubkey: 'user-pubkey',
        };

        const result = await adapter.signEvent(params);

        expect(mockBunkerSigner.signEvent).toHaveBeenCalledWith({
            kind: 1,
            content: 'hello',
            tags: [['t', 'test']],
            created_at: 1000,
            pubkey: 'user-pubkey',
        });
        expect(result.id).toBe('signed-event-id');
    });

    it('signEvent: tagsとcreated_atが未指定の場合デフォルト値を使用', async () => {
        const params = {
            kind: 1 as const,
            content: 'hello',
        };

        await adapter.signEvent(params);

        const call = mockBunkerSigner.signEvent.mock.calls[0][0];
        expect(call.tags).toEqual([]);
        expect(typeof call.created_at).toBe('number');
    });

    it('limitPendingRequests: その時点の要求だけを期限で終わらせ、呼び直すと数え直す', async () => {
        vi.useFakeTimers();
        const quiet = { debug: vi.fn(), error: vi.fn() };
        adapter = new Nip46SignerAdapter(mockBunkerSigner, null, quiet);
        const sign = () => {
            mockBunkerSigner.signEvent.mockReturnValueOnce(new Promise(() => { }));
            const settled = vi.fn();
            adapter.signEvent({ kind: 1, content: '' }).then(settled, settled);
            return settled;
        };
        const first = sign();
        adapter.limitPendingRequests(1000);
        await vi.advanceTimersByTimeAsync(900);
        adapter.limitPendingRequests(1000);
        const later = sign();
        await vi.advanceTimersByTimeAsync(900);
        expect(first).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(100);
        expect(first).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ code: 'signer_closed' }));
        expect(later).not.toHaveBeenCalled();

        adapter.limitPendingRequests(1000);
        adapter.cancelPendingRequests();
        await vi.advanceTimersByTimeAsync(0);
        expect(later).toHaveBeenCalledOnce();
        expect(vi.getTimerCount()).toBe(0);
        vi.useRealTimers();
    });

    it('getPublicKey: BunkerSignerに委譲', async () => {
        const pubkey = await adapter.getPublicKey();

        expect(pubkey).toBe('user-pubkey');
        expect(mockBunkerSigner.getPublicKey).toHaveBeenCalled();
    });

    it('signEvent失敗時は元のErrorをthrowするが、Errorの詳細やイベント内容をログへ渡さない', async () => {
        const eventSecret = 'event-content-secret';
        const errorSecret = 'signer-error-secret';
        const cause = new Error(`${errorSecret}: cause`);
        Object.defineProperty(cause, 'customPayload', {
            value: eventSecret,
            enumerable: true,
        });
        const error = new Error(errorSecret);
        error.stack = `stack:${errorSecret}`;
        error.cause = cause;
        Object.defineProperty(error, 'customPayload', {
            value: { nested: eventSecret },
            enumerable: true,
        });
        (error as { cycle?: unknown }).cycle = error;
        mockBunkerSigner.signEvent.mockRejectedValueOnce(error);
        const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => { });

        try {
            await expect(adapter.signEvent({
                kind: 1,
                content: eventSecret,
                tags: [['p', eventSecret]],
                pubkey: eventSecret,
            })).rejects.toBe(error);
            expectConsoleCallsNotToContain([errorSpy], [
                eventSecret,
                errorSecret,
                `stack:${errorSecret}`,
            ]);
        } finally {
            errorSpy.mockRestore();
        }
    });
});

describe('normalizeSupportedNip46FinalRelay', () => {
    it.each([
        ['wss://relay.example.com/', 'wss://relay.example.com/'],
        ['ws://127.0.0.1:4869/', 'ws://127.0.0.1:4869/'],
        ['ws://localhost:4869/', 'ws://localhost:4869/'],
        ['ws://subdomain.localhost:4869/', 'ws://subdomain.localhost:4869/'],
        ['ws://[::1]:4869/', 'ws://[::1]:4869/'],
    ])('supports %s as a final relay candidate', (relay, expected) => {
        expect(normalizeSupportedNip46FinalRelay(relay)).toBe(expected);
    });

    it('supports IPv4-mapped IPv6 loopback as a final relay candidate', () => {
        expect(
            normalizeSupportedNip46FinalRelay(
                'ws://[::ffff:127.0.0.1]:4869/',
            ),
        ).not.toBeNull();
    });

    it.each([
        'ws://127.0.0.256:4869/',
        'ws://192.168.1.10:4869/',
        'ws://10.0.0.2:4869/',
        'ws://relay.example.com/',
        'https://relay.example.com/',
        'ws://user:pass@127.0.0.1:4869/',
        'not a relay',
    ])('rejects %s as an unsupported final relay candidate', (relay) => {
        expect(normalizeSupportedNip46FinalRelay(relay)).toBeNull();
    });

    it('終了済み relay を final relay candidate として拒否する', () => {
        expect(normalizeSupportedNip46FinalRelay(DECOMMISSIONED_RELAYS[0])).toBeNull();
    });
});

// --- Nip46Service テスト ---
describe('Nip46Service', () => {
    let service: Nip46Service;
    let mockStorage: MockStorage;

    function getNostrConnectUriRelays(uri: string): string[] {
        return new URL(uri).searchParams.getAll('relay');
    }

    function getNostrConnectUriName(uri: string): string | null {
        return new URL(uri).searchParams.get('name');
    }

    function getNostrConnectUriMetadata(uri: string) {
        const searchParams = new URL(uri).searchParams;
        return {
            name: searchParams.get('name'),
            url: searchParams.get('url'),
            image: searchParams.get('image'),
        };
    }

    afterEach(async () => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
        // Whatever the way in, nostr-tools must not give up on its own: from 2.25.3 it does so after
        // 30 seconds, which is too soon to approve a signature, unless it is told otherwise.
        const { BunkerSigner } = await import('nostr-tools/nip46');
        for (const [, , params] of vi.mocked(BunkerSigner.fromBunker).mock.calls) {
            expect(params).toMatchObject({ timeout: 0 });
        }
    });

    beforeEach(async () => {
        service = new Nip46Service({ storageKeys: TEST_STORAGE_KEYS, clientMetadata: EXPECTED_NIP46_CLIENT_METADATA });
        mockStorage = new MockStorage();
        mockPool.ensureRelay.mockReset().mockResolvedValue({});
        mockPool.subscribe.mockReset();
        mockPool.destroy.mockReset();

        const { nip44 } = await import('nostr-tools');
        vi.mocked(nip44.decrypt).mockReset();

        const { SimplePool } = await import('nostr-tools/pool');
        (SimplePool as any).mockReset().mockImplementation(function () {
            return mockPool;
        });

        const { BunkerSigner, parseBunkerInput, createNostrConnectURI } = await import('nostr-tools/nip46');
        (BunkerSigner.fromBunker as any).mockReset();
        (parseBunkerInput as any).mockReset();
        (createNostrConnectURI as any).mockClear();
    });

    async function getPendingNostrConnectHandlers() {
        await Promise.resolve();
        await Promise.resolve();
        return mockPool.subscribe.mock.calls[0][2];
    }

    async function connectService(options: {
        remoteSignerPubkey?: string;
        relays?: string[];
        secret?: string | null;
        userPubkey?: string;
        signerOverrides?: Record<string, unknown>;
    } = {}) {
        const { parseBunkerInput, BunkerSigner } = await import('nostr-tools/nip46');
        const mockBp = {
            pubkey: options.remoteSignerPubkey ?? 'a'.repeat(64),
            relays: options.relays ?? ['wss://relay.example.com'],
            secret: options.secret ?? null,
        };
        (parseBunkerInput as any).mockResolvedValue(mockBp);

        const userPubkey = options.userPubkey ?? TEST_USER_PUBKEY;
        const mockSigner = {
            sendRequest: vi.fn().mockImplementation((method: string) =>
                Promise.resolve(method === 'get_public_key' ? userPubkey : 'ack'),
            ),
            getPublicKey: vi.fn().mockResolvedValue(userPubkey),
            bp: mockBp,
            close: vi.fn().mockResolvedValue(undefined),
            ...options.signerOverrides,
        };
        (BunkerSigner.fromBunker as any).mockReturnValue(mockSigner);

        const pubkey = await service.connect(`bunker://${mockBp.pubkey}`);
        return { mockBp, mockSigner, pubkey, BunkerSigner };
    }

    async function reconnectService(options: {
        clientSecretKeyHex?: string;
        remoteSignerPubkey?: string;
        relays?: string[];
        userPubkey?: string;
        relayResolution?: 'signer-negotiated' | 'signer-confirmed-unchanged' | 'client-initial-fallback' | 'client-initial-unconfirmed';
        signerOverrides?: Record<string, unknown>;
    } = {}) {
        const { BunkerSigner } = await import('nostr-tools/nip46');
        const sessionData = {
            clientSecretKeyHex: options.clientSecretKeyHex ?? 'ab'.repeat(32),
            remoteSignerPubkey: options.remoteSignerPubkey ?? 'd'.repeat(64),
            relays: options.relays ?? ['wss://relay.test.com'],
            userPubkey: options.userPubkey ?? TEST_RECONNECT_PUBKEY,
            ...(options.relayResolution
                ? { relayResolution: options.relayResolution }
                : {}),
        };

        const mockSigner = {
            sendRequest: vi.fn().mockImplementation((method: string) =>
                Promise.resolve(method === 'get_public_key' ? sessionData.userPubkey : 'ack'),
            ),
            getPublicKey: vi.fn().mockResolvedValue(sessionData.userPubkey),
            bp: {
                pubkey: sessionData.remoteSignerPubkey,
                relays: sessionData.relays,
                secret: null,
            },
            close: vi.fn().mockResolvedValue(undefined),
            ...options.signerOverrides,
        };
        (BunkerSigner.fromBunker as any).mockReturnValue(mockSigner);

        const pubkey = await service.reconnect(sessionData);
        return { sessionData, mockSigner, pubkey, BunkerSigner };
    }

    function createMockNostrConnectSigner(options: {
        remoteSignerPubkey?: string;
        relays?: string[];
        sharedSecret?: string;
        sendRequestResult?: string;
        sendRequestError?: unknown;
        sendRequestPromise?: Promise<string>;
        getPublicKeyResult?: string;
        getPublicKeyError?: unknown;
        getPublicKeyPromise?: Promise<string>;
    } = {}) {
        const getPublicKey = options.getPublicKeyPromise
            ? vi.fn().mockReturnValue(options.getPublicKeyPromise)
            : options.getPublicKeyError !== undefined
                ? vi.fn().mockRejectedValue(options.getPublicKeyError)
                : vi.fn().mockResolvedValue(
                    options.getPublicKeyResult ?? TEST_USER_PUBKEY,
                );

        const sendRequest = vi.fn().mockImplementation((method: string) => {
            if (method === 'get_public_key') {
                return getPublicKey();
            }

            if (options.sendRequestPromise) {
                return options.sendRequestPromise;
            }
            if (options.sendRequestError !== undefined) {
                return Promise.reject(options.sendRequestError);
            }
            return Promise.resolve(
                options.sendRequestResult
                ?? JSON.stringify(options.relays ?? ['wss://relay.example.com']),
            );
        });

        return {
            sendRequest,
            getPublicKey,
            bp: {
                pubkey: options.remoteSignerPubkey ?? 'd'.repeat(64),
                relays: options.relays ?? ['wss://relay.example.com'],
                secret: options.sharedSecret ?? 'ab'.repeat(32),
            },
            close: vi.fn().mockResolvedValue(undefined),
        };
    }

    async function createPendingFallbackNostrConnect(options: {
        initialRelays?: string[];
        remoteSignerPubkey?: string;
        sendRequestResult?: string;
        sendRequestError?: unknown;
        sendRequestPromise?: Promise<string>;
        userPubkey?: string;
        interimGetPublicKeyResult?: string;
        interimGetPublicKeyError?: unknown;
        interimGetPublicKeyPromise?: Promise<string>;
        fallbackGetPublicKeyResult?: string;
        fallbackGetPublicKeyError?: unknown;
        fallbackGetPublicKeyPromise?: Promise<string>;
    } = {}) {
        const initialRelays = options.initialRelays ?? ['wss://relay.example.com'];
        const remoteSignerPubkey = options.remoteSignerPubkey ?? 'd'.repeat(64);
        const sharedSecret = 'ab'.repeat(32);
        const { nip44 } = await import('nostr-tools');
        const { BunkerSigner } = await import('nostr-tools/nip46');

        vi.mocked(nip44.decrypt).mockReturnValue(
            JSON.stringify({ result: sharedSecret }),
        );

        const closeSubscription = vi.fn();
        mockPool.subscribe.mockReturnValue({
            close: closeSubscription,
        });

        const interimSigner = createMockNostrConnectSigner({
            remoteSignerPubkey,
            relays: initialRelays,
            sharedSecret,
            sendRequestPromise: options.sendRequestPromise,
            sendRequestError: options.sendRequestError,
            sendRequestResult: options.sendRequestResult,
            getPublicKeyPromise: options.interimGetPublicKeyPromise,
            getPublicKeyError: options.interimGetPublicKeyError,
            getPublicKeyResult:
                options.interimGetPublicKeyResult
                ?? options.userPubkey
                ?? TEST_USER_PUBKEY,
        });
        const fallbackSigner = createMockNostrConnectSigner({
            remoteSignerPubkey,
            relays: initialRelays,
            sharedSecret,
            sendRequestResult: JSON.stringify(initialRelays),
            getPublicKeyPromise: options.fallbackGetPublicKeyPromise,
            getPublicKeyError: options.fallbackGetPublicKeyError,
            getPublicKeyResult:
                options.fallbackGetPublicKeyResult
                ?? options.userPubkey
                ?? TEST_USER_PUBKEY,
        });
        (BunkerSigner.fromBunker as any)
            .mockReturnValueOnce(interimSigner)
            .mockReturnValue(fallbackSigner);

        const pending = await service.startNostrConnect(initialRelays);
        const handlers = await getPendingNostrConnectHandlers();

        return {
            pending,
            handlers,
            interimSigner,
            fallbackSigner,
            closeSubscription,
            initialRelays,
            remoteSignerPubkey,
        };
    }

    async function createPendingNegotiatedFinalRelayNostrConnect(options: {
        initialRelays?: string[];
        finalRelayResponse?: unknown[];
        remoteSignerPubkey?: string;
        userPubkey?: string;
        finalSignerRelays?: string[];
        finalGetPublicKeyResult?: string;
        finalGetPublicKeyError?: unknown;
        finalGetPublicKeyPromise?: Promise<string>;
        finalSignerMocks?: ReturnType<typeof createMockNostrConnectSigner>[];
    } = {}) {
        const initialRelays = options.initialRelays ?? ['wss://relay.initial.example.com'];
        const finalRelayResponse = options.finalRelayResponse ?? [
            'wss://relay.final.example.com',
        ];
        const remoteSignerPubkey = options.remoteSignerPubkey ?? 'd'.repeat(64);
        const sharedSecret = 'ab'.repeat(32);
        const userPubkey = options.userPubkey ?? TEST_USER_PUBKEY;
        const { nip44 } = await import('nostr-tools');
        const { BunkerSigner } = await import('nostr-tools/nip46');

        vi.mocked(nip44.decrypt).mockReturnValue(
            JSON.stringify({ result: sharedSecret }),
        );

        const closeSubscription = vi.fn();
        mockPool.subscribe.mockReturnValue({
            close: closeSubscription,
        });

        const interimSigner = createMockNostrConnectSigner({
            remoteSignerPubkey,
            relays: initialRelays,
            sharedSecret,
            sendRequestResult: JSON.stringify(finalRelayResponse),
            getPublicKeyResult: userPubkey,
        });
        const finalSigner = createMockNostrConnectSigner({
            remoteSignerPubkey,
            relays: options.finalSignerRelays ?? ['wss://relay.final.example.com'],
            sharedSecret,
            getPublicKeyPromise: options.finalGetPublicKeyPromise,
            getPublicKeyError: options.finalGetPublicKeyError,
            getPublicKeyResult: options.finalGetPublicKeyResult ?? userPubkey,
        });
        const finalSigners = options.finalSignerMocks ?? [finalSigner];
        const fromBunkerMock = (BunkerSigner.fromBunker as any)
            .mockReturnValueOnce(interimSigner);
        for (const signer of finalSigners) {
            fromBunkerMock.mockReturnValueOnce(signer);
        }
        fromBunkerMock.mockReturnValue(finalSigners[finalSigners.length - 1]);

        const pending = await service.startNostrConnect(initialRelays);
        const handlers = await getPendingNostrConnectHandlers();

        return {
            pending,
            handlers,
            interimSigner,
            finalSigner,
            finalSigners,
            closeSubscription,
            initialRelays,
            remoteSignerPubkey,
            userPubkey,
        };
    }

    describe('logger', () => {
        it('sends every log of a connect, a negotiated nostrconnect, a reconnect and a signature to the logger, none to the console', async () => {
            const logger = { debug: vi.fn(), warn: vi.fn(), error: vi.fn() };
            const consoleSpies = (['debug', 'warn', 'error', 'log', 'info'] as const)
                .map((method) => vi.spyOn(console, method).mockImplementation(() => { }));
            service = new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                logger,
            });

            try {
                await connectService({
                    signerOverrides: { signEvent: vi.fn().mockRejectedValue(new Error('declined')) },
                });
                await expect(service.getSigner()!.signEvent({ kind: 1, content: '', tags: [], created_at: 1 }))
                    .rejects.toThrow('declined');
                await service.disconnect();

                const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                    finalRelayResponse: ['wss://relay.final.example.com'],
                    finalSignerRelays: ['wss://relay.final.example.com'],
                });
                await pendingFlow.handlers.onevent({
                    content: 'encrypted-content',
                    pubkey: pendingFlow.remoteSignerPubkey,
                });
                await expect(pendingFlow.pending.completion).resolves.toBe(TEST_USER_PUBKEY);
                await service.disconnect();

                await reconnectService();
                service.saveSession(mockStorage, TEST_RECONNECT_PUBKEY);

                const phases = logger.debug.mock.calls
                    .filter(([message]) => message === '[NIP-46] phase timing')
                    .map(([, detail]) => (detail as { phase: string }).phase);
                expect(phases).toEqual(expect.arrayContaining([
                    'relay-connect', 'get_public_key', 'bunker-connect', 'switch_relays', 'reconnect',
                ]));
                expect(logger.debug).toHaveBeenCalledWith('[NIP-46] sign_event start', expect.any(Object));
                expect(logger.error).toHaveBeenCalledWith('[NIP-46] sign_event failed', expect.any(Object));
                for (const spy of consoleSpies) expect(spy).not.toHaveBeenCalled();
            } finally {
                for (const spy of consoleSpies) spy.mockRestore();
            }
        });

        it('sends the session read and write warnings of an instance to its logger', async () => {
            const logger = { debug: vi.fn(), warn: vi.fn(), error: vi.fn() };
            const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => { });
            const protection = {
                seal: vi.fn().mockRejectedValue(new Error('no browser key')),
                unseal: vi.fn().mockRejectedValue(new Error('gone')),
            };
            service = new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                clientKeyProtection: protection as never,
                logger,
            });
            const sealedKey = TEST_STORAGE_KEYS.nip46Session(TEST_RECONNECT_PUBKEY);

            try {
                mockStorage.setItem(sealedKey, JSON.stringify({
                    sealedClientSecretKey: { version: 1, iv: 'aa', ciphertext: 'bb' },
                    remoteSignerPubkey: 'd'.repeat(64),
                    relays: ['wss://relay.test.com'],
                    userPubkey: TEST_RECONNECT_PUBKEY,
                }));
                await expect(service.loadSavedSession(mockStorage, TEST_RECONNECT_PUBKEY)).resolves.toBeNull();
                expect(logger.warn).toHaveBeenCalledWith('nip46_session_client_key_unavailable', expect.any(Object));

                await connectService();
                service.saveSession(mockStorage, TEST_USER_PUBKEY);
                await vi.waitFor(() => expect(logger.warn).toHaveBeenCalledWith(
                    'nip46_session_client_key_unprotected', expect.any(Object),
                ));

                const failingStorage = new MockStorage();
                failingStorage.setItem = vi.fn(() => { throw new Error('quota'); });
                service.saveSession(failingStorage, TEST_USER_PUBKEY);
                await vi.waitFor(() => expect(logger.warn).toHaveBeenCalledWith(
                    'nip46_session_write_failed', expect.any(Object),
                ));
                expect(consoleWarn).not.toHaveBeenCalled();
            } finally {
                consoleWarn.mockRestore();
            }
        });

        it('reports a saved session that cannot be unsealed to the logger it is given', async () => {
            const logger = { debug: vi.fn(), warn: vi.fn(), error: vi.fn() };
            const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => { });
            const protection = {
                seal: vi.fn(),
                unseal: vi.fn().mockRejectedValue(new Error('gone')),
            };
            mockStorage.setItem(TEST_STORAGE_KEYS.nip46Session(TEST_RECONNECT_PUBKEY), JSON.stringify({
                sealedClientSecretKey: { version: 1, iv: 'aa', ciphertext: 'bb' },
                remoteSignerPubkey: 'd'.repeat(64),
                relays: ['wss://relay.test.com'],
                userPubkey: TEST_RECONNECT_PUBKEY,
            }));

            try {
                await expect(Nip46Service.loadSession(
                    mockStorage, TEST_STORAGE_KEYS, TEST_RECONNECT_PUBKEY, protection as never, logger,
                )).resolves.toBeNull();
                expect(logger.warn).toHaveBeenCalledWith('nip46_session_client_key_unavailable', expect.any(Object));
                expect(consoleWarn).not.toHaveBeenCalled();
            } finally {
                consoleWarn.mockRestore();
            }
        });
    });

    describe('connect', () => {
        it('有効なbunker URLで接続成功', async () => {
            const { mockBp, mockSigner } = await connectService({ secret: 'test-secret' });
            const pubkey = service.getUserPubkey();

            expect(pubkey).toBe(TEST_USER_PUBKEY);
            expect(service.isConnected()).toBe(true);
            expect(service.getUserPubkey()).toBe(TEST_USER_PUBKEY);
            expect(service.getSigner()).not.toBeNull();
            expect(mockSigner.sendRequest).toHaveBeenCalledWith(
                'connect',
                [
                    mockBp.pubkey,
                    'test-secret',
                    DEFAULT_PERMS,
                    JSON.stringify(EXPECTED_NIP46_CLIENT_METADATA),
                ],
            );
        });

        it('無効なbunker URLでエラー', async () => {
            const { parseBunkerInput } = await import('nostr-tools/nip46');
            (parseBunkerInput as any).mockResolvedValue(null);

            await expect(service.connect('invalid-url')).rejects.toSatisfy(
                (error) => error instanceof Nip46Error
                    && error.code === 'invalid_bunker_url'
                    && error.message === 'Invalid bunker URL',
            );
        });

        it('connect()がタイムアウトした場合エラー', async () => {
            const { parseBunkerInput, BunkerSigner } = await import('nostr-tools/nip46');

            const mockBp = {
                pubkey: 'a'.repeat(64),
                relays: ['wss://relay.example.com'],
                secret: null,
            };
            (parseBunkerInput as any).mockResolvedValue(mockBp);

            const mockSigner = {
                sendRequest: vi.fn().mockImplementation(() => new Promise(() => { /* never resolves */ })),
                getPublicKey: vi.fn(),
                bp: mockBp,
                close: vi.fn(),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(mockSigner);

            await expect(service.connect(`bunker://${'a'.repeat(64)}`, 100)).rejects.toThrow('Bunker did not respond');
            expect(service.isConnected()).toBe(false);
        });

        it('connect に応答がないときは、ほかのパラメーターの形を試さずに timeout で終える', async () => {
            const sendRequest = vi.fn().mockImplementation(() => new Promise(() => { /* never resolves */ }));
            const { parseBunkerInput, BunkerSigner } = await import('nostr-tools/nip46');
            const mockBp = { pubkey: 'a'.repeat(64), relays: ['wss://relay.example.com'], secret: 'with space' };
            (parseBunkerInput as any).mockResolvedValue(mockBp);
            (BunkerSigner.fromBunker as any).mockReturnValue({ sendRequest, bp: mockBp, close: vi.fn() });

            await expect(service.connect(`bunker://${mockBp.pubkey}`, 20)).rejects.toMatchObject({ code: 'timeout' });
            expect(sendRequest).toHaveBeenCalledOnce();
        });

        it('リレー接続失敗時にRelay connection failedエラー', async () => {
            const { parseBunkerInput } = await import('nostr-tools/nip46');

            const mockBp = {
                pubkey: 'a'.repeat(64),
                relays: ['wss://unreachable.relay.example.com'],
                secret: null,
            };
            (parseBunkerInput as any).mockResolvedValue(mockBp);

            mockPool.ensureRelay.mockRejectedValue(new Error('connection timed out'));

            await expect(service.connect(`bunker://${'a'.repeat(64)}`)).rejects.toThrow('Relay connection failed');
            expect(mockPool.destroy).toHaveBeenCalled();
        });

        it('loopback ws relay失敗時にローカル relay 向けヒントを含める', async () => {
            const { parseBunkerInput } = await import('nostr-tools/nip46');

            const mockBp = {
                pubkey: 'a'.repeat(64),
                relays: ['ws://127.0.0.1:4869/'],
                secret: null,
            };
            (parseBunkerInput as any).mockResolvedValue(mockBp);

            mockPool.ensureRelay.mockRejectedValue(new Error('connection failed'));

            await expect(service.connect(`bunker://${'a'.repeat(64)}`)).rejects.toThrow(
                '127.0.0.1/localhost points to the browser device itself',
            );
        });

        it('iframe内でloopback ws relayが失敗した場合に埋め込み権限ヒントを含める', async () => {
            const { parseBunkerInput } = await import('nostr-tools/nip46');

            const mockBp = {
                pubkey: 'a'.repeat(64),
                relays: ['ws://127.0.0.1:4869/'],
                secret: null,
            };
            (parseBunkerInput as any).mockResolvedValue(mockBp);

            const mockPolicy = {
                allowedFeatures: vi.fn(() => ['loopback-network']),
                allowsFeature: vi.fn(() => false),
            };
            const mockDocument = {
                permissionsPolicy: mockPolicy,
            };

            vi.stubGlobal('document', mockDocument as any);
            vi.stubGlobal('window', {
                self: {},
                top: {},
                document: mockDocument,
            } as any);

            mockPool.ensureRelay.mockRejectedValue(new Error('connection failed'));

            await expect(service.connect(`bunker://${'a'.repeat(64)}`)).rejects.toThrow(
                'allow="local-network-access; local-network; loopback-network"',
            );
        });

        it('一部のrelayが失敗しても到達可能relayで接続を継続する', async () => {
            const { parseBunkerInput, BunkerSigner } = await import('nostr-tools/nip46');

            const mockBp = {
                pubkey: 'a'.repeat(64),
                relays: [
                    'wss://blocked.relay.example.com',
                    'wss://relay.example.com',
                ],
                secret: null,
            };
            (parseBunkerInput as any).mockResolvedValue(mockBp);

            mockPool.ensureRelay
                .mockRejectedValueOnce(new Error('connection failed'))
                .mockResolvedValueOnce({});

            const mockSigner = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(method === 'get_public_key' ? TEST_USER_PUBKEY : 'ack'),
                ),
                getPublicKey: vi.fn().mockResolvedValue(TEST_USER_PUBKEY),
                bp: {
                    pubkey: mockBp.pubkey,
                    relays: ['wss://relay.example.com'],
                    secret: null,
                },
                close: vi.fn(),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(mockSigner);

            const pubkey = await service.connect(`bunker://${'a'.repeat(64)}`);

            expect(pubkey).toBe(TEST_USER_PUBKEY);
            expect(BunkerSigner.fromBunker).toHaveBeenCalledWith(
                expect.any(Uint8Array),
                {
                    pubkey: mockBp.pubkey,
                    relays: mockBp.relays,
                    secret: null,
                },
                expect.objectContaining({
                    pool: { subscribe: expect.any(Function), publish: expect.any(Function) },
                }),
            );
            expect(mockPool.destroy).not.toHaveBeenCalled();
        });

        it('direct bunker connectionは先頭の遅延candidateを待たず全supported candidateを保持する', async () => {
            const { parseBunkerInput, BunkerSigner } = await import('nostr-tools/nip46');
            const slowConnection = createDeferred<unknown>();
            const relays = ['wss://slow.example.com', 'wss://fast.example.com'];
            (parseBunkerInput as any).mockResolvedValue({
                pubkey: 'a'.repeat(64),
                relays,
                secret: null,
            });
            mockPool.ensureRelay.mockImplementation((relay: string) =>
                relay === relays[0] ? slowConnection.promise : Promise.resolve({}),
            );
            (BunkerSigner.fromBunker as any).mockReturnValue(createMockNostrConnectSigner({
                remoteSignerPubkey: 'a'.repeat(64),
                relays,
                sharedSecret: '',
                getPublicKeyResult: TEST_USER_PUBKEY,
            }));

            await expect(service.connect(`bunker://${'a'.repeat(64)}`)).resolves.toBe(
                TEST_USER_PUBKEY,
            );
            expect(mockPool.ensureRelay).toHaveBeenCalledWith(
                'wss://fast.example.com',
                expect.any(Object),
            );
            expect((BunkerSigner.fromBunker as any).mock.calls[0][1].relays).toEqual(relays);
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect((await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, TEST_USER_PUBKEY))?.relays).toEqual(relays);
        });

        it('対話的な初回接続ではget_public_key permission拒否時だけ検証済みsign_eventをfallbackに使う', async () => {
            service = new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                permissions: ['get_public_key', 'sign_event:1'],
            });
            const { parseBunkerInput, BunkerSigner } = await import('nostr-tools/nip46');
            const mockBp = {
                pubkey: 'a'.repeat(64),
                relays: ['wss://relay.example.com'],
                secret: null,
            };
            (parseBunkerInput as any).mockResolvedValue(mockBp);
            const candidate = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    method === 'connect'
                        ? Promise.resolve('ack')
                        : Promise.reject(new Error('permission denied')),
                ),
                signEvent: vi.fn().mockResolvedValue({ pubkey: TEST_USER_PUBKEY }),
                getPublicKey: vi.fn(),
                bp: mockBp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(candidate);

            await expect(service.connect(`bunker://${mockBp.pubkey}`)).resolves.toBe(
                TEST_USER_PUBKEY,
            );
            expect(candidate.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            expect(candidate.signEvent).toHaveBeenCalledOnce();
            expect(service.getUserPubkey()).toBe(TEST_USER_PUBKEY);
        });

        it('get_public_keyとsign_eventが拒否された初回接続はremote signer pubkeyへfallbackしない', async () => {
            service = new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                permissions: ['get_public_key', 'sign_event:1'],
            });
            const { parseBunkerInput, BunkerSigner } = await import('nostr-tools/nip46');
            const mockBp = {
                pubkey: 'a'.repeat(64),
                relays: ['wss://relay.example.com'],
                secret: null,
            };
            (parseBunkerInput as any).mockResolvedValue(mockBp);
            const candidate = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    method === 'connect'
                        ? Promise.resolve('ack')
                        : Promise.reject(new Error('permission denied')),
                ),
                signEvent: vi.fn().mockRejectedValue(new Error('permission denied')),
                getPublicKey: vi.fn(),
                bp: mockBp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(candidate);

            await expect(service.connect(`bunker://${mockBp.pubkey}`)).rejects.toThrow(
                'permission denied',
            );
            expect(candidate.close).toHaveBeenCalledOnce();
            expect(service.getUserPubkey()).toBeNull();
            expect(service.getSigner()).toBeNull();
        });

        it('kind を限らない sign_event を求めたときも、get_public_key を断られたら kind 1 の署名で確かめる', async () => {
            service = new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                permissions: ['get_public_key', 'sign_event'],
            });
            const { parseBunkerInput, BunkerSigner } = await import('nostr-tools/nip46');
            const mockBp = { pubkey: 'a'.repeat(64), relays: ['wss://relay.example.com'], secret: null };
            (parseBunkerInput as any).mockResolvedValue(mockBp);
            const candidate = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    method === 'connect'
                        ? Promise.resolve('ack')
                        : Promise.reject(new Error('permission denied')),
                ),
                signEvent: vi.fn().mockResolvedValue({ pubkey: TEST_USER_PUBKEY }),
                getPublicKey: vi.fn(),
                bp: mockBp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(candidate);

            await expect(service.connect(`bunker://${mockBp.pubkey}`)).resolves.toBe(TEST_USER_PUBKEY);
            expect(candidate.signEvent).toHaveBeenCalledOnce();
        });

        it('sign_event:1 を求めていなければ、get_public_key を断られても kind 1 の署名で確かめない', async () => {
            const { parseBunkerInput, BunkerSigner } = await import('nostr-tools/nip46');
            const mockBp = { pubkey: 'a'.repeat(64), relays: ['wss://relay.example.com'], secret: null };
            (parseBunkerInput as any).mockResolvedValue(mockBp);
            const candidate = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    method === 'connect'
                        ? Promise.resolve('ack')
                        : Promise.reject(new Error('permission denied')),
                ),
                signEvent: vi.fn().mockResolvedValue({ pubkey: TEST_USER_PUBKEY }),
                getPublicKey: vi.fn(),
                bp: mockBp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(candidate);

            await expect(service.connect(`bunker://${mockBp.pubkey}`)).rejects.toThrow('permission denied');
            expect(candidate.signEvent).not.toHaveBeenCalled();
            expect(service.getUserPubkey()).toBeNull();
        });

        it('relaysが空の場合エラー', async () => {
            const { parseBunkerInput } = await import('nostr-tools/nip46');

            (parseBunkerInput as any).mockResolvedValue({
                pubkey: 'a'.repeat(64),
                relays: [],
                secret: null,
            });

            await expect(service.connect(`bunker://${'a'.repeat(64)}`)).rejects.toMatchObject({
                code: 'bunker_url_no_relays',
                message: 'No relays specified in bunker URL',
            });
        });

        it('終了済み relay だけの bunker input は接続試行せず直ちに失敗する', async () => {
            const { parseBunkerInput, BunkerSigner } = await import('nostr-tools/nip46');
            (parseBunkerInput as any).mockResolvedValue({
                pubkey: 'a'.repeat(64),
                relays: [DECOMMISSIONED_RELAYS[0]],
                secret: null,
            });

            await expect(service.connect(`bunker://${'a'.repeat(64)}`)).rejects.toMatchObject({
                code: 'relay_connection_failed',
                message: 'Relay connection failed: no reachable relays',
            });
            expect(mockPool.ensureRelay).not.toHaveBeenCalled();
            expect(BunkerSigner.fromBunker).not.toHaveBeenCalled();
        });
    });

    describe('startNostrConnect', () => {
        it('ready は relay subscription 設定後に解決する', async () => {
            const relayConnection = createDeferred<{}>();
            mockPool.ensureRelay.mockReset().mockImplementation(() => relayConnection.promise);

            const pending = await service.startNostrConnect([
                'wss://relay.example.com',
            ]);
            let readyResolved = false;
            void pending.ready.then(() => {
                readyResolved = true;
            });

            await Promise.resolve();
            await Promise.resolve();

            expect(readyResolved).toBe(false);
            expect(mockPool.subscribe).not.toHaveBeenCalled();

            relayConnection.resolve({});

            await pending.ready;

            expect(readyResolved).toBe(true);
            expect(mockPool.subscribe).toHaveBeenCalledTimes(1);
        });

        it('最初の NIP-46 EVENT 受信で handshakeStarted が解決する', async () => {
            const sendRequestDeferred = createDeferred<string>();
            const pendingFlow = await createPendingFallbackNostrConnect({
                sendRequestPromise: sendRequestDeferred.promise,
            });
            let handshakeStartedResolved = false;
            void pendingFlow.pending.handshakeStarted.then(() => {
                handshakeStartedResolved = true;
            });

            const oneventPromise = pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await Promise.resolve();

            expect(handshakeStartedResolved).toBe(true);

            sendRequestDeferred.resolve(JSON.stringify(pendingFlow.initialRelays));
            await oneventPromise;

            await expect(pendingFlow.pending.handshakeStarted).resolves.toBeUndefined();
            await expect(pendingFlow.pending.completion).resolves.toBe(TEST_USER_PUBKEY);
        });

        it('handshakeのイベント本文・応答payload・pubkey・Error詳細をログへ渡さない', async () => {
            const frameSecret = 'handshake-frame-secret';
            const payloadSecret = 'handshake-payload-secret';
            const error = new Error(payloadSecret);
            error.stack = `stack:${payloadSecret}`;
            error.cause = { frameSecret };
            (error as { cycle?: unknown }).cycle = error;
            const debugSpy = vi.spyOn(console, 'debug').mockImplementation(() => { });
            const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => { });
            const pendingFlow = await createPendingFallbackNostrConnect();
            const { nip44 } = await import('nostr-tools');
            vi.mocked(nip44.decrypt).mockImplementation(() => {
                throw error;
            });

            try {
                await pendingFlow.handlers.onevent({
                    content: frameSecret,
                    pubkey: pendingFlow.remoteSignerPubkey,
                });
                await pendingFlow.pending.cancel();
                expectConsoleCallsNotToContain([debugSpy, warnSpy], [
                    frameSecret,
                    payloadSecret,
                    `stack:${payloadSecret}`,
                ]);
            } finally {
                debugSpy.mockRestore();
                warnSpy.mockRestore();
            }
        });

        it('最初の ready 後 1500ms の収集猶予時間内に ready になった initial relay だけを URI に含める', async () => {
            vi.useFakeTimers();

            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                if (relay === 'wss://relay.fast.example.com') {
                    return new Promise((resolve) => {
                        setTimeout(() => resolve({}), 100);
                    });
                }

                if (relay === 'wss://relay.within-window.example.com') {
                    return new Promise((resolve) => {
                        setTimeout(() => resolve({}), 1200);
                    });
                }

                if (relay === 'wss://relay.failed.example.com') {
                    return Promise.reject(new Error('connection timed out'));
                }

                return new Promise((resolve) => {
                    setTimeout(() => resolve({}), 1700);
                });
            });

            const pending = await service.startNostrConnect([
                'wss://relay.fast.example.com',
                'wss://relay.within-window.example.com',
                'wss://relay.late.example.com',
                'wss://relay.failed.example.com',
            ]);
            let readyResolved = false;
            void pending.ready.then(() => {
                readyResolved = true;
            });

            await vi.advanceTimersByTimeAsync(100);
            expect(readyResolved).toBe(false);
            expect(mockPool.subscribe).not.toHaveBeenCalled();

            await vi.advanceTimersByTimeAsync(
                NIP46_INITIAL_RELAY_COLLECTION_WINDOW_MS - 1,
            );
            expect(readyResolved).toBe(false);
            expect(mockPool.subscribe).not.toHaveBeenCalled();

            await vi.advanceTimersByTimeAsync(1);
            await pending.ready;

            expect(mockPool.subscribe).toHaveBeenCalledWith(
                [
                    'wss://relay.fast.example.com',
                    'wss://relay.within-window.example.com',
                ],
                expect.any(Object),
                expect.any(Object),
            );
            expect(getNostrConnectUriRelays(pending.connectionUri)).toEqual([
                'wss://relay.fast.example.com',
                'wss://relay.within-window.example.com',
            ]);
            expect(getNostrConnectUriName(pending.connectionUri)).toBe('eHagaki');
        });

        it('全 candidate が収集猶予時間前に settle した場合は 1500ms を待たずに ready になる', async () => {
            vi.useFakeTimers();

            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                if (relay === 'wss://relay.fast.example.com') {
                    return new Promise((resolve) => {
                        setTimeout(() => resolve({}), 100);
                    });
                }

                if (relay === 'wss://relay.second.example.com') {
                    return new Promise((resolve) => {
                        setTimeout(() => resolve({}), 300);
                    });
                }

                return new Promise((_, reject) => {
                    setTimeout(() => reject(new Error('connection timed out')), 250);
                });
            });

            const pending = await service.startNostrConnect([
                'wss://relay.fast.example.com',
                'wss://relay.second.example.com',
                'wss://relay.failed.example.com',
            ]);
            let readyResolved = false;
            void pending.ready.then(() => {
                readyResolved = true;
            });

            await vi.advanceTimersByTimeAsync(100);
            expect(readyResolved).toBe(false);

            await vi.advanceTimersByTimeAsync(200);
            await pending.ready;

            expect(readyResolved).toBe(true);
            expect(mockPool.subscribe).toHaveBeenCalledWith(
                [
                    'wss://relay.fast.example.com',
                    'wss://relay.second.example.com',
                ],
                expect.any(Object),
                expect.any(Object),
            );
            expect(getNostrConnectUriRelays(pending.connectionUri)).toEqual([
                'wss://relay.fast.example.com',
                'wss://relay.second.example.com',
            ]);
        });

        it('複数 initial relay のうち 1 件だけ ready でも、全 candidate を待たずに猶予時間後に ready になる', async () => {
            vi.useFakeTimers();

            const slowRelayConnection = createDeferred<{}>();
            let slowRelaySettled = false;

            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                if (relay === 'wss://relay.ready.example.com') {
                    return Promise.resolve({});
                }

                if (relay === 'wss://relay.failed.example.com') {
                    return Promise.reject(new Error('connection timed out'));
                }

                return slowRelayConnection.promise.finally(() => {
                    slowRelaySettled = true;
                });
            });

            const pending = await service.startNostrConnect([
                'wss://relay.slow.example.com',
                'wss://relay.ready.example.com',
                'wss://relay.failed.example.com',
            ]);
            let readyResolved = false;
            void pending.ready.then(() => {
                readyResolved = true;
            });

            await Promise.resolve();
            await Promise.resolve();

            expect(readyResolved).toBe(false);

            await vi.advanceTimersByTimeAsync(
                NIP46_INITIAL_RELAY_COLLECTION_WINDOW_MS - 1,
            );
            expect(readyResolved).toBe(false);

            await vi.advanceTimersByTimeAsync(1);

            await pending.ready;

            expect(slowRelaySettled).toBe(false);
            expect(mockPool.subscribe).toHaveBeenCalledWith(
                ['wss://relay.ready.example.com'],
                expect.any(Object),
                expect.any(Object),
            );
            expect(getNostrConnectUriRelays(pending.connectionUri)).toEqual([
                'wss://relay.ready.example.com',
            ]);
        });

        it('ready 前に cancel すると cleanup され、古い operation は ready に到達しない', async () => {
            const relayConnection = createDeferred<{}>();
            mockPool.ensureRelay.mockReset().mockImplementation(() => relayConnection.promise);

            const pending = await service.startNostrConnect([
                'wss://relay.example.com',
            ]);

            await pending.cancel();
            relayConnection.resolve({});

            await expect(pending.ready).rejects.toMatchObject({
                code: 'cancelled',
                message: 'Nostr Connect connection was cancelled',
            });
            await expect(pending.completion).rejects.toThrow(
                'Nostr Connect connection was cancelled',
            );
            expect(mockPool.subscribe).not.toHaveBeenCalled();
            expect(mockPool.destroy).toHaveBeenCalled();
            expect(service.getSigner()).toBeNull();
        });

        it('relay 再生成で古い遅延 ready が後から完了しても、新しい pending state を汚染しない', async () => {
            const firstRelayConnection = createDeferred<{}>();

            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                if (relay === 'wss://relay.first.example.com') {
                    return firstRelayConnection.promise;
                }

                return Promise.resolve({});
            });

            const firstPending = await service.startNostrConnect([
                'wss://relay.first.example.com',
            ]);
            await firstPending.cancel();

            const secondPending = await service.startNostrConnect([
                'wss://relay.second.example.com',
            ]);
            await secondPending.ready;

            firstRelayConnection.resolve({});
            await Promise.resolve();
            await Promise.resolve();

            await expect(firstPending.ready).rejects.toThrow(
                'Nostr Connect connection was cancelled',
            );
            expect(mockPool.subscribe).toHaveBeenCalledTimes(1);
            expect(mockPool.subscribe).toHaveBeenCalledWith(
                ['wss://relay.second.example.com'],
                expect.any(Object),
                expect.any(Object),
            );
        });

        it('switch_relays が relay 一覧を返した場合は返された relay を signer-negotiated として保存する', async () => {
            const remoteSignerPubkey = 'd'.repeat(64);
            const initialRelays = ['wss://relay.initial.example.com'];
            const finalRelays = ['wss://relay.final.example.com'];
            const { nip44 } = await import('nostr-tools');
            const { BunkerSigner, createNostrConnectURI } = await import('nostr-tools/nip46');

            vi.mocked(nip44.decrypt).mockReturnValue(
                JSON.stringify({ result: 'ab'.repeat(32) }),
            );

            const closeSubscription = vi.fn();
            mockPool.subscribe.mockReturnValue({
                close: closeSubscription,
            });

            const interimSigner = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(
                        method === 'get_public_key'
                            ? TEST_USER_PUBKEY
                            : JSON.stringify(finalRelays),
                    ),
                ),
                getPublicKey: vi.fn().mockResolvedValue(TEST_USER_PUBKEY),
                bp: {
                    pubkey: remoteSignerPubkey,
                    relays: initialRelays,
                    secret: 'ab'.repeat(32),
                },
                close: vi.fn().mockResolvedValue(undefined),
            };
            const finalSigner = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(method === 'get_public_key' ? TEST_USER_PUBKEY : 'ack'),
                ),
                getPublicKey: vi.fn().mockResolvedValue(TEST_USER_PUBKEY),
                bp: {
                    pubkey: remoteSignerPubkey,
                    relays: finalRelays,
                    secret: 'ab'.repeat(32),
                },
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any)
                .mockReturnValueOnce(interimSigner)
                .mockReturnValueOnce(finalSigner);

            const pending = await service.startNostrConnect(initialRelays);
            await pending.ready;

            expect(pending.connectionUri).toContain('nostrconnect://');
            expect(getNostrConnectUriName(pending.connectionUri)).toBe('eHagaki');
            expect(getNostrConnectUriMetadata(pending.connectionUri)).toEqual(
                EXPECTED_NIP46_CLIENT_METADATA,
            );
            expect(createNostrConnectURI).toHaveBeenCalledTimes(2);
            for (const [params] of (createNostrConnectURI as any).mock.calls) {
                expect(params).toEqual(expect.objectContaining(EXPECTED_NIP46_CLIENT_METADATA));
            }
            expect(createNostrConnectURI).toHaveBeenCalledWith(
                expect.objectContaining({
                    relays: initialRelays,
                    perms: [...NIP46_DEFAULT_PERMISSIONS],
                    ...EXPECTED_NIP46_CLIENT_METADATA,
                }),
            );

            const handlers = await getPendingNostrConnectHandlers();
            await handlers.onevent({
                content: 'encrypted-content',
                pubkey: remoteSignerPubkey,
            });

            const pubkey = await pending.completion;

            expect(pubkey).toBe(TEST_USER_PUBKEY);
            expect(interimSigner.sendRequest).toHaveBeenNthCalledWith(
                1,
                'get_public_key',
                [],
            );
            expect(interimSigner.sendRequest).toHaveBeenNthCalledWith(
                2,
                'switch_relays',
                [],
            );
            expect(
                interimSigner.sendRequest.mock.invocationCallOrder[0],
            ).toBeLessThan(interimSigner.sendRequest.mock.invocationCallOrder[1]);
            expect(finalSigner.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            expect((BunkerSigner.fromBunker as any).mock.calls[1][1]).toEqual({
                pubkey: remoteSignerPubkey,
                relays: finalRelays,
                secret: 'ab'.repeat(32),
            });
            expect(closeSubscription).toHaveBeenCalled();
            expect(interimSigner.close).toHaveBeenCalled();

            service.saveSession(mockStorage, pubkey);
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, pubkey)).toEqual({
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey,
                relays: finalRelays,
                userPubkey: TEST_USER_PUBKEY,
                relayResolution: 'signer-negotiated',
            });
        });

        it('switch_relays が loopback ws と public wss を混在して返しても supported candidate のみで接続を継続する', async () => {
            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                if (
                    relay === 'wss://relay.initial.example.com'
                    || relay === 'wss://relay.final.example.com'
                ) {
                    return Promise.resolve({});
                }

                return Promise.reject(new Error('connection refused'));
            });

            const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                finalRelayResponse: [
                    'ws://127.0.0.1:4869/',
                    'wss://relay.final.example.com',
                    'ws://relay.example.com/',
                    'wss://relay.final.example.com',
                ],
                finalSignerRelays: ['wss://relay.final.example.com'],
            });

            await pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await expect(pendingFlow.pending.completion).resolves.toBe(
                TEST_USER_PUBKEY,
            );
            expect(
                mockPool.ensureRelay.mock.calls.filter(
                    ([relay]) => relay === 'wss://relay.final.example.com',
                ),
            ).toHaveLength(1);
            expect(
                mockPool.ensureRelay.mock.calls.filter(
                    ([relay]) => relay === 'ws://relay.example.com/',
                ),
            ).toHaveLength(0);

            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, TEST_USER_PUBKEY)).toEqual({
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: pendingFlow.remoteSignerPubkey,
                relays: [
                    'ws://127.0.0.1:4869/',
                    'wss://relay.final.example.com',
                ],
                userPubkey: TEST_USER_PUBKEY,
                relayResolution: 'signer-negotiated',
            });
        });

        it('switch_relays が reachable な local loopback final relay を返した場合は signer-negotiated として保存する', async () => {
            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                if (
                    relay === 'wss://relay.initial.example.com'
                    || relay === 'ws://127.0.0.1:4869/'
                ) {
                    return Promise.resolve({});
                }

                return Promise.reject(new Error('connection refused'));
            });

            const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                finalRelayResponse: ['ws://127.0.0.1:4869/'],
                finalSignerRelays: ['ws://127.0.0.1:4869/'],
            });

            await pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await expect(pendingFlow.pending.completion).resolves.toBe(
                TEST_USER_PUBKEY,
            );
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, TEST_USER_PUBKEY)).toEqual({
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: pendingFlow.remoteSignerPubkey,
                relays: ['ws://127.0.0.1:4869/'],
                userPubkey: TEST_USER_PUBKEY,
                relayResolution: 'signer-negotiated',
            });
        });

        it('negotiated final relay の全candidateをruntime signerとsessionへ維持する', async () => {
            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                if (
                    relay === 'wss://relay.initial.example.com'
                    || relay === 'ws://127.0.0.1:4869/'
                    || relay === 'wss://relay.final.example.com'
                ) {
                    return Promise.resolve({});
                }

                return Promise.reject(new Error('connection refused'));
            });

            const finalRelayCandidates = [
                'ws://127.0.0.1:4869/',
                'wss://relay.final.example.com',
            ];
            const finalSigner = createMockNostrConnectSigner({
                remoteSignerPubkey: 'd'.repeat(64),
                relays: finalRelayCandidates,
                getPublicKeyResult: TEST_USER_PUBKEY,
            });

            const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                finalRelayResponse: finalRelayCandidates,
                finalSignerMocks: [finalSigner],
            });

            await pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await expect(pendingFlow.pending.completion).resolves.toBe(
                TEST_USER_PUBKEY,
            );
            expect(finalSigner.getPublicKey).toHaveBeenCalledTimes(1);
            expect((await import('nostr-tools/nip46')).BunkerSigner.fromBunker).toHaveBeenCalledWith(
                expect.any(Uint8Array),
                {
                    pubkey: pendingFlow.remoteSignerPubkey,
                    relays: finalRelayCandidates,
                    secret: 'ab'.repeat(32),
                },
                expect.any(Object),
            );

            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, TEST_USER_PUBKEY)).toEqual({
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: pendingFlow.remoteSignerPubkey,
                relays: finalRelayCandidates,
                userPubkey: TEST_USER_PUBKEY,
                relayResolution: 'signer-negotiated',
            });
        });

        it('先頭が遅いnegotiated final candidateでも到達可能な後続relayで進み全candidateを保存する', async () => {
            const slowConnection = createDeferred<unknown>();
            const finalRelayCandidates = [
                'wss://slow.example.com',
                'wss://fast.example.com',
            ];
            mockPool.ensureRelay.mockImplementation((relay: string) => {
                if (relay === 'wss://relay.initial.example.com' || relay === finalRelayCandidates[1]) {
                    return Promise.resolve({});
                }
                return slowConnection.promise;
            });

            const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                finalRelayResponse: finalRelayCandidates,
                finalSignerRelays: finalRelayCandidates,
            });

            await pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await expect(pendingFlow.pending.completion).resolves.toBe(TEST_USER_PUBKEY);
            expect((await import('nostr-tools/nip46')).BunkerSigner.fromBunker).toHaveBeenCalledWith(
                expect.any(Uint8Array),
                expect.objectContaining({ relays: finalRelayCandidates }),
                expect.any(Object),
            );
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect((await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, TEST_USER_PUBKEY))?.relays).toEqual(
                finalRelayCandidates,
            );
        });

        it('switch_relays が unsupported relay のみを返した場合は initial ready relay へ fallback せず失敗する', async () => {
            const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                finalRelayResponse: [
                    'ws://192.168.1.10:4869/',
                    'ws://relay.example.com/',
                    'https://relay.example.com/',
                ],
            });

            await pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await expect(pendingFlow.pending.completion).rejects.toThrow(
                'Remote signer did not return any usable connection relay',
            );
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(
                mockStorage.getItem(`test:nip46-session-${TEST_USER_PUBKEY}`),
            ).toBeNull();
            expect(service.isConnected()).toBe(false);
            expect(
                mockPool.ensureRelay.mock.calls.filter(
                    ([relay]) => relay === 'ws://192.168.1.10:4869/' || relay === 'ws://relay.example.com/',
                ),
            ).toHaveLength(0);
        });

        it('switch_relays の relay array に非 string 値が含まれる場合は malformed response として失敗する', async () => {
            const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                finalRelayResponse: ['wss://relay.final.example.com', 42],
            });

            await pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await expect(pendingFlow.pending.completion).rejects.toMatchObject({
                code: 'final_relay_list_invalid',
                message: 'Remote signer returned an invalid final relay list',
            });
            expect(service.isConnected()).toBe(false);
        });

        it('loopback final relay のみが到達不能な場合は local relay 到達不能 error を返す', async () => {
            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                if (relay === 'wss://relay.initial.example.com') {
                    return Promise.resolve({});
                }

                return Promise.reject(new Error('connection refused'));
            });

            const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                finalRelayResponse: ['ws://127.0.0.1:4869/'],
                finalSignerRelays: ['ws://127.0.0.1:4869/'],
            });

            await pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await expect(pendingFlow.pending.completion).rejects.toThrow(
                'Could not connect to the local relay specified by the remote signer',
            );
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(
                mockStorage.getItem(`test:nip46-session-${TEST_USER_PUBKEY}`),
            ).toBeNull();
            expect(service.isConnected()).toBe(false);
        });

        it.each([
            {
                title: 'error',
                finalGetPublicKeyError: new Error('permission denied'),
            },
            {
                title: 'pubkey mismatch',
                finalGetPublicKeyResult: 'different-user-pubkey',
            },
        ])(
            'supported final relay 上の get_public_key 再確認が $title の場合は session を保存せず失敗する',
            async ({ finalGetPublicKeyError, finalGetPublicKeyResult }) => {
                vi.useFakeTimers();

                const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                    finalRelayResponse: ['wss://relay.final.example.com'],
                    finalSignerRelays: ['wss://relay.final.example.com'],
                    finalGetPublicKeyError,
                    finalGetPublicKeyResult,
                });

                const oneventPromise = pendingFlow.handlers.onevent({
                    content: 'encrypted-content',
                    pubkey: pendingFlow.remoteSignerPubkey,
                });

                await oneventPromise;

                await expect(pendingFlow.pending.completion).rejects.toThrow(
                    'Communication could not be verified on the relay selected by the remote signer',
                );
                service.saveSession(mockStorage, TEST_USER_PUBKEY);
                expect(
                    mockStorage.getItem(`test:nip46-session-${TEST_USER_PUBKEY}`),
                ).toBeNull();
                expect(service.isConnected()).toBe(false);
                expect(pendingFlow.finalSigner.close).toHaveBeenCalledTimes(1);
            },
        );

        it('negotiated final relayのget_public_key timeoutはsigner移行待ちとしてretryする', async () => {
            vi.useFakeTimers();
            const firstAttempt = createMockNostrConnectSigner({
                remoteSignerPubkey: 'd'.repeat(64),
                relays: ['wss://relay.final.example.com'],
                getPublicKeyPromise: new Promise<string>(() => {
                    // The remote signer has not subscribed to its new relay yet.
                }),
            });
            const retryAttempt = createMockNostrConnectSigner({
                remoteSignerPubkey: 'd'.repeat(64),
                relays: ['wss://relay.final.example.com'],
                getPublicKeyResult: TEST_USER_PUBKEY,
            });
            const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                finalRelayResponse: ['wss://relay.final.example.com'],
                finalSignerMocks: [firstAttempt, retryAttempt],
            });

            const onevent = pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });
            await vi.advanceTimersByTimeAsync(
                NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS
                + NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS,
            );
            await onevent;

            await expect(pendingFlow.pending.completion).resolves.toBe(TEST_USER_PUBKEY);
            expect(firstAttempt.close).toHaveBeenCalledOnce();
            expect(retryAttempt.getPublicKey).toHaveBeenCalledOnce();
        });

        it('multi-relay final signerのget_public_key検証失敗時はsessionを保存しない', async () => {
            mockPool.ensureRelay.mockReset().mockResolvedValue({});

            const finalSigner = createMockNostrConnectSigner({
                remoteSignerPubkey: 'd'.repeat(64),
                relays: [
                    'ws://127.0.0.1:4869/',
                    'wss://relay.final.example.com',
                ],
                getPublicKeyError: new Error('remote signer unavailable'),
            });

            const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                finalRelayResponse: [
                    'ws://127.0.0.1:4869/',
                    'wss://relay.final.example.com',
                ],
                finalSignerMocks: [finalSigner],
            });

            await pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await expect(pendingFlow.pending.completion).rejects.toThrow(
                'Communication could not be verified on the relay selected by the remote signer',
            );
            expect(finalSigner.getPublicKey).toHaveBeenCalledTimes(1);
            expect(finalSigner.close).toHaveBeenCalledTimes(1);
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(
                mockStorage.getItem(`test:nip46-session-${TEST_USER_PUBKEY}`),
            ).toBeNull();
            expect(service.isConnected()).toBe(false);
        });

        it('switch_relays relay array の分類と final relay 接続診断ログを出し、secret や private key を含めない', async () => {
            const debugSpy = vi.spyOn(console, 'debug').mockImplementation(() => { });
            const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => { });

            try {
                mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                    if (
                        relay === 'wss://relay.initial.example.com'
                        || relay === 'wss://relay.final.example.com'
                    ) {
                        return Promise.resolve({});
                    }

                    return Promise.reject(new Error('connection refused'));
                });

                const pendingFlow = await createPendingNegotiatedFinalRelayNostrConnect({
                    finalRelayResponse: [
                        'ws://127.0.0.1:4869/',
                        'wss://relay.final.example.com',
                        'ws://relay.example.com/',
                    ],
                    finalSignerRelays: ['wss://relay.final.example.com'],
                });

                await pendingFlow.handlers.onevent({
                    content: 'encrypted-content',
                    pubkey: pendingFlow.remoteSignerPubkey,
                });
                await pendingFlow.pending.completion;

                expect(debugSpy).toHaveBeenCalledWith(
                    '[NIP-46] switch_relays response classified',
                    {
                        method: 'switch_relays',
                        parsed: 3,
                        supported: 2,
                        unsupported: 1,
                    },
                );
                expect(warnSpy).toHaveBeenCalledWith(
                    '[NIP-46] negotiated final relay connection failed:',
                    expect.objectContaining({
                        reason: 'relay-unreachable',
                    }),
                );
                expectConsoleCallsNotToContain([debugSpy, warnSpy], [
                    'wss://relay.final.example.com',
                    'ws://relay.example.com',
                    'connection refused',
                    'ab'.repeat(32),
                ]);
            } finally {
                debugSpy.mockRestore();
                warnSpy.mockRestore();
            }
        });

        it('switch_relays が null を返した場合は接続済み initial relay subset を signer-confirmed-unchanged として保存する', async () => {
            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                if (
                    relay === 'wss://relay.ready.example.com'
                    || relay === 'wss://relay.backup-ready.example.com'
                ) {
                    return Promise.resolve({});
                }

                return Promise.reject(new Error('connection timed out'));
            });

            const {
                pending,
                handlers,
                interimSigner,
                remoteSignerPubkey,
            } = await createPendingFallbackNostrConnect({
                initialRelays: [
                    'wss://relay.ready.example.com',
                    'wss://relay.backup-ready.example.com',
                    'wss://relay.dead.example.com',
                ],
                sendRequestResult: 'null',
            });

            await handlers.onevent({
                content: 'encrypted-content',
                pubkey: remoteSignerPubkey,
            });

            const pubkey = await pending.completion;

            expect(pubkey).toBe(TEST_USER_PUBKEY);
            expect(
                interimSigner.sendRequest.mock.invocationCallOrder[0],
            ).toBeLessThan(interimSigner.sendRequest.mock.invocationCallOrder[1]);
            service.saveSession(mockStorage, pubkey);
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, pubkey)).toEqual({
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey,
                relays: [
                    'wss://relay.ready.example.com',
                    'wss://relay.backup-ready.example.com',
                ],
                userPubkey: TEST_USER_PUBKEY,
                relayResolution: 'signer-confirmed-unchanged',
            });
        });

        it('switch_relays が unsupported method error を返した場合は接続済み initial relay subset で fallback 接続する', async () => {
            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                if (
                    relay === 'wss://relay.ready.example.com'
                    || relay === 'wss://relay.backup-ready.example.com'
                ) {
                    return Promise.resolve({});
                }

                return Promise.reject(new Error('connection timed out'));
            });

            const {
                pending,
                handlers,
                interimSigner,
                remoteSignerPubkey,
            } = await createPendingFallbackNostrConnect({
                initialRelays: [
                    'wss://relay.ready.example.com',
                    'wss://relay.backup-ready.example.com',
                    'wss://relay.dead.example.com',
                ],
                sendRequestError: 'unsupported method: switch_relays',
            });

            await handlers.onevent({
                content: 'encrypted-content',
                pubkey: remoteSignerPubkey,
            });

            const pubkey = await pending.completion;
            const initialReadyRelays = [
                'wss://relay.ready.example.com',
                'wss://relay.backup-ready.example.com',
            ];

            expect(pubkey).toBe(TEST_USER_PUBKEY);
            expect(
                interimSigner.sendRequest.mock.invocationCallOrder[0],
            ).toBeLessThan(interimSigner.sendRequest.mock.invocationCallOrder[1]);
            expect(getNostrConnectUriRelays(pending.connectionUri)).toEqual(
                initialReadyRelays,
            );
            service.saveSession(mockStorage, pubkey);
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, pubkey)).toEqual({
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey,
                relays: initialReadyRelays,
                userPubkey: TEST_USER_PUBKEY,
                relayResolution: 'client-initial-fallback',
            });
        });

        it('connect response 受信後は get_public_key を retry 成功させてから switch_relays を送る', async () => {
            vi.useFakeTimers();

            const remoteSignerPubkey = 'd'.repeat(64);
            const initialRelays = ['wss://relay.ready.example.com'];
            const sharedSecret = 'ab'.repeat(32);
            const { nip44 } = await import('nostr-tools');
            const { BunkerSigner } = await import('nostr-tools/nip46');

            vi.mocked(nip44.decrypt).mockReturnValue(
                JSON.stringify({ result: sharedSecret }),
            );

            mockPool.subscribe.mockReturnValue({
                close: vi.fn(),
            });

            const firstSigner = createMockNostrConnectSigner({
                remoteSignerPubkey,
                relays: initialRelays,
                sharedSecret,
                sendRequestResult: 'null',
                getPublicKeyPromise: new Promise<string>(() => {
                    // never resolves
                }),
            });
            const secondSigner = createMockNostrConnectSigner({
                remoteSignerPubkey,
                relays: initialRelays,
                sharedSecret,
                sendRequestResult: 'null',
                getPublicKeyPromise: new Promise<string>(() => {
                    // never resolves
                }),
            });
            const thirdSigner = createMockNostrConnectSigner({
                remoteSignerPubkey,
                relays: initialRelays,
                sharedSecret,
                sendRequestResult: 'null',
                getPublicKeyResult: TEST_USER_PUBKEY,
            });
            (BunkerSigner.fromBunker as any)
                .mockReturnValueOnce(firstSigner)
                .mockReturnValueOnce(secondSigner)
                .mockReturnValueOnce(thirdSigner);

            const pending = await service.startNostrConnect(initialRelays);
            const handlers = await getPendingNostrConnectHandlers();
            const oneventPromise = handlers.onevent({
                content: 'encrypted-content',
                pubkey: remoteSignerPubkey,
            });

            await vi.advanceTimersByTimeAsync(
                NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS,
            );
            expect(firstSigner.sendRequest).toHaveBeenCalledWith('get_public_key', []);

            await vi.advanceTimersByTimeAsync(
                NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS,
            );
            await vi.advanceTimersByTimeAsync(
                NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS,
            );
            expect(secondSigner.sendRequest).toHaveBeenCalledWith('get_public_key', []);

            await vi.advanceTimersByTimeAsync(
                NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS,
            );
            await oneventPromise;

            await expect(pending.completion).resolves.toBe(TEST_USER_PUBKEY);
            expect(thirdSigner.sendRequest).toHaveBeenCalledWith('switch_relays', []);
            expect(
                thirdSigner.sendRequest.mock.invocationCallOrder[0],
            ).toBeLessThan(thirdSigner.sendRequest.mock.invocationCallOrder[1]);
            expect(firstSigner.close).toHaveBeenCalledTimes(1);
            expect(secondSigner.close).toHaveBeenCalledTimes(1);
        });

        it('initial get_public_key readiness retry window を超えても成功しない場合は session を保存せず接続失敗する', async () => {
            vi.useFakeTimers();

            const remoteSignerPubkey = 'd'.repeat(64);
            const initialRelays = ['wss://relay.ready.example.com'];
            const sharedSecret = 'ab'.repeat(32);
            const { nip44 } = await import('nostr-tools');
            const { BunkerSigner } = await import('nostr-tools/nip46');

            vi.mocked(nip44.decrypt).mockReturnValue(
                JSON.stringify({ result: sharedSecret }),
            );

            mockPool.subscribe.mockReturnValue({
                close: vi.fn(),
            });

            const attemptCount = Math.floor(
                (NIP46_INITIAL_READINESS_RETRY_WINDOW_MS
                    + NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS)
                / (NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS
                    + NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS),
            );
            const readinessSigners = Array.from({ length: attemptCount }, () =>
                createMockNostrConnectSigner({
                    remoteSignerPubkey,
                    relays: initialRelays,
                    sharedSecret,
                    sendRequestResult: 'null',
                    getPublicKeyPromise: new Promise<string>(() => {
                        // never resolves
                    }),
                }),
            );
            const fromBunkerMock = (BunkerSigner.fromBunker as any).mockReset();
            for (const signer of readinessSigners) {
                fromBunkerMock.mockReturnValueOnce(signer);
            }
            fromBunkerMock.mockReturnValue(readinessSigners.at(-1));

            const pending = await service.startNostrConnect(initialRelays);
            const handlers = await getPendingNostrConnectHandlers();
            const oneventPromise = handlers.onevent({
                content: 'encrypted-content',
                pubkey: remoteSignerPubkey,
            });

            for (let index = 0; index < attemptCount; index += 1) {
                await vi.advanceTimersByTimeAsync(
                    NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS,
                );
                if (index < attemptCount - 1) {
                    await vi.advanceTimersByTimeAsync(
                        NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS,
                    );
                }
            }
            await oneventPromise;

            await expect(pending.completion).rejects.toThrow(
                'Timed out waiting for get_public_key response',
            );
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(
                mockStorage.getItem(`test:nip46-session-${TEST_USER_PUBKEY}`),
            ).toBeNull();
            expect(service.isConnected()).toBe(false);
            readinessSigners.forEach((signer) => {
                expect(signer.sendRequest).toHaveBeenCalledWith('get_public_key', []);
                expect(signer.close).toHaveBeenCalled();
            });
        });

        it('initial get_public_key の明示 error は retry せず接続失敗する', async () => {
            const remoteSignerPubkey = 'd'.repeat(64);
            const initialRelays = ['wss://relay.ready.example.com'];
            const sharedSecret = 'ab'.repeat(32);
            const explicitError = new Error('permission denied');
            const { nip44 } = await import('nostr-tools');
            const { BunkerSigner } = await import('nostr-tools/nip46');

            vi.mocked(nip44.decrypt).mockReturnValue(
                JSON.stringify({ result: sharedSecret }),
            );

            mockPool.subscribe.mockReturnValue({
                close: vi.fn(),
            });

            const readinessSigner = createMockNostrConnectSigner({
                remoteSignerPubkey,
                relays: initialRelays,
                sharedSecret,
                sendRequestResult: 'null',
                getPublicKeyError: explicitError,
            });
            (BunkerSigner.fromBunker as any).mockReturnValue(readinessSigner);

            const pending = await service.startNostrConnect(initialRelays);
            const handlers = await getPendingNostrConnectHandlers();
            await handlers.onevent({
                content: 'encrypted-content',
                pubkey: remoteSignerPubkey,
            });

            await expect(pending.completion).rejects.toThrow('permission denied');
            expect(BunkerSigner.fromBunker).toHaveBeenCalledTimes(1);
            expect(readinessSigner.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            expect(service.isConnected()).toBe(false);
        });

        it('cancel 時は readiness retry timer と temporary signer を cleanup する', async () => {
            vi.useFakeTimers();

            const remoteSignerPubkey = 'd'.repeat(64);
            const initialRelays = ['wss://relay.ready.example.com'];
            const sharedSecret = 'ab'.repeat(32);
            const { nip44 } = await import('nostr-tools');
            const { BunkerSigner } = await import('nostr-tools/nip46');

            vi.mocked(nip44.decrypt).mockReturnValue(
                JSON.stringify({ result: sharedSecret }),
            );

            mockPool.subscribe.mockReturnValue({
                close: vi.fn(),
            });

            const firstSigner = createMockNostrConnectSigner({
                remoteSignerPubkey,
                relays: initialRelays,
                sharedSecret,
                sendRequestResult: 'null',
                getPublicKeyPromise: new Promise<string>(() => {
                    // never resolves
                }),
            });
            const secondSigner = createMockNostrConnectSigner({
                remoteSignerPubkey,
                relays: initialRelays,
                sharedSecret,
                sendRequestResult: 'null',
                getPublicKeyResult: TEST_USER_PUBKEY,
            });
            (BunkerSigner.fromBunker as any)
                .mockReturnValueOnce(firstSigner)
                .mockReturnValue(secondSigner);

            const pending = await service.startNostrConnect(initialRelays);
            const handlers = await getPendingNostrConnectHandlers();
            const oneventPromise = handlers.onevent({
                content: 'encrypted-content',
                pubkey: remoteSignerPubkey,
            });

            await vi.advanceTimersByTimeAsync(
                NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS,
            );
            await pending.cancel();
            await vi.advanceTimersByTimeAsync(
                NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS * 2,
            );
            await oneventPromise;

            await expect(pending.completion).rejects.toThrow(
                'Nostr Connect connection was cancelled',
            );
            expect(BunkerSigner.fromBunker).toHaveBeenCalledTimes(1);
            expect(firstSigner.close).toHaveBeenCalledTimes(1);
            expect(secondSigner.getPublicKey).not.toHaveBeenCalled();
            expect(service.isConnected()).toBe(false);
        });

        it('cancel 後の遅延 get_public_key success は runtime session を上書きしない', async () => {
            const remoteSignerPubkey = 'd'.repeat(64);
            const initialRelays = ['wss://relay.ready.example.com'];
            const sharedSecret = 'ab'.repeat(32);
            const delayedPublicKey = createDeferred<string>();
            const { nip44 } = await import('nostr-tools');
            const { BunkerSigner } = await import('nostr-tools/nip46');

            vi.mocked(nip44.decrypt).mockReturnValue(
                JSON.stringify({ result: sharedSecret }),
            );

            mockPool.subscribe.mockReturnValue({
                close: vi.fn(),
            });

            const delayedSigner = createMockNostrConnectSigner({
                remoteSignerPubkey,
                relays: initialRelays,
                sharedSecret,
                sendRequestResult: 'null',
                getPublicKeyPromise: delayedPublicKey.promise,
            });
            (BunkerSigner.fromBunker as any).mockReturnValue(delayedSigner);

            const pending = await service.startNostrConnect(initialRelays);
            const handlers = await getPendingNostrConnectHandlers();
            const oneventPromise = handlers.onevent({
                content: 'encrypted-content',
                pubkey: remoteSignerPubkey,
            });

            await pending.cancel();
            delayedPublicKey.resolve(TEST_USER_PUBKEY);
            await oneventPromise;

            await expect(pending.completion).rejects.toThrow(
                'Nostr Connect connection was cancelled',
            );
            expect(delayedSigner.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            expect(service.isConnected()).toBe(false);
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(
                mockStorage.getItem(`test:nip46-session-${TEST_USER_PUBKEY}`),
            ).toBeNull();
        });

        it('switch_relays timeout 後に fallback signer の get_public_key 検証が成功した場合は client-initial-unconfirmed として接続成功する', async () => {
            vi.useFakeTimers();

            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) => {
                if (
                    relay === 'wss://relay.ready.example.com'
                    || relay === 'wss://relay.backup-ready.example.com'
                ) {
                    return Promise.resolve({});
                }

                return Promise.reject(new Error('connection timed out'));
            });

            const pendingFlow = await createPendingFallbackNostrConnect({
                initialRelays: [
                    'wss://relay.ready.example.com',
                    'wss://relay.backup-ready.example.com',
                    'wss://relay.dead.example.com',
                ],
                sendRequestPromise: new Promise<string>(() => {
                    // never resolves
                }),
            });

            const oneventPromise = pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await vi.advanceTimersByTimeAsync(5000);
            await oneventPromise;

            await expect(pendingFlow.pending.completion).resolves.toBe(
                TEST_USER_PUBKEY,
            );
            expect(pendingFlow.closeSubscription).toHaveBeenCalled();
            expect(pendingFlow.interimSigner.close).toHaveBeenCalledTimes(1);
            expect(pendingFlow.fallbackSigner.getPublicKey).toHaveBeenCalledTimes(1);

            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, TEST_USER_PUBKEY)).toEqual({
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: pendingFlow.remoteSignerPubkey,
                relays: [
                    'wss://relay.ready.example.com',
                    'wss://relay.backup-ready.example.com',
                ],
                userPubkey: TEST_USER_PUBKEY,
                relayResolution: 'client-initial-unconfirmed',
            });
            expect(service.isConnected()).toBe(true);
        });

        it.each([
            ['nostr-tools 2.25.3 以降のエラー', { sendRequestError: new Error('nostr-tools/nip46: remote signer response has neither result nor error') }],
            ['空文字', { sendRequestResult: '' }],
        ])('switch_relays の返事に中身がない場合（%s）は、timeout と同じに扱い、待たずに接続成功する', async (_how, answer) => {
            const { pending, handlers, fallbackSigner, initialRelays, remoteSignerPubkey } =
                await createPendingFallbackNostrConnect(answer);
            vi.useFakeTimers();

            // No timer advances, so this would hang if it waited for the time limit.
            await handlers.onevent({ content: 'encrypted-content', pubkey: remoteSignerPubkey });

            await expect(pending.completion).resolves.toBe(TEST_USER_PUBKEY);
            expect(fallbackSigner.getPublicKey).toHaveBeenCalledTimes(1);
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, TEST_USER_PUBKEY)).toMatchObject({
                relays: initialRelays,
                relayResolution: 'client-initial-unconfirmed',
            });
        });

        it('switch_relays timeout 後に fallback signer の get_public_key も失敗した場合は session を保存せず接続失敗として cleanup する', async () => {
            vi.useFakeTimers();

            const pendingFlow = await createPendingFallbackNostrConnect({
                sendRequestPromise: new Promise<string>(() => {
                    // never resolves
                }),
                fallbackGetPublicKeyPromise: new Promise<string>(() => {
                    // never resolves
                }),
            });

            const oneventPromise = pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await vi.advanceTimersByTimeAsync(5000);
            await vi.advanceTimersByTimeAsync(5000);
            await oneventPromise;

            await expect(pendingFlow.pending.completion).rejects.toThrow(
                'Timed out waiting for get_public_key response',
            );
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(
                mockStorage.getItem(`test:nip46-session-${TEST_USER_PUBKEY}`),
            ).toBeNull();
            expect(pendingFlow.closeSubscription).toHaveBeenCalled();
            expect(pendingFlow.interimSigner.close).toHaveBeenCalledTimes(1);
            expect(pendingFlow.fallbackSigner.close).toHaveBeenCalledTimes(1);
            expect(service.isConnected()).toBe(false);
        });

        it('ready 完了直後の signer response でも取りこぼさず接続完了する', async () => {
            const pendingFlow = await createPendingFallbackNostrConnect();

            await pendingFlow.pending.ready;
            await pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await expect(pendingFlow.pending.completion).resolves.toBe(
                TEST_USER_PUBKEY,
            );
        });

        it('全 relay 接続失敗時は ready / completion の両方が失敗し cleanup される', async () => {
            mockPool.ensureRelay.mockReset().mockRejectedValue(
                new Error('connection timed out'),
            );

            const pending = await service.startNostrConnect([
                'wss://relay.example.com',
                'wss://relay.backup.example.com',
            ]);

            await expect(pending.ready).rejects.toThrow('Relay connection failed');
            await expect(pending.completion).rejects.toThrow('Relay connection failed');
            expect(mockPool.subscribe).not.toHaveBeenCalled();
            expect(mockPool.destroy).toHaveBeenCalled();
            expect(service.getSigner()).toBeNull();
        });

        it('completion failure でも unhandled rejection を発生させない', async () => {
            vi.useFakeTimers();

            const onUnhandledRejection = vi.fn();
            process.on('unhandledRejection', onUnhandledRejection);

            try {
                const pendingFlow = await createPendingFallbackNostrConnect({
                    sendRequestPromise: new Promise<string>(() => {
                        // never resolves
                    }),
                });

                const oneventPromise = pendingFlow.handlers.onevent({
                    content: 'encrypted-content',
                    pubkey: pendingFlow.remoteSignerPubkey,
                });

                await vi.advanceTimersByTimeAsync(5000);
                await oneventPromise;
                await Promise.resolve();
                await Promise.resolve();

                expect(onUnhandledRejection).not.toHaveBeenCalled();
                await expect(pendingFlow.pending.completion).resolves.toBe(
                    TEST_USER_PUBKEY,
                );
            } finally {
                process.off('unhandledRejection', onUnhandledRejection);
            }
        });

        it('timeout した switch_relays の遅延 response は成功済み session.relays や runtime signer を上書きしない', async () => {
            vi.useFakeTimers();

            const delayedSwitchRelays = createDeferred<string>();
            const pendingFlow = await createPendingFallbackNostrConnect({
                sendRequestPromise: delayedSwitchRelays.promise,
            });

            const oneventPromise = pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            await vi.advanceTimersByTimeAsync(5000);
            await oneventPromise;
            await expect(pendingFlow.pending.completion).resolves.toBe(
                TEST_USER_PUBKEY,
            );

            expect(pendingFlow.interimSigner.close).toHaveBeenCalledTimes(1);
            expect(pendingFlow.fallbackSigner.sendRequest).not.toHaveBeenCalledWith(
                'switch_relays',
                [],
            );

            delayedSwitchRelays.resolve(JSON.stringify(['wss://relay.late.example.com']));
            await Promise.resolve();
            await Promise.resolve();

            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, TEST_USER_PUBKEY)).toEqual({
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: pendingFlow.remoteSignerPubkey,
                relays: pendingFlow.initialRelays,
                userPubkey: TEST_USER_PUBKEY,
                relayResolution: 'client-initial-unconfirmed',
            });
        });

        it('client-initial fallback で保存した session は reconnect / rebuild に initial relay を使える', async () => {
            const pendingFlow = await createPendingFallbackNostrConnect({
                initialRelays: ['wss://relay.initial.example.com'],
                sendRequestError: 'unsupported method: switch_relays',
                userPubkey: TEST_USER_PUBKEY,
            });

            await pendingFlow.handlers.onevent({
                content: 'encrypted-content',
                pubkey: pendingFlow.remoteSignerPubkey,
            });

            const pubkey = await pendingFlow.pending.completion;
            service.saveSession(mockStorage, pubkey);
            const savedSession = await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, pubkey);

            expect(savedSession).toEqual({
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: pendingFlow.remoteSignerPubkey,
                relays: ['wss://relay.initial.example.com'],
                userPubkey: TEST_USER_PUBKEY,
                relayResolution: 'client-initial-fallback',
            });

            const restoredService = new Nip46Service({ storageKeys: TEST_STORAGE_KEYS, clientMetadata: EXPECTED_NIP46_CLIENT_METADATA });
            const { BunkerSigner } = await import('nostr-tools/nip46');
            const reconnectSigner = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(
                        method === 'get_public_key'
                            ? TEST_USER_PUBKEY
                            : 'ack',
                    ),
                ),
                getPublicKey: vi.fn().mockResolvedValue(TEST_USER_PUBKEY),
                bp: {
                    pubkey: pendingFlow.remoteSignerPubkey,
                    relays: ['wss://relay.initial.example.com'],
                    secret: null,
                },
                close: vi.fn().mockResolvedValue(undefined),
            };
            const rebuiltSigner = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(method === 'get_public_key' ? TEST_USER_PUBKEY : 'ack'),
                ),
                getPublicKey: vi.fn().mockResolvedValue(TEST_USER_PUBKEY),
                bp: {
                    pubkey: pendingFlow.remoteSignerPubkey,
                    relays: ['wss://relay.initial.example.com'],
                    secret: null,
                },
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any)
                .mockReset()
                .mockReturnValueOnce(reconnectSigner)
                .mockReturnValueOnce(rebuiltSigner);

            await restoredService.reconnect(savedSession!);
            expect((BunkerSigner.fromBunker as any).mock.calls[0][1]).toEqual({
                pubkey: pendingFlow.remoteSignerPubkey,
                relays: ['wss://relay.initial.example.com'],
                secret: null,
            });

            restoredService.bindSessionPersistence(mockStorage, pubkey);
            expect(await restoredService.ensureConnection()).toBe(true);
            expect((BunkerSigner.fromBunker as any).mock.calls[1][1]).toEqual({
                pubkey: pendingFlow.remoteSignerPubkey,
                relays: ['wss://relay.initial.example.com'],
                secret: null,
            });

            expect(reconnectSigner.sendRequest).not.toHaveBeenCalledWith('ping', []);
            expect(rebuiltSigner.sendRequest).not.toHaveBeenCalledWith('ping', []);
        });

        it('switch_relays publish failure では session を保存せず接続失敗する', async () => {
            const {
                pending,
                handlers,
            } = await createPendingFallbackNostrConnect({
                sendRequestError: new Error('publish failed'),
            });

            await handlers.onevent({
                content: 'encrypted-content',
                pubkey: 'd'.repeat(64),
            });

            await expect(pending.completion).rejects.toThrow('publish failed');
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(
                mockStorage.getItem(`test:nip46-session-${TEST_USER_PUBKEY}`),
            ).toBeNull();
            expect(service.isConnected()).toBe(false);
        });

        it('connect response 自体が失敗した場合は session を保存せず接続失敗する', async () => {
            const pending = await service.startNostrConnect([
                'wss://relay.example.com',
            ]);

            // Each new attempt loses its relays too.
            vi.useFakeTimers();
            await getPendingNostrConnectHandlers();
            for (const wait of [...NIP46_RELAY_RETRY_MS, 0]) {
                mockPool.subscribe.mock.lastCall![2].onclose([]);
                await vi.advanceTimersByTimeAsync(wait);
            }
            expect(mockPool.subscribe).toHaveBeenCalledTimes(NIP46_RELAY_RETRY_MS.length + 1);

            await expect(pending.completion).rejects.toMatchObject({
                code: 'nostrconnect_timeout',
                message: 'Nostr Connect timed out before the remote signer connected',
            });
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect(
                mockStorage.getItem(`test:nip46-session-${TEST_USER_PUBKEY}`),
            ).toBeNull();
            expect(service.isConnected()).toBe(false);
        });

        it('bunker connect request と nostrconnect URI は同じ permission 定義を使う', async () => {
            const { mockBp, mockSigner } = await connectService({ secret: 'test-secret' });
            const { createNostrConnectURI } = await import('nostr-tools/nip46');

            await service.startNostrConnect(['wss://relay.example.com']);

            expect(mockSigner.sendRequest).toHaveBeenCalledWith(
                'connect',
                [
                    mockBp.pubkey,
                    'test-secret',
                    DEFAULT_PERMS,
                    JSON.stringify(EXPECTED_NIP46_CLIENT_METADATA),
                ],
            );
            expect(createNostrConnectURI).toHaveBeenCalledWith(
                expect.objectContaining({
                    perms: [...NIP46_DEFAULT_PERMISSIONS],
                    ...EXPECTED_NIP46_CLIENT_METADATA,
                }),
            );
        });

        it('permissions を渡すと bunker connect と nostrconnect URI がその権限を求める', async () => {
            service = new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                permissions: ['get_public_key', 'sign_event:1', 'sign_event:1'],
            });
            const { mockBp, mockSigner } = await connectService({ secret: 'test-secret' });
            const { createNostrConnectURI } = await import('nostr-tools/nip46');

            await service.startNostrConnect(['wss://relay.example.com']);

            expect(mockSigner.sendRequest).toHaveBeenCalledWith(
                'connect',
                [
                    mockBp.pubkey,
                    'test-secret',
                    'get_public_key,sign_event:1',
                    JSON.stringify(EXPECTED_NIP46_CLIENT_METADATA),
                ],
            );
            expect(createNostrConnectURI).toHaveBeenCalledWith(
                expect.objectContaining({ perms: ['get_public_key', 'sign_event:1'] }),
            );
        });

        it('permissions を省略すると公開鍵だけを求める', () => {
            expect(NIP46_DEFAULT_PERMISSIONS).toEqual(['get_public_key']);
            expect(Object.isFrozen(NIP46_DEFAULT_PERMISSIONS)).toBe(true);
        });

        it('permissions は渡した時点の内容を使い、後から配列を変えても影響しない', async () => {
            const permissions = ['get_public_key', 'sign_event:1'];
            service = new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                permissions,
            });
            permissions.push('sign_event:4');
            const { mockSigner } = await connectService({ secret: 'test-secret' });

            expect(mockSigner.sendRequest).toHaveBeenCalledWith(
                'connect',
                expect.arrayContaining(['get_public_key,sign_event:1']),
            );
        });

        it.each([
            ['an array', 'get_public_key' as unknown as string[]],
            ['a non-empty array', []],
            ['strings', [1] as unknown as string[]],
            ['non-empty strings', ['']],
            ['strings without commas', ['get_public_key,sign_event:1']],
            ['strings without spaces', ['sign_event: 1']],
        ])('permissions must be %s', (_label, permissions) => {
            expect(() => new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                permissions,
            })).toThrow(TypeError);
        });

        it('metadata付き bunker connect が失敗した場合は既存の metadataなし fallback を試す', async () => {
            const sendRequest = vi.fn()
                .mockRejectedValueOnce(new Error('unsupported client metadata'))
                .mockResolvedValueOnce('ack')
                .mockResolvedValueOnce(TEST_USER_PUBKEY);

            const { mockBp, mockSigner } = await connectService({
                secret: 'test-secret',
                signerOverrides: { sendRequest },
            });

            expect(mockSigner.sendRequest).toHaveBeenNthCalledWith(
                1,
                'connect',
                [
                    mockBp.pubkey,
                    'test-secret',
                    DEFAULT_PERMS,
                    JSON.stringify(EXPECTED_NIP46_CLIENT_METADATA),
                ],
            );
            expect(mockSigner.sendRequest).toHaveBeenNthCalledWith(
                2,
                'connect',
                [mockBp.pubkey, 'test-secret', DEFAULT_PERMS],
            );
        });
    });

    describe('初期状態', () => {
        it('getSigner: 未接続時はnullを返す', () => {
            expect(service.getSigner()).toBeNull();
        });

        it('getUserPubkey: 未接続時はnullを返す', () => {
            expect(service.getUserPubkey()).toBeNull();
        });

        it('isConnected: 未接続時はfalseを返す', () => {
            expect(service.isConnected()).toBe(false);
        });
    });

    describe('disconnect', () => {
        it('接続後にdisconnectを二重呼び出ししてもエラーにならない', async () => {
            await connectService();
            await service.disconnect();
            await service.disconnect(); // 二重呼び出し → エラーにならない
            expect(service.isConnected()).toBe(false);
        });

        it('接続済みの場合close()を呼び状態をクリア', async () => {
            const { mockSigner } = await connectService();
            expect(service.isConnected()).toBe(true);

            await service.disconnect();
            expect(mockSigner.close).toHaveBeenCalled();
            expect(mockPool.destroy).toHaveBeenCalled();
            expect(service.isConnected()).toBe(false);
            expect(service.getSigner()).toBeNull();
            expect(service.getUserPubkey()).toBeNull();
        });

        it('未接続の場合は何もしない', async () => {
            await service.disconnect(); // エラーにならない
            expect(service.isConnected()).toBe(false);
        });
    });

    describe('セッション管理', () => {
        it.each([undefined, false, true])('loadSession: 旧pingVerified=%sを無視して既存保存形式を読み取る', async (pingVerified) => {
            const session: Nip46SessionData = {
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: 'd'.repeat(64),
                relays: ['wss://relay.test.com'],
                userPubkey: TEST_RECONNECT_PUBKEY,
                relayResolution: 'signer-negotiated',
            };
            for (const pubkeyHex of [undefined, session.userPubkey]) {
                const key = pubkeyHex ? `test:nip46-session-${pubkeyHex}` : 'test:nip46-session';
                const stored = JSON.stringify({ ...session, pingVerified });
                mockStorage.setItem(key, stored);

                expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, pubkeyHex)).toEqual(session);
                expect(mockStorage.getItem(key)).toBe(stored);
            }
        });

        it('saveSession: セッションデータをlocalStorageに保存', async () => {
            await connectService({
                remoteSignerPubkey: 'b'.repeat(64),
                relays: ['wss://relay1.example.com', 'wss://relay2.example.com'],
            });
            service.saveSession(mockStorage);

            const saved = mockStorage.getItem('test:nip46-session');
            expect(saved).not.toBeNull();

            const parsed = JSON.parse(saved!);
            expect(parsed.remoteSignerPubkey).toBe('b'.repeat(64));
            expect(parsed.relays).toEqual(['wss://relay1.example.com', 'wss://relay2.example.com']);
            expect(parsed.userPubkey).toBe(TEST_USER_PUBKEY);
            expect(typeof parsed.clientSecretKeyHex).toBe('string');
            expect(parsed).not.toHaveProperty('pingVerified');
        });

        it('saveSession: clientKeyProtection があればクライアント鍵を封をして保存する', async () => {
            const protection = createDeviceBoundClientKeyProtection({
                indexedDB,
                crypto: globalThis.crypto,
                databaseName: 'nip46-service-test-device-keys',
                additionalData: 'nip46-service-test:nip46-client-key:v1',
            });
            service = new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                clientKeyProtection: protection,
            });
            await connectService({
                remoteSignerPubkey: 'b'.repeat(64),
                relays: ['wss://relay1.example.com'],
            });
            const key = `test:nip46-session-${TEST_USER_PUBKEY}`;
            const saved = service.saveSession(mockStorage, TEST_USER_PUBKEY);
            // Nothing is written while the key is being sealed, not even in the clear.
            expect(mockStorage.getItem(key)).toBeNull();
            await saved;
            const parsed = JSON.parse(mockStorage.getItem(key)!);
            expect(parsed).not.toHaveProperty('clientSecretKeyHex');
            expect(parsed.sealedClientSecretKey).toMatchObject({ version: 1 });
            const loaded = await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, TEST_USER_PUBKEY, service.clientKeyProtection);
            expect(loaded?.clientSecretKeyHex).toMatch(/^[0-9a-f]{64}$/);
            expect(loaded?.remoteSignerPubkey).toBe('b'.repeat(64));
        });

        it('saveSession: 封が終わらなくても、上限の時間でログインを進められる', async () => {
            const sealing = createDeferred<{ version: 1; iv: string; ciphertext: string }>();
            service = new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                clientKeyProtection: { seal: () => sealing.promise, unseal: () => Promise.reject(new Error('unused')) },
            });
            await connectService();
            const key = `test:nip46-session-${TEST_USER_PUBKEY}`;
            vi.useFakeTimers();
            try {
                const settled = vi.fn();
                void service.saveSession(mockStorage, TEST_USER_PUBKEY).then(settled);
                await vi.advanceTimersByTimeAsync(NIP46_SESSION_SAVE_WAIT_MS - 1);
                expect(settled).not.toHaveBeenCalled();
                await vi.advanceTimersByTimeAsync(1);
                expect(settled).toHaveBeenCalledOnce();
                expect(mockStorage.getItem(key)).toBeNull();

                // The write goes on, so a late seal still puts the session on record.
                sealing.resolve({ version: 1, iv: 'iv', ciphertext: 'sealed' });
                await vi.advanceTimersByTimeAsync(0);
                expect(mockStorage.getItem(key)).toContain('sealed');
                expect(vi.getTimerCount()).toBe(0);
            } finally {
                vi.useRealTimers();
            }
        });

        it('saveSession: 保存に失敗しても拒否しない', async () => {
            const warn = vi.fn();
            service = new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                clientKeyProtection: {
                    seal: async () => ({ version: 1, iv: 'iv', ciphertext: 'sealed' }),
                    unseal: () => Promise.reject(new Error('unused')),
                },
                logger: { debug: vi.fn(), warn, error: vi.fn() },
            });
            await connectService();
            mockStorage.setItem = () => { throw new Error('quota'); };

            await expect(service.saveSession(mockStorage, TEST_USER_PUBKEY)).resolves.toBeUndefined();
            expect(warn).toHaveBeenCalledWith('nip46_session_write_failed', { stage: 'write', reason: 'storage' });
        });

        it('saveSession: pubkeyHex指定時にprefixキーで保存', async () => {
            await connectService({
                remoteSignerPubkey: 'b'.repeat(64),
                relays: ['wss://relay1.example.com'],
            });
            service.saveSession(mockStorage, TEST_USER_PUBKEY);

            // per-userキーに保存される
            const saved = mockStorage.getItem(`test:nip46-session-${TEST_USER_PUBKEY}`);
            expect(saved).not.toBeNull();
            // legacyキーには保存されない
            expect(mockStorage.getItem('test:nip46-session')).toBeNull();
        });

        it('saveSession は last-used NIP-46 relay candidates を上書きしない', async () => {
            mockStorage.setItem(
                'test:nip46-connect-relays',
                JSON.stringify(['wss://ui-relay.example.com/']),
            );
            await connectService({
                remoteSignerPubkey: 'b'.repeat(64),
                relays: ['wss://relay1.example.com'],
            });

            service.saveSession(mockStorage, TEST_USER_PUBKEY);

            expect(mockStorage.getItem('test:nip46-connect-relays')).toBe(
                JSON.stringify(['wss://ui-relay.example.com/']),
            );
        });

        it('loadSession: 保存済みセッションを復元', async () => {
            const sessionData = {
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: 'c'.repeat(64),
                relays: ['wss://relay.test.com'],
                userPubkey: 'user-pub',
                relayResolution: 'signer-negotiated',
            };
            mockStorage.setItem('test:nip46-session', JSON.stringify(sessionData));

            const loaded = await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS);
            expect(loaded).toEqual(sessionData);
        });

        it('loadSession: 保存済み relay の終了済み URL を除外する', async () => {
            const sessionData = {
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: 'c'.repeat(64),
                relays: [DECOMMISSIONED_RELAYS[2], 'wss://relay.test.com'],
                userPubkey: 'user-pub',
            };
            mockStorage.setItem('test:nip46-session', JSON.stringify(sessionData));

            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS)).toEqual({
                ...sessionData,
                relays: ['wss://relay.test.com'],
            });
        });

        it('loadSession: pubkeyHex指定時にprefixキーから読み取る', async () => {
            const sessionData = {
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: 'c'.repeat(64),
                relays: ['wss://relay.test.com'],
                userPubkey: 'user-pub',
            };
            mockStorage.setItem('test:nip46-session-user-pub', JSON.stringify(sessionData));

            const loaded = await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, 'user-pub');
            expect(loaded).toEqual(sessionData);
            // legacyキーからは読まない
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS)).toBeNull();
        });

        it('loadSession: 追加属性がないlegacyセッションを読み取る', async () => {
            const sessionData = {
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: 'c'.repeat(64),
                relays: ['wss://relay.test.com'],
                userPubkey: 'user-pub',
            };
            mockStorage.setItem('test:nip46-session', JSON.stringify(sessionData));

            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS)).toEqual({
                ...sessionData,
            });
        });

        it('clearSession: pubkeyHex指定時にprefixキーを削除', () => {
            mockStorage.setItem('test:nip46-session-mypub', 'data');
            mockStorage.setItem('test:nip46-session', 'legacy-data');
            Nip46Service.clearSession(mockStorage, TEST_STORAGE_KEYS, 'mypub');
            expect(mockStorage.getItem('test:nip46-session-mypub')).toBeNull();
            // legacyキーは残る
            expect(mockStorage.getItem('test:nip46-session')).toBe('legacy-data');
        });

        it('loadSession: データがない場合null', async () => {
            const loaded = await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS);
            expect(loaded).toBeNull();
        });

        it('loadSession: 不正なJSONの場合null', async () => {
            mockStorage.setItem('test:nip46-session', 'not-json');
            const loaded = await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS);
            expect(loaded).toBeNull();
        });

        it('clearSession: セッションを削除', () => {
            mockStorage.setItem('test:nip46-session', 'data');
            Nip46Service.clearSession(mockStorage, TEST_STORAGE_KEYS);
            expect(mockStorage.getItem('test:nip46-session')).toBeNull();
        });
    });

    describe('reconnect', () => {
        it('保存済みセッションから再接続（pingなし）', async () => {
            const { sessionData, mockSigner, pubkey, BunkerSigner } = await reconnectService();

            expect(pubkey).toBe(TEST_RECONNECT_PUBKEY);
            expect(service.isConnected()).toBe(true);
            expect(BunkerSigner.fromBunker).toHaveBeenCalled();
            // 復元は get_public_key の1往復だけで live identity を検証し、
            // connect や追加の接続確認は送らない。switch_relays は、復元の完了を待たせずに裏で送る。
            expect(mockSigner.sendRequest.mock.calls).toEqual([['get_public_key', []], ['switch_relays', []]]);
            expect(mockSigner.getPublicKey).not.toHaveBeenCalled();
            service.saveSession(mockStorage, sessionData.userPubkey);
            expect(JSON.parse(mockStorage.getItem(`test:nip46-session-${TEST_RECONNECT_PUBKEY}`)!)).toEqual(sessionData);
        });

        it('フェーズ別の所要時間をphase・outcome・durationMsだけでログに出す', async () => {
            const debugSpy = vi.spyOn(console, 'debug').mockImplementation(() => { });

            try {
                const { sessionData } = await reconnectService();

                const timingCalls = debugSpy.mock.calls.filter(
                    ([message]) => message === '[NIP-46] phase timing',
                );
                expect(timingCalls.map(([, detail]) => detail.phase)).toEqual([
                    'relay-connect',
                    'get_public_key',
                    'reconnect',
                    'switch_relays',
                ]);
                for (const [, detail] of timingCalls) {
                    expect(Object.keys(detail).sort()).toEqual([
                        'durationMs',
                        'outcome',
                        'phase',
                    ]);
                    expect(detail.outcome).toBe('success');
                    expect(detail.durationMs).toEqual(expect.any(Number));
                }
                expectConsoleCallsNotToContain([debugSpy], [
                    sessionData.clientSecretKeyHex,
                    sessionData.remoteSignerPubkey,
                    sessionData.userPubkey,
                    sessionData.relays[0],
                ]);
            } finally {
                debugSpy.mockRestore();
            }
        });

        it('get_public_keyのtimeoutはtimeoutとして計測ログに残す', async () => {
            vi.useFakeTimers();
            const debugSpy = vi.spyOn(console, 'debug').mockImplementation(() => { });

            try {
                const reconnect = reconnectService({
                    signerOverrides: {
                        sendRequest: vi.fn().mockImplementation((method: string) =>
                            method === 'connect'
                                ? Promise.resolve('ack')
                                : new Promise<string>(() => { }),
                        ),
                    },
                });
                const reconnectFailure = expect(reconnect).rejects.toThrow(
                    'Timed out waiting for get_public_key response',
                );
                await vi.advanceTimersByTimeAsync(5000);
                await reconnectFailure;

                expect(debugSpy).toHaveBeenCalledWith('[NIP-46] phase timing', {
                    phase: 'get_public_key',
                    outcome: 'timeout',
                    durationMs: 5000,
                });
                expect(debugSpy).toHaveBeenCalledWith('[NIP-46] phase timing', {
                    phase: 'reconnect',
                    outcome: 'failure',
                    durationMs: 5000,
                });
            } finally {
                debugSpy.mockRestore();
            }
        });

        it('reconnectは先頭の遅延relayを待たず全session candidateをruntime signerへ渡す', async () => {
            const slowConnection = createDeferred<unknown>();
            const relays = ['wss://slow.example.com', 'wss://fast.example.com'];
            mockPool.ensureRelay.mockImplementation((relay: string) =>
                relay === relays[0] ? slowConnection.promise : Promise.resolve({}),
            );

            const { BunkerSigner, sessionData } = await reconnectService({ relays });

            expect(mockPool.ensureRelay).toHaveBeenCalledWith(relays[1], expect.any(Object));
            expect((BunkerSigner.fromBunker as any).mock.calls[0][1].relays).toEqual(relays);
            service.saveSession(mockStorage, sessionData.userPubkey);
            expect((await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, sessionData.userPubkey))?.relays).toEqual(relays);
        });

        it('get_public_keyがerror応答ならconnectを送ってから再検証し、metadataなしfallbackも試す', async () => {
            const sendRequest = vi.fn()
                .mockRejectedValueOnce(new Error('not connected'))
                .mockRejectedValueOnce(new Error('unsupported client metadata'))
                .mockResolvedValueOnce('ack')
                .mockResolvedValueOnce(TEST_RECONNECT_PUBKEY);

            const { sessionData, mockSigner, pubkey } = await reconnectService({
                signerOverrides: { sendRequest },
            });

            expect(pubkey).toBe(TEST_RECONNECT_PUBKEY);
            expect(mockSigner.sendRequest.mock.calls).toEqual([
                ['get_public_key', []],
                [
                    'connect',
                    [
                        sessionData.remoteSignerPubkey,
                        '',
                        DEFAULT_PERMS,
                        JSON.stringify(EXPECTED_NIP46_CLIENT_METADATA),
                    ],
                ],
                ['connect', [sessionData.remoteSignerPubkey, '', DEFAULT_PERMS]],
                ['get_public_key', []],
                ['switch_relays', []],
            ]);
        });

        it('保存済み session の再検証で送る connect も permissions を使う', async () => {
            service = new Nip46Service({
                storageKeys: TEST_STORAGE_KEYS,
                clientMetadata: EXPECTED_NIP46_CLIENT_METADATA,
                permissions: ['get_public_key', 'sign_event:1'],
            });
            const sendRequest = vi.fn()
                .mockRejectedValueOnce(new Error('not connected'))
                .mockResolvedValueOnce('ack')
                .mockResolvedValueOnce(TEST_RECONNECT_PUBKEY);

            const { sessionData, mockSigner } = await reconnectService({ signerOverrides: { sendRequest } });

            expect(mockSigner.sendRequest.mock.calls[1]).toEqual([
                'connect',
                [
                    sessionData.remoteSignerPubkey,
                    '',
                    'get_public_key,sign_event:1',
                    JSON.stringify(EXPECTED_NIP46_CLIENT_METADATA),
                ],
            ]);
        });

        it('get_public_keyが無応答ならconnectへfallbackせず失敗する', async () => {
            vi.useFakeTimers();
            const sendRequest = vi.fn().mockImplementation(() => new Promise<string>(() => { }));

            const reconnect = reconnectService({ signerOverrides: { sendRequest } });
            const reconnectFailure = expect(reconnect).rejects.toThrow(
                'Timed out waiting for get_public_key response',
            );
            await vi.advanceTimersByTimeAsync(5000);
            await reconnectFailure;

            expect(sendRequest.mock.calls).toEqual([['get_public_key', []]]);
        });

        it('relayResolution が無い既存 session でも安全に再接続できる', async () => {
            const { pubkey } = await reconnectService({
                relayResolution: undefined,
            });

            expect(pubkey).toBe(TEST_RECONNECT_PUBKEY);
            expect(service.isConnected()).toBe(true);
        });

        it('live identity mismatchではcandidateだけをcleanupし、runtimeをcommitしない', async () => {
            const { BunkerSigner } = await import('nostr-tools/nip46');
            const session = {
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: 'd'.repeat(64),
                relays: ['wss://relay.test.com'],
                userPubkey: TEST_RECONNECT_PUBKEY,
            };
            const candidate = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(method === 'connect' ? 'ack' : TEST_USER_PUBKEY),
                ),
                getPublicKey: vi.fn(),
                bp: { pubkey: session.remoteSignerPubkey, relays: session.relays, secret: null },
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(candidate);

            await expect(service.reconnect(session)).rejects.toMatchObject({
                code: 'identity_mismatch',
                message: 'Remote signer returned an unexpected user public key',
            });
            expect(candidate.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            expect(candidate.getPublicKey).not.toHaveBeenCalled();
            expect(candidate.close).toHaveBeenCalledOnce();
            expect(service.getSigner()).toBeNull();
            expect(service.getUserPubkey()).toBeNull();
        });

        it('live identity timeout後のlate responseをruntimeへ反映しない', async () => {
            vi.useFakeTimers();
            const { BunkerSigner } = await import('nostr-tools/nip46');
            const identity = createDeferred<string>();
            const session = {
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: 'd'.repeat(64),
                relays: ['wss://relay.test.com'],
                userPubkey: TEST_RECONNECT_PUBKEY,
            };
            const candidate = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    method === 'connect' ? Promise.resolve('ack') : identity.promise,
                ),
                getPublicKey: vi.fn(),
                bp: { pubkey: session.remoteSignerPubkey, relays: session.relays, secret: null },
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(candidate);

            const reconnect = service.reconnect(session);
            const reconnectFailure = expect(reconnect).rejects.toThrow(
                'Timed out waiting for get_public_key response',
            );
            await vi.advanceTimersByTimeAsync(5000);
            await reconnectFailure;
            identity.resolve(TEST_RECONNECT_PUBKEY);
            await Promise.resolve();

            expect(candidate.close).toHaveBeenCalledOnce();
            expect(service.getSigner()).toBeNull();
            expect(service.getUserPubkey()).toBeNull();
        });

        it('auth challengeではURLを受け取らずcandidateをcleanupする', async () => {
            const { BunkerSigner } = await import('nostr-tools/nip46');
            const identity = createDeferred<string>();
            const session = {
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: 'd'.repeat(64),
                relays: ['wss://relay.test.com'],
                userPubkey: TEST_RECONNECT_PUBKEY,
            };
            const candidate = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    method === 'connect' ? Promise.resolve('ack') : identity.promise,
                ),
                getPublicKey: vi.fn(),
                bp: { pubkey: session.remoteSignerPubkey, relays: session.relays, secret: null },
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(candidate);

            const reconnect = service.reconnect(session);
            await vi.waitFor(() => {
                expect(candidate.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            });
            const options = (BunkerSigner.fromBunker as any).mock.calls[0][2];
            options.onauth('https://secret.example/auth');

            await expect(reconnect).rejects.toThrow(
                'Remote signer requested authentication, which is not supported here',
            );
            expect(candidate.close).toHaveBeenCalledOnce();
            expect(service.getSigner()).toBeNull();
        });
    });

    describe('restoreSessionInBackground', () => {
        const session: Nip46SessionData = {
            clientSecretKeyHex: 'ab'.repeat(32),
            remoteSignerPubkey: 'd'.repeat(64),
            relays: ['wss://relay.test.com'],
            userPubkey: TEST_RECONNECT_PUBKEY,
        };

        async function restoreWithSigner(
            signer: ReturnType<typeof createMockNostrConnectSigner>,
        ) {
            const { BunkerSigner } = await import('nostr-tools/nip46');
            vi.mocked(BunkerSigner.fromBunker).mockReturnValue(signer as any);
            return await service.restoreSessionInBackground(session, {
                storage: mockStorage,
                pubkeyHex: session.userPubkey,
            });
        }

        it('signerの応答を待たずに保存済みpubkeyを返し、検証完了までsignerを渡さない', async () => {
            const identity = createDeferred<string>();
            const signer = createMockNostrConnectSigner({
                getPublicKeyPromise: identity.promise,
            });

            await expect(restoreWithSigner(signer)).resolves.toBe(session.userPubkey);

            expect(service.hasRecoverableSession()).toBe(true);
            expect(service.isConnected()).toBe(false);
            expect(service.getSigner()).toBeNull();

            let resolvedSigner: Nip46SignerAdapter | null | undefined;
            const signerPromise = service.getSignerForSession(session.userPubkey)
                .then((value) => {
                    resolvedSigner = value;
                    return value;
                });
            await vi.waitFor(() => {
                expect(signer.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            });
            expect(resolvedSigner).toBeUndefined();

            identity.resolve(session.userPubkey);

            const verifiedSigner = await signerPromise;
            expect(verifiedSigner).not.toBeNull();
            expect(verifiedSigner).toBe(service.getSigner());
            expect(service.isConnected()).toBe(true);
            expect(signer.sendRequest.mock.calls).toEqual([['get_public_key', []], ['switch_relays', []]]);
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, session.userPubkey)).toEqual(session);
        });

        it('検証中のsessionも、そのアカウントのsessionとして扱い、disconnect後は扱わない', async () => {
            const identity = createDeferred<string>();
            await restoreWithSigner(createMockNostrConnectSigner({ getPublicKeyPromise: identity.promise }));

            expect(service.isConnected()).toBe(false);
            expect(service.hasSessionFor(session.userPubkey)).toBe(true);
            expect(service.hasSessionFor(TEST_USER_PUBKEY)).toBe(false);

            await service.disconnect();
            expect(service.hasSessionFor(session.userPubkey)).toBe(false);
        });

        it('利用可能なrelayがないsessionは復元せず失敗する', async () => {
            const { BunkerSigner } = await import('nostr-tools/nip46');

            await expect(service.restoreSessionInBackground({
                ...session,
                relays: ['https://not-a-relay.example.com'],
            })).rejects.toThrow('Relay connection failed');

            expect(service.hasRecoverableSession()).toBe(false);
            expect(BunkerSigner.fromBunker).not.toHaveBeenCalled();
        });

        it('live identityが不一致ならsignerを渡さず、handlerへsessionのpubkeyを通知する', async () => {
            const onMismatch = vi.fn();
            service.setIdentityMismatchHandler(onMismatch);
            const signer = createMockNostrConnectSigner({
                getPublicKeyResult: TEST_USER_PUBKEY,
            });

            await restoreWithSigner(signer);
            await vi.waitFor(() => {
                expect(onMismatch).toHaveBeenCalledWith(session.userPubkey);
            });

            expect(service.getSigner()).toBeNull();
            expect(signer.close).toHaveBeenCalled();
        });

        it('signerが無応答ならhandlerを呼ばず、sessionを保持して次の署名要求で再接続する', async () => {
            vi.useFakeTimers();
            const onMismatch = vi.fn();
            service.setIdentityMismatchHandler(onMismatch);
            const { BunkerSigner } = await import('nostr-tools/nip46');
            const silentSigner = createMockNostrConnectSigner({
                getPublicKeyPromise: new Promise<string>(() => { }),
            });
            const respondingSigner = createMockNostrConnectSigner({
                getPublicKeyResult: session.userPubkey,
            });
            vi.mocked(BunkerSigner.fromBunker)
                .mockReturnValueOnce(silentSigner as any)
                .mockReturnValue(respondingSigner as any);

            await service.restoreSessionInBackground(session, {
                storage: mockStorage,
                pubkeyHex: session.userPubkey,
            });
            await vi.advanceTimersByTimeAsync(5000);

            expect(onMismatch).not.toHaveBeenCalled();
            expect(service.getSigner()).toBeNull();
            expect(service.hasRecoverableSession()).toBe(true);

            const signer = await service.getSignerForSession(session.userPubkey);
            expect(signer).not.toBeNull();
            expect(signer).toBe(service.getSigner());
        });

        it('検証完了前にdisconnectした場合はruntimeをcommitせずhandlerも呼ばない', async () => {
            const onMismatch = vi.fn();
            service.setIdentityMismatchHandler(onMismatch);
            const identity = createDeferred<string>();
            const signer = createMockNostrConnectSigner({
                getPublicKeyPromise: identity.promise,
            });

            await restoreWithSigner(signer);
            await vi.waitFor(() => {
                expect(signer.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            });
            await service.disconnect();
            identity.resolve(TEST_USER_PUBKEY);
            await vi.waitFor(() => {
                expect(signer.close).toHaveBeenCalled();
            });

            expect(onMismatch).not.toHaveBeenCalled();
            expect(service.getSigner()).toBeNull();
            expect(service.hasRecoverableSession()).toBe(false);
            expect(mockStorage.getItem(`test:nip46-session-${session.userPubkey}`)).toBeNull();
        });

        it('同じsessionを復元し直した後は、古い検証の不一致をhandlerへ通知しない', async () => {
            const onMismatch = vi.fn();
            service.setIdentityMismatchHandler(onMismatch);
            const { BunkerSigner } = await import('nostr-tools/nip46');
            const staleIdentity = createDeferred<string>();
            const staleSigner = createMockNostrConnectSigner({
                getPublicKeyPromise: staleIdentity.promise,
            });
            const currentSigner = createMockNostrConnectSigner({
                getPublicKeyResult: session.userPubkey,
                sendRequestResult: 'null',
            });
            vi.mocked(BunkerSigner.fromBunker)
                .mockReturnValueOnce(staleSigner as any)
                .mockReturnValue(currentSigner as any);
            const persistence = { storage: mockStorage, pubkeyHex: session.userPubkey };

            await service.restoreSessionInBackground(session, persistence);
            await vi.waitFor(() => {
                expect(staleSigner.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            });
            await service.disconnect();
            await service.restoreSessionInBackground(session, persistence);
            const verifiedSigner = await service.getSignerForSession(session.userPubkey);
            expect(verifiedSigner).not.toBeNull();

            staleIdentity.resolve(TEST_USER_PUBKEY);
            await vi.waitFor(() => {
                expect(staleSigner.close).toHaveBeenCalled();
            });
            await Promise.resolve();

            expect(onMismatch).not.toHaveBeenCalled();
            expect(service.getSigner()).toBe(verifiedSigner);
        });

        it('同じsessionを復元し直した後は、古い検証が成功してもそのruntimeを採用しない', async () => {
            const { BunkerSigner } = await import('nostr-tools/nip46');
            const staleIdentity = createDeferred<string>();
            const currentIdentity = createDeferred<string>();
            const staleSigner = createMockNostrConnectSigner({
                getPublicKeyPromise: staleIdentity.promise,
            });
            const currentSigner = createMockNostrConnectSigner({
                getPublicKeyPromise: currentIdentity.promise,
            });
            vi.mocked(BunkerSigner.fromBunker)
                .mockReturnValueOnce(staleSigner as any)
                .mockReturnValue(currentSigner as any);
            const persistence = { storage: mockStorage, pubkeyHex: session.userPubkey };

            await service.restoreSessionInBackground(session, persistence);
            await vi.waitFor(() => {
                expect(staleSigner.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            });
            await service.disconnect();
            await service.restoreSessionInBackground(session, persistence);
            await vi.waitFor(() => {
                expect(currentSigner.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            });

            staleIdentity.resolve(session.userPubkey);
            await vi.waitFor(() => {
                expect(staleSigner.close).toHaveBeenCalled();
            });
            expect(service.getSigner()).toBeNull();
            expect(currentSigner.close).not.toHaveBeenCalled();

            currentIdentity.resolve(session.userPubkey);
            const verifiedSigner = await service.getSignerForSession(session.userPubkey);

            expect(verifiedSigner).not.toBeNull();
            expect(verifiedSigner).toBe(service.getSigner());
            expect(currentSigner.close).not.toHaveBeenCalled();
        });

        it('前のsessionのruntimeを切り離し、前のbindingへ新しいsessionを書き込まない', async () => {
            const { mockSigner: previousSigner, pubkey: previousPubkey } = await connectService();
            service.saveSession(mockStorage, previousPubkey);
            const previousStored = mockStorage.getItem(`test:nip46-session-${previousPubkey}`);
            const signer = createMockNostrConnectSigner({
                getPublicKeyResult: session.userPubkey,
            });

            await restoreWithSigner(signer);
            const restored = await service.getSignerForSession(session.userPubkey);

            expect(restored).not.toBeNull();
            expect(previousSigner.close).toHaveBeenCalled();
            expect(service.getUserPubkey()).toBe(session.userPubkey);
            expect(await service.getSignerForSession(previousPubkey)).toBeNull();
            expect(mockStorage.getItem(`test:nip46-session-${previousPubkey}`)).toBe(previousStored);
        });
    });

    describe('ensureConnection', () => {
        it('get_public_keyがerror応答ならconnectを送ってから再検証して復旧する', async () => {
            const { BunkerSigner, pubkey } = await connectService();
            const sendRequest = vi.fn()
                .mockRejectedValueOnce(new Error('not connected'))
                .mockResolvedValueOnce('ack')
                .mockResolvedValueOnce(pubkey);
            const candidate = { ...createMockNostrConnectSigner(), sendRequest };
            vi.mocked(BunkerSigner.fromBunker).mockReturnValue(candidate as any);

            await expect(service.ensureConnection()).resolves.toBe(true);

            expect(sendRequest.mock.calls.map(([method]) => method)).toEqual([
                'get_public_key',
                'connect',
                'get_public_key',
            ]);
        });

        it.each([undefined, false, true])('旧pingVerified=%sのセッションを復元し、pingせず再構築・保存できる', async (pingVerified) => {
            const session: Nip46SessionData = {
                clientSecretKeyHex: 'ab'.repeat(32),
                remoteSignerPubkey: 'd'.repeat(64),
                relays: ['wss://relay.test.com'],
                userPubkey: TEST_RECONNECT_PUBKEY,
                relayResolution: 'signer-negotiated',
            };
            const key = `test:nip46-session-${session.userPubkey}`;
            mockStorage.setItem(key, JSON.stringify({ ...session, pingVerified }));
            const { BunkerSigner } = await import('nostr-tools/nip46');
            const restoredSigner = createMockNostrConnectSigner({
                getPublicKeyResult: session.userPubkey,
                sendRequestResult: 'ack',
            });
            const rebuiltSigner = createMockNostrConnectSigner({
                getPublicKeyResult: session.userPubkey,
            });
            vi.mocked(BunkerSigner.fromBunker)
                .mockReturnValueOnce(restoredSigner as any)
                .mockReturnValueOnce(rebuiltSigner as any);

            await expect(service.reconnect((await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, session.userPubkey))!))
                .resolves.toBe(session.userPubkey);
            service.bindSessionPersistence(mockStorage, session.userPubkey);
            await expect(service.ensureConnection()).resolves.toBe(true);

            expect(BunkerSigner.fromBunker).toHaveBeenCalledTimes(2);
            expect(restoredSigner.close).toHaveBeenCalledOnce();
            expect(restoredSigner.sendRequest).not.toHaveBeenCalledWith('ping', []);
            expect(rebuiltSigner.sendRequest.mock.calls).toEqual([['get_public_key', []]]);
            expect(JSON.parse(mockStorage.getItem(key)!)).toEqual(session);
            await expect(service.getSignerForSession(session.userPubkey)).resolves.toBe(service.getSigner());
        });

        it('同時の復旧と署名要求はidentity検証中のcandidateを共有する', async () => {
            const { BunkerSigner, mockSigner, pubkey } = await connectService();
            const identity = createDeferred<string>();
            const candidate = createMockNostrConnectSigner({ getPublicKeyPromise: identity.promise });
            vi.mocked(BunkerSigner.fromBunker).mockClear().mockReturnValue(candidate as any);

            const first = service.ensureConnection();
            const second = service.ensureConnection();
            const signer = service.getSignerForSession(pubkey);
            const signerSettled = vi.fn();
            void signer.then(signerSettled);
            await vi.waitFor(() => expect(candidate.sendRequest).toHaveBeenCalledWith('get_public_key', []));
            expect(BunkerSigner.fromBunker).toHaveBeenCalledOnce();
            expect(mockSigner.close).not.toHaveBeenCalled();
            expect(signerSettled).not.toHaveBeenCalled();

            identity.resolve(pubkey);
            await expect(Promise.all([first, second])).resolves.toEqual([true, true]);
            await expect(signer).resolves.toBe(service.getSigner());
            expect(mockSigner.close).toHaveBeenCalledOnce();
        });

        it('identity timeout後の遅延応答を採用せず、保存セッションを維持する', async () => {
            vi.useFakeTimers();
            const { BunkerSigner, mockSigner, sessionData } = await reconnectService();
            service.saveSession(mockStorage, sessionData.userPubkey);
            const identity = createDeferred<string>();
            const candidate = createMockNostrConnectSigner({ getPublicKeyPromise: identity.promise });
            vi.mocked(BunkerSigner.fromBunker).mockReturnValue(candidate as any);

            const recovery = service.ensureConnection();
            await vi.advanceTimersByTimeAsync(5000);
            await expect(recovery).resolves.toBe(false);
            identity.resolve(sessionData.userPubkey);
            await Promise.resolve();

            expect(service.getSigner()).toBeNull();
            expect(service.hasRecoverableSession()).toBe(true);
            expect(candidate.close).toHaveBeenCalledOnce();
            expect(mockSigner.close).toHaveBeenCalledOnce();
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, sessionData.userPubkey)).toEqual(sessionData);
        });

        it('自動identity検証のauth challengeでは追加操作を促さず失敗する', async () => {
            const { BunkerSigner, pubkey } = await connectService();
            const identity = createDeferred<string>();
            const candidate = createMockNostrConnectSigner({ getPublicKeyPromise: identity.promise });
            vi.mocked(BunkerSigner.fromBunker).mockReturnValue(candidate as any);
            const openWindow = vi.spyOn(window, 'open').mockImplementation(() => null);

            try {
                const recovery = service.ensureConnection();
                await vi.waitFor(() => expect(candidate.sendRequest).toHaveBeenCalledWith('get_public_key', []));
                const options = vi.mocked(BunkerSigner.fromBunker).mock.calls.at(-1)![2]!;
                options.onauth!('https://signer.example/auth');
                await expect(recovery).resolves.toBe(false);
                identity.resolve(pubkey);
                await Promise.resolve();

                expect(openWindow).not.toHaveBeenCalled();
                expect(candidate.sendRequest.mock.calls).toEqual([['get_public_key', []]]);
                expect(candidate.close).toHaveBeenCalledOnce();
                expect(service.getSigner()).toBeNull();
            } finally {
                openWindow.mockRestore();
            }
        });

        it('pool + BunkerSignerを再構築してlive identityを検証する', async () => {
            const { mockBp, mockSigner, BunkerSigner } = await connectService();
            const mockRebuiltSigner = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(method === 'get_public_key' ? TEST_USER_PUBKEY : 'ack'),
                ),
                getPublicKey: vi.fn().mockResolvedValue(TEST_USER_PUBKEY),
                bp: mockBp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            const callCountAfterConnect = (BunkerSigner.fromBunker as any).mock.calls.length;
            (BunkerSigner.fromBunker as any).mockReturnValue(mockRebuiltSigner);

            const result = await service.ensureConnection();

            expect(result).toBe(true);
            expect(mockSigner.close).toHaveBeenCalled();
            expect(mockPool.destroy).toHaveBeenCalled();
            expect(mockSigner.sendRequest).not.toHaveBeenCalledWith('ping', []);
            expect((BunkerSigner.fromBunker as any).mock.calls.length - callCountAfterConnect).toBe(1);
        });

        it('background rebuildは先頭の遅延relayを待たず全session candidateを保持する', async () => {
            const relays = ['wss://slow.example.com', 'wss://fast.example.com'];
            await connectService({ relays });
            const slowConnection = createDeferred<unknown>();
            mockPool.ensureRelay.mockReset().mockImplementation((relay: string) =>
                relay === relays[0] ? slowConnection.promise : Promise.resolve({}),
            );
            const { BunkerSigner } = await import('nostr-tools/nip46');
            const rebuiltSigner = createMockNostrConnectSigner({
                remoteSignerPubkey: 'a'.repeat(64),
                relays,
                sharedSecret: '',
                getPublicKeyResult: TEST_USER_PUBKEY,
            });
            (BunkerSigner.fromBunker as any).mockReturnValue(rebuiltSigner);

            await expect(service.ensureConnection()).resolves.toBe(true);
            expect(mockPool.ensureRelay).toHaveBeenCalledWith(relays[1], expect.any(Object));
            expect((BunkerSigner.fromBunker as any).mock.calls.at(-1)?.[1].relays).toEqual(relays);
            service.saveSession(mockStorage, TEST_USER_PUBKEY);
            expect((await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, TEST_USER_PUBKEY))?.relays).toEqual(relays);
        });

        it('リレー再接続失敗時はfalseを返す', async () => {
            await connectService();
            mockPool.ensureRelay.mockRejectedValue(new Error('connection lost'));

            const result = await service.ensureConnection();
            expect(result).toBe(false);
        });

        it('未接続時はfalseを返す', async () => {
            const result = await service.ensureConnection();
            expect(result).toBe(false);
        });

        it.each(['invalid-pubkey', TEST_USER_PUBKEY])('rebuildの不正・不一致identityでは旧runtimeを無効化する: %s', async (identity) => {
            const { sessionData, mockSigner, BunkerSigner } = await reconnectService();
            service.bindSessionPersistence(mockStorage, sessionData.userPubkey);
            service.saveSession(mockStorage, sessionData.userPubkey);
            const candidate = {
                sendRequest: vi.fn().mockResolvedValue(identity),
                getPublicKey: vi.fn(),
                bp: mockSigner.bp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(candidate);

            await expect(service.ensureConnection()).resolves.toBe(false);
            expect(candidate.close).toHaveBeenCalledOnce();
            expect(mockSigner.close).toHaveBeenCalledOnce();
            expect(service.getSigner()).toBeNull();
            expect(service.getUserPubkey()).toBeNull();
            expect(runtimeOf(service).currentSession).toEqual(sessionData);
            expect(await Nip46Service.loadSession(mockStorage, TEST_STORAGE_KEYS, sessionData.userPubkey)).toEqual(sessionData);
        });

        it('rebuild persistence failureでも検証済みのcandidateを使い続ける', async () => {
            const { sessionData, mockSigner, BunkerSigner } = await reconnectService();
            const failingStorage = {
                getItem: vi.fn(() => null),
                setItem: vi.fn(() => {
                    throw new Error('storage failed');
                }),
                removeItem: vi.fn(),
                clear: vi.fn(),
                key: vi.fn(() => null),
                length: 0,
            } as unknown as Storage;
            service.bindSessionPersistence(failingStorage, sessionData.userPubkey);
            const candidate = {
                sendRequest: vi.fn().mockResolvedValue(sessionData.userPubkey),
                getPublicKey: vi.fn(),
                bp: mockSigner.bp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(candidate);

            await expect(service.ensureConnection()).resolves.toBe(true);
            expect(failingStorage.setItem).toHaveBeenCalledOnce();
            expect(candidate.close).not.toHaveBeenCalled();
            expect(mockSigner.close).toHaveBeenCalledOnce();
            expect(service.getSigner()).not.toBeNull();
            expect(service.getUserPubkey()).toBe(sessionData.userPubkey);
        });

        it('bindingのみ変更されたrebuild candidateは保存もcommitもせず旧runtimeを無効化する', async () => {
            const { sessionData, mockSigner, BunkerSigner } = await reconnectService();
            const { SimplePool } = await import('nostr-tools/pool');
            const candidatePool = {
                ensureRelay: vi.fn().mockResolvedValue({}),
                subscribe: vi.fn(),
                destroy: vi.fn(),
            };
            (SimplePool as any).mockImplementationOnce(function () {
                return candidatePool;
            });
            const bindingA = new MockStorage();
            const bindingB = new MockStorage();
            service.bindSessionPersistence(bindingA, sessionData.userPubkey);
            const identity = createDeferred<string>();
            const candidate = {
                sendRequest: vi.fn().mockReturnValue(identity.promise),
                getPublicKey: vi.fn(),
                bp: mockSigner.bp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(candidate);

            const rebuild = service.ensureConnection();
            await vi.waitFor(() => {
                expect(candidate.sendRequest).toHaveBeenCalledWith('get_public_key', []);
            });
            service.bindSessionPersistence(bindingB, sessionData.userPubkey);
            identity.resolve(sessionData.userPubkey);

            await expect(rebuild).resolves.toBe(false);
            expect(bindingA.getItem(`test:nip46-session-${sessionData.userPubkey}`)).toBeNull();
            expect(bindingB.getItem(`test:nip46-session-${sessionData.userPubkey}`)).toBeNull();
            expect(candidate.close).toHaveBeenCalledOnce();
            expect(candidatePool.destroy).toHaveBeenCalledOnce();
            expect(mockSigner.close).toHaveBeenCalledOnce();
            expect(runtimeOf(service).currentSession).toEqual(sessionData);
            expect(runtimeOf(service).persistenceBinding.storage).toBe(bindingB);
        });
    });

    describe('getSignerForSession', () => {
        it('runtime signerがない場合は1回だけ再構築する', async () => {
            const { BunkerSigner, pubkey } = await connectService();
            runtimeOf(service).signerAdapter = null;
            const candidate = createMockNostrConnectSigner({ getPublicKeyResult: pubkey });
            vi.mocked(BunkerSigner.fromBunker).mockReturnValue(candidate as any);
            const ensureSpy = vi.spyOn(runtimeOf(service), 'ensureConnection');

            const signer = await service.getSignerForSession(pubkey);
            expect(signer).toBe(service.getSigner());
            expect(service.getSigner()).not.toBeNull();
            expect(ensureSpy).toHaveBeenCalledOnce();
            expect(candidate.sendRequest.mock.calls).toEqual([['get_public_key', []]]);
        });

        it('logout前の復旧完了は新セッションの復旧共有を解除しない', async () => {
            const { BunkerSigner, pubkey } = await connectService();
            const oldIdentity = createDeferred<string>();
            const oldCandidate = createMockNostrConnectSigner({ getPublicKeyPromise: oldIdentity.promise });
            vi.mocked(BunkerSigner.fromBunker).mockReturnValue(oldCandidate as any);
            const oldRecovery = service.ensureConnection();
            await vi.waitFor(() => expect(oldCandidate.sendRequest).toHaveBeenCalled());

            await service.disconnect();
            const { pubkey: newPubkey } = await reconnectService({ userPubkey: TEST_NEW_USER_PUBKEY });
            const newIdentity = createDeferred<string>();
            const newCandidate = createMockNostrConnectSigner({ getPublicKeyPromise: newIdentity.promise });
            vi.mocked(BunkerSigner.fromBunker).mockClear().mockReturnValue(newCandidate as any);
            const newRecovery = service.ensureConnection();
            await vi.waitFor(() => expect(newCandidate.sendRequest).toHaveBeenCalled());

            oldIdentity.resolve(pubkey);
            await expect(oldRecovery).resolves.toBe(false);
            const sharedRecovery = service.ensureConnection();
            const signer = service.getSignerForSession(newPubkey);
            newIdentity.resolve(newPubkey);

            await expect(Promise.all([newRecovery, sharedRecovery])).resolves.toEqual([true, true]);
            await expect(signer).resolves.toBe(service.getSigner());
            expect(BunkerSigner.fromBunker).toHaveBeenCalledOnce();
            expect(oldCandidate.close).toHaveBeenCalledOnce();
            expect(newCandidate.close).not.toHaveBeenCalled();
        });

        it('operationなしでは同一sessionのruntime signerを即時返す', async () => {
            const { pubkey } = await connectService();
            const ensureSpy = vi.spyOn(runtimeOf(service), 'ensureConnection');

            const signer = await service.getSignerForSession(pubkey);

            expect(signer).toBe(service.getSigner());
            expect(ensureSpy).not.toHaveBeenCalled();
        });

        it('expectedPubkey不一致またはcurrentSessionなしでは再接続しない', async () => {
            await connectService();
            const ensureSpy = vi.spyOn(runtimeOf(service), 'ensureConnection');

            expect(await service.getSignerForSession('different-pubkey')).toBeNull();
            await service.disconnect();
            expect(await service.getSignerForSession(TEST_USER_PUBKEY)).toBeNull();
            expect(ensureSpy).not.toHaveBeenCalled();
        });

        it('auto recovery失敗を待った要求は同じ呼び出し内で1回だけ再接続して新しいsignerを返す', async () => {
            const { mockBp, pubkey, BunkerSigner } = await connectService();
            const failedRecovery = createDeferred<unknown>();
            mockPool.ensureRelay
                .mockReturnValueOnce(failedRecovery.promise)
                .mockResolvedValue({});
            const rebuiltSigner = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(method === 'get_public_key' ? pubkey : 'ack'),
                ),
                getPublicKey: vi.fn().mockResolvedValue(pubkey),
                bp: mockBp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(rebuiltSigner);
            const ensureSpy = vi.spyOn(runtimeOf(service), 'ensureConnection');

            const visibilityRecovery = service.ensureConnection();
            const signerPromise = service.getSignerForSession(pubkey);
            failedRecovery.reject(new Error('android websocket not ready'));

            await expect(visibilityRecovery).resolves.toBe(false);
            const signer = await signerPromise;
            expect(signer).not.toBeNull();
            expect(signer).toBe(service.getSigner());
            expect(ensureSpy).toHaveBeenCalledTimes(2);
        });

        it('auto recovery失敗後の同時取得要求は限定再接続を共有する', async () => {
            const { mockBp, pubkey, BunkerSigner } = await connectService();
            const failedRecovery = createDeferred<unknown>();
            const limitedRecovery = createDeferred<unknown>();
            mockPool.ensureRelay
                .mockReturnValueOnce(failedRecovery.promise)
                .mockReturnValueOnce(limitedRecovery.promise);
            const rebuiltSigner = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(method === 'get_public_key' ? pubkey : 'ack'),
                ),
                getPublicKey: vi.fn().mockResolvedValue(pubkey),
                bp: mockBp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            const callCountBeforeRecovery = (BunkerSigner.fromBunker as any).mock.calls.length;
            (BunkerSigner.fromBunker as any).mockReturnValue(rebuiltSigner);

            const visibilityRecovery = service.ensureConnection();
            const firstSigner = service.getSignerForSession(pubkey);
            const secondSigner = service.getSignerForSession(pubkey);
            failedRecovery.reject(new Error('background connection failed'));
            await expect(visibilityRecovery).resolves.toBe(false);
            limitedRecovery.resolve({});

            const [first, second] = await Promise.all([firstSigner, secondSigner]);
            expect(first).toBe(second);
            expect(first).toBe(service.getSigner());
            expect((BunkerSigner.fromBunker as any).mock.calls.length - callCountBeforeRecovery).toBe(1);
        });

        it('auto recovery後の限定再接続も失敗した場合はnullを返し、別操作は再試行できる', async () => {
            const { pubkey } = await connectService();
            mockPool.ensureRelay
                .mockRejectedValueOnce(new Error('auto failed'))
                .mockRejectedValueOnce(new Error('limited failed'))
                .mockResolvedValue({});

            const visibilityRecovery = service.ensureConnection();
            await expect(service.getSignerForSession(pubkey)).resolves.toBeNull();
            await expect(visibilityRecovery).resolves.toBe(false);
            await expect(service.getSignerForSession(pubkey)).resolves.not.toBeNull();
        });

        it('rebuild検証中は旧runtimeを保持しつつ、signer取得はcandidate完了を待つ', async () => {
            const liveIdentity = createDeferred<string>();
            const { mockBp, mockSigner, BunkerSigner, pubkey } = await connectService();
            const rebuiltSigner = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    method === 'get_public_key'
                        ? liveIdentity.promise
                        : Promise.resolve('ack'),
                ),
                getPublicKey: vi.fn().mockResolvedValue(TEST_USER_PUBKEY),
                bp: mockBp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(rebuiltSigner);

            const recovery = service.ensureConnection();
            await vi.waitFor(() => {
                expect(rebuiltSigner.sendRequest).toHaveBeenCalledWith(
                    'get_public_key',
                    [],
                );
            });
            const signerPromise = service.getSignerForSession(pubkey);

            expect(mockSigner.close).not.toHaveBeenCalled();
            liveIdentity.resolve(pubkey);
            await expect(recovery).resolves.toBe(true);
            await expect(signerPromise).resolves.toBe(service.getSigner());
            expect(mockSigner.close).toHaveBeenCalledOnce();
        });

        it('rebuild待機中にlogoutした場合は候補をcommitせずsignerを返さない', async () => {
            const { mockBp, pubkey, BunkerSigner } = await connectService();
            const relayConnection = createDeferred<unknown>();
            mockPool.ensureRelay.mockReturnValueOnce(relayConnection.promise);
            const staleCandidate = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(method === 'get_public_key' ? pubkey : 'ack'),
                ),
                getPublicKey: vi.fn().mockResolvedValue(pubkey),
                bp: mockBp,
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any).mockReturnValue(staleCandidate);

            const recovery = service.ensureConnection();
            const signerPromise = service.getSignerForSession(pubkey);
            await vi.waitFor(() => {
                expect(mockPool.ensureRelay).toHaveBeenCalledTimes(2);
            });
            await service.disconnect();
            relayConnection.resolve({});

            await expect(recovery).resolves.toBe(false);
            await expect(signerPromise).resolves.toBeNull();
            expect(service.getSigner()).toBeNull();
            expect(staleCandidate.close).toHaveBeenCalledOnce();
        });

        it.each([TEST_NEW_USER_PUBKEY, TEST_USER_PUBKEY])('session切替後は古い候補・署名要求を採用しない: %s', async (newPubkey) => {
            const { pubkey, BunkerSigner } = await connectService();
            const { SimplePool } = await import('nostr-tools/pool');
            const oldRelay = createDeferred<unknown>();
            const stalePool = {
                ensureRelay: vi.fn().mockReturnValue(oldRelay.promise),
                subscribe: vi.fn(),
                destroy: vi.fn(),
            };
            const currentPool = {
                ensureRelay: vi.fn().mockResolvedValue({}),
                subscribe: vi.fn(),
                destroy: vi.fn(),
            };
            (SimplePool as any)
                .mockImplementationOnce(function () {
                    return stalePool;
                })
                .mockImplementationOnce(function () {
                    return currentPool;
                });
            const currentSigner = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(
                        method === 'get_public_key' ? newPubkey : 'ack',
                    ),
                ),
                getPublicKey: vi.fn().mockResolvedValue(newPubkey),
                bp: {
                    pubkey: 'e'.repeat(64),
                    relays: ['wss://new.example'],
                    secret: null,
                },
                close: vi.fn().mockResolvedValue(undefined),
            };
            const staleSigner = {
                sendRequest: vi.fn().mockImplementation((method: string) =>
                    Promise.resolve(method === 'get_public_key' ? pubkey : 'ack'),
                ),
                getPublicKey: vi.fn().mockResolvedValue(pubkey),
                bp: {
                    pubkey: 'a'.repeat(64),
                    relays: ['wss://relay.example.com'],
                    secret: null,
                },
                close: vi.fn().mockResolvedValue(undefined),
            };
            (BunkerSigner.fromBunker as any)
                .mockReturnValueOnce(currentSigner)
                .mockReturnValueOnce(staleSigner);

            const staleRecovery = service.ensureConnection();
            const staleSignerRequest = service.getSignerForSession(pubkey);
            await vi.waitFor(() => expect(stalePool.ensureRelay).toHaveBeenCalled());
            await service.reconnect({
                clientSecretKeyHex: 'cd'.repeat(32),
                remoteSignerPubkey: 'e'.repeat(64),
                relays: ['wss://new.example'],
                userPubkey: newPubkey,
            });
            oldRelay.resolve({});

            await expect(staleRecovery).resolves.toBe(false);
            await expect(staleSignerRequest).resolves.toBeNull();
            expect(service.getUserPubkey()).toBe(newPubkey);
            expect(await service.getSignerForSession(newPubkey)).toBe(service.getSigner());
            expect(staleSigner.close).toHaveBeenCalledOnce();
            expect(stalePool.destroy).toHaveBeenCalledOnce();
            expect(currentSigner.close).not.toHaveBeenCalled();
            expect(currentPool.destroy).not.toHaveBeenCalled();
        });
    });
});
