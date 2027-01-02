import type { NostrEvent } from "nosskey-iframe";
import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { createNosskeyService, type NosskeyServiceState } from "../src/nosskey/nosskeyService";

const ownerKey = generateSecretKey();
const otherKey = generateSecretKey();
const owner = getPublicKey(ownerKey);
const template = { kind: 1, content: "test", tags: [], created_at: 1 };

function createFixture() {
    const container = document.createElement("div");
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    container.append(iframe);
    const client = {
        iframe,
        ready: vi.fn(async () => {}),
        getPublicKey: vi.fn(async () => owner),
        signEvent: vi.fn(async (_event: NostrEvent) => finalizeEvent({ ...template }, ownerKey)),
        destroy: vi.fn(),
    };
    const createClient = vi.fn(async () => client);
    return { client, container, createClient };
}

function setup() {
    const { client, container, createClient } = createFixture();
    const service = createNosskeyService({ createClient });
    const dispose = service.attach(container);
    return { client, createClient, service, dispose };
}

describe("Nosskey requests", () => {
    it("constructs lazily and sends only the canonical unsigned fields", async () => {
        const { service, createClient, client, dispose } = setup();
        const signer = service.signer(owner, () => true);
        await expect(signer.getPublicKey()).resolves.toBe(owner);
        expect(createClient).not.toHaveBeenCalled();
        const event = { ...template, pubkey: "untrusted", id: "untrusted", sig: "untrusted" };
        await expect(signer.signEvent(event)).resolves.toMatchObject({ pubkey: owner });
        expect(Object.keys(client.signEvent.mock.calls[0]?.[0] ?? {}).sort()).toEqual(["content", "created_at", "kind", "tags"]);
        await expect(service.readPublicKey(() => true)).resolves.toBe(owner);
        expect(createClient).toHaveBeenCalledTimes(1);
        dispose();
        expect(client.destroy).toHaveBeenCalledTimes(1);
    });

    it("signs a NIP-42 AUTH event through the passkey approval", async () => {
        const { service, client, dispose } = setup();
        const auth = {
            kind: 22242,
            created_at: 2,
            content: "",
            tags: [["relay", "wss://relay.example.com/"], ["challenge", "challenge-1"]],
        };
        client.signEvent.mockImplementationOnce(async (event) => finalizeEvent({
            kind: event.kind, created_at: event.created_at!, content: event.content, tags: event.tags!,
        }, ownerKey));
        await expect(service.signer(owner, () => true).signEvent(auth)).resolves.toMatchObject({
            kind: 22242, pubkey: owner, tags: auth.tags,
        });
        expect(client.signEvent).toHaveBeenCalledWith(auth);
        dispose();
    });

    it("distinguishes a verified different account from a modified payload", async () => {
        const { service, client, dispose } = setup();
        const valid = finalizeEvent({ ...template }, otherKey);
        client.signEvent.mockResolvedValueOnce(valid).mockResolvedValueOnce({ ...valid, content: "modified" });
        const signer = service.signer(owner, () => true);
        await expect(signer.signEvent(template)).rejects.toMatchObject({ code: "identity_mismatch" });
        await expect(signer.signEvent(template)).rejects.toMatchObject({ code: "invalid_result" });
        dispose();
    });

    it.each([
        ["PRF secret not available", "passkey_prf_unavailable"],
        ["WebAuthn is not supported on sites with TLS certificate errors.", "passkey_connection_security"],
        ["Authentication failed", "passkey_failed"],
        ["The operation either timed out or was not allowed. See: https://www.w3.org/TR/webauthn-2/#sctn-privacy-considerations-client.", "passkey_failed"],
        ["Unrecognized host diagnostic", "signing_failed"],
    ])("reports a safe signing error for a host INTERNAL response (%s)", async (message, reason) => {
        const { service, client, dispose } = setup();
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        client.signEvent.mockRejectedValueOnce(Object.assign(new Error(message), { code: "INTERNAL" }));

        try {
            await expect(service.signer(owner, () => true).signEvent(template)).rejects.toMatchObject({
                code: reason, message: `nosskey.${reason}`,
            });
            expect(service.state.notice).toBe(reason);
            expect(warn).toHaveBeenCalledExactlyOnceWith("nosskey_iframe_request_failed", { code: "INTERNAL", reason });
        } finally {
            warn.mockRestore();
            dispose();
        }
    });

    it("encrypts and decrypts through the approval, and drops the answer of an ended session", async () => {
        const { service, client, dispose } = setup();
        const nip44 = {
            encrypt: vi.fn(async (_peer: string, text: string) => `sealed:${text}`),
            decrypt: vi.fn(async (_peer: string, text: string) => text.slice(7)),
        };
        Object.assign(client, { nip44 });
        let current = true;
        const signer = service.signer(owner, () => current);
        await expect(signer.nip44.encrypt(owner, "hello")).resolves.toBe("sealed:hello");
        await expect(signer.nip44.decrypt(owner, "sealed:hello")).resolves.toBe("hello");
        expect(nip44.encrypt).toHaveBeenCalledWith(owner, "hello");
        nip44.decrypt.mockImplementationOnce(async () => { current = false; return "late"; });
        await expect(signer.nip44.decrypt(owner, "sealed:late")).rejects.toMatchObject({ code: "cancelled" });
        dispose();
    });

    it("reports a failed decryption by its code, without the host's text", async () => {
        const { service, client, dispose } = setup();
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        try {
            const { nip44 } = service.signer(owner, () => true);
            // A client of the page's own that cannot encrypt.
            await expect(nip44.encrypt(owner, "hello")).rejects.toMatchObject({ code: "cipher_failed" });
            Object.assign(client, {
                nip44: { decrypt: async () => { throw Object.assign(new Error("invalid MAC of hello"), { code: "INTERNAL" }); } },
            });
            await expect(nip44.decrypt(owner, "sealed")).rejects.toMatchObject({ code: "cipher_failed", message: "nosskey.cipher_failed" });
            expect(service.state.notice).toBe("cipher_failed");
            expect(warn).toHaveBeenCalledExactlyOnceWith("nosskey_iframe_request_failed", { code: "INTERNAL", reason: "cipher_failed" });
        } finally {
            warn.mockRestore();
            dispose();
        }
    });

    it("releases a stuck approval and cancels requests queued on that iframe", async () => {
        const { service, client, createClient, dispose } = setup();
        client.getPublicKey.mockImplementationOnce(() => {
            client.iframe.style.display = "block";
            return new Promise((_, reject) => {
                client.destroy.mockImplementationOnce(() => reject(new Error("destroyed")));
            });
        });
        const first = expect(service.readPublicKey(() => true)).rejects.toMatchObject({ code: "cancelled" });
        await vi.waitFor(() => expect(service.state.visible).toBe(true));
        const queued = expect(service.readPublicKey(() => true)).rejects.toMatchObject({ code: "cancelled" });

        service.dismissApproval();
        expect(service.state.visible).toBe(false);
        await Promise.all([first, queued]);
        expect(client.getPublicKey).toHaveBeenCalledOnce();
        expect(client.destroy).toHaveBeenCalledOnce();

        client.iframe.style.display = "none";
        await expect(service.readPublicKey(() => true)).resolves.toBe(owner);
        expect(createClient).toHaveBeenCalledTimes(2);
        dispose();
    });

    /** The host shows an approval and waits, until the client is destroyed. */
    function askAndWait({ client }: Pick<ReturnType<typeof setup>, "client">) {
        client.signEvent.mockImplementationOnce(() => {
            client.iframe.style.display = "block";
            return new Promise((_, reject) => {
                client.destroy.mockImplementationOnce(() => {
                    // The next client has an iframe of its own.
                    client.iframe.style.display = "none";
                    reject(new Error("destroyed"));
                });
            });
        });
    }

    it("takes the approval of a request that is given up away, and goes on with the next one", async () => {
        const fixture = setup();
        const { service, client, createClient, dispose } = fixture;
        askAndWait(fixture);
        const stop = new AbortController();
        const given = expect(service.signer(owner, () => true, stop.signal).signEvent(template)).rejects.toMatchObject({ code: "cancelled" });
        await vi.waitFor(() => expect(service.state.visible).toBe(true));
        const next = service.signer(owner, () => true).signEvent(template);
        expect(service.state.pending).toBe(2);

        stop.abort();
        expect(service.state).toMatchObject({ visible: false, pending: 1, notice: null });
        expect(client.destroy).toHaveBeenCalledOnce();
        await given;
        await expect(next).resolves.toMatchObject({ pubkey: owner });
        expect(createClient).toHaveBeenCalledTimes(2);
        expect(service.state).toMatchObject({ visible: false, pending: 0, notice: null });
        dispose();
    });

    it("leaves the open approval alone when another request is given up", async () => {
        const fixture = setup();
        const { service, client, createClient, dispose } = fixture;
        let approve!: () => void;
        client.signEvent.mockImplementationOnce(() => {
            client.iframe.style.display = "block";
            return new Promise((resolve) => {
                approve = () => {
                    client.iframe.style.display = "none";
                    resolve(finalizeEvent({ ...template }, ownerKey));
                };
            });
        });
        const open = service.signer(owner, () => true).signEvent(template);
        await vi.waitFor(() => expect(service.state.visible).toBe(true));
        const stop = new AbortController();
        const signer = service.signer(owner, () => true, stop.signal);
        const waiting = expect(signer.signEvent(template)).rejects.toMatchObject({ code: "cancelled" });
        stop.abort();
        expect(service.state).toMatchObject({ visible: true, pending: 1 });
        // Given up before it began.
        await expect(signer.signEvent(template)).rejects.toMatchObject({ code: "cancelled" });
        expect(service.state.pending).toBe(1);

        approve();
        await expect(open).resolves.toMatchObject({ pubkey: owner });
        await waiting;
        expect(client.signEvent).toHaveBeenCalledOnce();
        await expect(service.signer(owner, () => true, new AbortController().signal).signEvent(template)).resolves.toMatchObject({ pubkey: owner });
        expect(client.destroy).not.toHaveBeenCalled();
        expect(createClient).toHaveBeenCalledOnce();
        expect(service.state).toMatchObject({ visible: false, pending: 0 });
        dispose();
    });

    it("keeps the iframe for the next request when one is given up while it loads, or is answered", async () => {
        const { service, client, createClient, dispose } = setup();
        let load!: () => void;
        client.ready.mockImplementationOnce(() => new Promise((resolve) => { load = resolve; }));
        const stop = new AbortController();
        const given = expect(service.signer(owner, () => true, stop.signal).signEvent(template)).rejects.toMatchObject({ code: "cancelled" });
        await vi.waitFor(() => expect(client.ready).toHaveBeenCalled());
        stop.abort();
        load();
        await given;
        expect(client.signEvent).not.toHaveBeenCalled();

        const late = new AbortController();
        await service.signer(owner, () => true, late.signal).signEvent(template);
        late.abort();
        expect(client.destroy).not.toHaveBeenCalled();
        expect(createClient).toHaveBeenCalledOnce();
        expect(service.state.pending).toBe(0);
        dispose();
    });

    it("discards stale requests and waits for a timed-out approval to close", async () => {
        const { service, client, dispose } = setup();
        let expire!: (error: Error) => void;
        client.getPublicKey.mockImplementationOnce(() => {
            client.iframe.style.display = "block";
            return new Promise((_, reject) => { expire = reject; });
        });
        const first = service.readPublicKey(() => true);
        const timedOut = expect(first).rejects.toMatchObject({ code: "timeout" });
        await vi.waitFor(() => expect(client.getPublicKey).toHaveBeenCalledTimes(1));
        let current = true;
        const second = expect(service.readPublicKey(() => current)).rejects.toMatchObject({ code: "cancelled" });
        const third = service.readPublicKey(() => true);
        expire(new Error("Nosskey iframe request timed out after 60000ms."));
        await timedOut;
        expect(client.getPublicKey).toHaveBeenCalledTimes(1);
        current = false;
        client.iframe.style.display = "none";
        await second;
        await expect(third).resolves.toBe(owner);
        expect(client.getPublicKey).toHaveBeenCalledTimes(2);
        dispose();
    });
});

