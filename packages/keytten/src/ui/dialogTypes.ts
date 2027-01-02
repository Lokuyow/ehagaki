import type { LoginResult, LoginSession } from "keytten-core/loginSession";
import type { Nip07AuthService } from "keytten-core/nip07AuthService";
import type { KeyttenMethod } from "../createKeytten";
import type { KeyttenLocale, Messages } from "../i18n";
import type { KeyttenProfile } from "../profile";
import type { SavedKeyMode } from "../savedKeyMode";

/** A saved key that waits for its password or passkey. */
export interface LockedAccount {
    pubkey: string;
    unlock: "password" | "passkey";
}

/** Whom the account button stands for. */
export interface ButtonAccount {
    pubkey: string;
    /** The saved key waits for an unlock. */
    locked: boolean;
}

/** What led from the login back to the account screen: the user, or a dialog that could not be loaded. */
export type ReturnReason = "back" | "failed";

export interface DialogProps {
    methods: readonly KeyttenMethod[];
    messages: Messages;
    locale: KeyttenLocale;
    allowPlainStorage: boolean;
    /** Whether to start at a new account, unless a saved key has to be dealt with first. */
    createsAccount: boolean;
    /** Resolves once the last login was checked, with the saved key to unlock, if any. */
    ready: Promise<LockedAccount | null>;
    core: LoginSession;
    /** Whether each login adds an account to those on this device. */
    multipleAccounts: boolean;
    /** With one account: whether this device keeps a secret key that another login would remove. */
    hasSavedKey: () => boolean;
    /** How this device keeps an account's secret key now. */
    savedKeyMode: (pubkey: string) => SavedKeyMode;
    loadProfile: (pubkey: string) => Promise<KeyttenProfile>;
    nip07: Pick<Nip07AuthService, "isAvailable" | "waitForExtension"> | null;
    nosskeySupported: boolean;
    /** The relays offered in a nostrconnect:// URI. */
    nostrConnectRelays: readonly string[];
    passkeySupported: Promise<boolean>;
    /** Says how to ask before a login removes the account's saved secret key, while the dialog is shown. */
    setKeyQuestion: (ask: ((pubkey: string) => Promise<boolean>) | null) => void;
    /** Logs the account out and removes what is saved for it. */
    onRemove: (pubkey: string) => void;
    /** An account made here is logged in. From then on, closing the dialog gives that login's result. */
    onCreated: (pubkey: string) => void;
    /** Publishes the name and the relays of the account made here. Null when keytten is not to do so. */
    publish: ((name: string) => Promise<void>) | null;
    /** Goes back to the account screen, which led here. Null when nothing did. */
    onBackToAccount: (() => void) | null;
    /** Called once, with the login's result or `cancelled` when the user closes the dialog. */
    onFinish: (result: LoginResult) => void;
}

export interface DialogHandle {
    destroy(): void;
}
