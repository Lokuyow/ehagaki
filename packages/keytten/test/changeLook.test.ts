import type { Nip46Approval } from "keytten-core/nip46/types";
import { generateSecretKey, type EventTemplate } from "nostr-tools";
import { nsecEncode } from "nostr-tools/nip19";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createKeytten, type Keytten, type KeyttenOptions } from "../src";
import { getMessages, type KeyttenLocale } from "../src/i18n";
import { createLive } from "../src/live";
import { createSignerApprovals } from "../src/signerApproval";
import { createLook } from "../src/ui/theme";
import { clients, nosskeyPubkey } from "./fakeNosskey";

vi.mock("nosskey-iframe", () => import("./fakeNosskey"));

const PASSWORD = "correct horse battery";
const NOTE: EventTemplate = { kind: 1, content: "hello", tags: [], created_at: 1_700_000_000 };
const [en, ja] = [getMessages("en"), getMessages("ja")];

let created: Keytten[] = [];

function create(options: Partial<KeyttenOptions> = {}): Keytten {
    const keytten = createKeytten({ appName: "Test", locale: "en", theme: "light", methods: ["nsec"], profileRelays: false, ...options });
    created.push(keytten);
    return keytten;
}

const hosts = () => [...document.querySelectorAll<HTMLElement>("[data-keytten]")];
const themes = () => hosts().map((host) => host.dataset.theme);

async function find<T extends HTMLElement = HTMLElement>(selector: string): Promise<T> {
    return vi.waitFor(() => {
        const found = hosts().map((host) => host.shadowRoot!.querySelector<T>(selector)).find(Boolean);
        if (!found) throw new Error(`${selector} is not shown`);
        return found;
    }, 10_000);
}

const text = async (selector: string) => (await find(selector)).textContent!.trim();

async function type(selector: string, value: string): Promise<HTMLInputElement> {
    const input = await find<HTMLInputElement>(selector);
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    return input;
}

beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    clients.length = 0;
    vi.stubGlobal("isSecureContext", true);
    HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
    HTMLDialogElement.prototype.close ??= function close(this: HTMLDialogElement) { this.open = false; };
});

afterEach(() => {
    for (const keytten of created) keytten.destroy();
    created = [];
    vi.unstubAllGlobals();
    expect(hosts()).toHaveLength(0);
});

