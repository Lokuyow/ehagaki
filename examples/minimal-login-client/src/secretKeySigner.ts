import { finalizeEvent, getPublicKey, nip19, type EventTemplate } from "nostr-tools";
import type { SessionSignerCandidate } from "@ehagaki/nostr-login-core/sessionSigner";

/**
 * Signs with an nsec. The package asks the client for this
 * (`SessionSignerProviders.createSecretKeySigner`); eHagaki passes
 * `seckeySigner` from `@rx-nostr/crypto`, this example uses nostr-tools.
 */
export function createSecretKeySigner(nsec: string): SessionSignerCandidate {
    const decoded = nip19.decode(nsec);
    if (decoded.type !== "nsec") throw new Error("not an nsec");
    const secretKey = decoded.data;
    return {
        getPublicKey: async () => getPublicKey(secretKey),
        signEvent: async (template: EventTemplate) => finalizeEvent(template, secretKey),
    };
}
