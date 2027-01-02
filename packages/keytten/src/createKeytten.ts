import type { Event, EventTemplate } from "nostr-tools";
import { createStorageLoginAccountRecord } from "keytten-core/loginAccounts";
import type { LoginLogger } from "keytten-core/logger";
import {
    createLoginSession,
    createStorageLoginSessionRecord,
    type LoginResult,
    type LoginSession,
    type RestoreResult,
} from "keytten-core/loginSession";
import { Nip07AuthService } from "keytten-core/nip07AuthService";
import { Nip44Error, type Nip44Cipher } from "keytten-core/nip44";
import { createBrowserClientKeyProtection } from "keytten-core/nip46/clientKeyProtection";
import { NIP46_DEFAULT_NOSTRCONNECT_RELAYS } from "keytten-core/nip46/constants";
import { sanitizeNip46NostrConnectRelays } from "keytten-core/nip46/relayUrls";
import { Nip46Service } from "keytten-core/nip46Service";
import { createInlineNip49Codec } from "keytten-core/nip49";
import { awaitUnlessAborted, type SessionBoundSigner } from "keytten-core/nostrAuthService";
import { createPasskeyUnlock } from "keytten-core/passkeyUnlock";
import type { SessionAuthSnapshot } from "keytten-core/session";
import { isSameLogin } from "keytten-core/sessionLiveness";
import { cleanAccountName } from "./accountName";
import { readAccountButton, type AccountButtonPlace, type KeyttenAccountButton, type KeyttenButtonPosition } from "./accountButton";
import { detectLocale, LOCALES, type KeyttenLocale } from "./i18n";
import { createDestroyedError, KeyttenError, toKeyttenError } from "./keyttenError";
import { createLive } from "./live";
import { createKeyttenNames } from "./names";
import { createKeyttenNosskey, isNosskeySupported } from "./nosskey";
import { loadProfile, type GetKeyttenProfile, type KeyttenProfile } from "./profile";
import { createRelayProfiles, DEFAULT_PROFILE_RELAYS, RECENT_MS } from "./relayProfiles";
import { readRelays } from "./relays";
import { createSavedKeyModes } from "./savedKeyMode";
import { hasHexKey, hasSecretKey } from "./secretKeyText";
import { createSignerApprovals } from "./signerApproval";
import { THEMES, type KeyttenTheme } from "./themes";
import type { ButtonAccount, DialogHandle, LockedAccount, ReturnReason } from "./ui/dialogTypes";
import type { AccountHandle } from "./ui/mountAccount";
import type { AccountButtonHandle } from "./ui/mountAccountButton";
import { createLook } from "./ui/theme";
import { installWindowNostr } from "./windowNostr";

export type { KeyttenAccountButton, KeyttenButtonPosition } from "./accountButton";
export type { KeyttenLocale } from "./i18n";
export type { KeyttenTheme } from "./themes";

/** The login methods the dialog can offer. */
export type KeyttenMethod = "nip07" | "nosskey" | "nip46" | "nsec" | "npub";

/** Each is `#rgb` or `#rrggbb`. Default: keytten's own. */
export interface KeyttenColorPair {
    background?: string;
    accent?: string;
}

export interface KeyttenColors extends KeyttenColorPair {
    /** What is different in the dark theme. Default: nothing. */
    dark?: KeyttenColorPair;
}

