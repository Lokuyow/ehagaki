import { finalizeEvent, generateSecretKey, getPublicKey, type EventTemplate } from "nostr-tools";

/** In place of nosskey-iframe: `vi.mock("nosskey-iframe", () => import("./fakeNosskey"))`. */

const key = generateSecretKey();
export const nosskeyPubkey = getPublicKey(key);

/** Every client made so far. Its host asks for an approval of each signature, which `approve` gives. */
export const clients: NosskeyIframeClient[] = [];

export class NosskeyIframeClient {
    readonly iframe = document.createElement("iframe");
    approve = (): void => {};
    private fail = (_error: Error): void => {};

    constructor(readonly options: { container: HTMLElement; theme?: string }) {
        this.iframe.style.display = "none";
        options.container.append(this.iframe);
        clients.push(this);
    }

    async ready() {}

    async getPublicKey() {
        return nosskeyPubkey;
    }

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
}
