/**
 * Keeps an nsec in its field when a password manager writes a password there.
 *
 * A password manager may fill every password field it finds, and the nsec field
 * is one. Typing and pasting come from the browser with an `inputType`; what a
 * password manager writes does not, or says `insertReplacementText` (Firefox).
 * An nsec is taken from anywhere, as it may be saved in a password manager.
 *
 * Empty the field with `clear`, so that no copy of the key stays behind.
 */
export function guardNsecField(input: HTMLInputElement): { clear(): void } {
    let nsec = input.value;

    const check = (event: Event) => {
        const { inputType } = event as InputEvent;
        const edited = event.isTrusted && !!inputType && inputType !== "insertReplacementText";
        if (edited || /^\s*nsec1/i.test(input.value)) nsec = input.value;
        else if (input.value !== nsec) input.value = nsec;
    };
    input.addEventListener("input", check);
    input.addEventListener("change", check);

    return {
        clear() {
            nsec = "";
            input.value = "";
        },
    };
}
