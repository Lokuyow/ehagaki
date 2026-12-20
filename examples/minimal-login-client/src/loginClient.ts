import { nip19 } from "nostr-tools";
import {
    derivePublicKeyFromNsec,
    derivePublicKeyHex,
    isValidNsec,
} from "@ehagaki/nostr-login-core/keys";
import { KeyStorage } from "@ehagaki/nostr-login-core/keyStorage";
import {
    NIP49_ENCRYPT_LOG_N,
    NIP49_KEY_SECURITY_BYTE_INSECURE,
    Nip49Error,
    decryptNcryptsec,
    isNip49PasswordLongEnough,
    type Nip49Codec,
} from "@ehagaki/nostr-login-core/nip49";
import { Nip07AuthService, type Nip07Host } from "@ehagaki/nostr-login-core/nip07AuthService";
import { Nip46Service } from "@ehagaki/nostr-login-core/nip46Service";
import { NosskeyError } from "@ehagaki/nostr-login-core/nosskey/nosskeyErrors";
import type { NosskeyService } from "@ehagaki/nostr-login-core/nosskey/nosskeyService";
import { NostrAuthService, type NostrAuthContext } from "@ehagaki/nostr-login-core/nostrAuthService";
import {
    parsePasskeyUnlockRecord,
    serializePasskeyUnlockRecord,
    type PasskeyUnlock,
    type PasskeyUnlockRecord,
} from "@ehagaki/nostr-login-core/passkeyUnlock";
import { isSameAuthSession } from "@ehagaki/nostr-login-core/sessionLiveness";
import { readSessionSecretKey } from "@ehagaki/nostr-login-core/sessionSecretKey";
import { getNsecStorageKey, getPasskeyUnlockStorageKey } from "@ehagaki/nostr-login-core/storageKeys";
import { createSecretKeySigner } from "./secretKeySigner";
import { SessionStore, type ClientLoginMethod } from "./session";

/** How an nsec is kept on this device. */
export type SecretKeyStorage = "plain" | "encrypted" | "passkey" | "none";

export type LoginFailure = { ok: false; error: string };
export type LoginResult = { ok: true; pubkey: string } | LoginFailure;

/** What the last reload left: nothing, a session, or a saved key that waits to be unlocked. */
export type RestoreResult =
    | { status: "signed-out" }
    | { status: "restored"; pubkey: string }
    | { status: "locked"; pubkey: string; unlock: "password" | "passkey" }
    | { status: "failed"; error: string };

/** The parts of the package's `Nip46Service` the client uses. */
export type Nip46Port = Pick<
    Nip46Service,
    | "connect"
    | "startNostrConnect"
    | "saveSession"
    | "restoreSessionInBackground"
    | "bindSessionPersistence"
    | "disconnect"
    | "getSignerForSession"
    | "setIdentityMismatchHandler"
    | "clientKeyProtection"
>;

/** The parts of the package's Nosskey service the client uses. */
export type NosskeyPort = Pick<NosskeyService, "readPublicKey" | "signer" | "dismissApproval">;

/** A nostrconnect:// login waiting for the remote signer. */
export interface PendingNostrConnect {
    /** The URI to show the user (as text or a QR code). */
    uri: string;
    /** Settles when the signer answers, the wait times out or it is cancelled. */
    completion: Promise<LoginResult>;
    cancel: () => Promise<void>;
}

export interface LoginClientOptions {
    storage: Storage;
    console: Console;
    /** Encrypts and decrypts ncryptsec keys (`createInlineNip49Codec` in this example). */
    nip49Codec: Nip49Codec;
    /** Wraps a key with a passkey; without it, passkey storage is refused. */
    passkeyUnlock?: PasskeyUnlock;
    /** Where the NIP-07 extension is injected (the page's `window`). */
    nip07Host?: Nip07Host;
    /** How long a reload waits for the NIP-07 extension, in milliseconds. */
    nip07WaitMs?: number;
    /** The NIP-46 service (`new Nip46Service(...)`); without it, NIP-46 is refused. */
    nip46?: Nip46Port;
    /** The Nosskey service (`createNosskeyService(...)`); without it, Nosskey is refused. */
    nosskey?: NosskeyPort;
}