export interface KeyttenOptions {
    /** The client's name, for the remote signer and the passkey manager. */
    appName: string;
    /**
     * The methods to offer, in the order to show them. Default: every one
     * that can sign. `"npub"` is view-only: the user enters any public key,
     * so it proves nothing about who they are, and `signEvent` and `nip44`
     * reject with `read_only`.
     */
    methods?: readonly KeyttenMethod[];
    /**
     * Keeps every account the user logs in with on this device until its
     * logout, and lets them switch. Each tab has its own current account.
     * `false` is one account at a time: logging in with another one removes
     * what is saved for the one before. Default: true.
     */
    multipleAccounts?: boolean;
    /**
     * What every name of saved data starts with. Default: `"keytten:"`. Give
     * each client its own when several share an origin. Changing it later
     * loses the saved logins.
     */
    storagePrefix?: string;
    /**
     * What to ask a remote signer (NIP-46) for besides the public key, such as
     * `"sign_event:1"`, `"nip44_encrypt"` or `"nip44_decrypt"`. Default:
     * nothing, so the signer asks about each request. It is asked for at
     * login, so a login from before a change keeps what it was given.
     */
    permissions?: readonly string[];
    /** The relays to meet a remote signer on: `wss://`, or `ws://` on this device. Default: a few public ones. */
    signerRelays?: readonly string[];
    /**
     * Also answers at `window.nostr` (NIP-07), for code that expects an
     * extension there: the public key and signatures, not encryption. A call
     * while signed out shows the dialog. With an nsec login, any script in
     * the page can then sign without asking. Default: false.
     */
    windowNostr?: boolean;
    /** Default: the browser's language. `setLocale` changes it later. */
    locale?: KeyttenLocale;
    /** Default: `"auto"`, the system's setting. `setTheme` changes it later. */
    theme?: KeyttenTheme;
    /**
     * The background and the accent color (buttons and links) of the screens
     * and the button. The other colors are worked out from the two so that
     * every text can be read. The page's `--keytten-*` CSS properties win.
     */
    colors?: KeyttenColors;
    /** Also offers to save an nsec without encryption. Default: false. */
    allowPlainStorage?: boolean;
    /**
     * Shows a button while signed in or locked, which opens the account
     * screen, and brings back the last login by itself: in a corner of the
     * page, where `true` is `"bottom-right"`, or with `{ target }` in an
     * element of the page. Default: false.
     */
    accountButton?: boolean | KeyttenButtonPosition | KeyttenAccountButton;
    /**
     * The relays to read the name and picture of the account from (kind 0),
     * once it is signed in and a screen or the button shows it: `wss://`, or
     * `ws://` on this device. They learn its public key. `false` asks none
     * and shows the npub. None is asked with `getProfile`. A new account that
     * the user chooses to publish also goes to them, with `getProfile` too:
     * see `publishNewAccount`. Default: five public ones that collect
     * profiles.
     */
    profileRelays?: readonly string[] | false;
    /**
     * The name and picture for the accounts on the screens and the button, from wherever the page
     * keeps them. With it, keytten asks no relay for them, but still publishes
     * a new account to `profileRelays` when the user chooses to.
     */
    getProfile?: GetKeyttenProfile;
    /**
     * Whether an account made in the dialog can publish a name (kind 0) and
     * its relays (kind 10002) there. The user is asked first, and may leave
     * it. `true` takes four relays at random from a list of public ones, for
     * a Japanese browser two of them in Japan; a list gives the account
     * those relays instead (`wss://`, or `ws://` on this device). Both events
     * go to these and to `profileRelays`, unless that is `false`. A login
     * with a key from before never publishes anything. Default: `true`, but
     * `false` with `onAccountCreated`, where a page may publish them itself.
     */
    publishNewAccount?: boolean | readonly string[];
    /**
     * Called once a login with an account made in the dialog is done and the
     * dialog is closed. Without `publishNewAccount`, keytten publishes
     * nothing then, so the page can ask for a name and publish the first
     * profile with `signEvent`.
     */
    onAccountCreated?: (pubkey: string) => void;
    /** Default: the browser's `console`. */
    logger?: LoginLogger;
}

/** Who is signed in. Each change is a new object. */
export interface KeyttenSession {
    readonly isAuthenticated: boolean;
    /** Empty while signed out. */
    readonly pubkey: string;
    /** Null while signed out. */
    readonly method: KeyttenMethod | null;
    /** Whether there is a key to sign and encrypt with: false for a view-only login, and while signed out. */
    readonly canSign: boolean;
}

export interface KeyttenSessionState {
    readonly value: KeyttenSession;
    /** Calls the listener now and on every change; returns the unsubscribe. */
    subscribe(listener: (session: KeyttenSession) => void): () => void;
}

/** An account on this device. */
export interface KeyttenAccount {
    readonly pubkey: string;
    readonly method: KeyttenMethod;
    /** Whether it is the one signed in here. */
    readonly current: boolean;
    /** Whether the user can come back to it. False for the current one when its nsec is not saved. */
    readonly kept: boolean;
}

export interface KeyttenAccounts {
    readonly value: readonly KeyttenAccount[];
    /** Calls the listener now and whenever the accounts change, also in another tab; returns the unsubscribe. */
    subscribe(listener: (accounts: readonly KeyttenAccount[]) => void): () => void;
}

/** What `open` is to show. */
export interface KeyttenOpenOptions {
    /**
     * `"createAccount"` starts at making a new account, for a page that
     * newcomers come to. Going back from there leads to the login. It shows
     * what `open()` does instead while a saved key waits for its unlock, when
     * the new account would remove a saved key (`multipleAccounts: false`),
     * and without `"nsec"` in `methods`.
     */
    startWith?: "createAccount";
}

/** How `signEvent` is to sign. */
export interface KeyttenSignOptions {
    /**
     * Gives the signature up: the call rejects with an `AbortError`, and the
     * approval that Nosskey or a remote signer shows in the page goes away. What
     * an extension or a signer app shows itself stays, and its answer is
     * dropped.
     */
    signal?: AbortSignal;
}

