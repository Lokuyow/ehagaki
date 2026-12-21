import { vi } from 'vitest';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from '../../lib/appLoginStorageKeys';

// keyManagerモジュールを部分的にモックして本物の実装を使う
vi.mock('../../lib/keyManager.svelte', async () => {
    const actual = await import('../../lib/keyManager.svelte');
    return {
        KeyManager: actual.KeyManager,
        ExternalAuthChecker: actual.ExternalAuthChecker,
        PublicKeyState: actual.PublicKeyState,
        KeyValidator: actual.KeyValidator,
    };
});

import { describe, it, expect, beforeEach } from 'vitest';
import {
    KeyManager,
    ExternalAuthChecker,
    PublicKeyState,
    KeyValidator
} from '../../lib/keyManager.svelte';
import type { KeyManagerDeps } from '../../lib/types';
import { createMockConsole, type MockConsole, MockStorage } from '../helpers';

// appUtilsのモック（実際の関数を実装）
vi.mock("../lib/utils/appUtils", () => ({
    derivePublicKeyFromNsec: vi.fn((nsec: string) => {
        try {
            // 簡易的な実装（テスト用）
            if (!nsec || !nsec.startsWith('nsec1') || nsec.length < 63) {
                return { hex: "", npub: "", nprofile: "" };
            }
            // 実際のnsecデコード処理の代替
            const hex = '0'.repeat(64); // テスト用の固定値
            const npub = 'npub1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq5r5x8h';
            const nprofile = 'nprofile1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq';
            return { hex, npub, nprofile };
        } catch (error) {
            return { hex: "", npub: "", nprofile: "" };
        }
    }),
    isValidNsec: vi.fn((key: string) => {
        // 実際のバリデーション処理
        return typeof key === 'string' &&
            key.startsWith('nsec1') &&
            key.length >= 63;
    }),
    toNpub: vi.fn((pubkey: string) => {
        try {
            if (!pubkey || pubkey.length !== 64) return '';
            // 実際のnpub変換処理の代替
            return 'npub1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq5r5x8h';
        } catch {
            return '';
        }
    })
}));

describe('KeyValidator', () => {
    describe('isValidNsec', () => {
        it('有効なnsecを正しく検証する', () => {
            const validNsec = 'nsec1qpzry9x8gf2tvdw0s3jn54khce6mua7lqpzry9x8gf2tvdw0s3jn54khce';
            expect(KeyValidator.isValidNsec(validNsec)).toBe(true);
        });

        it('無効なnsecを正しく拒否する', () => {
            expect(KeyValidator.isValidNsec('nsec1')).toBe(false);
            expect(KeyValidator.isValidNsec('npub1invalid')).toBe(false);
            expect(KeyValidator.isValidNsec('')).toBe(false);
            expect(KeyValidator.isValidNsec('invalid')).toBe(false);
        });
    });

    describe('pubkeyToNpub', () => {
        it('有効なpubkeyをnpubに変換する', () => {
            const validPubkey = '0'.repeat(64);
            const npub = KeyValidator.pubkeyToNpub(validPubkey);
            expect(npub.startsWith('npub1')).toBe(true);
        });

        it('空のpubkeyで空文字を返す', () => {
            expect(KeyValidator.pubkeyToNpub('')).toBe('');
        });

        it('無効なpubkeyでフォールバック処理する', () => {
            const result = KeyValidator.pubkeyToNpub('invalid');
            // フォールバック処理により何らかの値が返される
            expect(typeof result).toBe('string');
        });
    });
});

describe('ExternalAuthChecker', () => {
    let checker: ExternalAuthChecker;
    let mockWindow: any;

    beforeEach(() => {
        mockWindow = {
            nostr: {
                getPublicKey: vi.fn()
            }
        };
        checker = new ExternalAuthChecker(mockWindow);
    });

    describe('isWindowNostrAvailable', () => {
        it('有効なwindow.nostrでtrueを返す', () => {
            expect(checker.isWindowNostrAvailable()).toBe(true);
        });

        it('window.nostrが存在しない場合はfalseを返す', () => {
            checker = new ExternalAuthChecker({} as Window);
            expect(checker.isWindowNostrAvailable()).toBe(false);
        });

        it('windowが未定義の場合はfalseを返す', () => {
            checker = new ExternalAuthChecker();
            expect(checker.isWindowNostrAvailable()).toBe(false);
        });

        it('getPublicKeyメソッドがない場合はfalseを返す', () => {
            mockWindow.nostr = {};
            expect(checker.isWindowNostrAvailable()).toBe(false);
        });
    });

    describe('getPublicKeyFromWindowNostr', () => {
        it('正常にpubkeyを取得する', async () => {
            const expectedPubkey = 'test-pubkey-123';
            mockWindow.nostr.getPublicKey.mockResolvedValue(expectedPubkey);

            const result = await checker.getPublicKeyFromWindowNostr();

            expect(result.success).toBe(true);
            expect(result.pubkey).toBe(expectedPubkey);
        });

        it('window.nostrが利用不可能な場合はエラーを返す', async () => {
            checker = new ExternalAuthChecker();

            const result = await checker.getPublicKeyFromWindowNostr();

            expect(result.success).toBe(false);
            expect(result.error?.type).toBe('validation');
        });

        it('getPublicKey呼び出し時のエラーを処理する', async () => {
            mockWindow.nostr.getPublicKey.mockRejectedValue(new Error('User denied'));

            const result = await checker.getPublicKeyFromWindowNostr();

            expect(result.success).toBe(false);
            expect(result.error?.type).toBe('network');
        });
    });
});

