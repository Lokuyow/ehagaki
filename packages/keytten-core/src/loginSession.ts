import type { Event, EventTemplate } from "nostr-tools";
import { decode, npubEncode, nsecEncode } from "nostr-tools/nip19";
import { isHex64 } from "./hex";
import { derivePublicKeyFromNsec, derivePublicKeyHex, isValidNsec } from "./keys";
import { KeyStorage } from "./keyStorage";
import type { LoginLogger } from "./logger";
import type { Nip07AuthResult } from "./nip07Types";
import type { Nip44Cipher } from "./nip44";
import { Nip46Error } from "./nip46ErrorMessages";
import type { Nip46Service } from "./nip46Service";
import {
    NIP49_ENCRYPT_LOG_N,
    NIP49_KEY_SECURITY_BYTE_INSECURE,
    Nip49Error,
    decryptNcryptsec,
    isNip49PasswordLongEnough,
    type Nip49Codec,
} from "./nip49";
import { NosskeyError } from "./nosskey/nosskeyErrors";
import { NostrAuthService, type NostrAuthContext } from "./nostrAuthService";
import type { PasskeyUnlock, PasskeyUnlockRecord } from "./passkeyUnlock";
import {
    readPasskeyUnlockRecord,
    readSavedSecretKey,
    removePasskeyUnlockRecord,
    writePasskeyUnlockRecord,
} from "./passkeyUnlockStorage";
import { asSavedLogin, type LoginSessionMethod, type SavedLoginSession } from "./savedLogin";
import { createSecretKeySigner } from "./secretKeySigner";
import type { SessionAuthSnapshot } from "./session";
import { AuthenticationRequiredError, isSameAuthSession } from "./sessionLiveness";
import { readSessionSecretKey } from "./sessionSecretKey";
import type { SessionSignerCandidate, SessionSignerProviders } from "./sessionSigner";
import type { SecretKeyStorageMode, StoredSecretKeyReadResult } from "./storedSecretKey";
import { assertLoginStorageKeys, isSameLoginStorageKeys, type LoginStorageKeys } from "./storageKeys";

/**
 * The session layer every client ends up writing: login per method, the
 * record of the session across reloads, restoring it (with locked keys
 * waiting for their password or passkey), cleaning up when the method or the
 * account changes, logging out, and the signer lookups for
 * `resolveSessionSigner`.
 *
 * Every part is passed in and may be left out; only the methods whose parts
 * are given can be used. With a record that keeps a list of accounts
 * (`createStorageLoginAccountRecord`), the user can come back to each of them.
 * It does not delete an account's other data, migrate old formats or draw
 * anything.
 *
 * Each login, restore, unlock and logout starts a new attempt. A result that
 * arrives after a newer attempt started is dropped and reported as
 * `"cancelled"`, so a slow answer never replaces a newer session.
 */

export type { LoginSessionMethod, SavedLoginSession } from "./savedLogin";

/** Where the session is kept across reloads. `write` and `clear` may throw; the layer logs it. */
export interface LoginSessionRecord {
    read(): SavedLoginSession | null;
    write(saved: SavedLoginSession): void;
    clear(): void;
}

/**
 * A record that also keeps the accounts the user can come back to
 * (`createStorageLoginAccountRecord`). An account has one method at a time.
 */
export interface LoginAccountRecord extends LoginSessionRecord {
    /**
     * Every listed account, in the order they were added. It throws when the
     * storage cannot be read, since an empty list would mean that every
     * account was removed.
     */
    list(): SavedLoginSession[];
    /**
     * Puts the account in use and lists it. With `listed: false` it is taken
     * off the list: its key is in memory only, so it cannot come back.
     */
    write(saved: SavedLoginSession, options?: { listed?: boolean }): void;
    /**
     * Leaves no account in use. The list stays. With `thisTabOnly`, neither
     * does what other tabs keep change: they may use the same account.
     */
    clear(options?: { thisTabOnly?: boolean }): void;
    /** Takes the account off the list, and out of use. */
    remove(pubkey: string): void;
    /** Calls the listener when another tab changed the list; returns how to stop. */
    watch?(listener: () => void): () => void;
}

/** An account of `LoginSession.accounts`. */
export interface LoginAccount extends SavedLoginSession {
    /** Whether the user can come back to it. False for the current account when its nsec is in memory only. */
    kept: boolean;
}

/** The accounts on this device. */
export interface LoginAccountsState {
    readonly value: readonly LoginAccount[];
    /** Calls the listener now and whenever the accounts change, also in another tab; returns the unsubscribe. */
    subscribe(listener: (accounts: readonly LoginAccount[]) => void): () => void;
}

/** A record kept as `{ version: 1, method, pubkey }` under one storage key. */
export function createStorageLoginSessionRecord(storage: Storage, key: string): LoginSessionRecord {
    return {
        read() {
            try {
                const parsed = JSON.parse(storage.getItem(key) ?? "null") as { version?: unknown } | null;
                return parsed?.version === 1 ? asSavedLogin(parsed) : null;
            } catch {
                return null;
            }
        },
        write({ method, pubkey }) {
            storage.setItem(key, JSON.stringify({ version: 1, method, pubkey }));
        },
        clear() {
            storage.removeItem(key);
        },
    };
}

/**
 * `error` is a code for the client to word. `cause` is what was thrown, if
 * anything was; it is for logs, not for the screen, since it can hold a remote
 * signer's own text.
 */
export type LoginFailure = { ok: false; error: string; cause?: unknown };
export type LoginResult = { ok: true; pubkey: string } | LoginFailure;

/** What the last reload left: nothing, a session, or a saved key that waits to be unlocked. */
export type RestoreResult =
    | { status: "signed-out" }
    | { status: "restored"; pubkey: string }
    | { status: "locked"; pubkey: string; unlock: "password" | "passkey" }
    /** `error` and `cause` as in `LoginFailure`. */
    | { status: "failed"; error: string; cause?: unknown }
    /** A login or logout started before the restore finished; that one decides. */
    | { status: "cancelled" };

/** A nostrconnect:// login waiting for the remote signer. */
export interface PendingNostrConnect {
    /** The URI to show the user (as text or a QR code), narrowed to the relays that answered. */
    uri: string;
    /** Settles when the signer answers, the wait times out or it is cancelled. */
    completion: Promise<LoginResult>;
    cancel: () => Promise<void>;
}

/** The parts of `KeyStorage` the layer uses. */
export type SecretKeyStoragePort = Pick<
    KeyStorage,
    | "saveToStorage"
    | "saveEncryptedToStorage"
    | "readStoredKey"
    | "removeFromStorage"
    | "setCurrentSecretKey"
    | "getFromStore"
    | "loadFromStorage"
    | "storageKeys"
>;

/*
 * The NIP-07 and Nosskey ports name only the shape the layer uses, not the
 * services' modules: those load the optional peers `nip07-awaiter` and
 * `nosskey-iframe`, and a client without them still type-checks the layer.
 * `Nip07AuthService` and `createNosskeyService(...)` fit them (checked in
 * `loginSession.test.ts`).
 */

/** The parts of `Nip07AuthService` the layer uses. */
export interface Nip07Port {
    isAvailable(): boolean;
    waitForExtension(maxWaitMs?: number, options?: { signal?: AbortSignal }): Promise<boolean>;
    authenticate(options?: { timeoutMs?: number }): Promise<Nip07AuthResult>;
    /**
     * The extension's checked key; the session's signer compares it with the
     * session's. Without it, the signer answers with the session's key.
     */
    getPublicKey?(): Promise<string>;
    signEvent(event: EventTemplate): Promise<Event>;
    /** The extension's encryption; left out when it has none. */
    readonly nip44?: Nip44Cipher;
}

