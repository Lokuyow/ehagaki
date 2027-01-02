import { derivePublicKeyFromNsec } from "keytten-core/keys";
import type { LoginResult } from "keytten-core/loginSession";
import { createInlineNip49Codec } from "keytten-core/nip49";
import { finalizeEvent, generateSecretKey, getPublicKey, nip44, verifyEvent, type EventTemplate } from "nostr-tools";
import { npubEncode, nsecEncode } from "nostr-tools/nip19";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { version } from "../package.json";
import { getMessages } from "../src/i18n";
import { createKeytten, KeyttenError, type Keytten, type KeyttenOptions, type KeyttenSession } from "../src";

const PASSWORD = "correct horse battery";
const NOTE: EventTemplate = { kind: 1, content: "hello", tags: [], created_at: 1_700_000_000 };
const CANCELLED = { ok: false, error: "cancelled" };

let created: Keytten[] = [];

function create(options: Partial<KeyttenOptions> = {}): Keytten {
    const keytten = createKeytten({ appName: "Test", locale: "en", methods: ["nsec"], profileRelays: false, ...options });
    created.push(keytten);
    return keytten;
}

function account() {
    const key = generateSecretKey();
    return { key, nsec: nsecEncode(key), pubkey: getPublicKey(key) };
}

const hosts = () => document.querySelectorAll<HTMLElement>("[data-keytten]");

/** The open dialog's element for the selector, once it is there. */
async function find<T extends HTMLElement = HTMLElement>(selector: string): Promise<T> {
    return vi.waitFor(() => {
        const found = hosts()[0]?.shadowRoot?.querySelector<T>(selector);
        if (!found) throw new Error(`${selector} is not shown`);
        return found;
        // The first dialog also waits for its code to be compiled.
    }, 10_000);
}

async function type(selector: string, value: string): Promise<void> {
    const input = await find<HTMLInputElement>(selector);
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
}

beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    // jsdom has neither of these.
    vi.stubGlobal("isSecureContext", true);
    HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
});

afterEach(() => {
    for (const keytten of created) keytten.destroy();
    created = [];
    delete (window as { nostr?: unknown }).nostr;
    vi.unstubAllGlobals();
    expect(hosts()).toHaveLength(0);
});

