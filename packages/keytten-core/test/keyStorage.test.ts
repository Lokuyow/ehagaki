import { beforeEach, describe, expect, it, vi } from "vitest";
import { generateSecretKey, getPublicKey, nip19 } from "nostr-tools";
import { KeyStorage } from "keytten-core/keyStorage";
import { createMockConsole, type MockConsole, MockStorage, TEST_STORAGE_KEYS } from "./support";

describe('KeyStorage', () => {
    let storage: KeyStorage;
    let mockLocalStorage: MockStorage;
    let mockConsole: MockConsole;
    let mockSecretKeyStore: { value: string | null; set: (value: string | null) => void };

    beforeEach(() => {
        mockLocalStorage = new MockStorage();
        mockConsole = createMockConsole();
        mockSecretKeyStore = {
            value: null,
            set: vi.fn()
        };
        storage = new KeyStorage(mockLocalStorage, TEST_STORAGE_KEYS, mockConsole, mockSecretKeyStore);
    });

    describe('saveToStorage', () => {
        it('有効なキーを保存する', () => {
            const result = storage.saveToStorage('valid-key-123');

            expect(result.success).toBe(true);
            expect(mockLocalStorage.getItem('test:secret-key')).toBe('valid-key-123');
            expect(mockSecretKeyStore.set).toHaveBeenCalledWith('valid-key-123');
        });

        it('空のキーを拒否する', () => {
            const result = storage.saveToStorage('');

            expect(result.success).toBe(false);
            expect(result.error?.type).toBe('validation');
            expect(result.error?.message).toBe('Key cannot be empty');
        });

        it('whitespaceのみのキーを拒否する', () => {
            const result = storage.saveToStorage('   ');

            expect(result.success).toBe(false);
            expect(result.error?.type).toBe('validation');
        });

        it('ストレージエラーを適切に処理する', () => {
            // setItemでエラーを発生させる
            mockLocalStorage.setItem = vi.fn(() => {
                throw new Error('Storage full');
            });

            const result = storage.saveToStorage('valid-key');

            expect(result.success).toBe(false);
            expect(result.error?.type).toBe('storage');
            expect(mockConsole.error).toHaveBeenCalled();
        });
    });

    describe('loadFromStorage', () => {
        it('ストアから既存のキーを取得する', () => {
            mockSecretKeyStore.value = 'stored-key';

            const result = storage.loadFromStorage();

            expect(result).toBe('stored-key');
        });

        it('ローカルストレージからキーを取得してストアに保存する', () => {
            mockSecretKeyStore.value = null;
            mockLocalStorage.setItem('test:secret-key', 'localStorage-key');

            const result = storage.loadFromStorage();

            expect(result).toBe('localStorage-key');
            expect(mockSecretKeyStore.set).toHaveBeenCalledWith('localStorage-key');
        });

        it('キーが存在しない場合はnullを返す', () => {
            mockSecretKeyStore.value = null;

            const result = storage.loadFromStorage();

            expect(result).toBeNull();
        });

        it('ストレージエラーを適切に処理する', () => {
            mockSecretKeyStore.value = null;
            mockLocalStorage.getItem = vi.fn(() => {
                throw new Error('Storage access error');
            });

            const result = storage.loadFromStorage();

            expect(result).toBeNull();
            expect(mockConsole.error).toHaveBeenCalled();
        });
    });

    describe('ncryptsec', () => {
        const NCRYPTSEC = 'ncryptsec1' + 'q'.repeat(150);

        it('loadFromStorage は ncryptsec を返さず、メモリにも入れない', () => {
            mockLocalStorage.setItem('test:secret-key-pubkey', NCRYPTSEC);

            expect(storage.loadFromStorage('pubkey')).toBeNull();
            expect(mockSecretKeyStore.set).not.toHaveBeenCalled();
        });

        it('readStoredKey は ncryptsec を encrypted として返す', () => {
            mockLocalStorage.setItem('test:secret-key-pubkey', NCRYPTSEC);

            expect(storage.readStoredKey('pubkey')).toEqual({ status: 'encrypted', ncryptsec: NCRYPTSEC });
        });
    });

    it('pubkey を指定した loadFromStorage は、メモリの鍵ではなくそのアカウントの保存キーを読む', () => {
        mockSecretKeyStore.value = 'memory-key';
        mockLocalStorage.setItem('test:secret-key-pubkey', 'saved-key');

        expect(storage.loadFromStorage('pubkey')).toBe('saved-key');
        expect(mockSecretKeyStore.set).toHaveBeenCalledWith('saved-key');
    });

    it('別のアカウントの鍵が入っていたときは、読めてもメモリには入れない', () => {
        const [key, other] = [generateSecretKey(), generateSecretKey()];
        const pubkey = getPublicKey(key);
        mockLocalStorage.setItem(`test:secret-key-${pubkey}`, nip19.nsecEncode(other));
        expect(storage.loadFromStorage(pubkey)).toBe(nip19.nsecEncode(other));
        expect(mockSecretKeyStore.set).not.toHaveBeenCalled();

        mockLocalStorage.setItem(`test:secret-key-${pubkey}`, nip19.nsecEncode(key));
        storage.loadFromStorage(pubkey);
        expect(mockSecretKeyStore.set).toHaveBeenCalledWith(nip19.nsecEncode(key));
    });

    describe('removeFromStorage', () => {
        it('アカウントの保存キーを消す', () => {
            mockLocalStorage.setItem('test:secret-key-pubkey', 'saved-key');

            storage.removeFromStorage('pubkey');

            expect(mockLocalStorage.getItem('test:secret-key-pubkey')).toBeNull();
        });

        it('ストレージエラーを投げずに記録する', () => {
            mockLocalStorage.removeItem = vi.fn(() => {
                throw new Error('Storage error');
            });

            expect(() => storage.removeFromStorage('pubkey')).not.toThrow();
            expect(mockConsole.error).toHaveBeenCalled();
        });
    });

    describe('readStoredKey', () => {
        it('指定アカウントの保存済みキーを秘密鍵ストアへ反映せずに読む', () => {
            mockLocalStorage.setItem('test:secret-key-test-pubkey', 'stored-key');

            const result = storage.readStoredKey('test-pubkey');

            expect(result).toEqual({ status: 'found', secretKey: 'stored-key' });
            expect(mockSecretKeyStore.set).not.toHaveBeenCalled();
        });

        it('キーがない場合はmissingを返す', () => {
            expect(storage.readStoredKey('missing-pubkey')).toEqual({ status: 'missing' });
        });

        it('ストレージ読出し例外はerrorを返し、秘密鍵ストアを変更しない', () => {
            mockLocalStorage.getItem = vi.fn(() => {
                throw new Error('Storage access error');
            });

            expect(storage.readStoredKey('test-pubkey')).toEqual({ status: 'error' });
            expect(mockSecretKeyStore.set).not.toHaveBeenCalled();
        });
    });

    describe('legacy migration storage operations', () => {
        it('pubkey別credentialをin-memory stateへ反映せずに保存し、readbackを確認する', () => {
            const result = storage.writeStoredKeyForMigration('migration-pubkey', 'migration-value');

            expect(result).toEqual({ status: 'saved' });
            expect(mockLocalStorage.getItem('test:secret-key-migration-pubkey')).toBe('migration-value');
            expect(mockSecretKeyStore.set).not.toHaveBeenCalled();
        });

        it('silent write failureを成功扱いしない', () => {
            mockLocalStorage.setItem = vi.fn();

            expect(storage.writeStoredKeyForMigration('migration-pubkey', 'migration-value'))
                .toEqual({ status: 'error' });
            expect(mockSecretKeyStore.set).not.toHaveBeenCalled();
        });

        it('legacy credentialの削除をin-memory stateへ反映せずに確認する', () => {
            mockLocalStorage.setItem('test:secret-key', 'migration-value');

            expect(storage.removeStoredKeyForMigration()).toEqual({ status: 'removed' });
            expect(mockLocalStorage.getItem('test:secret-key')).toBeNull();
            expect(mockSecretKeyStore.set).not.toHaveBeenCalled();
        });

        it('silent remove failureを成功扱いしない', () => {
            mockLocalStorage.setItem('test:secret-key', 'migration-value');
            mockLocalStorage.removeItem = vi.fn();

            expect(storage.removeStoredKeyForMigration()).toEqual({ status: 'error' });
            expect(mockSecretKeyStore.set).not.toHaveBeenCalled();
        });
    });

    it('setCurrentSecretKeyは保存済みキーを変更せずにin-memory stateだけを更新する', () => {
        storage.setCurrentSecretKey('runtime-key');

        expect(mockSecretKeyStore.set).toHaveBeenCalledWith('runtime-key');
        expect(mockLocalStorage.getItem('test:secret-key')).toBeNull();
    });

    describe('hasStoredKey', () => {
        it('キーが存在する場合はtrueを返す', () => {
            mockLocalStorage.setItem('test:secret-key', 'some-key');

            expect(storage.hasStoredKey()).toBe(true);
        });

        it('キーが存在しない場合はfalseを返す', () => {
            expect(storage.hasStoredKey()).toBe(false);
        });

        it('ストレージエラー時はfalseを返す', () => {
            mockLocalStorage.getItem = vi.fn(() => {
                throw new Error('Storage error');
            });

            expect(storage.hasStoredKey()).toBe(false);
            expect(mockConsole.error).toHaveBeenCalled();
        });
    });

    describe('saveEncryptedToStorage', () => {
        const PUBKEY = 'b'.repeat(64);
        const NCRYPTSEC = 'ncryptsec1qgg9947rlpvqu76pj5ecreduf9jxhselq2nae2kghhvd5g7dgjtcxfqtd67p9m0w57lspw8gsq6yphnm8623nsl8xn9j4jdzz84zm3frztj3z7s35vpzmqf6ksu8r89qk5z2zxfmu5gv8th8wclt0h4p';

        it('saves an ncryptsec without changing the in-memory key', () => {
            const result = storage.saveEncryptedToStorage(NCRYPTSEC, PUBKEY);

            expect(result).toEqual({ success: true });
            expect(mockLocalStorage.getItem(`test:secret-key-${PUBKEY}`)).toBe(NCRYPTSEC);
            expect(mockSecretKeyStore.set).not.toHaveBeenCalled();
        });

        it('refuses a value that is not an ncryptsec, or no account', () => {
            expect(storage.saveEncryptedToStorage('nsec1abc', PUBKEY).success).toBe(false);
            expect(storage.saveEncryptedToStorage(NCRYPTSEC, '').success).toBe(false);
            expect(mockLocalStorage.length).toBe(0);
        });

        it('refuses a malformed ncryptsec and keeps the saved key', () => {
            mockLocalStorage.setItem(`test:secret-key-${PUBKEY}`, 'old-key');
            expect(storage.saveEncryptedToStorage(NCRYPTSEC.slice(0, -1), PUBKEY)).toMatchObject({ success: false, error: { type: 'validation' } });
            expect(mockLocalStorage.getItem(`test:secret-key-${PUBKEY}`)).toBe('old-key');
        });

        it('is the only way to save an ncryptsec', () => {
            expect(storage.saveToStorage(NCRYPTSEC, PUBKEY)).toMatchObject({ success: false, error: { type: 'validation' } });
            expect(mockLocalStorage.length).toBe(0);
            expect(mockSecretKeyStore.set).not.toHaveBeenCalled();
        });

        it('reports a write the storage did not keep', () => {
            mockLocalStorage.setItem = vi.fn();

            expect(storage.saveEncryptedToStorage(NCRYPTSEC, PUBKEY)).toMatchObject({ success: false, error: { type: 'storage' } });
        });

        it('keeps the saved key when the write fails', () => {
            mockLocalStorage.setItem(`test:secret-key-${PUBKEY}`, 'old-key');
            mockLocalStorage.setItem = vi.fn(() => {
                throw new Error('QuotaExceededError');
            });

            expect(storage.saveEncryptedToStorage(NCRYPTSEC, PUBKEY)).toMatchObject({ success: false, error: { type: 'storage' } });
            expect(mockLocalStorage.getItem(`test:secret-key-${PUBKEY}`)).toBe('old-key');
            expect(mockConsole.error).toHaveBeenCalled();
        });
    });
});
