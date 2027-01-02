import { readFileSync } from "node:fs";
import { finalizeEvent, generateSecretKey, getPublicKey, nip44, type EventTemplate } from "nostr-tools";
import { nsecEncode } from "nostr-tools/nip19";
import { beforeAll, describe, expect, it, vi } from "vitest";

/** Who the relays were asked about. */
const asked: string[] = [];
/** What they know, which may take a while. */
const profiles = new Map<string, Promise<unknown>>();

/** A relay that answers from `profiles`, in place of the network. */
class FakeRelay {
    onopen: (() => void) | null = null;
    onmessage: ((event: { data: string }) => void) | null = null;
    constructor() { queueMicrotask(() => this.onopen?.()); }
    send(data: string): void {
        const [kind, id, filter] = JSON.parse(data) as [string, string, { authors: string[] }];
        if (kind !== "REQ") throw new Error(`the page sent ${kind}`);
        const [pubkey] = filter.authors;
        asked.push(...filter.authors);
        void Promise.resolve(profiles.get(pubkey)).then((event) => {
            this.onmessage?.({ data: JSON.stringify(event ? ["EVENT", id, event] : ["EOSE", id]) });
        });
    }
    close(): void { this.onmessage = null; }
}

const PASSWORD = "correct horse battery";

const byId = (id: string) => document.getElementById(id)!;
const signedIn = (pubkey: string) => vi.waitFor(() => expect(byId("status").dataset.pubkey).toBe(pubkey), 10_000);

/** keytten's element for the selector: in the dialog, or its button in a corner. */
function query<T extends HTMLElement = HTMLElement>(selector: string): T | null {
    for (const host of document.querySelectorAll("[data-keytten]")) {
        const found = host.shadowRoot?.querySelector<T>(selector);
        if (found) return found;
    }
    return null;
}

/** The same, once it is there. */
function find<T extends HTMLElement = HTMLElement>(selector: string): Promise<T> {
    return vi.waitFor(() => {
        const found = query<T>(selector);
        if (!found) throw new Error(`${selector} is not shown`);
        return found;
    }, 10_000);
}

