export type SwUpdateStatus = "idle" | "installing" | "ready";
export type SwControlChangeResult = "reloaded" | "stale" | "ignored";

export const DEFAULT_SW_UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000;

/** 承認した更新の適用（controllerchange）待ちに関する呼び出し側の設定。 */
export interface SwUpdateApplyOptions {
    /** controllerchange を待つ上限。省略時はストアの既定値。 */
    timeoutMs?: number;
    /** 上限までに controllerchange が来ず、承認を取り消したときに呼ばれる。 */
    onTimeout?: () => void;
}

export function createAcceptedServiceWorkerUpdateReloadController(
    reload: () => void,
    markStale: () => void = () => {},
): {
    markAccepted: () => void;
    cancelAccepted: () => boolean;
    handleControlChange: () => SwControlChangeResult;
} {
    let accepted = false;
    let handled = false;

    return {
        markAccepted() {
            accepted = true;
        },
        cancelAccepted() {
            if (handled || !accepted) {
                return false;
            }
            accepted = false;
            return true;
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
    update?: () => Promise<unknown>;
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

export function hasInstallingServiceWorker(
    registration: ServiceWorkerRegistrationLike,
): boolean {
    const installing = registration.installing;
    return Boolean(installing && installing.state !== "redundant");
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

    if (hasInstallingServiceWorker(registration)) {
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
            } else if (status === "installing") {
                // This worker is installing even if the registration's
                // installing attribute has not caught up yet; a waiting worker
                // still takes precedence.
                setStatus(hasWaitingServiceWorker(registration) ? "ready" : "installing");
            } else if (status === "ready") {
                setStatus("ready");
            }
        };

        applyWorkerState();
        worker.addEventListener("statechange", applyWorkerState);
        cleanupCallbacks.push(() =>
            worker.removeEventListener("statechange", applyWorkerState),
        );
    };

    if (hasWaitingServiceWorker(registration)) {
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

export interface ServiceWorkerUpdateCheckOptions {
    registration: ServiceWorkerRegistrationLike;
    documentTarget?: Pick<
        Document,
        "addEventListener" | "removeEventListener" | "visibilityState"
    > | null;
    windowTarget?: Pick<Window, "addEventListener" | "removeEventListener"> | null;
    minIntervalMs?: number;
    now?: () => number;
    isOnline?: () => boolean;
    onAfterUpdate?: () => void;
    onUpdateError?: (error: unknown) => void;
}

/**
 * visibilitychange (visible) と online を契機に、最小間隔・進行中・待機中の
 * 制約を守って registration.update() を呼び出す。
 */
export function watchServiceWorkerUpdateChecks({
    registration,
    documentTarget,
    windowTarget,
    minIntervalMs = DEFAULT_SW_UPDATE_CHECK_INTERVAL_MS,
    now = () => Date.now(),
    isOnline = () =>
        typeof navigator === "undefined" ? true : navigator.onLine !== false,
    onAfterUpdate,
    onUpdateError = (error) => console.warn("SW update check failed", error),
}: ServiceWorkerUpdateCheckOptions): () => void {
    let lastCheckedAt: number | null = isOnline() ? now() : null;
    let inFlight = false;
    let disposed = false;

    const checkForUpdate = async (): Promise<boolean> => {
        if (disposed || typeof registration.update !== "function") {
            return false;
        }
        if (!isOnline() || inFlight) {
            return false;
        }
        if (
            hasWaitingServiceWorker(registration) ||
            hasInstallingServiceWorker(registration)
        ) {
            return false;
        }

        const currentTime = now();
        if (
            lastCheckedAt !== null &&
            currentTime - lastCheckedAt < minIntervalMs
        ) {
            return false;
        }

        inFlight = true;
        lastCheckedAt = currentTime;
        try {
            await registration.update();
            if (!disposed) {
                onAfterUpdate?.();
            }
            return true;
        } catch (error) {
            onUpdateError(error);
            return false;
        } finally {
            inFlight = false;
        }
    };

    const cleanupCallbacks: Array<() => void> = [];

    if (typeof documentTarget?.addEventListener === "function") {
        const handleVisibilityChange = () => {
            if (documentTarget.visibilityState === "visible") {
                void checkForUpdate();
            }
        };
        documentTarget.addEventListener("visibilitychange", handleVisibilityChange);
        cleanupCallbacks.push(() =>
            documentTarget.removeEventListener(
                "visibilitychange",
                handleVisibilityChange,
            ),
        );
    }

    if (typeof windowTarget?.addEventListener === "function") {
        const handleOnline = () => {
            void checkForUpdate();
        };
        windowTarget.addEventListener("online", handleOnline);
        cleanupCallbacks.push(() =>
            windowTarget.removeEventListener("online", handleOnline),
        );
    }

    return () => {
        disposed = true;
        for (const cleanup of cleanupCallbacks.splice(0)) {
            cleanup();
        }
    };
}
