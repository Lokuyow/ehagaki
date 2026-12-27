import { nsecEncode } from "nostr-tools/nip19";
import { decodeNsec } from "./decodeNsec";
import { derivePublicKeyFromNsec, derivePublicKeyHex, isValidNsec } from "./keys";
import { KeyStorage } from "./keyStorage";
import { LoginSessionStore } from "./loginSessionStore";
import type {
    LoginFailure,
    LoginResult,
    LoginSessionOptions,
    LoginSessionRecord,
    PendingNostrConnect,
    RestoreResult,
    SecretKeyStorageChange,
    SecretKeyStoragePort,
} from "./loginSessionTypes";
import { nip07Key, nip07Signer } from "./nip07SessionSigner";
import { Nip46ConnectionOwner } from "./nip46ConnectionOwner";
import { Nip46Error } from "./nip46ErrorMessages";
import { Nip49Error, decryptNcryptsec, isNip49PasswordLongEnough } from "./nip49";
import { NosskeyError } from "./nosskey/nosskeyErrors";
import { NostrAuthService, type NostrAuthContext } from "./nostrAuthService";
import { keySecurityByteOf, withOpenedSecretKey } from "./openSecretKey";
import type { PasskeyUnlockRecord } from "./passkeyUnlock";
import { removePasskeyUnlockRecord, type SavedSecretKey } from "./passkeyUnlockStorage";
import { readNpub } from "./readNpub";
import { asSavedLogin, type LoginSessionMethod, type SavedLoginSession } from "./savedLogin";
import { SavedSecretKeys, type SecretKeyToSave } from "./savedSecretKeys";
import { createSecretKeySigner } from "./secretKeySigner";
import type { SessionAuthSnapshot } from "./session";
import { isSameAuthSession } from "./sessionLiveness";
import { readSessionSecretKey } from "./sessionSecretKey";
import type { SessionSignerProviders } from "./sessionSigner";
import type { SecretKeyStorageMode } from "./storedSecretKey";
import { assertLoginStorageKeys, isSameLoginStorageKeys } from "./storageKeys";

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

export type {
    LoginAccount,
    LoginAccountRecord,
    LoginAccountsState,
    LoginFailure,
    LoginResult,
    LoginSessionOptions,
    LoginSessionRecord,
    LoginSessionState,
    Nip07Port,
    Nip46Port,
    NosskeyPort,
    PendingNostrConnect,
    RestoreResult,
    SecretKeyStorageChange,
    SecretKeyStoragePort,
} from "./loginSessionTypes";
export type { LoginSessionMethod, SavedLoginSession } from "./savedLogin";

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

/** What a part threw, as a failure: the package's own errors have a code, and any other gets `fallback`. */
function failure(thrown: unknown, fallback: string): { error: string; cause: unknown } {
    const known = thrown instanceof NosskeyError || thrown instanceof Nip46Error;
    return { error: known ? thrown.code : fallback, cause: thrown };
}

type PendingUnlock =
    | { pubkey: string; unlock: "password"; ncryptsec: string }
    | { pubkey: string; unlock: "passkey"; record: PasskeyUnlockRecord };

const CANCELLED: LoginFailure = { ok: false, error: "cancelled" };

/** Whether nobody saved the key anew between the two reads. */
function isSameSavedKey(a: SavedSecretKey, b: SavedSecretKey): boolean {
    if (a.mode === "plain" && b.mode === "plain") return a.secretKey === b.secretKey;
    if (a.mode === "encrypted" && b.mode === "encrypted") return a.ncryptsec === b.ncryptsec;
    if (a.mode === "passkey" && b.mode === "passkey") return a.record.ciphertext === b.record.ciphertext;
    return a.mode === b.mode;
}

