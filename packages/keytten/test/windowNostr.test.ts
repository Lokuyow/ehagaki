import { finalizeEvent, generateSecretKey, getPublicKey, verifyEvent, type EventTemplate } from "nostr-tools";
import { nsecEncode } from "nostr-tools/nip19";
import { Nip07AuthService } from "keytten-core/nip07AuthService";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createKeytten, type Keytten, type KeyttenOptions } from "../src";
import { installWindowNostr, type WindowNostr, type WindowNostrProvider } from "../src/windowNostr";

type Page = { nostr?: WindowNostrProvider };
const NOTE: EventTemplate = { kind: 1, content: "hello", tags: [], created_at: 1_700_000_000 };

function fakeProvider(): WindowNostrProvider {
    return { getPublicKey: vi.fn(async () => ""), signEvent: vi.fn() };
}

function account() {
    const key = generateSecretKey();
    const pubkey = getPublicKey(key);
    return {
        nsec: nsecEncode(key),
        pubkey,
        /** An extension that holds the account. */
        extension: {
            getPublicKey: vi.fn(async () => pubkey),
            signEvent: vi.fn(async (event: EventTemplate) => finalizeEvent(event, key)),
        },
    };
}

/** The extension that a login finds, when it waits for one. */
async function waitIn({ extensionHost }: WindowNostr, timeoutMs: number, signal?: AbortSignal): Promise<unknown> {
    const found = await new Nip07AuthService(extensionHost).waitForExtension(timeoutMs, { signal });
    return found ? extensionHost.nostr : undefined;
}

describe("installWindowNostr", () => {
    let provider: WindowNostrProvider;
    beforeEach(() => { provider = fakeProvider(); });
    const fakePage = (nostr?: unknown) => (nostr === undefined ? {} : { nostr }) as Page;

    it("keeps an extension that is already there aside, and gives it back", async () => {
        const extension = fakeProvider();
        const page = fakePage(extension);
        const installed = installWindowNostr(page, provider);
        expect(page.nostr).toBe(provider);
        expect(installed.extensionHost.nostr).toBe(extension);
        await expect(waitIn(installed, 60)).resolves.toBe(extension);
        installed.uninstall();
        expect(page.nostr).toBe(extension);
        page.nostr = undefined;
        expect(page.nostr).toBeUndefined();
    });

    it("finds an extension that is assigned later, never the provider itself", async () => {
        const page = fakePage();
        const installed = installWindowNostr(page, provider);
        expect(installed.extensionHost.nostr).toBeUndefined();
        page.nostr = page.nostr;
        await expect(waitIn(installed, 60)).resolves.toBeUndefined();

        const extension = fakeProvider();
        const waiting = waitIn(installed, 1_000);
        page.nostr = extension;
        await expect(waiting).resolves.toBe(extension);
        expect(page.nostr).toBe(provider);
    });

    it("goes on waiting while something else than an extension is there", async () => {
        const page = fakePage({});
        const installed = installWindowNostr(page, provider);
        await expect(waitIn(installed, 60)).resolves.toBeUndefined();
        const extension = fakeProvider();
        const waiting = waitIn(installed, 1_000);
        page.nostr = extension;
        await expect(waiting).resolves.toBe(extension);
    });

    it("takes no function for an extension, nor something that cannot be looked at", async () => {
        const page = fakePage(Object.assign(() => {}, fakeProvider()));
        const installed = installWindowNostr(page, provider);
        await expect(waitIn(installed, 60)).resolves.toBeUndefined();
        page.nostr = { get getPublicKey(): never { throw new Error("not yet"); } } as unknown as WindowNostrProvider;
        await expect(waitIn(installed, 60)).resolves.toBeUndefined();
        const extension = fakeProvider();
        const waiting = waitIn(installed, 1_000);
        page.nostr = extension;
        await expect(waiting).resolves.toBe(extension);
    });

    it("goes on waiting while the property itself cannot be read", async () => {
        const extension = fakeProvider();
        let isReady = false;
        const page = Object.defineProperty({}, "nostr", {
            get() {
                if (!isReady) throw new Error("not yet");
                return extension;
            },
        });
        const installed = installWindowNostr(page, provider);
        const waiting = waitIn(installed, 1_000);
        await new Promise((resolve) => setTimeout(resolve, 30));
        isReady = true;
        await expect(waiting).resolves.toBe(extension);
    });

    it("lets an extension that redefines the property have it", async () => {
        const page = fakePage();
        const installed = installWindowNostr(page, provider);
        const extension = fakeProvider();
        const waiting = waitIn(installed, 1_000);
        Object.defineProperty(page, "nostr", { value: extension, writable: false, configurable: false });
        await expect(waiting).resolves.toBe(extension);
        expect(page.nostr).toBe(extension);
        installed.uninstall();
        expect(page.nostr).toBe(extension);
    });

    it("leaves a property that cannot be redefined alone", () => {
        const page = fakePage();
        const extension = fakeProvider();
        Object.defineProperty(page, "nostr", { value: extension, writable: false, configurable: false });
        const installed = installWindowNostr(page, provider);
        expect(page.nostr).toBe(extension);
        expect(installed.extensionHost.nostr).toBe(extension);
        installed.uninstall();
        expect(page.nostr).toBe(extension);
    });

    it.each([true, false])("does not take another keytten for the extension (hot reload: %s)", async (reloaded) => {
        const page = fakePage();
        const first = installWindowNostr(page, provider);
        if (reloaded) vi.resetModules();
        const { installWindowNostr: installAgain } = await import("../src/windowNostr");
        const secondProvider = fakeProvider();
        const second = installAgain(page, secondProvider);
        expect(page.nostr).toBe(secondProvider);
        expect(second.extensionHost.nostr).toBeUndefined();
        expect(first.extensionHost.nostr).toBeUndefined();

        const extension = fakeProvider();
        page.nostr = extension;
        expect(second.extensionHost.nostr).toBe(extension);
        expect(first.extensionHost.nostr).toBe(extension);

        first.uninstall();
        expect(page.nostr).toBe(secondProvider);
        second.uninstall();
        expect(page.nostr).toBe(extension);
    });

    it("leaves nothing behind when another keytten took its place", () => {
        const page = fakePage();
        const first = installWindowNostr(page, provider);
        const second = installWindowNostr(page, fakeProvider());
        first.uninstall();
        second.uninstall();
        expect("nostr" in page).toBe(false);
    });

    it("removes the property when no extension came, and stops waiting on abort", async () => {
        const page = fakePage();
        const installed = installWindowNostr(page, provider);
        const abort = new AbortController();
        const waiting = waitIn(installed, 60_000, abort.signal);
        abort.abort();
        await expect(waiting).resolves.toBeUndefined();
        installed.uninstall();
        expect("nostr" in page).toBe(false);
    });
});

