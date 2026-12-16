import { describe, expect, it, vi } from 'vitest';
import { createDeferred } from '../deferredTestUtils';

import {
    createDeferredCacheReconciler,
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

    describe('processServiceWorkerActivate の手順と待ち方（#706 の安全網）', () => {
        function createSteps() {
            const order: string[] = [];
            const step = (name: string) => vi.fn(async () => { order.push(name); });
            return {
                order,
                logger: { log: vi.fn(), error: vi.fn() },
                cleanupOldCaches: step('cleanupOldCaches'),
                reconcilers: [
                    { name: 'boundedImages', reconcile: step('boundedImages') },
                    { name: 'uploadMediaImages', reconcile: step('uploadMediaImages') },
                    { name: 'channelImages', reconcile: step('channelImages') },
                ],
                claimClients: step('claimClients'),
                requestDatabaseUpgrade: step('requestDatabaseUpgrade'),
            };
        }

        it('版の切り替え、各キャッシュの整理、claim、DB アップグレード確認をそれぞれ 1 回ずつ実行する', async () => {
            const steps = createSteps();
            await processServiceWorkerActivate({
                logger: steps.logger,
                version: '1.2.3',
                cleanupOldCaches: steps.cleanupOldCaches,
                reconcileCaches: steps.reconcilers,
                claimClients: steps.claimClients,
                requestDatabaseUpgrade: steps.requestDatabaseUpgrade,
            });
            // 現状の順序。Step 2 で整理を activate の外へ移すときは、整理以外の
            // 順序（版の切り替え → claim → DB アップグレード確認）を保つこと。
            expect(steps.order).toEqual([
                'cleanupOldCaches',
                'boundedImages',
                'uploadMediaImages',
                'channelImages',
                'claimClients',
                'requestDatabaseUpgrade',
            ]);
            for (const reconciler of steps.reconcilers) expect(reconciler.reconcile).toHaveBeenCalledOnce();
            expect(steps.logger.error).not.toHaveBeenCalled();
        });

        it('現状記録: activate は保留中の reconcile が終わるまで claim せず完了もしない', async () => {
            const steps = createSteps();
            const held = createDeferred<void>();
            steps.reconcilers[2].reconcile.mockImplementationOnce(() => held.promise);
            let settled = false;
            const activation = processServiceWorkerActivate({
                logger: steps.logger,
                version: '1.2.3',
                cleanupOldCaches: steps.cleanupOldCaches,
                reconcileCaches: steps.reconcilers,
                claimClients: steps.claimClients,
                requestDatabaseUpgrade: steps.requestDatabaseUpgrade,
            }).then(() => { settled = true; });
            await vi.waitFor(() => expect(steps.reconcilers[2].reconcile).toHaveBeenCalledOnce());
            await Promise.resolve();
            // #706 の問題そのもの。Step 2 ではこの期待を「claim し、完了する」に反転させる。
            expect(settled).toBe(false);
            expect(steps.claimClients).not.toHaveBeenCalled();
            held.resolve();
            await activation;
            expect(steps.claimClients).toHaveBeenCalledOnce();
        });

        it('現状記録: activate は DB アップグレード確認（ブロック中を含む）が終わるまで完了しない', async () => {
            const steps = createSteps();
            const blocked = createDeferred<boolean>();
            steps.requestDatabaseUpgrade.mockImplementationOnce(() => blocked.promise.then(() => undefined));
            let settled = false;
            const activation = processServiceWorkerActivate({
                logger: steps.logger,
                version: '1.2.3',
                cleanupOldCaches: steps.cleanupOldCaches,
                reconcileCaches: steps.reconcilers,
                claimClients: steps.claimClients,
                requestDatabaseUpgrade: steps.requestDatabaseUpgrade,
            }).then(() => { settled = true; });
            await vi.waitFor(() => expect(steps.requestDatabaseUpgrade).toHaveBeenCalledOnce());
            await Promise.resolve();
            expect(steps.claimClients).toHaveBeenCalledOnce();
            expect(settled).toBe(false);
            blocked.resolve(false);
            await activation;
            expect(settled).toBe(true);
        });

        it.each([
            'cleanupOldCaches',
            'boundedImages',
            'uploadMediaImages',
            'channelImages',
            'claimClients',
        ])('%s が失敗しても後続の手順を飛ばさず、activate を reject しない', async (failing) => {
            const steps = createSteps();
            const failure = new Error(`${failing} failed`);
            const target = failing === 'cleanupOldCaches'
                ? steps.cleanupOldCaches
                : failing === 'claimClients'
                    ? steps.claimClients
                    : steps.reconcilers.find((reconciler) => reconciler.name === failing)!.reconcile;
            target.mockImplementationOnce(async () => { throw failure; });

            await expect(processServiceWorkerActivate({
                logger: steps.logger,
                version: '1.2.3',
                cleanupOldCaches: steps.cleanupOldCaches,
                reconcileCaches: steps.reconcilers,
                claimClients: steps.claimClients,
                requestDatabaseUpgrade: steps.requestDatabaseUpgrade,
            })).resolves.toBeUndefined();

            expect(steps.order).toEqual([
                'cleanupOldCaches',
                'boundedImages',
                'uploadMediaImages',
                'channelImages',
                'claimClients',
                'requestDatabaseUpgrade',
            ].filter((name) => name !== failing));
            expect(steps.logger.error).toHaveBeenCalledOnce();
            expect(steps.logger.error.mock.calls[0]).toContain(failure);
        });

        it('DB アップグレード確認の失敗も activate を reject しない', async () => {
            const steps = createSteps();
            steps.requestDatabaseUpgrade.mockImplementationOnce(async () => { throw new Error('upgrade'); });
            await expect(processServiceWorkerActivate({
                logger: steps.logger,
                version: '1.2.3',
                cleanupOldCaches: steps.cleanupOldCaches,
                reconcileCaches: steps.reconcilers,
                claimClients: steps.claimClients,
                requestDatabaseUpgrade: steps.requestDatabaseUpgrade,
            })).resolves.toBeUndefined();
            expect(steps.logger.error).toHaveBeenCalledOnce();
        });

        it('各手順の所要時間と成否を onStepSettled で報告する（計測用、閾値なし）', async () => {
            const steps = createSteps();
            let clock = 0;
            steps.reconcilers[0].reconcile.mockImplementationOnce(async () => { clock += 40; });
            steps.reconcilers[2].reconcile.mockImplementationOnce(async () => {
                clock += 7;
                throw new Error('channel');
            });
            const timings: unknown[] = [];
            await processServiceWorkerActivate({
                logger: steps.logger,
                version: '1.2.3',
                cleanupOldCaches: steps.cleanupOldCaches,
                reconcileCaches: steps.reconcilers,
                claimClients: steps.claimClients,
                requestDatabaseUpgrade: steps.requestDatabaseUpgrade,
                now: () => clock,
                onStepSettled: (timing) => timings.push(timing),
            });
            expect(timings).toEqual([
                { step: 'cleanupOldCaches', durationMs: 0, ok: true },
                { step: 'reconcile:boundedImages', durationMs: 40, ok: true },
                { step: 'reconcile:uploadMediaImages', durationMs: 0, ok: true },
                { step: 'reconcile:channelImages', durationMs: 7, ok: false },
                { step: 'claimClients', durationMs: 0, ok: true },
                { step: 'requestDatabaseUpgrade', durationMs: 0, ok: true },
            ]);
        });
    });

    describe('Step 2: 遅延キャッシュ整理と activate 非ブロッキング', () => {
        it('reconcileCaches を渡さない activate は版の切り替え → claim → DB アップグレード確認だけを待ち、reconcile を待たない', async () => {
            const order: string[] = [];
            const deferredReconcile = createDeferred<void>();
            const reconcile = vi.fn(() => deferredReconcile.promise);
            const runDeferred = createDeferredCacheReconciler({
                reconcilers: [{ name: 'boundedImages', reconcile }],
                logger: { log: vi.fn(), error: vi.fn() },
            });

            await expect(processServiceWorkerActivate({
                logger: { log: vi.fn(), error: vi.fn() },
                version: '1.2.3',
                cleanupOldCaches: async () => { order.push('cleanupOldCaches'); },
                claimClients: async () => { order.push('claimClients'); },
                requestDatabaseUpgrade: async () => { order.push('requestDatabaseUpgrade'); },
            })).resolves.toBeUndefined();

            expect(order).toEqual([
                'cleanupOldCaches',
                'claimClients',
                'requestDatabaseUpgrade',
            ]);
            expect(reconcile).not.toHaveBeenCalled();

            const deferred = runDeferred();
            expect(reconcile).toHaveBeenCalledOnce();
            deferredReconcile.resolve();
            await expect(deferred).resolves.toBe(true);
        });

        it('createDeferredCacheReconciler は同時呼び出しを 1 回にまとめ、完了後は再実行しない', async () => {
            const deferred = createDeferred<void>();
            const bounded = vi.fn(() => deferred.promise);
            const upload = vi.fn(async () => undefined);
            const channel = vi.fn(async () => undefined);
            const run = createDeferredCacheReconciler({
                reconcilers: [
                    { name: 'boundedImages', reconcile: bounded },
                    { name: 'uploadMediaImages', reconcile: upload },
                    { name: 'channelImages', reconcile: channel },
                ],
                logger: { log: vi.fn(), error: vi.fn() },
            });

            const first = run();
            const second = run();
            expect(bounded).toHaveBeenCalledOnce();
            expect(upload).not.toHaveBeenCalled();

            deferred.resolve();
            await expect(Promise.all([first, second])).resolves.toEqual([true, true]);
            expect(upload).toHaveBeenCalledOnce();
            expect(channel).toHaveBeenCalledOnce();

            await expect(run()).resolves.toBe(true);
            expect(bounded).toHaveBeenCalledOnce();
            expect(upload).toHaveBeenCalledOnce();
            expect(channel).toHaveBeenCalledOnce();
        });

        it('createDeferredCacheReconciler は失敗した整理だけを次回やり直し、完了済みはスキップする', async () => {
            const logger = { log: vi.fn(), error: vi.fn() };
            const failure = new Error('upload failed');
            const bounded = vi.fn(async () => undefined);
            const upload = vi.fn()
                .mockRejectedValueOnce(failure)
                .mockResolvedValueOnce(undefined);
            const channel = vi.fn(async () => undefined);
            const run = createDeferredCacheReconciler({
                reconcilers: [
                    { name: 'boundedImages', reconcile: bounded },
                    { name: 'uploadMediaImages', reconcile: upload },
                    { name: 'channelImages', reconcile: channel },
                ],
                logger,
            });

            await expect(run()).resolves.toBe(false);
            expect(logger.error).toHaveBeenCalledWith(
                'SW deferred cache reconcile failed:',
                'uploadMediaImages',
                failure,
            );
            expect(bounded).toHaveBeenCalledOnce();
            expect(upload).toHaveBeenCalledOnce();
            expect(channel).toHaveBeenCalledOnce();

            await expect(run()).resolves.toBe(true);
            expect(bounded).toHaveBeenCalledOnce();
            expect(upload).toHaveBeenCalledTimes(2);
            expect(channel).toHaveBeenCalledOnce();
        });
    });
});
