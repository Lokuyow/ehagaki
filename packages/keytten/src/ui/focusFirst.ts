/**
 * Moves the focus to a form's first field when it appears. Svelte's
 * `autofocus` does so only while nothing has the focus, and here the
 * dialog's close button may have it.
 */
export function focusFirst(field: HTMLElement): void {
    field.focus();
}
