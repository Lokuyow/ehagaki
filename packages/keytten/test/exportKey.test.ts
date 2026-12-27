import { render } from "@testing-library/svelte";
import { createInlineNip49Codec, decryptNcryptsec } from "keytten-core/nip49";
import { createLoginStorageKeys } from "keytten-core/storageKeys";
import { generateSecretKey, getPublicKey } from "nostr-tools";
import { npubEncode, nsecEncode } from "nostr-tools/nip19";
import { flushSync } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createKeytten, type Keytten, type KeyttenOptions } from "../src";
import { getMessages } from "../src/i18n";
import { createKeyExport, type KeyExport } from "../src/keyExport";
import ExportKey from "../src/ui/ExportKey.svelte";

const PASSWORD = "correct horse battery";
const OTHER_PASSWORD = "another horse battery";
const NCRYPTSEC = `ncryptsec1${"q".repeat(152)}`;

function account() {
    const key = generateSecretKey();
    return { nsec: nsecEncode(key), pubkey: getPublicKey(key) };
}

async function nsecOf(ncryptsec: string, password: string): Promise<string> {
    return nsecEncode(await decryptNcryptsec(createInlineNip49Codec(), ncryptsec, password));
}

function input(field: HTMLInputElement, value: string): void {
    field.value = value;
    for (const type of ["input", "change"]) field.dispatchEvent(new Event(type, { bubbles: true }));
}

afterEach(() => {
    delete (navigator as { clipboard?: unknown }).clipboard;
    vi.restoreAllMocks();
});

