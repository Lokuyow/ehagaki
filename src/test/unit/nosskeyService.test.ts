import type { NostrEvent } from "nosskey-iframe";
import { afterEach, describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { authState, clearAuthState, setAuthInitialized, setNosskeyAuth, setNsecAuth } from "../../stores/authStore.svelte";
import { isSameAuthSession } from "@ehagaki/nostr-login-core/sessionLiveness";
import { canUseNosskey, createNosskeyService, nosskeySignerForSession } from "../../lib/nosskeyService.svelte";
import { configureAppRuntimeEnvironment, getAppRuntimeEnvironment } from "../../lib/appRuntimeEnvironment";
import { NosskeyError } from "../../lib/nosskeyErrors";

vi.unmock("../../stores/authStore.svelte");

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
    const service = createNosskeyService(createClient);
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

    it("keeps an approval valid across metadata updates and invalidates same-account re-login", () => {
        try {
            setNosskeyAuth(owner, "npub", "nprofile");
            const session = authState.value;
            setAuthInitialized();
            expect(isSameAuthSession(authState.value, session)).toBe(true);
            clearAuthState();
            setNosskeyAuth(owner, "npub", "nprofile");
            expect(isSameAuthSession(authState.value, session)).toBe(false);
        } finally {
            clearAuthState(false);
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

describe("nosskeySignerForSession", () => {
    const initialRuntimeKind = getAppRuntimeEnvironment().runtimeKind;

    afterEach(() => {
        configureAppRuntimeEnvironment({ runtimeKind: initialRuntimeKind });
        clearAuthState(false);
    });

    it("offers a signer only for a signed-in Nosskey session", async () => {
        configureAppRuntimeEnvironment({ runtimeKind: "standalone" });
        expect(nosskeySignerForSession(authState)).toBeNull();

        setNsecAuth(owner, "npub", "nprofile");
        expect(nosskeySignerForSession(authState)).toBeNull();

        setNosskeyAuth(owner, "npub", "nprofile");
        const signer = nosskeySignerForSession(authState);
        expect(signer).not.toBeNull();
        await expect(signer!.getPublicKey()).resolves.toBe(owner);
    });

    it.each(["iframe", "web-component"] as const)("offers nothing in the %s runtime", (runtimeKind) => {
        configureAppRuntimeEnvironment({ runtimeKind });
        setNosskeyAuth(owner, "npub", "nprofile");

        expect(canUseNosskey()).toBe(false);
        expect(nosskeySignerForSession(authState)).toBeNull();
    });

    it("refuses to sign once the session it was made for has ended", async () => {
        configureAppRuntimeEnvironment({ runtimeKind: "standalone" });
        setNosskeyAuth(owner, "npub", "nprofile");
        const signer = nosskeySignerForSession(authState)!;

        clearAuthState();
        setNosskeyAuth(owner, "npub", "nprofile");

        const error = await signer.signEvent(template).catch((reason: unknown) => reason);
        expect(error).toBeInstanceOf(NosskeyError);
        expect((error as NosskeyError).code).toBe("cancelled");
    });
});
