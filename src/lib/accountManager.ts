import type { StoredAccount } from './types';
import { STORAGE_KEYS } from './constants';
import { getParentClientSessionStorageKey } from './authStorageKeys';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from './appLoginStorageKeys';
import { clearNip46Session } from '@ehagaki/nostr-login-core/nip46/sessionStorage';
import { profilesRepository } from './storage/profilesRepository';
import { relayConfigsRepository } from './storage/relayConfigsRepository';
import { ehagakiDb } from './storage/ehagakiDb';
import {
    captureLegacyNsecMigrationSnapshot,
    type LegacyNsecMigrationSnapshotResult,
} from './legacyNsecMigration';

export interface AccountManagerDeps {
    localStorage: Storage;
    /**
     * Per-tab storage (sessionStorage) for the account this tab uses. When
     * given, each tab keeps its own active account across reloads, and the
     * shared pointer in `localStorage` only picks the account for new tabs.
     * Omitted, every tab follows the shared pointer.
     */
    tabStorage?: Storage | null;
    console?: Console;
}

/** Tab pointer value for a tab that chose to use no account. */
const TAB_WITHOUT_ACCOUNT = '';

/** The saved account list, or an empty list when it is missing or unreadable. */
function parseAccountList(raw: string | null | undefined): StoredAccount[] {
    if (!raw) return [];
    try {
        const accounts = JSON.parse(raw) as StoredAccount[];
        return Array.isArray(accounts) ? accounts : [];
    } catch {
        return [];
    }
}

export class AccountManager {
    /**
     * The keys it removes and migrates saved keys, passkey records and NIP-46
     * sessions under. `AuthService` checks that they are its own.
     */
    readonly storageKeys = EHAGAKI_LOGIN_STORAGE_KEYS;
    private localStorage: Storage;
    private tabStorage: Storage | null;
    private console: Console;

    constructor(deps: AccountManagerDeps) {
        this.localStorage = deps.localStorage;
        this.tabStorage = deps.tabStorage ?? null;
        this.console = deps.console || globalThis.console;
        this.pinTabToSharedAccount();
    }

