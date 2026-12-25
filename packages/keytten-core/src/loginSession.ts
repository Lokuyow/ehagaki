import type { Event, EventTemplate } from "nostr-tools";
import { decode, npubEncode, nsecEncode } from "nostr-tools/nip19";
import { isHex64, isLowerHex64 } from "./hex";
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
import { createSecretKeySigner } from "./secretKeySigner";
import type { SessionAuthSnapshot } from "./session";
import { AuthenticationRequiredError, isSameAuthSession } from "./sessionLiveness";
import { readSessionSecretKey } from "./sessionSecretKey";
import type { SessionSignerCandidate, SessionSignerProviders } from "./sessionSigner";
import type { SecretKeyStorageMode } from "./storedSecretKey";
import { assertLoginStorageKeys, isSameLoginStorageKeys, type LoginStorageKeys } from "./storageKeys";

/**
 * The session layer every client ends up writing: login per method, the
 * record of the session across reloads, restoring it (with locked keys
 * waiting for their password or passkey), cleaning up when the method or the
 * account changes, logging out, and the signer lookups for
 * `resolveSessionSigner`.
 *
 * Every part is passed in and may be left out; only the methods whose parts
 * are given can be used. It does not keep a list of accounts, delete an
 * account's other data, migrate old formats or draw anything.
 *
 * Each login, restore, unlock and logout starts a new attempt. A result that
 * arrives after a newer attempt started is dropped and reported as
 * `"cancelled"`, so a slow answer never replaces a newer session.
 */

/** The login methods this layer handles. */
export type LoginSessionMethod = "nsec" | "nip07" | "nip46" | "nosskey";

const METHODS: readonly string[] = ["nsec", "nip07", "nip46", "nosskey"] satisfies LoginSessionMethod[];

/** The session kept across reloads. It holds no key. */
export interface SavedLoginSession {
    method: LoginSessionMethod;
    pubkey: string;
}

/** Where the session is kept across reloads. `write` and `clear` may throw; the layer logs it. */
export interface LoginSessionRecord {
    read(): SavedLoginSession | null;
    write(saved: SavedLoginSession): void;
    clear(): void;
}

