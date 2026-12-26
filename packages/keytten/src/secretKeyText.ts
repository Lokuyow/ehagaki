/** An nsec or ncryptsec, also one that is cut short or has a typo. */
const SECRET_KEY = /(?:nsec|ncryptsec)1/i;
/** Also right after other letters, as in `0x…`. */
const HEX_KEY = /[0-9a-f]{64}/i;

/**
 * Whether the text has a secret key in it, which must not be where it is shown or
 * published. Ask for the text as it was entered: a key that was cut short may not be told any more.
 */
export function hasSecretKey(text: string): boolean {
    return SECRET_KEY.test(text);
}

/** Whether the text has a key in hex, where nothing tells a secret one from a public one. */
export function hasHexKey(text: string): boolean {
    return HEX_KEY.test(text);
}
