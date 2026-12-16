export const SW_RECONCILE_CACHES_MESSAGE = 'EHAGAKI_SW_RECONCILE_CACHES';

interface ServiceWorkerLifecycleLogger {
    log: (...args: unknown[]) => void;
    error?: (...args: unknown[]) => void;
}

export async function processServiceWorkerInstall({
    logger,
    version,
    installPrecache,
}: {
    logger: ServiceWorkerLifecycleLogger;
    version: string;
    installPrecache: () => Promise<void>;
}): Promise<void> {
    logger.log('SW installing...', version);
    await installPrecache();
    logger.log('SW installed, waiting for user action');
}

/** One named cache maintenance task run while the worker activates. */
export interface ServiceWorkerActivateCacheReconciler {
    name: string;
    reconcile: () => Promise<unknown>;
}

/** Duration of one activate step, reported for diagnostics only. */
export interface ServiceWorkerActivateStepTiming {
    step: string;
    durationMs: number;
    ok: boolean;
}

export async function processServiceWorkerActivate({
    logger,
    version,
    cleanupOldCaches,
    reconcileCaches = [],
    claimClients,
    requestDatabaseUpgrade,
    now = () => performance.now(),
    onStepSettled,
}: {
    logger: ServiceWorkerLifecycleLogger;
    version: string;
    /** Version switch: drop precache entries and cache names of older builds. */
    cleanupOldCaches: () => Promise<void>;
    /** Cache content maintenance (limits, TTL, legacy migration, orphans). */
    reconcileCaches?: readonly ServiceWorkerActivateCacheReconciler[];
    claimClients: () => Promise<unknown>;
    requestDatabaseUpgrade?: () => Promise<unknown>;
    now?: () => number;
    onStepSettled?: (timing: ServiceWorkerActivateStepTiming) => void;
}): Promise<void> {
    logger.log('SW activating...', version);
    // Steps stay sequential, as before. A failure in one step is logged and
    // must not skip the remaining independent steps (claim, DB upgrade).
    const run = async (step: string, task: () => Promise<unknown>) => {
        const started = now();
        let ok = true;
        try {
            await task();
        } catch (error) {
            ok = false;
            logger.error?.('SW activate step failed:', step, error);
        }
        onStepSettled?.({ step, durationMs: now() - started, ok });
    };
    await run('cleanupOldCaches', cleanupOldCaches);
    for (const reconciler of reconcileCaches) {
        await run(`reconcile:${reconciler.name}`, reconciler.reconcile);
    }
    await run('claimClients', claimClients);
    if (requestDatabaseUpgrade) await run('requestDatabaseUpgrade', requestDatabaseUpgrade);
}

/**
 * Coalesces deferred cache reconciliation across triggers and retries any
 * individual reconciler that failed or was interrupted before completion.
 */
export function createDeferredCacheReconciler({
    reconcilers,
    logger,
}: {
    reconcilers: readonly ServiceWorkerActivateCacheReconciler[];
    logger: ServiceWorkerLifecycleLogger;
}): () => Promise<boolean> {
    let inFlight: Promise<boolean> | null = null;
    const completed = new Set<string>();

    return () => {
        if (completed.size === reconcilers.length) {
            return Promise.resolve(true);
        }
        if (inFlight) {
            return inFlight;
        }
        inFlight = (async () => {
            let allOk = true;
            for (const reconciler of reconcilers) {
                if (completed.has(reconciler.name)) {
                    continue;
                }
                try {
                    await reconciler.reconcile();
                    completed.add(reconciler.name);
                } catch (error) {
                    allOk = false;
                    logger.error?.('SW deferred cache reconcile failed:', reconciler.name, error);
                }
            }
            return allOk;
        })().finally(() => {
            inFlight = null;
        });
        return inFlight;
    };
}
