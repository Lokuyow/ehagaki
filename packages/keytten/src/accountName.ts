export const MAX_NAME_LENGTH = 50;

/** Line breaks and other control characters, and those that turn the text around them the other way. */
const UNWANTED = /[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]+/gu;

/** The name as it is published: one line, without spaces around it, and not too long. */
export function cleanAccountName(input: string): string {
    const name = input.replace(UNWANTED, " ").replace(/\s+/g, " ").trim();
    return Array.from(name).slice(0, MAX_NAME_LENGTH).join("").trim();
}
