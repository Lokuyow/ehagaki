import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import type { NostrEvent } from "../../../lib/types";

export const zapServiceKey = generateSecretKey();
export const ZAP_SERVICE_PUBKEY = getPublicKey(zapServiceKey);

/** A signed NIP-57 receipt whose embedded zap request is signed by `senderKey`. */
export function signedZapReceipt(options: {
    senderKey?: Uint8Array;
    recipient: string;
    targetEventId?: string | null;
    targetKind?: number;
    amountSats?: number;
    comment?: string;
    createdAt?: number;
    signerKey?: Uint8Array;
}): NostrEvent {
    const senderKey = options.senderKey ?? generateSecretKey();
    const sats = options.amountSats ?? 21;
    const target = options.targetEventId === undefined ? "e".repeat(64) : options.targetEventId;
    const request = finalizeEvent({
        kind: 9734, created_at: (options.createdAt ?? 1_700_000_000) - 5, content: options.comment ?? "",
        tags: [
            ["relays", "wss://relay.example"], ["p", options.recipient], ["amount", String(sats * 1000)],
            ...(target ? [["e", target], ["k", String(options.targetKind ?? 1)]] : []),
        ],
    }, senderKey);
    // bolt11 amount: whole sats as "<n>0n" (n * 10 nano-BTC = n sats).
    const bolt11 = `lnbc${sats}0n1${"p".repeat(60)}`;
    return finalizeEvent({
        kind: 9735, created_at: options.createdAt ?? 1_700_000_000, content: "",
        tags: [
            ["p", options.recipient],
            ...(target ? [["e", target]] : []),
            ["P", request.pubkey],
            ["bolt11", bolt11],
            ["description", JSON.stringify(request)],
        ],
    }, options.signerKey ?? zapServiceKey) as NostrEvent;
}