describe("Nosskey state", () => {
    it("reports each change of the approval state once, as a copy", async () => {
        const { client, container, createClient } = createFixture();
        const states: NosskeyServiceState[] = [];
        const visibility: boolean[] = [];
        const notices: unknown[] = [];
        let theme: "neutral-dark" | "neutral-light" = "neutral-light";
        const service = createNosskeyService({
            createClient,
            theme: () => theme,
            onStateChange: (state) => { states.push(state); },
            onVisibilityChange: (visible) => { visibility.push(visible); },
            onNoticeChange: (notice) => { notices.push(notice); },
        });
        const dispose = service.attach(container);
        theme = "neutral-dark";
        let answer!: (pubkey: string) => void;
        client.getPublicKey.mockImplementationOnce(() => {
            client.iframe.style.display = "block";
            return new Promise<string>((resolve) => { answer = resolve; });
        });

        try {
            const initial = service.state;
            const read = service.readPublicKey(() => true);
            await vi.waitFor(() => expect(service.state.visible).toBe(true));
            expect(service.state).not.toBe(initial);
            client.iframe.style.display = "none";
            await vi.waitFor(() => expect(service.state.visible).toBe(false));
            answer(owner);
            await expect(read).resolves.toBe(owner);

            expect(visibility).toEqual([false, true, false]);
            expect(states.map(({ visible, pending, theme }) => ({ visible, pending, theme }))).toEqual([
                { visible: false, pending: 1, theme: "neutral-light" },
                { visible: false, pending: 1, theme: "neutral-dark" },
                { visible: true, pending: 1, theme: "neutral-dark" },
                { visible: false, pending: 1, theme: "neutral-dark" },
                { visible: false, pending: 0, theme: "neutral-dark" },
            ]);
            expect(states.every((state) => state.notice === null)).toBe(true);
            expect(states.at(-1)).not.toBe(service.state);
            expect(states.at(-1)).toEqual(service.state);
            expect(notices).toEqual([null]);
        } finally {
            dispose();
        }
    });

    it("keeps the same state object while nothing changes", () => {
        const { service, dispose } = setup();
        const before = service.state;
        service.clearNotice();
        expect(service.state).toBe(before);
        dispose();
    });
});

