import { describe, expect, it, vi } from 'vitest';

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
            ...options,
        });

        it('activate は版の切り替え → claim だけを順に実行する', async () => {
            const steps = createSteps();
            await activate(steps);
            // Neither cache reconciliation nor the DB upgrade may come back here:
            // activate holds the reload after an accepted update.
            expect(steps.order).toEqual(['cleanupOldCaches', 'claimClients']);
            expect(steps.logger.error).not.toHaveBeenCalled();
        });

        it('DB アップグレードがブロックされたままでも activate は完了する', async () => {
            const steps = createSteps();
            const blockedUpgrade = vi.fn(() => new Promise<boolean>(() => {}));
            // The SW wired requestDatabaseUpgrade into activate before #706; an
            // activate that still awaited it would never settle here.
            const legacyOptions = { requestDatabaseUpgrade: blockedUpgrade } as Partial<
                Parameters<typeof processServiceWorkerActivate>[0]
            >;
            let settled = false;
            const activation = activate(steps, legacyOptions).then(() => { settled = true; });
            await vi.waitFor(() => expect(settled).toBe(true));
            await activation;
            expect(steps.claimClients).toHaveBeenCalledOnce();
            expect(blockedUpgrade).not.toHaveBeenCalled();
        });

        it.each(['cleanupOldCaches', 'claimClients'] as const)(
            '%s が失敗しても後続の手順を飛ばさず、activate を reject しない',
            async (failing) => {
                const steps = createSteps();
                const failure = new Error(`${failing} failed`);
                steps[failing].mockImplementationOnce(async () => { throw failure; });

                await expect(activate(steps)).resolves.toBeUndefined();

                expect(steps.order).toEqual(['cleanupOldCaches', 'claimClients'].filter((name) => name !== failing));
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
            ]);
        });
    });
});
