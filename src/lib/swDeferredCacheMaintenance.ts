/**
 * Deferred image cache maintenance (#706).
 *
 * Reconciling image caches (limits, TTL, legacy migration, orphans) used to
 * run inside the Service Worker's activate event, which holds every fetch,
 * including the reload after an accepted update. It now runs after the page
 * has loaded: the page asks the controller once per controller, and the worker
 * runs each reconciliation inside that message event's waitUntil. Each cache
 * also keeps its own lazy entry point on its first fetch.
 *
 * Shared by the page bundle and the worker; keep this module side-effect-free.
 */

export const SW_RECONCILE_CACHES_MESSAGE = "EHAGAKI_SW_RECONCILE_CACHES";

/** One named cache reconciliation run by the deferred maintenance. */
export interface ServiceWorkerCacheReconciler {
    name: string;
    reconcile: () => Promise<unknown>;
}

interface DeferredCacheReconcilerLogger {
    error?: (...args: unknown[]) => void;
}

/**
 * Worker side. Coalesces concurrent maintenance requests into one run, runs
 * the reconcilers in order, and retries only the reconcilers that failed (or
 * were interrupted by a worker stop, since a new worker instance starts over).
 * Resolves true when every reconciler has completed in this worker instance.
 */
export function createDeferredCacheReconciler({
    reconcilers,
    logger,
}: {
    reconcilers: readonly ServiceWorkerCacheReconciler[];
    logger: DeferredCacheReconcilerLogger;
}): () => Promise<boolean> {
    let inFlight: Promise<boolean> | null = null;
    const completed = new Set<string>();

    return () => {
        if (completed.size === reconcilers.length) return Promise.resolve(true);
        if (inFlight) return inFlight;
        const run = (async () => {
            let allOk = true;
            for (const reconciler of reconcilers) {
                if (completed.has(reconciler.name)) continue;
                try {
                    await reconciler.reconcile();
                    completed.add(reconciler.name);
                } catch (error) {
                    allOk = false;
                    logger.error?.("SW deferred cache reconcile failed:", reconciler.name, error);
                }
            }
            return allOk;
        })().finally(() => {
            if (inFlight === run) inFlight = null;
        });
        inFlight = run;
        return run;
    };
}

interface DeferredMaintenanceController {
    postMessage?: (message: unknown) => void;
}

interface DeferredMaintenanceServiceWorker {
    controller?: DeferredMaintenanceController | null;
    addEventListener?: (type: string, listener: () => void) => void;
}

interface DeferredMaintenanceWindow {
    addEventListener?: (
        type: string,
        listener: () => void,
        options?: { once?: boolean },
    ) => void;
    requestIdleCallback?: (
        callback: () => void,
        options?: { timeout?: number },
    ) => number;
    setTimeout?: typeof setTimeout;
}

/**
 * Page side. After the page has loaded, asks the current controller once to
 * run the deferred maintenance (on an idle callback where available), and asks
 * again when a new controller takes over. Returns the scheduling function.
 */
export function installServiceWorkerDeferredMaintenance({
    serviceWorker,
    windowRef,
    documentRef,
    messageType = SW_RECONCILE_CACHES_MESSAGE,
    idleTimeoutMs = 250,
}: {
    serviceWorker: DeferredMaintenanceServiceWorker;
    windowRef?: DeferredMaintenanceWindow;
    documentRef?: { readyState?: string };
    messageType?: string;
    idleTimeoutMs?: number;
}): () => void {
    const notifiedControllers = new WeakSet<object>();
    let loaded = documentRef ? documentRef.readyState === "complete" : true;
    let scheduled = false;

    const pendingController = (): DeferredMaintenanceController | null => {
        const controller = serviceWorker.controller;
        if (!controller || typeof controller.postMessage !== "function") return null;
        return notifiedControllers.has(controller) ? null : controller;
    };

    const flush = () => {
        scheduled = false;
        const controller = pendingController();
        if (!controller) return;
        notifiedControllers.add(controller);
        try {
            controller.postMessage!({ type: messageType });
        } catch {
            // A redundant or stopping controller can reject postMessage. The
            // next page load or controllerchange asks again, and each cache
            // still reconciles on its own first fetch.
        }
    };

    const schedule = () => {
        if (!loaded || scheduled || !pendingController()) return;
        scheduled = true;
        if (typeof windowRef?.requestIdleCallback === "function") {
            windowRef.requestIdleCallback(flush, { timeout: idleTimeoutMs });
            return;
        }
        (windowRef?.setTimeout ?? setTimeout)(flush, 0);
    };

    if (loaded) {
        schedule();
    } else if (typeof windowRef?.addEventListener === "function") {
        windowRef.addEventListener("load", () => {
            loaded = true;
            schedule();
        }, { once: true });
    } else {
        loaded = true;
        schedule();
    }

    serviceWorker.addEventListener?.("controllerchange", schedule);
    return schedule;
}
