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
 * Puts the current value back when something else was filled into the field.
 * Listen in the capture phase, so that it runs ahead of `bind:value`.
 */
export function keepSecretKey(event: Event, current: string): void {
    const field = event.currentTarget as HTMLInputElement;
    if (field.value !== current && !isSecretKeyFieldInput(field.value, event)) field.value = current;
}