export function createLoginSession(options: LoginSessionOptions) {
    const { storage, storageKeys, record, nip46, nosskey } = options;
    if ("list" in record && options.forgetPreviousAccount) {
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
    const secretKeys = keyStorage && new SavedSecretKeys({
        storage, storageKeys, keyStorage, nip49Codec: nsecOptions?.nip49Codec, passkeyUnlock, logger,
    });

    const store = new LoginSessionStore({ record, canReturn, logger });
    const nip46Connection = nip46 && new Nip46ConnectionOwner({
        nip46, storage, store, forgetSaved: (pubkey) => forgetSaved("nip46", pubkey), logger,
    });

    /** The key that the last reload left locked. */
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

    /** Whether the account can come back: its method is offered and what it needs is still saved. */
    function canReturn({ method, pubkey }: SavedLoginSession): boolean {
        switch (method) {
            case "nsec":
                return secretKeys?.has(pubkey) ?? false;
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
            case "npub":
                return !!options.npub;
        }
    }

    const signerProviders: SessionSignerProviders = {
        ...(nip07 ? { nip07: () => (nip07.isAvailable() ? nip07Signer(nip07) : null) } : {}),
        ...(nip46Connection ? { nip46: (pubkey: string) => nip46Connection.getSigner(pubkey) } : {}),
        ...(nosskey
            ? {
                nosskey: (auth: SessionAuthSnapshot, isActive: () => boolean) => {
                    if (auth.type !== "nosskey" || !auth.isAuthenticated) return null;
                    return nosskey.signer(auth.pubkey, () => isSameAuthSession(store.current, auth) && isActive());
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
    const authContext: NostrAuthContext = { authState: store.state, signerProviders };

    // A remote signer that answers for another account ends that NIP-46
    // session, and only while it is still the current one.
    nip46?.setIdentityMismatchHandler((sessionPubkey) => {
        if (store.current.type === "nip46" && store.current.pubkey === sessionPubkey) logOut(false);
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
        nip46Connection?.takeBack();
        const waiting = waitingNostrConnect;
        waitingNostrConnect = null;
        void waiting?.cancel();
        if (nosskeyAttempt !== null) {
            nosskeyAttempt = null;
            nosskey?.dismissApproval();
        }
        return attempt;
    }

    /** Removes what this device keeps for the account's login by `method`. `byUser` when the user logs it out. */
    function forgetSaved(method: LoginSessionMethod, pubkey: string, byUser = false): void {
        try {
            if (method === "nsec" && secretKeys) secretKeys.forget(pubkey);
            else if (method === "nsec") {
                // A client that no longer offers nsec logins cannot tell a passkey manager.
                if (!removePasskeyUnlockRecord(storage, storageKeys, pubkey)) logger.error("passkey record removal failed");
            } else if (method === "nip46" && byUser && nip46?.logoutSavedSession) nip46.logoutSavedSession(storage, pubkey);
            else if (method === "nip46") nip46?.clearSavedSession(storage, pubkey);
            // NIP-07, Nosskey and a view-only login keep nothing here.
        } catch (error) {
            logger.error("saved credential removal failed", error);
        }
    }

    /** The account that is signed in, waits for its unlock, or comes back at the next restore. */
    function accountInUse(): SavedLoginSession | null {
        return store.currentLogin ?? (pending ? { method: "nsec", pubkey: pending.pubkey } : store.readRecord());
    }

    /** The other methods this account is on record with. A login by `next` replaces them. */
    function replacedMethods(next: LoginSessionMethod, pubkey: string): LoginSessionMethod[] {
        const known = [
            ...(store.currentLogin ? [store.currentLogin] : []),
            ...(pending ? [{ method: "nsec" as const, pubkey: pending.pubkey }] : []),
            ...(store.readList() ?? []),
        ];
        const methods = known.filter((login) => login.pubkey === pubkey && login.method !== next).map(({ method }) => method);
        return [...new Set(methods)];
    }

    /** Asks before a login by `next` removes the account's saved secret key. False when the login must not go on. */
    async function mayReplaceKey(next: LoginSessionMethod, pubkey: string): Promise<boolean> {
        const { confirmKeyRemoval } = options;
        if (!confirmKeyRemoval || !secretKeys?.has(pubkey) || !replacedMethods(next, pubkey).includes("nsec")) return true;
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
        const previous = accountInUse();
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

    function finishLogin(method: Exclude<LoginSessionMethod, "nsec">, pubkey: string): LoginResult {
        leavePreviousSession(method, pubkey);
        store.signIn(method, pubkey, true);
        return { ok: true, pubkey };
    }

    /** `kept` when the caller knows whether the key is saved: one that cannot be read counts otherwise. */
    function finishNsecLogin(nsec: string, pubkey: string, kept?: boolean): LoginResult {
        leavePreviousSession("nsec", pubkey);
        keyStorage!.setCurrentSecretKey(nsec);
        store.signIn("nsec", pubkey, kept ?? secretKeys!.has(pubkey));
        return { ok: true, pubkey };
    }

    /**
     * Signs in with an nsec and keeps it as `mode` says: plain, encrypted
     * with `password` (NIP-49), wrapped by a passkey, or in memory only. A
     * failed save keeps what was saved before. So does a key that should be in
     * memory only while the saved one cannot be removed: both fail.
     */
    async function loginWithNsec(input: string, mode: SecretKeyStorageMode, password = ""): Promise<LoginResult> {
        if (!secretKeys) return { ok: false, error: "nsec_unsupported" };
        const attemptId = beginAttempt();
        const isCurrent = () => attemptId === attempt;
        const nsec = input.trim();
        const secretKey = decodeNsec(nsec);
        if (!secretKey) return { ok: false, error: "invalid_nsec" };
        let pubkey: string;
        try {
            pubkey = derivePublicKeyHex(secretKey);
        } catch {
            // Well formed, but no key, as 32 zeros. What was thrown may name it.
            secretKey.fill(0);
            return { ok: false, error: "invalid_nsec" };
        }
        return saveAndSignIn({ nsec, secretKey, pubkey }, mode, password, isCurrent);
    }

    /**
     * Signs in with an ncryptsec (NIP-49) and its password. With `encrypted`,
     * the ncryptsec is saved as it is, so its password also unlocks it after a
     * reload; the other modes keep the key as `loginWithNsec` does. An
     * ncryptsec that is malformed or too costly to open here is refused before
     * its password is tried. Opening one takes a moment, so with `passkey` the
     * browser may refuse the prompt on a slow device.
     */
    async function loginWithNcryptsec(
        input: string,
        password: string,
        mode: SecretKeyStorageMode = "encrypted",
    ): Promise<LoginResult> {
        if (!secretKeys) return { ok: false, error: "nsec_unsupported" };
        const codec = nsecOptions?.nip49Codec;
        if (!codec) return { ok: false, error: "nip49_unsupported" };
        const attemptId = beginAttempt();
        const isCurrent = () => attemptId === attempt;
        const ncryptsec = input.trim();
        let secretKey: Uint8Array;
        try {
            secretKey = await decryptNcryptsec(codec, ncryptsec, password);
        } catch (error) {
            return isCurrent() ? { ok: false, error: error instanceof Nip49Error ? error.code : "codec-failed" } : CANCELLED;
        }
        let pubkey: string | null = null;
        try {
            if (isCurrent()) pubkey = derivePublicKeyHex(secretKey);
        } catch {
            // What was encrypted is no key, as 32 zeros. What was thrown may name it.
            return { ok: false, error: "invalid-ncryptsec" };
        } finally {
            if (pubkey === null) secretKey.fill(0);
        }
        if (pubkey === null) return CANCELLED;
        return saveAndSignIn({ nsec: nsecEncode(secretKey), secretKey, pubkey, ncryptsec }, mode, password, isCurrent);
    }

    /** Wipes the key's bytes when it is done. */
    async function saveAndSignIn(
        key: SecretKeyToSave,
        mode: SecretKeyStorageMode,
        password: string,
        isCurrent: () => boolean,
    ): Promise<LoginResult> {
        try {
            const isUnread = mode === "none" && secretKeys!.read(key.pubkey).mode === "unavailable";
            const error = isUnread ? secretKeys!.removeUnread(key.pubkey) : await secretKeys!.save(key, mode, password, isCurrent);
            if (error) return { ok: false, error };
        } finally {
            key.secretKey.fill(0);
        }
        if (!isCurrent()) return CANCELLED;
        return finishNsecLogin(key.nsec, key.pubkey, mode === "none" ? false : undefined);
    }

    async function loginWithNip07(): Promise<LoginResult> {
        if (!nip07) return { ok: false, error: "nip07_unsupported" };
        const attemptId = beginAttempt();
        if (!nip07.isAvailable() && !(await nip07.waitForExtension(nip07WaitMs, { signal: attemptEnd.signal }))) {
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
        const connection = nip46Connection!;
        connection.take(pubkey);
        const mayReplace = await mayReplaceKey("nip46", pubkey);
        // The newer attempt has already taken this login back.
        if (attemptId !== attempt) return CANCELLED;
        if (!mayReplace) {
            connection.takeBack();
            return CANCELLED;
        }
        await connection.save();
        // The newer attempt has already taken this login back.
        if (attemptId !== attempt) return CANCELLED;
        connection.release();
        return finishLogin("nip46", pubkey);
    }

    async function loginWithBunker(input: string): Promise<LoginResult> {
        if (!nip46 || !nip46Connection) return { ok: false, error: "nip46_unsupported" };
        const attemptId = beginAttempt();
        const before = store.current;
        const taken = nip46Connection.createClaim(() => attemptId === attempt);
        let pubkey: string;
        try {
            pubkey = await nip46.connect(input.trim(), undefined, { claim: taken.claim, signal: attemptEnd.signal });
        } catch (error) {
            return attemptId === attempt ? { ok: false, ...failure(error, "nip46_connection_failed") } : CANCELLED;
        }
        // The newer attempt has already taken back what this login had claimed.
        if (attemptId !== attempt) {
            if (!taken.done) nip46Connection.dropLate(pubkey, before);
            return CANCELLED;
        }
        return finishNip46Login(pubkey, attemptId);
    }

    /**
     * Prepares a nostrconnect:// URI for a remote signer to answer. It returns
     * once the service listens on the relays that answered, with the URI
     * narrowed to them, so the signer is not shown relays that are down.
     */
    async function startNostrConnect(relays: string[]): Promise<PendingNostrConnect | LoginFailure> {
        if (!nip46 || !nip46Connection) return { ok: false, error: "nip46_unsupported" };
        const attemptId = beginAttempt();
        nostrConnectAttempt = attemptId;
        const before = store.current;
        const taken = nip46Connection.createClaim(() => attemptId === attempt);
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
                if (!taken.done) nip46Connection.dropLate(pubkey, before);
                return CANCELLED;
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
            const saving = attemptId === attempt && nip46Connection.isTaken;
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
        nip46Connection?.takeBack();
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

    /**
     * Signs in with a public key only, to look: nothing can be signed or
     * encrypted. It proves nothing about who the user is. It never takes the
     * place of a login that can sign, nor removes a saved secret key: it fails
     * with `account_can_sign` or `saved_key_exists` instead. A later login of
     * the same account by another method replaces it.
     */
    async function loginWithNpub(input: string): Promise<LoginResult> {
        if (!options.npub) return { ok: false, error: "npub_unsupported" };
        beginAttempt();
        const entered = readNpub(input);
        if ("error" in entered) return { ok: false, error: entered.error };
        const { pubkey } = entered;
        const isSignedIn = store.currentLogin?.pubkey === pubkey;
        if (replacedMethods("npub", pubkey).some((method) => (
            isSignedIn || (method === "nsec" ? mayKeepKey(pubkey) : canReturn({ method, pubkey }))
        ))) {
            return { ok: false, error: "account_can_sign" };
        }
        const inUse = accountInUse();
        if (options.forgetPreviousAccount && inUse?.method === "nsec" && inUse.pubkey !== pubkey && mayKeepKey(inUse.pubkey)) {
            return { ok: false, error: "saved_key_exists" };
        }
        return finishLogin("npub", pubkey);
    }

    /** Whether a secret key may be saved for the account: a client that offers no nsec logins cannot look. */
    function mayKeepKey(pubkey: string): boolean {
        return !secretKeys || secretKeys.has(pubkey);
    }

    /*
     * Each of these brings a saved account back: after a reload, or when the
     * user switches to it (`switching`). A switch that fails changes nothing,
     * while a reload that finds the account unusable leaves no account in use.
     */

    async function restoreNip07(pubkey: string, isCurrent: () => boolean, switching: boolean): Promise<RestoreResult> {
        if (!nip07) return { status: "failed", error: "nip07_unsupported" };
        // The extension may be injected after the page starts.
        if (!nip07.isAvailable() && !(await nip07.waitForExtension(nip07WaitMs, { signal: attemptEnd.signal }))) {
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
            if (!switching) store.signOut();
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
        if (!nip46 || !nip46Connection) return { status: "failed", error: "nip46_unsupported" };
        const before = store.current;
        const taken = nip46Connection.createClaim(() => attemptId === attempt);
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
            if (!switching) store.signOut();
            return { status: "failed", error: "nip46_session_missing" };
        }
        try {
            // Adopts the session now; the service checks the signer's
            // identity in the background and withholds the signer until then.
            await nip46.restoreSessionInBackground(saved, { storage, pubkeyHex: pubkey }, { claim: taken.claim });
        } catch (error) {
            if (!isCurrent()) return { status: "cancelled" };
            nip46Connection.takeBack();
            return { status: "failed", ...failure(error, "nip46_restore_failed") };
        }
        // The newer attempt has already taken back what this one had claimed.
        if (!isCurrent()) {
            if (!taken.done) nip46Connection.dropLate(pubkey, before);
            return { status: "cancelled" };
        }
        nip46Connection.release();
        // The restored connection is kept: the next method is NIP-46 too.
        leavePreviousSession("nip46", pubkey);
        nip46.bindSessionPersistence(storage, pubkey);
        store.signIn("nip46", pubkey, true);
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
        if (!secretKeys) return { status: "failed", error: "nsec_unsupported" };
        const saved = secretKeys.read(pubkey);
        switch (saved.mode) {
            case "unavailable":
                return { status: "failed", error: "storage" };
            case "plain":
                if (!isValidNsec(saved.secretKey) || derivePublicKeyFromNsec(saved.secretKey).hex !== pubkey) {
                    if (!switching) store.signOut();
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
                store.signOut();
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
            case "npub":
                // As for a version that does not know it: there is no login to bring back here.
                if (!options.npub) return { status: "signed-out" };
                finishLogin("npub", pubkey);
                return { status: "restored", pubkey };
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
        const saved = store.readRecord();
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
        const account = store.readAccounts().find((known) => known.pubkey === pubkey);
        if (!account) return { status: "failed", error: "account_not_found" };
        const attemptId = beginAttempt();
        switchPending = null;
        if (store.currentLogin?.pubkey === pubkey) return { status: "restored", pubkey };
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
        if (store.changeElsewhere({ method: "nsec", pubkey })) {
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
     * Changes how this device keeps the secret key of the account that is
     * signed in. The session stays. First the user shows that the key is
     * theirs: a key encrypted with a password needs `currentPassword`, one
     * wrapped by a passkey asks for the passkey, and one that is not saved
     * needs the nsec typed again. `encrypted` needs the new `password`, also
     * to replace one. With `none`, the saved key is removed, and the user
     * needs a copy of it to log in again.
     *
     * The new form is saved before the old one goes, and a change that fails
     * or is given up (`cancelLogin`) leaves what was saved. When another tab
     * saved the key anew meanwhile, or signed the account in by another method,
     * it fails with `changed_elsewhere`.
     */
    async function changeSecretKeyStorage(
        mode: SecretKeyStorageMode,
        { password = "", currentPassword, nsec }: SecretKeyStorageChange = {},
    ): Promise<{ ok: true } | LoginFailure> {
        if (!secretKeys || !keyStorage) return { ok: false, error: "nsec_unsupported" };
        const session = store.current;
        if (session.type !== "nsec" || !session.isAuthenticated) return { ok: false, error: "no_secret_key" };
        const { pubkey } = session;
        const saved = secretKeys.read(pubkey);
        if (saved.mode === "none" && mode === "none") return { ok: true };
        // Before anything is asked for.
        if (mode === "encrypted" && !isNip49PasswordLongEnough(password)) return { ok: false, error: "password_too_short" };
        const attemptId = beginAttempt();
        const isWanted = () => attemptId === attempt && isSameAuthSession(store.current, session);
        let reason = "changed_elsewhere";
        const isCurrent = () => {
            if (!isWanted()) return false;
            const now = secretKeys.read(pubkey);
            if (now.mode === "unavailable") reason = "storage";
            // The account may also sign in by another method by now, which a key that is not saved does not show.
            return isSameSavedKey(now, saved) && store.changeElsewhere({ method: "nsec", pubkey }) !== "replaced";
        };
        const stopped = (): LoginFailure => (isWanted() ? { ok: false, error: reason } : CANCELLED);
        const result = await withOpenedSecretKey(
            { pubkey, saved, nip49Codec: nsecOptions?.nip49Codec, passkeyUnlock },
            { currentPassword, nsec },
            async (secretKey): Promise<{ ok: true } | LoginFailure> => {
                if (!isCurrent()) return stopped();
                const key = { nsec: nsecEncode(secretKey), secretKey, pubkey, keySecurityByte: keySecurityByteOf(saved) };
                const error = await secretKeys.save(key, mode, password, isCurrent);
                if (error) return error === "cancelled" ? stopped() : { ok: false, error };
                // A logout meanwhile has taken the key out of memory.
                if (!isWanted()) return CANCELLED;
                keyStorage.setCurrentSecretKey(key.nsec);
                store.setCurrentKept(mode !== "none");
                return { ok: true };
            },
        );
        if (result.ok) return result;
        return isWanted() ? { ok: false, error: result.error } : CANCELLED;
    }

    /**
     * Stops what the current session runs and signs out. Nothing saved is
     * removed. With `thisTabOnly`, other tabs keep the account in use.
     */
    function endSession(method: LoginSessionMethod | undefined, thisTabOnly = false): void {
        // A login of another account that is not done yet owns them now.
        if (method === "nip46" && !nip46Connection?.isTaken) void nip46?.disconnect();
        if (method === "nosskey" && nosskeyAttempt === null) nosskey?.dismissApproval();
        keyStorage?.setCurrentSecretKey(null);
        pending = null;
        store.signOut(thisTabOnly);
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
        const saved = store.readRecord();
        const current = store.currentLogin;
        const pubkey = current?.pubkey || pending?.pubkey || saved?.pubkey;
        const method = current?.method ?? (pending ? "nsec" : saved?.method);
        const isOthers = store.accountRecord !== null
            && ((current !== null && !store.isCurrentKept)
                || (!!pubkey && !!method && store.changeElsewhere({ method, pubkey }) === "replaced"));
        if (pubkey && method && !isOthers) {
            forgetSaved(method, pubkey, byUser);
            store.takeOffList(pubkey);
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
        const inUse = store.currentLogin?.pubkey ?? pending?.pubkey ?? store.readRecord()?.pubkey;
        if (inUse === pubkey) {
            logout();
            return;
        }
        const account = store.readAccounts().find((known) => known.pubkey === pubkey);
        if (!account) return;
        // A switch to it must not bring it back.
        beginAttempt();
        switchPending = null;
        forgetSaved(account.method, pubkey, true);
        store.takeOffList(pubkey);
        store.notifyAccounts();
    }

    /**
     * Another tab changed the accounts: one that it removed, or that signs in
     * by another method now, is not used here any more. A key in memory only
     * is this tab's own, and stays.
     */
    function followOtherTab(): void {
        if (switchPending && store.changeElsewhere({ method: "nsec", pubkey: switchPending.pubkey })) switchPending = null;
        if (returning?.attemptId === attempt && store.changeElsewhere(returning.account)) beginAttempt();
        const own = store.currentLogin
            ? store.isCurrentKept ? store.currentLogin : null
            : pending && { method: "nsec" as const, pubkey: pending.pubkey };
        if (own && store.changeElsewhere(own)) {
            // A switch that waited for an unlock was made from here.
            switchPending = null;
            endSession(own.method, true);
        }
        store.notifyAccounts();
    }
    const stopWatching = store.accountRecord?.watch?.(followOtherTab);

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
        return new NostrAuthService(authContext, { signal, expectedPubkey: store.current.pubkey });
    }

    return {
        /** The current session. */
        session: store.state,
        /** The accounts the user can come back to, and the current one. */
        accounts: store.accounts,
        /** For `NostrAuthService`, `createNip42Authenticator` and `resolveSessionSigner`. */
        authContext,
        loginWithNsec,
        loginWithNcryptsec,
        loginWithNip07,
        loginWithBunker,
        startNostrConnect,
        cancelNostrConnect,
        loginWithNosskey,
        loginWithNpub,
        restore,
        switchAccount,
        removeAccount,
        unlockWithPassword,
        unlockWithPasskey,
        changeSecretKeyStorage,
        cancelLogin,
        logout,
        renewConnection,
        createAuthService,
        /** The session record as last saved, without changing anything. */
        readSaved: () => store.readRecord(),
        /** Stops following other tabs, for a client that goes away before the page. The session stays. */
        stopWatching: () => { stopWatching?.(); },
    };
}

export type LoginSession = ReturnType<typeof createLoginSession>;