describe("createKeytten", () => {
    it("shows the button and the dialog in the site's colors", async () => {
        await create().core.loginWithNsec(account().nsec, "plain");
        const keytten = create({
            accountButton: true, colors: { background: "#fff8f0", accent: "#7a3fb5" }, getProfile: async () => null,
        });
        void keytten.openAccount();
        await vi.waitFor(() => expect(hosts()).toHaveLength(2), 10_000);
        for (const host of hosts()) {
            const css = host.shadowRoot!.querySelector("style")!.textContent;
            expect(css).toContain("--surface: var(--keytten-surface, #fff8f0);");
            expect(css).toContain("--accent: var(--keytten-accent, #7a3fb5);");
        }
        keytten.close();
    });

    it("gives the pictures in the dialog the shape of the button", async () => {
        await create().core.loginWithNsec(account().nsec, "plain");
        const keytten = create({ accountButton: true, getProfile: async () => null });
        void keytten.openAccount();
        await vi.waitFor(() => expect(hosts()).toHaveLength(2), 10_000);
        for (const host of hosts()) {
            const css = [...host.shadowRoot!.querySelectorAll("style")].map(({ textContent }) => textContent).join("");
            expect(css).toContain("border-radius: var(--keytten-button-radius, 50%)");
        }
        keytten.close();
    });

    it("refuses options it cannot work with", () => {
        expect(() => create({ appName: " " })).toThrow(TypeError);
        expect(() => create({ methods: [] })).toThrow(TypeError);
        expect(() => create({ methods: ["other" as "nsec"] })).toThrow(TypeError);
        expect(() => create({ storagePrefix: "" })).toThrow(TypeError);
        expect(() => create({ accountButton: "middle" as "top-left" })).toThrow(TypeError);
        expect(() => create({ accountButton: { target: "#" } })).toThrow(TypeError);
        expect(() => create({ getProfile: "x" as unknown as KeyttenOptions["getProfile"] })).toThrow(TypeError);
        expect(() => create({ onAccountCreated: "x" as unknown as KeyttenOptions["onAccountCreated"] })).toThrow(TypeError);
        expect(() => create({ signerRelays: ["ws://relay.example.com"] })).toThrow(TypeError);
        // The name until 0.5, which would otherwise be left out in silence.
        expect(() => create({ relays: ["wss://relay.example.com"] } as Partial<KeyttenOptions>)).toThrow("signerRelays");
        expect(() => create({ colors: { accent: "purple" }, windowNostr: true })).toThrow(TypeError);
        for (const colors of [[], ["#7a3fb5"], { dark: [] }]) {
            expect(() => create({ colors: colors as never })).toThrow(TypeError);
        }
        expect("nostr" in window).toBe(false);
        expect(() => create({ theme: "blue" as "dark" })).toThrow(TypeError);
        // A new account is sent to them, also with `getProfile`.
        expect(() => create({ getProfile: async () => null, profileRelays: ["ws://relay.example.com"] })).toThrow(TypeError);
        for (const profileRelays of [[], ["ws://relay.example.com"], true, "wss://relay.example.com"]) {
            expect(() => create({ profileRelays: profileRelays as string[] })).toThrow(TypeError);
        }
        expect(() => create({ methods: ["nip46"], permissions: ["sign_event:1,sign_event:3"] })).toThrow(TypeError);
    });

    it("restores without showing anything, and only once", async () => {
        const keytten = create();
        const first = keytten.restore();
        expect(keytten.restore()).toBe(first);
        await expect(first).resolves.toEqual({ status: "signed-out" });
        expect(hosts()).toHaveLength(0);
    });

    it("keeps a login made through core before the first restore", async () => {
        const user = account();
        const keytten = create();
        await keytten.core.loginWithNsec(user.nsec, "none");
        await expect(keytten.restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
        await expect(keytten.getPublicKey()).resolves.toBe(user.pubkey);
    });

    it("stops looking for the extension when the dialog closes", async () => {
        const keytten = create({ methods: ["nip07", "nsec"] });
        const opened = keytten.open();
        await find("[data-method=nsec]");
        keytten.close();
        await opened;
        // The wait reads `window.nostr` again and again.
        const read = vi.fn(() => undefined);
        Object.defineProperty(window, "nostr", { configurable: true, get: read });
        await new Promise((resolve) => setTimeout(resolve, 300));
        expect(read).not.toHaveBeenCalled();
    });

    it("gives the same dialog to calls made while it is open", async () => {
        const keytten = create();
        const first = keytten.open();
        expect(keytten.open()).toBe(first);
        await find("[data-method=nsec]");
        expect(hosts()).toHaveLength(1);

        keytten.close();
        await expect(first).resolves.toEqual(CANCELLED);
        expect(hosts()).toHaveLength(0);

        const second = keytten.open();
        expect(second).not.toBe(first);
        (await find("header button")).click();
        await expect(second).resolves.toEqual(CANCELLED);
    });

    it("shows nothing when closed before the dialog has loaded", async () => {
        const keytten = create();
        const opened = keytten.open();
        keytten.close();
        await expect(opened).resolves.toEqual(CANCELLED);
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(hosts()).toHaveLength(0);
    });

    it("logs in with an nsec, signs, and forgets the key on logout", async () => {
        const user = account();
        const keytten = create();
        await expect(keytten.signEvent(NOTE)).rejects.toThrow("not_logged_in");
        await expect(keytten.getPublicKey()).rejects.toThrow("not_logged_in");

        const opened = keytten.open();
        (await find("[data-method=nsec]")).click();
        await type("input[name=nsec]", user.nsec);
        (await find("input[value=encrypted]")).click();
        await type("input[name=new-password]", PASSWORD);
        await type("input[name=confirm-password]", PASSWORD);
        (await find("button.primary")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey: user.pubkey });

        expect(JSON.stringify({ ...localStorage })).not.toContain(user.nsec);
        await expect(keytten.getPublicKey()).resolves.toBe(user.pubkey);
        const event = await keytten.signEvent(NOTE);
        expect(verifyEvent(event)).toBe(true);
        expect(event.pubkey).toBe(user.pubkey);

        keytten.logout();
        expect(localStorage).toHaveLength(0);
        await expect(keytten.signEvent(NOTE)).rejects.toThrow("not_logged_in");
    });

    it("logs in with an ncryptsec, adds another one, and unlocks with its password", async () => {
        const [first, second] = [account(), account()];
        const codec = createInlineNip49Codec();
        const ncryptsecs = await Promise.all([first, second].map(({ key }) => codec.encrypt(key, PASSWORD, { logN: 4, keySecurityByte: 0x02 })));
        const keytten = create();
        let opened = keytten.open();
        (await find("[data-method=nsec]")).click();
        await type("input[name=nsec]", ncryptsecs[0]!);
        await type("input[name=password]", "wrong password");
        (await find("button.primary")).click();
        await vi.waitFor(async () => expect((await find(".error")).textContent).toBe("Wrong password"), 10_000);
        expect(localStorage).toHaveLength(0);
        await type("input[name=password]", PASSWORD);
        (await find("button.primary:not(:disabled)")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey: first.pubkey });

        opened = keytten.open();
        (await find("[data-method=nsec]")).click();
        await type("input[name=nsec]", ncryptsecs[1]!);
        await type("input[name=password]", PASSWORD);
        (await find("button.primary")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey: second.pubkey });
        const saved = Object.values({ ...localStorage });
        for (const ncryptsec of ncryptsecs) expect(saved).toContain(ncryptsec);
        for (const secret of [first.nsec, second.nsec, PASSWORD]) expect(JSON.stringify(saved)).not.toContain(secret);

        const reloaded = create();
        await expect(reloaded.restore()).resolves.toMatchObject({ status: "locked", pubkey: second.pubkey });
        await expect(reloaded.core.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: true, pubkey: second.pubkey });
    });

    it("encrypts and decrypts with the account that is signed in", async () => {
        const [user, other] = [account(), account()];
        const keytten = create();
        await expect(keytten.nip44.encrypt(other.pubkey, "hello")).rejects.toThrow("not_logged_in");
        await keytten.core.loginWithNsec(user.nsec, "none");

        const shared = nip44.v2.utils.getConversationKey(other.key, user.pubkey);
        expect(nip44.v2.decrypt(await keytten.nip44.encrypt(other.pubkey, "hello"), shared)).toBe("hello");
        const payload = nip44.v2.encrypt("hello back", shared);
        await expect(keytten.nip44.decrypt(other.pubkey, payload)).resolves.toBe("hello back");
        await expect(keytten.nip44.encrypt("npub1", "hello")).rejects.toThrow("nip44_invalid_pubkey");

        keytten.logout();
        await expect(keytten.nip44.decrypt(other.pubkey, payload)).rejects.toThrow("not_logged_in");
    });

    it("says so when the extension cannot encrypt", async () => {
        const user = account();
        (window as { nostr?: unknown }).nostr = {
            getPublicKey: async () => user.pubkey,
            signEvent: async (event: EventTemplate) => finalizeEvent(event, user.key),
        };
        const keytten = create({ methods: ["nip07"] });
        await keytten.core.loginWithNip07();
        await expect(keytten.nip44.encrypt(user.pubkey, "hello")).rejects.toMatchObject({ code: "nip44_unsupported", message: "nip44_unsupported" });
    });

    it("tells who is signed in, by which method, and whether they can sign", async () => {
        const [first, second] = [account(), account()];
        const keytten = create({ methods: ["nsec", "npub"] });
        const signedOut = { isAuthenticated: false, pubkey: "", method: null, canSign: false };
        const told: KeyttenSession[] = [];
        const unsubscribe = keytten.session.subscribe((session) => {
            // What a listener is told is what a read gives.
            expect(keytten.session.value).toBe(session);
            told.push(session);
        });
        expect(told).toEqual([signedOut]);
        // The same object until something changes, for a page that compares them.
        expect(keytten.session.value).toBe(told[0]);

        await keytten.core.loginWithNsec(first.nsec, "none");
        // The same account again is a new session.
        await keytten.core.loginWithNsec(first.nsec, "none");
        await keytten.core.loginWithNpub(npubEncode(second.pubkey));
        keytten.logout();
        const signedIn = { isAuthenticated: true, pubkey: first.pubkey, method: "nsec", canSign: true };
        expect(told).toEqual([
            signedOut, signedIn, signedIn,
            { isAuthenticated: true, pubkey: second.pubkey, method: "npub", canSign: false },
            signedOut,
        ]);
        expect(told[2]).not.toBe(told[1]);

        unsubscribe();
        await keytten.core.loginWithNsec(first.nsec, "none");
        expect(told).toHaveLength(5);
        expect(keytten.session.value).toEqual(signedIn);
    });

    it("gives its failures a code", async () => {
        const [user, other] = [account(), account()];
        let signingKey = user.key;
        let answer = Promise.resolve();
        const signEvent = vi.fn(async (event: EventTemplate) => {
            await answer;
            return finalizeEvent(event, signingKey);
        });
        const cipher = async () => "x";
        (window as { nostr?: unknown }).nostr = {
            getPublicKey: async () => getPublicKey(signingKey), signEvent, nip44: { encrypt: cipher, decrypt: cipher },
        };
        const keytten = create({ methods: ["nip07", "nsec"] });
        const failure = await keytten.signEvent(NOTE).catch((error: unknown) => error);
        expect(failure).toBeInstanceOf(KeyttenError);
        expect(failure).toMatchObject({ name: "KeyttenError", code: "not_logged_in", message: "not_logged_in" });

        await keytten.core.loginWithNip07();
        await expect(keytten.signEvent({ kind: 1 } as EventTemplate)).rejects.toMatchObject({ code: "invalid_event" });
        await expect(keytten.nip44.encrypt(other.pubkey, "")).rejects.toMatchObject({ code: "nip44_invalid_plaintext" });
        await expect(keytten.nip44.encrypt(other.pubkey, "hello")).rejects.toMatchObject({ code: "nip44_invalid_result" });
        // The extension's own error, as it is.
        const refusal = new Error("User rejected");
        signEvent.mockRejectedValueOnce(refusal);
        await expect(keytten.signEvent(NOTE)).rejects.toBe(refusal);

        // The user chose another account in the extension.
        signingKey = other.key;
        await expect(keytten.signEvent(NOTE)).rejects.toMatchObject({ code: "identity_mismatch" });
        await expect(keytten.nip44.encrypt(other.pubkey, "hello")).rejects.toMatchObject({ code: "identity_mismatch" });
        signingKey = user.key;

        // The login ends while the extension still asks the user.
        for (const [end, code] of [
            [() => keytten.core.loginWithNsec(other.nsec, "none"), "session_changed"],
            [() => keytten.logout(), "not_logged_in"],
        ] as const) {
            await keytten.core.loginWithNip07();
            signEvent.mockClear();
            let approve = () => {};
            answer = new Promise((resolve) => { approve = resolve; });
            const rejected = expect(keytten.signEvent(NOTE)).rejects.toMatchObject({ code });
            await vi.waitFor(() => expect(signEvent).toHaveBeenCalledOnce());
            await end();
            approve();
            await rejected;
        }

        keytten.destroy();
        for (const call of [() => keytten.getPublicKey(), () => keytten.signEvent(NOTE), () => keytten.open(), () => keytten.openAccount(), () => keytten.switchAccount(user.pubkey)]) {
            await expect(call()).rejects.toMatchObject({ code: "destroyed", message: "keytten was destroyed" });
        }
    });

    it("gives a signature up, and signs the next one", async () => {
        const user = account();
        const aborted = { name: "AbortError" };
        let approve = () => {};
        const signEvent = vi.fn(async (event: EventTemplate) => {
            await new Promise<void>((resolve) => { approve = resolve; });
            return finalizeEvent(event, user.key);
        });
        (window as { nostr?: unknown }).nostr = { getPublicKey: async () => user.pubkey, signEvent };
        const keytten = create({ methods: ["nip07", "nsec"] });
        // Also while the last login is still looked up.
        const early = new AbortController();
        const looking = expect(keytten.signEvent(NOTE, { signal: early.signal })).rejects.toMatchObject(aborted);
        early.abort();
        await looking;
        // Given up before it began, and signed out as well: the second reason must not go unhandled.
        await expect(keytten.signEvent(NOTE, { signal: early.signal })).rejects.toMatchObject(aborted);

        await keytten.core.loginWithNip07();
        const stop = new AbortController();
        const given = expect(keytten.signEvent(NOTE, { signal: stop.signal })).rejects.toMatchObject(aborted);
        await vi.waitFor(() => expect(signEvent).toHaveBeenCalledOnce());
        const answerLate = approve;
        stop.abort();
        await given;
        await expect(keytten.signEvent(NOTE, { signal: stop.signal })).rejects.toMatchObject(aborted);
        expect(signEvent).toHaveBeenCalledOnce();
        // The extension still asks about the first one, and its answer changes nothing.
        const next = keytten.signEvent(NOTE, { signal: new AbortController().signal });
        await vi.waitFor(() => expect(signEvent).toHaveBeenCalledTimes(2));
        answerLate();
        approve();
        await expect(next).resolves.toMatchObject({ pubkey: user.pubkey });

        await keytten.core.loginWithNsec(user.nsec, "none");
        await expect(keytten.signEvent(NOTE, { signal: stop.signal })).rejects.toMatchObject(aborted);
        // As a callback it is given a number in place of the options.
        const events = await Promise.all([NOTE, NOTE].map(keytten.signEvent));
        expect(events.map(({ pubkey }) => pubkey)).toEqual([user.pubkey, user.pubkey]);
    });

    it("checks what was typed before saving anything", async () => {
        const keytten = create();
        const opened = keytten.open();
        (await find("[data-method=nsec]")).click();
        const submit = async () => {
            (await find("button.primary")).click();
            return vi.waitFor(async () => {
                const text = (await find(".error")).textContent;
                if (!text) throw new Error("no message");
                return text;
            });
        };
        expect(await submit()).toBe("Enter your secret key");
        await type("input[name=nsec]", "ncryptsec1abc");
        await vi.waitFor(async () => expect(await submit()).toContain("not a valid ncryptsec"));
        await type("input[name=nsec]", account().nsec);
        await vi.waitFor(async () => expect(await submit()).toBe("Enter your password"));
        await type("input[name=new-password]", "short");
        await vi.waitFor(async () => expect(await submit()).toContain("8 characters"));
        await type("input[name=new-password]", " ".repeat(8));
        await vi.waitFor(async () => expect(await submit()).toBe("Enter your password"));
        await type("input[name=new-password]", PASSWORD);
        await vi.waitFor(async () => expect(await submit()).toBe("The passwords do not match"));
        expect(localStorage).toHaveLength(0);
        keytten.close();
        await expect(opened).resolves.toEqual(CANCELLED);
    });

    it("offers to save without encryption only when the client allows it", async () => {
        for (const allowPlainStorage of [false, true]) {
            const keytten = create({ allowPlainStorage });
            void keytten.open();
            (await find("[data-method=nsec]")).click();
            await find("input[value=none]");
            expect(hosts()[0].shadowRoot!.querySelector("input[value=plain]") !== null).toBe(allowPlainStorage);
            keytten.close();
        }
    });

    it("shows the unlock screen for a saved key, also after it was closed", async () => {
        const user = account();
        await create().core.loginWithNsec(user.nsec, "encrypted", PASSWORD);

        const keytten = create();
        const closed = keytten.open();
        await find("input[name=password]");
        keytten.close();
        await expect(closed).resolves.toEqual(CANCELLED);

        const opened = keytten.open();
        await type("input[name=password]", PASSWORD);
        (await find("button.primary")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey: user.pubkey });
    });

    it("asks how to log in, not for the old password, after a logout of a locked key", async () => {
        await create().core.loginWithNsec(account().nsec, "encrypted", PASSWORD);
        const keytten = create();
        await expect(keytten.restore()).resolves.toMatchObject({ status: "locked" });
        keytten.logout();
        void keytten.open();
        await find("[data-method=nsec]");
        expect(localStorage).toHaveLength(0);
    });

    it("lets a restore finish when the dialog that waited for it is closed", async () => {
        const user = account();
        await create({ allowPlainStorage: true }).core.loginWithNsec(user.nsec, "plain");
        const keytten = create();
        const opened = keytten.open();
        keytten.close();
        await expect(opened).resolves.toEqual(CANCELLED);
        await expect(keytten.getPublicKey()).resolves.toBe(user.pubkey);
    });

    it("answers with the last login when it comes back while the dialog waits", async () => {
        const user = account();
        await create().core.loginWithNsec(user.nsec, "plain");
        await expect(create().open()).resolves.toEqual({ ok: true, pubkey: user.pubkey });
    });

    it("drops an extension's answer that comes after the dialog was closed", async () => {
        const user = account();
        let answer!: (pubkey: string) => void;
        const getPublicKey = vi.fn(() => new Promise<string>((resolve) => { answer = resolve; }));
        (window as { nostr?: unknown }).nostr = {
            getPublicKey,
            signEvent: async (event: EventTemplate) => finalizeEvent(event, user.key),
        };
        const keytten = create({ methods: ["nip07"] });
        const opened = keytten.open();
        (await find("[data-method=nip07]:not(:disabled)")).click();
        await vi.waitFor(() => expect(getPublicKey).toHaveBeenCalled());
        keytten.close();
        answer(user.pubkey);
        await expect(opened).resolves.toEqual(CANCELLED);
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(keytten.session.value.isAuthenticated).toBe(false);
    });

    it("does not start a login or an unlock after the dialog was closed", async () => {
        const user = account();
        const keytten = create();
        const login = keytten.open();
        (await find("[data-method=nsec]")).click();
        await type("input[name=nsec]", user.nsec);
        (await find("input[value=encrypted]")).click();
        await type("input[name=new-password]", PASSWORD);
        await type("input[name=confirm-password]", PASSWORD);
        // "Working" is painted before the encryption blocks the page; it is closed in between.
        (await find("button.primary")).click();
        keytten.close();
        await expect(login).resolves.toEqual(CANCELLED);
        await new Promise((resolve) => setTimeout(resolve, 1_000));
        expect(keytten.session.value.isAuthenticated).toBe(false);
        expect(localStorage).toHaveLength(0);

        await create().core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const reloaded = create();
        const unlock = reloaded.open();
        await type("input[name=password]", PASSWORD);
        (await find("button.primary")).click();
        reloaded.close();
        await expect(unlock).resolves.toEqual(CANCELLED);
        await new Promise((resolve) => setTimeout(resolve, 1_000));
        expect(reloaded.session.value.isAuthenticated).toBe(false);
    });

    it("keeps what is typed away from the page's shortcuts", async () => {
        const onKey = vi.fn();
        for (const name of ["keydown", "keypress", "keyup"]) document.addEventListener(name, onKey);
        const keytten = create();
        void keytten.open();
        (await find("[data-method=nsec]")).click();
        const input = await find("input[name=nsec]");
        for (const name of ["keydown", "keypress", "keyup"]) {
            input.dispatchEvent(new KeyboardEvent(name, { key: "n", bubbles: true, composed: true }));
        }
        for (const name of ["keydown", "keypress", "keyup"]) document.removeEventListener(name, onKey);
        keytten.close();
        expect(onKey).not.toHaveBeenCalled();
    });

    it("warns that another login removes the saved key, with one account at a time", async () => {
        const user = account();
        const first = create({ multipleAccounts: false });
        void first.open();
        await find("[data-method=nsec]");
        expect(hosts()[0].shadowRoot!.querySelector(".notice")).toBeNull();
        first.close();

        await first.core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        void first.open();
        await find(".notice");
        first.close();

        const locked = create({ multipleAccounts: false });
        void locked.open();
        (await find("button.link")).click();
        await find(".notice");
        locked.close();
    });

    it("offers the methods also when the storage is blocked by then", async () => {
        const keytten = create({ multipleAccounts: false });
        await keytten.core.loginWithNsec(account().nsec, "none");
        const getItem = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
            throw new DOMException("blocked", "SecurityError");
        });
        try {
            void keytten.open();
            await find("[data-method=nsec]");
            // There may be a saved key.
            expect(hosts()[0]!.shadowRoot!.querySelector(".notice")).not.toBeNull();
        } finally {
            getItem.mockRestore();
        }
        keytten.close();
    });

    it("offers every method by default, and says why Nosskey cannot be used", async () => {
        const keytten = create({ methods: undefined });
        void keytten.open();
        await find("[data-method=nsec]");
        const buttons = [...hosts()[0].shadowRoot!.querySelectorAll<HTMLButtonElement>("[data-method]")];
        expect(buttons.map((button) => button.dataset.method)).toEqual(["nip07", "nosskey", "nip46", "nsec"]);
        // jsdom has no passkeys.
        expect(buttons[1].disabled).toBe(true);
        expect(buttons[1].textContent).toContain("secure connection");
        keytten.close();
    });

    it.each(["ja", "en"] as const)("links to Nosskey's site where a message names it (%s)", async (locale) => {
        vi.stubGlobal("PublicKeyCredential", class {});
        Object.defineProperty(navigator, "credentials", { configurable: true, value: {} });
        try {
            const messages = getMessages(locale);
            const { pubkey } = account();
            localStorage.setItem("keytten:accounts", JSON.stringify({ version: 1, accounts: [{ method: "nosskey", pubkey }] }));
            const keytten = create({ locale, methods: ["nosskey"] });
            const login = vi.spyOn(keytten.core, "loginWithNosskey");
            const switchTo = vi.spyOn(keytten.core, "switchAccount");
            void keytten.open();

            /** The message that comes up after a press on the button, in an alert that was there before. */
            const shown = async (button: string, alert: () => Element, message: string) => {
                (await find(`${button}:not(:disabled)`)).click();
                await vi.waitFor(() => expect(alert().textContent).toBe(message));
                expect(alert().getAttribute("role")).toBe("alert");
                return [...alert().querySelectorAll("a")];
            };
            const alerts = () => [...hosts()[0]!.shadowRoot!.querySelectorAll(".error")];
            for (const [code, message] of [["no_key", messages.errorNosskeyNoKey], ["signing_failed", messages.errorNosskeyFailed]] as const) {
                login.mockResolvedValueOnce({ ok: false, error: code });
                const links = await shown("[data-method=nosskey]", () => alerts()[1]!, message);
                expect(links.map(({ href, target, rel, textContent }) => [href, target, rel, textContent]))
                    .toEqual([["https://nosskey.app/", "_blank", "noopener noreferrer", "nosskey.app"]]);
            }
            switchTo.mockResolvedValueOnce({ status: "failed", error: "identity_mismatch" });
            expect(await shown(`[data-account="${pubkey}"]`, () => alerts()[0]!, messages.errorSwitchNosskey)).toHaveLength(1);

            // Nothing that came with the failure is shown, so none of it can become a link.
            login.mockResolvedValueOnce({ ok: false, error: "see nosskey.app", cause: new Error("nosskey.app") });
            expect(await shown("[data-method=nosskey]", () => alerts()[1]!, messages.errorUnknown)).toEqual([]);
            login.mockResolvedValueOnce({ ok: false, error: "declined" });
            expect(await shown("[data-method=nosskey]", () => alerts()[1]!, messages.errorNosskeyDeclined)).toEqual([]);
            keytten.close();
        } finally {
            delete (navigator as { credentials?: unknown }).credentials;
        }
    });

    it("shows the signer's URI, and stops waiting when it is left", async () => {
        const keytten = create({ methods: ["nip46"] });
        const uri = "nostrconnect://test?secret=once";
        const waits: ((result: LoginResult) => void)[] = [];
        const start = vi.spyOn(keytten.core, "startNostrConnect").mockImplementation(async () => ({
            uri,
            completion: new Promise<LoginResult>((resolve) => { waits.push(resolve); }),
            cancel: async () => {},
        }));
        const cancel = vi.spyOn(keytten.core, "cancelNostrConnect");
        const opened = keytten.open();
        (await find("[data-method=nip46]")).click();
        expect((await find("a.primary")).getAttribute("href")).toBe(uri);
        await find("svg[role=img]");
        expect(start.mock.calls[0][0].length).toBeGreaterThan(0);

        // A failed wait can be started again.
        waits[0]({ ok: false, error: "nostrconnect_timeout" });
        expect((await find(".error")).textContent).toContain("did not answer");
        (await find("button.primary")).click();
        await find("a.primary");
        expect(start).toHaveBeenCalledTimes(2);

        expect(cancel).not.toHaveBeenCalled();
        (await find("[data-way=bunker]")).click();
        await find("input[name=bunker]");
        expect(cancel).toHaveBeenCalledOnce();

        (await find("[data-way=code]")).click();
        await find("a.primary");
        waits[2]({ ok: true, pubkey: "ab".repeat(32) });
        await expect(opened).resolves.toEqual({ ok: true, pubkey: "ab".repeat(32) });
    });

    it("connects to the remote signer again when the page is shown again, until it is destroyed", () => {
        const visibility = vi.spyOn(document, "visibilityState", "get");
        const show = (state: DocumentVisibilityState) => {
            visibility.mockReturnValue(state);
            document.dispatchEvent(new Event("visibilitychange"));
        };
        try {
            const keytten = create({ methods: ["nip46"] });
            const renew = vi.spyOn(keytten.core, "renewConnection");
            show("hidden");
            expect(renew).not.toHaveBeenCalled();
            show("visible");
            expect(renew).toHaveBeenCalledOnce();
            keytten.destroy();
            show("visible");
            expect(renew).toHaveBeenCalledOnce();
        } finally {
            visibility.mockRestore();
        }
    });

    it("explains a bunker URL that cannot be used", async () => {
        const keytten = create({ methods: ["nip46"] });
        // The QR code comes first; without this it would connect to the public relays.
        vi.spyOn(keytten.core, "startNostrConnect").mockResolvedValue({
            uri: "nostrconnect://test?secret=once",
            completion: new Promise<LoginResult>(() => {}),
            cancel: async () => {},
        });
        void keytten.open();
        (await find("[data-method=nip46]")).click();
        (await find("[data-way=bunker]")).click();
        await find("input[name=bunker]");
        const errorAfterSubmit = async (expected: string) => {
            (await find("button.primary")).click();
            await vi.waitFor(async () => expect((await find(".error")).textContent).toContain(expected), 5_000);
        };
        await errorAfterSubmit("Enter a bunker URL");
        await type("input[name=bunker]", "https://example.com");
        await errorAfterSubmit("not a valid bunker URL");

        // As when the signer refuses a secret that was used before.
        const login = vi.spyOn(keytten.core, "loginWithBunker").mockResolvedValue({ ok: false, error: "nip46_connection_failed" });
        await type("input[name=bunker]", "bunker://signer?relay=wss%3A%2F%2Frelay.example");
        await errorAfterSubmit("Check your signer app");
        await type("input[name=bunker]", "bunker://signer?relay=wss%3A%2F%2Frelay.example&secret=used-before");
        await errorAfterSubmit("used before may not work again");
        expect(login).toHaveBeenCalledTimes(2);
        expect((await find(".error")).textContent).not.toContain("used-before");
        keytten.close();
    });

    it("shows the account with what the page knows about it", async () => {
        const user = account();
        const getProfile = vi.fn(async () => ({ name: " Kitten ", picture: "javascript:alert(1)" }));
        const keytten = create({ getProfile });
        await keytten.core.loginWithNsec(user.nsec, "none");
        const opened = keytten.openAccount();
        expect(keytten.openAccount()).toBe(opened);
        await vi.waitFor(async () => expect((await find(".account")).textContent).toContain("Kitten"), 10_000);
        expect(getProfile.mock.calls).toEqual([[user.pubkey]]);
        expect((await find(".account")).querySelector("img")).toBeNull();
        expect(hosts()).toHaveLength(1);

        keytten.close();
        await opened;
        expect(hosts()).toHaveLength(0);
        await expect(keytten.getPublicKey()).resolves.toBe(user.pubkey);
    });

    it("names its version on the list of methods and on the account, and on no other screen", async () => {
        const shown = () => hosts()[0]!.shadowRoot!.textContent!.split(`keytten ${version}`).length - 1;
        const keytten = create({ methods: ["nip46", "nsec"] });
        // Not over real relays.
        vi.spyOn(keytten.core, "startNostrConnect").mockResolvedValue({ ok: false, error: "nostrconnect_timeout" });
        void keytten.open();
        const back = async () => (await find("header button")).click();
        for (const [open, screen] of [
            ["[data-method=nsec]", "input[name=nsec]"],
            ["[data-method=nip46]", "[data-way=bunker]"],
            ["[data-create]", "[data-new-key]"],
        ]) {
            const button = await find(open!);
            expect(shown(), open).toBe(1);
            button.click();
            await find(screen!);
            expect(shown(), screen).toBe(0);
            if (screen !== "[data-new-key]") await back();
        }
        keytten.close();

        await keytten.core.loginWithNsec(account().nsec, "encrypted", PASSWORD);
        void keytten.openAccount();
        (await find("[data-logout]:not(.danger)")).click();
        await find(".danger[data-logout]");
        expect(shown()).toBe(0);
        keytten.close();
        await vi.waitFor(() => expect(hosts()).toHaveLength(0));

        void keytten.openAccount();
        await find("[data-switch]");
        expect(shown()).toBe(1);
        keytten.close();

        // The key waits for its password after a reload.
        const reloaded = create({ methods: ["nip46", "nsec"] });
        await reloaded.restore();
        void reloaded.open();
        await find("input[name=password]");
        expect(shown()).toBe(0);
        reloaded.close();
    });

    it("shows the npub when the page's lookup fails", async () => {
        const logger = { debug: vi.fn(), log: vi.fn(), warn: vi.fn(), error: vi.fn() } as unknown as NonNullable<KeyttenOptions["logger"]>;
        const keytten = create({ logger, getProfile: () => { throw new Error("offline"); } });
        await keytten.core.loginWithNsec(account().nsec, "none");
        const opened = keytten.openAccount();
        expect((await find(".account")).textContent).toContain("npub1");
        await vi.waitFor(() => expect(logger.error).toHaveBeenCalledWith("getProfile failed", expect.any(Error)));
        expect((await find(".account")).textContent).toContain("npub1");
        keytten.close();
        await opened;
    });

    it("shows that the account is looked up, until there is an answer, and what was found at once the next time", async () => {
        const user = account();
        const answers: ((profile: { name: string } | null) => void)[] = [];
        const keytten = create({ getProfile: () => new Promise((resolve) => { answers.push(resolve); }) });
        await keytten.core.loginWithNsec(user.nsec, "none");
        const shapes = () => hosts()[0]!.shadowRoot!.querySelectorAll(".skeleton").length;
        const text = () => hosts()[0]!.shadowRoot!.querySelector(".account")!.textContent;

        // Nothing found: the npub, which could be read all along.
        void keytten.openAccount();
        await find(".account");
        expect(shapes()).toBe(2);
        expect(text()).toContain("npub1");
        answers[0]!(null);
        await vi.waitFor(() => expect(shapes()).toBe(0));
        expect(text()).toContain("npub1");
        expect((await find(".account")).querySelector("svg")).not.toBeNull();
        keytten.close();

        void keytten.openAccount();
        await vi.waitFor(() => expect(answers).toHaveLength(2));
        await find(".account");
        expect(shapes()).toBe(2);
        answers[1]!({ name: "Kitten" });
        await vi.waitFor(() => expect(text()).toContain("Kitten"));
        expect(shapes()).toBe(0);
        keytten.close();

        // It is asked again, but what is known stays, also when nothing is found this time.
        void keytten.openAccount();
        await vi.waitFor(() => expect(answers).toHaveLength(3));
        await find(".account");
        expect(text()).toContain("Kitten");
        expect(shapes()).toBe(0);
        answers[2]!(null);
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(text()).toContain("Kitten");
        keytten.close();

        // Nobody else's name for the next account.
        await keytten.core.loginWithNsec(account().nsec, "none");
        void keytten.openAccount();
        await find(".account");
        expect(text()).not.toContain("Kitten");
        expect(shapes()).toBe(2);
        keytten.close();
    });

    it("asks before a logout that removes a key, and closes when the session ends", async () => {
        const keytten = create();
        await keytten.core.loginWithNsec(account().nsec, "encrypted", PASSWORD);
        let opened = keytten.openAccount();
        (await find("[data-logout]")).click();
        await find(".danger[data-logout]");
        expect(keytten.session.value.isAuthenticated).toBe(true);
        (await find(".danger[data-logout]")).click();
        await opened;
        expect(localStorage).toHaveLength(0);

        await keytten.core.loginWithNsec(account().nsec, "none");
        opened = keytten.openAccount();
        await find("[data-logout]");
        keytten.core.logout();
        await opened;
        expect(hosts()).toHaveLength(0);
    });

    it("logs out at once when no key is lost", async () => {
        const user = account();
        (window as { nostr?: unknown }).nostr = {
            getPublicKey: async () => user.pubkey,
            signEvent: async (event: EventTemplate) => finalizeEvent(event, user.key),
        };
        const keytten = create({ methods: ["nip07"] });
        await keytten.core.loginWithNip07();
        const opened = keytten.openAccount();
        (await find("[data-logout]")).click();
        await opened;
        expect(keytten.session.value.isAuthenticated).toBe(false);
    });

    it("goes from the account to a login with another one, one dialog at a time", async () => {
        const [first, second] = [account(), account()];
        const keytten = create();
        await keytten.core.loginWithNsec(first.nsec, "none");
        const opened = keytten.openAccount();
        (await find("[data-switch]")).click();
        await find("[data-method=nsec]");
        expect(hosts()).toHaveLength(1);
        await keytten.core.loginWithNsec(second.nsec, "none");
        keytten.close();
        await opened;
        await expect(keytten.getPublicKey()).resolves.toBe(second.pubkey);

        // A login asked for elsewhere takes the account's place.
        const shown = keytten.openAccount();
        await find("[data-switch]");
        const login = keytten.open();
        await shown;
        await find("[data-method=nsec]");
        expect(hosts()).toHaveLength(1);
        keytten.close();
        await expect(login).resolves.toEqual(CANCELLED);
    });

    it("shows nothing when the account is closed before it has loaded", async () => {
        const keytten = create();
        await keytten.core.loginWithNsec(account().nsec, "none");
        const opened = keytten.openAccount();
        keytten.close();
        await opened;
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(hosts()).toHaveLength(0);
    });

    it("shows the account again right after it was closed", async () => {
        const user = account();
        await create().core.loginWithNsec(user.nsec, "plain");
        const keytten = create();
        // Before the account screen's own look at the session.
        let next: Promise<void> | undefined;
        let askAgain = false;
        keytten.session.subscribe(() => { if (askAgain) next = keytten.openAccount(); });
        // Closed while the last login was still coming back.
        const early = keytten.openAccount();
        keytten.close();
        let opened = keytten.openAccount();
        await early;
        await find("[data-switch]");

        keytten.close();
        opened = keytten.openAccount();
        await find("[data-switch]");
        expect(hosts()).toHaveLength(1);

        // Asked for by a listener of the change that closes it: the login dialog, now signed out.
        askAgain = true;
        keytten.logout();
        askAgain = false;
        await opened;
        await find("[data-method=nsec]");
        expect(hosts()).toHaveLength(1);
        keytten.close();
        await next;
        expect(hosts()).toHaveLength(0);
    });

    it("starts nothing when destroyed right after the call", async () => {
        await create().core.loginWithNsec(account().nsec, "plain");
        const keytten = create();
        const opened = keytten.openAccount();
        keytten.destroy();
        await opened;
        expect(keytten.session.value.isAuthenticated).toBe(false);
        expect(hosts()).toHaveLength(0);
    });

    const accountButton = () => [...hosts()]
        .map((host) => host.shadowRoot?.querySelector<HTMLElement>("button[data-position]"))
        .find((found) => !!found);

    it("shows no button and restores nothing unless asked", async () => {
        await create().core.loginWithNsec(account().nsec, "plain");
        const keytten = create();
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(keytten.session.value.isAuthenticated).toBe(false);
        await keytten.restore();
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(hosts()).toHaveLength(0);
    });

    it("shows the button while signed in, also after a reload, and opens the account", async () => {
        const [first, second] = [account(), account()];
        await create().core.loginWithNsec(first.nsec, "plain");
        const getProfile = vi.fn(async (pubkey: string) => ({ name: pubkey === first.pubkey ? "Kitten" : "Stamp", picture: "https://example.com/a.png" }));
        const keytten = create({ accountButton: true, getProfile });
        const button = await vi.waitFor(() => {
            const found = accountButton();
            expect(found?.getAttribute("aria-label")).toBe("Account: Kitten");
            return found!;
        }, 10_000);
        expect(button.dataset.position).toBe("bottom-right");
        expect(button.querySelector("img")?.getAttribute("referrerpolicy")).toBe("no-referrer");
        // A picture that does not load leaves the icon.
        button.querySelector("img")!.dispatchEvent(new Event("error"));
        await vi.waitFor(() => expect(button.querySelector("svg")).not.toBeNull());

        button.focus();
        button.click();
        const opened = keytten.openAccount();
        await vi.waitFor(() => expect(document.querySelectorAll("[data-keytten]")).toHaveLength(2), 10_000);
        keytten.close();
        await opened;
        // The focus is back inside the button's shadow root.
        expect((button.getRootNode() as ShadowRoot).activeElement).toBe(button);

        // The same element for the next account.
        await keytten.core.loginWithNsec(second.nsec, "none");
        await vi.waitFor(() => expect(button.getAttribute("aria-label")).toBe("Account: Stamp"));
        expect(accountButton()).toBe(button);
        keytten.logout();
        await vi.waitFor(() => expect(accountButton()).toBeUndefined());
        keytten.destroy();
        expect(hosts()).toHaveLength(0);
    });

    it("drops a late profile of an account that has left", async () => {
        const [first, second] = [account(), account()];
        let answer!: (profile: { name: string }) => void;
        const getProfile = vi.fn((pubkey: string) => pubkey === first.pubkey
            ? new Promise<{ name: string }>((resolve) => { answer = resolve; })
            : null);
        const keytten = create({ accountButton: "top-left", getProfile });
        await keytten.core.loginWithNsec(first.nsec, "none");
        await vi.waitFor(() => expect(getProfile).toHaveBeenCalledOnce(), 10_000);
        await keytten.core.loginWithNsec(second.nsec, "none");
        answer({ name: "Late" });
        await vi.waitFor(() => expect(getProfile).toHaveBeenCalledTimes(2));
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(accountButton()?.getAttribute("aria-label")).toMatch(/^Account: npub1/);
    });

    it("shows on the button what a later lookup finds, and keeps it when the next one finds nothing", async () => {
        const answers = [null, { name: "Kitten" }, null];
        const getProfile = vi.fn(() => answers.shift());
        const keytten = create({ accountButton: true, getProfile });
        await keytten.core.loginWithNsec(account().nsec, "none");
        await vi.waitFor(() => expect(accountButton()?.getAttribute("aria-label")).toMatch(/^Account: npub1/), 10_000);
        expect(getProfile).toHaveBeenCalledOnce();

        let opened = keytten.openAccount();
        await vi.waitFor(() => expect(accountButton()?.getAttribute("aria-label")).toBe("Account: Kitten"), 10_000);
        keytten.close();
        await opened;

        opened = keytten.openAccount();
        await vi.waitFor(() => expect(getProfile).toHaveBeenCalledTimes(3));
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(accountButton()?.getAttribute("aria-label")).toBe("Account: Kitten");
        keytten.close();
        await opened;
    });

    it("shows on the button that the account is looked up, but not while it is locked", async () => {
        const user = account();
        await create().core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        let answer!: (profile: { name: string }) => void;
        const getProfile = vi.fn(() => new Promise<{ name: string }>((resolve) => { answer = resolve; }));
        const keytten = create({ accountButton: { showName: true }, getProfile });
        await vi.waitFor(() => expect(accountButton()?.getAttribute("aria-label")).toMatch(/^Unlock: npub1/), 10_000);
        expect(accountButton()!.querySelector(".skeleton")).toBeNull();

        await keytten.core.unlockWithPassword(PASSWORD);
        await vi.waitFor(() => expect(accountButton()!.querySelectorAll(".skeleton")).toHaveLength(2));
        expect(accountButton()!.getAttribute("aria-label")).toMatch(/^Account: npub1/);
        answer({ name: "Kitten" });
        await vi.waitFor(() => expect(accountButton()!.textContent?.trim()).toBe("Kitten"));
        expect(accountButton()!.querySelector(".skeleton")).toBeNull();
        expect(getProfile).toHaveBeenCalledOnce();
    });

    it("loads the button's code again after a failure", async () => {
        vi.doMock("../src/ui/mountAccountButton", () => { throw new Error("offline"); });
        try {
            const logger = { debug: vi.fn(), log: vi.fn(), warn: vi.fn(), error: vi.fn() } as unknown as NonNullable<KeyttenOptions["logger"]>;
            const keytten = create({ accountButton: true, logger });
            await keytten.core.loginWithNsec(account().nsec, "none");
            await vi.waitFor(() => expect(logger.error).toHaveBeenCalledWith("the account button could not be shown", expect.any(Error)), 10_000);
            expect(hosts()).toHaveLength(0);
        } finally {
            vi.doUnmock("../src/ui/mountAccountButton");
        }
        // By itself, without another login.
        await vi.waitFor(() => expect(accountButton()).toBeDefined(), 10_000);
        expect(hosts()).toHaveLength(1);
    });

    it("shows a locked key on the button, until it is unlocked", async () => {
        const user = account();
        await create().core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const getProfile = vi.fn(() => ({ name: "Kitten" }));
        const keytten = create({ accountButton: true, getProfile });
        await vi.waitFor(() => expect(accountButton()?.getAttribute("aria-label")).toBe("Unlock: Kitten"), 10_000);
        await keytten.core.unlockWithPassword(PASSWORD);
        await vi.waitFor(() => expect(accountButton()?.getAttribute("aria-label")).toBe("Account: Kitten"));
        // Still the same account: not asked again.
        expect(getProfile).toHaveBeenCalledOnce();
    });

    it("shows the button in the page's own element, also when the page makes it later or again", async () => {
        const placed = () => document.querySelector<HTMLElement>("#account > [data-keytten]");
        const inside = () => placed()?.shadowRoot?.querySelector<HTMLElement>("button");
        const name = "Kitten <b>cat</b>";
        const getProfile = vi.fn(() => ({ name, picture: "javascript:alert(1)" }));
        const keytten = create({ accountButton: { target: "#account", showName: true }, getProfile });
        try {
            await keytten.core.loginWithNsec(account().nsec, "none");
            await vi.waitFor(() => expect(getProfile).toHaveBeenCalled(), 10_000);
            expect(hosts()).toHaveLength(0);

            document.body.insertAdjacentHTML("beforeend", '<header><span id="account"></span></header>');
            const button = await vi.waitFor(() => {
                expect(inside()?.getAttribute("aria-label")).toBe(`Account: ${name}`);
                return inside()!;
            });
            expect(button.dataset.position).toBeUndefined();
            // Someone else's text and address: shown as text, and not used.
            expect(button.textContent?.trim()).toBe(name);
            expect(button.querySelector("b, img")).toBeNull();

            document.querySelector("header")!.innerHTML = '<div id="account"></div>';
            await vi.waitFor(() => expect(inside()).toBe(button));
            // Not looked up again.
            expect(getProfile).toHaveBeenCalledOnce();

            button.click();
            await vi.waitFor(() => expect(hosts()).toHaveLength(2), 10_000);
            keytten.close();
            await vi.waitFor(() => expect(hosts()).toHaveLength(1));

            // Signed out, it takes no room and does not move any more.
            keytten.logout();
            await vi.waitFor(() => expect(inside()).toBeFalsy());
            expect(placed()?.style.display).toBe("none");
            await keytten.core.loginWithNsec(account().nsec, "none");
            await vi.waitFor(() => expect(inside()).toBeTruthy());
            expect(placed()?.style.display).toBe("inline-block");

            keytten.destroy();
            expect(hosts()).toHaveLength(0);
            document.querySelector("header")!.innerHTML = '<div id="account"></div>';
            await new Promise((resolve) => setTimeout(resolve, 60));
            expect(hosts()).toHaveLength(0);
        } finally {
            document.querySelector("header")?.remove();
        }
    });

    it("shows the npub beside the picture while there is no name", async () => {
        const keytten = create({ accountButton: { position: "top-right", showName: true } });
        await keytten.core.loginWithNsec(account().nsec, "none");
        await vi.waitFor(() => expect(accountButton()?.textContent?.trim()).toMatch(/^npub1.+…/), 10_000);
        expect(accountButton()?.dataset.position).toBe("top-right");
    });

    it("waits for the page's body before it adds the button", async () => {
        const keytten = create({ accountButton: true });
        // As for a script in the head.
        const body = vi.spyOn(document, "body", "get").mockReturnValue(null as unknown as HTMLElement);
        await keytten.core.loginWithNsec(account().nsec, "none");
        await new Promise((resolve) => setTimeout(resolve, 50));
        body.mockRestore();
        expect(hosts()).toHaveLength(0);
        document.dispatchEvent(new Event("DOMContentLoaded"));
        await vi.waitFor(() => expect(accountButton()).toBeDefined());
    });

    it("adds no button after a destroy while its code loads", async () => {
        const keytten = create({ accountButton: true });
        await keytten.core.loginWithNsec(account().nsec, "none");
        keytten.destroy();
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(hosts()).toHaveLength(0);
    });

    it("removes a locked key from the unlock screen", async () => {
        await create().core.loginWithNsec(account().nsec, "encrypted", PASSWORD);
        const keytten = create();
        const opened = keytten.openAccount();
        (await find(".link[data-logout]")).click();
        (await find(".danger[data-logout]")).click();
        await opened;
        expect(localStorage).toHaveLength(0);
        expect(hosts()).toHaveLength(0);
    });

    it("gives up a restore that is still running when it is destroyed", async () => {
        const user = account();
        let answer!: (pubkey: string) => void;
        const getPublicKey = vi.fn(async () => user.pubkey);
        (window as { nostr?: unknown }).nostr = { getPublicKey, signEvent: vi.fn() };
        const methods = ["nip07"] as const;
        await create({ methods }).core.loginWithNip07();

        getPublicKey.mockImplementationOnce(() => new Promise<string>((resolve) => { answer = resolve; }));
        const keytten = create({ methods });
        const restoring = keytten.restore();
        await vi.waitFor(() => expect(answer).toBeDefined());
        keytten.destroy();
        answer(user.pubkey);
        await expect(restoring).resolves.toEqual({ status: "cancelled" });
        expect(keytten.session.value.isAuthenticated).toBe(false);
    });

    it("stops after destroy and keeps the saved login", async () => {
        const user = account();
        const keytten = create();
        await keytten.core.loginWithNsec(user.nsec, "plain");
        keytten.destroy();
        await expect(keytten.open()).rejects.toThrow("destroyed");
        await expect(keytten.signEvent(NOTE)).rejects.toThrow("destroyed");
        await expect(keytten.getPublicKey()).rejects.toThrow("destroyed");
        await expect(create().restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
    });
});

