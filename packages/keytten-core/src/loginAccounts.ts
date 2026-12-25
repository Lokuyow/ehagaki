import { isLowerHex64 } from "./hex";
import { createStorageLoginSessionRecord, type LoginAccountRecord, type SavedLoginSession } from "./loginSession";
import { asSavedLogin } from "./savedLogin";

/**
 * The record of a client that lets the user come back to several accounts:
 * the list of accounts, and which one is in use. It holds no key; keys and
 * NIP-46 sessions are saved per account by the session layer.
 */

export interface StorageLoginAccountRecordOptions {
    /** Where the list and the account in use are kept: `localStorage`. */
    storage: Storage;
    /**
     * The key of the account in use. A client that used
     * `createStorageLoginSessionRecord` passes the same key here, and the
     * account saved there is in the list from the start.
     */
    sessionKey: string;
    /** The key of the list. */
    accountsKey: string;
    /**
     * Where each tab keeps its own account in use: `sessionStorage`, and a key
     * in it. A switch in another tab then changes nothing here, also after a
     * reload; `sessionKey` only picks the account of a new tab. Without it,
     * every tab comes back to the account that was used last.
     */
    tab?: { storage: Storage; key: string };
    /** The page's `window`, to learn from its `storage` event what other tabs change. */
    events?: Pick<Window, "addEventListener" | "removeEventListener">;
}

/** What a tab keeps when it uses no account, so that it does not take another tab's after a reload. */
const NO_ACCOUNT = "";

export function createStorageLoginAccountRecord(options: StorageLoginAccountRecordOptions): LoginAccountRecord {
    const { storage, sessionKey, accountsKey, tab, events } = options;
    if (sessionKey === accountsKey) throw new TypeError("createStorageLoginAccountRecord needs two different keys");
    /** The account in use, as a client with one account keeps it. New tabs start with it. */
    const shared = createStorageLoginSessionRecord(storage, sessionKey);

    /** This tab's own account, `NO_ACCOUNT`, or null when it has not chosen or cannot keep one. */
    function readTab(): string | null {
        try {
            return tab?.storage.getItem(tab.key) ?? null;
        } catch {
            return null;
        }
    }

    /** False when this tab cannot keep its own account. */
    function writeTab(value: string): boolean {
        if (!tab) return false;
        try {
            tab.storage.setItem(tab.key, value);
            return true;
        } catch {
            return false;
        }
    }

    function readStoredList(): SavedLoginSession[] {
        const raw = storage.getItem(accountsKey);
        try {
            const parsed = JSON.parse(raw ?? "null") as { version?: unknown; accounts?: unknown } | null;
            if (parsed?.version !== 1 || !Array.isArray(parsed.accounts)) return [];
            const accounts = new Map<string, SavedLoginSession>();
            for (const entry of parsed.accounts) {
                const account = asSavedLogin(entry);
                if (account && !accounts.has(account.pubkey)) accounts.set(account.pubkey, account);
            }
            return [...accounts.values()];
        } catch {
            return [];
        }
    }

    /**
     * The list with the account under `sessionKey`, which a version without a
     * list may have written: it is added, or its method replaces the listed one.
     */
    function list(): SavedLoginSession[] {
        const accounts = readStoredList();
        const saved = shared.read();
        return saved ? withAccount(accounts, saved) : accounts;
    }

    /** Adds the account at the end, or puts it in its old place with its new method. */
    function withAccount(accounts: SavedLoginSession[], added: SavedLoginSession): SavedLoginSession[] {
        return accounts.some(({ pubkey }) => pubkey === added.pubkey)
            ? accounts.map((account) => (account.pubkey === added.pubkey ? added : account))
            : [...accounts, added];
    }

    function writeList(accounts: SavedLoginSession[]): void {
        // Nothing stays behind when the last account goes.
        if (accounts.length === 0) {
            storage.removeItem(accountsKey);
            return;
        }
        storage.setItem(accountsKey, JSON.stringify({
            version: 1,
            accounts: accounts.map(({ method, pubkey }) => ({ method, pubkey })),
        }));
    }

    return {
        list,
        read() {
            try {
                const own = readTab();
                if (own !== null) {
                    // An account that is not listed ended with the page, or was removed in another tab.
                    // Another one must not take its place unasked.
                    return isLowerHex64(own) ? list().find(({ pubkey }) => pubkey === own) ?? null : null;
                }
                const saved = shared.read();
                // From now on a switch in another tab does not change what this one comes back to.
                if (saved) writeTab(saved.pubkey);
                return saved;
            } catch {
                return null;
            }
        },
        write({ method, pubkey }, { listed = true } = {}) {
            const account = { method, pubkey };
            const own = writeTab(pubkey);
            if (listed) {
                try {
                    writeList(withAccount(list(), account));
                } finally {
                    // Even without the list, the account comes back after a reload.
                    shared.write(account);
                }
                return;
            }
            // Its key ends with the page. In the list it would only be a dead end.
            const others = list().filter((listedAccount) => listedAccount.pubkey !== pubkey);
            if (shared.read()?.pubkey === pubkey) shared.clear();
            writeList(others);
            // Without a place of its own, this tab would come back to the account used before.
            if (!own) shared.clear();
        },
        clear({ thisTabOnly = false } = {}) {
            const own = readTab();
            writeTab(NO_ACCOUNT);
            if (thisTabOnly) return;
            // Another tab's later choice stays the start of new tabs. The account itself stays listed.
            const saved = shared.read();
            if (!saved || (own !== null && own !== saved.pubkey)) return;
            writeList(list());
            shared.clear();
        },
        remove(pubkey) {
            const accounts = list();
            const saved = shared.read();
            const own = readTab();
            if (own === pubkey || (own === null && saved?.pubkey === pubkey)) writeTab(NO_ACCOUNT);
            // Before the list: other tabs react to the change and must not find the account here.
            if (saved?.pubkey === pubkey) shared.clear();
            writeList(accounts.filter((account) => account.pubkey !== pubkey));
        },
        watch(listener) {
            const onStorage = (event: Event): void => {
                const { storageArea, key } = event as StorageEvent;
                // `key` is null when the other tab cleared the storage.
                if (storageArea === storage && (key === null || key === accountsKey || key === sessionKey)) listener();
            };
            events?.addEventListener("storage", onStorage);
            return () => { events?.removeEventListener("storage", onStorage); };
        },
    };
}
