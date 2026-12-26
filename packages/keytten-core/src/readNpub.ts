import { decode } from "nostr-tools/nip19";
import { isLowerHex64 } from "./hex";

/** Anything with a secret key in it, also one that is cut short or has a typo. */
const SECRET_KEY = /(?:nsec|ncryptsec)1/i;

/**
 * The public key in what the user entered: an npub or nprofile, also as a
 * `nostr:` URI. Hex is refused, because a secret key in hex looks the same as
 * a public one, and what is entered here is saved and shown as public.
 */
export function readNpub(input: string): { pubkey: string } | { error: "invalid_npub" | "npub_is_secret_key" } {
    if (SECRET_KEY.test(input)) return { error: "npub_is_secret_key" };
    try {
        const decoded = decode(input.trim().replace(/^nostr:/i, ""));
        const pubkey = decoded.type === "npub" ? decoded.data : decoded.type === "nprofile" ? decoded.data.pubkey : null;
        if (isLowerHex64(pubkey)) return { pubkey };
    } catch {
        // Its error would repeat what was entered.
    }
    return { error: "invalid_npub" };
}