describe("Nosskey options", () => {
    it("starts the iframe light by default, whatever the page's classes say", async () => {
        const { container, createClient } = createFixture();
        const service = createNosskeyService({ createClient });
        const dispose = service.attach(container);
        container.ownerDocument.documentElement.classList.add("dark");
        try {
            await expect(service.readPublicKey(() => true)).resolves.toBe(owner);
            expect(createClient).toHaveBeenCalledWith(container, "neutral-light");
            expect(service.state.theme).toBe("neutral-light");
        } finally {
            container.ownerDocument.documentElement.classList.remove("dark");
            dispose();
        }
    });

    it("passes a fixed theme, and reads a theme function again when the iframe restarts", async () => {
        const fixed = createFixture();
        const fixedThemes: string[] = [];
        const fixedService = createNosskeyService({
            createClient: fixed.createClient,
            theme: "neutral-dark",
            onStateChange: (state) => { fixedThemes.push(state.theme); },
        });
        expect(fixedService.state.theme).toBe("neutral-dark");
        const disposeFixed = fixedService.attach(fixed.container);
        await expect(fixedService.readPublicKey(() => true)).resolves.toBe(owner);
        expect(fixed.createClient).toHaveBeenCalledWith(fixed.container, "neutral-dark");
        expect(fixedThemes.length).toBeGreaterThan(0);
        expect(fixedThemes.every((theme) => theme === "neutral-dark")).toBe(true);
        disposeFixed();

        const { container, createClient } = createFixture();
        let theme: "neutral-dark" | "neutral-light" = "neutral-dark";
        const service = createNosskeyService({ createClient, theme: () => theme });
        const dispose = service.attach(container);
        await expect(service.readPublicKey(() => true)).resolves.toBe(owner);
        theme = "neutral-light";
        service.dismissApproval();
        await expect(service.readPublicKey(() => true)).resolves.toBe(owner);
        expect(createClient).toHaveBeenNthCalledWith(1, container, "neutral-dark");
        expect(createClient).toHaveBeenNthCalledWith(2, container, "neutral-light");
        dispose();
    });

    it("sends failed iframe requests to the logger instead of the console", async () => {
        const { client, container, createClient } = createFixture();
        const logger = { warn: vi.fn() };
        const consoleWarn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const service = createNosskeyService({ createClient, logger });
        const dispose = service.attach(container);
        client.getPublicKey.mockRejectedValueOnce(Object.assign(new Error("host text"), { code: "NOT_AUTHORIZED" }));
        try {
            await expect(service.readPublicKey(() => true)).rejects.toMatchObject({ code: "connection" });
            expect(logger.warn).toHaveBeenCalledExactlyOnceWith("nosskey_iframe_request_failed", { code: "NOT_AUTHORIZED" });
            expect(consoleWarn).not.toHaveBeenCalled();
        } finally {
            consoleWarn.mockRestore();
            dispose();
        }
    });
});