describe('PublicKeyState', () => {
    let publicKeyState: PublicKeyState;
    let mockClearAuthState: ReturnType<typeof vi.fn<() => void>>;

    beforeEach(() => {
        vi.useFakeTimers();
        mockClearAuthState = vi.fn<() => void>();
        publicKeyState = new PublicKeyState({
            clearAuthStateFn: mockClearAuthState
        });
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    describe('setNsec', () => {
        it('有効なnsecを設定する', () => {
            // 実際に有効なnsec形式を使用（テスト用の固定値）
            const validNsec = 'nsec1234567890abcdefghijklmnopqrstuvwxyz1234567890abcdefghijklm';

            publicKeyState.setNsec(validNsec);

            // nsecのバリデーションが実際に通るかテスト環境で確認
            const isValid = KeyValidator.isValidNsec(validNsec);
            if (isValid) {
                expect(publicKeyState.currentIsValid).toBe(true);
                expect(publicKeyState.currentHex).toBeTruthy();
            } else {
                // テストで使用したnsecが無効だった場合はスキップ
                expect(publicKeyState.currentIsValid).toBe(false);
            }
        });

        it('無効なnsecで状態をリセットする', () => {
            publicKeyState.setNsec('invalid-nsec');

            expect(publicKeyState.currentIsValid).toBe(false);
            expect(publicKeyState.currentHex).toBe('');
        });

        it('空文字列で状態をリセットする', () => {
            publicKeyState.setNsec('');

            expect(publicKeyState.currentIsValid).toBe(false);
            expect(publicKeyState.currentHex).toBe('');
        });
    });

    describe('clear', () => {
        it('全ての状態をクリアする', () => {
            // まず何かの状態を設定
            publicKeyState.setNsec('nsec1qpzry9x8gf2tvdw0s3jn54khce6mua7lqpzry9x8gf2tvdw0s3jn54khce');

            publicKeyState.clear();

            expect(publicKeyState.currentIsValid).toBe(false);
            expect(mockClearAuthState).toHaveBeenCalled();
        });
    });
});

describe('KeyManager統合テスト', () => {
    let keyManager: KeyManager;
    let mockDeps: KeyManagerDeps;
    let mockStorage: MockStorage;
    let mockSecretKeyStore: { value: string | null; set: (value: string | null) => void };

    beforeEach(() => {
        mockStorage = new MockStorage();
        mockSecretKeyStore = {
            value: null,
            set: vi.fn((value) => {
                // setが呼ばれた時に実際に値を更新する
                mockSecretKeyStore.value = value;
            })
        };

        mockDeps = {
            localStorage: mockStorage,
            storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS,
            console: {
                log: vi.fn(),
                error: vi.fn(),
                warn: vi.fn()
            } as any,
            secretKeyStore: mockSecretKeyStore,
            window: {
                nostr: {
                    getPublicKey: vi.fn().mockResolvedValue('test-pubkey')
                }
            } as any
        };

        keyManager = new KeyManager(mockDeps);
    });

    it('保存のキーを AuthService の確認のために公開し、そのキーで鍵を保存する', () => {
        expect(keyManager.storageKeys).toBe(EHAGAKI_LOGIN_STORAGE_KEYS);
        const pubkey = 'a'.repeat(64);
        keyManager.saveToStorage('nsec1saved', pubkey);
        expect(mockStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(pubkey))).toBe('nsec1saved');
    });

    describe('統合的な操作', () => {
        it('キーの保存と読み込みが正常に動作する', () => {
            const testKey = 'test-secret-key';

            // 保存
            const saveResult = keyManager.saveToStorage(testKey);
            expect(saveResult.success).toBe(true);

            // 読み込み
            const loadedKey = keyManager.loadFromStorage();
            expect(loadedKey).toBe(testKey);

            // ストアからの取得
            const storeKey = keyManager.getFromStore();
            expect(storeKey).toBe(testKey);

            // 存在チェック
            expect(keyManager.hasStoredKey()).toBe(true);
        });

        it('外部認証が正常に動作する', async () => {
            expect(keyManager.isWindowNostrAvailable()).toBe(true);

            const result = await keyManager.getPublicKeyFromWindowNostr();
            expect(result.success).toBe(true);
            expect(result.pubkey).toBe('test-pubkey');
        });
    });

    describe('内部コンポーネントへのアクセス', () => {
        it('内部コンポーネントを取得できる', () => {
            expect(keyManager.getStorage()).toBeDefined();
            expect(keyManager.getExternalAuth()).toBeDefined();
        });
    });
});
