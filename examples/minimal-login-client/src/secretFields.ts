/**
 * Keeps what a password manager fills in apart: an nsec in the nsec field, a
 * password in the password field.
 *
 * A password manager may write one value into every password field it finds: a
 * password over the nsec, or an nsec saved as a password into the password
 * field. Typing and pasting come from the browser with an `inputType`; what a
 * password manager writes does not, or says `insertReplacementText` (Firefox).
 */

interface SecretField {
    /** Empties the field, so that no copy of the secret stays behind. */
    clear(): void;
}

/** Puts the last value back when a password manager wrote one that does not belong in the field. */
function guardField(input: HTMLInputElement, belongs: (value: string) => boolean): SecretField {
    let last = input.value;

    const check = (event: Event) => {
        const { inputType } = event as InputEvent;
        const edited = event.isTrusted && !!inputType && inputType !== "insertReplacementText";
        if (edited || belongs(input.value)) last = input.value;
        else if (input.value !== last) input.value = last;
    };
    input.addEventListener("input", check);
    input.addEventListener("change", check);

    return {
        clear() {
            last = "";
            input.value = "";
        },
    };
}

export function guardNsecField(input: HTMLInputElement): SecretField {
    return guardField(input, (value) => /^\s*nsec1/i.test(value));
}

/** For a new password. */
export function guardPasswordField(input: HTMLInputElement): SecretField {
    return guardField(input, (value) => !/^\s*(nsec|ncryptsec)1/i.test(value));
}
