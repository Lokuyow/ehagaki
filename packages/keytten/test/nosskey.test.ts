import { finalizeEvent, generateSecretKey, getPublicKey, type EventTemplate } from "nostr-tools";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMessages } from "../src/i18n";
import { createKeyttenNosskey, type KeyttenNosskey } from "../src/nosskey";
import { createLook } from "../src/ui/theme";

const NOTE: EventTemplate = { kind: 1, content: "hello", tags: [], created_at: 1_700_000_000 };
const key = generateSecretKey();
const pubkey = getPublicKey(key);

/** nosskey-iframe's client, whose host asks for an approval of each signature. */
const clients = vi.hoisted(() => [] as { approve: () => void; iframe: HTMLIFrameElement; options: { theme?: string } }[]);
vi.mock("nosskey-iframe", () => ({
    NosskeyIframeClient: class {
        readonly iframe = document.createElement("iframe");
        approve = (): void => {};
        private fail = (_error: Error): void => {};

        constructor(readonly options: { container: HTMLElement; theme?: string }) {
            this.iframe.style.display = "none";
            options.container.append(this.iframe);
            clients.push(this);
        }

        async ready() {}

        signEvent(event: EventTemplate) {
            this.iframe.style.display = "block";
            return new Promise((resolve, reject) => {
                this.fail = reject;
                this.approve = () => {
                    this.iframe.style.display = "none";
                    resolve(finalizeEvent({ ...event }, key));
                };
            });
        }

        destroy() {
            this.iframe.remove();
            this.fail(new Error("destroyed"));
        }
    },
}));

const dialog = () => document.querySelector("[data-keytten]")?.shadowRoot?.querySelector("dialog") ?? null;
const isShown = (expected: boolean) => vi.waitFor(() => expect(dialog()?.open).toBe(expected), 10_000);

describe("Nosskey's approval dialog", () => {
    let nosskey: KeyttenNosskey;

    beforeEach(() => {
        clients.length = 0;
        vi.stubGlobal("isSecureContext", true);
        vi.stubGlobal("PublicKeyCredential", class {});
        Object.defineProperty(navigator, "credentials", { configurable: true, value: {} });
        HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
        HTMLDialogElement.prototype.close ??= function close(this: HTMLDialogElement) { this.open = false; };
        nosskey = createKeyttenNosskey({ messages: getMessages("en"), locale: "en", look: createLook("light"), logger: console });
    });

    afterEach(() => {
        nosskey.destroy();
        vi.unstubAllGlobals();
        delete (navigator as { credentials?: unknown }).credentials;
        expect(document.querySelector("[data-keytten]")).toBeNull();
    });

    it("goes away with a signature that is given up, and comes back for the next one", async () => {
        const signer = nosskey.port.signer(pubkey, () => true);
        const stop = new AbortController();
        const given = expect(signer.withSignal!(stop.signal).signEvent(NOTE)).rejects.toMatchObject({ code: "cancelled" });
        await isShown(true);
        stop.abort();
        await given;
        await isShown(false);
        expect(clients[0]!.iframe.isConnected).toBe(false);

        const next = signer.signEvent(NOTE);
        await isShown(true);
        clients[1]!.approve();
        await expect(next).resolves.toMatchObject({ pubkey });
        await isShown(false);
        expect(clients).toHaveLength(2);
    });
});
