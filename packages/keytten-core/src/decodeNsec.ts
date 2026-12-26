import { decode } from "nostr-tools/nip19";
import { isValidNsec } from "./keys";

/** The nsec's key bytes, or null for a malformed nsec or a bad checksum. The caller wipes them. */
export function decodeNsec(nsec: string): Uint8Array | null {
    if (!isValidNsec(nsec)) return null;
    try {
        const decoded = decode(nsec);
        return decoded.type === "nsec" ? decoded.data : null;
    } catch {
        // isValidNsec checks the form only; nip19 also checks the bech32 checksum.
        return null;
    }
}