describe("writing the secret key out from the account screen", () => {
    let created: Keytten[] = [];
    /** Everything the page could have heard: its own log, the console and the events that reach it. */
    let heard: unknown[] = [];
    const logger = {
        debug: (...args: unknown[]) => { heard.push(args); },
        error: (...args: unknown[]) => { heard.push(args); },
        warn: (...args: unknown[]) => { heard.push(args); },
    };

    const host = () => document.querySelector<HTMLElement>("[data-keytten]");

    async function find<T extends HTMLElement = HTMLElement>(selector: string): Promise<T> {
        return vi.waitFor(() => {
            const found = host()?.shadowRoot?.querySelector<T>(selector);
            if (!found) throw new Error(`${selector} is not shown`);
            return found;
        }, 10_000);
    }

    async function type(name: string, value: string): Promise<void> {
        input(await find<HTMLInputElement>(`input[name=${name}]`), value);
    }

    async function submit(): Promise<void> {
        (await find("button[type=submit]:not(:disabled)")).click();
    }

    async function error(): Promise<string> {
        return vi.waitFor(() => {
            const text = host()?.shadowRoot?.querySelector("[role=alert]")?.textContent;
            if (!text) throw new Error("no error is shown");
            return text;
        }, 10_000);
    }

    /** Copies what was written out, as the user would. */
    async function copied(): Promise<string> {
        const writeText = vi.fn(async (_text: string) => {});
        Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
        (await find("[data-exported-key] [data-copy-key]")).click();
        await vi.waitFor(() => expect(writeText).toHaveBeenCalledOnce());
        return writeText.mock.calls[0]![0];
    }

    function create(options: Partial<KeyttenOptions> = {}): Keytten {
        const keytten = createKeytten({ appName: "Test", locale: "en", methods: ["nsec"], profileRelays: false, logger, ...options });
        created.push(keytten);
        return keytten;
    }

    /** `closed` settles once the account screen is gone. */
    async function openExport(keytten: Keytten, kind: "nsec" | "ncryptsec" = "ncryptsec"): Promise<{ closed: Promise<void> }> {
        const closed = keytten.openAccount();
        (await find("[data-export]")).click();
        await find("button[type=submit]");
        if (kind === "ncryptsec") (await find("input[name=kind][value=ncryptsec]")).click();
        return { closed };
    }

    beforeEach(() => {
        localStorage.clear();
        sessionStorage.clear();
        heard = [];
        for (const name of ["log", "debug", "info", "warn", "error"] as const) {
            vi.spyOn(console, name).mockImplementation((...args: unknown[]) => { heard.push(args); });
        }
        vi.stubGlobal("isSecureContext", true);
        HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
    });

    afterEach(() => {
        for (const keytten of created) keytten.destroy();
        created = [];
        vi.unstubAllGlobals();
        expect(host()).toBeNull();
    });

    it("gives an encrypted key back as saved, for its password, and leaves no trace", async () => {
        const user = account();
        const keytten = create();
        const before = Object.keys(keytten);
        await keytten.core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const kept = JSON.stringify({ ...localStorage });
        const saved = Object.values({ ...localStorage }).find((value) => String(value).startsWith("ncryptsec1")) as string;
        const events: unknown[] = [];
        for (const name of ["input", "change", "copy", "message", "storage"]) {
            window.addEventListener(name, (event) => events.push((event.target as HTMLInputElement | null)?.value), { once: false });
        }
        const tell = vi.fn();
        keytten.session.subscribe(tell);
        keytten.accounts.subscribe(tell);
        tell.mockClear();

        await openExport(keytten);
        const field = await find<HTMLInputElement>("input[name=password]");
        expect(field.type).toBe("password");
        expect(host()!.shadowRoot!.activeElement).toBe(await find("input[name=kind][value=nsec]"));
        expect(host()!.shadowRoot!.querySelector("input[name=new-password]")).toBeNull();
        await submit();
        expect(await error()).toBe("Enter your password");
        await type("password", OTHER_PASSWORD);
        await submit();
        await vi.waitFor(async () => expect(await error()).toBe("Wrong password"), 10_000);
        await type("password", PASSWORD);
        await submit();

        const result = await find("[data-exported-key]");
        // Hidden at first, also from the page's elements.
        expect(host()!.shadowRoot!.innerHTML).not.toContain("ncryptsec1");
        expect(host()!.shadowRoot!.querySelector("input")).toBeNull();
        await expect(copied()).resolves.toBe(saved);
        expect(host()!.shadowRoot!.innerHTML).not.toContain("ncryptsec1");
        (await find("[data-show-key]")).click();
        await vi.waitFor(() => expect(result.querySelector("code")?.textContent).toBe(saved));
        expect(host()!.shadowRoot!.innerHTML).not.toContain(user.nsec);
        const root = host()!.shadowRoot!;

        (await find("[data-export-done]")).click();
        expect(await find("[data-export]")).toBe(host()!.shadowRoot!.activeElement);
        expect(root.innerHTML).not.toContain("ncryptsec1");
        // It asks again each time.
        (await find("[data-export]")).click();
        expect((await find<HTMLInputElement>("input[name=password]")).value).toBe("");
        keytten.close();
        await vi.waitFor(() => expect(host()).toBeNull());

        // Nothing is saved, logged or told to the page, and it gets no new way to ask.
        expect(JSON.stringify({ ...localStorage })).toBe(kept);
        expect(sessionStorage.length === 0 || !JSON.stringify({ ...sessionStorage }).includes("ncryptsec1")).toBe(true);
        for (const secret of [user.nsec, saved, PASSWORD, OTHER_PASSWORD]) {
            expect(JSON.stringify([heard, events])).not.toContain(secret);
        }
        expect(tell).not.toHaveBeenCalled();
        expect(Object.keys(keytten)).toEqual(before);
        for (const target of [keytten, keytten.core, window]) {
            expect(Object.keys(target).filter((name) => /export/i.test(name))).toEqual([]);
        }
        expect(keytten.session.value.isAuthenticated).toBe(true);
    });

    it("encrypts it with another password when the user wants one", async () => {
        const user = account();
        const keytten = create();
        await keytten.core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        await openExport(keytten);
        await type("password", PASSWORD);
        (await find("input[name=other-password]")).click();
        await type("new-password", "short");
        await submit();
        expect(await error()).toContain("8 characters");
        await type("new-password", OTHER_PASSWORD);
        await submit();
        await vi.waitFor(async () => expect(await error()).toBe("The passwords do not match"));
        await type("confirm-password", OTHER_PASSWORD);
        await submit();
        await find("[data-exported-key]");
        await expect(nsecOf(await copied(), OTHER_PASSWORD)).resolves.toBe(user.nsec);
        keytten.close();
    });

    it("is not offered for a key that is not saved", async () => {
        const keytten = create();
        await keytten.core.loginWithNsec(account().nsec, "none");
        void keytten.openAccount();
        await find("[data-logout]");
        expect(host()!.shadowRoot!.querySelector("[data-export]")).toBeNull();
        keytten.close();
    });

    it("says so when the saved key was removed while the form was open, and goes back without it", async () => {
        const user = account();
        const keytten = create();
        await keytten.core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        await openExport(keytten);
        await type("password", PASSWORD);
        const [saved] = Object.entries({ ...localStorage }).find(([, value]) => String(value).startsWith("ncryptsec1"))!;
        localStorage.removeItem(saved);
        await submit();
        await expect(error()).resolves.toBe("The secret key is not saved on this device, so it cannot be exported");
        const root = host()!.shadowRoot!;
        // Nothing to type: the key is not asked for.
        expect(root.querySelector("input")).toBeNull();
        const done = await find("[data-export-done]");
        expect(root.activeElement).toBe(done);
        done.click();
        expect(await find("[data-switch]")).toBe(root.activeElement);
        expect(root.querySelector("[data-export]")).toBeNull();
        expect(keytten.session.value.isAuthenticated).toBe(true);
        keytten.close();
    });

    it("gives the nsec only after the password, hidden, and keeps it nowhere", async () => {
        const user = account();
        const keytten = create();
        await keytten.core.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const kept = JSON.stringify({ ...localStorage });
        const events: unknown[] = [];
        for (const name of ["input", "change", "copy", "message", "storage"]) {
            window.addEventListener(name, (event) => events.push((event.target as HTMLInputElement | null)?.value));
        }
        const tell = vi.fn();
        keytten.session.subscribe(tell);
        tell.mockClear();
        await openExport(keytten, "nsec");
        const root = host()!.shadowRoot!;
        const page = () => document.documentElement.outerHTML + root.innerHTML;
        // Offered first, and still nothing is taken out before the password.
        expect((await find<HTMLInputElement>("input[name=kind]")).value).toBe("nsec");
        expect((await find<HTMLInputElement>("input[name=kind][value=nsec]")).checked).toBe(true);
        expect(page()).not.toContain(user.nsec);
        expect(root.querySelector("input[name=other-password]")).toBeNull();
        await submit();
        expect(await error()).toBe("Enter your password");
        await type("password", OTHER_PASSWORD);
        await submit();
        await vi.waitFor(async () => expect(await error()).toBe("Wrong password"), 10_000);
        expect(page()).not.toContain(user.nsec);
        expect(root.querySelector("[data-exported-key]")).toBeNull();

        await type("password", PASSWORD);
        await submit();
        const result = await find("[data-exported-key=nsec]");
        // Hidden at first, also from the page's elements, and a second Enter does not show it.
        expect(page()).not.toContain(user.nsec);
        expect(root.activeElement?.textContent).toBe("Exported");
        await expect(copied()).resolves.toBe(user.nsec);
        expect(page()).not.toContain(user.nsec);
        (await find("[data-show-key]")).click();
        await vi.waitFor(() => expect(result.querySelector("code")?.textContent).toBe(user.nsec));
        expect(document.documentElement.outerHTML).not.toContain(user.nsec);
        // In the text only, in no attribute.
        for (const element of root.querySelectorAll("*")) {
            for (const { value } of element.attributes) expect(value).not.toContain(user.nsec);
        }

        (await find("[data-export-done]")).click();
        await find("[data-export]");
        expect(page()).not.toContain(user.nsec);
        // It asks again.
        (await find("[data-export]")).click();
        expect((await find<HTMLInputElement>("input[name=password]")).value).toBe("");
        keytten.close();
        await vi.waitFor(() => expect(host()).toBeNull());

        expect(JSON.stringify({ ...localStorage })).toBe(kept);
        expect(JSON.stringify({ ...sessionStorage })).not.toContain(user.nsec);
        for (const secret of [user.nsec, PASSWORD, OTHER_PASSWORD]) expect(JSON.stringify([heard, events])).not.toContain(secret);
        expect(tell).not.toHaveBeenCalled();
    });

    it.each(["close", "back", "log out", "switch"] as const)("takes a shown nsec away on %s", async (way) => {
        const user = account();
        const other = account();
        const keytten = create({ allowPlainStorage: true });
        await keytten.core.loginWithNsec(other.nsec, "plain");
        await keytten.core.loginWithNsec(user.nsec, "plain");
        await openExport(keytten, "nsec");
        const root = host()!.shadowRoot!;
        // Not even a key saved without encryption comes out by opening the form.
        expect(root.innerHTML).not.toContain(user.nsec);
        expect(root.querySelector("[data-exported-key], input[name=new-password]")).toBeNull();
        await submit();
        (await find("[data-exported-key=nsec] [data-show-key]")).click();
        await vi.waitFor(() => expect(root.innerHTML).toContain(user.nsec));

        if (way === "close") keytten.close();
        else if (way === "back") (await find("header button")).click();
        else if (way === "log out") keytten.logout();
        else await keytten.core.switchAccount(other.pubkey);
        await vi.waitFor(() => expect(root.innerHTML).not.toContain(user.nsec));
        expect(document.documentElement.outerHTML).not.toContain(user.nsec);
        if (way === "back") keytten.close();
        await vi.waitFor(() => expect(host()).toBeNull());
        expect(JSON.stringify(heard)).not.toContain(user.nsec);
    });

    it("is offered only to an account with a secret key", async () => {
        const user = account();
        const keytten = create({ methods: ["nsec", "npub"] });
        await keytten.core.loginWithNpub(npubEncode(user.pubkey));
        void keytten.openAccount();
        await find("[data-logout]");
        expect(host()!.shadowRoot!.querySelector("[data-export]")).toBeNull();
        keytten.close();
    });

    it("goes away with the session, together with what it shows", async () => {
        const user = account();
        const keytten = create({ allowPlainStorage: true });
        await keytten.core.loginWithNsec(user.nsec, "plain");
        const { closed } = await openExport(keytten);
        await type("new-password", PASSWORD);
        await type("confirm-password", PASSWORD);
        await submit();
        await find("[data-exported-key]");
        const root = host()!.shadowRoot!;
        (await find("[data-show-key]")).click();
        await vi.waitFor(() => expect(root.innerHTML).toContain("ncryptsec1"));
        keytten.logout();
        await closed;
        await vi.waitFor(() => expect(root.innerHTML).not.toContain("ncryptsec1"));
        expect(host()).toBeNull();
    });
});

