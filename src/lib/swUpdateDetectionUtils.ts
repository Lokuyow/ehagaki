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

export function hasWaitingServiceWorker(
    registration: ServiceWorkerRegistrationLike,
): boolean {
    const waiting = registration.waiting;
    return Boolean(waiting && waiting.state !== "redundant");
}

/**
 * 1 つの worker の state ではなく、登録の現状から更新UI状態を決める。
 * 待機中の worker がある限り ready を保つ。
 */
export function getStatusForServiceWorkerRegistration(
    registration: ServiceWorkerRegistrationLike,
): SwUpdateStatus {
    if (hasWaitingServiceWorker(registration)) {
        return "ready";
    }

    const installing = registration.installing;
    if (installing && installing.state !== "redundant") {
        return "installing";
    }

    return "idle";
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
            if (status === "idle") {
                // A redundant worker must not hide another worker that is
                // still waiting (e.g. v3 fails while v2 is waiting).
                setStatus(getStatusForServiceWorkerRegistration(registration));
            } else if (status) {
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
