import { readFileSync } from "node:fs";
import { finalizeEvent, generateSecretKey, getPublicKey, nip44, type EventTemplate } from "nostr-tools";
import { nsecEncode } from "nostr-tools/nip19";
import { beforeAll, describe, expect, it, vi } from "vitest";

const PASSWORD = "correct horse battery";

const byId = (id: string) => document.getElementById(id)!;
const signedIn = (pubkey: string) => vi.waitFor(() => expect(byId("status").dataset.pubkey).toBe(pubkey), 10_000);

/** The open dialog's element for the selector, once it is there. */
function find<T extends HTMLElement = HTMLElement>(selector: string): Promise<T> {
    return vi.waitFor(() => {
        const found = document.querySelector("[data-keytten]")?.shadowRoot?.querySelector<T>(selector);
        if (!found) throw new Error(`${selector} is not shown`);
        return found;
    }, 10_000);
}

async function type(selector: string, value: string): Promise<void> {
    const input = await find<HTMLInputElement>(selector);
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
}

/** Presses the button and gives what it shows, which must be something new. */
async function encrypt(): Promise<string> {
    const before = byId("result").textContent;
    byId("encrypt").click();
    return vi.waitFor(() => {
        const shown = byId("result").textContent!;
        expect(shown).toMatch(/^暗号化して、元に戻せました/);
        expect(shown).not.toBe(before);
        return shown;
    }, 10_000);
}

beforeAll(async () => {
    localStorage.clear();
    sessionStorage.clear();
    vi.stubGlobal("isSecureContext", true);
    HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
    const page = new DOMParser().parseFromString(readFileSync("examples/keytten-demo/index.html", "utf8"), "text/html");
    document.body.innerHTML = page.body.innerHTML;
});

describe("keytten demo", () => {
    it("shows each encryption, with every kind of account in turn", async () => {
        const extensionKey = generateSecretKey();
        const extensionPubkey = getPublicKey(extensionKey);
        const shared = (peer: string) => nip44.v2.utils.getConversationKey(extensionKey, peer);
        (window as { nostr?: unknown }).nostr = {
            getPublicKey: async () => extensionPubkey,
            signEvent: async (event: EventTemplate) => finalizeEvent(event, extensionKey),
            nip44: {
                encrypt: async (peer: string, text: string) => nip44.v2.encrypt(text, shared(peer)),
                decrypt: async (peer: string, payload: string) => nip44.v2.decrypt(payload, shared(peer)),
            },
        };
        await import("../src/main");

        byId("open").click();
        (await find("[data-method=nip07]:not(:disabled)")).click();
        await signedIn(extensionPubkey);
        await encrypt();
        await encrypt();

        // Another account, with an nsec: what the first one did goes away.
        const key = generateSecretKey();
        byId("account").click();
        (await find("[data-switch]")).click();
        (await find("[data-method=nsec]")).click();
        await type("input[name=nsec]", nsecEncode(key));
        (await find("input[value=encrypted]")).click();
        await type("input[name=new-password]", PASSWORD);
        await type("input[name=confirm-password]", PASSWORD);
        (await find("button.primary")).click();
        await signedIn(getPublicKey(key));
        expect(byId("result").textContent).toBe("");
        await encrypt();
        await encrypt();

        // One made here.
        byId("account").click();
        (await find("[data-switch]")).click();
        (await find("[data-create]")).click();
        (await find("input[name=noted]")).click();
        (await find("[data-next]:not(:disabled)")).click();
        (await find("input[value=none]")).click();
        (await find("button.primary[type=submit]")).click();
        await vi.waitFor(() => expect(byId("status").dataset.pubkey).not.toBe(getPublicKey(key)), 10_000);
        await encrypt();

        // Back to the nsec, unlocked with its password.
        byId("account").click();
        (await find(`[data-account="${getPublicKey(key)}"]`)).click();
        await type("input[name=password]", PASSWORD);
        (await find("button.primary")).click();
        await signedIn(getPublicKey(key));
        await encrypt();

        byId("logout").click();
        expect(byId("result").textContent).toBe("");
        expect(byId("event").textContent).toBe("");
        // Compiles the dialog and derives a key from the password three times.
    }, 60_000);
});
