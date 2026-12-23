/**
 * The permissions a client asks a NIP-46 remote signer for, and how a
 * refusal is recognized.
 */

/**
 * What `Nip46Service` asks a remote signer for when the client passes no
 * `permissions`: the user's public key only. The signer then asks the user
 * about each signature as it comes, if it asks at all.
 */
export const NIP46_DEFAULT_PERMISSIONS = Object.freeze(['get_public_key'] as const);

/**
 * Checks a client's NIP-46 permission list (`get_public_key`,
 * `sign_event:<kind>`, ...) and returns a copy without repeats. Each entry
 * goes into the comma-separated `connect` parameter and the nostrconnect://
 * URI, so an empty list, a blank entry or one with a comma or whitespace
 * throws a `TypeError` (leave `permissions` out for the default).
 */
export function readNip46Permissions(permissions: readonly string[] | undefined): readonly string[] {
    if (permissions === undefined) return NIP46_DEFAULT_PERMISSIONS;
    if (!Array.isArray(permissions) || permissions.length === 0) {
        throw new TypeError('Nip46Service: permissions must be a non-empty array of strings');
    }
    for (const permission of permissions) {
        if (typeof permission !== 'string' || !/^[^\s,]+$/.test(permission)) {
            throw new TypeError('Nip46Service: each permission must be a non-empty string without commas or spaces');
        }
    }
    return Object.freeze([...new Set(permissions)]);
}

export function isNoPermissionError(error: unknown): boolean {
    const message = (
        error instanceof Error
            ? error.message
            : typeof error === 'string'
                ? error
                : ''
    ).trim().toLowerCase();

    if (!message) {
        return false;
    }

    return message.includes('no permission')
        || message.includes('permission denied')
        || message.includes('forbidden')
        || message.includes('not allowed');
}
