import { finalizeEvent, generateSecretKey, getPublicKey, type EventTemplate } from "nostr-tools";
import { npubEncode, nsecEncode } from "nostr-tools/nip19";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createKeytten, type Keytten, type KeyttenOptions } from "../src";
import { FakeRelay, took } from "./fakeRelay";

const COLLECTOR = "wss://collector.example/";
const OWN = ["wss://a.example/", "wss://b.example/"];
const PASSWORD = "correct horse battery";

let created: Keytten[] = [];

function create(options: Partial<KeyttenOptions> = {}): Keytten {
    const keytten = createKeytten({
        appName: "Test", locale: "en", methods: ["nsec"], profileRelays: [COLLECTOR], publishNewAccount: OWN, ...options,
    });
    created.push(keytten);
    return keytten;
}

const bytesToHex = (bytes: Uint8Array) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

const root = () => document.querySelector<HTMLElement>("[data-keytten]")?.shadowRoot;

async function find<T extends HTMLElement = HTMLElement>(selector: string): Promise<T> {
    return vi.waitFor(() => {
        const found = root()?.querySelector<T>(selector);
        if (!found) throw new Error(`${selector} is not shown`);
        return found;
    }, 10_000);
}

async function type(selector: string, value: string): Promise<HTMLInputElement> {
    const input = await find<HTMLInputElement>(selector);
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    return input;
}

/** Makes an account in the dialog, up to where it is logged in. */
async function makeAccount(keytten: Keytten) {
    const before = keytten.session.value.pubkey;
    const opened = keytten.open();
    (await find("[data-create]")).click();
    (await find("[data-show-key]")).click();
    (await find("input[name=noted]:not(:disabled)")).click();
    (await find("[data-next]:not(:disabled)")).click();
    (await find("input[value=none]")).click();
    (await find("button.primary[type=submit]")).click();
    await vi.waitFor(() => {
        expect(keytten.session.value.isAuthenticated).toBe(true);
        expect(keytten.session.value.pubkey).not.toBe(before);
    });
    return { opened, pubkey: keytten.session.value.pubkey };
}

const published = () => FakeRelay.all.flatMap(({ events }) => events).map(({ event }) => event);

beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    FakeRelay.all = [];
    FakeRelay.behavior = () => "accepts";
    vi.stubGlobal("WebSocket", FakeRelay);
    vi.stubGlobal("isSecureContext", true);
    HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
});

afterEach(() => {
    for (const keytten of created) keytten.destroy();
    created = [];
    delete (window as { nostr?: unknown }).nostr;
    vi.unstubAllGlobals();
    expect(root()).toBeUndefined();
});

