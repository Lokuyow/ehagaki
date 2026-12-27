import { readFileSync } from "node:fs";
import { finalizeEvent, generateSecretKey, getPublicKey, nip44, type EventTemplate } from "nostr-tools";
import { nsecEncode } from "nostr-tools/nip19";
import { beforeAll, describe, expect, it, vi } from "vitest";

/** Who the page asks relays about, and what they answer. */
const getProfile = vi.hoisted(() => vi.fn(async (_pubkey: string): Promise<unknown> => null));
vi.mock("../src/profile", () => ({ getProfile }));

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
        let answer!: (profile: unknown) => void;
        getProfile.mockReturnValueOnce(new Promise((resolve) => { answer = resolve; }));
        await import("../src/main");
        await vi.waitFor(() => expect(document.body.dataset.ready).toBe("signed-out"));
        expect(getProfile).not.toHaveBeenCalled();
        expect(byId("account").hidden).toBe(true);
        expect(byId("open").hidden).toBe(false);
        // Both in one place.
        expect(byId("open").parentElement).toBe(byId("account").parentElement);

        byId("open").click();
        (await find("[data-method=nip07]:not(:disabled)")).click();
        await signedIn(extensionPubkey);
        // Gray shapes until the relays answer.
        const picture = byId("account-picture") as HTMLImageElement;
        await vi.waitFor(() => expect(byId("account").classList).toContain("loading"));
        expect(byId("account").hidden).toBe(false);
        expect(byId("open").hidden).toBe(true);
        expect(byId("account").getAttribute("aria-label")).toBe("アカウント");
        expect(picture.hidden).toBe(true);
        answer({ name: "  Kitten ", picture: "https://picture.keytten.test/kitten.png" });
        await vi.waitFor(() => expect(byId("account-name").textContent).toBe("Kitten"));
        expect(byId("account").classList).not.toContain("loading");
        // The name is shown once.
        expect(byId("status").textContent).not.toContain("Kitten");
        expect(picture.hidden).toBe(false);
        expect(picture.src).toBe("https://picture.keytten.test/kitten.png");
        // The person stands in for a picture that does not load.
        picture.dispatchEvent(new Event("error"));
        expect(picture.hidden).toBe(true);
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
        await vi.waitFor(() => expect(byId("account").classList).not.toContain("loading"));
        expect(byId("account-name").textContent).toBe("アカウント");
        expect(picture.hidden).toBe(true);
        expect(picture.hasAttribute("src")).toBe(false);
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
        // Asked as on a site that sets nothing. Pressing "Publish" would reach real relays.
        await find("[data-publish]");
        (await find("[data-skip-publish]")).click();
        await vi.waitFor(() => expect(byId("status").dataset.pubkey).not.toBe(getPublicKey(key)), 10_000);
        await encrypt();

        // Back to the nsec, unlocked with its password.
        byId("account").click();
        await find(`[data-account="${extensionPubkey}"]`);
        (await find(`[data-account="${getPublicKey(key)}"]`)).click();
        await type("input[name=password]", PASSWORD);
        (await find("button.primary")).click();
        await signedIn(getPublicKey(key));
        await encrypt();
        // Each account that logged in, once, and nobody else. The new one again after its dialog, for the name it may have published.
        expect(new Set(getProfile.mock.calls.flat()).size).toBe(3);
        expect(getProfile).toHaveBeenCalledTimes(4);
        expect(byId("status").textContent).toContain("プロフィールは見つかりませんでした");

        byId("logout").click();
        await signedIn("");
        expect(byId("account").hidden).toBe(true);
        expect(byId("result").textContent).toBe("");
        expect(byId("event").textContent).toBe("");
        // Compiles the dialog and derives a key from the password three times.
    }, 60_000);

    it("uses the chosen settings once the button is pressed, and keeps a login until then", async () => {
        const choose = (selector: string) => document.querySelector<HTMLInputElement>(`#settings ${selector}`)!.click();
        const key = generateSecretKey();
        byId("open").click();
        (await find("[data-method=nsec]")).click();
        await type("input[name=nsec]", nsecEncode(key));
        (await find("input[value=none]")).click();
        (await find("button.primary")).click();
        await signedIn(getPublicKey(key));

        choose("[name=theme][value=dark]");
        choose("[name=methods][value=nip46]");
        choose("[name=accent][value=purple]");
        expect(byId("code").textContent).toContain('methods: ["nip07", "nosskey", "nsec"],\n  theme: "dark",');
        expect(byId("css-code").textContent).toContain("--keytten-accent: ");
        expect(new URLSearchParams(location.search).get("methods")).toBe("nip07,nosskey,nsec");
        expect(document.documentElement.dataset.theme).toBe("auto");
        expect(byId("bar").hidden).toBe(false);
        expect(byId("unapplied-key").hidden).toBe(false);
        expect(byId("status").dataset.pubkey).toBe(getPublicKey(key));

        byId("apply").click();
        await signedIn("");
        // The bar goes, and no other one comes.
        expect(byId("bar").hidden).toBe(true);
        await vi.waitFor(() => expect(byId("applied").textContent).toBe("設定を反映しました"));
        expect(document.documentElement.dataset.theme).toBe("dark");
        byId("open").click();
        await find("[data-method=nsec]");
        expect(document.querySelector<HTMLElement>("[data-keytten]")!.dataset.theme).toBe("dark");
        expect(document.querySelector("[data-keytten]")!.shadowRoot!.querySelector("[data-method=nip46]")).toBeNull();
        (await find("header button:last-child")).click();

        document.querySelector<HTMLElement>("[data-language=en]")!.click();
        await vi.waitFor(() => expect(byId("status").textContent).toBe("Not logged in"));
        byId("open").click();
        expect((await find("h1")).textContent).toBe("Log in");
        (await find("header button:last-child")).click();
        await vi.waitFor(() => expect(byId("result").textContent).toBe("The login was cancelled"));

        // With keytten's button in a corner, the page's own is gone, and comes back without it.
        choose("[name=button][value=bottom-right]");
        byId("apply").click();
        await vi.waitFor(() => expect(document.body.dataset.ready).toBe("signed-out"));
        expect(query("[data-position]")).toBeNull();
        expect(byId("open").hidden).toBe(false);
        byId("open").click();
        (await find("[data-method=nip07]:not(:disabled)")).click();
        await vi.waitFor(() => expect(byId("status").dataset.method).toBe("nip07"), 10_000);
        await find("[data-position]");
        expect(byId("account").hidden).toBe(true);
        // It has no name, so the page shows that.
        expect(byId("status").querySelector("strong")!.textContent).toBe("Kitten");
        expect(byId("open").hidden).toBe(true);
        choose("[name=button][value=none]");
        byId("apply").click();
        await vi.waitFor(() => expect(byId("account").hidden).toBe(false), 10_000);
        expect(query("[data-position]")).toBeNull();
        expect(byId("status").querySelector("strong")).toBeNull();

        // No key ever reaches the page or its address.
        expect(document.documentElement.outerHTML + location.href).not.toContain("nsec1");
    }, 60_000);
});
