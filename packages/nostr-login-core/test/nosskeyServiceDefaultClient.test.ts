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
        "http://localhost:5173/#/iframe",
        "http://127.0.0.1:5173/#/iframe",
        "http://[::1]:5173/#/iframe",
        "http://nosskey.localhost/#/iframe",
    ])("accepts http on this device while developing (%s)", (iframeUrl) => {
        expect(() => createNosskeyService({ environment: supported, iframeUrl })).not.toThrow();
    });

    it.each([
        ["http on another host", "http://nosskey.example/#/iframe"],
        ["a look-alike of localhost", "http://localhost.evil.example/#/iframe"],
        ["another scheme", "javascript:alert(1)"],
        ["a data URL", "data:text/html,<p>x</p>"],
        ["a relative URL", "/#/iframe"],
        ["a user name", "https://user@nosskey.example/#/iframe"],
        ["a password", "https://user:secret@nosskey.example/#/iframe"],
    ])("refuses an approval page with %s", (_label, iframeUrl) => {
        expect(() => createNosskeyService({ environment: supported, iframeUrl })).toThrow(TypeError);
        expect(NosskeyIframeClient).not.toHaveBeenCalled();
    });

    it("embeds the default approval page for an empty iframeUrl", async () => {
        const service = createNosskeyService({ environment: supported, iframeUrl: "" });
        const dispose = attachTo(service);

        await expect(service.readPublicKey(() => true)).resolves.toBe(owner);
        expect(NosskeyIframeClient).toHaveBeenCalledWith(expect.objectContaining({ iframeUrl: NOSSKEY_IFRAME_URL }));
        dispose();
    });

    it("leaves iframeUrl to a client of its own", () => {
        const createClient = vi.fn();
        expect(() => createNosskeyService({ createClient, iframeUrl: "http://nosskey.example/" })).not.toThrow();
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