/**
 * A NIP-07 key as the session uses it: 64 hex characters, in lowercase (as
 * `Nip07AuthService` returns it), or null for anything else.
 */
function nip07Key(value: unknown): string | null {
    return isHex64(value) ? value.toLowerCase() : null;
}

/**
 * The NIP-07 port as a session signer. A failed key read (no answer, a
 * refusal, no key or a malformed one) becomes `AuthenticationRequiredError`
 * with the failure as its `cause`, as when the key belongs to another
 * account. A method the port lacks is left out, so the resolver refuses a
 * port without `signEvent` before anything is signed.
 */
function nip07Signer(port: Nip07Port): Pick<SessionSignerCandidate, "getPublicKey" | "nip44"> & { signEvent?: Nip07Port["signEvent"] } {
    const { getPublicKey, signEvent, nip44 } = port as Partial<Nip07Port>;
    return {
        ...(typeof getPublicKey === "function"
            ? {
                getPublicKey: async () => {
                    let read: unknown;
                    try {
                        read = await getPublicKey.call(port);
                    } catch (error) {
                        throw new AuthenticationRequiredError({ cause: error });
                    }
                    const key = nip07Key(read);
                    if (!key) throw new AuthenticationRequiredError({ cause: new Error("nip07_invalid_pubkey") });
                    return key;
                },
            }
            : {}),
        ...(typeof signEvent === "function" ? { signEvent: signEvent.bind(port) } : {}),
        ...(nip44 ? { nip44 } : {}),
    };
}

/** The parts of `Nip46Service` the layer uses. */
export type Nip46Port = Pick<
    Nip46Service,
    | "connect"
    | "startNostrConnect"
    | "loadSavedSession"
    | "clearSavedSession"
    | "restoreSessionInBackground"
    | "bindSessionPersistence"
    | "disconnect"
    | "getSignerForSession"
    | "renewConnection"
    | "setIdentityMismatchHandler"
    | "storageKeys"
> & {
    /** As `clearSavedSession`, for an account the user logs out: it also tells the remote signer. */
    logoutSavedSession?(storage: Storage, pubkeyHex: string): void;
    /** The login is done once this settles, so the session is on record before a reload can come. */
    saveSession(storage: Storage, pubkeyHex?: string): void | Promise<void>;
};

/** The parts of the Nosskey service (`createNosskeyService(...)`) the layer uses. */
export interface NosskeyPort {
    readPublicKey(isCurrent: () => boolean, expected?: string): Promise<string>;
    signer(pubkey: string, isCurrent: () => boolean): {
        getPublicKey(): Promise<string>;
        signEvent(event: EventTemplate): Promise<Event>;
        nip44?: Nip44Cipher;
    };
    dismissApproval(): void;
}

export interface LoginSessionOptions {
    /** Where passkey records and NIP-46 sessions are saved, and the default `KeyStorage`'s storage. */
    storage: Storage;
    /**
     * The keys secret keys and passkey records are saved under
     * (`createLoginStorageKeys`). NIP-46 sessions use the `Nip46Service`'s own
     * `storageKeys`, which must have the same prefix.
     */
    storageKeys: LoginStorageKeys;
    /**
     * Where the session is kept across reloads (`createStorageLoginSessionRecord`).
     * One that keeps a list (`createStorageLoginAccountRecord`) lets the user
     * have several accounts: `accounts`, `switchAccount` and `removeAccount`.
     */
    record: LoginSessionRecord | LoginAccountRecord;
    /** Receives failed writes. Defaults to `globalThis.console`. */
    logger?: Pick<LoginLogger, "error">;
    /** Enables nsec logins. */
    nsec?: {
        /** Defaults to a `KeyStorage` over `storage` and `storageKeys` with the in-memory key kept here. One passed in must save under the same prefix. */
        keyStorage?: SecretKeyStoragePort;
        /** Encrypts and decrypts ncryptsec keys; without it, password storage is refused. */
        nip49Codec?: Nip49Codec;
        /** Wraps a key with a passkey; without it, passkey storage is refused. */
        passkeyUnlock?: PasskeyUnlock;
        /** Signs with the nsec. Defaults to `createSecretKeySigner` (nostr-tools). */
        createSigner?: (nsec: string) => SessionSignerCandidate;
    };
    /** Enables NIP-07 logins. */
    nip07?: {
        service: Nip07Port;
        /** How long a login or restore waits for the extension to be injected, in milliseconds (3000). */
        waitMs?: number;
        /** How long a restore waits for the extension's public key, in milliseconds (3000). */
        restoreTimeoutMs?: number;
    };
    /** Enables NIP-46 logins (`new Nip46Service(...)`). */
    nip46?: Nip46Port;
    /** Enables Nosskey logins (`createNosskeyService(...)`). */
    nosskey?: NosskeyPort;
    /**
     * Whether switching to another account also removes what this device
     * keeps for the previous one (its saved key, passkey record or NIP-46
     * session). A client with one account at a time sets it; a client that
     * lets the user come back to an account leaves it off. Replacing the
     * method of the same account always removes the old method's data.
     * It cannot be set with a record that keeps a list of accounts.
     */
    forgetPreviousAccount?: boolean;
    /**
     * Asked before a login by another method removes the secret key saved for
     * the same account, which may be the only copy. False, or a failure,
     * gives up the login (`"cancelled"`) and keeps the key. Default: it is
     * removed without asking.
     */
    confirmKeyRemoval?: (pubkey: string) => boolean | Promise<boolean>;
}

/** The session state. Each change is a new snapshot, so a signer started for an old session sees the change. */
export interface LoginSessionState {
    readonly value: SessionAuthSnapshot;
    /** Calls the listener now and on every change; returns the unsubscribe. */
    subscribe(listener: (session: SessionAuthSnapshot) => void): () => void;
}

const SIGNED_OUT: SessionAuthSnapshot = { type: "none", isAuthenticated: false, pubkey: "" };

/** What a part threw, as a failure: the package's own errors have a code, and any other gets `fallback`. */
function failure(thrown: unknown, fallback: string): { error: string; cause: unknown } {
    const known = thrown instanceof NosskeyError || thrown instanceof Nip46Error;
    return { error: known ? thrown.code : fallback, cause: thrown };
}

/** The nsec's key bytes, or null for a malformed nsec or a bad checksum. */
function decodeNsec(nsec: string): Uint8Array | null {
    if (!isValidNsec(nsec)) return null;
    try {
        const decoded = decode(nsec);
        return decoded.type === "nsec" ? decoded.data : null;
    } catch {
        // isValidNsec checks the form only; nip19 also checks the bech32 checksum.
        return null;
    }
}

/**
 * The save of a NIP-46 login in progress. `before` is what was stored for the
 * account when it started: null for nothing, undefined when it could not be
 * read. `written` is what the save has put in its place, when that is known.
 */
type Nip46Save = { before: string | null | undefined; written?: string };

type PendingUnlock =
    | { pubkey: string; unlock: "password"; ncryptsec: string }
    | { pubkey: string; unlock: "passkey"; record: PasskeyUnlockRecord };

const CANCELLED: LoginFailure = { ok: false, error: "cancelled" };

