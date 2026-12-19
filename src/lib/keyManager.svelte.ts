import type { PublicKeyData, KeyManagerDeps, KeyManagerError } from "./types";
import { toNpub } from './utils/nostrUtils';
import { isValidNsec, derivePublicKeyFromNsec } from '@ehagaki/nostr-login-core/keys';
import { getNsecStorageKey } from './authStorageKeys';
import { isNcryptsec } from './auth/nip49';
import type { StoredSecretKeyReadResult } from '@ehagaki/nostr-login-core/storedSecretKey';

// --- 純粋関数（テストしやすい） ---
export class KeyValidator {
    static isValidNsec(key: string): boolean {
        return isValidNsec(key);
    }

    static derivePublicKey(secretKey: string): PublicKeyData {
        return derivePublicKeyFromNsec(secretKey);
    }

    static pubkeyToNpub(pubkey: string): string {
        try {
            if (!pubkey) return '';
            return toNpub(pubkey);
        } catch (error) {
            console.error('pubkeyからnpubへの変換エラー:', error);
            return '';
        }
    }
}

// --- ストレージ操作の分離 ---
export class KeyStorage {
    constructor(
        private localStorage: Storage,
        private console: Console,
        private secretKeyStore: { value: string | null; set: (value: string | null) => void }
    ) { }

    saveToStorage(key: string, pubkeyHex?: string): { success: boolean; error?: KeyManagerError } {
        if (!key?.trim()) {
            return {
                success: false,
                error: { type: 'validation', message: 'Key cannot be empty' }
            };
        }
        try {
            const trimmedKey = key.trim();
            this.localStorage.setItem(getNsecStorageKey(pubkeyHex), trimmedKey);
            this.secretKeyStore.set(trimmedKey);
            return { success: true };
        } catch (error) {
            const keyError: KeyManagerError = {
                type: 'storage',
                message: '鍵の保存に失敗しました',
                originalError: error
            };
            this.console.error("鍵の保存に失敗:", error);
            return { success: false, error: keyError };
        }
    }

    loadFromStorage(pubkeyHex?: string): string | null {
        // pubkeyHex未指定の場合のみストアから取得を試行
        if (!pubkeyHex) {
            let key = this.secretKeyStore.value;
            if (key) return key;
        }

        try {
            const key = this.localStorage.getItem(getNsecStorageKey(pubkeyHex));
            // An ncryptsec is locked: it is never an in-memory signing key.
            if (!key || isNcryptsec(key)) {
                return null;
            }
            this.secretKeyStore.set(key);
            return key;
        } catch (error) {
            this.console.error("鍵の読み込みに失敗:", error);
            return null;
        }
    }

    readStoredKey(pubkeyHex?: string): StoredSecretKeyReadResult {
        try {
            const secretKey = this.localStorage.getItem(getNsecStorageKey(pubkeyHex));
            if (!secretKey) return { status: 'missing' };
            return isNcryptsec(secretKey)
                ? { status: 'encrypted', ncryptsec: secretKey }
                : { status: 'found', secretKey };
        } catch {
            return { status: 'error' };
        }
    }

    /**
     * Legacy migration only: persist a per-account key without changing the
     * runtime secret-key store, and confirm the stored value immediately.
     */
    writeStoredKeyForMigration(pubkeyHex: string, secretKey: string):
        | { status: 'saved' }
        | { status: 'error' } {
        try {
            this.localStorage.setItem(getNsecStorageKey(pubkeyHex), secretKey);
            return this.localStorage.getItem(getNsecStorageKey(pubkeyHex)) === secretKey
                ? { status: 'saved' }
                : { status: 'error' };
        } catch {
            return { status: 'error' };
        }
    }

    /**
     * Legacy migration only: remove a stored key without changing the runtime
     * secret-key store, and confirm that the key is absent immediately.
     */
    removeStoredKeyForMigration(pubkeyHex?: string):
        | { status: 'removed' }
        | { status: 'error' } {
        try {
            const storageKey = getNsecStorageKey(pubkeyHex);
            this.localStorage.removeItem(storageKey);
            return this.localStorage.getItem(storageKey) === null
                ? { status: 'removed' }
                : { status: 'error' };
        } catch {
            return { status: 'error' };
        }
    }