describe("several accounts", () => {
    const root = () => hosts()[0]!.shadowRoot!;
    const keysOf = (pubkey: string) => Object.keys(localStorage).filter((key) => key.includes(pubkey));

    /** An extension whose account the test can change. */
    function installExtension(initial: ReturnType<typeof account>) {
        const extension = { user: initial };
        (window as { nostr?: unknown }).nostr = {
            getPublicKey: async () => extension.user.pubkey,
            signEvent: async (event: EventTemplate) => finalizeEvent(event, extension.user.key),
        };
        return extension;
    }

    it("keeps the first account when another is added, and comes back to it with its password", async () => {
        const [first, second] = [account(), account()];
        const keytten = create({ allowPlainStorage: true });
        await keytten.core.loginWithNsec(first.nsec, "encrypted", PASSWORD);
        let opened = keytten.openAccount();
        (await find("[data-switch]")).click();
        (await find("[data-method=nsec]")).click();
        await type("input[name=nsec]", second.nsec);
        (await find("input[value=plain]")).click();
        (await find("button.primary")).click();
        await opened;
        await expect(keytten.getPublicKey()).resolves.toBe(second.pubkey);
        expect(keysOf(first.pubkey)).not.toEqual([]);

        opened = keytten.openAccount();
        const row = `[data-account="${first.pubkey}"]`;
        (await find(row)).click();
        await find("input[name=password]");
        // Given up: the account in use stays, and the key is locked again.
        (await find("header button")).click();
        await find(row);
        await expect(keytten.core.unlockWithPassword(PASSWORD)).resolves.toMatchObject({ error: "nothing_to_unlock" });
        await expect(keytten.getPublicKey()).resolves.toBe(second.pubkey);

        (await find(row)).click();
        await type("input[name=password]", PASSWORD);
        (await find("button.primary")).click();
        await opened;
        await expect(keytten.getPublicKey()).resolves.toBe(first.pubkey);
        expect((await keytten.signEvent(NOTE)).pubkey).toBe(first.pubkey);
        expect(keytten.accounts.value).toEqual([
            { pubkey: first.pubkey, method: "nsec", current: true, kept: true },
            { pubkey: second.pubkey, method: "nsec", current: false, kept: true },
        ]);
    });

    /** How many screens there were after each change of the page: one at all times while one takes another's place. */
    function countScreens(): { seen: Set<number>; stop: () => void } {
        const seen = new Set<number>();
        const observer = new MutationObserver(() => { seen.add(hosts().length); });
        observer.observe(document.body, { childList: true });
        return { seen, stop: () => observer.disconnect() };
    }

    it.each([true, false])("goes back from the list of methods to the account, with multipleAccounts: %s", async (multipleAccounts) => {
        const user = account();
        let look: (() => void) | undefined;
        const getProfile = vi.fn(async () => {
            if (getProfile.mock.calls.length > 1) await new Promise<void>((resolve) => { look = resolve; });
            return { name: "Kitten" };
        });
        const keytten = create({ multipleAccounts, getProfile });
        await keytten.core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const tell = vi.fn();
        const opened = keytten.openAccount();
        await vi.waitFor(() => expect(root().querySelector(".account")?.textContent).toContain("Kitten"), 10_000);
        keytten.session.subscribe(tell);
        tell.mockClear();

        const screens = countScreens();
        (await find("[data-switch]")).click();
        (await find("[data-method=nsec]")).click();
        await find("input[name=nsec]");
        // From a form to the list first, with the same button.
        const back = await find("header [aria-label=Back]");
        back.click();
        await find("[data-method=nsec]");
        expect(root().querySelector("header [aria-label=Back]")).toBe(back);
        back.click();
        const button = await find("[data-switch]");
        // The name does not go away while it is looked up again.
        expect(root().querySelector(".account")!.textContent).toContain("Kitten");
        expect(root().activeElement).toBe(button);
        expect(root().querySelector("[role=alert]")).toBeNull();
        expect([...screens.seen]).toEqual([1]);

        // As often as the user likes, and the call ends only with the last screen.
        button.click();
        await find("[data-method=nsec]");
        const ended = vi.fn();
        void opened.then(ended);
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(ended).not.toHaveBeenCalled();
        expect([...screens.seen]).toEqual([1]);
        screens.stop();
        keytten.close();
        await opened;
        expect(hosts()).toHaveLength(0);
        expect(tell).not.toHaveBeenCalled();
        await expect(keytten.getPublicKey()).resolves.toBe(user.pubkey);
        look?.();
    });

    it("has no way back when the page opened the login, or nobody is signed in any more", async () => {
        const [first, second] = [account(), account()];
        const keytten = create();
        await keytten.core.loginWithNsec(first.nsec, "plain");
        await keytten.core.loginWithNsec(second.nsec, "plain");
        const login = keytten.open();
        await find("[data-method=nsec]");
        expect(root().querySelector("header [aria-label=Back]")).toBeNull();
        keytten.close();
        await expect(login).resolves.toEqual(CANCELLED);

        const opened = keytten.openAccount();
        (await find("[data-switch]")).click();
        await find("header [aria-label=Back]");
        // As by a logout in another tab.
        keytten.core.logout();
        await vi.waitFor(() => expect(root().querySelector("header [aria-label=Back]")).toBeNull());
        await find("[data-method=nsec]");
        (await find("[data-account]")).click();
        await opened;
        await expect(keytten.getPublicKey()).resolves.toBe(first.pubkey);
    });

    it("gives up a login that waits when the user goes back to the account", async () => {
        const [first, second] = [account(), account()];
        let answer!: (pubkey: string) => void;
        (window as { nostr?: unknown }).nostr = {
            getPublicKey: () => new Promise<string>((resolve) => { answer = resolve; }),
            signEvent: vi.fn(),
        };
        const keytten = create({ methods: ["nip07", "nsec"] });
        await keytten.core.loginWithNsec(first.nsec, "plain");
        const opened = keytten.openAccount();
        (await find("[data-switch]")).click();
        (await find("[data-method=nip07]:not(:disabled)")).click();
        await vi.waitFor(() => expect(answer).toBeDefined());
        (await find("header [aria-label=Back]")).click();
        await find("[data-switch]");
        answer(second.pubkey);
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(root().querySelector("[data-switch]")).not.toBeNull();
        await expect(keytten.getPublicKey()).resolves.toBe(first.pubkey);
        keytten.close();
        await opened;
    });

    it("keeps the account on the page when the login cannot be loaded, and while it loads", async () => {
        const logger = { debug: vi.fn(), log: vi.fn(), warn: vi.fn(), error: vi.fn() } as unknown as NonNullable<KeyttenOptions["logger"]>;
        const keytten = create({ logger });
        await keytten.core.loginWithNsec(account().nsec, "plain");
        let opened = keytten.openAccount();
        const button = await find("[data-switch]");
        const screens = countScreens();
        vi.doMock("../src/ui/mountDialog", () => { throw new Error("offline"); });
        try {
            button.click();
            expect((await find("[role=alert]")).textContent).toBe("Could not log in. Try again");
        } finally {
            vi.doUnmock("../src/ui/mountDialog");
        }
        expect(logger.error).toHaveBeenCalledWith("the login dialog could not be shown", expect.any(Error));
        (await find("[data-switch]")).click();
        await find("[data-method=nsec]");
        expect([...screens.seen]).toEqual([1]);
        screens.stop();
        keytten.close();
        await opened;

        // Closed right after the press: nothing stays, and nothing comes.
        opened = keytten.openAccount();
        (await find("[data-switch]")).click();
        expect(hosts()).toHaveLength(1);
        (await find("header button:last-child")).click();
        expect(hosts()).toHaveLength(0);
        await opened;
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(hosts()).toHaveLength(0);
    });

    it.each([0, 5])("shows no login when the user logs out or switches while it still loads (%i turns later)", async (turns) => {
        const [first, second] = [account(), account()];
        for (const press of ["[data-logout]", `[data-account="${first.pubkey}"]`]) {
            const keytten = create({ methods: ["nip07", "nsec"] });
            await keytten.core.loginWithNsec(first.nsec, "plain");
            (window as { nostr?: unknown }).nostr = { getPublicKey: async () => second.pubkey, signEvent: vi.fn() };
            await keytten.core.loginWithNip07();
            const opened = keytten.openAccount();
            const button = await find(press);
            (await find("[data-switch]")).click();
            for (let i = 0; i < turns; i += 1) await Promise.resolve();
            button.click();
            await opened;
            await new Promise((resolve) => setTimeout(resolve, 600));
            expect(hosts(), press).toHaveLength(0);
            expect(keytten.session.value.pubkey).toBe(press === "[data-logout]" ? "" : first.pubkey);
            keytten.core.logout();
            keytten.destroy();
        }
    });

    it("calls a secret key the same however it was entered, and says in the list what can be", async () => {
        const [first, second] = [account(), account()];
        const keytten = create();
        await keytten.core.loginWithNsec(first.nsec, "plain");
        await keytten.core.loginWithNsec(second.nsec, "encrypted", PASSWORD);
        const opened = keytten.openAccount();
        await find("[data-account]");
        expect(root().textContent).toContain("Secret key");
        expect(root().textContent).not.toMatch(/nsec|ncryptsec/);
        (await find("[data-switch]")).click();
        const method = await find("[data-method=nsec]");
        expect(method.textContent).toContain("Secret key (nsec / ncryptsec)");
        method.click();
        await find("input[name=nsec]");
        expect((await find("h1")).textContent).toBe("Secret key");
        keytten.close();
        await opened;
    });

    it("says how each secret key is saved, also after another tab changed that", async () => {
        const [first, second] = [account(), account()];
        const keytten = create();
        await keytten.core.loginWithNsec(first.nsec, "encrypted", PASSWORD);
        await keytten.core.loginWithNsec(second.nsec, "plain");
        const opened = keytten.openAccount();
        const current = async () => (await find(".account")).textContent;
        const other = async () => (await find(`[data-account="${first.pubkey}"]`)).textContent;
        expect(await current()).toContain("Secret key · not encrypted");
        expect(await other()).toContain("Secret key · encrypted with a password");
        // Only in words: nothing of what is saved.
        expect(root().innerHTML).not.toMatch(/nsec1/);

        // The other tab saves both in the way that the other one had.
        const [encrypted, plain] = [first, second].map(({ pubkey }) => Object.entries({ ...localStorage })
            .find(([name]) => name.includes("secret-key") && name.endsWith(pubkey))!);
        localStorage.removeItem(plain![0]);
        localStorage.setItem(encrypted![0], first.nsec);
        window.dispatchEvent(new StorageEvent("storage", { key: plain![0], storageArea: localStorage }));
        await vi.waitFor(async () => expect(await current()).toContain("Secret key · not saved"));
        expect(await other()).toContain("Secret key · not encrypted");
        keytten.close();
        await opened;
    });

    it("logs one account out after a question, and leaves the others", async () => {
        const [first, second, third] = [account(), account(), account()];
        const keytten = create();
        for (const { nsec } of [first, second, third]) await keytten.core.loginWithNsec(nsec, "plain");
        const opened = keytten.openAccount();
        const button = `[data-remove="${first.pubkey}"]`;
        (await find(button)).click();
        const npub = npubEncode(first.pubkey);
        expect((await find("p.account")).title).toBe(npub);
        (await find(".link")).click();
        const back = await find(button);
        expect(root().activeElement).toBe(back);
        expect(keysOf(first.pubkey)).not.toEqual([]);

        back.click();
        (await find(".danger[data-logout]")).click();
        await find("[data-switch]");
        expect(root().querySelector(button)).toBeNull();
        expect(root().querySelector(`[data-account="${second.pubkey}"]`)).not.toBeNull();
        expect(keysOf(first.pubkey)).toEqual([]);
        expect(keysOf(second.pubkey)).not.toEqual([]);
        expect(keysOf(third.pubkey)).not.toEqual([]);
        await expect(keytten.getPublicKey()).resolves.toBe(third.pubkey);
        keytten.close();
        await opened;
    });

    it("offers the accounts above the methods when signed out", async () => {
        const [first, second] = [account(), account()];
        const keytten = create();
        await keytten.core.loginWithNsec(first.nsec, "plain");
        await keytten.core.loginWithNsec(second.nsec, "plain");
        keytten.logout();
        // No other account takes its place by itself, also not after a reload.
        expect(keytten.session.value.isAuthenticated).toBe(false);
        await expect(create().restore()).resolves.toEqual({ status: "signed-out" });

        const opened = keytten.open();
        await find("[data-method=nsec]");
        expect([...root().querySelectorAll<HTMLElement>("[data-account]")].map((row) => row.dataset.account)).toEqual([first.pubkey]);
        (await find("[data-account]")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey: first.pubkey });
    });

    it("goes back to the locked key after the question about its logout", async () => {
        const [first, second] = [account(), account()];
        await create().core.loginWithNsec(first.nsec, "plain");
        await create().core.loginWithNsec(second.nsec, "encrypted", PASSWORD);
        const keytten = create();
        const opened = keytten.open();
        await find("input[name=password]");
        (await find("[data-logout]")).click();
        await find(".danger[data-logout]");
        (await find(".link")).click();
        await type("input[name=password]", PASSWORD);
        (await find("[data-logout]")).click();
        (await find(".danger[data-logout]")).click();
        await expect(opened).resolves.toEqual(CANCELLED);
        expect(keysOf(second.pubkey)).toEqual([]);
        expect(keysOf(first.pubkey)).not.toEqual([]);
    });

    it("leaves the unlock screen when its account is logged out elsewhere", async () => {
        const [first, second] = [account(), account()];
        await create().core.loginWithNsec(first.nsec, "plain");
        await create().core.loginWithNsec(second.nsec, "encrypted", PASSWORD);
        const keytten = create();
        const opened = keytten.open();
        await find("input[name=password]");
        keytten.core.removeAccount(second.pubkey);
        await find("[data-method=nsec]");
        expect(root().querySelector("input[name=password]")).toBeNull();
        (await find("[data-account]")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey: first.pubkey });

        // The same from the account's own screen, where the login goes on.
        await create().core.loginWithNsec(second.nsec, "encrypted", PASSWORD);
        const shown = create();
        await shown.core.loginWithNsec(first.nsec, "plain");
        const closed = shown.openAccount();
        (await find("[data-account]")).click();
        await find("input[name=password]");
        shown.core.removeAccount(second.pubkey);
        await find("[data-copy]");
        expect(root().querySelector("input[name=password]")).toBeNull();
        await expect(shown.getPublicKey()).resolves.toBe(first.pubkey);
        shown.close();
        await closed;
    });

    it("switches from the page's own list, with the unlock screen when it is needed", async () => {
        const [first, second] = [account(), account()];
        const keytten = create();
        const seen: (string | undefined)[] = [];
        await keytten.core.loginWithNsec(first.nsec, "encrypted", PASSWORD);
        await keytten.core.loginWithNsec(second.nsec, "plain");
        const stop = keytten.accounts.subscribe((accounts) => { seen.push(accounts.find(({ current }) => current)?.pubkey); });
        await expect(keytten.switchAccount(account().pubkey)).resolves.toMatchObject({ ok: false, error: "account_not_found" });

        const closed = keytten.switchAccount(first.pubkey);
        await find("input[name=password]");
        keytten.close();
        await expect(closed).resolves.toEqual(CANCELLED);
        await expect(keytten.getPublicKey()).resolves.toBe(second.pubkey);

        const switched = keytten.switchAccount(first.pubkey);
        await type("input[name=password]", PASSWORD);
        (await find("button.primary")).click();
        await expect(switched).resolves.toEqual({ ok: true, pubkey: first.pubkey });
        await expect(keytten.switchAccount(second.pubkey)).resolves.toEqual({ ok: true, pubkey: second.pubkey });
        expect(hosts()).toHaveLength(0);
        keytten.removeAccount(first.pubkey);
        expect(keysOf(first.pubkey)).toEqual([]);
        // Each change once: the switch there and back, and the removal.
        expect(seen).toEqual([second.pubkey, first.pubkey, second.pubkey, second.pubkey]);
        stop();
        keytten.logout();
        expect(seen).toHaveLength(4);
        expect(localStorage).toHaveLength(0);
    });

    it("says so when the extension has another account chosen", async () => {
        const [first, second] = [account(), account()];
        const extension = installExtension(first);
        const keytten = create({ methods: ["nip07"] });
        await keytten.core.loginWithNip07();
        extension.user = second;
        await keytten.core.loginWithNip07();
        const opened = keytten.openAccount();
        (await find("[data-account]")).click();
        await vi.waitFor(async () => expect((await find(".error")).textContent).toContain("Another account is chosen in the extension"));
        await expect(keytten.getPublicKey()).resolves.toBe(second.pubkey);

        extension.user = first;
        (await find("[data-account]")).click();
        await opened;
        await expect(keytten.getPublicKey()).resolves.toBe(first.pubkey);
    });

    it("asks before a login by another method removes the account's saved key", async () => {
        const user = account();
        installExtension(user);
        const keytten = create({ methods: ["nip07", "nsec"] });
        await keytten.core.loginWithNsec(user.nsec, "plain");
        const opened = keytten.open();
        (await find("[data-method=nip07]:not(:disabled)")).click();
        await find("[data-replace]");
        (await find(".link")).click();
        await vi.waitFor(() => expect(root().querySelector("[data-replace]")).toBeNull());
        expect(keysOf(user.pubkey)).not.toEqual([]);
        expect(keytten.session.value.method).toBe("nsec");

        (await find("[data-method=nip07]:not(:disabled)")).click();
        (await find("[data-replace]")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect(keytten.session.value.method).toBe("nip07");
        expect(keysOf(user.pubkey)).toEqual([]);
    });

    it("keeps the saved key when the dialog is closed at that question", async () => {
        const user = account();
        installExtension(user);
        const keytten = create({ methods: ["nip07", "nsec"] });
        await keytten.core.loginWithNsec(user.nsec, "plain");
        const opened = keytten.open();
        (await find("[data-method=nip07]:not(:disabled)")).click();
        await find("[data-replace]");
        keytten.close();
        await expect(opened).resolves.toEqual(CANCELLED);
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(keytten.session.value.method).toBe("nsec");
        expect(keysOf(user.pubkey)).not.toEqual([]);
    });

    it("says that an unsaved key ends with a switch, and leaves no dead end behind", async () => {
        const [first, second] = [account(), account()];
        const keytten = create();
        await keytten.core.loginWithNsec(first.nsec, "plain");
        let opened = keytten.openAccount();
        await find("[data-switch]");
        expect(root().textContent).not.toContain("logs you out");
        keytten.close();
        await opened;

        await keytten.core.loginWithNsec(second.nsec, "none");
        opened = keytten.openAccount();
        await find("[data-account]");
        expect(root().textContent).toContain("Secret key · not saved");
        expect(root().textContent).toContain("Switching to another account logs you out");
        (await find("[data-account]")).click();
        await opened;
        expect(keytten.accounts.value.map(({ pubkey }) => pubkey)).toEqual([first.pubkey]);
    });

    it("takes over the login that an earlier version saved", async () => {
        const [first, second] = [account(), account()];
        await create({ multipleAccounts: false }).core.loginWithNsec(first.nsec, "encrypted", PASSWORD);
        expect(Object.keys(localStorage)).not.toContain("keytten:accounts");
        const keytten = create();
        await expect(keytten.restore()).resolves.toMatchObject({ status: "locked", pubkey: first.pubkey });
        await keytten.core.loginWithNsec(second.nsec, "plain");
        expect(keytten.accounts.value.map(({ pubkey }) => pubkey)).toEqual([first.pubkey, second.pubkey]);
        expect(keysOf(first.pubkey)).not.toEqual([]);
        // The list holds no key.
        expect(localStorage.getItem("keytten:accounts")).not.toContain(second.nsec);
    });

    it("has one account at a time when it is turned off", async () => {
        const [first, second] = [account(), account()];
        const keytten = create({ multipleAccounts: false });
        await keytten.core.loginWithNsec(first.nsec, "plain");
        await keytten.core.loginWithNsec(second.nsec, "plain");
        expect(keysOf(first.pubkey)).toEqual([]);
        expect(keytten.accounts.value).toEqual([{ pubkey: second.pubkey, method: "nsec", current: true, kept: true }]);
        const opened = keytten.openAccount();
        expect((await find("[data-switch]")).textContent).toContain("Log in with another account");
        expect(root().querySelector("[data-account]")).toBeNull();
        keytten.close();
        await opened;
    });
});

