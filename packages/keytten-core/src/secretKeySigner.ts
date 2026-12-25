import type { EventTemplate } from "nostr-tools";
import { decode } from "nostr-tools/nip19";
import * as nip44 from "nostr-tools/nip44";
import { finalizeEvent, getPublicKey } from "nostr-tools/pure";
import type { Nip44Cipher } from "./nip44";
import type { SessionSigner } from "./sessionSigner";

/**
 * Signs and encrypts (NIP-44) with an nsec, using nostr-tools. It is the
 * package's default for `SessionSignerProviders.createSecretKeySigner`; a
 * client may pass its own (eHagaki passes `seckeySigner` from
 * `@rx-nostr/crypto`).
 *
 * Throws for anything that is not a valid nsec.
 */
export function createSecretKeySigner(nsec: string): SessionSigner & { nip44: Nip44Cipher } {
    const decoded = decode(nsec);
    if (decoded.type !== "nsec") throw new Error("not an nsec");
    const secretKey = decoded.data;
    /** Runs `use` with the key shared with the other side, and wipes that key afterwards. */
    function withConversationKey<T>(pubkey: string, use: (key: Uint8Array) => T): T {
        const conversationKey = nip44.getConversationKey(secretKey, pubkey);
        try {
            return use(conversationKey);
        } finally {
            conversationKey.fill(0);
        }
    }
    return {
        getPublicKey: async () => getPublicKey(secretKey),
        signEvent: async (template: EventTemplate) => finalizeEvent(template, secretKey),
        nip44: {
            encrypt: async (pubkey, plaintext) => withConversationKey(pubkey, (key) => nip44.encrypt(plaintext, key)),
            decrypt: async (pubkey, payload) => withConversationKey(pubkey, (key) => nip44.decrypt(payload, key)),
        },
    };
}