    setCurrentSecretKey(secretKey: string | null): void {
        this.secretKeyStore.set(secretKey);
    }

    getFromStore(): string | null {
        return this.secretKeyStore.value;
    }

    hasStoredKey(pubkeyHex?: string): boolean {
        try {
            return !!this.localStorage.getItem(getNsecStorageKey(pubkeyHex));
        } catch (error) {
            this.console.error("ストレージアクセスエラー:", error);
            return false;
        }
    }

    removeFromStorage(pubkeyHex: string): void {
        try {
            this.localStorage.removeItem(getNsecStorageKey(pubkeyHex));
        } catch (error) {
            this.console.error("鍵の削除に失敗:", error);
        }
    }
}

// --- 外部認証の分離 ---
export class ExternalAuthChecker {
    constructor(private window?: Window) { }

    isWindowNostrAvailable(): boolean {
        return typeof this.window !== 'undefined' &&
            'nostr' in this.window &&
            typeof this.window.nostr === 'object' &&
            this.window.nostr !== null &&
            typeof this.window.nostr.getPublicKey === 'function';
    }

    async getPublicKeyFromWindowNostr(): Promise<{ success: boolean; pubkey?: string; error?: KeyManagerError }> {
        if (!this.isWindowNostrAvailable() || !this.window?.nostr) {
            return {
                success: false,
                error: { type: 'validation', message: 'window.nostr is not available' }
            };
        }
        try {
            const pubkey = await this.window.nostr.getPublicKey();
            return { success: true, pubkey };
        } catch (error) {
            const keyError: KeyManagerError = {
                type: 'network',
                message: 'window.nostrから公開鍵の取得に失敗しました',
                originalError: error
            };
            console.error("window.nostrから公開鍵の取得に失敗:", error);
            return { success: false, error: keyError };
        }
    }
}

export class PublicKeyState {
    // --- Svelte 5 runesベースのリアクティブ状態 ---
    private _nsec = $state("");
    private _data = $state<PublicKeyData>({ hex: "", npub: "", nprofile: "" });
    private _isValid = $state(false);

    // --- 公開ゲッター（コンポーネントから $derived で参照可能） ---
    get nsec() { return this._nsec; }
    get data() { return this._data; }
    get isValid() { return this._isValid; }
    get hex() { return this._data.hex; }
    get npub() { return this._data.npub; }
    get nprofile() { return this._data.nprofile; }

    // --- 後方互換 / パフォーマンス用のゲッター（getを使わない同期アクセス） ---
    get currentIsValid(): boolean { return this._isValid; }
    get currentHex(): string { return this._data.hex; }

    constructor(
        private deps: {
            clearAuthStateFn?: () => void;
        } = {}
    ) { }

    // --- nsec（秘密鍵）セット ---
    setNsec(nsec: string): void {
        const sanitizedNsec = nsec?.trim() || "";
        this._nsec = sanitizedNsec;
        // subscribe コールバックの代わりに直接更新
        this.updateFromNsec(sanitizedNsec);
    }

    /** Already-verified startup restore path: skips duplicate secp256k1 pubkey derivation. */
    setDerivedNsec(nsec: string, derivedData: PublicKeyData): void {
        const sanitizedNsec = nsec?.trim() || "";
        this._nsec = sanitizedNsec;
        if (!sanitizedNsec || !derivedData.hex) {
            this._resetState();
            return;
        }
        this._data = derivedData;
        this._isValid = true;
    }

    // --- nsecから公開鍵情報を導出 ---
    private updateFromNsec(nsec: string): void {
        if (!nsec || !KeyValidator.isValidNsec(nsec)) {
            this._resetState();
            return;
        }
        try {
            const derivedData = KeyValidator.derivePublicKey(nsec);
            if (derivedData.hex) {
                this._data = derivedData;
                this._isValid = true;
                // 入力中はグローバル認証状態を更新しない（保存時にのみ更新）
            } else {
                this._resetState();
            }
        } catch (error) {
            console.error("Failed to derive public key from nsec:", error);
            this._resetState();
        }
    }

