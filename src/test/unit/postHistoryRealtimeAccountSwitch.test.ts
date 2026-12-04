import "fake-indexeddb/auto";
import { cleanup, render, waitFor } from "@testing-library/svelte";
import { verifier } from "@rx-nostr/crypto";
import { createRxNostr, type RxNostr } from "rx-nostr";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createAppAccountSessionController } from "../../lib/appAccountSessionController";
import { disposeNostrSession } from "../../lib/appAuthUtils";
import PostHistoryRealtimeAccountSwitchHarness from "./fixtures/PostHistoryRealtimeAccountSwitchHarness.svelte";

const CURRENT_PUBKEY = "aa".repeat(32);
const TARGET_PUBKEY = "bb".repeat(32);

/** Never opens, so the test does not depend on a relay. */
class IdleWebSocket {
    static readonly CONNECTING = 0;
    static readonly OPEN = 1;
    static readonly CLOSING = 2;
    static readonly CLOSED = 3;
    readyState = IdleWebSocket.CONNECTING;
    onopen: ((event: Event) => void) | null = null;
    onclose: ((event: CloseEvent) => void) | null = null;
    onerror: ((event: Event) => void) | null = null;
    onmessage: ((event: MessageEvent) => void) | null = null;

    constructor(readonly url: string) {}

    send(): void {}

    close(): void {
        this.readyState = IdleWebSocket.CLOSED;
    }

    addEventListener(): void {}

    removeEventListener(): void {}
}

function createRuntime(): RxNostr {
    return createRxNostr({
        verifier,
        skipFetchNip11: true,
        retry: { strategy: "off" },
        websocketCtor: IdleWebSocket as never,
    });
}

function setVisibilityState(value: DocumentVisibilityState): void {
    Object.defineProperty(document, "visibilityState", {
        configurable: true,
        value,
    });
    document.dispatchEvent(new Event("visibilitychange"));
}

describe("post history realtime during account switch", () => {
    beforeEach(() => {
        setVisibilityState("visible");
    });

    afterEach(() => {
        cleanup();
        vi.restoreAllMocks();
    });

    it("does not subscribe against the disposed runtime when account-scoped state resets first", async () => {
        const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
        const previousRuntime = createRuntime();
        const nextRuntime = createRuntime();
        const previousUse = vi.spyOn(previousRuntime, "use");
        const nextUse = vi.spyOn(nextRuntime, "use");
        const view = render(PostHistoryRealtimeAccountSwitchHarness, {
            props: {
                initialPubkeyHex: CURRENT_PUBKEY,
                initialRxNostr: previousRuntime,
                initialRelayConfig: {},
            },
        });
        const harness = view.component as unknown as {
            getRxNostr(): RxNostr | undefined;
            setRxNostr(next: RxNostr | undefined): void;
            setPubkeyHex(next: string | null): void;
            setRelayConfig(next: null): void;
        };

        // Both realtime hooks are subscribed to the current account's runtime.
        await waitFor(() => expect(previousUse).toHaveBeenCalledTimes(2));

        let authSnapshot = { type: "nsec", pubkey: CURRENT_PUBKEY };
        let activePubkey = CURRENT_PUBKEY;
        const controller = createAppAccountSessionController({
            getIsSwitchingAccount: () => false,
            setIsSwitchingAccount: vi.fn(),
            getIsLoggingOut: () => false,
            setProfileLoading: vi.fn(),
            getAuthStateSnapshot: () => authSnapshot,
            getCurrentRxNostr: () => harness.getRxNostr(),
            setCurrentRxNostr: (next: undefined) => harness.setRxNostr(next),
            disposeNostrSession,
            // App resets the relay config store here. That reruns both realtime
            // effects at the next flush, which lands inside the cleanup awaits.
            clearAccountScopedAsyncState: () => harness.setRelayConfig(null),
            clearAuthState: () => {
                authSnapshot = { type: "none", pubkey: "" };
                harness.setPubkeyHex(null);
            },
            nip46Service: { disconnect: vi.fn(async () => undefined) },
            parentClientService: { disconnect: vi.fn() },
            accountManager: {
                getAccountType: (pubkeyHex: string) => (
                    pubkeyHex === CURRENT_PUBKEY || pubkeyHex === TARGET_PUBKEY ? "nsec" : null
                ),
                hasAccount: (pubkeyHex: string) => (
                    pubkeyHex === CURRENT_PUBKEY || pubkeyHex === TARGET_PUBKEY
                ),
                setActiveAccount: (pubkeyHex: string) => {
                    activePubkey = pubkeyHex;
                },
                getActiveAccountPubkey: () => activePubkey,
                clearActiveAccount: vi.fn(),
            },
            restoreManagedAccountSession: async ({ requestedPubkeyHex }: { requestedPubkeyHex: string }) => {
                // Let pending effects flush before the new session is published,
                // as the real restore path awaits storage and signer work.
                await Promise.resolve();
                await new Promise((resolve) => setTimeout(resolve, 0));
                authSnapshot = { type: "nsec", pubkey: requestedPubkeyHex };
                harness.setPubkeyHex(requestedPubkeyHex);
                harness.setRxNostr(nextRuntime);
                return { success: true, pubkeyHex: requestedPubkeyHex };
            },
            restoreAccount: vi.fn(),
            handlePostAuth: vi.fn(),
            logger: { error: vi.fn() },
        } as never);

        await expect(controller.switchAccount(TARGET_PUBKEY)).resolves.toBe(true);

        await waitFor(() => expect(nextUse).toHaveBeenCalledTimes(2));
        // Without unpublishing first, both hooks call use() on the disposed
        // runtime and log *_realtime_request_error (RxNostrAlreadyDisposedError).
        expect(previousUse).toHaveBeenCalledTimes(2);
        expect(consoleError).not.toHaveBeenCalled();

        nextRuntime.dispose();
    });
});
