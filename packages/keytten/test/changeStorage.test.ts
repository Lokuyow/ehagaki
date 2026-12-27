import { render } from "@testing-library/svelte";
import type { LoginSession } from "keytten-core/loginSession";
import { generateSecretKey, getPublicKey } from "nostr-tools";
import { npubEncode, nsecEncode } from "nostr-tools/nip19";
import { flushSync, type ComponentProps } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createKeytten, type Keytten, type KeyttenOptions } from "../src";
import { getMessages } from "../src/i18n";
import type { SavedKeyMode } from "../src/savedKeyMode";
import ChangeStorage from "../src/ui/ChangeStorage.svelte";

const PASSWORD = "correct horse battery";
const OTHER_PASSWORD = "another horse battery";

function account() {
    const key = generateSecretKey();
    return { nsec: nsecEncode(key), pubkey: getPublicKey(key) };
}

function input(field: HTMLInputElement, value: string): void {
    field.value = value;
    for (const type of ["input", "change"]) field.dispatchEvent(new Event(type, { bubbles: true }));
}

afterEach(() => { vi.restoreAllMocks(); });

describe("the form for saving the key another way", () => {
    type Change = LoginSession["changeSecretKeyStorage"];

    function setup(
        mode: SavedKeyMode,
        props: Partial<ComponentProps<typeof ChangeStorage>> = {},
        change: Change = async () => ({ ok: false, error: "cancelled" }),
    ) {
        const user = account();
        const now = { mode };
        const core = { changeSecretKeyStorage: vi.fn(change), cancelLogin: vi.fn(), session: { value: { pubkey: user.pubkey } } };
        const onDone = vi.fn();
        const { container, unmount, rerender } = render(ChangeStorage, {
            core: core as unknown as LoginSession,
            messages: getMessages("en"),
            pubkey: user.pubkey,
            passkeySupported: true,
            allowPlainStorage: false,
            savedKeyMode: () => now.mode,
            onDone,
            ...props,
        });
        const field = (name: string) => container.querySelector<HTMLInputElement>(`input[name=${name}]`)!;
        const choose = (value: string) => {
            container.querySelector<HTMLInputElement>(`input[name=storage][value=${value}]`)!.click();
            flushSync();
        };
        const choices = () => [...container.querySelectorAll<HTMLInputElement>("input[name=storage]")].map(({ value, checked }) => (checked ? `*${value}` : value));
        const secrets = () => [...container.querySelectorAll<HTMLInputElement>(".field input")].map(({ name, type }) => `${name}:${type}`);
        const submit = () => container.querySelector<HTMLButtonElement>("button[type=submit]")!.click();
        const error = () => container.querySelector("#error")!.textContent;
        return { container, unmount, rerender, user, now, core, onDone, field, choose, choices, secrets, submit, error };
    }

    it.each([
        ["encrypted", ["*passkey", "encrypted", "none"], ["password:password"]],
        ["passkey", ["*encrypted", "none"], ["new-password:password", "confirm-password:password"]],
        ["plain", ["*passkey", "encrypted", "none"], []],
        ["none", ["*passkey", "encrypted"], ["nsec:password"]],
    ] as const)("offers the other ways for a key saved as %s, hides what is typed, and never starts with the removal", (mode, offered, typed) => {
        const { choices, secrets, choose } = setup(mode);
        expect(choices()).toEqual(offered);
        expect(secrets()).toEqual(typed);
        choose("encrypted");
        expect(secrets().slice(-2)).toEqual(["new-password:password", "confirm-password:password"]);
    });

    it("offers no passkey without one, and no encryption only where the site allows it", () => {
        expect(setup("encrypted", { passkeySupported: false }).choices()).toEqual(["*encrypted", "none"]);
        expect(setup("encrypted", { allowPlainStorage: true }).choices()).toEqual(["*passkey", "encrypted", "none", "plain"]);
        expect(setup("plain", { allowPlainStorage: true }).choices()).toEqual(["*passkey", "encrypted", "none"]);
    });

    it("stays with the choice when a passkey turns out to be possible while a password is typed", async () => {
        const { rerender, choices, field } = setup("plain", { passkeySupported: false });
        const password = field("new-password");
        password.focus();
        input(password, OTHER_PASSWORD);
        await rerender({ passkeySupported: true });
        expect(choices()).toEqual(["passkey", "*encrypted", "none"]);
        expect(field("new-password")).toBe(password);
        expect(password.value).toBe(OTHER_PASSWORD);
        expect(document.activeElement).toBe(password);
    });

    it("says that the key goes only when that is chosen", () => {
        const { container, choose } = setup("encrypted");
        const notice = "This removes the secret key from this device";
        expect(container.textContent).not.toContain(notice);
        choose("none");
        expect(container.textContent).toContain(notice);
    });

    it.each(["passkey", "plain", "none"] as const)("asks for the passkey right at the click, from %s", async (mode) => {
        const { core, choices, choose, field, submit, user } = setup(mode);
        if (mode === "passkey") {
            choose("none");
        } else {
            expect(choices()[0]).toBe("*passkey");
            if (mode === "none") input(field("nsec"), user.nsec);
        }
        submit();
        // At once, or the browser would refuse the prompt.
        expect(core.changeSecretKeyStorage.mock.calls).toEqual([
            mode === "passkey" ? ["none", {}] : ["passkey", mode === "none" ? { nsec: user.nsec } : {}],
        ]);
    });

    it("checks what was typed before anything is asked", async () => {
        const { core, field, choose, submit, error } = setup("encrypted");
        submit();
        await vi.waitFor(() => expect(error()).toBe("Enter your password"));
        choose("encrypted");
        expect(error()).toBe("");
        input(field("password"), PASSWORD);
        input(field("new-password"), "short");
        submit();
        await vi.waitFor(() => expect(error()).toContain("8 characters"));
        input(field("new-password"), OTHER_PASSWORD);
        submit();
        await vi.waitFor(() => expect(error()).toBe("The passwords do not match"));
        expect(core.changeSecretKeyStorage).not.toHaveBeenCalled();
        input(field("confirm-password"), OTHER_PASSWORD);
        submit();
        await vi.waitFor(() => expect(core.changeSecretKeyStorage.mock.calls).toEqual([
            ["encrypted", { currentPassword: PASSWORD, password: OTHER_PASSWORD }],
        ]));
    });

    it("does not send a new password that was typed for another choice", async () => {
        const { core, field, choose, submit } = setup("encrypted");
        input(field("password"), PASSWORD);
        choose("encrypted");
        input(field("new-password"), OTHER_PASSWORD);
        choose("none");
        submit();
        await vi.waitFor(() => expect(core.changeSecretKeyStorage.mock.calls).toEqual([["none", { currentPassword: PASSWORD }]]));
        choose("encrypted");
        expect(field("new-password").value).toBe("");
    });

    it("keeps the current password when a new one is filled into every password field", () => {
        const { field, choose } = setup("encrypted");
        choose("encrypted");
        input(field("password"), PASSWORD);
        for (const name of ["password", "new-password", "confirm-password"]) input(field(name), OTHER_PASSWORD);
        flushSync();
        expect(field("password").value).toBe(PASSWORD);
    });

    it("takes a key only in the field for it, and only a key there", () => {
        const { field, choose, user } = setup("none");
        choose("encrypted");
        for (const name of ["nsec", "new-password", "confirm-password"]) input(field(name), user.nsec);
        expect(["nsec", "new-password", "confirm-password"].map((name) => field(name).value)).toEqual([user.nsec, "", ""]);
        for (const name of ["nsec", "new-password", "confirm-password"]) input(field(name), OTHER_PASSWORD);
        expect(["nsec", "new-password", "confirm-password"].map((name) => field(name).value)).toEqual([user.nsec, OTHER_PASSWORD, OTHER_PASSWORD]);
    });

    it("shows the key and the passwords apart", () => {
        const { container, choose, secrets } = setup("none");
        choose("encrypted");
        const [showKey, showPassword] = [...container.querySelectorAll<HTMLButtonElement>(".secret button")];
        showPassword!.click();
        flushSync();
        expect(secrets()).toEqual(["nsec:password", "new-password:text", "confirm-password:text"]);
        showPassword!.click();
        showKey!.click();
        flushSync();
        expect(secrets()).toEqual(["nsec:text", "new-password:password", "confirm-password:password"]);
    });

    it("gives the change up when the user leaves, and drops its answer", async () => {
        let answer!: (result: { ok: true }) => void;
        const { core, onDone, submit, unmount } = setup("plain", {}, () => new Promise((resolve) => { answer = resolve; }));
        submit();
        expect(core.cancelLogin).not.toHaveBeenCalled();
        unmount();
        expect(core.cancelLogin).toHaveBeenCalledOnce();
        answer({ ok: true });
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(onDone).not.toHaveBeenCalled();
        // One that never started has nothing to give up.
        const idle = setup("plain");
        idle.unmount();
        expect(idle.core.cancelLogin).not.toHaveBeenCalled();
    });

    it("asks for what the key needs by now when another tab saved it another way", async () => {
        const { core, now, secrets, submit, error } = setup("plain");
        now.mode = "encrypted";
        submit();
        await vi.waitFor(() => expect(secrets()).toEqual(["password:password"]));
        expect(error()).toBe("This was changed in another tab");
        expect(core.changeSecretKeyStorage).not.toHaveBeenCalled();
    });

    it("shows a message of its own for each failure, never the code", async () => {
        for (const [code, text] of [
            ["wrong-password", "Wrong password"], ["passkey_cancelled", "cancelled"], ["storage", "Could not save"],
            ["identity_mismatch", "not the secret key of this account"], ["invalid_nsec", "63 characters"],
            ["changed_elsewhere", "changed in another tab"], ["something-new", "Could not change it"],
        ]) {
            const { submit, error, unmount } = setup("plain", {}, async () => ({ ok: false, error: code! }));
            submit();
            await vi.waitFor(() => expect(error(), code).toContain(text));
            unmount();
        }
    });
});

