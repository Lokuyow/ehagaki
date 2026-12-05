import type { RxNostr } from "rx-nostr";
import type { AuthState } from "./types";
import { RelayConfigUtils } from "./relayConfigUtils";

/**
 * How a Nostr session answers NIP-42 AUTH challenges.
 *
 * - `off`: no authenticator (read-only npub sessions).
 * - `eager`: sign each challenge when it arrives, as rx-nostr does.
 * - `on-demand`: hold a challenge until its relay refuses a REQ or EVENT
 *   with `auth-required:`. Signers that ask the user every time (Nosskey)
 *   use this, so a relay that only announces a challenge never prompts.
 */
export type RelayAuthMode = "off" | "eager" | "on-demand";

export function relayAuthModeForLogin(type: AuthState["type"]): RelayAuthMode {
    if (type === "npub") return "off";
    if (type === "nosskey") return "on-demand";
    return "eager";
}

export class RelayAuthDemandDisposedError extends Error {
    constructor() {
        super("Relay AUTH is no longer available for this session");
        this.name = "RelayAuthDemandDisposedError";
    }
}

type RelayAuthPackets = Pick<RxNostr, "createAllMessageObservable" | "createConnectionStateObservable">;

export interface RelayAuthDemandGate {
    /**
     * Resolves once `relayUrl` asks for AUTH on its current connection.
     * A newer challenge or a disconnect drops the older wait without settling
     * it, so rx-nostr never reports a failed AUTH for a challenge it no longer
     * uses.
     */
    waitForDemand(relayUrl: string): Promise<void>;
    /**
     * Asks for AUTH on behalf of the app, for a relay that signals it another
     * way (the EOSE `auth` hint a full history scan waits on).
     */
    demand(relayUrl: string): void;
    /** Follows one rx-nostr instance until it is disposed. */
    observe(rxNostr: RelayAuthPackets): void;
    dispose(): void;
}

const gates = new WeakMap<object, RelayAuthDemandGate>();

/**
 * Releases a held challenge for `relayUrl` on a session that answers AUTH on
 * demand. Sessions that sign eagerly, or have no authenticator, ignore it.
 */
export function requestRelayAuth(rxNostr: object, relayUrl: string): void {
    gates.get(rxNostr)?.demand(relayUrl);
}

function isAuthRequired(notice: unknown): boolean {
    return typeof notice === "string" && notice.startsWith("auth-required:");
}

export function createRelayAuthDemandGate(): RelayAuthDemandGate {
    const waiting = new Map<string, () => void>();
    // A relay may refuse before it sends its challenge: the next challenge on
    // that connection is answered at once.
    const demanded = new Set<string>();
    const subscriptions: Array<{ unsubscribe(): void }> = [];
    let disposed = false;

    const keyFor = (url: string) => RelayConfigUtils.normalizeExternalRelayUrl(url) ?? url;

    const demand = (url: string) => {
        if (disposed) return;
        const key = keyFor(url);
        const release = waiting.get(key);
        if (release) {
            waiting.delete(key);
            release();
        } else {
            demanded.add(key);
        }
    };

    const reset = (url: string) => {
        const key = keyFor(url);
        waiting.delete(key);
        demanded.delete(key);
    };

    const dispose = () => {
        if (disposed) return;
        disposed = true;
        waiting.clear();
        demanded.clear();
        for (const subscription of subscriptions.splice(0)) subscription.unsubscribe();
    };

    const gate: RelayAuthDemandGate = {
        waitForDemand(relayUrl) {
            if (disposed) return Promise.reject(new RelayAuthDemandDisposedError());
            const key = keyFor(relayUrl);
            if (demanded.delete(key)) return Promise.resolve();
            return new Promise<void>((resolve) => {
                waiting.set(key, resolve);
            });
        },
        demand,
        observe(rxNostr) {
            if (disposed) return;
            gates.set(rxNostr, gate);
            subscriptions.push(
                rxNostr.createAllMessageObservable().subscribe({
                    next: (packet) => {
                        if (packet.type === "CLOSED" && isAuthRequired(packet.notice)) demand(packet.from);
                        else if (packet.type === "OK" && !packet.ok && isAuthRequired(packet.notice)) demand(packet.from);
                    },
                    complete: dispose,
                }),
                rxNostr.createConnectionStateObservable().subscribe({
                    next: (packet) => {
                        if (packet.state !== "connected") reset(packet.from);
                    },
                    complete: dispose,
                }),
            );
        },
        dispose,
    };
    return gate;
}
