import { describe, expect, it, vi } from "vitest";

import {
    createAcceptedServiceWorkerUpdateReloadController,
    DEFAULT_SW_UPDATE_CHECK_INTERVAL_MS,
    getStatusForServiceWorkerRegistration,
    getStatusForServiceWorkerState,
    hasInstallingServiceWorker,
    hasWaitingServiceWorker,
    watchServiceWorkerUpdateChecks,
    watchServiceWorkerUpdateInstallation,
    type ServiceWorkerLike,
    type ServiceWorkerRegistrationLike,
} from "../../lib/swUpdateDetectionUtils";

class MockServiceWorker extends EventTarget implements ServiceWorkerLike {
    state: ServiceWorkerState;

    constructor(state: ServiceWorkerState) {
        super();
        this.state = state;
    }

    setState(state: ServiceWorkerState) {
        this.state = state;
        this.dispatchEvent(new Event("statechange"));
    }
}

class MockServiceWorkerRegistration
    extends EventTarget
    implements ServiceWorkerRegistrationLike
{
    active: ServiceWorkerLike | null = null;
    installing: ServiceWorkerLike | null = null;
    waiting: ServiceWorkerLike | null = null;

    findUpdate(worker: ServiceWorkerLike) {
        this.installing = worker;
        this.dispatchEvent(new Event("updatefound"));
    }

    update?: () => Promise<unknown>;
}

