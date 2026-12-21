import type { EventTemplate } from "nostr-tools";
import { decode } from "nostr-tools/nip19";
import { finalizeEvent, getPublicKey } from "nostr-tools/pure";
import type { SessionSignerCandidate } from "./sessionSigner";

/**
 * Signs with an nsec, using nostr-tools. It is the package's default for
 * `SessionSignerProviders.createSecretKeySigner`; a client may pass its own
 * (eHagaki passes `seckeySigner` from `@rx-nostr/crypto`).
 *
 * Throws for anything that is not a valid nsec.
 */
export function createSecretKeySigner(nsec: string): SessionSignerCandidate {
    const decoded = decode(nsec);
    if (decoded.type !== "nsec") throw new Error("not an nsec");
    const secretKey = decoded.data;
    return {
        getPublicKey: async () => getPublicKey(secretKey),
        signEvent: async (template: EventTemplate) => finalizeEvent(template, secretKey),
    };
}
