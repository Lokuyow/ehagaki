import { generateSecretKey, getPublicKey, nip19 } from "nostr-tools";

/** The public key of an account in the three forms the login services use. */
export interface PublicKeyData {
    hex: string;
    npub: string;
    nprofile: string;
}

const NSEC_FULL_PATTERN = /^nsec1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{58}$/;

/** Whether `key` has the shape of a complete bech32 nsec. */
export function isValidNsec(key: string): boolean {
    return NSEC_FULL_PATTERN.test(key);
}

/** A new secret key, as an nsec. It is kept nowhere: the account is lost with it. */
export function generateNsec(): string {
    const secretKey = generateSecretKey();
    try {
        return nip19.nsecEncode(secretKey);
    } finally {
        secretKey.fill(0);
    }
}

/** The hex public key of a raw secret key. */
export function derivePublicKeyHex(nsecData: Uint8Array): string {
    return getPublicKey(nsecData);
}

/** The npub and the relay-less nprofile of a hex public key. */
export function createPublicKeyFormats(hex: string): { npub: string; nprofile: string } {
    return {
        npub: nip19.npubEncode(hex),
        nprofile: nip19.nprofileEncode({ pubkey: hex, relays: [] }),
    };
}

/**
 * The public key of an nsec. An invalid nsec gives empty strings instead of
 * throwing, so callers can compare the result without a try block.
 */
export function derivePublicKeyFromNsec(nsec: string): PublicKeyData {
    try {
        const { type, data } = nip19.decode(nsec);
        if (type !== "nsec") {
            return { hex: "", npub: "", nprofile: "" };
        }

        let hex: string;
        try {
            hex = derivePublicKeyHex(data as Uint8Array);
        } finally {
            (data as Uint8Array).fill(0);
        }
        const { npub, nprofile } = createPublicKeyFormats(hex);

        return { hex, npub, nprofile };
    } catch {
        return { hex: "", npub: "", nprofile: "" };
    }
}