describe("writing out only what is saved", () => {
    it("never takes a typed key for one that is not saved", async () => {
        const user = account();
        const unlock = vi.fn();
        const keyExport = createKeyExport({
            pubkey: user.pubkey,
            storage: localStorage,
            storageKeys: createLoginStorageKeys("test-"),
            nip49Codec: createInlineNip49Codec(),
            passkeyUnlock: { unlock },
            logger: { error: vi.fn() },
            isSignedIn: () => true,
        });
        expect(keyExport.mode).toBe("none");
        const typed = { password: PASSWORD, currentPassword: PASSWORD, nsec: user.nsec };
        await expect(keyExport.run(typed)).resolves.toEqual({ ok: false, error: "nsec_not_saved" });
        await expect(keyExport.runNsec(typed)).resolves.toEqual({ ok: false, error: "nsec_not_saved" });
        expect(unlock).not.toHaveBeenCalled();
    });
});

describe("the form for writing the key out", () => {
    /** With the encrypted form chosen, as most of these are about it. */
    function setup(mode: KeyExport["mode"], run: KeyExport["run"] = async () => ({ ok: false, error: "cancelled" })) {
        const runNsec = vi.fn<KeyExport["runNsec"]>(async () => ({ ok: false, error: "cancelled" }));
        const keyExport = { mode, run: vi.fn(run), runNsec };
        const onDone = vi.fn();
        const { container, unmount } = render(ExportKey, { messages: getMessages("en"), pubkey: account().pubkey, keyExport, onDone });
        const atFirst = [...container.querySelectorAll<HTMLInputElement>("input[name=kind]")].map(({ value, checked }) => [value, checked]);
        container.querySelector<HTMLInputElement>("input[value=ncryptsec]")?.click();
        flushSync();
        const field = (name: string) => container.querySelector<HTMLInputElement>(`input[name=${name}]`)!;
        const submit = () => container.querySelector<HTMLButtonElement>("button[type=submit]")!.click();
        return { container, keyExport, atFirst, field, submit, unmount };
    }

    it.each(["encrypted", "passkey", "plain"] as const)("offers the nsec first, and writes nothing out unasked, for a key saved as %s", async (mode) => {
        const { container, keyExport, atFirst } = setup(mode);
        expect(atFirst).toEqual([["nsec", true], ["ncryptsec", false]]);
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(keyExport.run).not.toHaveBeenCalled();
        expect(keyExport.runNsec).not.toHaveBeenCalled();
        expect(container.querySelector("[data-exported-key]")).toBeNull();
    });

    it.each(["nsec1", "nostr:nsec1", " ncryptsec1", "nostr:ncryptsec1"])("takes no %s that a password manager fills in as a password", (start) => {
        const { field } = setup("encrypted");
        input(field("password"), PASSWORD);
        input(field("password"), `${start}${"q".repeat(58)}`);
        expect(field("password").value).toBe(PASSWORD);
        expect(field("password").type).toBe("password");
    });

    it("asks for the passkey right at the click, with only a password typed", async () => {
        const { container, keyExport, field, submit } = setup("passkey", async () => ({ ok: true, ncryptsec: NCRYPTSEC }));
        expect(field("password")).toBeNull();
        input(field("new-password"), PASSWORD);
        input(field("confirm-password"), PASSWORD);
        submit();
        // At once, or the browser would refuse the prompt.
        expect(keyExport.run).toHaveBeenCalledWith({ password: PASSWORD });
        await vi.waitFor(() => expect(container.querySelector("[data-exported-key]")).not.toBeNull());
    });

    it("asks for the passkey right at the click for the nsec too, with nothing typed", async () => {
        const { container, keyExport, field, submit } = setup("passkey");
        container.querySelector<HTMLInputElement>("input[value=nsec]")!.click();
        await vi.waitFor(() => expect(field("new-password")).toBeNull());
        expect(container.querySelector("input[name=username]")).toBeNull();
        submit();
        expect(keyExport.runNsec).toHaveBeenCalledWith({});
        expect(keyExport.run).not.toHaveBeenCalled();
    });

    it("forgets what was typed when the user chooses the other kind", async () => {
        const { container, keyExport, field, submit } = setup("encrypted");
        const choose = (kind: string) => container.querySelector<HTMLInputElement>(`input[value=${kind}]`)!.click();
        input(field("password"), PASSWORD);
        choose("nsec");
        await vi.waitFor(() => expect(field("password").value).toBe(""));
        input(field("password"), PASSWORD);
        submit();
        await vi.waitFor(() => expect(keyExport.runNsec).toHaveBeenCalledWith({ currentPassword: PASSWORD }));
        choose("ncryptsec");
        await vi.waitFor(() => expect(field("password").value).toBe(""));
    });

    it("drops an answer that comes after it was left", async () => {
        let answer!: (result: { ok: true; ncryptsec: string }) => void;
        const { container, keyExport, field, submit, unmount } = setup("passkey", () => new Promise((resolve) => { answer = resolve; }));
        input(field("new-password"), PASSWORD);
        input(field("confirm-password"), PASSWORD);
        submit();
        expect(keyExport.run).toHaveBeenCalledOnce();
        unmount();
        answer({ ok: true, ncryptsec: NCRYPTSEC });
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(container.innerHTML).not.toContain("exported");
        expect(document.body.innerHTML).not.toContain("ncryptsec1");
    });

    it("asks for what the key needs by now when it was saved in another way meanwhile", async () => {
        const { keyExport, field, submit } = setup("plain");
        input(field("new-password"), PASSWORD);
        input(field("confirm-password"), PASSWORD);
        keyExport.mode = "encrypted";
        submit();
        await vi.waitFor(() => expect(field("password")).not.toBeNull());
        expect(field("new-password")).toBeNull();
        expect(keyExport.run).not.toHaveBeenCalled();
    });

    it("keeps the current password when a new one is filled into every password field", async () => {
        const { keyExport, field, submit } = setup("encrypted");
        input(field("password"), PASSWORD);
        field("other-password").click();
        await vi.waitFor(() => expect(field("new-password")).not.toBeNull());
        for (const name of ["password", "new-password", "confirm-password"]) input(field(name), OTHER_PASSWORD);
        await vi.waitFor(() => expect(field("password").value).toBe(PASSWORD));
        // The other way round too.
        input(field("password"), OTHER_PASSWORD);
        expect(field("password").value).toBe(PASSWORD);
        submit();
        await vi.waitFor(() => expect(keyExport.run).toHaveBeenCalledWith({ currentPassword: PASSWORD, password: OTHER_PASSWORD }));
    });

    it("takes no key that a password manager fills in as the current password", async () => {
        const { keyExport, field, submit } = setup("encrypted");
        const current = field("password");
        for (const key of [account().nsec, NCRYPTSEC]) {
            input(current, key);
            expect(current.value).toBe("");
            // Some only say that it changed.
            current.value = key;
            current.dispatchEvent(new Event("change", { bubbles: true }));
            expect(current.value).toBe("");
        }
        submit();
        input(current, PASSWORD);
        input(current, account().nsec);
        expect(current.value).toBe(PASSWORD);
        submit();
        await vi.waitFor(() => expect(keyExport.run.mock.calls).toEqual([[{ currentPassword: PASSWORD }]]));
    });

    it("takes no key that a password manager fills in as the new password", () => {
        const { field } = setup("plain");
        for (const name of ["new-password", "confirm-password"]) {
            input(field(name), PASSWORD);
            input(field(name), account().nsec);
            expect(field(name).value).toBe(PASSWORD);
        }
    });

    it("asks for nothing more when the key was removed at the last moment", async () => {
        const { container, field, submit } = setup("plain", async () => ({ ok: false, error: "nsec_not_saved" }));
        input(field("new-password"), PASSWORD);
        input(field("confirm-password"), PASSWORD);
        submit();
        await vi.waitFor(() => expect(container.querySelector("[role=alert]")?.textContent).toContain("not saved on this device"));
        expect(container.querySelector("input")).toBeNull();
    });

    it("shows a message of its own for each failure, never the code", async () => {
        for (const [error, text] of [
            ["storage", "Could not export"], ["something-new", "Could not export"], ["identity_mismatch", "not the secret key of this account"],
            ["passkey_cancelled", "cancelled"], ["wrong-password", "Wrong password"],
        ]) {
            const { container, field, submit, unmount } = setup("plain", async () => ({ ok: false, error: error! }));
            input(field("new-password"), PASSWORD);
            input(field("confirm-password"), PASSWORD);
            submit();
            await vi.waitFor(() => expect(container.querySelector("[role=alert]")?.textContent, error).toContain(text));
            unmount();
        }
    });
});