/** keytten's button in the page's own element. */
const accountButton = () => document.querySelector("#account [data-keytten]")?.shadowRoot?.querySelector("button") ?? null;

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
    vi.stubGlobal("WebSocket", FakeRelay);
    HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
    const page = new DOMParser().parseFromString(readFileSync("examples/keytten-demo/index.html", "utf8"), "text/html");
    document.body.innerHTML = page.body.innerHTML;
    // index.html's own script does this.
    document.documentElement.lang = "ja";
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
        let answer!: (event: unknown) => void;
        profiles.set(extensionPubkey, new Promise((resolve) => { answer = resolve; }));
        await import("../src/main");
        await vi.waitFor(() => expect(document.body.dataset.ready).toBe("signed-out"));
        expect(asked).toEqual([]);
        expect(byId("open").hidden).toBe(false);
        expect(accountButton()).toBeNull();

        byId("open").click();
        (await find("[data-method=nip07]:not(:disabled)")).click();
        await signedIn(extensionPubkey);
        // keytten's button is in the place of the login button, with gray shapes until the relays answer.
        await vi.waitFor(() => expect(accountButton()!.querySelectorAll(".skeleton")).toHaveLength(2), 10_000);
        expect(byId("open").hidden).toBe(true);
        answer(finalizeEvent({
            kind: 0, tags: [], created_at: 1_700_000_000,
            content: JSON.stringify({ name: "kitten", display_name: " Kitten ", picture: "https://picture.keytten.test/kitten.png" }),
        }, extensionKey));
        await vi.waitFor(() => expect(accountButton()!.textContent!.trim()).toBe("Kitten"));
        expect(accountButton()!.querySelector("img")!.src).toBe("https://picture.keytten.test/kitten.png");
        await encrypt();
        await encrypt();

        // Another account, with an nsec: what the first one did goes away.
        const key = generateSecretKey();
        accountButton()!.click();
        (await find("[data-switch]")).click();
        (await find("[data-method=nsec]")).click();
        await type("input[name=nsec]", nsecEncode(key));
        (await find("input[value=encrypted]")).click();
        await type("input[name=new-password]", PASSWORD);
        await type("input[name=confirm-password]", PASSWORD);
        (await find("button.primary")).click();
        await signedIn(getPublicKey(key));
        expect(byId("result").textContent).toBe("");
        await vi.waitFor(() => expect(accountButton()!.textContent!.trim()).toMatch(/^npub1.+…/));
        expect(accountButton()!.querySelector("img")).toBeNull();
        await encrypt();
        await encrypt();

        // One made here.
        accountButton()!.click();
        (await find("[data-switch]")).click();
        (await find("[data-create]")).click();
        (await find("[data-show-key]")).click();
        (await find("input[name=noted]:not(:disabled)")).click();
        (await find("[data-next]:not(:disabled)")).click();
        (await find("input[value=none]")).click();
        (await find("button.primary[type=submit]")).click();
        // Asked as on a site that sets nothing. Pressing "Publish" would reach real relays.
        await find("[data-publish]");
        (await find("[data-skip-publish]")).click();
        await vi.waitFor(() => expect(byId("status").dataset.pubkey).not.toBe(getPublicKey(key)), 10_000);
        await encrypt();

        // Back to the nsec, unlocked with its password.
        accountButton()!.click();
        await find(`[data-account="${extensionPubkey}"]`);
        (await find(`[data-account="${getPublicKey(key)}"]`)).click();
        await type("input[name=password]", PASSWORD);
        (await find("button.primary")).click();
        await signedIn(getPublicKey(key));
        await encrypt();
        // Each account that logged in, and nobody else.
        expect(new Set(asked).size).toBe(3);

        byId("logout").click();
        await signedIn("");
        expect(accountButton()).toBeNull();
        expect(byId("open").hidden).toBe(false);
        expect(byId("result").textContent).toBe("");
        expect(byId("event").textContent).toBe("");
        // Compiles the dialog and derives a key from the password three times.
    }, 60_000);

    it("uses the chosen settings once the button is pressed, and keeps a login until then", async () => {
        const choose = (selector: string) => document.querySelector<HTMLInputElement>(`#settings ${selector}`)!.click();
        /** What the button and the lines at it say now, by their ids. */
        const offer = () => ["apply-login", "apply-account", "apply-logout", "apply-unlock"].filter((id) => !byId(id).hidden);
        const canApply = () => byId("apply").getAttribute("aria-disabled") === "false";
        const canReset = () => byId("reset").getAttribute("aria-disabled") === "false";
        expect(canApply()).toBe(false);
        expect(canReset()).toBe(false);
        expect(offer()).toEqual(["apply-login"]);
        const key = generateSecretKey();
        byId("open").click();
        (await find("[data-method=nsec]")).click();
        await type("input[name=nsec]", nsecEncode(key));
        (await find("input[value=none]")).click();
        (await find("button.primary")).click();
        await signedIn(getPublicKey(key));
        expect(canApply()).toBe(false);
        expect(offer()).toEqual(["apply-account"]);

        choose("[name=theme][value=dark]");
        choose("[name=methods][value=nip46]");
        choose("[name=accent][value=purple]");
        expect(byId("code").textContent).toContain('methods: ["nip07", "nosskey", "nsec"],\n  theme: "dark",');
        expect(byId("code").textContent).toContain('\n  colors: { accent: "#b48ae0" },\n');
        expect(new URLSearchParams(location.search).get("methods")).toBe("nip07,nosskey,nsec");
        expect(document.documentElement.dataset.theme).toBe("auto");
        expect(canApply()).toBe(true);
        // This key is not saved.
        expect(offer()).toEqual(["apply-account", "apply-logout"]);
        expect(byId("status").dataset.pubkey).toBe(getPublicKey(key));

        byId("apply").focus();
        byId("apply").click();
        await signedIn("");
        expect(canApply()).toBe(false);
        expect(offer()).toEqual(["apply-login"]);
        await vi.waitFor(() => expect(byId("applied").textContent).toBe("反映しました"));
        expect(document.activeElement).toBe(byId("apply"));
        expect(document.documentElement.dataset.theme).toBe("dark");
        byId("open").click();
        await find("[data-method=nsec]");
        expect(document.querySelector<HTMLElement>("[data-keytten]")!.dataset.theme).toBe("dark");
        expect(document.querySelector("[data-keytten]")!.shadowRoot!.querySelector("[data-method=nip46]")).toBeNull();
        (await find("header button:last-child")).click();

        document.querySelector<HTMLElement>("[data-language=en]")!.click();
        expect(byId("applied").textContent).toBe("");
        await vi.waitFor(() => expect(byId("status").textContent).toBe("Not logged in"));
        byId("open").click();
        expect((await find("h1")).textContent).toBe("Log in");
        (await find("header button:last-child")).click();
        await vi.waitFor(() => expect(byId("result").textContent).toBe("The login was cancelled"));

        // In a corner, the button is not in the page's own place too. It comes back there.
        choose("[name=button][value=bottom-right]");
        byId("apply").click();
        await vi.waitFor(() => expect(document.body.dataset.ready).toBe("signed-out"));
        expect(byId("open").hidden).toBe(false);
        byId("open").click();
        (await find("[data-method=nip07]:not(:disabled)")).click();
        await vi.waitFor(() => expect(byId("status").dataset.method).toBe("nip07"), 10_000);
        await find("[data-position]");
        expect(accountButton()).toBeNull();
        expect(byId("open").hidden).toBe(true);
        choose("[name=button][value=page]");
        choose("[name=profile][value=none]");
        choose("[name=show][value=icon]");
        // The extension brings the login back, unless it is no longer offered.
        expect(offer()).toEqual(["apply-account"]);
        choose("[name=methods][value=nip07]");
        expect(offer()).toEqual(["apply-account", "apply-logout"]);
        choose("[name=methods][value=nip07]");
        expect(offer()).toEqual(["apply-account"]);
        asked.length = 0;
        byId("apply").click();
        await vi.waitFor(() => expect(accountButton()).not.toBeNull(), 10_000);
        expect(query("[data-position]")).toBeNull();
        // The icon alone.
        expect(accountButton()!.textContent!.trim()).toBe("");
        expect(byId("open").hidden).toBe(true);
        expect(byId("asks").hidden).toBe(true);
        expect(asked).toEqual([]);

        // A locked key has keytten's button to unlock it, and no login button beside it.
        accountButton()!.click();
        (await find("[data-switch]")).click();
        (await find("[data-method=nsec]")).click();
        await type("input[name=nsec]", nsecEncode(key));
        (await find("input[value=encrypted]")).click();
        await type("input[name=new-password]", PASSWORD);
        await type("input[name=confirm-password]", PASSWORD);
        (await find("button.primary")).click();
        await signedIn(getPublicKey(key));
        choose("[name=shape][value=square]");
        expect(offer()).toEqual(["apply-account", "apply-unlock"]);
        choose("[name=shape][value=default]");
        // As it was, so there is nothing to apply.
        expect(canApply()).toBe(false);
        expect(offer()).toEqual(["apply-account"]);
        choose("[name=shape][value=square]");
        byId("apply").click();
        await vi.waitFor(() => expect(document.body.dataset.ready).toBe("locked"));
        await vi.waitFor(() => expect(accountButton()?.getAttribute("aria-label")).toMatch(/^Unlock/), 10_000);
        expect(offer()).toEqual(["apply-account"]);
        expect(byId("open").hidden).toBe(true);

        // Back to the defaults: at once but in keytten itself, and not in the page's language.
        choose("[name=locale][value=ja]");
        const code = byId("code").textContent;
        expect(canReset()).toBe(true);
        byId("reset").click();
        expect(canReset()).toBe(false);
        expect(canApply()).toBe(true);
        expect([...new URLSearchParams(location.search).keys()]).toEqual(["lang"]);
        expect(document.querySelector<HTMLInputElement>("#settings [name=locale][value=auto]")!.checked).toBe(true);
        expect(document.querySelectorAll("#settings [name=methods]:checked")).toHaveLength(4);
        expect(byId("code").textContent).not.toBe(code);
        expect(byId("code").textContent).not.toMatch(/locale|theme|colors|methods/);
        expect(document.documentElement.dataset.theme).toBe("dark");
        expect(accountButton()?.getAttribute("aria-label")).toMatch(/^Unlock/);

        // Without the key there is nothing to unlock, so the way in is back.
        accountButton()!.click();
        (await find("[data-logout]")).click();
        (await find(".danger[data-logout]")).click();
        await vi.waitFor(() => expect(byId("open").hidden).toBe(false), 10_000);
        expect(accountButton()).toBeNull();

        // No key ever reaches the page or its address.
        expect(document.documentElement.outerHTML + location.href).not.toContain("nsec1");
    }, 60_000);
});