export interface Keytten {
    /** The current session. */
    readonly session: KeyttenSessionState;
    /** The accounts on this device. A saved key that waits for an unlock is among them, and not `current`. */
    readonly accounts: KeyttenAccounts;
    /** Brings back the last login without showing anything. Later calls give the first call's result. */
    restore(): Promise<RestoreResult>;
    /**
     * Shows the login dialog, or the unlock screen when a saved key waits for
     * one. Closing it gives `{ ok: false, error: "cancelled" }`. While it is
     * open, further calls give the same promise.
     */
    open(): Promise<LoginResult>;
    // Apart from the one above, so that `open` itself can still be an event listener.
    open(options: KeyttenOpenOptions): Promise<LoginResult>;
    /**
     * Shows the account: who is signed in, a logout, and the other accounts
     * to switch to or a login with another one. When signed out or locked it
     * shows what `open` does. Resolves when the user is done; `session` tells
     * what changed.
     */
    openAccount(): Promise<void>;
    /**
     * Switches to one of `accounts`, in place of any dialog that is open. It
     * shows the unlock screen when the account's key is locked. Until it
     * succeeds, the current account stays signed in. `identity_mismatch`
     * means that the extension or Nosskey has another account chosen.
     */
    switchAccount(pubkey: string): Promise<LoginResult>;
    /**
     * Logs one of `accounts` out: removes what this device keeps for it,
     * without asking. The other accounts stay.
     */
    removeAccount(pubkey: string): void;
    /** Closes the dialog as if the user had. */
    close(): void;
    /** The session's public key; rejects when signed out. */
    getPublicKey(): Promise<string>;
    /** Signs with the session's account; rejects with `not_logged_in` when signed out, and with `read_only` for a view-only login. */
    signEvent(event: EventTemplate): Promise<Event>;
    // Apart from the one above, so that `signEvent` itself can still be a callback, as in `map`.
    signEvent(event: EventTemplate, options: KeyttenSignOptions): Promise<Event>;
    /**
     * Encrypts and decrypts (NIP-44) with the session's account. The first
     * argument is the other side's public key in hex; it may be the account's
     * own. Rejects as `signEvent` does, and with `nip44_unsupported` when the
     * extension cannot encrypt.
     */
    readonly nip44: Nip44Cipher;
    /** Signs out and removes what this device keeps for the account. Another one does not take its place. */
    logout(): void;
    /**
     * Changes the language of the screens and the button, also of what is
     * shown now, where everything typed stays.
     */
    setLocale(locale: KeyttenLocale): void;
    /** Changes the theme, as `setLocale` does the language. */
    setTheme(theme: KeyttenTheme): void;
    /** Closes the dialog and stops using the page. The saved login stays. */
    destroy(): void;
    /** The session layer of `keytten-core`, for what this object does not cover. */
    readonly core: LoginSession;
}

const DEFAULT_METHODS: readonly KeyttenMethod[] = ["nip07", "nosskey", "nip46", "nsec"];
/** With the view-only one, which a page has to ask for: it must be ready for an account that cannot sign. */
const METHODS: readonly KeyttenMethod[] = [...DEFAULT_METHODS, "npub"];
/** How long to wait before the button's code is loaded again, after each failure in turn. */
const BUTTON_RETRY_MS: readonly number[] = [2_000, 10_000, 60_000];
/** How long the account screen waits for the login dialog to have more to show than that it waits. */
const HAND_OVER_MS = 500;

/** An `open` that has not ended yet. */
interface OpenCall {
    promise: Promise<LoginResult>;
    finish: (result: LoginResult) => void;
    /** Whether it was opened from the account screen, to log in with another account. */
    isAdding: boolean;
    /** The account made in the dialog, once it is logged in. */
    created: string | null;
}

/** An `openAccount` that has not ended yet. */
interface AccountCall {
    promise: Promise<void>;
    closed: boolean;
    /** Ends the account screen, while it is shown. It stays on the page when another screen is about to take its place. */
    hide: ((isReplaced: boolean) => void) | null;
    screen: AccountHandle | null;
    /** Why the login with another account led back to the account screen, if it did. */
    returned: ReturnReason | null;
}

function toKeyttenSession({ isAuthenticated, pubkey, type }: SessionAuthSnapshot): KeyttenSession {
    return {
        isAuthenticated,
        pubkey,
        // Of the core's methods, keytten sets up only its own.
        method: isAuthenticated ? type as KeyttenMethod : null,
        canSign: isAuthenticated && type !== "npub",
    };
}

function checkTheme(theme: KeyttenTheme): void {
    if (!THEMES.includes(theme)) throw new TypeError(`theme must be one of ${THEMES.join(", ")}`);
}