    // --- 内部状態リセット ---
    private _resetState(): void {
        this._data = { hex: "", npub: "", nprofile: "" };
        this._isValid = false;
    }

    // --- 全クリア ---
    clear(): void {
        this._nsec = "";

        // 依存性注入されたコールバックを優先使用
        if (this.deps.clearAuthStateFn) {
            this.deps.clearAuthStateFn();
        }
    }
}

// --- メインのKeyManagerクラス ---
export class KeyManager {
    private storage: KeyStorage;
    private externalAuth: ExternalAuthChecker;
    /**
     * Keys this tab unlocked from an ncryptsec, or that were never saved, by
     * account. They live only in memory, so a reload needs them again.
     */
    private unlockedKeys = new Map<string, string>();

    constructor(deps: KeyManagerDeps) {
        // デフォルト依存性の設定
        const { localStorage } = deps;
        const console = deps.console || (typeof window !== 'undefined' ? window.console : {} as Console);
        const secretKeyStoreObj = deps.secretKeyStore || { value: null, set: () => { } };
        const windowObj = deps.window || (typeof window !== 'undefined' ? window : undefined);

        this.storage = new KeyStorage(localStorage, console, secretKeyStoreObj);
        this.externalAuth = new ExternalAuthChecker(windowObj);
    }

    // --- バリデーション ---
    isValidNsec(key: string): boolean {
        return KeyValidator.isValidNsec(key);
    }

    derivePublicKey(secretKey: string): PublicKeyData {
        return KeyValidator.derivePublicKey(secretKey);
    }

    pubkeyToNpub(pubkey: string): string {
        return KeyValidator.pubkeyToNpub(pubkey);
    }

    // --- ストレージ操作 ---
    saveToStorage(key: string, pubkeyHex?: string): { success: boolean; error?: KeyManagerError } {
        return this.storage.saveToStorage(key, pubkeyHex);
    }

    loadFromStorage(pubkeyHex?: string): string | null {
        return this.storage.loadFromStorage(pubkeyHex);
    }

    readStoredKey(pubkeyHex?: string): StoredSecretKeyReadResult {
        return this.storage.readStoredKey(pubkeyHex);
    }

    writeStoredKeyForMigration(pubkeyHex: string, secretKey: string):
        | { status: 'saved' }
        | { status: 'error' } {
        return this.storage.writeStoredKeyForMigration(pubkeyHex, secretKey);
    }

    removeStoredKeyForMigration(pubkeyHex?: string):
        | { status: 'removed' }
        | { status: 'error' } {
        return this.storage.removeStoredKeyForMigration(pubkeyHex);
    }

    setCurrentSecretKey(secretKey: string | null): void {
        this.storage.setCurrentSecretKey(secretKey);
    }

    getFromStore(): string | null {
        return this.storage.getFromStore();
    }

    hasStoredKey(pubkeyHex?: string): boolean {
        return this.storage.hasStoredKey(pubkeyHex);
    }

    removeFromStorage(pubkeyHex: string): void {
        return this.storage.removeFromStorage(pubkeyHex);
    }

    // --- このタブで解除した鍵 ---
    rememberUnlockedKey(pubkeyHex: string, secretKey: string): void {
        this.unlockedKeys.set(pubkeyHex, secretKey);
    }

    getUnlockedKey(pubkeyHex: string): string | null {
        return this.unlockedKeys.get(pubkeyHex) ?? null;
    }

    forgetUnlockedKey(pubkeyHex?: string): void {
        if (pubkeyHex === undefined) {
            this.unlockedKeys.clear();
        } else {
            this.unlockedKeys.delete(pubkeyHex);
        }
    }

    // --- 外部認証 ---
    isWindowNostrAvailable(): boolean {
        return this.externalAuth.isWindowNostrAvailable();
    }

    async getPublicKeyFromWindowNostr(): Promise<{ success: boolean; pubkey?: string; error?: KeyManagerError }> {
        return await this.externalAuth.getPublicKeyFromWindowNostr();
    }

    // --- テスト用の内部コンポーネントへのアクセス ---
    getStorage(): KeyStorage {
        return this.storage;
    }

    getExternalAuth(): ExternalAuthChecker {
        return this.externalAuth;
    }
}