/** A record kept as `{ version: 1, method, pubkey }` under one storage key. */
export function createStorageLoginSessionRecord(storage: Storage, key: string): LoginSessionRecord {
    return {
        read() {
            try {
                const parsed: unknown = JSON.parse(storage.getItem(key) ?? "null");
                if (typeof parsed !== "object" || parsed === null) return null;
                const { version, method, pubkey } = parsed as { version?: unknown; method?: unknown; pubkey?: unknown };
                if (version !== 1 || typeof method !== "string" || !METHODS.includes(method) || !isLowerHex64(pubkey)) {
                    return null;
                }
                return { method: method as LoginSessionMethod, pubkey };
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
    /** Where the session is kept across reloads (`createStorageLoginSessionRecord`). */
    record: LoginSessionRecord;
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
     */
    forgetPreviousAccount?: boolean;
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

type PendingUnlock =
    | { pubkey: string; unlock: "password"; ncryptsec: string }
    | { pubkey: string; unlock: "passkey"; record: PasskeyUnlockRecord };

const CANCELLED: LoginFailure = { ok: false, error: "cancelled" };

export function createLoginSession(options: LoginSessionOptions) {
    const { storage, storageKeys, record, nip46, nosskey } = options;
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

    let pending: PendingUnlock | null = null;
    /** Moves on with each login, restore, unlock and logout, so a late answer from an old attempt is dropped. */
    let attempt = 0;
    /** The nostrconnect:// wait in progress; a newer attempt cancels it. */
    let waitingNostrConnect: { cancel: () => Promise<void> } | null = null;
    /** The attempt of the last `startNostrConnect`, so a cancel while it starts still counts. */
    let nostrConnectAttempt: number | null = null;
    /** The attempt whose Nosskey approval is open; a newer attempt closes it. */
    let nosskeyAttempt: number | null = null;
    /** The account whose connected NIP-46 session is being saved, before its login is done. */
    let savingNip46Pubkey: string | null = null;
    /** Counts Nosskey sessions; see `SessionAuthSnapshot.nosskeySessionGeneration`. */
    let nosskeySessionGeneration = 0;

    function setState(next: SessionAuthSnapshot): void {
        current = next;
        for (const listener of listeners) listener(current);
    }

    function signIn(method: LoginSessionMethod, pubkey: string): void {
        try {
            record.write({ method, pubkey });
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

    function signOut(): void {
        try {
            record.clear();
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

    const signerProviders: SessionSignerProviders = {
        ...(nip07 ? { nip07: () => (nip07.isAvailable() ? nip07Signer(nip07) : null) } : {}),
        ...(nip46 ? { nip46: (pubkey: string) => nip46.getSignerForSession(pubkey) } : {}),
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
        if (current.isAuthenticated && current.type === "nip46" && current.pubkey === sessionPubkey) logout();
    });

    /**
     * Starts an attempt: older ones stop counting, a nostrconnect wait is
     * cancelled, a NIP-46 login still being saved is taken back and an open
     * Nosskey approval is closed.
     */
    function beginAttempt(): number {
        attempt++;
        abandonNip46Save();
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
     * A NIP-46 connection for `pubkey` that finished after another attempt
     * started. The service keeps it, so it is closed unless it is the current
     * session's own.
     */
    function dropLateNip46Connection(pubkey: string): LoginFailure {
        if (current.type !== "nip46" || current.pubkey !== pubkey) void nip46?.disconnect();
        return CANCELLED;
    }

    /**
     * Takes back a NIP-46 login whose session is still being saved: closes
     * its connection and cancels or removes the save. It runs as the newer
     * attempt starts, so it never touches that attempt's connection or save.
     * The saved session stays when the account's NIP-46 session is the one in
     * use or on record, which needs it to come back after a reload.
     */
    function abandonNip46Save(): void {
        const pubkey = savingNip46Pubkey;
        if (pubkey === null) return;
        savingNip46Pubkey = null;
        dropLateNip46Connection(pubkey);
        const kept = current.isAuthenticated ? { method: current.type, pubkey: current.pubkey } : readRecord();
        if (kept?.method !== "nip46" || kept.pubkey !== pubkey) forgetSaved("nip46", pubkey);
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

    /** Removes what this device keeps for the account's login by `method`. */
    function forgetSaved(method: LoginSessionMethod, pubkey: string): void {
        try {
            if (method === "nsec") forgetSavedKey(pubkey);
            else if (method === "nip46") nip46?.clearSavedSession(storage, pubkey);
            // NIP-07 and Nosskey keep nothing here.
        } catch (error) {
            logger.error("saved credential removal failed", error);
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
            const sameAccount = previous.pubkey === pubkey;
            // A new NIP-46 login has already replaced the service's connection.
            if (previous.method === "nip46" && next !== "nip46") void nip46?.disconnect();
            if (previous.method === "nosskey") nosskey?.dismissApproval();
            if (sameAccount ? previous.method !== next : options.forgetPreviousAccount) {
                forgetSaved(previous.method, previous.pubkey);
            }
        }
        keyStorage?.setCurrentSecretKey(null);
        pending = null;
    }

    function finishLogin(method: LoginSessionMethod, pubkey: string): LoginResult {
        leavePreviousSession(method, pubkey);
        signIn(method, pubkey);
        return { ok: true, pubkey };
    }

    function finishNsecLogin(nsec: string, pubkey: string): LoginResult {
        leavePreviousSession("nsec", pubkey);
        keyStorage!.setCurrentSecretKey(nsec);
        signIn("nsec", pubkey);
        return { ok: true, pubkey };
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
            // Replaces a saved nsec, so a failure keeps the old key.
            if (!store.saveEncryptedToStorage(ncryptsec, pubkey).success) return "storage";
            forgetPasskeyRecord(pubkey);
            return null;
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
                if (previous) writePasskeyUnlockRecord(storage, storageKeys, pubkey, previous);
                else removePasskeyUnlockRecord(storage, storageKeys, pubkey);
                passkeyUnlock.forget(registered.record);
                return "storage";
            }
            if (previous && previous.credentialId !== registered.record.credentialId) passkeyUnlock.forget(previous);
            return null;
        }
        if (mode === "plain") {
            if (!store.saveToStorage(nsec, pubkey).success) return "storage";
            forgetPasskeyRecord(pubkey);
            return null;
        }
        forgetSavedKey(pubkey);
        return null;
    }

    /**
     * Signs in with an nsec and keeps it as `mode` says: plain, encrypted
     * with `password` (NIP-49), wrapped by a passkey, or in memory only. A
     * failed save keeps what was saved before.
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
        return finishNsecLogin(nsec, pubkey);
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
        return finishLogin("nip07", key);
    }

    /**
     * Saves the NIP-46 session for the next reload, then signs in, so the
     * session is on record first. The previous session is left alone until
     * then, for a login that is cancelled or overtaken while it is saved.
     */
    async function finishNip46Login(pubkey: string, attemptId: number): Promise<LoginResult> {
        savingNip46Pubkey = pubkey;
        try {
            await nip46!.saveSession(storage, pubkey);
        } catch (error) {
            // A full or blocked storage keeps the session for this page only.
            logger.error("nip46 session save failed", error);
        }
        // The newer attempt has already taken this login back.
        if (attemptId !== attempt) return CANCELLED;
        savingNip46Pubkey = null;
        leavePreviousSession("nip46", pubkey);
        signIn("nip46", pubkey);
        return { ok: true, pubkey };
    }

    async function loginWithBunker(input: string): Promise<LoginResult> {
        if (!nip46) return { ok: false, error: "nip46_unsupported" };
        const attemptId = beginAttempt();
        let pubkey: string;
        try {
            pubkey = await nip46.connect(input.trim());
        } catch (error) {
            return attemptId === attempt ? { ok: false, ...failure(error, "nip46_connection_failed") } : CANCELLED;
        }
        if (attemptId !== attempt) return dropLateNip46Connection(pubkey);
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
        let started;
        try {
            started = await nip46.startNostrConnect(relays);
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
                return attemptId === attempt ? finishNip46Login(pubkey, attemptId) : dropLateNip46Connection(pubkey);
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
            const saving = attemptId === attempt && savingNip46Pubkey !== null;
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
        abandonNip46Save();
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
        return finishLogin("nosskey", pubkey);
    }

    async function restoreNip07(pubkey: string, isCurrent: () => boolean): Promise<RestoreResult> {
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
            signOut();
            return { status: "failed", error: "identity_mismatch" };
        }
        finishLogin("nip07", pubkey);
        return { status: "restored", pubkey };
    }

    async function restoreNip46(pubkey: string, isCurrent: () => boolean): Promise<RestoreResult> {
        if (!nip46) return { status: "failed", error: "nip46_unsupported" };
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
            signOut();
            return { status: "failed", error: "nip46_session_missing" };
        }
        try {
            // Adopts the session now; the service checks the signer's
            // identity in the background and withholds the signer until then.
            await nip46.restoreSessionInBackground(saved, { storage, pubkeyHex: pubkey });
        } catch (error) {
            return isCurrent() ? { status: "failed", ...failure(error, "nip46_restore_failed") } : { status: "cancelled" };
        }
        if (!isCurrent()) {
            dropLateNip46Connection(pubkey);
            return { status: "cancelled" };
        }
        // The restored connection is kept: the next method is NIP-46 too.
        leavePreviousSession("nip46", pubkey);
        nip46.bindSessionPersistence(storage, pubkey);
        signIn("nip46", pubkey);
        return { status: "restored", pubkey };
    }

    function restoreNsec(pubkey: string): RestoreResult {
        if (!keyStorage) return { status: "failed", error: "nsec_unsupported" };
        const saved = readSavedSecretKey(storage, storageKeys, pubkey, keyStorage.readStoredKey(pubkey));
        switch (saved.mode) {
            case "unavailable":
                return { status: "failed", error: "storage" };
            case "plain":
                if (!isValidNsec(saved.secretKey) || derivePublicKeyFromNsec(saved.secretKey).hex !== pubkey) {
                    signOut();
                    return { status: "failed", error: "identity_mismatch" };
                }
                finishNsecLogin(saved.secretKey, pubkey);
                return { status: "restored", pubkey };
            case "encrypted":
                pending = { pubkey, unlock: "password", ncryptsec: saved.ncryptsec };
                return { status: "locked", pubkey, unlock: "password" };
            case "passkey":
                pending = { pubkey, unlock: "passkey", record: saved.record };
                return { status: "locked", pubkey, unlock: "passkey" };
            case "none":
                // The key was kept in memory only, so the session ended with the page.
                signOut();
                return { status: "signed-out" };
        }
    }

    /** Brings back the session saved before the last reload. A locked key waits for an unlock. */
    async function restore(): Promise<RestoreResult> {
        const attemptId = beginAttempt();
        const isCurrent = () => attemptId === attempt;
        // A lock from an earlier restore does not carry over.
        pending = null;
        const saved = readRecord();
        if (!saved) return { status: "signed-out" };
        const { pubkey } = saved;
        switch (saved.method) {
            case "nip07":
                return restoreNip07(pubkey, isCurrent);
            case "nip46":
                return restoreNip46(pubkey, isCurrent);
            case "nosskey":
                if (!nosskey) return { status: "failed", error: "nosskey_unsupported" };
                // Nothing is kept here: Nosskey checks the account when it signs.
                finishLogin("nosskey", pubkey);
                return { status: "restored", pubkey };
            case "nsec":
                return restoreNsec(pubkey);
        }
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
        return finishNsecLogin(nsec, pubkey);
    }

    /**
     * Unlocks the restored ncryptsec. It starts an attempt, so a login still
     * running cannot replace the unlocked session. A wrong password keeps the
     * key locked for another try.
     */
    async function unlockWithPassword(password: string): Promise<LoginResult> {
        const locked = pending;
        if (locked?.unlock !== "password") return { ok: false, error: "nothing_to_unlock" };
        const codec = nsecOptions?.nip49Codec;
        if (!codec) return { ok: false, error: "nip49_unsupported" };
        const attemptId = beginAttempt();
        const isCurrent = () => attemptId === attempt && pending === locked;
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
        const locked = pending;
        if (locked?.unlock !== "passkey") return { ok: false, error: "nothing_to_unlock" };
        if (!passkeyUnlock) return { ok: false, error: "passkey_unsupported" };
        const attemptId = beginAttempt();
        const isCurrent = () => attemptId === attempt && pending === locked;
        const unlocked = await passkeyUnlock.unlock(locked.record, locked.pubkey);
        if (!unlocked.ok) return isCurrent() ? { ok: false, error: unlocked.error } : CANCELLED;
        return finishUnlock(unlocked.secretKey, locked.pubkey, isCurrent);
    }

    /** Signs out and removes what this device keeps for the account. */
    function logout(): void {
        beginAttempt();
        const saved = readRecord();
        const pubkey = current.pubkey || pending?.pubkey || saved?.pubkey;
        const method: LoginSessionMethod | undefined = current.isAuthenticated
            ? (current.type as LoginSessionMethod)
            : pending ? "nsec" : saved?.method;
        if (method === "nip46") void nip46?.disconnect();
        if (method === "nosskey") nosskey?.dismissApproval();
        if (pubkey && method) forgetSaved(method, pubkey);
        keyStorage?.setCurrentSecretKey(null);
        pending = null;
        signOut();
    }

    /**
     * Gives up a login, restore or unlock still running, as when the user
     * closes the login screen: its result becomes `"cancelled"`. The current
     * session, what is saved and a key waiting to be unlocked stay as they are.
     */
    function cancelLogin(): void {
        beginAttempt();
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
        /** For `NostrAuthService`, `createNip42Authenticator` and `resolveSessionSigner`. */
        authContext,
        loginWithNsec,
        loginWithNip07,
        loginWithBunker,
        startNostrConnect,
        cancelNostrConnect,
        loginWithNosskey,
        restore,
        unlockWithPassword,
        unlockWithPasskey,
        cancelLogin,
        logout,
        renewConnection,
        createAuthService,
        /** The session record as last saved, without changing anything. */
        readSaved: readRecord,
    };
}

export type LoginSession = ReturnType<typeof createLoginSession>;
