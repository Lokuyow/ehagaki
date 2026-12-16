export type SwUpdateStatus = "idle" | "installing" | "ready";
export type SwControlChangeResult = "reloaded" | "stale" | "ignored";

export function createAcceptedServiceWorkerUpdateReloadController(
    reload: () => void,
    markStale: () => void = () => {},
): {
    markAccepted: () => void;
    handleControlChange: () => SwControlChangeResult;
} {
    let accepted = false;
    let handled = false;

    return {
        markAccepted() {
            accepted = true;
        },
        handleControlChange() {
            if (handled) {
                return "ignored";
            }

            handled = true;
            if (!accepted) {
                markStale();
                return "stale";
            }
            accepted = false;
            reload();
            return "reloaded";
        },
    };
}

export interface ServiceWorkerLike extends EventTarget {
    state: ServiceWorkerState;
}

export interface ServiceWorkerRegistrationLike extends EventTarget {
    active?: ServiceWorkerLike | null;
    installing?: ServiceWorkerLike | null;
    waiting?: ServiceWorkerLike | null;
}

export function getStatusForServiceWorkerState(
    state: ServiceWorkerState,
): SwUpdateStatus | null {
    if (state === "installed") {
        return "ready";
    }

    if (state === "installing" || state === "parsed") {
        return "installing";
    }

    if (state === "redundant") {
        return "idle";
    }

    return null;
}

export function watchServiceWorkerUpdateInstallation({
    registration,
    hasController,
    setStatus,
}: {
    registration: ServiceWorkerRegistrationLike;
    hasController: boolean;
    setStatus: (status: SwUpdateStatus) => void;
}): () => void {
    if (!hasController && !registration.active) {
        return () => {};
    }

    const cleanupCallbacks: Array<() => void> = [];

    const watchWorker = (worker: ServiceWorkerLike | null | undefined) => {
        if (!worker) {
            return;
        }

        const applyWorkerState = () => {
            const status = getStatusForServiceWorkerState(worker.state);
            if (status) {
                setStatus(status);
            }
        };

        applyWorkerState();
        worker.addEventListener("statechange", applyWorkerState);
        cleanupCallbacks.push(() =>
            worker.removeEventListener("statechange", applyWorkerState),
        );
    };

    if (registration.waiting) {
        setStatus("ready");
    }

    watchWorker(registration.installing);

    const handleUpdateFound = () => {
        watchWorker(registration.installing);
    };

    registration.addEventListener("updatefound", handleUpdateFound);
    cleanupCallbacks.push(() =>
        registration.removeEventListener("updatefound", handleUpdateFound),
    );

    return () => {
        for (const cleanup of cleanupCallbacks.splice(0)) {
            cleanup();
        }
    };
}

interface DeferredMaintenanceServiceWorker {
    controller?: { postMessage?: (message: unknown) => void } | null;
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
 * Schedules a non-blocking post-load maintenance trigger for the active Service
 * Worker controller, deduplicated per controller instance.
 */
export function installServiceWorkerDeferredMaintenance({
    serviceWorker,
    windowRef,
    documentRef,
    messageType,
    idleTimeoutMs = 250,
}: {
    serviceWorker: DeferredMaintenanceServiceWorker;
    windowRef?: DeferredMaintenanceWindow;
    documentRef?: { readyState?: string };
    messageType: string;
    idleTimeoutMs?: number;
}): () => void {
    const notifiedControllers = new WeakSet<object>();
    let loaded = documentRef ? documentRef.readyState === "complete" : true;
    let scheduled = false;

    const flush = () => {
        scheduled = false;
        const controller = serviceWorker.controller;
        if (!controller || typeof controller.postMessage !== "function") {
            return;
        }
        if (notifiedControllers.has(controller)) {
            return;
        }
        notifiedControllers.add(controller);
        try {
            controller.postMessage({ type: messageType });
        } catch {
            // A redundant or stopping controller can reject postMessage; the
            // next load or controllerchange retries maintenance.
        }
    };

    const schedule = () => {
        if (!loaded || scheduled) {
            return;
        }
        const controller = serviceWorker.controller;
        if (!controller || typeof controller.postMessage !== "function") {
            return;
        }
        if (notifiedControllers.has(controller)) {
            return;
        }
        scheduled = true;
        if (typeof windowRef?.requestIdleCallback === "function") {
            windowRef.requestIdleCallback(flush, { timeout: idleTimeoutMs });
            return;
        }
        const scheduleTimeout = windowRef?.setTimeout ?? setTimeout;
        scheduleTimeout(flush, 0);
    };

    const onLoad = () => {
        loaded = true;
        schedule();
    };

    if (loaded) {
        schedule();
    } else if (typeof windowRef?.addEventListener === "function") {
        windowRef.addEventListener("load", onLoad, { once: true });
    } else {
        loaded = true;
        schedule();
    }

    serviceWorker.addEventListener?.("controllerchange", schedule);
    return schedule;
}
