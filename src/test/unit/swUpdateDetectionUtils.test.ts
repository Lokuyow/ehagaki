import { describe, expect, it, vi } from "vitest";

import {
    createAcceptedServiceWorkerUpdateReloadController,
    getStatusForServiceWorkerState,
    installServiceWorkerDeferredMaintenance,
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

    it("installServiceWorkerDeferredMaintenance は load 後に controller 単位で 1 回だけメンテナンス要求を送る", () => {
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
            messageType: "EHAGAKI_SW_RECONCILE_CACHES",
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
});