describe("a view-only login", () => {
    const field = () => find<HTMLInputElement>("input[name=npub]");
    const alert = async () => (await find("[role=alert]")).textContent;

    it("is offered only when the page asks for it, and cannot sign or encrypt", async () => {
        const { pubkey } = account();
        const keytten = create({ methods: ["nsec", "npub"], windowNostr: true });
        const opened = keytten.open();
        (await find("[data-method=npub]")).click();
        await field();
        (await find("button.primary")).click();
        await vi.waitFor(async () => expect(await alert()).toContain("Enter a public key"));
        await type("input[name=npub]", npubEncode(pubkey));
        (await find("button.primary")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey });

        expect(keytten.session.value).toEqual({ isAuthenticated: true, pubkey, method: "npub", canSign: false });
        expect(keytten.accounts.value).toEqual([{ pubkey, method: "npub", current: true, kept: true }]);
        await expect(keytten.getPublicKey()).resolves.toBe(pubkey);
        await expect(keytten.signEvent(NOTE)).rejects.toThrow("read_only");
        await expect(keytten.nip44.encrypt(pubkey, "x")).rejects.toThrow("read_only");
        await expect(keytten.nip44.decrypt(pubkey, "x")).rejects.toThrow("read_only");
        const page = window as unknown as { nostr: { getPublicKey(): Promise<string>; signEvent(event: EventTemplate): Promise<unknown> } };
        await expect(page.nostr.getPublicKey()).resolves.toBe(pubkey);
        await expect(page.nostr.signEvent(NOTE)).rejects.toMatchObject({ code: "read_only" });
        expect(hosts()).toHaveLength(0);

        void keytten.openAccount();
        expect((await find("[data-logout]")).closest("dialog")!.textContent).toContain("View only (npub)");
        (await find("[data-logout]")).click();
        await vi.waitFor(() => expect(hosts()).toHaveLength(0));
        expect(keytten.accounts.value).toEqual([]);
    });

    it("drops a secret key from the field at once, and says so", async () => {
        const { nsec, key, pubkey } = account();
        const keytten = create({ methods: ["npub"] });
        const opened = keytten.open();
        (await find("[data-method=npub]")).click();
        const input = await field();
        expect(input.autocomplete).toBe("off");
        const hex = Array.from(key, (byte) => byte.toString(16).padStart(2, "0")).join("");
        for (const [entered, message] of [[nsec, "secret key, so it was removed"], [` ${nsec.slice(0, 9)}`, "secret key, so it was removed"], [hex, "A key in hex"]] as const) {
            await type("input[name=npub]", entered);
            expect(input.value).toBe("");
            await vi.waitFor(async () => expect(await alert()).toContain(message));
        }
        expect(hosts()[0]!.shadowRoot!.innerHTML).not.toMatch(/nsec1\w|[0-9a-f]{64}/);
        expect(localStorage).toHaveLength(0);

        // Another try takes the message away.
        await type("input[name=npub]", npubEncode(pubkey));
        await vi.waitFor(async () => expect(await alert()).toBe(""));
        expect(input.value).toBe(npubEncode(pubkey));
        keytten.close();
        await opened;
        expect(keytten.session.value.isAuthenticated).toBe(false);
    });

    it("leaves the saved key of the account alone, and says why it does not go on", async () => {
        const { nsec, pubkey } = account();
        const keytten = create({ methods: ["nsec", "npub"] });
        await keytten.core.loginWithNsec(nsec, "plain");
        const opened = keytten.open();
        (await find("[data-method=npub]")).click();
        await type("input[name=npub]", npubEncode(pubkey));
        (await find("button.primary")).click();
        await vi.waitFor(async () => expect(await alert()).toContain("already logged in"));
        keytten.close();
        await expect(opened).resolves.toEqual(CANCELLED);
        expect((await keytten.signEvent(NOTE)).pubkey).toBe(pubkey);
    });
});

