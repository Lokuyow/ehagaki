/**
 * Keeps `host` at the end of the page's element: the given one, or the first
 * that matches the selector. A page may make the element after us, make it
 * again with each of its screens, or empty it.
 */
export function keepInTarget(host: HTMLElement, target: string | Element): { start(): void; stop(): void } {
    let running = false;
    let frame = 0;

    function place(): void {
        const parent = host.parentElement;
        // It stays where it is while that will do, also when another element matches by now.
        if (typeof target === "string" && host.isConnected && parent?.matches(target)) return;
        const next = typeof target === "string" ? document.querySelector(target) : target;
        if (next === parent) return;
        if (next) next.append(host);
        else host.remove();
    }

    // Once before the next paint, however much changes. At once could go on
    // for ever with a page that removes what it does not know.
    const observer = new MutationObserver(() => {
        frame ||= requestAnimationFrame(() => {
            frame = 0;
            place();
        });
    });

    return {
        start() {
            if (running) return;
            running = true;
            place();
            if (typeof target === "string") observer.observe(document, { childList: true, subtree: true });
            else observer.observe(target, { childList: true });
        },
        stop() {
            running = false;
            observer.disconnect();
            cancelAnimationFrame(frame);
            frame = 0;
        },
    };
}
