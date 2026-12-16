import { describe, expect, it, vi } from "vitest";

import {
    createAcceptedServiceWorkerUpdateReloadController,
    getStatusForServiceWorkerRegistration,
    getStatusForServiceWorkerState,
    hasWaitingServiceWorker,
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
    });
});
