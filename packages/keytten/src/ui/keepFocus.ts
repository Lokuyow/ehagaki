/** Remembers what has the focus. Removing an open dialog does not give it back by itself. */
export function keepFocus(): () => void {
    let previous = document.activeElement;
    // Inside a shadow root, such as our account button's, the page only sees the host.
    while (previous?.shadowRoot?.activeElement) previous = previous.shadowRoot.activeElement;
    return () => {
        if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
}
