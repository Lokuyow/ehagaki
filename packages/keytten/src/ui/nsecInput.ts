/**
 * Whether a change of the nsec field is one to keep.
 *
 * A password manager that fills in a new password may write it into every
 * password field of the form, `autocomplete="off"` or not, and so replace the
 * key. Typing and pasting come from the browser with an `inputType`; what a
 * password manager writes does not, or says `insertReplacementText` (Firefox).
 * A key is kept wherever it comes from: it may be saved in a password manager.
 */
export function isNsecInput(value: string, event: Pick<Event, "isTrusted"> & { inputType?: string }): boolean {
    if (/^\s*(nsec|ncryptsec)1/i.test(value)) return true;
    return event.isTrusted && !!event.inputType && event.inputType !== "insertReplacementText";
}
