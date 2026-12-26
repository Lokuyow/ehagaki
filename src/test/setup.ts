import { vi } from 'vitest';
import "fake-indexeddb/auto";

// 共通モックのインポートと設定
import {
    mockAuthStoreModule,
    mockPostUIStoreModule,
    mockProfileStoreModule,
    mockRelayStoreModule,
    mockSharedContentStoreModule,
    mockSwStoreModule,
    mockThemeStoreModule,
    mockUploadStoreModule,
} from './mocks/storeModules';
import mockKeyManager from './mocks/keyManager';

// グローバルモックを設定
vi.mock('../stores/authStore.svelte', () => mockAuthStoreModule);
vi.mock('../stores/uploadStore.svelte', () => ({
    ...mockUploadStoreModule,
    hideImageSizeInfo: vi.fn(),
    abortVideoCompression: vi.fn(),
    abortImageCompression: vi.fn(),
}));
vi.mock('../stores/sharedContentStore.svelte', () => mockSharedContentStoreModule);
vi.mock('../stores/swStore.svelte', () => mockSwStoreModule);
vi.mock('../stores/profileStore.svelte', () => mockProfileStoreModule);
vi.mock('../stores/relayStore.svelte', () => mockRelayStoreModule);
vi.mock('../stores/postUIStore.svelte', () => mockPostUIStoreModule);
vi.mock('../stores/themeStore.svelte', () => mockThemeStoreModule);
vi.mock('../lib/keyManager.svelte.ts', () => mockKeyManager);
// The app's key manager singleton and authStore binding live here.
vi.mock('../lib/appAuthSession', () => ({
    keyManager: mockKeyManager.keyManager,
    authStoreSessionSink: {
        setPublicKeyAuth: mockAuthStoreModule.setPublicKeyAuth,
        setNsecAuth: mockAuthStoreModule.setNsecAuth,
        setNip07Auth: mockAuthStoreModule.setNip07Auth,
        setNip46Auth: mockAuthStoreModule.setNip46Auth,
        setParentClientAuth: mockAuthStoreModule.setParentClientAuth,
        setNosskeyAuth: mockAuthStoreModule.setNosskeyAuth,
        clearAuthState: mockAuthStoreModule.clearAuthState,
        markAuthInitialized: mockAuthStoreModule.setAuthInitialized,
        secretKey: mockAuthStoreModule.secretKeyStore,
    },
}));
vi.mock('../lib/debug', () => ({
    shouldShowDevLog: vi.fn(() => false),
    showCompressedImagePreview: vi.fn(),
}));

// テスト環境の識別子を設定
(globalThis as any).__VITEST__ = true;

// keytten が既定でプロフィールを聞くリレーに、テストからはつながない
const PROFILE_RELAY = /^wss:\/\/(directory\.yabu\.me|purplepag\.es|indexer\.coracle\.social|user\.kindpag\.es|profiles\.nostr1\.com)\//;
const RealWebSocket = globalThis.WebSocket;
if (RealWebSocket) {
    globalThis.WebSocket = class extends RealWebSocket {
        constructor(url: string | URL, protocols?: string | string[]) {
            if (PROFILE_RELAY.test(String(url))) throw new Error(`テストから ${url} にはつなぎません`);
            super(url, protocols);
        }
    };
}

// Svelte runesのモック（テスト環境でのみ必要）
(globalThis as any).$state = vi.fn((initialValue: any) => {
    if (typeof initialValue === 'object' && initialValue !== null) {
        return { ...initialValue };
    }
    return initialValue;
});

(globalThis as any).$effect = vi.fn((fn: () => void) => {
    // テスト環境では即座に実行
    fn();
    return () => { }; // cleanup function
});

// DOM APIのモック - cryptoプロパティの安全な定義
if (!window.crypto) {
    Object.defineProperty(window, 'crypto', {
        value: {
            subtle: {
                digest: vi.fn()
            }
        },
        writable: true,
        configurable: true
    });
} else if (!window.crypto.subtle) {
    // cryptoは存在するがsubtleがない場合
    Object.defineProperty(window.crypto, 'subtle', {
        value: {
            digest: vi.fn()
        },
        writable: true,
        configurable: true
    });
} else if (!window.crypto.subtle.digest) {
    // subtleは存在するがdigestがない場合
    window.crypto.subtle.digest = vi.fn();
}