describe("swUpdateDetectionUtils", () => {
    it("更新を承認したページだけが control change 後に一度reloadする", () => {
        const reload = vi.fn();
        const controller = createAcceptedServiceWorkerUpdateReloadController(reload);

        controller.markAccepted();
        expect(controller.handleControlChange()).toBe("reloaded");
        expect(controller.handleControlChange()).toBe("ignored");
        expect(reload).toHaveBeenCalledOnce();
    });

    it("未承認ページは一度だけstale化し、reloadしない", () => {
        const reload = vi.fn();
        const markStale = vi.fn();
        const controller = createAcceptedServiceWorkerUpdateReloadController(
            reload,
            markStale,
        );

        expect(controller.handleControlChange()).toBe("stale");
        expect(controller.handleControlChange()).toBe("ignored");
        expect(markStale).toHaveBeenCalledOnce();
        expect(reload).not.toHaveBeenCalled();
    });

    it("Service Worker の state から更新UI状態を返す", () => {
        expect(getStatusForServiceWorkerState("parsed")).toBe("installing");
        expect(getStatusForServiceWorkerState("installing")).toBe(
            "installing",
        );
        expect(getStatusForServiceWorkerState("installed")).toBe("ready");
        expect(getStatusForServiceWorkerState("redundant")).toBe("idle");
        expect(getStatusForServiceWorkerState("activated")).toBeNull();
    });

    it("既存 controller がない初回 install は更新として扱わない", () => {
        const registration = new MockServiceWorkerRegistration();
        registration.installing = new MockServiceWorker("installing");
        const setStatus = vi.fn();

        watchServiceWorkerUpdateInstallation({
            registration,
            hasController: false,
            setStatus,
        });

        expect(setStatus).not.toHaveBeenCalled();
    });

    it("updatefound 直後に installing、installed で ready を通知する", () => {
        const registration = new MockServiceWorkerRegistration();
        registration.active = new MockServiceWorker("activated");
        const setStatus = vi.fn();

        watchServiceWorkerUpdateInstallation({
            registration,
            hasController: true,
            setStatus,
        });

        const worker = new MockServiceWorker("installing");
        registration.findUpdate(worker);
        worker.setState("installed");

        expect(setStatus).toHaveBeenNthCalledWith(1, "installing");
        expect(setStatus).toHaveBeenNthCalledWith(2, "ready");
    });

    it("waiting worker が既にある場合は ready を通知する", () => {
        const registration = new MockServiceWorkerRegistration();
        registration.active = new MockServiceWorker("activated");
        registration.waiting = new MockServiceWorker("installed");
        const setStatus = vi.fn();

        watchServiceWorkerUpdateInstallation({
            registration,
            hasController: true,
            setStatus,
        });

        expect(setStatus).toHaveBeenCalledWith("ready");
    });
    describe("登録の現状から決める更新UI状態", () => {
        it("待機中の worker があれば ready、なければ installing / idle を返す", () => {
            const registration = new MockServiceWorkerRegistration();
            expect(getStatusForServiceWorkerRegistration(registration)).toBe("idle");

            registration.installing = new MockServiceWorker("installing");
            expect(getStatusForServiceWorkerRegistration(registration)).toBe(
                "installing",
            );

            registration.waiting = new MockServiceWorker("installed");
            expect(getStatusForServiceWorkerRegistration(registration)).toBe("ready");
        });

        it("redundant になった worker は待機中・インストール中として数えない", () => {
            const registration = new MockServiceWorkerRegistration();
            registration.waiting = new MockServiceWorker("redundant");
            registration.installing = new MockServiceWorker("redundant");

            expect(hasWaitingServiceWorker(registration)).toBe(false);
            expect(getStatusForServiceWorkerRegistration(registration)).toBe("idle");
        });
    });

    describe("watchServiceWorkerUpdateInstallation のエッジケース", () => {
        const createWatchedRegistration = () => {
            const registration = new MockServiceWorkerRegistration();
            registration.active = new MockServiceWorker("activated");
            const setStatus = vi.fn();
            const cleanup = watchServiceWorkerUpdateInstallation({
                registration,
                hasController: true,
                setStatus,
            });
            return { registration, setStatus, cleanup };
        };

        it("v2 待機中に v3 のインストールが失敗して redundant になっても ready を保つ", () => {
            const { registration, setStatus } = createWatchedRegistration();
            const v2 = new MockServiceWorker("installing");
            registration.findUpdate(v2);
            registration.installing = null;
            registration.waiting = v2;
            v2.setState("installed");

            const v3 = new MockServiceWorker("installing");
            registration.findUpdate(v3);
            registration.installing = null;
            v3.setState("redundant");

            expect(setStatus).toHaveBeenLastCalledWith("ready");
            expect(setStatus).not.toHaveBeenCalledWith("idle");
        });

        it("待機中の v2 が v3 に置き換わる途中の redundant では idle にしない", () => {
            const { registration, setStatus } = createWatchedRegistration();
            const v2 = new MockServiceWorker("installing");
            registration.findUpdate(v2);
            registration.installing = null;
            registration.waiting = v2;
            v2.setState("installed");

            const v3 = new MockServiceWorker("installing");
            registration.findUpdate(v3);
            // 仕様上、古い waiting の redundant は waiting 属性の更新より先に届きうる。
            v2.setState("redundant");
            expect(setStatus).toHaveBeenLastCalledWith("installing");

            registration.installing = null;
            registration.waiting = v3;
            v3.setState("installed");

            expect(setStatus).toHaveBeenLastCalledWith("ready");
            expect(setStatus).not.toHaveBeenCalledWith("idle");
        });

        it("waiting 属性の更新より先に installed の statechange が来ても ready を通知する", () => {
            const { registration, setStatus } = createWatchedRegistration();
            const worker = new MockServiceWorker("installing");
            registration.findUpdate(worker);
            worker.setState("installed");

            expect(registration.waiting).toBeNull();
            expect(setStatus).toHaveBeenLastCalledWith("ready");
        });

        it("registration.installing の更新より先に installing の statechange が来ても installing を通知する", () => {
            const { registration, setStatus } = createWatchedRegistration();
            const worker = new MockServiceWorker("parsed");
            registration.findUpdate(worker);
            registration.installing = null;
            setStatus.mockClear();

            worker.setState("installing");

            expect(setStatus).toHaveBeenLastCalledWith("installing");
            expect(setStatus).not.toHaveBeenCalledWith("idle");
        });

        it("唯一の更新 worker が redundant になったら idle に戻す", () => {
            const { registration, setStatus } = createWatchedRegistration();
            const worker = new MockServiceWorker("installing");
            registration.findUpdate(worker);
            registration.installing = null;
            worker.setState("redundant");

            expect(setStatus).toHaveBeenLastCalledWith("idle");
        });

        it("別タブで待機中の worker が activate されても更新UI状態は変えない", () => {
            const { registration, setStatus } = createWatchedRegistration();
            const worker = new MockServiceWorker("installing");
            registration.findUpdate(worker);
            registration.installing = null;
            registration.waiting = worker;
            worker.setState("installed");
            setStatus.mockClear();

            registration.waiting = null;
            registration.active = worker;
            worker.setState("activating");
            worker.setState("activated");

            expect(setStatus).not.toHaveBeenCalled();
        });

        it("controller がなくても active があれば更新として監視する", () => {
            const registration = new MockServiceWorkerRegistration();
            registration.active = new MockServiceWorker("activated");
            const setStatus = vi.fn();
            watchServiceWorkerUpdateInstallation({
                registration,
                hasController: false,
                setStatus,
            });

            registration.findUpdate(new MockServiceWorker("installing"));

            expect(setStatus).toHaveBeenCalledWith("installing");
        });

        it("cleanup 後は updatefound と statechange を受けない", () => {
            const { registration, setStatus, cleanup } = createWatchedRegistration();
            const worker = new MockServiceWorker("installing");
            registration.findUpdate(worker);
            setStatus.mockClear();

            cleanup();
            worker.setState("installed");
            registration.findUpdate(new MockServiceWorker("installing"));

            expect(setStatus).not.toHaveBeenCalled();
        });

        it("v2 待機中に v3 が updatefound しても ready を維持する", () => {
            const { registration, setStatus } = createWatchedRegistration();
            const v2 = new MockServiceWorker("installing");
            registration.findUpdate(v2);
            registration.installing = null;
            registration.waiting = v2;
            v2.setState("installed");
            setStatus.mockClear();

            const v3 = new MockServiceWorker("installing");
            registration.findUpdate(v3);

            expect(setStatus).toHaveBeenLastCalledWith("ready");
            expect(setStatus).not.toHaveBeenCalledWith("installing");
        });
    });

    describe("createAcceptedServiceWorkerUpdateReloadController のタイムアウト取り消し", () => {
        it("cancelAccepted 後の controllerchange は reload せず stale 化する", () => {
            const reload = vi.fn();
            const markStale = vi.fn();
            const controller = createAcceptedServiceWorkerUpdateReloadController(
                reload,
                markStale,
            );

            controller.markAccepted();
            expect(controller.cancelAccepted()).toBe(true);
            expect(controller.cancelAccepted()).toBe(false);
            expect(controller.handleControlChange()).toBe("stale");
            expect(reload).not.toHaveBeenCalled();
            expect(markStale).toHaveBeenCalledOnce();
        });

        it("既に handleControlChange 済みなら cancelAccepted は false を返す", () => {
            const reload = vi.fn();
            const controller = createAcceptedServiceWorkerUpdateReloadController(reload);

            controller.markAccepted();
            expect(controller.handleControlChange()).toBe("reloaded");
            expect(controller.cancelAccepted()).toBe(false);
        });
    });

    describe("watchServiceWorkerUpdateChecks", () => {
        const createDocumentTarget = (initialState: DocumentVisibilityState = "visible") => {
            const target = new EventTarget() as EventTarget & {
                visibilityState: DocumentVisibilityState;
            };
            let visibilityState = initialState;
            Object.defineProperty(target, "visibilityState", {
                configurable: true,
                get: () => visibilityState,
            });
            return {
                target,
                setVisibilityState(next: DocumentVisibilityState) {
                    visibilityState = next;
                },
                dispatchVisibilityChange() {
                    target.dispatchEvent(new Event("visibilitychange"));
                },
            };
        };

        it("間隔内では重複して update() を呼ばず、間隔経過後の visible で update() を呼ぶ", async () => {
            const registration = new MockServiceWorkerRegistration();
            const update = vi.fn(async () => registration);
            registration.update = update;
            const doc = createDocumentTarget("visible");
            const win = new EventTarget();
            const onAfterUpdate = vi.fn();
            let currentTime = 1_000;

            const cleanup = watchServiceWorkerUpdateChecks({
                registration,
                documentTarget: doc.target,
                windowTarget: win,
                now: () => currentTime,
                onAfterUpdate,
            });

            // 登録直後の間隔内では呼ばない
            doc.dispatchVisibilityChange();
            currentTime += DEFAULT_SW_UPDATE_CHECK_INTERVAL_MS - 1;
            doc.dispatchVisibilityChange();
            expect(update).not.toHaveBeenCalled();

            // hidden への切り替えでは呼ばない
            currentTime += 1;
            doc.setVisibilityState("hidden");
            doc.dispatchVisibilityChange();
            expect(update).not.toHaveBeenCalled();

            // 間隔経過後の visible で 1 回だけ呼ぶ
            doc.setVisibilityState("visible");
            doc.dispatchVisibilityChange();
            await Promise.resolve();
            expect(update).toHaveBeenCalledTimes(1);
            expect(onAfterUpdate).toHaveBeenCalledTimes(1);

            // 同じ時刻・間隔内では再呼び出ししない
            win.dispatchEvent(new Event("online"));
            expect(update).toHaveBeenCalledTimes(1);

            cleanup();
        });

        it("online 復帰時に間隔を満たしていれば update() を呼び、オフライン起動時は初回 online で呼ぶ", async () => {
            const registration = new MockServiceWorkerRegistration();
            const update = vi.fn(async () => registration);
            registration.update = update;
            const doc = createDocumentTarget("hidden");
            const win = new EventTarget();
            let online = false;
            let currentTime = 10_000;

            const cleanup = watchServiceWorkerUpdateChecks({
                registration,
                documentTarget: doc.target,
                windowTarget: win,
                now: () => currentTime,
                isOnline: () => online,
            });

            // オフラインのままでは呼ばない
            win.dispatchEvent(new Event("online"));
            expect(update).not.toHaveBeenCalled();

            // オンライン復帰で即座に呼ぶ
            online = true;
            win.dispatchEvent(new Event("online"));
            await Promise.resolve();
            expect(update).toHaveBeenCalledTimes(1);

            cleanup();
        });

        it("waiting / installing / redundant 以外の進行中 worker があるときと in-flight 中は update() を呼ばない", async () => {
            const registration = new MockServiceWorkerRegistration();
            let resolveUpdate: (() => void) | undefined;
            const update = vi.fn(
                () =>
                    new Promise<void>((resolve) => {
                        resolveUpdate = resolve;
                    }),
            );
            registration.update = update;
            const doc = createDocumentTarget("visible");
            const win = new EventTarget();
            let currentTime = 0;

            const cleanup = watchServiceWorkerUpdateChecks({
                registration,
                documentTarget: doc.target,
                windowTarget: win,
                minIntervalMs: 1000,
                now: () => currentTime,
            });

            currentTime = 2000;
            registration.waiting = new MockServiceWorker("installed");
            doc.dispatchVisibilityChange();
            expect(update).not.toHaveBeenCalled();

            registration.waiting = null;
            const installingWorker = new MockServiceWorker("installing");
            registration.installing = installingWorker;
            expect(hasInstallingServiceWorker(registration)).toBe(true);
            doc.dispatchVisibilityChange();
            expect(update).not.toHaveBeenCalled();

            // redundant になった後はチェック対象に戻る
            installingWorker.setState("redundant");
            expect(hasInstallingServiceWorker(registration)).toBe(false);
            doc.dispatchVisibilityChange();
            expect(update).toHaveBeenCalledTimes(1);

            // in-flight 中は重複呼び出ししない
            currentTime = 5000;
            win.dispatchEvent(new Event("online"));
            expect(update).toHaveBeenCalledTimes(1);

            resolveUpdate?.();
            await Promise.resolve();
            cleanup();
        });

        it("update() が reject しても例外を投げず、cleanup 後はイベントを受けない", async () => {
            const registration = new MockServiceWorkerRegistration();
            const update = vi.fn().mockRejectedValue(new Error("network error"));
            registration.update = update;
            const doc = createDocumentTarget("visible");
            const win = new EventTarget();
            const onUpdateError = vi.fn();
            let currentTime = 0;

            const cleanup = watchServiceWorkerUpdateChecks({
                registration,
                documentTarget: doc.target,
                windowTarget: win,
                minIntervalMs: 1000,
                now: () => currentTime,
                onUpdateError,
            });

            currentTime = 2000;
            doc.dispatchVisibilityChange();
            await Promise.resolve();
            await Promise.resolve();
            expect(update).toHaveBeenCalledTimes(1);
            expect(onUpdateError).toHaveBeenCalledOnce();

            // エラー後も間隔内は連打しない
            doc.dispatchVisibilityChange();
            expect(update).toHaveBeenCalledTimes(1);

            cleanup();
            currentTime = 10_000;
            doc.dispatchVisibilityChange();
            win.dispatchEvent(new Event("online"));
            expect(update).toHaveBeenCalledTimes(1);
        });
    });
});
