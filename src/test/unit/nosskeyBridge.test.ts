import { afterEach, describe, expect, it, vi } from "vitest";
import { generateSecretKey, getPublicKey } from "nostr-tools";
import { authState, clearAuthState, setAuthInitialized, setNosskeyAuth, setNsecAuth } from "../../stores/authStore.svelte";
import { isSameAuthSession } from "@ehagaki/nostr-login-core/sessionLiveness";
import { NosskeyError } from "@ehagaki/nostr-login-core/nosskey/nosskeyErrors";
import { canUseNosskey, nosskeySignerForSession } from "../../lib/nosskeyBridge.svelte";
import { configureAppRuntimeEnvironment, getAppRuntimeEnvironment } from "../../lib/appRuntimeEnvironment";

vi.unmock("../../stores/authStore.svelte");

const owner = getPublicKey(generateSecretKey());
const template = { kind: 1, content: "test", tags: [], created_at: 1 };

describe("Nosskey sessions", () => {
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
