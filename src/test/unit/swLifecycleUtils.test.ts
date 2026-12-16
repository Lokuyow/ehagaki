import { describe, expect, it, vi } from 'vitest';
import { createDeferred } from '../deferredTestUtils';

import {
    processServiceWorkerActivate,
    processServiceWorkerInstall,
} from '../../lib/swLifecycleUtils';

describe('swLifecycleUtils', () => {
    it('processServiceWorkerInstall は install log を出す', async () => {
        const logger = { log: vi.fn() };

        await processServiceWorkerInstall({
            logger,
            version: '1.2.3',
            installPrecache: async () => {},
        });

        expect(logger.log).toHaveBeenCalledWith('SW installing...', '1.2.3');
        expect(logger.log).toHaveBeenCalledWith('SW installed, waiting for user action');
    });

    it('does not report installed before precache saves complete', async () => {
        const logger = { log: vi.fn() };
        let complete!: () => void;
        const precache = new Promise<void>((resolve) => { complete = resolve; });
        const installation = processServiceWorkerInstall({
            logger,
            version: '1.2.3',
            installPrecache: () => precache,
        });
        expect(logger.log).toHaveBeenCalledTimes(1);
        complete();
        await installation;
        expect(logger.log).toHaveBeenLastCalledWith('SW installed, waiting for user action');
    });

    it('propagates a failed precache installation without reporting installed', async () => {
        const logger = { log: vi.fn() };
        const error = new Error('precache failed');
        await expect(processServiceWorkerInstall({
            logger,
            version: '1.2.3',
            installPrecache: async () => { throw error; },
        })).rejects.toBe(error);
        expect(logger.log).toHaveBeenCalledTimes(1);
    });

    it('processServiceWorkerActivate は cleanup と claim を順に実行する', async () => {
        const logger = { log: vi.fn() };
        const cleanupOldCaches = vi.fn(async () => undefined);
        const claimClients = vi.fn(async () => undefined);

        await processServiceWorkerActivate({
            logger,
            version: '1.2.3',
            cleanupOldCaches,
            claimClients,
        });

        expect(logger.log).toHaveBeenCalledWith('SW activating...', '1.2.3');
        expect(cleanupOldCaches).toHaveBeenCalledOnce();
        expect(claimClients).toHaveBeenCalledOnce();
    });

    describe('processServiceWorkerActivate の手順と待ち方（#706）', () => {
        function createSteps() {
            const order: string[] = [];
            const step = (name: string) => vi.fn(async () => { order.push(name); });
            return {
                order,
                logger: { log: vi.fn(), error: vi.fn() },
                cleanupOldCaches: step('cleanupOldCaches'),
                claimClients: step('claimClients'),
                requestDatabaseUpgrade: step('requestDatabaseUpgrade'),
            };
        }
        const activate = (
            steps: ReturnType<typeof createSteps>,
            options: Partial<Parameters<typeof processServiceWorkerActivate>[0]> = {},
        ) => processServiceWorkerActivate({
            logger: steps.logger,
            version: '1.2.3',
            cleanupOldCaches: steps.cleanupOldCaches,
            claimClients: steps.claimClients,
            requestDatabaseUpgrade: steps.requestDatabaseUpgrade,
            ...options,
        });

        it('activate は版の切り替え → claim → DB アップグレード確認だけを順に実行する', async () => {
            const steps = createSteps();
            await activate(steps);
            // Cache reconciliation must not come back here: activate holds the
            // reload after an accepted update (see swDeferredCacheMaintenance).
            expect(steps.order).toEqual(['cleanupOldCaches', 'claimClients', 'requestDatabaseUpgrade']);
            expect(steps.logger.error).not.toHaveBeenCalled();
        });

        it('現状記録: activate は DB アップグレード確認（ブロック中を含む）が終わるまで完了しない', async () => {
            const steps = createSteps();
            const blocked = createDeferred<boolean>();
            steps.requestDatabaseUpgrade.mockImplementationOnce(() => blocked.promise.then(() => undefined));
            let settled = false;
            const activation = activate(steps).then(() => { settled = true; });
            await vi.waitFor(() => expect(steps.requestDatabaseUpgrade).toHaveBeenCalledOnce());
            await Promise.resolve();
            expect(steps.claimClients).toHaveBeenCalledOnce();
            expect(settled).toBe(false);
            blocked.resolve(false);
            await activation;
            expect(settled).toBe(true);
        });

        it.each(['cleanupOldCaches', 'claimClients', 'requestDatabaseUpgrade'] as const)(
            '%s が失敗しても後続の手順を飛ばさず、activate を reject しない',
            async (failing) => {
                const steps = createSteps();
                const failure = new Error(`${failing} failed`);
                steps[failing].mockImplementationOnce(async () => { throw failure; });

                await expect(activate(steps)).resolves.toBeUndefined();

                expect(steps.order).toEqual(
                    ['cleanupOldCaches', 'claimClients', 'requestDatabaseUpgrade'].filter((name) => name !== failing),
                );
                expect(steps.logger.error).toHaveBeenCalledOnce();
                expect(steps.logger.error.mock.calls[0]).toContain(failure);
            },
        );

        it('各手順の所要時間と成否を onStepSettled で報告する（計測用、閾値なし）', async () => {
            const steps = createSteps();
            let clock = 0;
            steps.cleanupOldCaches.mockImplementationOnce(async () => { clock += 40; });
            steps.claimClients.mockImplementationOnce(async () => {
                clock += 7;
                throw new Error('claim');
            });
            const timings: unknown[] = [];
            await activate(steps, { now: () => clock, onStepSettled: (timing) => timings.push(timing) });
            expect(timings).toEqual([
                { step: 'cleanupOldCaches', durationMs: 40, ok: true },
                { step: 'claimClients', durationMs: 7, ok: false },
                { step: 'requestDatabaseUpgrade', durationMs: 0, ok: true },
            ]);
        });
    });
});