export function createLoginSession(options: LoginSessionOptions) {
    const { storage, storageKeys, record, nip46, nosskey } = options;
    /** The record, when it keeps a list of accounts. */
    const accountRecord = "list" in record ? record : null;
    if (accountRecord && options.forgetPreviousAccount) {
        throw new TypeError("createLoginSession cannot forget the previous account with a record that keeps a list of accounts");
    }
    assertLoginStorageKeys(storageKeys, "createLoginSession");
    if (nip46) assertLoginStorageKeys(nip46.storageKeys, "createLoginSession's Nip46Service");
    if (nip46 && !isSameLoginStorageKeys(nip46.storageKeys, storageKeys)) {
        // One client's data would be split over two prefixes, and a cleanup
        // of one prefix would leave the NIP-46 session behind.
        throw new TypeError("createLoginSession and its Nip46Service need storageKeys with the same prefix");
    }
    const customKeyStorage = options.nsec?.keyStorage;
    if (customKeyStorage) {
        assertLoginStorageKeys(customKeyStorage.storageKeys, "createLoginSession's keyStorage");
        if (!isSameLoginStorageKeys(customKeyStorage.storageKeys, storageKeys)) {
            // Keys would go under one prefix and passkey records under another.
            throw new TypeError("createLoginSession and its keyStorage need storageKeys with the same prefix");
        }
    }
    const logger = options.logger ?? globalThis.console;
    const nsecOptions = options.nsec;
    const nip07 = options.nip07?.service;
    const nip07WaitMs = options.nip07?.waitMs ?? 3000;

    let memoryKey: string | null = null;
    const keyStorage: SecretKeyStoragePort | null = nsecOptions
        ? nsecOptions.keyStorage ?? new KeyStorage(storage, storageKeys, logger, {
            get value() { return memoryKey; },
            set: (value: string | null) => { memoryKey = value; },
        })
        : null;
    const passkeyUnlock = nsecOptions?.passkeyUnlock;

    let current: SessionAuthSnapshot = SIGNED_OUT;
    const listeners = new Set<(session: SessionAuthSnapshot) => void>();
    const state: LoginSessionState = {
        get value() { return current; },
        subscribe(listener) {
            listeners.add(listener);
            listener(current);
            return () => { listeners.delete(listener); };
        },
    };

    /** Whether the current account can come back after a reload; see `LoginAccount.kept`. */
    let currentKept = false;
    let pending: PendingUnlock | null = null;
    /**
     * The key of an account the user is switching to. Apart from `pending`:
     * it belongs to no session yet, so a logout never touches it.
     */
    let switchPending: PendingUnlock | null = null;
    /** The account a restore or switch in progress brings back. */
    let returning: { attemptId: number; account: SavedLoginSession } | null = null;
    /** Moves on with each login, restore, unlock and logout, so a late answer from an old attempt is dropped. */
    let attempt = 0;
    /** Aborted when a newer attempt starts. */
    let attemptEnd = new AbortController();
    /** The nostrconnect:// wait in progress; a newer attempt cancels it. */
    let waitingNostrConnect: { cancel: () => Promise<void> } | null = null;
    /** The attempt of the last `startNostrConnect`, so a cancel while it starts still counts. */
    let nostrConnectAttempt: number | null = null;
    /** The attempt whose Nosskey approval is open; a newer attempt closes it. */
    let nosskeyAttempt: number | null = null;
    /**
     * The NIP-46 login, restore or switch that has the service's connection
     * but is not the session yet, as while it waits for a question or its
     * save. The current session has the connection only while this is null.
     */
    let nip46Taken: { pubkey: string; save?: Nip46Save } | null = null;
    /**
     * Whether a login that was given up after it connected took the current
     * NIP-46 session's connection. The next signer request gets it back.
     */
    let nip46ConnectionLost = false;
    let nip46Returning: Promise<void> | null = null;
    /** Counts Nosskey sessions; see `SessionAuthSnapshot.nosskeySessionGeneration`. */
    let nosskeySessionGeneration = 0;

    function setState(next: SessionAuthSnapshot): void {
        current = next;
        nip46ConnectionLost = false;
        for (const listener of listeners) listener(current);
        notifyAccounts();
    }

    /** `kept` when the caller knows whether the key is saved: one that cannot be read counts otherwise. */
    function signIn(method: LoginSessionMethod, pubkey: string, kept = method !== "nsec" || hasSavedKey(pubkey)): void {
        currentKept = kept;
        try {
            if (accountRecord) accountRecord.write({ method, pubkey }, { listed: currentKept });
            else record.write({ method, pubkey });
        } catch (error) {
            // A full or blocked storage keeps the session for this page only.
            logger.error("session record write failed", error);
        }
        // A new Nosskey session gets its own generation, so a signature
        // waiting from an earlier session of the same account stops.
        setState(method === "nosskey"
            ? { type: method, isAuthenticated: true, pubkey, nosskeySessionGeneration: ++nosskeySessionGeneration }
            : { type: method, isAuthenticated: true, pubkey });
    }

    function signOut(thisTabOnly = false): void {
        try {
            if (thisTabOnly && accountRecord) accountRecord.clear({ thisTabOnly });
            else record.clear();
        } catch (error) {
            logger.error("session record removal failed", error);
        }
        setState(SIGNED_OUT);
    }

    function readRecord(): SavedLoginSession | null {
        try {
            return record.read();
        } catch {
            return null;
        }
    }

    /** Every account on record, whether or not it can come back. Null when the list cannot be read. */
    function readList(): SavedLoginSession[] | null {
        try {
            if (accountRecord) return accountRecord.list();
        } catch {
            return null;
        }
        const saved = readRecord();
        return saved ? [saved] : [];
    }

    /**
     * What another tab did to a login of this one that is in the list:
     * removed the account, or replaced the method. Null for neither, and
     * without a list that can be read.
     */
    function changeElsewhere({ method, pubkey }: SavedLoginSession): "removed" | "replaced" | null {
        const listed = accountRecord ? readList() : null;
        if (!listed) return null;
        const account = listed.find((login) => login.pubkey === pubkey);
        if (!account) return "removed";
        return account.method === method ? null : "replaced";
    }

    /** Whether this device keeps a secret key for the account. One that cannot be read counts. */
    function hasSavedKey(pubkey: string): boolean {
        return keyStorage !== null
            && readSavedSecretKey(storage, storageKeys, pubkey, keyStorage.readStoredKey(pubkey)).mode !== "none";
    }

    /** Whether the account can come back: its method is offered and what it needs is still saved. */
    function canReturn({ method, pubkey }: SavedLoginSession): boolean {
        switch (method) {
            case "nsec":
                return hasSavedKey(pubkey);
            case "nip46":
                try {
                    return !!nip46 && storage.getItem(nip46.storageKeys.nip46Session(pubkey)) !== null;
                } catch {
                    return false;
                }
            case "nip07":
                return !!nip07;
            case "nosskey":
                return !!nosskey;
        }
    }

    function readAccounts(): LoginAccount[] {
        const accounts = (readList() ?? []).filter(canReturn)
            .map(({ method, pubkey }): LoginAccount => ({ method, pubkey, kept: true }));
        if (!current.isAuthenticated || accounts.some(({ pubkey }) => pubkey === current.pubkey)) return accounts;
        return [...accounts, { method: current.type as LoginSessionMethod, pubkey: current.pubkey, kept: false }];
    }

    const accountListeners = new Map<(accounts: readonly LoginAccount[]) => void, string>();
    const accounts: LoginAccountsState = {
        get value() { return readAccounts(); },
        subscribe(listener) {
            const value = readAccounts();
            accountListeners.set(listener, JSON.stringify(value));
            listener(value);
            return () => { accountListeners.delete(listener); };
        },
    };

    /** Tells each listener whose last list differs from the accounts now. */
    function notifyAccounts(): void {
        if (accountListeners.size === 0) return;
        const value = readAccounts();
        const seen = JSON.stringify(value);
        for (const [listener, last] of [...accountListeners]) {
            if (last === seen || !accountListeners.has(listener)) continue;
            accountListeners.set(listener, seen);
            listener(value);
        }
    }

    /**
     * Gives the current NIP-46 session its connection back, from what is
     * saved for it, unless a newer attempt has taken the connection.
     */
    async function returnNip46Connection(pubkey: string): Promise<void> {
        const session = current;
        const isWanted = () => current === session && nip46Taken === null;
        if (!nip46 || session.type !== "nip46" || session.pubkey !== pubkey || !isWanted()) return;
        try {
            const saved = await nip46.loadSavedSession(storage, pubkey);
            if (!isWanted() || saved?.userPubkey !== pubkey) return;
            nip46ConnectionLost = false;
            await nip46.restoreSessionInBackground(saved, { storage, pubkeyHex: pubkey }, { claim: isWanted });
        } catch (error) {
            // Not a failure when a login took the connection meanwhile.
            if (isWanted()) logger.error("nip46 connection could not be brought back", error);
            if (current === session) nip46ConnectionLost = true;
        }
    }

    async function getNip46Signer(service: Nip46Port, pubkey: string) {
        if (nip46ConnectionLost) {
            nip46Returning ??= returnNip46Connection(pubkey).finally(() => { nip46Returning = null; });
        }
        await nip46Returning;
        return service.getSignerForSession(pubkey);
    }

    const signerProviders: SessionSignerProviders = {
        ...(nip07 ? { nip07: () => (nip07.isAvailable() ? nip07Signer(nip07) : null) } : {}),
        ...(nip46 ? { nip46: (pubkey: string) => getNip46Signer(nip46, pubkey) } : {}),
        ...(nosskey
            ? {
                nosskey: (auth: SessionAuthSnapshot, isActive: () => boolean) => {
                    if (auth.type !== "nosskey" || !auth.isAuthenticated) return null;
                    return nosskey.signer(auth.pubkey, () => isSameAuthSession(current, auth) && isActive());
                },
            }
            : {}),
        ...(keyStorage
            ? {
                getSecretKey: (pubkey: string) => readSessionSecretKey(keyStorage, pubkey),
                createSecretKeySigner: nsecOptions?.createSigner ?? createSecretKeySigner,
            }
            : {}),
    };
    const authContext: NostrAuthContext = { authState: state, signerProviders };

    // A remote signer that answers for another account ends that NIP-46
    // session, and only while it is still the current one.
    nip46?.setIdentityMismatchHandler((sessionPubkey) => {
        if (current.isAuthenticated && current.type === "nip46" && current.pubkey === sessionPubkey) logOut(false);
    });

    /**
     * Starts an attempt: older ones stop counting, a nostrconnect wait is
     * cancelled, a NIP-46 connection that is not the session's yet is taken
     * back and an open Nosskey approval is closed.
     */
    function beginAttempt(): number {
        attempt++;
        attemptEnd.abort();
        attemptEnd = new AbortController();
        takeBackNip46();
        const waiting = waitingNostrConnect;
        waitingNostrConnect = null;
        void waiting?.cancel();
        if (nosskeyAttempt !== null) {
            nosskeyAttempt = null;
            nosskey?.dismissApproval();
        }
        return attempt;
    }

    /**
     * Lets a NIP-46 login, restore or switch take the service's connection
     * only while it is the attempt in progress. It owns the connection from
     * that moment until it is the session, so a newer attempt takes it back
     * (`takeBackNip46`), whenever it starts.
     */
    function createNip46Claim(attemptId: number) {
        const taken = {
            done: false,
            claim(pubkey: string): boolean {
                if (attemptId !== attempt) return false;
                nip46Taken = { pubkey };
                taken.done = true;
                return true;
            },
        };
        return taken;
    }

    /**
     * For a service that does not ask the claim: a NIP-46 connection for
     * `pubkey` that finished after another attempt started. The service keeps
     * it, so it is closed unless it is the current session's own, or a newer
     * one has already taken its place. `before` is the session it started from.
     */
    function dropLateNip46Connection(pubkey: string, before: SessionAuthSnapshot): LoginFailure {
        if (nip46Taken) return CANCELLED;
        if (current.type !== "nip46" || (current.pubkey !== pubkey && current === before)) {
            void nip46?.disconnect();
            nip46ConnectionLost = current.type === "nip46";
        }
        return CANCELLED;
    }

    /**
     * Takes back a NIP-46 connection that is not the session's yet: closes it,
     * and cancels or removes the save of its login. It runs as the newer
     * attempt starts, so it never touches that attempt's connection or save.
     * What was saved for the account before is put back when its NIP-46
     * session is the one in use, on record or in the list, which needs it to
     * come back. What another tab saved or removed meanwhile stays that way.
     */
    function takeBackNip46(): void {
        if (!nip46 || !nip46Taken) return;
        const { pubkey, save } = nip46Taken;
        nip46Taken = null;
        const now = readSavedNip46(pubkey);
        const isOwnSave = save?.written !== undefined && now === save.written;
        const saved = isOwnSave ? save.before : now;
        // A session in use that could not come back from storage keeps this
        // connection, which is for the same account. One that had something
        // saved until another tab removed it does not.
        if (saved == null && !save?.before && current.type === "nip46" && current.pubkey === pubkey) return;
        void nip46.disconnect();
        nip46ConnectionLost = current.type === "nip46";
        // Nothing was replaced, and no write is on its way.
        if (!save) return;

        const isKept = (login: { method: SessionAuthSnapshot["type"]; pubkey: string } | null) =>
            login?.method === "nip46" && login.pubkey === pubkey;
        const inUse = current.isAuthenticated ? { method: current.type, pubkey: current.pubkey } : readRecord();
        // A list that cannot be read may hold the account.
        const listed = accountRecord ? readList() : [];
        const mustStay = isKept(inUse) || !listed || listed.some(isKept);
        // What cannot be read could not be put back.
        if (mustStay && saved === undefined) return;
        // Also cancels a write that still waits for its key to be sealed.
        forgetSaved("nip46", pubkey);
        if (!mustStay || !saved) return;
        try {
            storage.setItem(nip46.storageKeys.nip46Session(pubkey), saved);
        } catch (error) {
            logger.error("nip46 session could not be put back", error);
        }
    }

    /** The account's saved NIP-46 session as it is stored, null for none, or undefined when it cannot be read. */
    function readSavedNip46(pubkey: string): string | null | undefined {
        try {
            return nip46 ? storage.getItem(nip46.storageKeys.nip46Session(pubkey)) : null;
        } catch {
            return undefined;
        }
    }

    /** Removes the account's passkey record, and logs when it stays. */
    function forgetPasskeyRecord(pubkey: string): void {
        if (!removePasskeyUnlockRecord(storage, storageKeys, pubkey, passkeyUnlock)) {
            logger.error("passkey record removal failed");
        }
    }

    function forgetSavedKey(pubkey: string): void {
        keyStorage?.removeFromStorage(pubkey);
        forgetPasskeyRecord(pubkey);
    }

    /** Removes what this device keeps for the account's login by `method`. `byUser` when the user logs it out. */
    function forgetSaved(method: LoginSessionMethod, pubkey: string, byUser = false): void {
        try {
            if (method === "nsec") forgetSavedKey(pubkey);
            else if (method === "nip46" && byUser && nip46?.logoutSavedSession) nip46.logoutSavedSession(storage, pubkey);
            else if (method === "nip46") nip46?.clearSavedSession(storage, pubkey);
            // NIP-07 and Nosskey keep nothing here.
        } catch (error) {
            logger.error("saved credential removal failed", error);
        }
    }

    /** The other methods this account is on record with. A login by `next` replaces them. */
    function replacedMethods(next: LoginSessionMethod, pubkey: string): LoginSessionMethod[] {
        const known = [
            ...(current.isAuthenticated ? [{ method: current.type as LoginSessionMethod, pubkey: current.pubkey }] : []),
            ...(pending ? [{ method: "nsec" as const, pubkey: pending.pubkey }] : []),
            ...(readList() ?? []),
        ];
        const methods = known.filter((login) => login.pubkey === pubkey && login.method !== next).map(({ method }) => method);
        return [...new Set(methods)];
    }

    /** Asks before a login by `next` removes the account's saved secret key. False when the login must not go on. */
    async function mayReplaceKey(next: LoginSessionMethod, pubkey: string): Promise<boolean> {
        const { confirmKeyRemoval } = options;
        if (!confirmKeyRemoval || !hasSavedKey(pubkey) || !replacedMethods(next, pubkey).includes("nsec")) return true;
        try {
            return await confirmKeyRemoval(pubkey) === true;
        } catch (error) {
            logger.error("the removal of a saved key could not be confirmed", error);
            return false;
        }
    }

    /**
     * Ends what the last session left running before another one starts: the
     * NIP-46 connection, an approval Nosskey still shows, and an nsec in
     * memory. What is saved for it goes only when the same account changes
     * method, or when `forgetPreviousAccount` is set and the account changes.
     */
    function leavePreviousSession(next: LoginSessionMethod, pubkey: string): void {
        const saved = readRecord();
        const previous = current.isAuthenticated
            ? { method: current.type as LoginSessionMethod, pubkey: current.pubkey }
            : pending
                ? { method: "nsec" as const, pubkey: pending.pubkey }
                : saved;
        if (previous) {
            // A new NIP-46 login has already replaced the service's connection.
            if (previous.method === "nip46" && next !== "nip46") void nip46?.disconnect();
            if (previous.method === "nosskey") nosskey?.dismissApproval();
            if (previous.pubkey !== pubkey && options.forgetPreviousAccount) forgetSaved(previous.method, previous.pubkey);
        }
        for (const method of replacedMethods(next, pubkey)) forgetSaved(method, pubkey);
        keyStorage?.setCurrentSecretKey(null);
        pending = null;
        switchPending = null;
    }

    function finishLogin(method: LoginSessionMethod, pubkey: string): LoginResult {
        leavePreviousSession(method, pubkey);
        signIn(method, pubkey);
        return { ok: true, pubkey };
    }

    function finishNsecLogin(nsec: string, pubkey: string, kept?: boolean): LoginResult {
        leavePreviousSession("nsec", pubkey);
        keyStorage!.setCurrentSecretKey(nsec);
        signIn("nsec", pubkey, kept);
        return { ok: true, pubkey };
    }

    /**
     * Removes the passkey record after the key was saved another way. One that
     * stays would still open the account later, so the save is undone then.
     * An error code, or null when the record is gone.
     */
    function dropPasskeyRecord(pubkey: string, before: StoredSecretKeyReadResult, inMemory: string | null): string | null {
        if (removePasskeyUnlockRecord(storage, storageKeys, pubkey, passkeyUnlock)) return null;
        logger.error("passkey record removal failed");
        const store = keyStorage!;
        if (before.status === "found") store.saveToStorage(before.secretKey, pubkey);
        else if (before.status === "encrypted") store.saveEncryptedToStorage(before.ncryptsec, pubkey);
        else if (before.status === "missing") store.removeFromStorage(pubkey);
        store.setCurrentSecretKey(inMemory);
        return "storage";
    }

    /** Saves the key as `mode` says. An error code, or null when it is saved. */
    async function saveSecretKey(
        nsec: string,
        secretKey: Uint8Array,
        pubkey: string,
        mode: SecretKeyStorageMode,
        password: string,
        isCurrent: () => boolean,
    ): Promise<string | null> {
        const store = keyStorage!;
        if (mode === "encrypted") {
            if (!nsecOptions?.nip49Codec) return "nip49_unsupported";
            if (!isNip49PasswordLongEnough(password)) return "password_too_short";
            let ncryptsec: string;
            try {
                ncryptsec = await nsecOptions.nip49Codec.encrypt(secretKey, password, {
                    logN: NIP49_ENCRYPT_LOG_N,
                    keySecurityByte: NIP49_KEY_SECURITY_BYTE_INSECURE,
                });
            } catch (error) {
                return isCurrent() ? (error instanceof Nip49Error ? error.code : "codec-failed") : "cancelled";
            }
            if (!isCurrent()) return "cancelled";
            const before = store.readStoredKey(pubkey);
            // Replaces a saved nsec, so a failure keeps the old key.
            if (!store.saveEncryptedToStorage(ncryptsec, pubkey).success) return "storage";
            return dropPasskeyRecord(pubkey, before, store.getFromStore());
        }
        if (mode === "passkey") {
            if (!passkeyUnlock) return "passkey_unsupported";
            const npub = npubEncode(pubkey);
            const registered = await passkeyUnlock.register({
                pubkeyHex: pubkey,
                userName: npub,
                displayName: npub,
                secretKey,
            });
            if (!registered.ok) return isCurrent() ? registered.error : "cancelled";
            if (!isCurrent()) {
                passkeyUnlock.forget(registered.record);
                return "cancelled";
            }
            const previous = readPasskeyUnlockRecord(storage, storageKeys, pubkey);
            if (!writePasskeyUnlockRecord(storage, storageKeys, pubkey, registered.record)) {
                // The new passkey protects nothing, so the passkey manager may drop it.
                passkeyUnlock.forget(registered.record);
                return "storage";
            }
            store.removeFromStorage(pubkey);
            if (store.readStoredKey(pubkey).status !== "missing") {
                // A saved key read first on reload would bypass the passkey,
                // so the old state is put back and the new passkey let go.
                const isUndone = previous
                    ? writePasskeyUnlockRecord(storage, storageKeys, pubkey, previous)
                    : removePasskeyUnlockRecord(storage, storageKeys, pubkey);
                // A record that stays needs its passkey.
                if (isUndone) passkeyUnlock.forget(registered.record);
                else logger.error("passkey record could not be put back");
                return "storage";
            }
            if (previous && previous.credentialId !== registered.record.credentialId) passkeyUnlock.forget(previous);
            return null;
        }
        if (mode === "plain") {
            const before = store.readStoredKey(pubkey);
            const inMemory = store.getFromStore();
            if (!store.saveToStorage(nsec, pubkey).success) return "storage";
            return dropPasskeyRecord(pubkey, before, inMemory);
        }
        const readMode = () => readSavedSecretKey(storage, storageKeys, pubkey, store.readStoredKey(pubkey)).mode;
        const before = readMode();
        forgetSavedKey(pubkey);
        const left = readMode();
        // A storage that cannot be read at all keeps nobody from signing in without it.
        return left === "none" || (left === "unavailable" && before === "unavailable") ? null : "storage";
    }

    /**
     * Signs in with an nsec and keeps it as `mode` says: plain, encrypted
     * with `password` (NIP-49), wrapped by a passkey, or in memory only. A
     * failed save keeps what was saved before. So does a key that should be in
     * memory only while the saved one cannot be removed: both fail.
     */
    async function loginWithNsec(input: string, mode: SecretKeyStorageMode, password = ""): Promise<LoginResult> {
        if (!keyStorage) return { ok: false, error: "nsec_unsupported" };
        const attemptId = beginAttempt();
        const isCurrent = () => attemptId === attempt;
        const nsec = input.trim();
        const secretKey = decodeNsec(nsec);
        if (!secretKey) return { ok: false, error: "invalid_nsec" };
        const pubkey = derivePublicKeyHex(secretKey);
        try {
            const error = await saveSecretKey(nsec, secretKey, pubkey, mode, password, isCurrent);
            if (error) return { ok: false, error };
        } finally {
            secretKey.fill(0);
        }
        if (!isCurrent()) return CANCELLED;
        return finishNsecLogin(nsec, pubkey, mode === "none" ? false : undefined);
    }

    async function loginWithNip07(): Promise<LoginResult> {
        if (!nip07) return { ok: false, error: "nip07_unsupported" };
        const attemptId = beginAttempt();
        if (!nip07.isAvailable() && !(await nip07.waitForExtension(nip07WaitMs))) {
            return attemptId === attempt ? { ok: false, error: "nip07_not_available" } : CANCELLED;
        }
        // Another attempt started while the extension was awaited: do not open its prompt.
        if (attemptId !== attempt) return CANCELLED;
        const result = await nip07.authenticate();
        if (attemptId !== attempt) return CANCELLED;
        if (!result.success) return { ok: false, error: result.error ?? "nip07_auth_error" };
        // The port may be the client's own: check the key it calls a success.
        const key = nip07Key(result.pubkeyHex);
        if (!key) return { ok: false, error: "nip07_invalid_pubkey" };
        if (!(await mayReplaceKey("nip07", key)) || attemptId !== attempt) return CANCELLED;
        return finishLogin("nip07", key);
    }

    /**
     * Saves the NIP-46 session for the next reload, then signs in, so the
     * session is on record first. The previous session is left alone until
     * then, for a login that is cancelled or overtaken while it is saved.
     */
    async function finishNip46Login(pubkey: string, attemptId: number): Promise<LoginResult> {
        const taken: NonNullable<typeof nip46Taken> = { pubkey };
        nip46Taken = taken;
        const mayReplace = await mayReplaceKey("nip46", pubkey);
        // The newer attempt has already taken this login back.
        if (attemptId !== attempt) return CANCELLED;
        if (!mayReplace) {
            takeBackNip46();
            return CANCELLED;
        }
        const save: Nip46Save = { before: readSavedNip46(pubkey) };
        taken.save = save;
        try {
            const saving = nip46!.saveSession(storage, pubkey);
            // Without a key to seal, it is already written.
            const now = readSavedNip46(pubkey);
            if (now && save.before !== undefined && now !== save.before) save.written = now;
            await saving;
        } catch (error) {
            // A full or blocked storage keeps the session for this page only.
            logger.error("nip46 session save failed", error);
        }
        // The newer attempt has already taken this login back.
        if (attemptId !== attempt) return CANCELLED;
        nip46Taken = null;
        leavePreviousSession("nip46", pubkey);
        signIn("nip46", pubkey);
        return { ok: true, pubkey };
    }

    async function loginWithBunker(input: string): Promise<LoginResult> {
        if (!nip46) return { ok: false, error: "nip46_unsupported" };
        const attemptId = beginAttempt();
        const before = current;
        const taken = createNip46Claim(attemptId);
        let pubkey: string;
        try {
            pubkey = await nip46.connect(input.trim(), undefined, { claim: taken.claim, signal: attemptEnd.signal });
        } catch (error) {
            return attemptId === attempt ? { ok: false, ...failure(error, "nip46_connection_failed") } : CANCELLED;
        }
        // The newer attempt has already taken back what this login had claimed.
        if (attemptId !== attempt) return taken.done ? CANCELLED : dropLateNip46Connection(pubkey, before);
        return finishNip46Login(pubkey, attemptId);
    }

    /**
     * Prepares a nostrconnect:// URI for a remote signer to answer. It returns
     * once the service listens on the relays that answered, with the URI
     * narrowed to them, so the signer is not shown relays that are down.
     */
    async function startNostrConnect(relays: string[]): Promise<PendingNostrConnect | LoginFailure> {
        if (!nip46) return { ok: false, error: "nip46_unsupported" };
        const attemptId = beginAttempt();
        nostrConnectAttempt = attemptId;
        const before = current;
        const taken = createNip46Claim(attemptId);
        let started;
        try {
            started = await nip46.startNostrConnect(relays, undefined, { claim: taken.claim });
        } catch (error) {
            return attemptId === attempt ? { ok: false, ...failure(error, "nip46_connection_failed") } : CANCELLED;
        }
        if (attemptId !== attempt) {
            await started.cancel();
            return CANCELLED;
        }
        const waiting = started;
        waitingNostrConnect = waiting;
        const stopWaiting = () => {
            if (waitingNostrConnect === waiting) waitingNostrConnect = null;
        };
        const completion = waiting.completion.then(
            (pubkey): LoginResult | Promise<LoginResult> => {
                stopWaiting();
                if (attemptId === attempt) return finishNip46Login(pubkey, attemptId);
                return taken.done ? CANCELLED : dropLateNip46Connection(pubkey, before);
            },
            (error: unknown): LoginResult => {
                stopWaiting();
                return attemptId === attempt ? { ok: false, ...failure(error, "nip46_connection_failed") } : CANCELLED;
            },
        );
        try {
            await waiting.ready;
        } catch (error) {
            stopWaiting();
            if (attemptId !== attempt) return CANCELLED;
            await waiting.cancel();
            return { ok: false, ...failure(error, "nip46_connection_failed") };
        }
        if (attemptId !== attempt) return CANCELLED;
        // A handle from a wait that another attempt already replaced cancels nothing.
        const cancel = async () => {
            const saving = attemptId === attempt && nip46Taken !== null;
            if (waitingNostrConnect === waiting || saving) await cancelNostrConnect();
        };
        return { uri: waiting.connectionUri, completion, cancel };
    }

    /**
     * Stops the nostrconnect:// wait, or its start; its completion then
     * reports "cancelled". Any other attempt is left alone.
     */
    async function cancelNostrConnect(): Promise<void> {
        const waiting = waitingNostrConnect;
        if (!waiting && nostrConnectAttempt !== attempt) return;
        waitingNostrConnect = null;
        nostrConnectAttempt = null;
        attempt++;
        takeBackNip46();
        await waiting?.cancel();
    }

    async function loginWithNosskey(): Promise<LoginResult> {
        if (!nosskey) return { ok: false, error: "nosskey_unsupported" };
        const attemptId = beginAttempt();
        nosskeyAttempt = attemptId;
        let pubkey: string;
        try {
            // Opens the Nosskey approval in the iframe the page attached.
            pubkey = await nosskey.readPublicKey(() => attemptId === attempt);
        } catch (error) {
            return attemptId === attempt ? { ok: false, ...failure(error, "nosskey_failed") } : CANCELLED;
        } finally {
            if (nosskeyAttempt === attemptId) nosskeyAttempt = null;
        }
        if (attemptId !== attempt) return CANCELLED;
        if (!(await mayReplaceKey("nosskey", pubkey)) || attemptId !== attempt) return CANCELLED;
        return finishLogin("nosskey", pubkey);
    }

    /*
     * Each of these brings a saved account back: after a reload, or when the
     * user switches to it (`switching`). A switch that fails changes nothing,
     * while a reload that finds the account unusable leaves no account in use.
     */

    async function restoreNip07(pubkey: string, isCurrent: () => boolean, switching: boolean): Promise<RestoreResult> {
        if (!nip07) return { status: "failed", error: "nip07_unsupported" };
        // The extension may be injected after the page starts.
        if (!nip07.isAvailable() && !(await nip07.waitForExtension(nip07WaitMs))) {
            return isCurrent() ? { status: "failed", error: "nip07_not_available" } : { status: "cancelled" };
        }
        if (!isCurrent()) return { status: "cancelled" };
        const result = await nip07.authenticate({ timeoutMs: options.nip07?.restoreTimeoutMs ?? 3000 });
        if (!isCurrent()) return { status: "cancelled" };
        if (!result.success) return { status: "failed", error: result.error ?? "nip07_auth_error" };
        // A malformed key is a broken answer, not another account: keep the record.
        const key = nip07Key(result.pubkeyHex);
        if (!key) return { status: "failed", error: "nip07_invalid_pubkey" };
        if (key !== pubkey) {
            if (!switching) signOut();
            return { status: "failed", error: "identity_mismatch" };
        }
        finishLogin("nip07", pubkey);
        return { status: "restored", pubkey };
    }

    async function restoreNip46(
        pubkey: string,
        attemptId: number,
        isCurrent: () => boolean,
        switching: boolean,
    ): Promise<RestoreResult> {
        if (!nip46) return { status: "failed", error: "nip46_unsupported" };
        const before = current;
        const taken = createNip46Claim(attemptId);
        let saved;
        try {
            // A sealed client key opens only with the browser key it was sealed with.
            saved = await nip46.loadSavedSession(storage, pubkey);
        } catch (error) {
            // A blocked storage keeps the record, so a later reload can try again.
            return isCurrent() ? { status: "failed", ...failure(error, "storage") } : { status: "cancelled" };
        }
        if (!isCurrent()) return { status: "cancelled" };
        if (!saved || saved.userPubkey !== pubkey) {
            if (!switching) signOut();
            return { status: "failed", error: "nip46_session_missing" };
        }
        try {
            // Adopts the session now; the service checks the signer's
            // identity in the background and withholds the signer until then.
            await nip46.restoreSessionInBackground(saved, { storage, pubkeyHex: pubkey }, { claim: taken.claim });
        } catch (error) {
            if (!isCurrent()) return { status: "cancelled" };
            takeBackNip46();
            return { status: "failed", ...failure(error, "nip46_restore_failed") };
        }
        // The newer attempt has already taken back what this one had claimed.
        if (!isCurrent()) {
            if (!taken.done) dropLateNip46Connection(pubkey, before);
            return { status: "cancelled" };
        }
        nip46Taken = null;
        // The restored connection is kept: the next method is NIP-46 too.
        leavePreviousSession("nip46", pubkey);
        nip46.bindSessionPersistence(storage, pubkey);
        signIn("nip46", pubkey);
        return { status: "restored", pubkey };
    }

    async function restoreNosskey(
        pubkey: string,
        attemptId: number,
        isCurrent: () => boolean,
        switching: boolean,
    ): Promise<RestoreResult> {
        if (!nosskey) return { status: "failed", error: "nosskey_unsupported" };
        // Nothing is kept here: Nosskey checks the account when it signs. The
        // user who switches learns now whether another one is chosen there.
        if (switching) {
            nosskeyAttempt = attemptId;
            try {
                const key = await nosskey.readPublicKey(isCurrent, pubkey);
                if (isCurrent() && key !== pubkey) return { status: "failed", error: "identity_mismatch" };
            } catch (error) {
                return isCurrent() ? { status: "failed", ...failure(error, "nosskey_failed") } : { status: "cancelled" };
            } finally {
                if (nosskeyAttempt === attemptId) nosskeyAttempt = null;
            }
            if (!isCurrent()) return { status: "cancelled" };
        }
        finishLogin("nosskey", pubkey);
        return { status: "restored", pubkey };
    }

    function restoreNsec(pubkey: string, switching: boolean): RestoreResult {
        if (!keyStorage) return { status: "failed", error: "nsec_unsupported" };
        const saved = readSavedSecretKey(storage, storageKeys, pubkey, keyStorage.readStoredKey(pubkey));
        switch (saved.mode) {
            case "unavailable":
                return { status: "failed", error: "storage" };
            case "plain":
                if (!isValidNsec(saved.secretKey) || derivePublicKeyFromNsec(saved.secretKey).hex !== pubkey) {
                    if (!switching) signOut();
                    return { status: "failed", error: "identity_mismatch" };
                }
                finishNsecLogin(saved.secretKey, pubkey);
                return { status: "restored", pubkey };
            case "encrypted":
                return waitForUnlock({ pubkey, unlock: "password", ncryptsec: saved.ncryptsec }, switching);
            case "passkey":
                return waitForUnlock({ pubkey, unlock: "passkey", record: saved.record }, switching);
            case "none":
                if (switching) return { status: "failed", error: "account_not_found" };
                // The key was kept in memory only, so the session ended with the page.
                signOut();
                return { status: "signed-out" };
        }
    }

    function waitForUnlock(locked: PendingUnlock, switching: boolean): RestoreResult {
        if (switching) switchPending = locked;
        else pending = locked;
        return { status: "locked", pubkey: locked.pubkey, unlock: locked.unlock };
    }

    /** `restore` or `switchAccount` for the account, as `switching` says. */
    function startReturn(
        { method, pubkey }: SavedLoginSession,
        attemptId: number,
        switching: boolean,
    ): RestoreResult | Promise<RestoreResult> {
        const isCurrent = () => attemptId === attempt;
        switch (method) {
            case "nip07":
                return restoreNip07(pubkey, isCurrent, switching);
            case "nip46":
                return restoreNip46(pubkey, attemptId, isCurrent, switching);
            case "nosskey":
                return restoreNosskey(pubkey, attemptId, isCurrent, switching);
            case "nsec":
                return restoreNsec(pubkey, switching);
        }
    }

    async function bringBack(account: SavedLoginSession, attemptId: number, switching: boolean): Promise<RestoreResult> {
        const target = { attemptId, account };
        returning = target;
        try {
            return await startReturn(account, attemptId, switching);
        } finally {
            if (returning === target) returning = null;
        }
    }

    /** Brings back the session saved before the last reload. A locked key waits for an unlock. */
    async function restore(): Promise<RestoreResult> {
        const attemptId = beginAttempt();
        // A lock from an earlier restore does not carry over.
        pending = null;
        switchPending = null;
        const saved = readRecord();
        return saved ? bringBack(saved, attemptId, false) : { status: "signed-out" };
    }

    /**
     * Switches to an account of `accounts`. Until it succeeds, the current
     * session stays as it is. A locked key waits for `unlockWithPassword` or
     * `unlockWithPasskey`; `cancelLogin` gives the switch up. With an
     * extension or Nosskey, the account chosen there decides: another one
     * fails with `identity_mismatch`. An account that is not `kept` is gone
     * once the user has left it.
     */
    async function switchAccount(pubkey: string): Promise<RestoreResult> {
        const account = readAccounts().find((known) => known.pubkey === pubkey);
        if (!account) return { status: "failed", error: "account_not_found" };
        const attemptId = beginAttempt();
        switchPending = null;
        if (current.isAuthenticated && current.pubkey === pubkey) return { status: "restored", pubkey };
        // The key left locked by the reload: the same lock, so that a logout still ends it.
        if (pending?.pubkey === pubkey) return { status: "locked", pubkey, unlock: pending.unlock };
        return bringBack(account, attemptId, true);
    }

    /** The key an unlock is for: the account being switched to, or else the one the reload left locked. */
    function lockedKey(): PendingUnlock | null {
        return switchPending ?? pending;
    }

    /** Signs in with an unlocked key, unless a newer attempt started meanwhile. */
    function finishUnlock(secretKey: Uint8Array, pubkey: string, isCurrent: () => boolean): LoginResult {
        if (!isCurrent()) {
            secretKey.fill(0);
            return CANCELLED;
        }
        const nsec = nsecEncode(secretKey);
        secretKey.fill(0);
        if (derivePublicKeyFromNsec(nsec).hex !== pubkey) return { ok: false, error: "identity_mismatch" };
        // Another tab replaced or removed the key, and this one has not heard of it yet.
        if (changeElsewhere({ method: "nsec", pubkey })) {
            followOtherTab();
            return { ok: false, error: "nothing_to_unlock" };
        }
        return finishNsecLogin(nsec, pubkey);
    }

    /**
     * Unlocks the restored ncryptsec. It starts an attempt, so a login still
     * running cannot replace the unlocked session. A wrong password keeps the
     * key locked for another try.
     */
    async function unlockWithPassword(password: string): Promise<LoginResult> {
        const locked = lockedKey();
        if (locked?.unlock !== "password") return { ok: false, error: "nothing_to_unlock" };
        const codec = nsecOptions?.nip49Codec;
        if (!codec) return { ok: false, error: "nip49_unsupported" };
        const attemptId = beginAttempt();
        const isCurrent = () => attemptId === attempt && lockedKey() === locked;
        let secretKey: Uint8Array;
        try {
            // Checks the format and refuses a scrypt cost too high to run here.
            secretKey = await decryptNcryptsec(codec, locked.ncryptsec, password);
        } catch (error) {
            if (!isCurrent()) return CANCELLED;
            return { ok: false, error: error instanceof Nip49Error ? error.code : "codec-failed" };
        }
        return finishUnlock(secretKey, locked.pubkey, isCurrent);
    }

    /** Unlocks the restored passkey-wrapped key. */
    async function unlockWithPasskey(): Promise<LoginResult> {
        const locked = lockedKey();
        if (locked?.unlock !== "passkey") return { ok: false, error: "nothing_to_unlock" };
        if (!passkeyUnlock) return { ok: false, error: "passkey_unsupported" };
        const attemptId = beginAttempt();
        const isCurrent = () => attemptId === attempt && lockedKey() === locked;
        const unlocked = await passkeyUnlock.unlock(locked.record, locked.pubkey);
        if (!unlocked.ok) return isCurrent() ? { ok: false, error: unlocked.error } : CANCELLED;
        return finishUnlock(unlocked.secretKey, locked.pubkey, isCurrent);
    }

    /**
     * Stops what the current session runs and signs out. Nothing saved is
     * removed. With `thisTabOnly`, other tabs keep the account in use.
     */
    function endSession(method: LoginSessionMethod | undefined, thisTabOnly = false): void {
        // A login of another account that is not done yet owns them now.
        if (method === "nip46" && nip46Taken === null) void nip46?.disconnect();
        if (method === "nosskey" && nosskeyAttempt === null) nosskey?.dismissApproval();
        keyStorage?.setCurrentSecretKey(null);
        pending = null;
        signOut(thisTabOnly);
    }

    /** Takes the account off the list, when there is one. */
    function takeOffList(pubkey: string): void {
        try {
            accountRecord?.remove(pubkey);
        } catch (error) {
            logger.error("account removal failed", error);
        }
    }

    /**
     * Signs out and removes what this device keeps for the account. Other
     * accounts of the list stay, and none of them takes its place. What
     * another tab saved for the account by a login of its own stays too, as
     * when the key here is in memory only: then only this tab signs out.
     * A remote signer is told that its session is over.
     */
    function logout(): void {
        logOut(true);
    }

    function logOut(byUser: boolean): void {
        beginAttempt();
        switchPending = null;
        const saved = readRecord();
        const pubkey = current.pubkey || pending?.pubkey || saved?.pubkey;
        const method: LoginSessionMethod | undefined = current.isAuthenticated
            ? (current.type as LoginSessionMethod)
            : pending ? "nsec" : saved?.method;
        const isOthers = accountRecord !== null
            && ((current.isAuthenticated && !currentKept)
                || (!!pubkey && !!method && changeElsewhere({ method, pubkey }) === "replaced"));
        if (pubkey && method && !isOthers) {
            forgetSaved(method, pubkey, byUser);
            takeOffList(pubkey);
        }
        endSession(method, isOthers);
    }

    /**
     * Logs one account out: removes what this device keeps for it and takes
     * it off the list. For the current one it is `logout`; for another one
     * the current session stays, and a login in progress is given up. An
     * account that is not in `accounts` is left alone.
     */
    function removeAccount(pubkey: string): void {
        const inUse = current.isAuthenticated ? current.pubkey : pending?.pubkey ?? readRecord()?.pubkey;
        if (inUse === pubkey) {
            logout();
            return;
        }
        const account = readAccounts().find((known) => known.pubkey === pubkey);
        if (!account) return;
        // A switch to it must not bring it back.
        beginAttempt();
        switchPending = null;
        forgetSaved(account.method, pubkey, true);
        takeOffList(pubkey);
        notifyAccounts();
    }

    /**
     * Another tab changed the accounts: one that it removed, or that signs in
     * by another method now, is not used here any more. A key in memory only
     * is this tab's own, and stays.
     */
    function followOtherTab(): void {
        if (switchPending && changeElsewhere({ method: "nsec", pubkey: switchPending.pubkey })) switchPending = null;
        if (returning?.attemptId === attempt && changeElsewhere(returning.account)) beginAttempt();
        const own = current.isAuthenticated
            ? currentKept ? { method: current.type as LoginSessionMethod, pubkey: current.pubkey } : null
            : pending && { method: "nsec" as const, pubkey: pending.pubkey };
        if (own && changeElsewhere(own)) {
            // A switch that waited for an unlock was made from here.
            switchPending = null;
            endSession(own.method, true);
        }
        notifyAccounts();
    }
    const stopWatching = accountRecord?.watch?.(followOtherTab);

    /**
     * Gives up a login, restore, switch or unlock still running, as when the
     * user closes the login screen: its result becomes `"cancelled"`. The
     * current session, what is saved and a key the reload left locked stay as
     * they are.
     */
    function cancelLogin(): void {
        beginAttempt();
        switchPending = null;
    }

    /**
     * Call it when the page comes back from the background (`visibilitychange`
     * to visible). A phone cuts the page's connections there, as when the user
     * approves in a signer app on the same device; this connects to the relays
     * again and picks up an answer that came meanwhile, if a relay kept it.
     * Only NIP-46 has connections; for any other login it does nothing.
     */
    function renewConnection(): void {
        nip46?.renewConnection();
    }

    /** A signer bound to the session's account; it refuses once the session changes. */
    function createAuthService(signal?: AbortSignal): NostrAuthService {
        return new NostrAuthService(authContext, { signal, expectedPubkey: current.pubkey });
    }

    return {
        /** The current session. */
        session: state,
        /** The accounts the user can come back to, and the current one. */
        accounts,
        /** For `NostrAuthService`, `createNip42Authenticator` and `resolveSessionSigner`. */
        authContext,
        loginWithNsec,
        loginWithNip07,
        loginWithBunker,
        startNostrConnect,
        cancelNostrConnect,
        loginWithNosskey,
        restore,
        switchAccount,
        removeAccount,
        unlockWithPassword,
        unlockWithPasskey,
        cancelLogin,
        logout,
        renewConnection,
        createAuthService,
        /** The session record as last saved, without changing anything. */
        readSaved: readRecord,
        /** Stops following other tabs, for a client that goes away before the page. The session stays. */
        stopWatching: () => { stopWatching?.(); },
    };
}

export type LoginSession = ReturnType<typeof createLoginSession>;
