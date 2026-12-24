import type { LoginResult, LoginSession } from "keytten-core/loginSession";
import type { Nip07AuthService } from "keytten-core/nip07AuthService";
import type { KeyttenMethod } from "../createKeytten";
import type { KeyttenLocale, Messages } from "../i18n";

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

export interface DialogProps {
    methods: readonly KeyttenMethod[];
    messages: Messages;
    locale: KeyttenLocale;
    allowPlainStorage: boolean;
    /** Resolves once the last login was checked, with the saved key to unlock, if any. */
    ready: Promise<LockedAccount | null>;
    core: LoginSession;
    /** Whether this device keeps a secret key that another login would remove. */
    hasSavedKey: () => boolean;
    nip07: Pick<Nip07AuthService, "isAvailable" | "waitForExtension"> | null;
    nosskeySupported: boolean;
    /** The relays offered in a nostrconnect:// URI. */
    nostrConnectRelays: readonly string[];
    isPasskeySupported: () => Promise<boolean>;
    /** Signs out and removes the saved key that waits for an unlock. */
    onLogout: () => void;
    /** Called once, with the login's result or `cancelled` when the user closes the dialog. */
    onFinish: (result: LoginResult) => void;
}

export interface DialogHandle {
    destroy(): void;
}
