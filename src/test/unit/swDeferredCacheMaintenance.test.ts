import { describe, expect, it, vi } from "vitest";
import { createDeferred } from "../deferredTestUtils";
import {
    SW_RECONCILE_CACHES_MESSAGE,
    createDeferredCacheReconciler,
    installServiceWorkerDeferredMaintenance,
} from "../../lib/swDeferredCacheMaintenance";

describe("swDeferredCacheMaintenance", () => {
    describe("createDeferredCacheReconciler（SW 側）", () => {
        it("同時呼び出しを 1 回にまとめ、完了後は再実行しない", async () => {
            const deferred = createDeferred<void>();
            const bounded = vi.fn(() => deferred.promise);
            const upload = vi.fn(async () => undefined);
            const channel = vi.fn(async () => undefined);
            const run = createDeferredCacheReconciler({
                reconcilers: [
                    { name: "boundedImages", reconcile: bounded },
                    { name: "uploadMediaImages", reconcile: upload },
                    { name: "channelImages", reconcile: channel },
                ],
                logger: { error: vi.fn() },
            });

            const first = run();
            const second = run();
            expect(second).toBe(first);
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

        it("失敗した整理だけを次回やり直し、完了済みはスキップする", async () => {
            const logger = { error: vi.fn() };
            const failure = new Error("upload failed");
            const bounded = vi.fn(async () => undefined);
            const upload = vi.fn()
                .mockRejectedValueOnce(failure)
                .mockResolvedValueOnce(undefined);
            const channel = vi.fn(async () => undefined);
            const run = createDeferredCacheReconciler({
                reconcilers: [
                    { name: "boundedImages", reconcile: bounded },
                    { name: "uploadMediaImages", reconcile: upload },
                    { name: "channelImages", reconcile: channel },
                ],
                logger,
            });

            await expect(run()).resolves.toBe(false);
            expect(logger.error).toHaveBeenCalledWith(
                "SW deferred cache reconcile failed:",
                "uploadMediaImages",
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

        it("実行中に来た要求は同じ実行を待ち、終わったあとの要求は未完了分だけを新たに実行する", async () => {
            const held = createDeferred<void>();
            const upload = vi.fn()
                .mockImplementationOnce(() => held.promise.then(() => { throw new Error("stopped"); }))
                .mockResolvedValueOnce(undefined);
            const run = createDeferredCacheReconciler({
                reconcilers: [{ name: "uploadMediaImages", reconcile: upload }],
                logger: { error: vi.fn() },
            });
            const first = run();
            const joined = run();
            held.resolve();
            await expect(first).resolves.toBe(false);
            await expect(joined).resolves.toBe(false);
            await expect(run()).resolves.toBe(true);
            expect(upload).toHaveBeenCalledTimes(2);
        });
    });

    describe("installServiceWorkerDeferredMaintenance（ページ側）", () => {
        it("load 後に controller 単位で 1 回だけメンテナンス要求を送る", () => {
            const loadListeners = new Map<string, () => void>();
            const idleCallbacks: Array<() => void> = [];
            const firstController = { postMessage: vi.fn() };
            const secondController = { postMessage: vi.fn() };
            const serviceWorker = Object.assign(new EventTarget(), {
                controller: firstController as { postMessage?: (message: unknown) => void } | null,
            });

            installServiceWorkerDeferredMaintenance({
                serviceWorker,
                windowRef: {
                    addEventListener: (type, listener) => loadListeners.set(type, listener),
                    requestIdleCallback: (callback) => {
                        idleCallbacks.push(callback);
                        return idleCallbacks.length;
                    },
                },
                documentRef: { readyState: "loading" },
            });

            expect(firstController.postMessage).not.toHaveBeenCalled();
            expect(idleCallbacks).toHaveLength(0);

            loadListeners.get("load")?.();
            expect(idleCallbacks).toHaveLength(1);
            expect(firstController.postMessage).not.toHaveBeenCalled();

            idleCallbacks.shift()?.();
            expect(firstController.postMessage).toHaveBeenCalledWith({
                type: "EHAGAKI_SW_RECONCILE_CACHES",
            });

            // Repeated controllerchange for the same controller does not resend.
            serviceWorker.dispatchEvent(new Event("controllerchange"));
            expect(idleCallbacks).toHaveLength(0);

            // A new controller triggers one deferred maintenance request.
            serviceWorker.controller = secondController;
            serviceWorker.dispatchEvent(new Event("controllerchange"));
            expect(idleCallbacks).toHaveLength(1);
            idleCallbacks.shift()?.();
            expect(secondController.postMessage).toHaveBeenCalledWith({
                type: "EHAGAKI_SW_RECONCILE_CACHES",
            });
        });

        it("既定のメッセージ種別は SW 側と同じ定数を使う", () => {
            const controller = { postMessage: vi.fn() };
            const timers: Array<() => void> = [];
            installServiceWorkerDeferredMaintenance({
                serviceWorker: { controller },
                windowRef: { setTimeout: ((callback: () => void) => { timers.push(callback); return 0; }) as typeof setTimeout },
                documentRef: { readyState: "complete" },
            });
            expect(timers).toHaveLength(1);
            timers.shift()?.();
            expect(controller.postMessage).toHaveBeenCalledWith({ type: SW_RECONCILE_CACHES_MESSAGE });
        });

        it("読み込み時に制御されていなければ送らず、controllerchange で制御されたときに送る", () => {
            const idleCallbacks: Array<() => void> = [];
            const serviceWorker = Object.assign(new EventTarget(), {
                controller: null as { postMessage: (message: unknown) => void } | null,
            });
            installServiceWorkerDeferredMaintenance({
                serviceWorker,
                windowRef: {
                    requestIdleCallback: (callback) => idleCallbacks.push(callback),
                },
                documentRef: { readyState: "complete" },
            });
            expect(idleCallbacks).toHaveLength(0);

            const controller = { postMessage: vi.fn() };
            serviceWorker.controller = controller;
            serviceWorker.dispatchEvent(new Event("controllerchange"));
            idleCallbacks.shift()?.();
            expect(controller.postMessage).toHaveBeenCalledOnce();
        });

        it("postMessage が失敗した controller には再送せず、次の controller には送る", () => {
            const idleCallbacks: Array<() => void> = [];
            const failing = { postMessage: vi.fn(() => { throw new Error("redundant"); }) };
            const serviceWorker = Object.assign(new EventTarget(), {
                controller: failing as { postMessage: (message: unknown) => void },
            });
            const schedule = installServiceWorkerDeferredMaintenance({
                serviceWorker,
                windowRef: {
                    requestIdleCallback: (callback) => idleCallbacks.push(callback),
                },
                documentRef: { readyState: "complete" },
            });
            expect(() => idleCallbacks.shift()?.()).not.toThrow();
            schedule();
            expect(idleCallbacks).toHaveLength(0);

            const next = { postMessage: vi.fn() };
            serviceWorker.controller = next;
            serviceWorker.dispatchEvent(new Event("controllerchange"));
            idleCallbacks.shift()?.();
            expect(next.postMessage).toHaveBeenCalledOnce();
            expect(failing.postMessage).toHaveBeenCalledOnce();
        });
    });
});
