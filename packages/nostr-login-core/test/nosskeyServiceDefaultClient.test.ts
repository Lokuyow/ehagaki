import { afterEach, describe, expect, it, vi } from "vitest";
import { createNosskeyService, NOSSKEY_IFRAME_URL, type NosskeyEnvironment } from "../src/nosskey/nosskeyService";

const owner = "ab".repeat(32);

const { NosskeyIframeClient } = vi.hoisted(() => ({
    NosskeyIframeClient: vi.fn(function (this: Record<string, unknown>, options: { container: HTMLElement }) {
        const iframe = document.createElement("iframe");
        iframe.style.display = "none";
        options.container.append(iframe);
        Object.assign(this, {
            iframe,
            ready: vi.fn(async () => {}),
            getPublicKey: vi.fn(async () => owner),
            signEvent: vi.fn(),
            destroy: vi.fn(),
        });
    }),
}));

vi.mock("nosskey-iframe", () => ({ NosskeyIframeClient }));

const supported: NosskeyEnvironment = {
    isSecureContext: true,
    publicKeyCredential: function PublicKeyCredential() {},
    credentials: {},
};

function attachTo(service: ReturnType<typeof createNosskeyService>) {
    return service.attach(document.createElement("div"));
}

describe("default Nosskey client", () => {
    afterEach(() => {
        NosskeyIframeClient.mockClear();
        vi.unstubAllGlobals();
    });

    it("reads WebAuthn support from globalThis without an environment", async () => {
        vi.stubGlobal("isSecureContext", true);
        vi.stubGlobal("PublicKeyCredential", function PublicKeyCredential() {});
        vi.stubGlobal("navigator", { credentials: {} });
        const service = createNosskeyService();
        const dispose = attachTo(service);

        await expect(service.readPublicKey(() => true)).resolves.toBe(owner);
        expect(NosskeyIframeClient).toHaveBeenCalledOnce();
        dispose();
    });

    it.each([
        ["not a secure context", { isSecureContext: false }],
        ["no PublicKeyCredential", { PublicKeyCredential: undefined }],
        ["no credentials container", { navigator: {} }],
    ])("refuses without an environment when globalThis has %s", async (_label, overrides) => {
        const globals: Record<string, unknown> = {
            isSecureContext: true,
            PublicKeyCredential: function PublicKeyCredential() {},
            navigator: { credentials: {} },
            ...overrides,
        };
        for (const [name, value] of Object.entries(globals)) vi.stubGlobal(name, value);
        const service = createNosskeyService();
        const dispose = attachTo(service);

        await expect(service.readPublicKey(() => true)).rejects.toMatchObject({ code: "unavailable" });
        expect(NosskeyIframeClient).not.toHaveBeenCalled();
        dispose();
    });

    it("embeds the Nosskey approval page by default", async () => {
        const service = createNosskeyService({ environment: supported });
        const dispose = attachTo(service);

        await expect(service.readPublicKey(() => true)).resolves.toBe(owner);
        expect(NosskeyIframeClient).toHaveBeenCalledWith(expect.objectContaining({ iframeUrl: NOSSKEY_IFRAME_URL, theme: "neutral-light" }));
        expect(NOSSKEY_IFRAME_URL).toBe("https://nosskey.app/#/iframe");
        dispose();
    });

    it("embeds the approval page it is given", async () => {
        const service = createNosskeyService({ environment: supported, iframeUrl: "https://nosskey.example/#/iframe" });
        const dispose = attachTo(service);

        await expect(service.readPublicKey(() => true)).resolves.toBe(owner);
        expect(NosskeyIframeClient).toHaveBeenCalledWith(expect.objectContaining({ iframeUrl: "https://nosskey.example/#/iframe" }));
        dispose();
    });

    it.each([
        ["Nosskey is not offered here", { isAvailable: () => false, environment: supported }],
        ["the page is not a secure context", { environment: { ...supported, isSecureContext: false } }],
        ["the browser has no PublicKeyCredential", { environment: { ...supported, publicKeyCredential: undefined } }],
        ["the browser has no credentials container", { environment: { ...supported, credentials: undefined } }],
    ])("refuses without loading nosskey-iframe when %s", async (_label, options) => {
        const notices: unknown[] = [];
        const service = createNosskeyService({ ...options, onNoticeChange: (notice) => { notices.push(notice); } });
        const dispose = attachTo(service);

        await expect(service.readPublicKey(() => true)).rejects.toMatchObject({ code: "unavailable" });
        expect(NosskeyIframeClient).not.toHaveBeenCalled();
        expect(service.state.notice).toBe("unavailable");
        expect(notices.at(-1)).toBe("unavailable");
        dispose();
    });
});
