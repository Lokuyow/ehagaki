/**
 * Fills a field with the events of Bitwarden's extension, in its order: a click,
 * the focus and a key press, then the value, a key press, `input` and `change`.
 * For a generated password it does this to every password field of the form.
 */
export function fillLikePasswordManager(field: HTMLInputElement, value: string): void {
    const pressKey = () => {
        for (const type of ['keydown', 'keypress', 'keyup']) {
            field.dispatchEvent(new KeyboardEvent(type, { bubbles: true }));
        }
    };
    field.click();
    field.focus();
    pressKey();
    field.value = value;
    pressKey();
    for (const type of ['input', 'change']) field.dispatchEvent(new Event(type, { bubbles: true }));
}
