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
    claimClients,
    now = () => performance.now(),
    onStepSettled,
}: {
    logger: ServiceWorkerLifecycleLogger;
    version: string;
    /** Version switch: drop precache entries and cache names of older builds. */
    cleanupOldCaches: () => Promise<void>;
    claimClients: () => Promise<unknown>;
    now?: () => number;
    onStepSettled?: (timing: ServiceWorkerActivateStepTiming) => void;
}): Promise<void> {
    logger.log('SW activating...', version);
    // Fetches, including the reload after an accepted update, wait until
    // activate settles. Only the version switch belongs here. Cache content
    // maintenance runs later (see swDeferredCacheMaintenance), and the DB
    // schema upgrade runs when a page requests it (ehagakiDbUpgradeController),
    // because a blocked upgrade would otherwise hold the reload indefinitely.
    // Steps stay sequential. A failure in one step is logged and
    // must not skip the remaining steps.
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
    await run('claimClients', claimClients);
}
