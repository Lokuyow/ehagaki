/**
 * Resolves after the browser had a chance to paint, for work that then blocks
 * the page. The timer covers a hidden page, where no frame comes.
 */
export function afterPaint(): Promise<void> {
    return new Promise((resolve) => {
        const timer = setTimeout(resolve, 100);
        requestAnimationFrame(() => setTimeout(() => {
            clearTimeout(timer);
            resolve();
        }));
    });
}