describe("a new account", () => {
    const root = () => hosts()[0]!.shadowRoot!;
    const shownKey = async () => {
        (await find("[data-show-key]")).click();
        return (await find("[data-new-key] code")).textContent!;
    };

    function stubClipboard(writeText: (text: string) => Promise<void>) {
        Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    }

    afterEach(() => { delete (navigator as { clipboard?: unknown }).clipboard; });

    it("is made, copied, saved and logged in, and the page is told", async () => {
        const writeText = vi.fn(async () => {});
        stubClipboard(writeText);
        const onAccountCreated = vi.fn();
        const keytten = create({ onAccountCreated });
        const opened = keytten.open();
        (await find("[data-create]")).click();
        expect((await find<HTMLButtonElement>("[data-next]")).disabled).toBe(true);
        // Not in the page until the user asks to see it.
        expect(root().innerHTML).not.toContain("nsec1");
        (await find("[data-copy-key]")).click();
        await vi.waitFor(() => expect(root().textContent).toContain("Copied"));
        expect(root().innerHTML).not.toContain("nsec1");
        const mask = (await find("[data-new-key] [aria-hidden]")).textContent;
        const nsec = await shownKey();
        // As long as the key, and nothing of it.
        expect(mask).toBe("0".repeat(nsec.length));
        expect(writeText.mock.calls).toEqual([[nsec]]);
        const { hex: pubkey } = derivePublicKeyFromNsec(nsec);
        expect(pubkey).toMatch(/^[0-9a-f]{64}$/);

        (await find("input[name=noted]")).click();
        (await find("[data-next]:not(:disabled)")).click();
        await find("input[value=encrypted]");
        expect(root().querySelector("input[name=nsec]")).toBeNull();
        expect(root().innerHTML).not.toContain("nsec1");
        // Nothing is kept before the user has said where.
        expect(localStorage).toHaveLength(0);
        await type("input[name=new-password]", PASSWORD);
        await type("input[name=confirm-password]", PASSWORD);
        expect(onAccountCreated).not.toHaveBeenCalled();
        (await find("button.primary")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey });
        expect(onAccountCreated.mock.calls).toEqual([[pubkey]]);
        expect((await keytten.signEvent(NOTE)).pubkey).toBe(pubkey);
        expect(JSON.stringify([{ ...localStorage }, { ...sessionStorage }])).not.toContain(nsec);
    });

    it("asks before the key is dropped, and keeps it on the way back", async () => {
        const keytten = create();
        const opened = keytten.open();
        (await find("[data-create]")).click();
        const nsec = await shownKey();
        (await find("input[name=noted]")).click();
        (await find("[data-next]:not(:disabled)")).click();
        await find("input[value=none]");
        // From where to save it, back to the same key.
        (await find("header button")).click();
        expect(await shownKey()).toBe(nsec);

        const cancelWithEscape = () => root().querySelector("dialog")!.dispatchEvent(new Event("cancel", { cancelable: true }));
        cancelWithEscape();
        await find("[data-discard]");
        // Escape again keeps the key.
        cancelWithEscape();
        await vi.waitFor(() => expect(root().querySelector("[data-discard]")).toBeNull());
        expect((await find("[data-new-key] code")).textContent).toBe(nsec);

        // Back to the methods; the next key is another one.
        (await find("header button")).click();
        (await find("[data-discard]")).click();
        (await find("[data-create]")).click();
        expect(await shownKey()).not.toBe(nsec);
        ([...root().querySelectorAll<HTMLElement>("header button")].at(-1)!).click();
        (await find("[data-discard]")).click();
        await expect(opened).resolves.toEqual(CANCELLED);
        expect(localStorage).toHaveLength(0);
        expect(keytten.session.value.isAuthenticated).toBe(false);
    });

    it("saves nothing behind the question whether to leave, and can be saved after it", async () => {
        const onAccountCreated = vi.fn();
        const keytten = create({ onAccountCreated });
        const opened = keytten.open();
        (await find("[data-create]")).click();
        await shownKey();
        (await find("input[name=noted]")).click();
        (await find("[data-next]:not(:disabled)")).click();
        (await find("input[value=encrypted]")).click();
        await type("input[name=new-password]", PASSWORD);
        await type("input[name=confirm-password]", PASSWORD);
        const close = () => ([...root().querySelectorAll<HTMLElement>("header button")].at(-1)!).click();

        // "Working" is painted before the encryption blocks the page; it is closed in between.
        (await find("button.primary")).click();
        close();
        await find("[data-discard]");
        await new Promise((resolve) => setTimeout(resolve, 1_000));
        expect(root().querySelector("[data-discard]")).not.toBeNull();
        expect(keytten.session.value.isAuthenticated).toBe(false);
        expect(localStorage).toHaveLength(0);

        // Escape goes back to the form, as it was.
        root().querySelector("dialog")!.dispatchEvent(new Event("cancel", { cancelable: true }));
        await vi.waitFor(() => expect(root().querySelector("[data-discard]")).toBeNull());
        expect((await find<HTMLInputElement>("input[name=new-password]")).value).toBe(PASSWORD);

        // Back at the form before the encryption began: what was given up stays so.
        (await find("form button.primary:not(:disabled)")).click();
        close();
        await new Promise((resolve) => setTimeout(resolve));
        expect(root().querySelector("[data-discard]")).not.toBeNull();
        root().querySelector("dialog")!.dispatchEvent(new Event("cancel", { cancelable: true }));
        await vi.waitFor(() => expect(root().querySelector("[data-discard]")).toBeNull());
        await new Promise((resolve) => setTimeout(resolve, 1_000));
        expect(keytten.session.value.isAuthenticated).toBe(false);
        expect(localStorage).toHaveLength(0);

        (await find("form button.primary:not(:disabled)")).click();
        await expect(opened).resolves.toMatchObject({ ok: true });
        expect(onAccountCreated).toHaveBeenCalledOnce();
    });

    it("shows the dialog again when the browser closed it at the key", async () => {
        const keytten = create();
        const opened = keytten.open();
        (await find("[data-create]")).click();
        await find("[data-new-key]");
        const dialog = root().querySelector("dialog")!;
        dialog.open = false;
        dialog.dispatchEvent(new Event("close"));
        await find("[data-discard]");
        expect(dialog.open).toBe(true);

        // Chrome closes it at a second Escape without a click between: one step back, not two.
        dialog.dispatchEvent(new Event("cancel"));
        dialog.open = false;
        dialog.dispatchEvent(new Event("close"));
        await vi.waitFor(() => expect(root().querySelector("[data-discard]")).toBeNull());
        await find("[data-new-key]");
        expect(dialog.open).toBe(true);
        keytten.close();
        await expect(opened).resolves.toEqual(CANCELLED);
    });

    it("shows the key when it cannot be copied", async () => {
        stubClipboard(async () => { throw new Error("denied"); });
        const keytten = create();
        void keytten.open();
        (await find("[data-create]")).click();
        (await find("[data-copy-key]")).click();
        expect((await find("[data-new-key] code")).textContent).toMatch(/^nsec1/);
        expect(root().textContent).toContain("Could not copy");
        keytten.close();
    });

    it("goes on only once the key was shown or copied, and says what its last button does", async () => {
        const noted = () => find<HTMLInputElement>("input[name=noted]");
        const next = () => find<HTMLButtonElement>("[data-next]");
        const writeTexts = [
            async () => {},
            async () => { throw new Error("denied"); },
            // The browser may ask the user first.
            () => new Promise<void>(() => {}),
        ];
        for (const writeText of [null, ...writeTexts]) {
            const keytten = create({ locale: "en" });
            void keytten.open({ startWith: "createAccount" });
            expect((await noted()).disabled).toBe(true);
            (await noted()).click();
            expect((await next()).disabled).toBe(true);
            expect((await noted()).checked).toBe(false);

            if (writeText) stubClipboard(writeText);
            (await find(writeText ? "[data-copy-key]" : "[data-show-key]")).click();
            (await find("input[name=noted]:not(:disabled)")).click();
            (await find("[data-next]:not(:disabled)")).click();
            expect((await find("button.primary[type=submit]")).textContent!.trim()).toBe("Create account");

            // Back at the same key, which the user has by now.
            (await find("header button")).click();
            expect((await noted()).disabled).toBe(false);
            expect((await next()).disabled).toBe(true);
            // Another key starts anew.
            (await find("header button")).click();
            (await find("[data-discard]")).click();
            (await find("[data-create]")).click();
            expect((await noted()).disabled).toBe(true);
            keytten.close();

            // A login with a key from before keeps its button.
            void keytten.open();
            (await find("[data-method=nsec]")).click();
            expect((await find("button.primary[type=submit]")).textContent!.trim()).toBe("Log in");
            keytten.destroy();
        }
    });

    it("is offered only with the secret key method", async () => {
        const keytten = create({ methods: ["nip46"] });
        void keytten.open();
        await find("[data-method=nip46]");
        expect(root().querySelector("[data-create]")).toBeNull();
        keytten.close();
    });

    it("is what the dialog starts at when the page asks for it, with a way back to the login", async () => {
        const keytten = create();
        const opened = keytten.open({ startWith: "createAccount" });
        const nsec = await shownKey();
        expect(root().querySelector("h1")!.textContent).toBe("Create a new account");
        expect(root().querySelector("[data-method]")).toBeNull();
        expect(localStorage).toHaveLength(0);

        (await find("header button")).click();
        (await find("[data-discard]")).click();
        await find("[data-method=nsec]");
        expect(root().innerHTML).not.toContain(nsec);
        // From the login there is nothing to go back to.
        expect(root().querySelectorAll("header button")).toHaveLength(1);
        keytten.close();
        await expect(opened).resolves.toEqual(CANCELLED);

        // The next call starts at the login again.
        void keytten.open();
        await find("[data-method=nsec]");
        expect(root().querySelector("[data-new-key]")).toBeNull();
        keytten.close();
    });

    it.each([{}, { startWith: "createAccount" }] as const)("goes back without a question while the key was neither shown nor copied (%o)", async (options) => {
        const writeText = vi.fn(() => new Promise<void>(() => {}));
        stubClipboard(writeText);
        const keytten = create();
        void keytten.open(options);
        if (!("startWith" in options)) (await find("[data-create]")).click();
        const back = async () => (await find("header button")).click();
        await find("[data-new-key]");
        await back();
        await find("[data-method=nsec]");
        expect(root().querySelector("[data-discard]")).toBeNull();
        expect(localStorage).toHaveLength(0);

        // Seen once, and hidden again.
        (await find("[data-create]")).click();
        const first = await shownKey();
        (await find("[data-show-key]")).click();
        await vi.waitFor(() => expect(root().querySelector("[data-new-key] code")).toBeNull());
        await back();
        (await find("[data-discard]")).click();

        // The next key starts anew. Copied, also before the clipboard has answered.
        (await find("[data-create]")).click();
        (await find("[data-copy-key]")).click();
        expect(writeText.mock.calls).not.toContainEqual([first]);
        (await find("input[name=noted]")).click();
        (await find("[data-next]:not(:disabled)")).click();
        await find("input[value=none]");
        await back();
        await find("[data-new-key]");
        await back();
        (await find("[data-discard]")).click();
        (await find("[data-create]")).click();
        await find("[data-new-key]");
        await back();
        await find("[data-method=nsec]");

        // Closing still asks.
        (await find("[data-create]")).click();
        await find("[data-new-key]");
        ([...root().querySelectorAll<HTMLElement>("header button")].at(-1)!).click();
        await find("[data-discard]");
        keytten.close();
    });

    it("logs in the account that the dialog started at, and keeps the one signed in before", async () => {
        const user = account();
        const keytten = create({ publishNewAccount: false });
        await keytten.core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const opened = keytten.open({ startWith: "createAccount" });
        const { hex: pubkey } = derivePublicKeyFromNsec(await shownKey());
        (await find("input[name=noted]")).click();
        (await find("[data-next]:not(:disabled)")).click();
        (await find("input[value=none]")).click();
        (await find("button.primary[type=submit]")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey });
        expect(keytten.accounts.value).toContainEqual({ pubkey: user.pubkey, method: "nsec", current: false, kept: true });
    });

    it("does not go before a saved key that waits or would be removed", async () => {
        const user = account();
        for (const multipleAccounts of [true, false]) {
            localStorage.clear();
            sessionStorage.clear();
            const first = create({ multipleAccounts });
            await first.core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
            const saved = JSON.stringify({ ...localStorage });
            if (!multipleAccounts) {
                void first.open({ startWith: "createAccount" });
                await find(".notice");
                expect(root().querySelector("[data-new-key]")).toBeNull();
                first.close();
            }
            first.destroy();

            // As after a reload, also when it is called before the last login was looked up.
            const keytten = create({ multipleAccounts });
            void keytten.open({ startWith: "createAccount" });
            await find("input[type=password]");
            expect(root().querySelector("[data-new-key]")).toBeNull();
            keytten.close();
            expect(JSON.stringify({ ...localStorage })).toBe(saved);
            keytten.destroy();
        }
    });

    it("gives the last login when it comes back, and makes no key for it", async () => {
        const user = account();
        await create({ allowPlainStorage: true }).core.loginWithNsec(user.nsec, "plain");
        const keytten = create({ allowPlainStorage: true });
        await expect(keytten.open({ startWith: "createAccount" })).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect(hosts()).toHaveLength(0);
    });

    it("starts at the login without the secret key method, and when open is an event listener", async () => {
        const keytten = create({ methods: ["nip46"] });
        void keytten.open({ startWith: "createAccount" });
        await find("[data-method=nip46]");
        expect(root().querySelector("[data-new-key]")).toBeNull();
        keytten.close();

        const button = document.createElement("button");
        const listening = create();
        button.addEventListener("click", listening.open);
        button.click();
        await find("[data-method=nsec]");
        expect(root().querySelector("[data-new-key]")).toBeNull();
        listening.close();
    });

    it("is logged in also when the page's own code fails, and is not reported for other logins", async () => {
        const logger = { debug: vi.fn(), log: vi.fn(), warn: vi.fn(), error: vi.fn() } as unknown as NonNullable<KeyttenOptions["logger"]>;
        const onAccountCreated = vi.fn(() => { throw new Error("page"); });
        const keytten = create({ logger, onAccountCreated });
        let opened = keytten.open();
        (await find("[data-method=nsec]")).click();
        await type("input[name=nsec]", account().nsec);
        (await find("input[value=none]")).click();
        (await find("button.primary")).click();
        await opened;
        expect(onAccountCreated).not.toHaveBeenCalled();

        opened = keytten.open();
        (await find("[data-create]")).click();
        await shownKey();
        (await find("input[name=noted]")).click();
        (await find("[data-next]:not(:disabled)")).click();
        (await find("input[value=none]")).click();
        (await find("button.primary[type=submit]")).click();
        await expect(opened).resolves.toMatchObject({ ok: true });
        expect(logger.error).toHaveBeenCalledWith("onAccountCreated failed", expect.any(Error));
    });
});
