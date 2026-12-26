export const MAX_NAME_LENGTH = 50;

/** Line breaks and other control characters, and those that turn the text around them the other way. */
const UNWANTED = /[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]+/gu;

/** The characters of the name on one line, without spaces around it. */
function readName(input: string): string[] {
    return Array.from(input.replace(UNWANTED, " ").replace(/\s+/g, " ").trim());
}

export function isAccountNameTooLong(input: string): boolean {
    return readName(input).length > MAX_NAME_LENGTH;
}

/** The name as it is published: one line, without spaces around it, and not too long. */
export function cleanAccountName(input: string): string {
    return readName(input).slice(0, MAX_NAME_LENGTH).join("").trim();
}