/** Creates the login for a page. Call it in the browser, once per page. */
export function createKeytten(options: KeyttenOptions): Keytten {
    const appName = options.appName?.trim();
    if (!appName) throw new TypeError("createKeytten needs an appName");
    const methods = [...new Set(options.methods ?? DEFAULT_METHODS)];
    const unknown = methods.find((method) => !METHODS.includes(method));
    if (unknown !== undefined) throw new TypeError(`createKeytten does not know the method "${unknown}"`);
    if (options.getProfile !== undefined && typeof options.getProfile !== "function") {
        throw new TypeError("createKeytten needs a function in getProfile");
    }
    if (options.onAccountCreated !== undefined && typeof options.onAccountCreated !== "function") {
        throw new TypeError("createKeytten needs a function in onAccountCreated");
    }
    checkTheme(options.theme ?? "auto");
    const buttonPlace = readAccountButton(options.accountButton);
    const { publishNewAccount = options.onAccountCreated === undefined } = options;
    if (typeof publishNewAccount !== "boolean" && !Array.isArray(publishNewAccount)) {
        throw new TypeError("publishNewAccount must be true, false or a list of relays");
    }
    const newAccountRelays = typeof publishNewAccount === "boolean" ? null : readRelays(publishNewAccount);
    if (newAccountRelays?.length === 0) throw new TypeError("createKeytten needs at least one usable relay (wss://) in publishNewAccount");
    if (methods.length === 0) throw new TypeError("createKeytten needs at least one method");

    // Its name until 0.5: without this, the default relays would be used in silence.
    if ((options as { relays?: unknown }).relays !== undefined) throw new TypeError("the option relays is now signerRelays");
    const nostrConnectRelays = sanitizeNip46NostrConnectRelays([...options.signerRelays ?? NIP46_DEFAULT_NOSTRCONNECT_RELAYS]);
    if (nostrConnectRelays.length === 0) throw new TypeError("createKeytten needs at least one usable relay (wss://) in signerRelays");
    const { getProfile, profileRelays = DEFAULT_PROFILE_RELAYS } = options;
    if (profileRelays !== false && !Array.isArray(profileRelays)) throw new TypeError("profileRelays must be a list of relays, or false");
    const usableProfileRelays = profileRelays ? readRelays(profileRelays) : [];
    if (profileRelays && usableProfileRelays.length === 0) {
        throw new TypeError("createKeytten needs at least one usable relay (wss://) in profileRelays, or false");
    }

    const look = createLook(options.theme ?? "auto", options.colors);

    const logger = options.logger ?? globalThis.console;
    const names = createKeyttenNames(options.storagePrefix);
    const locale = createLive(options.locale ?? detectLocale(navigator.language));
    const multipleAccounts = options.multipleAccounts ?? true;

    const nosskey = methods.includes("nosskey") ? createKeyttenNosskey({ locale, look, logger }) : null;
    const signerApprovals = methods.includes("nip46") ? createSignerApprovals({ locale, look, logger }) : null;
    const nip46 = signerApprovals
        ? new Nip46Service({
            clientMetadata: { name: appName, url: location.origin },
            // Every login reads the public key, so a client cannot leave it out.
            permissions: ["get_public_key", ...options.permissions ?? []],
            onApprovalNeeded: signerApprovals.ask,
            // A saved session keeps the client key sealed with a key that stays in this browser.
            clientKeyProtection: createBrowserClientKeyProtection(names.nip46ClientKeyProtection),
            storageKeys: names.storageKeys,
            logger,
        })
        : null;
    // After the options were checked, so a refused one leaves the page as it was.
    const windowNostr = options.windowNostr
        ? installWindowNostr(window, {
            async getPublicKey() {
                await connect();
                return getPublicKey();
            },
            async signEvent(event) {
                await connect();
                return signEvent(event);
            },
        })
        : null;
    const nip07 = methods.includes("nip07")
        ? new Nip07AuthService(windowNostr?.extensionHost ?? window, logger)
        : null;
    const nip49Codec = createInlineNip49Codec();
    const passkeyUnlock = createPasskeyUnlock({
        credentials: navigator.credentials,
        crypto,
        publicKeyCredential: typeof PublicKeyCredential === "undefined" ? undefined : PublicKeyCredential,
        isSecureContext,
        rpId: location.hostname,
        rpName: appName,
        hkdfInfo: names.passkeyHkdfInfo,
    });
    /** Asks before a login removes the account's saved key, while the login dialog is shown. */
    let keyQuestion: ((pubkey: string) => Promise<boolean>) | null = null;
    const core = createLoginSession({
        storage: localStorage,
        storageKeys: names.storageKeys,
        logger,
        ...(methods.includes("nsec") ? { nsec: { nip49Codec, passkeyUnlock } } : {}),
        ...(nip07 ? { nip07: { service: nip07 } } : {}),
        ...(nip46 ? { nip46 } : {}),
        ...(nosskey ? { nosskey: nosskey.port } : {}),
        npub: methods.includes("npub"),
        ...(multipleAccounts
            ? {
                record: createStorageLoginAccountRecord({
                    storage: localStorage,
                    sessionKey: names.session,
                    accountsKey: names.accounts,
                    tab: { storage: sessionStorage, key: names.tabAccount },
                    events: window,
                }),
                // A login that the page starts through `core` is not asked about.
                confirmKeyRemoval: (pubkey: string) => keyQuestion?.(pubkey) ?? true,
            }
            // With one account, the dialog says up front that a login removes the saved key.
            : { record: createStorageLoginSessionRecord(localStorage, names.session), forgetPreviousAccount: true }),
    });

    const savedKeyMode = createSavedKeyModes(localStorage, names.storageKeys, logger);

    let destroyed = false;
    /** The saved key waiting for an unlock, until any login or logout. */
    let locked: LockedAccount | null = null;
    let restoring: Promise<RestoreResult> | null = null;
    let restored = false;
    let opened: OpenCall | null = null;
    /** What a new account is publishing, also after its dialog was closed. */
    let publishing: { pubkey: string; abort: AbortController } | null = null;
    let account: AccountCall | null = null;
    /** The screen before, until another one takes its place: without it, the page behind would flash up. */
    let outgoing: DialogHandle | null = null;
    /** What was found last about the account of the screen and the button, to show at once the next time. */
    let known: { pubkey: string; profile: KeyttenProfile } | null = null;
    let button: AccountButtonHandle | null = null;
    let buttonRequested = false;
    let buttonFailures = 0;
    let buttonRetry: ReturnType<typeof setTimeout> | undefined;

    /** Names and pictures from relays, when the page does not give them. */
    const relayProfiles = getProfile || usableProfileRelays.length === 0 ? null : createRelayProfiles({
        relays: usableProfileRelays,
        storage: localStorage,
        storageKey: names.profiles,
        accounts: () => core.accounts.value,
        current: () => core.session.value.isAuthenticated ? core.session.value.pubkey : null,
        onFound: showProfile,
    });
    if (!relayProfiles) {
        // What an earlier version of the page may have found.
        try {
            localStorage.removeItem(names.profiles);
        } catch {
            // Blocked, so there is nothing.
        }
    }

    /** One object for each session of the core, which also makes one for each change. */
    let lastSession: { from: SessionAuthSnapshot; session: KeyttenSession } | null = null;
    const session: KeyttenSessionState = {
        get value() {
            const from = core.session.value;
            if (lastSession?.from !== from) lastSession = { from, session: toKeyttenSession(from) };
            return lastSession.session;
        },
        subscribe: (listener) => core.session.subscribe(() => listener(session.value)),
    };

    const accountListeners = new Map<(accounts: readonly KeyttenAccount[]) => void, string>();
    const accounts: KeyttenAccounts = {
        get value() { return readAccounts(); },
        subscribe(listener) {
            const value = readAccounts();
            accountListeners.set(listener, JSON.stringify(value));
            listener(value);
            return () => { accountListeners.delete(listener); };
        },
    };

    function readAccounts(): KeyttenAccount[] {
        const session = core.session.value;
        return core.accounts.value.map(({ pubkey, method, kept }) => ({
            pubkey, method, current: session.isAuthenticated && session.pubkey === pubkey, kept,
        }));
    }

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

    const unsubscribeAccounts = core.accounts.subscribe(() => {
        relayProfiles?.update();
        notifyAccounts();
    });
    const unsubscribe = core.session.subscribe(() => {
        // Any login or logout, also one through `core`, ends the wait for an unlock.
        locked = null;
        // The account shown is no longer the session's, also after its own logout.
        // Nor is the login dialog wanted that it asked for, and that is about to load or still loads.
        if (account?.hide || outgoing) closeAccount();
        if (outgoing && opened?.isAdding) close();
        removeOutgoing();
        if (known?.pubkey !== buttonAccount()?.pubkey) known = null;
        updateButton();
        relayProfiles?.update();
        const { isAuthenticated, pubkey } = core.session.value;
        const isSignedIn = (account: string): boolean => isAuthenticated && pubkey === account;
        // Logged out or replaced elsewhere, so there is nothing left to publish for.
        if (publishing && !isSignedIn(publishing.pubkey)) publishing.abort.abort();
        if (opened?.created && !isSignedIn(opened.created)) close();
        // The button itself asks only when it shows someone else than before, so not after an unlock.
        if (button && isAuthenticated && relayProfiles) button.follow(pubkey, relayProfiles.load(pubkey));
        // A switch between two accounts changes who is current, not the list.
        notifyAccounts();
    });

    function restore(): Promise<RestoreResult> {
        restoring ??= restoreOnce().finally(() => {
            restored = true;
        });
        return restoring;
    }

    async function restoreOnce(): Promise<RestoreResult> {
        // The client logged in through `core` already; restoring would replace that session.
        const { isAuthenticated, pubkey } = core.session.value;
        if (isAuthenticated) return { status: "restored", pubkey };
        const result = await core.restore();
        if (result.status === "locked") {
            locked = { pubkey: result.pubkey, unlock: result.unlock };
            updateButton();
        }
        return result;
    }

    /** A page may pass `open` as a listener, so what comes in can also be an event. */
    function open(options?: KeyttenOpenOptions): Promise<LoginResult> {
        return openDialog(null, null, options?.startWith === "createAccount");
    }

    /** The next screen is there, or none comes. */
    function removeOutgoing(): void {
        const screen = outgoing;
        outgoing = null;
        screen?.destroy();
    }

    /**
     * Shows the login dialog, or the unlock screen of the account to switch to.
     * With `from`, which must be the current `account`, the user can go back to
     * its screen; `from.returned` then says so. `createsAccount` starts at a new
     * account where that is possible and no saved key is in question.
     */
    function openDialog(switching: LockedAccount | null, from: AccountCall | null = null, createsAccount = false): Promise<LoginResult> {
        if (destroyed) return Promise.reject(createDestroyedError());
        if (opened) return opened.promise;
        // One dialog at a time.
        if (from) account = null;
        else closeAccount(true);

        let handle: DialogHandle | null = null;
        let settle!: (result: LoginResult) => void;
        let fail!: (error: unknown) => void;
        const promise = new Promise<LoginResult>((resolve, reject) => {
            settle = resolve;
            fail = reject;
        });
        const passkeySupported = passkeyUnlock.isSupported().catch(() => false);
        const current: OpenCall = {
            promise,
            isAdding: from !== null,
            created: null,
            finish(result) {
                if (opened !== current) return;
                opened = null;
                const { isAuthenticated, pubkey } = core.session.value;
                // Its login was done before the dialog was closed.
                const isCreated = isAuthenticated && pubkey === current.created;
                if (isCreated) result = { ok: true, pubkey };
                // Closing the dialog gives up a login still running behind it,
                // but not the restore, which others may be waiting for.
                if (!result.ok && restored) core.cancelLogin();
                if (from?.returned) {
                    account = from;
                    // A dialog that could not be loaded leaves the account screen there.
                    outgoing ??= handle;
                } else {
                    removeOutgoing();
                    handle?.destroy();
                }
                settle(result);
                if (isCreated) reportNewAccount(pubkey);
            },
        };
        opened = current;

        // A restore that ends signed in while the dialog waits for it answers the call.
        const wasSignedIn = core.session.value.isAuthenticated;
        const ready = restore().then((result) => {
            if (!wasSignedIn && result.status === "restored" && core.session.value.isAuthenticated) {
                current.finish({ ok: true, pubkey: core.session.value.pubkey });
            }
            return switching ?? locked;
        });
        import("./ui/mountDialog").then(async ({ mountDialog }) => {
            if (outgoing) {
                await Promise.race([
                    Promise.all([ready.catch(() => null), passkeySupported]),
                    new Promise((resolve) => { setTimeout(resolve, HAND_OVER_MS); }),
                ]);
            }
            // Closed while the dialog's code was loading.
            if (opened !== current) return;
            // In one go, so that the browser draws nothing in between.
            removeOutgoing();
            handle = mountDialog(look, locale, {
                methods,
                allowPlainStorage: options.allowPlainStorage ?? false,
                createsAccount,
                ready,
                core,
                multipleAccounts,
                hasSavedKey,
                savedKeyMode,
                loadProfile: findProfile,
                nip07,
                nosskeySupported: isNosskeySupported(),
                nostrConnectRelays,
                passkeySupported,
                setKeyQuestion: (ask) => { keyQuestion = ask; },
                onRemove: removeAccount,
                onCreated(pubkey) { current.created = pubkey; },
                publish: publishNewAccount === false ? null : async (name) => {
                    if (!current.created) throw new Error("no account was made here");
                    await publishCreated(current.created, name);
                },
                onBackToAccount: from && (() => {
                    from.returned = "back";
                    current.finish({ ok: false, error: "cancelled" });
                }),
                onFinish: current.finish,
            });
        }).catch((error: unknown) => {
            if (opened !== current) return;
            if (from) {
                logger.error("the login dialog could not be shown", error);
                from.returned = "failed";
                current.finish({ ok: false, error: "cancelled" });
                return;
            }
            opened = null;
            removeOutgoing();
            fail(error);
        });
        return promise;
    }

    /**
     * Publishes the name and the relays of an account that was made in the
     * dialog. Both replace whatever is there, so nothing else may call this.
     * It goes on when the dialog is closed, and ends with the login.
     */
    async function publishCreated(created: string, input: string): Promise<void> {
        // Before the name is made shorter, which would leave a part of a key.
        if (hasSecretKey(input) || hasHexKey(input)) throw new Error("the name is a key");
        const name = cleanAccountName(input);
        const { chooseRelays, publishAccount } = await import("./publishAccount");
        // Rejects unless that account is the one signed in, as its signer does later.
        const signer = await core.createAuthService().getEventSigner(created);
        if (destroyed) throw createDestroyedError();
        const mine = { pubkey: created, abort: new AbortController() };
        publishing?.abort.abort();
        publishing = mine;
        try {
            const profile = await publishAccount({
                name,
                relays: chooseRelays(newAccountRelays, detectLocale(navigator.language) === "ja"),
                collectors: usableProfileRelays,
                sign: (event) => signer.signEvent(event),
                signal: mine.abort.signal,
            });
            if (profile) relayProfiles?.add(profile);
        } finally {
            if (publishing === mine) publishing = null;
        }
    }

    /** An error in the page's own code must not look like a failed login. */
    function reportNewAccount(pubkey: string): void {
        try {
            options.onAccountCreated?.(pubkey);
        } catch (error) {
            logger.error("onAccountCreated failed", error);
        }
    }

    function openAccount(): Promise<void> {
        if (destroyed) return Promise.reject(createDestroyedError());
        if (account) return account.promise;
        const current: AccountCall = {
            closed: false,
            hide: null,
            screen: null,
            returned: null,
            promise: Promise.resolve().then(() => runAccount(current)).finally(() => {
                if (account === current) account = null;
            }),
        };
        account = current;
        return current.promise;
    }

    async function runAccount(current: AccountCall): Promise<void> {
        // Also closed by a `destroy` right after the call: nothing may start any more.
        if (current.closed) return;
        await restore();
        while (!current.closed) {
            if (opened || !core.session.value.isAuthenticated) {
                await open();
                return;
            }
            if (!await showAccount(current) || current.closed) return;
            current.returned = null;
            await openDialog(null, current);
            if (!current.returned) return;
        }
    }

    /** Shows the account that is signed in. True when the user wants to log in with another one. */
    async function showAccount(current: AccountCall): Promise<boolean> {
        const { mountAccount, createKeyExport } = await import("./ui/mountAccount").catch((error: unknown) => {
            removeOutgoing();
            throw error;
        });
        const session = core.session.value;
        if (current.closed || !session.isAuthenticated) return false;
        const profile = findProfile(session.pubkey, RECENT_MS);
        void profile.then((found) => {
            // The page may know more by now than when the button asked.
            button?.showProfile(session.pubkey, found);
        });
        return new Promise((resolve) => {
            removeOutgoing();
            const handle = mountAccount(look, locale, {
                core,
                multipleAccounts,
                method: session.type as KeyttenMethod,
                pubkey: session.pubkey,
                known: known?.pubkey === session.pubkey ? known.profile : {},
                profile,
                loadProfile: findProfile,
                savedKeyMode,
                keyExport: session.type === "nsec"
                    ? createKeyExport({
                        pubkey: session.pubkey,
                        storage: localStorage,
                        storageKeys: names.storageKeys,
                        nip49Codec,
                        passkeyUnlock,
                        logger,
                        isSignedIn: () => !destroyed && core.session.value === session,
                    })
                    : null,
                passkeySupported: passkeyUnlock.isSupported().catch(() => false),
                allowPlainStorage: options.allowPlainStorage ?? false,
                onRemove: removeAccount,
                returned: current.returned,
                onUseAnotherAccount: () => finish(true, true),
                // Also while the login dialog, which is to take its place, still loads.
                onClose: close,
            });
            current.screen = handle;
            current.hide = (isReplaced) => finish(false, isReplaced);

            function finish(useAnotherAccount: boolean, isReplaced: boolean): void {
                if (!current.hide) return;
                current.hide = current.screen = null;
                if (isReplaced) outgoing = handle;
                else handle.destroy();
                resolve(useAnotherAccount);
            }
        });
    }

    /** Forgets the call at once, so that the next `openAccount` shows the screen again. */
    function closeAccount(isReplaced = false): void {
        const current = account;
        if (!current) return;
        account = null;
        current.closed = true;
        current.hide?.(isReplaced);
    }

    async function findProfile(pubkey: string, maxAge?: number): Promise<KeyttenProfile> {
        const found = await (getProfile ? loadProfile(getProfile, pubkey, logger) : relayProfiles?.load(pubkey, maxAge)) ?? {};
        if (found.name || found.picture) remember(pubkey, found);
        return found;
    }

    /** Not for the other accounts of a list, nor for one that has left in the meantime. */
    function remember(pubkey: string, profile: KeyttenProfile): void {
        if (buttonAccount()?.pubkey === pubkey) known = { pubkey, profile };
    }

    /** A relay had a newer profile than what is shown. */
    function showProfile(pubkey: string, found: KeyttenProfile): void {
        remember(pubkey, found);
        button?.showProfile(pubkey, found);
        account?.screen?.showProfile(pubkey, found);
    }

    /** Whom the account button stands for now, if anyone. */
    function buttonAccount(): ButtonAccount | null {
        const { isAuthenticated, pubkey } = core.session.value;
        if (destroyed) return null;
        if (isAuthenticated) return { pubkey, locked: false };
        return locked && { pubkey: locked.pubkey, locked: true };
    }

    /** Brings the account button up to date. Its code is loaded for the first account. */
    function updateButton(): void {
        const shown = buttonAccount();
        button?.show(shown);
        if (!buttonPlace || !shown || buttonRequested) return;
        buttonRequested = true;
        mountButton(buttonPlace).catch((error: unknown) => {
            logger.error("the account button could not be shown", error);
        });
    }

    /** After a failed load: tries again in a while, or at the next login if that comes first. */
    function retryButton(): void {
        buttonRequested = false;
        clearTimeout(buttonRetry);
        const wait = BUTTON_RETRY_MS[buttonFailures++];
        if (wait !== undefined && !destroyed) buttonRetry = setTimeout(updateButton, wait);
    }

    async function mountButton({ position, target, showName }: AccountButtonPlace): Promise<void> {
        const { mountAccountButton } = await import("./ui/mountAccountButton").catch((error: unknown) => {
            retryButton();
            throw error;
        });
        // A script in the page's head gets here before there is a body for the corner.
        if (target === null && !document.body) {
            await new Promise((resolve) => { document.addEventListener("DOMContentLoaded", resolve, { once: true }); });
        }
        if (destroyed) return;
        button = mountAccountButton(look, locale, target, {
            position,
            showName,
            loadProfile: findProfile,
            onOpen: () => {
                openAccount().catch((error: unknown) => { logger.error("the account could not be shown", error); });
            },
        });
        // Whoever it is by now.
        button.show(buttonAccount());
    }

    function logout(): void {
        locked = null;
        core.logout();
    }

    async function switchAccount(pubkey: string): Promise<LoginResult> {
        if (destroyed) throw createDestroyedError();
        await restore();
        if (destroyed) return { ok: false, error: "cancelled" };
        // One dialog at a time, and closing one gives up what it was doing.
        close();
        const result = await core.switchAccount(pubkey);
        switch (result.status) {
            case "restored":
                return { ok: true, pubkey };
            case "locked":
                if (!destroyed && !opened) return openDialog({ pubkey, unlock: result.unlock });
                // A dialog opened meanwhile goes first.
                core.cancelLogin();
                return { ok: false, error: "cancelled" };
            case "failed":
                return { ok: false, error: result.error, cause: result.cause };
            default:
                return { ok: false, error: "cancelled" };
        }
    }

    function removeAccount(pubkey: string): void {
        if (locked?.pubkey === pubkey) locked = null;
        core.removeAccount(pubkey);
        updateButton();
    }

    /** Closes whatever is on the page, as if the user had. */
    function close(): void {
        closeAccount();
        opened?.finish({ ok: false, error: "cancelled" });
        removeOutgoing();
    }

    /** Whether a secret key is saved for the account that is signed in or locked. */
    function hasSavedKey(): boolean {
        const pubkey = locked?.pubkey ?? core.session.value.pubkey;
        const { secretKey, passkeyUnlock: passkeyRecord } = names.storageKeys;
        try {
            return pubkey !== "" && [secretKey(pubkey), passkeyRecord(pubkey)].some((key) => localStorage.getItem(key) !== null);
        } catch {
            // Blocked by now: there may be one.
            return true;
        }
    }

    /** Waits for the last login to come back; throws when signed out. */
    async function requireSession(): Promise<void> {
        await restore();
        if (destroyed) throw createDestroyedError();
        if (!core.session.value.isAuthenticated) throw new KeyttenError("not_logged_in");
    }

    async function getPublicKey(): Promise<string> {
        await requireSession();
        return core.session.value.pubkey;
    }

    /** As `requireSession`, for what needs a key. */
    async function withSigner<T>(run: (signer: SessionBoundSigner) => Promise<T>, signal?: AbortSignal): Promise<T> {
        await awaitUnlessAborted(requireSession(), signal);
        const started = core.session.value;
        if (started.type === "npub") throw new KeyttenError("read_only");
        try {
            return await run(await core.createAuthService(signal).getEventSigner());
        } catch (error) {
            const current = core.session.value;
            const ended = !current.isAuthenticated ? "not_logged_in" : isSameLogin(current, started) ? null : "session_changed";
            throw toKeyttenError(error, ended);
        }
    }

    /** As a callback of `map` it is also given a number. */
    function signEvent(event: EventTemplate, options?: KeyttenSignOptions): Promise<Event> {
        return withSigner((signer) => signer.signEvent(event), options?.signal);
    }

    function cipherOf({ nip44 }: SessionBoundSigner): Nip44Cipher {
        if (!nip44) throw new Nip44Error("unsupported");
        return nip44;
    }

    const nip44: Nip44Cipher = {
        encrypt: (pubkey, plaintext) => withSigner(async (signer) => cipherOf(signer).encrypt(pubkey, plaintext)),
        decrypt: (pubkey, payload) => withSigner(async (signer) => cipherOf(signer).decrypt(pubkey, payload)),
    };

    /** For a call at `window.nostr`: logs in first when signed out. Calls made together share one dialog. */
    async function connect(): Promise<void> {
        await restore();
        // When the user closes it, the call that follows rejects as signed out.
        if (!core.session.value.isAuthenticated) await open();
    }

    // A phone cuts the page's connections in the background, as when the user approves in a signer app on it.
    const onVisibilityChange = (): void => {
        if (document.visibilityState === "visible") core.renewConnection();
    };
    if (nip46) document.addEventListener("visibilitychange", onVisibilityChange);

    if (buttonPlace) {
        // A page that only creates this object would never get its button back after a reload.
        restore().catch((error: unknown) => { logger.error("the last login could not be restored", error); });
    }

    function setLocale(next: KeyttenLocale): void {
        if (!LOCALES.includes(next)) throw new TypeError(`locale must be one of ${LOCALES.join(", ")}`);
        locale.set(next);
    }

    function setTheme(next: KeyttenTheme): void {
        checkTheme(next);
        look.theme.set(next);
    }

    return {
        session,
        accounts,
        restore,
        open,
        openAccount,
        switchAccount,
        removeAccount,
        close,
        getPublicKey,
        signEvent,
        nip44,
        logout,
        setLocale,
        setTheme,
        destroy() {
            if (destroyed) return;
            close();
            destroyed = true;
            publishing?.abort.abort();
            // Also a restore, or what the page started through `core`.
            core.cancelLogin();
            unsubscribe();
            unsubscribeAccounts();
            core.stopWatching();
            document.removeEventListener("visibilitychange", onVisibilityChange);
            clearTimeout(buttonRetry);
            relayProfiles?.stop();
            button?.destroy();
            windowNostr?.uninstall();
            nosskey?.destroy();
            signerApprovals?.destroy();
            // Closes the connection to the signer; the saved session stays.
            void nip46?.disconnect();
        },
        core,
    };
}