// DOM APIのモック - localStorageプロパティの安全な定義
if (!window.localStorage) {
    Object.defineProperty(window, 'localStorage', {
        value: {
            getItem: vi.fn(),
            setItem: vi.fn(),
            removeItem: vi.fn(),
            clear: vi.fn(),
            key: vi.fn(),
            length: 0
        },
        writable: true,
        configurable: true
    });
} else {
    // localStorageが存在する場合は個別メソッドをモック
    window.localStorage.getItem = vi.fn();
    window.localStorage.setItem = vi.fn();
    window.localStorage.removeItem = vi.fn();
    window.localStorage.clear = vi.fn();
    if (!window.localStorage.key) {
        window.localStorage.key = vi.fn();
    }
    if (typeof window.localStorage.length === 'undefined') {
        Object.defineProperty(window.localStorage, 'length', {
            value: 0,
            writable: true,
            configurable: true
        });
    }
}

// DOM APIのモック - window.locationの完全なモック
if (!window.location || typeof window.location.port === 'undefined') {
    Object.defineProperty(window, 'location', {
        value: {
            href: 'http://localhost:3000/',
            origin: 'http://localhost:3000',
            protocol: 'http:',
            hostname: 'localhost',
            port: '3000',
            pathname: '/',
            search: '',
            hash: '',
            reload: vi.fn()
        },
        writable: true,
        configurable: true
    });
}

// DOM APIのモック - window.fetchの安全な定義
if (!window.fetch) {
    Object.defineProperty(window, 'fetch', {
        value: vi.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: vi.fn().mockResolvedValue({}),
            text: vi.fn().mockResolvedValue(''),
            blob: vi.fn().mockResolvedValue(new Blob()),
        }),
        writable: true,
        configurable: true
    });
}

// DOM APIのモック - MessageChannelの安全な定義
if (!window.MessageChannel) {
    Object.defineProperty(window, 'MessageChannel', {
        value: class MessageChannel {
            port1: MessagePort;
            port2: MessagePort;

            constructor() {
                this.port1 = {
                    postMessage: vi.fn(),
                    onmessage: null,
                    onmessageerror: null,
                    addEventListener: vi.fn(),
                    removeEventListener: vi.fn(),
                    start: vi.fn(),
                    close: vi.fn(),
                    dispatchEvent: vi.fn()
                } as any;

                this.port2 = {
                    postMessage: vi.fn(),
                    onmessage: null,
                    onmessageerror: null,
                    addEventListener: vi.fn(),
                    removeEventListener: vi.fn(),
                    start: vi.fn(),
                    close: vi.fn(),
                    dispatchEvent: vi.fn()
                } as any;
            }
        },
        writable: true,
        configurable: true
    });
}

// DOM APIのモック - navigator.serviceWorkerの安全な定義
if (!navigator.serviceWorker) {
    Object.defineProperty(navigator, 'serviceWorker', {
        value: {
            controller: null,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            register: vi.fn(),
            getRegistration: vi.fn(),
            getRegistrations: vi.fn(),
            ready: Promise.resolve({
                active: null,
                installing: null,
                waiting: null
            })
        },
        writable: true,
        configurable: true
    });
}

// DOM APIのモック - window.dispatchEventの安全な定義
if (!window.dispatchEvent) {
    window.dispatchEvent = function () { return true; };
}

// window.setTimeout/clearTimeout の安全な定義
if (!window.setTimeout) {
    window.setTimeout = setTimeout;
}
if (!window.clearTimeout) {
    window.clearTimeout = clearTimeout;
}

// DOM APIのモック - DOMParserの安全な定義
if (!window.DOMParser) {
    Object.defineProperty(window, 'DOMParser', {
        value: class DOMParser {
            parseFromString(str: string, contentType: string) {
                // シンプルなHTMLパーサーのモック
                const parser = new (globalThis as any).DOMParser();
                return parser.parseFromString(str, contentType);
            }
        },
        writable: true,
        configurable: true
    });
}

// DOM APIのモック - window.addEventListener/removeEventListenerの安全な定義
if (!window.addEventListener) {
    window.addEventListener = vi.fn();
}
if (!window.removeEventListener) {
    window.removeEventListener = vi.fn();
}
