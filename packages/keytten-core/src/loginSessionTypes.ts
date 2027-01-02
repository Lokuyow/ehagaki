import type { Event, EventTemplate } from "nostr-tools";
import type { KeyStorage } from "./keyStorage";
import type { LoginLogger } from "./logger";
import type { Nip07AuthResult } from "./nip07Types";
import type { Nip44Cipher } from "./nip44";
import type { Nip46Service } from "./nip46Service";
import type { Nip49Codec } from "./nip49";
import type { SavedSecretKeyProof } from "./openSecretKey";
import type { PasskeyUnlock } from "./passkeyUnlock";
import type { LoginSessionMethod, SavedLoginSession } from "./savedLogin";
import type { SessionAuthSnapshot } from "./session";
import type { SessionSignerCandidate } from "./sessionSigner";
import type { LoginStorageKeys } from "./storageKeys";

/** The shapes `createLoginSession` takes and gives. `loginSession` exports them. */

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

/**
 * `error` is a code for the client to word. `cause` is what was thrown, if
 * anything was; it is for logs, not for the screen, since it can hold a remote
 * signer's own text.
 */
export type LoginFailure = { ok: false; error: string; cause?: unknown };
export type LoginResult = { ok: true; pubkey: string } | LoginFailure;

/** What `changeSecretKeyStorage` needs, as the key is saved now and is to be saved. */
export interface SecretKeyStorageChange extends SavedSecretKeyProof {
    /** The new password, to encrypt with. */
    password?: string;
}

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
 * services' modules: Nosskey's loads the optional peer `nosskey-iframe`, and a
 * client without it still type-checks the layer.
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
        /** The same signer, whose open approval goes away once the signal is aborted. Without it, only the waiting ends. */
        withSignal?(signal: AbortSignal): Omit<ReturnType<NosskeyPort["signer"]>, "withSignal">;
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
     * Enables view-only logins with a public key (`loginWithNpub`). They
     * prove nothing: anyone can enter any public key.
     */
    npub?: boolean;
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