describe("a new account", () => {
    it("publishes its name and relays when the user says so", async () => {
        const keytten = create();
        const { opened, pubkey } = await makeAccount(keytten);
        await find("[data-publish-notice]");
        // Focus is not on what publishes, and the button waits a moment.
        expect(root()!.activeElement).toBe(await find("[data-publish-notice]"));
        expect((await find<HTMLButtonElement>("[data-publish]")).disabled).toBe(true);
        expect(root()!.textContent).toContain("cannot be removed completely");
        expect(root()!.innerHTML).not.toContain("nsec1");
        await type("input[name=name]", "  Kitten ");
        expect(published()).toEqual([]);

        (await find("[data-publish]:not(:disabled)")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey });
        for (const relay of [...OWN, COLLECTOR]) {
            expect(took(relay, 0)).toMatchObject({ pubkey, content: '{"name":"Kitten"}' });
            expect(took(relay, 10002)).toMatchObject({ pubkey, tags: OWN.map((url) => ["r", url]) });
        }
        // Shown at once, without asking the relays again.
        void keytten.openAccount();
        await vi.waitFor(() => expect(root()?.textContent).toContain("Kitten"));
        keytten.close();
    });

    it.each([
        ["the skip button", async () => (await find("[data-skip-publish]")).click()],
        ["the close button", async () => root()!.querySelector<HTMLElement>("header button")!.click()],
        ["Escape", async () => root()!.querySelector("dialog")!.dispatchEvent(new Event("cancel", { cancelable: true }))],
        ["the page", async (keytten: Keytten) => keytten.close()],
    ])("is logged in and publishes nothing after %s", async (_, leave) => {
        const onAccountCreated = vi.fn();
        const keytten = create({ onAccountCreated });
        const { opened, pubkey } = await makeAccount(keytten);
        await type("input[name=name]", "Kitten");
        expect(onAccountCreated).not.toHaveBeenCalled();
        await leave(keytten);
        await expect(opened).resolves.toEqual({ ok: true, pubkey });
        expect(keytten.session.value).toMatchObject({ isAuthenticated: true, pubkey });
        expect(onAccountCreated.mock.calls).toEqual([[pubkey]]);
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(published()).toEqual([]);
    });

    it("stays logged in when nothing could be published, and can try again", async () => {
        FakeRelay.behavior = () => "refuses";
        const keytten = create({ profileRelays: false });
        const { opened, pubkey } = await makeAccount(keytten);
        await type("input[name=name]", "Kitten");
        (await find("[data-publish]:not(:disabled)")).click();
        await vi.waitFor(() => expect(root()!.querySelector("[role=alert]")!.textContent).toContain("Could not publish"));
        expect(keytten.session.value).toMatchObject({ isAuthenticated: true, pubkey });

        FakeRelay.behavior = () => "accepts";
        expect((await find<HTMLInputElement>("input[name=name]")).value).toBe("Kitten");
        (await find("[data-publish]:not(:disabled)")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey });
        expect(took(OWN[0]!, 0)).toBeDefined();
    });

    it("goes on when the dialog is closed meanwhile, but ends with the login", async () => {
        const keytten = create();
        const { opened } = await makeAccount(keytten);
        (await find("[data-publish]:not(:disabled)")).click();
        keytten.close();
        await expect(opened).resolves.toMatchObject({ ok: true });
        await vi.waitFor(() => expect(took(COLLECTOR, 10002)).toBeDefined());

        FakeRelay.all = [];
        FakeRelay.behavior = () => "is silent";
        const second = await makeAccount(keytten);
        await type("input[name=name]", "Kitten");
        (await find("[data-publish]:not(:disabled)")).click();
        await vi.waitFor(() => expect(published()).toHaveLength(2));
        keytten.logout();
        await expect(second.opened).resolves.toEqual({ ok: false, error: "cancelled" });
        await vi.waitFor(() => expect(FakeRelay.all.every(({ closed }) => closed)).toBe(true));
        expect(published()).toHaveLength(2);
    });

    it("never publishes a key that was put in for the name", async () => {
        const keytten = create();
        const { opened } = await makeAccount(keytten);
        const key = generateSecretKey();
        const alert = () => root()!.querySelector("[role=alert]")!.textContent;
        const input = await find<HTMLInputElement>("input[name=name]");
        // The browser would cut a pasted key short before anything here sees it.
        expect(input.hasAttribute("maxlength")).toBe(false);
        for (const entered of [nsecEncode(key), bytesToHex(key), `0x${bytesToHex(key)}`]) {
            await type("input[name=name]", entered);
            expect(input.value).toBe("");
            await vi.waitFor(() => expect(alert()).toContain("looked like a secret key"));
            await type("input[name=name]", "Kitten");
            await vi.waitFor(() => expect(alert()).toBe(""));

            // Also when it got there without an event.
            input.value = entered;
            (await find("[data-publish]:not(:disabled)")).click();
            await vi.waitFor(() => expect(alert()).toContain("looked like a secret key"));
            expect(input.value).toBe("");
        }
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(published()).toEqual([]);
        keytten.close();
        await opened;
    });

    it("cuts no name short, but asks for a shorter one", async () => {
        const keytten = create();
        const { opened, pubkey } = await makeAccount(keytten);
        const input = await type("input[name=name]", "a".repeat(51));
        (await find("[data-publish]:not(:disabled)")).click();
        await vi.waitFor(() => expect(root()!.querySelector("[role=alert]")!.textContent).toBe("Use a name of 50 characters or fewer"));
        expect(input.value).toHaveLength(51);
        expect(published()).toEqual([]);

        await type("input[name=name]", "a".repeat(50));
        (await find("[data-publish]:not(:disabled)")).click();
        await expect(opened).resolves.toEqual({ ok: true, pubkey });
        expect(took(OWN[0]!, 0)).toMatchObject({ content: JSON.stringify({ name: "a".repeat(50) }) });
    });

    it.each<[string, Partial<KeyttenOptions>]>([
        ["the page turned it off", { publishNewAccount: false }],
        ["the page may publish by itself", { publishNewAccount: undefined, onAccountCreated: () => {} }],
    ])("is not asked when %s", async (_, options) => {
        const keytten = create(options);
        const { opened, pubkey } = await makeAccount(keytten);
        await expect(opened).resolves.toEqual({ ok: true, pubkey });
        expect(published()).toEqual([]);
    });

    it("refuses relays it cannot use", () => {
        for (const publishNewAccount of [[], ["ws://relay.example"], "wss://relay.example", null]) {
            expect(() => create({ publishNewAccount: publishNewAccount as string[] })).toThrow(TypeError);
        }
    });
});

// Both events replace what an account has, so this must hold whatever else changes.
describe("an account from before", () => {
    it("is never asked about and publishes nothing, however it logs in", async () => {
        const key = generateSecretKey();
        const [nsec, pubkey] = [nsecEncode(key), getPublicKey(key)];
        Object.assign(window, { nostr: {
            getPublicKey: async () => pubkey,
            signEvent: async (event: EventTemplate) => finalizeEvent(event, key),
        } });
        const keytten = create({ methods: ["nip07", "nsec", "npub"], publishNewAccount: true });
        const logIn = async (method: string, fill: () => Promise<unknown>) => {
            const opened = keytten.open();
            (await find(`[data-method=${method}]:not(:disabled)`)).click();
            await fill();
            await expect(opened).resolves.toEqual({ ok: true, pubkey });
            expect(root()).toBeUndefined();
        };
        const submit = async () => (await find("button.primary[type=submit]")).click();

        await logIn("nip07", async () => {});
        keytten.logout();
        await logIn("npub", async () => { await type("input[name=npub]", npubEncode(pubkey)); await submit(); });
        keytten.logout();
        await logIn("nsec", async () => { await type("input[name=nsec]", nsec); (await find("input[value=none]")).click(); await submit(); });
        await logIn("nsec", async () => {
            await type("input[name=nsec]", nsec);
            (await find("input[value=encrypted]")).click();
            for (const name of ["new-password", "confirm-password"]) await type(`input[name=${name}]`, PASSWORD);
            await submit();
        });

        // Back after a reload, by the unlock.
        keytten.destroy();
        const reloaded = create({ methods: ["nip07", "nsec", "npub"], publishNewAccount: true });
        const opened = reloaded.open();
        await type("input[type=password]", PASSWORD);
        await submit();
        await expect(opened).resolves.toEqual({ ok: true, pubkey });

        // Started at a new account, and left for the key that is there already.
        reloaded.logout();
        const other = reloaded.open();
        (await find("[data-create]")).click();
        await find("[data-new-key]");
        (await find("header button")).click();
        (await find("[data-method=nip07]:not(:disabled)")).click();
        await expect(other).resolves.toMatchObject({ ok: true, pubkey });

        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(published()).toEqual([]);
    });
});