describe("createKeytten with windowNostr", () => {
    const page = window as unknown as Page;
    let created: Keytten[] = [];

    function create(options: Partial<KeyttenOptions> = {}): Keytten {
        const keytten = createKeytten({ appName: "Test", locale: "en", methods: ["nsec"], windowNostr: true, ...options });
        created.push(keytten);
        return keytten;
    }
    const hosts = () => document.querySelectorAll<HTMLElement>("[data-keytten]");
    const find = (selector: string) => vi.waitFor(() => {
        const found = hosts()[0]?.shadowRoot?.querySelector<HTMLElement>(selector);
        if (!found) throw new Error(`${selector} is not shown`);
        return found;
    }, 10_000);

    beforeEach(() => {
        localStorage.clear();
        vi.stubGlobal("isSecureContext", true);
        HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
    });

    afterEach(() => {
        for (const keytten of created) keytten.destroy();
        created = [];
        delete page.nostr;
        vi.unstubAllGlobals();
    });

    it("leaves window.nostr alone unless asked, or when an option is refused", () => {
        create({ windowNostr: undefined });
        expect("nostr" in page).toBe(false);
        expect(() => create({ methods: ["nip46"], permissions: ["a,b"] })).toThrow(TypeError);
        expect("nostr" in page).toBe(false);
    });

    it("answers with the session, without the encryption it does not have", async () => {
        const user = account();
        const keytten = create();
        await keytten.core.loginWithNsec(user.nsec, "none");
        await expect(page.nostr!.getPublicKey()).resolves.toBe(user.pubkey);
        const event = await page.nostr!.signEvent(NOTE);
        expect(verifyEvent(event)).toBe(true);
        expect(event.pubkey).toBe(user.pubkey);
        expect("nip04" in page.nostr!).toBe(false);
        expect("nip44" in page.nostr!).toBe(false);
        expect(hosts()).toHaveLength(0);

        const kept = page.nostr!;
        keytten.destroy();
        expect("nostr" in page).toBe(false);
        await expect(kept.getPublicKey()).rejects.toThrow("destroyed");
    });

    it("shows one dialog for calls made while signed out", async () => {
        const user = account();
        const keytten = create();
        const calls = [page.nostr!.getPublicKey(), page.nostr!.getPublicKey()];
        const signed = page.nostr!.signEvent(NOTE);
        const input = await find("[data-method=nsec]").then((button) => { button.click(); return find("input[name=nsec]"); }) as HTMLInputElement;
        expect(hosts()).toHaveLength(1);
        input.value = user.nsec;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        (await find("input[value=none]")).click();
        (await find("button.primary")).click();
        await expect(Promise.all(calls)).resolves.toEqual([user.pubkey, user.pubkey]);
        expect((await signed).pubkey).toBe(user.pubkey);
        expect(keytten.session.value.isAuthenticated).toBe(true);
    });

    it("rejects when the dialog is closed, and asks again next time", async () => {
        const keytten = create();
        for (let count = 0; count < 2; count++) {
            const call = page.nostr!.getPublicKey();
            const rejected = expect(call).rejects.toMatchObject({ code: "not_logged_in", message: "not_logged_in" });
            await find("[data-method=nsec]");
            keytten.close();
            await rejected;
        }
    });

    it.each(["before", "after"])("logs in with an extension that came %s keytten, not with itself", async (when) => {
        const user = account();
        const extension = user.extension as unknown as WindowNostrProvider;
        if (when === "before") page.nostr = extension;
        const keytten = create({ methods: ["nip07"] });
        const call = page.nostr!.getPublicKey();
        if (when === "after") page.nostr = extension;
        (await find("[data-method=nip07]:not(:disabled)")).click();
        await expect(call).resolves.toBe(user.pubkey);
        expect((await page.nostr!.signEvent(NOTE)).pubkey).toBe(user.pubkey);
        expect(user.extension.signEvent).toHaveBeenCalledOnce();
        expect(keytten.session.value.method).toBe("nip07");

        // The next page load finds the extension the same way.
        keytten.destroy();
        expect(page.nostr).toBe(extension);
        await expect(create({ methods: ["nip07"] }).restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
    });
});
