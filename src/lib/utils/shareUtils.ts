/** Whether the browser can open its share sheet for this URL here (an iframe needs `web-share`). */
export function canShareUrl(url: string, navigatorObj: Navigator = navigator): boolean {
    if (typeof navigatorObj.share !== "function") return false;
    return typeof navigatorObj.canShare !== "function" || navigatorObj.canShare({ url });
}

/** Opens the share sheet. False only when it could not share: closing the sheet is the user's choice. */
export async function shareUrl(url: string, navigatorObj: Navigator = navigator): Promise<boolean> {
    try {
        await navigatorObj.share({ url });
        return true;
    } catch (error) {
        // AbortError: closed without sharing. InvalidStateError: a second press while the sheet is open.
        const name = (error as { name?: string } | null)?.name;
        if (name === "AbortError" || name === "InvalidStateError") return true;
        console.warn("Failed to share URL:", error);
        return false;
    }
}
