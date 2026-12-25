/**
 * Keeps what a password manager fills in apart: a key in the nsec field, a
 * password in the password fields. It may write one value into every password
 * field of the form, `autocomplete="off"` or not: a new password over the key,
 * or a key saved as a password into the fields for a new password.
 */

type InputEventLike = Pick<Event, "isTrusted"> & { inputType?: string };

const SECRET_KEY = /^\s*(nsec|ncryptsec)1/i;

/**
 * Typing and pasting come from the browser with an `inputType`; what a password
 * manager writes does not, or says `insertReplacementText` (Firefox).
 */
function isUserEdit(event: InputEventLike): boolean {
    return event.isTrusted && !!event.inputType && event.inputType !== "insertReplacementText";
}

/** Whether a change of the nsec field is one to keep. A key may come from a password manager. */
export function isNsecInput(value: string, event: InputEventLike): boolean {
    return SECRET_KEY.test(value) || isUserEdit(event);
}

/** Whether a change of a field for a new password is one to keep. A password may come from a password manager. */
export function isPasswordInput(value: string, event: InputEventLike): boolean {
    return !SECRET_KEY.test(value) || isUserEdit(event);
}