describe("changing how the key is saved from the account screen", () => {
    let created: Keytten[] = [];
    let heard: unknown[] = [];
    const hear = (...args: unknown[]) => { heard.push(args); };
    const host = () => document.querySelector<HTMLElement>("[data-keytten]");

    async function find<T extends HTMLElement = HTMLElement>(selector: string): Promise<T> {
        return vi.waitFor(() => {
            const found = host()?.shadowRoot?.querySelector<T>(selector);
            if (!found) throw new Error(`${selector} is not shown`);
            return found;
        }, 10_000);
    }

    const type = async (name: string, value: string) => input(await find<HTMLInputElement>(`input[name=${name}]`), value);

    function create(options: Partial<KeyttenOptions> = {}): Keytten {
        const logger = { debug: hear, error: hear, warn: hear };
        const keytten = createKeytten({ appName: "Test", locale: "en", methods: ["nsec", "npub"], profileRelays: false, logger, ...options });
        created.push(keytten);
        return keytten;
    }

    async function choose(mode: string): Promise<void> {
        (await find("[data-change-storage]")).click();
        (await find(`input[name=storage][value=${mode}]`)).click();
        flushSync();
    }

    async function submitted(): Promise<string> {
        (await find("button[type=submit]")).click();
        return (await find("p[role=status]")).textContent!;
    }

    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
        heard = [];
        for (const name of ["log", "debug", "info", "warn", "error"] as const) vi.spyOn(console, name).mockImplementation(hear);
        vi.stubGlobal("isSecureContext", true);
        HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
    });

    afterEach(() => {
        for (const keytten of created) keytten.destroy();
        created = [];
        vi.unstubAllGlobals();
        expect(host()).toBeNull();
    });

    it("changes the password, then stops saving, saves again with the nsec, and tells the page only whether it is kept", async () => {
        const user = account();
        const keytten = create();
        await keytten.core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const sessions = vi.fn();
        const kept: boolean[] = [];
        keytten.session.subscribe(sessions);
        keytten.accounts.subscribe(([only]) => { kept.push(only!.kept); });
        sessions.mockClear();
        void keytten.openAccount();
        const saved = () => localStorage.getItem(`keytten:secret-key-${user.pubkey}`);
        const before = saved();
        const root = () => host()!.shadowRoot!;

        await choose("encrypted");
        await type("password", PASSWORD);
        await type("new-password", OTHER_PASSWORD);
        await type("confirm-password", OTHER_PASSWORD);
        await expect(submitted()).resolves.toBe("Changed");
        expect(root().activeElement).toBe(await find("[data-change-storage]"));
        expect(saved()).toMatch(/^ncryptsec1/);
        expect(saved()).not.toBe(before);
        expect(root().querySelector(".kind")?.textContent).toContain("encrypted with a password");

        await choose("none");
        await type("password", OTHER_PASSWORD);
        await submitted();
        expect(saved()).toBeNull();
        expect(root().querySelector(".kind")?.textContent).toContain("not saved");
        expect(root().querySelector("[data-export]")).toBeNull();

        await choose("encrypted");
        await type("nsec", user.nsec);
        await type("new-password", PASSWORD);
        await type("confirm-password", PASSWORD);
        await submitted();
        expect(saved()).toMatch(/^ncryptsec1/);
        await find("[data-export]");

        // Another tab removes the key, and saves it again.
        const encrypted = saved()!;
        const key = `keytten:secret-key-${user.pubkey}`;
        const tell = () => window.dispatchEvent(new StorageEvent("storage", { storageArea: localStorage, key }));
        localStorage.removeItem(key);
        tell();
        await vi.waitFor(() => expect(root().querySelector("[data-export]")).toBeNull());
        localStorage.setItem(key, encrypted);
        tell();
        await find("[data-export]");

        expect(kept).toEqual([true, false, true]);
        expect(sessions).not.toHaveBeenCalled();
        expect(document.documentElement.outerHTML + root().innerHTML).not.toContain(user.nsec);
        for (const secret of [user.nsec, PASSWORD, OTHER_PASSWORD]) expect(JSON.stringify(heard)).not.toContain(secret);
        keytten.close();
    });

    it("goes back without a change, and is not offered to an account without a secret key", async () => {
        const user = account();
        const keytten = create();
        await keytten.core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const kept = JSON.stringify({ ...localStorage });
        void keytten.openAccount();
        await choose("none");
        (await find("header button")).click();
        expect(await find("[data-change-storage]")).toBe(host()!.shadowRoot!.activeElement);
        expect(host()!.shadowRoot!.querySelector("p[role=status]")).toBeNull();
        expect(JSON.stringify({ ...localStorage })).toBe(kept);
        keytten.close();
        await vi.waitFor(() => expect(host()).toBeNull());

        await keytten.core.loginWithNpub(npubEncode(account().pubkey));
        void keytten.openAccount();
        await find("[data-logout]");
        expect(host()!.shadowRoot!.querySelector("[data-change-storage]")).toBeNull();
        keytten.close();
    });
});
