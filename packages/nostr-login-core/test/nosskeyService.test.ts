import type { NostrEvent } from "nosskey-iframe";
import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { createNosskeyService } from "../src/nosskey/nosskeyService";

const ownerKey = generateSecretKey();
const otherKey = generateSecretKey();
const owner = getPublicKey(ownerKey);
const template = { kind: 1, content: "test", tags: [], created_at: 1 };

function setup() {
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
    it("reports every change of the approval state as a copy", async () => {
        const { client, createClient } = setup();
        const states: unknown[] = [];
        const visibility: boolean[] = [];
        const notices: unknown[] = [];
        const service = createNosskeyService({
            createClient,
            onStateChange: (state) => { states.push(state); },
            onVisibilityChange: (visible) => { visibility.push(visible); },
            onNoticeChange: (notice) => { notices.push(notice); },
        });
        const container = client.iframe.parentElement!;
        const dispose = service.attach(container);
        container.ownerDocument.documentElement.classList.add("dark");
        client.getPublicKey.mockImplementationOnce(async () => {
            client.iframe.style.display = "block";
            await Promise.resolve();
            client.iframe.style.display = "none";
            return owner;
        });

        try {
            await expect(service.readPublicKey(() => true)).resolves.toBe(owner);
            await vi.waitFor(() => expect(visibility).toContain(false));
            expect(states).toContainEqual(expect.objectContaining({ pending: 1 }));
            expect(states).toContainEqual(expect.objectContaining({ theme: "neutral-dark" }));
            expect(states).toContainEqual(expect.objectContaining({ visible: true }));
            expect(states.at(-1)).toMatchObject({ pending: 0, visible: false, notice: null, theme: "neutral-dark" });
            expect(states.at(-1)).not.toBe(service.state);
            expect(visibility).toContain(true);
            expect(notices).toContain(null);
            expect(service.state).toMatchObject({ pending: 0, visible: false, theme: "neutral-dark" });
        } finally {
            container.ownerDocument.documentElement.classList.remove("dark");
            dispose();
        }
    });
});