function errorCode(error: unknown, fallback: string): string {
    if (error instanceof NosskeyError) return error.code;
    return error instanceof Error && error.message ? error.message : fallback;
}

type PendingUnlock =
    | { pubkey: string; unlock: "password"; ncryptsec: string }
    | { pubkey: string; unlock: "passkey"; record: PasskeyUnlockRecord };

/**
 * The example's login flow, assembled from the package's parts. The package
 * signs and stores keys; choosing the method, restoring after a reload and
 * signing out are written here.
 */
export function createLoginClient(options: LoginClientOptions) {
    const { storage, nip49Codec, passkeyUnlock, nip46, nosskey } = options;
    const session = new SessionStore(storage);
    let memoryKey: string | null = null;
    const keyStorage = new KeyStorage(storage, options.console, {
        get value() { return memoryKey; },
        set: (value: string | null) => { memoryKey = value; },
    });
    const nip07 = new Nip07AuthService(options.nip07Host, options.console);
    let pending: PendingUnlock | null = null;
    /** Moves on with each login and logout, so a late answer from an old attempt is dropped. */
    let attempt = 0;
    /** The nostrconnect:// wait in progress; a new login or a logout cancels it. */
    let waitingNostrConnect: { cancel: () => Promise<void> } | null = null;

    const authContext: NostrAuthContext = {
        authState: session,
        signerProviders: {
            nip07: () => (nip07.isAvailable() ? nip07 : null),
            nip46: (pubkey) => nip46?.getSignerForSession(pubkey) ?? null,
            // eHagaki's own hand-off when it is embedded; not offered here, but the package asks for it.
            parentClient: () => null,
            nosskey: (auth, isActive) => {
                if (!nosskey || auth.type !== "nosskey" || !auth.isAuthenticated) return null;
                return nosskey.signer(auth.pubkey, () => isSameAuthSession(session.value, auth) && isActive());
            },
            getSecretKey: (pubkey) => readSessionSecretKey(keyStorage, pubkey),
            createSecretKeySigner,
        },
    };

    // A remote signer that answers for another account ends that NIP-46 session,
    // and only while it is still the current one.
    nip46?.setIdentityMismatchHandler((sessionPubkey) => {
        const current = session.value;
        if (current.isAuthenticated && current.type === "nip46" && current.pubkey === sessionPubkey) logout();
    });

    /** Starts a login or a logout: older attempts stop counting and a nostrconnect wait is cancelled. */
    function beginAttempt(): number {
        attempt++;
        const waiting = waitingNostrConnect;
        waitingNostrConnect = null;
        void waiting?.cancel();
        return attempt;
    }

    /**
     * A NIP-46 connection that finished after another login started. The
     * service keeps it, so it is closed unless the current session uses NIP-46.
     */
    function dropLateNip46Connection(): LoginFailure {
        if (session.value.type !== "nip46") void nip46?.disconnect();
        return { ok: false, error: "cancelled" };
    }

    /**
     * Ends what the last session left running before another one starts: the
     * NIP-46 connection and its saved session, an approval Nosskey still
     * shows, and an nsec in memory. Saved nsec keys stay, as before.
     */
    function leavePreviousSession(next: ClientLoginMethod, pubkey: string): void {
        const previous = session.value.isAuthenticated ? session.value : null;
        const saved = session.readSaved();
        const previousMethod = previous?.type ?? saved?.method;
        const previousPubkey = previous?.pubkey ?? saved?.pubkey;
        if (previousMethod === "nip46" && previousPubkey && !(next === "nip46" && previousPubkey === pubkey)) {
            if (next !== "nip46") void nip46?.disconnect();
            Nip46Service.clearSession(storage, previousPubkey);
        }
        if (previousMethod === "nosskey") nosskey?.dismissApproval();
        keyStorage.setCurrentSecretKey(null);
        pending = null;
    }

    function finishLogin(method: ClientLoginMethod, pubkey: string): LoginResult {
        leavePreviousSession(method, pubkey);
        session.signIn(method, pubkey);
        return { ok: true, pubkey };
    }

    function readPasskeyRecord(pubkey: string): PasskeyUnlockRecord | null {
        return parsePasskeyUnlockRecord(storage.getItem(getPasskeyUnlockStorageKey(pubkey)));
    }

    /** Removes the account's passkey record and lets the passkey manager know. */
    function forgetPasskeyRecord(pubkey: string): void {
        const record = readPasskeyRecord(pubkey);
        if (!record) return;
        passkeyUnlock?.forget(record);
        try {
            storage.removeItem(getPasskeyUnlockStorageKey(pubkey));
        } catch (error) {
            options.console.error("passkey record removal failed", error);
        }
    }

    /** Removes what this device keeps for the account's key. */
    function forgetSavedKey(pubkey: string): void {
        keyStorage.removeFromStorage(pubkey);
        forgetPasskeyRecord(pubkey);
    }

    /** Writes a value, so a full or blocked storage becomes an error result. */
    function trySetItem(key: string, value: string): boolean {
        try {
            storage.setItem(key, value);
            return true;
        } catch (error) {
            options.console.error("storage write failed", error);
            return false;
        }
    }

    /** The nsec's key bytes, or null for a malformed nsec or a bad checksum. */
    function decodeNsec(nsec: string): Uint8Array | null {
        if (!isValidNsec(nsec)) return null;
        try {
            const decoded = nip19.decode(nsec);
            return decoded.type === "nsec" ? decoded.data : null;
        } catch {
            // isValidNsec checks the form only; nip19 also checks the bech32 checksum.
            return null;
        }
    }

    function finishNsecLogin(nsec: string, pubkey: string): LoginResult {
        leavePreviousSession("nsec", pubkey);
        keyStorage.setCurrentSecretKey(nsec);
        session.signIn("nsec", pubkey);
        return { ok: true, pubkey };
    }

    async function loginWithNsec(input: string, mode: SecretKeyStorage, password = ""): Promise<LoginResult> {
        const current = beginAttempt();
        const nsec = input.trim();
        const secretKey = decodeNsec(nsec);
        if (!secretKey) return { ok: false, error: "invalid_nsec" };
        const pubkey = derivePublicKeyHex(secretKey);
        try {
            if (mode === "encrypted" && !isNip49PasswordLongEnough(password)) {
                return { ok: false, error: "password_too_short" };
            }
            if (mode === "passkey" && !passkeyUnlock) return { ok: false, error: "passkey_unsupported" };
            if (mode === "encrypted") {
                let ncryptsec: string;
                try {
                    ncryptsec = await nip49Codec.encrypt(secretKey, password, {
                        logN: NIP49_ENCRYPT_LOG_N,
                        keySecurityByte: NIP49_KEY_SECURITY_BYTE_INSECURE,
                    });
                } catch (error) {
                    if (current !== attempt) return { ok: false, error: "cancelled" };
                    return { ok: false, error: error instanceof Nip49Error ? error.code : "codec-failed" };
                }
                if (current !== attempt) return { ok: false, error: "cancelled" };
                // KeyStorage has no call for an ncryptsec: saveToStorage would
                // also make it the in-memory key, which must be the nsec. The
                // write replaces a saved nsec, so a failure keeps the old key.
                if (!trySetItem(getNsecStorageKey(pubkey), ncryptsec)) return { ok: false, error: "storage" };
                forgetPasskeyRecord(pubkey);
            } else if (mode === "passkey") {
                const npub = nip19.npubEncode(pubkey);
                const registered = await passkeyUnlock!.register({
                    pubkeyHex: pubkey,
                    userName: npub,
                    displayName: npub,
                    secretKey,
                });
                if (!registered.ok) return { ok: false, error: current === attempt ? registered.error : "cancelled" };
                if (current !== attempt) {
                    passkeyUnlock!.forget(registered.record);
                    return { ok: false, error: "cancelled" };
                }
                const previous = readPasskeyRecord(pubkey);
                if (!trySetItem(getPasskeyUnlockStorageKey(pubkey), serializePasskeyUnlockRecord(registered.record))) {
                    // The new passkey protects nothing, so the passkey manager may drop it.
                    passkeyUnlock!.forget(registered.record);
                    return { ok: false, error: "storage" };
                }
                if (previous) passkeyUnlock!.forget(previous);
                keyStorage.removeFromStorage(pubkey);
            } else if (mode === "plain") {
                const saved = keyStorage.saveToStorage(nsec, pubkey);
                if (!saved.success) return { ok: false, error: "storage" };
                forgetPasskeyRecord(pubkey);
            } else {
                forgetSavedKey(pubkey);
            }
        } finally {
            secretKey.fill(0);
        }
        return finishNsecLogin(nsec, pubkey);
    }

    async function loginWithNip07(): Promise<LoginResult> {
        const current = beginAttempt();
        if (!nip07.isAvailable() && !(await nip07.waitForExtension(options.nip07WaitMs ?? 3000))) {
            return { ok: false, error: current === attempt ? "nip07_not_available" : "cancelled" };
        }
        // Another login started while the extension was awaited: do not open its prompt.
        if (current !== attempt) return { ok: false, error: "cancelled" };
        const result = await nip07.authenticate();
        if (current !== attempt) return { ok: false, error: "cancelled" };
        if (!result.success || !result.pubkeyHex) return { ok: false, error: result.error ?? "nip07_auth_error" };
        // An nsec from an earlier login must not stay in memory.
        return finishLogin("nip07", result.pubkeyHex);
    }

    /**
     * Saves the NIP-46 session for the next reload, then signs in, as eHagaki
     * does: the session is on record before anyone hears of the login.
     */
    function finishNip46Login(pubkey: string): LoginResult {
        leavePreviousSession("nip46", pubkey);
        try {
            nip46!.saveSession(storage, pubkey);
        } catch (error) {
            // A full or blocked storage keeps the session for this page only.
            options.console.error("nip46 session save failed", error);
        }
        session.signIn("nip46", pubkey);
        return { ok: true, pubkey };
    }

    async function loginWithBunker(input: string): Promise<LoginResult> {
        if (!nip46) return { ok: false, error: "nip46_unsupported" };
        const current = beginAttempt();
        let pubkey: string;
        try {
            pubkey = await nip46.connect(input.trim());
        } catch (error) {
            return { ok: false, error: current === attempt ? errorCode(error, "nip46_connection_failed") : "cancelled" };
        }
        if (current !== attempt) return dropLateNip46Connection();
        return finishNip46Login(pubkey);
    }

    /**
     * Prepares a nostrconnect:// URI for a remote signer to answer. It returns
     * once the service listens on the relays that answered, with the URI
     * narrowed to them, so a signer cannot answer before anyone listens.
     */
    async function startNostrConnect(relays: string[]): Promise<PendingNostrConnect | LoginFailure> {
        if (!nip46) return { ok: false, error: "nip46_unsupported" };
        const current = beginAttempt();
        let started;
        try {
            started = await nip46.startNostrConnect(relays);
        } catch (error) {
            return { ok: false, error: current === attempt ? errorCode(error, "nip46_connection_failed") : "cancelled" };
        }
        if (current !== attempt) {
            await started.cancel();
            return { ok: false, error: "cancelled" };
        }
        const waiting = started;
        waitingNostrConnect = waiting;
        const stopWaiting = () => {
            if (waitingNostrConnect === waiting) waitingNostrConnect = null;
        };
        const completion = waiting.completion.then(
            (pubkey): LoginResult => {
                stopWaiting();
                return current === attempt ? finishNip46Login(pubkey) : dropLateNip46Connection();
            },
            (error: unknown): LoginResult => {
                stopWaiting();
                return { ok: false, error: current === attempt ? errorCode(error, "nip46_connection_failed") : "cancelled" };
            },
        );
        try {
            await waiting.ready;
        } catch (error) {
            stopWaiting();
            if (current === attempt) await waiting.cancel();
            return { ok: false, error: current === attempt ? errorCode(error, "nip46_connection_failed") : "cancelled" };
        }
        if (current !== attempt) return { ok: false, error: "cancelled" };
        // A handle from a wait that another login already replaced cancels nothing.
        const cancel = async () => {
            if (waitingNostrConnect === waiting) await cancelNostrConnect();
        };
        return { uri: waiting.connectionUri, completion, cancel };
    }

    /** Stops the nostrconnect:// wait; its completion then reports "cancelled". */
    async function cancelNostrConnect(): Promise<void> {
        const waiting = waitingNostrConnect;
        waitingNostrConnect = null;
        attempt++;
        await waiting?.cancel();
    }

    async function loginWithNosskey(): Promise<LoginResult> {
        if (!nosskey) return { ok: false, error: "nosskey_unsupported" };
        const current = beginAttempt();
        let pubkey: string;
        try {
            // Opens the Nosskey approval in the iframe the page attached.
            pubkey = await nosskey.readPublicKey(() => current === attempt);
        } catch (error) {
            return { ok: false, error: current === attempt ? errorCode(error, "nosskey_failed") : "cancelled" };
        }
        if (current !== attempt) return { ok: false, error: "cancelled" };
        return finishLogin("nosskey", pubkey);
    }

    async function restore(): Promise<RestoreResult> {
        const saved = session.readSaved();
        if (!saved) return { status: "signed-out" };
        const { pubkey } = saved;

        if (saved.method === "nip07") {
            // The extension may be injected after the page starts.
            if (!nip07.isAvailable() && !(await nip07.waitForExtension(options.nip07WaitMs ?? 3000))) {
                return { status: "failed", error: "nip07_not_available" };
            }
            const result = await nip07.authenticate({ timeoutMs: 3000 });
            if (!result.success) return { status: "failed", error: result.error ?? "nip07_auth_error" };
            if (result.pubkeyHex !== pubkey) {
                session.signOut();
                return { status: "failed", error: "identity_mismatch" };
            }
            keyStorage.setCurrentSecretKey(null);
            session.signIn("nip07", pubkey);
            return { status: "restored", pubkey };
        }

        if (saved.method === "nip46") {
            if (!nip46) return { status: "failed", error: "nip46_unsupported" };
            // A sealed client key opens only with the browser key it was sealed with.
            const nip46Session = await Nip46Service.loadSession(storage, pubkey, nip46.clientKeyProtection);
            if (!nip46Session || nip46Session.userPubkey !== pubkey) {
                session.signOut();
                return { status: "failed", error: "nip46_session_missing" };
            }
            try {
                // Adopts the session now; the service checks the signer's
                // identity in the background and withholds the signer until then.
                await nip46.restoreSessionInBackground(nip46Session, { storage, pubkeyHex: pubkey });
            } catch (error) {
                return { status: "failed", error: errorCode(error, "nip46_restore_failed") };
            }
            nip46.bindSessionPersistence(storage, pubkey);
            session.signIn("nip46", pubkey);
            return { status: "restored", pubkey };
        }

        if (saved.method === "nosskey") {
            if (!nosskey) return { status: "failed", error: "nosskey_unsupported" };
            // Nothing is kept here: Nosskey checks the account when it signs.
            session.signIn("nosskey", pubkey);
            return { status: "restored", pubkey };
        }

        const stored = keyStorage.readStoredKey(pubkey);
        if (stored.status === "error") return { status: "failed", error: "storage" };
        if (stored.status === "found") {
            if (!isValidNsec(stored.secretKey) || derivePublicKeyFromNsec(stored.secretKey).hex !== pubkey) {
                session.signOut();
                return { status: "failed", error: "identity_mismatch" };
            }
            finishNsecLogin(stored.secretKey, pubkey);
            return { status: "restored", pubkey };
        }
        if (stored.status === "encrypted") {
            pending = { pubkey, unlock: "password", ncryptsec: stored.ncryptsec };
            return { status: "locked", pubkey, unlock: "password" };
        }
        const record = readPasskeyRecord(pubkey);
        if (record) {
            pending = { pubkey, unlock: "passkey", record };
            return { status: "locked", pubkey, unlock: "passkey" };
        }
        // The key was kept in memory only, so the session ended with the page.
        session.signOut();
        return { status: "signed-out" };
    }

    function finishUnlock(secretKey: Uint8Array, pubkey: string): LoginResult {
        const nsec = nip19.nsecEncode(secretKey);
        secretKey.fill(0);
        if (derivePublicKeyFromNsec(nsec).hex !== pubkey) return { ok: false, error: "identity_mismatch" };
        return finishNsecLogin(nsec, pubkey);
    }

    async function unlockWithPassword(password: string): Promise<LoginResult> {
        if (pending?.unlock !== "password") return { ok: false, error: "nothing_to_unlock" };
        const { pubkey, ncryptsec } = pending;
        try {
            // Checks the format and refuses a scrypt cost too high to run here.
            return finishUnlock(await decryptNcryptsec(nip49Codec, ncryptsec, password), pubkey);
        } catch (error) {
            return { ok: false, error: error instanceof Nip49Error ? error.code : "codec-failed" };
        }
    }

    async function unlockWithPasskey(): Promise<LoginResult> {
        if (pending?.unlock !== "passkey") return { ok: false, error: "nothing_to_unlock" };
        if (!passkeyUnlock) return { ok: false, error: "passkey_unsupported" };
        const { pubkey, record } = pending;
        const unlocked = await passkeyUnlock.unlock(record, pubkey);
        return unlocked.ok ? finishUnlock(unlocked.secretKey, pubkey) : { ok: false, error: unlocked.error };
    }

    /** Signs out and removes what this device keeps for the account. */
    function logout(): void {
        beginAttempt();
        const saved = session.readSaved();
        const pubkey = session.value.pubkey || pending?.pubkey || saved?.pubkey;
        const method = session.value.isAuthenticated ? session.value.type : saved?.method;
        if (pubkey && (method === "nsec" || pending)) {
            forgetSavedKey(pubkey);
        }
        if (method === "nip46") {
            void nip46?.disconnect();
            if (pubkey) Nip46Service.clearSession(storage, pubkey);
        }
        if (method === "nosskey") nosskey?.dismissApproval();
        keyStorage.setCurrentSecretKey(null);
        pending = null;
        session.signOut();
    }

    /** A signer bound to the session's account; it refuses once the session changes. */
    function createAuthService(signal?: AbortSignal): NostrAuthService {
        return new NostrAuthService(authContext, { signal, expectedPubkey: session.value.pubkey });
    }

    return {
        session,
        loginWithNsec,
        loginWithNip07,
        loginWithBunker,
        startNostrConnect,
        cancelNostrConnect,
        loginWithNosskey,
        restore,
        unlockWithPassword,
        unlockWithPasskey,
        logout,
        createAuthService,
        isNip07Available: () => nip07.isAvailable(),
    };
}

export type LoginClient = ReturnType<typeof createLoginClient>;