    /**
     * A tab that has no pointer yet starts with the shared one, so a later
     * switch in another tab does not change what this tab restores on reload.
     */
    private pinTabToSharedAccount(): void {
        if (!this.tabStorage || this.readTabPointer() !== null) return;
        let shared: string | null;
        try {
            shared = this.localStorage.getItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT);
        } catch {
            return;
        }
        if (shared) this.writeTabPointer(shared);
    }

    /** Raw tab pointer; null when unset or unreadable. */
    private readTabPointer(): string | null {
        if (!this.tabStorage) return null;
        try {
            return this.tabStorage.getItem(STORAGE_KEYS.NOSTR_TAB_ACTIVE_ACCOUNT);
        } catch {
            return null;
        }
    }

    private writeTabPointer(value: string): void {
        if (!this.tabStorage) return;
        try {
            this.tabStorage.setItem(STORAGE_KEYS.NOSTR_TAB_ACTIVE_ACCOUNT, value);
        } catch {
            // Without tab storage the tab falls back to the shared pointer.
        }
    }

    getAccounts(): StoredAccount[] {
        try {
            return parseAccountList(this.localStorage.getItem(STORAGE_KEYS.NOSTR_ACCOUNTS));
        } catch {
            return [];
        }
    }

    private saveAccounts(accounts: StoredAccount[]): void {
        this.localStorage.setItem(STORAGE_KEYS.NOSTR_ACCOUNTS, JSON.stringify(accounts));
    }

    private saveActiveAccountPubkey(pubkeyHex: string): void {
        this.localStorage.setItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT, pubkeyHex);
        this.writeTabPointer(pubkeyHex);
    }

    /**
     * Leaves this tab without an account. The shared pointer is removed only
     * when it still names this tab's account, so another tab's later choice
     * stays the default for new tabs.
     */
    private clearActiveAccountPubkey(): void {
        if (!this.tabStorage) {
            this.localStorage.removeItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT);
            return;
        }
        const tabPointer = this.readTabPointer();
        this.writeTabPointer(TAB_WITHOUT_ACCOUNT);
        const shared = this.localStorage.getItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT);
        if (tabPointer === null || shared === tabPointer) {
            this.localStorage.removeItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT);
        }
    }

    /**
     * The account this tab uses: its own pointer while that account still
     * exists, otherwise the shared pointer.
     */
    private resolveActiveAccountPubkey(accounts?: StoredAccount[]): string | null {
        const tabPointer = this.readTabPointer();
        if (tabPointer === TAB_WITHOUT_ACCOUNT) return null;
        if (tabPointer) {
            const exists = accounts
                ? accounts.some(a => a.pubkeyHex === tabPointer)
                : this.hasAccount(tabPointer);
            if (exists) return tabPointer;
        }
        return this.localStorage.getItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT) || null;
    }

    getActiveAccountPubkey(): string | null {
        return this.resolveActiveAccountPubkey();
    }

    /**
     * Strict startup snapshot; unlike UI reads, storage failures are preserved.
     * @param existingSnapshot A snapshot taken earlier in this startup, reused
     * to skip a second read. Pass it only when nothing has written the account
     * list or the active pointer since.
     */
    getAuthRestoreSnapshot(
        existingSnapshot?: LegacyNsecMigrationSnapshotResult,
    ): LegacyNsecMigrationSnapshotResult {
        const result = existingSnapshot ?? captureLegacyNsecMigrationSnapshot(this.localStorage);
        if (result.status !== 'ready' || !this.tabStorage) return result;

        // Restore the account this tab used, not the one another tab chose last.
        // A tab without a usable account of its own restores the shared choice.
        const tabPointer = this.readTabPointer();
        if (tabPointer && result.snapshot.accounts.some(account => account.pubkeyHex === tabPointer)) {
            return { ...result, snapshot: { ...result.snapshot, activePubkey: tabPointer, activePointerIsValid: true } };
        }
        // The tab adopts the shared account it is about to restore, so later
        // reads in this tab name the account it actually uses.
        if (result.snapshot.activePointerIsValid && result.snapshot.activePubkey) {
            this.writeTabPointer(result.snapshot.activePubkey);
        }
        return result;
    }

    setActiveAccount(pubkeyHex: string): void {
        const accounts = this.getAccounts();
        if (!accounts.some(a => a.pubkeyHex === pubkeyHex)) return;
        this.saveActiveAccountPubkey(pubkeyHex);
    }

    clearActiveAccount(): void {
        this.clearActiveAccountPubkey();
    }

    /**
     * Removes only local nsec credentials and nsec account records.
     * The configured Storage boundary decides the namespace; the Direct Web
     * Component passes its scoped facade, so host keys remain unreachable.
     */
    cleanupLocalNsecAuthData(): void {
        let remainingAccounts: unknown[] | null = null;
        const removedPubkeys = new Set<string>();

        try {
            const rawAccounts = this.localStorage.getItem(STORAGE_KEYS.NOSTR_ACCOUNTS);
            if (rawAccounts !== null) {
                const parsed = JSON.parse(rawAccounts) as unknown;
                if (Array.isArray(parsed)) {
                    remainingAccounts = parsed.filter((account) => {
                        if (
                            typeof account === 'object'
                            && account !== null
                            && (account as Partial<StoredAccount>).type === 'nsec'
                        ) {
                            const pubkeyHex = (account as Partial<StoredAccount>).pubkeyHex;
                            if (typeof pubkeyHex === 'string') {
                                removedPubkeys.add(pubkeyHex);
                            }
                            return false;
                        }
                        return true;
                    });

                    if (remainingAccounts.length !== parsed.length) {
                        this.localStorage.setItem(
                            STORAGE_KEYS.NOSTR_ACCOUNTS,
                            JSON.stringify(remainingAccounts),
                        );
                    }
                }
            }
        } catch {
            this.console.error('ローカルnsecアカウントデータ削除に失敗しました', {
                stage: 'account-records',
                reason: 'unexpected',
            });
            remainingAccounts = null;
            removedPubkeys.clear();
        }

        if (remainingAccounts && removedPubkeys.size > 0) {
            try {
                const activePubkey = this.getActiveAccountPubkey();
                const activeStillExists = remainingAccounts.some(
                    (account) => typeof account === 'object'
                        && account !== null
                        && (account as Partial<StoredAccount>).pubkeyHex === activePubkey,
                );
                if (activePubkey && removedPubkeys.has(activePubkey) && !activeStillExists) {
                    const nextActiveAccount = remainingAccounts.find((account) =>
                        typeof account === 'object'
                        && account !== null
                        && typeof (account as Partial<StoredAccount>).pubkeyHex === 'string'
                        && (account as Partial<StoredAccount>).pubkeyHex,
                    ) as Partial<StoredAccount> | undefined;
                    const nextActivePubkey = nextActiveAccount?.pubkeyHex;
                    if (nextActivePubkey) {
                        this.saveActiveAccountPubkey(nextActivePubkey);
                    } else {
                        this.clearActiveAccountPubkey();
                    }
                }
            } catch {
                this.console.error('ローカルnsecアカウントデータ削除に失敗しました', {
                    stage: 'active-account',
                    reason: 'unexpected',
                });
            }
        }

        const credentialKeys = new Set<string>([
            STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY,
            ...[...removedPubkeys].map((pubkeyHex) => EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(pubkeyHex)),
        ]);
        try {
            for (let index = 0; index < this.localStorage.length; index += 1) {
                const key = this.localStorage.key(index);
                if (key?.startsWith(STORAGE_KEYS.NOSTR_SECRET_KEY_PREFIX)) {
                    credentialKeys.add(key);
                }
            }
        } catch {
            this.console.error('ローカルnsecアカウントデータ削除に失敗しました', {
                stage: 'credential-list',
                reason: 'unexpected',
            });
        }

        for (const key of credentialKeys) {
            try {
                this.localStorage.removeItem(key);
            } catch {
                this.console.error('ローカルnsecアカウントデータ削除に失敗しました', {
                    stage: 'credential-remove',
                    reason: 'unexpected',
                });
            }
        }
    }

    /**
     * Records the account and makes it active. If the active pointer cannot be
     * saved, the account list is restored so a failed login never leaves an
     * account with a changed auth type.
     */
    addAccount(pubkeyHex: string, type: StoredAccount['type']): void {
        let previousAccountsRaw: string | null | undefined;
        try {
            previousAccountsRaw = this.localStorage.getItem(STORAGE_KEYS.NOSTR_ACCOUNTS);
        } catch {
            previousAccountsRaw = undefined;
        }
        // Parse the value read above instead of reading the list a second time.
        const accounts = parseAccountList(previousAccountsRaw);
        const existing = accounts.find(a => a.pubkeyHex === pubkeyHex);
        if (existing) {
            // 認証タイプが変わった場合は更新
            existing.type = type;
            this.saveAccounts(accounts);
        } else {
            accounts.push({ pubkeyHex, type, addedAt: Date.now() });
            this.saveAccounts(accounts);
        }
        try {
            this.saveActiveAccountPubkey(pubkeyHex);
        } catch (error) {
            try {
                if (previousAccountsRaw === undefined) {
                    // The previous list could not be read, so there is nothing to restore.
                } else if (previousAccountsRaw === null) {
                    this.localStorage.removeItem(STORAGE_KEYS.NOSTR_ACCOUNTS);
                } else {
                    this.localStorage.setItem(STORAGE_KEYS.NOSTR_ACCOUNTS, previousAccountsRaw);
                }
            } catch {
                this.console.error('アカウント記録の巻き戻しに失敗しました', {
                    stage: 'account-records',
                    reason: 'unexpected',
                });
            }
            throw error;
        }
    }

    /**
     * アカウントをリストから削除する。
     * 削除したのがアクティブアカウントだった場合、次のアカウントのpubkeyHexを返す（なければnull）。
     * アクティブでないアカウントを削除した場合はundefinedを返す。
     * タブごとの保存がある場合、アクティブはこのタブのアカウントを指す。
     */
    removeAccount(pubkeyHex: string): string | null | undefined {
        const accounts = this.getAccounts();
        const index = accounts.findIndex(a => a.pubkeyHex === pubkeyHex);
        if (index === -1) return undefined;

        // Read before the removal: the tab pointer is only valid while its account exists.
        const activePubkey = this.resolveActiveAccountPubkey(accounts);

        accounts.splice(index, 1);

        // The pointers are written before the list: other tabs react to the
        // list change, and by then they must already see the new shared pointer.
        let result: string | null | undefined = undefined; // 非アクティブアカウントの削除
        if (activePubkey === pubkeyHex) {
            // アクティブアカウントが削除された → 次のアカウントを選択
            if (accounts.length > 0) {
                result = accounts[0].pubkeyHex;
                this.saveActiveAccountPubkey(result);
            } else {
                this.clearActiveAccountPubkey();
                result = null;
            }
        } else if (this.tabStorage
            && this.localStorage.getItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT) === pubkeyHex) {
            // Another tab's default was removed; new tabs now open with this tab's account.
            const fallback = activePubkey ?? accounts[0]?.pubkeyHex;
            if (fallback) this.localStorage.setItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT, fallback);
            else this.localStorage.removeItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT);
        }

        this.saveAccounts(accounts);
        return result;
    }

    hasAccount(pubkeyHex: string): boolean {
        return this.getAccounts().some(a => a.pubkeyHex === pubkeyHex);
    }

    getAccountType(pubkeyHex: string): StoredAccount['type'] | null {
        const account = this.getAccounts().find(a => a.pubkeyHex === pubkeyHex);
        return account?.type ?? null;
    }

    /**
     * 旧形式（シングルアカウント）からマルチアカウント形式へのNIP-07/NIP-46移行。
     * legacy nsec は自身からidentityを導出する専用migrationが扱う。
     */
    migrateFromSingleAccount(): void {
        if (this.localStorage.getItem(STORAGE_KEYS.NOSTR_ACCOUNTS) !== null) return;

        const accounts: StoredAccount[] = [];
        let activePubkey: string | null = null;

        // NIP-07認証のマイグレーション
        const nip07Pubkey = this.localStorage.getItem(STORAGE_KEYS.NOSTR_NIP07_PUBKEY);
        if (nip07Pubkey && !accounts.some(a => a.pubkeyHex === nip07Pubkey)) {
            accounts.push({ pubkeyHex: nip07Pubkey, type: 'nip07', addedAt: Date.now() });
            if (!activePubkey) activePubkey = nip07Pubkey;
        }
        if (nip07Pubkey) {
            this.localStorage.removeItem(STORAGE_KEYS.NOSTR_NIP07_PUBKEY);
        }

        // NIP-46認証のマイグレーション
        const legacyNip46 = this.localStorage.getItem(STORAGE_KEYS.NOSTR_NIP46_SESSION_LEGACY);
        if (legacyNip46) {
            try {
                const session = JSON.parse(legacyNip46);
                if (session?.userPubkey) {
                    this.localStorage.setItem(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session(session.userPubkey), legacyNip46);
                    if (!accounts.some(a => a.pubkeyHex === session.userPubkey)) {
                        accounts.push({ pubkeyHex: session.userPubkey, type: 'nip46', addedAt: Date.now() });
                        if (!activePubkey) activePubkey = session.userPubkey;
                    }
                }
            } catch {
                this.console.error('NIP-46セッションのマイグレーション失敗');
            }
            this.localStorage.removeItem(STORAGE_KEYS.NOSTR_NIP46_SESSION_LEGACY);
        }

        // legacy nsecしかない場合は、nsec専用migrationが安全な保存を完了するまで
        // nostr-accounts を作らない。
        if (accounts.length > 0) {
            this.saveAccounts(accounts);
            if (activePubkey) {
                this.saveActiveAccountPubkey(activePubkey);
            }
        }
    }

    /**
     * 旧nostr-loginライブラリが残したlocalStorageキーを削除する。
     * 既存のNostrLoginユーザーが新バージョンのアプリにアクセスした際の残留データをクリーンアップする。
     */
    cleanupNostrLoginData(): void {
        const nostrLoginKeys = [
            '__nostrlogin_nip46',
            '__nostrlogin_accounts',
            '__nostrlogin_recent',
            'nl-dark-mode',
        ];
        for (const key of nostrLoginKeys) {
            if (this.localStorage.getItem(key) !== null) {
                this.localStorage.removeItem(key);
            }
        }
    }

    /**
     * 指定アカウントの per-user データ（認証情報、リレー、プロフィール）を全て削除する。
     */
    async cleanupAccountData(pubkeyHex: string): Promise<void> {
        const localStorageKeys = [
            { key: EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(pubkeyHex), target: 'nsec' },
            { key: EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(pubkeyHex), target: 'nsec-passkey' },
            { key: EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session(pubkeyHex), target: 'nip46-session' },
            { key: getParentClientSessionStorageKey(pubkeyHex), target: 'parent-client-session' },
            { key: STORAGE_KEYS.NOSTR_RELAYS + pubkeyHex, target: 'relay-config' },
            { key: STORAGE_KEYS.NOSTR_PROFILE + pubkeyHex, target: 'profile' },
            { key: STORAGE_KEYS.OWN_REPLACEABLE_CHECK_PREFIX + pubkeyHex, target: 'own-replaceable-check' },
        ] as const;

        for (const { key, target } of localStorageKeys) {
            try {
                if (target === 'nip46-session') {
                    // Also drops a write still waiting to seal the client key.
                    clearNip46Session(this.localStorage, EHAGAKI_LOGIN_STORAGE_KEYS, pubkeyHex);
                } else {
                    this.localStorage.removeItem(key);
                }
            } catch {
                this.console.error('アカウントデータ削除に失敗しました', {
                    stage: 'local-storage',
                    target,
                    reason: 'unexpected',
                });
            }
        }

        const repositoryResults = await Promise.allSettled([
            Promise.resolve().then(() => profilesRepository.delete(pubkeyHex)),
            Promise.resolve().then(() => relayConfigsRepository.delete(pubkeyHex)),
            Promise.resolve().then(() => ehagakiDb.followLists.delete(pubkeyHex)),
        ]);

        const repositoryTargets = ['profile-repository', 'relay-config-repository', 'follow-list-repository'] as const;
        repositoryResults.forEach((result, index) => {
            if (result.status === 'rejected') {
                this.console.error('アカウントデータ削除に失敗しました', {
                    stage: 'indexeddb',
                    target: repositoryTargets[index],
                    reason: 'rejected',
                });
            }
        });
    }
}
