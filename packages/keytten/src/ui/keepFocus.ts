/** Remembers what has the focus. Removing an open dialog does not give it back by itself. */
export function keepFocus(): () => void {
    const previous = document.activeElement;
    return () => {
        if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
}
