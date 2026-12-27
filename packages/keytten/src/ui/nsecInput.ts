/**
 * Keeps what a password manager fills in apart: a key in the nsec field, a
 * password in the password fields. It may write one value into every password
 * field of the form, `autocomplete="off"` or not: a new password over the key,
 * or a key saved as a password into the fields for a password.
 */

type InputEventLike = Pick<Event, "isTrusted"> & { inputType?: string };

const SECRET_KEY = /^\s*(nsec|ncryptsec)1/i;
/** Also as a link, which no field here takes as a key. */
const SECRET_KEY_OR_LINK = /^\s*(nostr:)?(nsec|ncryptsec)1/i;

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

/** Whether a change of a password field is one to keep. A password may come from a password manager. */
export function isPasswordInput(value: string, event: InputEventLike): boolean {
    return !SECRET_KEY_OR_LINK.test(value) || isUserEdit(event);
}

/** Puts the current value back when a password manager filled in what belongs in another field. */
export function keepValue(event: Event, current: string, accepts: typeof isNsecInput): void {
    const field = event.currentTarget as HTMLInputElement;
    if (field.value !== current && !accepts(field.value, event)) field.value = current;
}

/**
 * Keeps the current password when a password manager writes a new one into its
 * field too. It also fills in the saved current password there, and the two
 * look the same until the same value reaches a field for the new password.
 */
export class CurrentPasswordGuard {
    /** What a password manager replaced in the current password's field. */
    private replaced = "";

    /** A change of the current password's field, before it is taken. */
    noteCurrent(event: Event, current: string, next: string): void {
        const field = event.currentTarget as HTMLInputElement;
        if (isUserEdit(event)) this.replaced = "";
        else if (current && field.value !== current) {
            if (field.value && field.value === next) field.value = current;
            else this.replaced = current;
        }
    }

    /** A change of the first field for the new password. The current password to go on with. */
    afterNext(event: Event, current: string): string {
        const { value } = event.currentTarget as HTMLInputElement;
        const isSame = this.replaced !== "" && value === current && !isUserEdit(event);
        const kept = isSame ? this.replaced : current;
        this.replaced = "";
        return kept;
    }

    reset(): void {
        this.replaced = "";
    }
}