describe("the language and the theme after createKeytten", () => {
    it("change while an account is made, and leave its key and what was typed", async () => {
        const keytten = create({ publishNewAccount: false });
        const opened = keytten.open({ startWith: "createAccount" });
        (await find("[data-show-key]")).click();
        const code = await find("[data-new-key] code");
        const nsec = code.textContent;
        const noted = await find<HTMLInputElement>("input[name=noted]");
        noted.click();
        noted.focus();

        keytten.setLocale("ja");
        keytten.setTheme("dark");
        expect(themes()).toEqual(["dark"]);
        await vi.waitFor(async () => expect(await text("h1")).toBe(ja.createAccount));
        expect((await find("dialog")).lang).toBe("ja");
        expect(await text("[data-next]")).toBe(ja.next);
        // The same elements, so nothing in them started anew.
        expect(await find("[data-new-key] code")).toBe(code);
        expect(code.textContent).toBe(nsec);
        expect(await find("input[name=noted]")).toBe(noted);
        expect(noted.checked).toBe(true);
        expect(hosts()[0]!.shadowRoot!.activeElement).toBe(noted);

        (await find("[data-next]:not(:disabled)")).click();
        (await find("input[value=encrypted]")).click();
        const typed = [await type("input[name=new-password]", PASSWORD), await type("input[name=confirm-password]", PASSWORD)];
        typed[1]!.focus();
        keytten.setLocale("en");
        await vi.waitFor(async () => expect(await text("legend")).toBe(en.storageLabel));
        expect(typed.map((input) => [input.isConnected, input.value, input.type])).toEqual([[true, PASSWORD, "password"], [true, PASSWORD, "password"]]);
        expect((await find<HTMLInputElement>("input[value=encrypted]")).checked).toBe(true);
        expect(hosts()[0]!.shadowRoot!.activeElement).toBe(typed[1]);
        expect(localStorage).toHaveLength(0);
        (await find("button.primary[type=submit]")).click();
        await expect(opened).resolves.toMatchObject({ ok: true });
    });

    it("change the account screen and the button, and hold for what is shown later", async () => {
        const keytten = create({ accountButton: true, multipleAccounts: false });
        keytten.setTheme("dark");
        await keytten.core.loginWithNsec(nsecEncode(generateSecretKey()), "encrypted", PASSWORD);
        const button = await find("button[data-position]");
        void keytten.openAccount();
        expect(await text(".kind")).toBe(`${en.nsecTitle} · ${en.keyEncrypted}`);
        expect(themes()).toEqual(["dark", "dark"]);

        keytten.setLocale("ja");
        keytten.setTheme("auto");
        await vi.waitFor(async () => expect(await text(".kind")).toBe(`${ja.nsecTitle} · ${ja.keyEncrypted}`));
        expect(await text("h1")).toBe(ja.accountTitle);
        expect(button.lang).toBe("ja");
        expect(button.getAttribute("aria-label")).toContain(ja.accountTitle);
        expect(themes()).toEqual(["auto", "auto"]);

        // Its way of keeping the key is read again as before.
        (await find("[data-change-storage]")).click();
        await vi.waitFor(async () => expect(await text("h1")).toBe(ja.changeStorageTitle));
        keytten.close();
        keytten.logout();
        void keytten.open();
        await find("[data-method=nsec]");
        expect(await text("h1")).toBe(ja.title);
        keytten.close();
    });

    it("refuse what createKeytten would not understand", async () => {
        const keytten = create();
        expect(() => keytten.setLocale("fr" as "en")).toThrow(TypeError);
        expect(() => keytten.setTheme("blue" as "dark")).toThrow(TypeError);
        void keytten.open();
        expect(await text("h1")).toBe(en.title);
        expect(themes()).toEqual(["light"]);
        keytten.close();
        keytten.destroy();
        // Nothing is left to change.
        keytten.setLocale("ja");
        keytten.setTheme("dark");
    });

    it("change the screen for a signer app's page, where the button stays ready", async () => {
        vi.stubGlobal("open", vi.fn(() => null));
        const locale = createLive<KeyttenLocale>("en");
        const look = createLook("light");
        const approvals = createSignerApprovals({ locale, look, logger: console });
        const ended = new AbortController();
        const approval: Nip46Approval = { url: "https://signer.example/", signal: ended.signal, cancel: () => ended.abort() };
        approvals.ask(approval);
        const button = await find<HTMLButtonElement>("[data-approve]:not(:disabled)");
        button.click();
        await vi.waitFor(async () => expect(await text("[role=status]")).toBe(en.approvalWaiting));
        locale.set("ja");
        look.theme.set("dark");
        await vi.waitFor(async () => expect(await text("[role=status]")).toBe(ja.approvalWaiting));
        expect(themes()).toEqual(["dark"]);
        expect(await find("[data-approve]")).toBe(button);
        expect(button.disabled).toBe(false);
        expect(approval.signal.aborted).toBe(false);
        approvals.destroy();
    });

    it("change Nosskey's approval, and never take an open one away", async () => {
        vi.stubGlobal("PublicKeyCredential", class {});
        Object.defineProperty(navigator, "credentials", { configurable: true, value: {} });
        try {
            const keytten = create({ methods: ["nosskey"] });
            await expect(keytten.core.loginWithNosskey()).resolves.toEqual({ ok: true, pubkey: nosskeyPubkey });
            expect(clients.map(({ options }) => options.theme)).toEqual(["neutral-light"]);

            const shown = (index: number) => vi.waitFor(() => expect(clients[index]?.iframe.style.display).toBe("block"));
            const first = keytten.signEvent(NOTE);
            await shown(0);
            keytten.setLocale("ja");
            keytten.setTheme("dark");
            await vi.waitFor(async () => expect(await text("h1")).toBe(ja.nosskeyApprovalTitle));
            expect(clients[0]!.iframe.isConnected).toBe(true);
            clients[0]!.approve();
            await expect(first).resolves.toMatchObject({ pubkey: nosskeyPubkey });

            // The frame takes its theme only while it loads, so the next approval gets another one.
            await vi.waitFor(() => expect(clients[0]!.iframe.isConnected).toBe(false));
            const second = keytten.signEvent(NOTE);
            await shown(1);
            expect(clients[1]!.options.theme).toBe("neutral-dark");
            clients[1]!.approve();
            await expect(second).resolves.toMatchObject({ pubkey: nosskeyPubkey });

            // The language is not the frame's, so it stays.
            keytten.setLocale("en");
            const third = keytten.signEvent(NOTE);
            await shown(1);
            clients[1]!.approve();
            await third;
            expect(clients).toHaveLength(2);
        } finally {
            delete (navigator as { credentials?: unknown }).credentials;
        }
    });
});
