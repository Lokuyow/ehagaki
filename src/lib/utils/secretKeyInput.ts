type InputEventLike = Pick<Event, "isTrusted"> & { inputType?: string };

/**
 * Whether the user typed, pasted or deleted, rather than a password manager
 * filling the field. An edit comes from the browser with an `inputType`; what a
 * password manager writes does not, or says `insertReplacementText` (Firefox).
 */
export function isUserEdit(event: InputEventLike): boolean {
    return event.isTrusted && !!event.inputType && event.inputType !== "insertReplacementText";
}

/**
 * Whether a change of a field for an nsec is one to keep.
 *
 * A password manager that fills in a new password may write it into every
 * password field of the form, whatever its `autocomplete` says, and so replace
 * the key. A key is kept wherever it comes from: it may be saved in a password
 * manager.
 */
export function isSecretKeyFieldInput(value: string, event: InputEventLike): boolean {
    return /^\s*(nsec|ncryptsec|npub|nprofile)1/i.test(value) || isUserEdit(event);
}

/**
 * Whether a change of a field for the password of a key is one to keep. A key
 * saved as a password in a password manager may be written into every password
 * field of the form, but it belongs in the key's own field.
 */
export function isPasswordFieldInput(value: string, event: InputEventLike): boolean {
    return !/^\s*(nsec|ncryptsec)1/i.test(value) || isUserEdit(event);
}

function keepCurrentValue(event: Event, current: string, accepts: typeof isPasswordFieldInput): void {
    const field = event.currentTarget as HTMLInputElement;
    if (field.value !== current && !accepts(field.value, event)) field.value = current;
}

/**
 * Puts the current key back when something else was filled into its field.
 * Listen in the capture phase, so that it runs ahead of `bind:value`.
 */
export function keepSecretKey(event: Event, current: string): void {
    keepCurrentValue(event, current, isSecretKeyFieldInput);
}

/** Puts the current password back when a key was filled into its field; listen like `keepSecretKey`. */
export function keepPassword(event: Event, current: string): void {
    keepCurrentValue(event, current, isPasswordFieldInput);
}
