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
import { NostrAuthService, type NostrAuthContext } from "@ehagaki/nostr-login-core/nostrAuthService";
import {
    parsePasskeyUnlockRecord,
    serializePasskeyUnlockRecord,
    type PasskeyUnlock,
    type PasskeyUnlockRecord,
} from "@ehagaki/nostr-login-core/passkeyUnlock";
import { readSessionSecretKey } from "@ehagaki/nostr-login-core/sessionSecretKey";
import { getNsecStorageKey, getPasskeyUnlockStorageKey } from "@ehagaki/nostr-login-core/storageKeys";
import { createSecretKeySigner } from "./secretKeySigner";
import { SessionStore } from "./session";

/** How an nsec is kept on this device. */
export type SecretKeyStorage = "plain" | "encrypted" | "passkey" | "none";

export type LoginResult = { ok: true; pubkey: string } | { ok: false; error: string };

/** What the last reload left: nothing, a session, or a saved key that waits to be unlocked. */
export type RestoreResult =
    | { status: "signed-out" }
    | { status: "restored"; pubkey: string }
    | { status: "locked"; pubkey: string; unlock: "password" | "passkey" }
    | { status: "failed"; error: string };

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
    const { storage, nip49Codec, passkeyUnlock } = options;
    const session = new SessionStore(storage);
    let memoryKey: string | null = null;
    const keyStorage = new KeyStorage(storage, options.console, {
        get value() { return memoryKey; },
        set: (value: string | null) => { memoryKey = value; },
    });
    const nip07 = new Nip07AuthService(options.nip07Host, options.console);
    let pending: PendingUnlock | null = null;

    const authContext: NostrAuthContext = {
        authState: session,
        signerProviders: {
            nip07: () => (nip07.isAvailable() ? nip07 : null),
            // Not offered here; the package still asks for every method.
            nip46: () => null,
            parentClient: () => null,
            nosskey: () => null,
            getSecretKey: (pubkey) => readSessionSecretKey(keyStorage, pubkey),
            createSecretKeySigner,
        },
    };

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
        keyStorage.setCurrentSecretKey(nsec);
        pending = null;
        session.signIn("nsec", pubkey);
        return { ok: true, pubkey };
    }

    async function loginWithNsec(input: string, mode: SecretKeyStorage, password = ""): Promise<LoginResult> {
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
                    return { ok: false, error: error instanceof Nip49Error ? error.code : "codec-failed" };
                }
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
                if (!registered.ok) return { ok: false, error: registered.error };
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
        if (!nip07.isAvailable() && !(await nip07.waitForExtension(options.nip07WaitMs ?? 3000))) {
            return { ok: false, error: "nip07_not_available" };
        }
        const result = await nip07.authenticate();
        if (!result.success || !result.pubkeyHex) return { ok: false, error: result.error ?? "nip07_auth_error" };
        // An nsec from an earlier login must not stay in memory.
        keyStorage.setCurrentSecretKey(null);
        pending = null;
        session.signIn("nip07", result.pubkeyHex);
        return { ok: true, pubkey: result.pubkeyHex };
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

    /** Signs out and removes the account's saved key from this device. */
    function logout(): void {
        const saved = session.readSaved();
        const pubkey = session.value.pubkey || pending?.pubkey || saved?.pubkey;
        if (pubkey && (session.value.type === "nsec" || pending || saved?.method === "nsec")) {
            forgetSavedKey(pubkey);
        }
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
        restore,
        unlockWithPassword,
        unlockWithPasskey,
        logout,
        createAuthService,
        isNip07Available: () => nip07.isAvailable(),
    };
}

export type LoginClient = ReturnType<typeof createLoginClient>;
