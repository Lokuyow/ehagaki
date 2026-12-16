import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const testState = vi.hoisted(() => ({
    dbUpgradeStateListener: undefined as undefined | ((blocked: boolean) => void),
    needRefreshListener: undefined as undefined | ((needRefresh: boolean) => void),
    registerOptions: undefined as undefined | {
        onNeedRefresh?: () => void;
        onNeedReload?: () => unknown;
        onRegistered?: (registration: unknown) => void;
    },
    updateServiceWorker: vi.fn(),
}));

vi.unmock("../../stores/swStore.svelte");

vi.mock("virtual:pwa-register/svelte", () => ({
    useRegisterSW: vi.fn((options: typeof testState.registerOptions) => {
        testState.registerOptions = options;
        return {
            needRefresh: {
                subscribe(listener: (needRefresh: boolean) => void) {
                    testState.needRefreshListener = listener;
                    return () => undefined;
                },
            },
            updateServiceWorker: testState.updateServiceWorker,
        };
    }),
}));

vi.mock("../../lib/storage/ehagakiDbUpgradeState", () => ({
    subscribeEHagakiDbUpgradeState(listener: (blocked: boolean) => void) {
        testState.dbUpgradeStateListener = listener;
        listener(false);
        return () => undefined;
    },
}));

describe("swStore DB upgrade blocked state", () => {
    let serviceWorkerEvents: EventTarget;
    let originalServiceWorker: PropertyDescriptor | undefined;

    beforeEach(() => {
        vi.resetModules();
        testState.dbUpgradeStateListener = undefined;
        testState.needRefreshListener = undefined;
        testState.registerOptions = undefined;
        testState.updateServiceWorker.mockReset();
        serviceWorkerEvents = new EventTarget();
        originalServiceWorker = Object.getOwnPropertyDescriptor(navigator, "serviceWorker");
        Object.defineProperty(navigator, "serviceWorker", {
            configurable: true,
            value: serviceWorkerEvents,
        });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        if (originalServiceWorker) {
            Object.defineProperty(navigator, "serviceWorker", originalServiceWorker);
        } else {
            Reflect.deleteProperty(navigator, "serviceWorker");
        }
    });

    it("state import alone does not register a Service Worker", async () => {
        await import("../../stores/swStore.svelte");

        expect(testState.registerOptions).toBeUndefined();
        expect(testState.dbUpgradeStateListener).toBeUndefined();
    });

    it("DB blocked の解除で ready のSW更新状態を維持する", async () => {
        const store = await import("../../stores/swStore.svelte");
        const bootstrap = await import("../../lib/bootstrap/serviceWorkerBootstrap");
        bootstrap.startServiceWorkerRegistration();
        const statuses: string[] = [];
        const blockedStates: boolean[] = [];
        const refreshStates: boolean[] = [];
        store.swUpdateStatus.subscribe((status) => statuses.push(status));
        store.dbUpgradeBlocked.subscribe((blocked) => blockedStates.push(blocked));
        store.swNeedRefresh.subscribe((needed) => refreshStates.push(needed));

        testState.registerOptions?.onNeedRefresh?.();
        testState.dbUpgradeStateListener?.(true);
        serviceWorkerEvents.dispatchEvent(new MessageEvent("message", {
            data: { type: "EHAGAKI_DB_UPGRADE_UNBLOCKED" },
        }));

        expect(statuses.at(-1)).toBe("ready");
        expect(blockedStates).toEqual([false, true, false]);
        expect(refreshStates.at(-1)).toBe(true);

        testState.needRefreshListener?.(false);

        expect(statuses.at(-1)).toBe("idle");
        expect(refreshStates.at(-1)).toBe(false);
    });

    it("未承認controllerchangeは一度だけstale化し、更新操作をreload promptへ振り分ける", async () => {
        const store = await import("../../stores/swStore.svelte");
        const bootstrap = await import("../../lib/bootstrap/serviceWorkerBootstrap");
        bootstrap.startServiceWorkerRegistration();
        const staleStore = await import(
            "../../stores/staleAssetReloadStore.svelte"
        );

        testState.registerOptions?.onNeedReload?.();

        expect(staleStore.staleAssetReloadState.required).toBe(true);
        expect(staleStore.staleAssetReloadState.promptRevision).toBe(1);

        testState.registerOptions?.onNeedReload?.();
        expect(staleStore.staleAssetReloadState.promptRevision).toBe(1);

        await store.handleSwUpdate();

        expect(staleStore.staleAssetReloadState.promptRevision).toBe(2);
        expect(testState.updateServiceWorker).not.toHaveBeenCalled();
    });

    it("承認済み更新のcontrollerchangeはstale化せずreloadする", async () => {
        const reload = vi.fn();
        vi.stubGlobal("window", { location: { reload } });
        const store = await import("../../stores/swStore.svelte");
        const bootstrap = await import("../../lib/bootstrap/serviceWorkerBootstrap");
        bootstrap.startServiceWorkerRegistration();
        const staleStore = await import(
            "../../stores/staleAssetReloadStore.svelte"
        );
        testState.registerOptions?.onNeedRefresh?.();
        await store.handleSwUpdate();

        expect(testState.updateServiceWorker).toHaveBeenCalledWith(true);

        const result = testState.registerOptions?.onNeedReload?.();

        expect(result).toBe("reloaded");
        expect(reload).toHaveBeenCalledTimes(1);
        expect(staleStore.staleAssetReloadState.required).toBe(false);
        expect(staleStore.staleAssetReloadState.promptRevision).toBe(0);
    });

    it("Workboxのwaiting通知より前に承認した更新もnative controllerchangeで一度だけreloadする", async () => {
        const reload = vi.fn();
        vi.stubGlobal("window", { location: { reload } });
        Reflect.set(serviceWorkerEvents, "controller", {});
        const store = await import("../../stores/swStore.svelte");
        const bootstrap = await import("../../lib/bootstrap/serviceWorkerBootstrap");
        bootstrap.startServiceWorkerRegistration();
        await store.handleSwUpdate();

        Reflect.set(serviceWorkerEvents, "controller", {});
        serviceWorkerEvents.dispatchEvent(new Event("controllerchange"));
        expect(reload).toHaveBeenCalledOnce();
        testState.registerOptions?.onNeedReload?.();
        expect(reload).toHaveBeenCalledOnce();
    });

    it("初回controller取得はstale化せず、その後の外部更新は既存のstale制御に渡す", async () => {
        Reflect.set(serviceWorkerEvents, "controller", null);
        const bootstrap = await import("../../lib/bootstrap/serviceWorkerBootstrap");
        const staleStore = await import("../../stores/staleAssetReloadStore.svelte");
        bootstrap.startServiceWorkerRegistration();
        const firstController = {};
        Reflect.set(serviceWorkerEvents, "controller", firstController);
        serviceWorkerEvents.dispatchEvent(new Event("controllerchange"));
        expect(staleStore.staleAssetReloadState.required).toBe(false);
        serviceWorkerEvents.dispatchEvent(new Event("controllerchange"));
        expect(staleStore.staleAssetReloadState.required).toBe(false);

        Reflect.set(serviceWorkerEvents, "controller", {});
        serviceWorkerEvents.dispatchEvent(new Event("controllerchange"));
        expect(staleStore.staleAssetReloadState.required).toBe(true);
        expect(staleStore.staleAssetReloadState.promptRevision).toBe(1);
    });

    describe("登録の現状に基づく更新状態と更新操作", () => {
        class FakeWorker extends EventTarget {
            constructor(public state: ServiceWorkerState) {
                super();
            }

            setState(state: ServiceWorkerState) {
                this.state = state;
                this.dispatchEvent(new Event("statechange"));
            }
        }

        class FakeRegistration extends EventTarget {
            active: FakeWorker | null = new FakeWorker("activated");
            installing: FakeWorker | null = null;
            waiting: FakeWorker | null = null;

            findUpdate(worker: FakeWorker) {
                this.installing = worker;
                this.dispatchEvent(new Event("updatefound"));
            }

            install(worker: FakeWorker) {
                this.findUpdate(worker);
                this.installing = null;
                this.waiting = worker;
                worker.setState("installed");
            }
        }

        const startWithRegistration = async (registration: FakeRegistration) => {
            Reflect.set(serviceWorkerEvents, "controller", {});
            const store = await import("../../stores/swStore.svelte");
            const bootstrap = await import("../../lib/bootstrap/serviceWorkerBootstrap");
            const staleStore = await import("../../stores/staleAssetReloadStore.svelte");
            bootstrap.startServiceWorkerRegistration();
            testState.registerOptions?.onRegistered?.(registration);
            const statuses: string[] = [];
            store.swUpdateStatus.subscribe((status) => statuses.push(status));
            return { store, staleStore, statuses };
        };

        it("v2 待機中に v3 が redundant になっても ready を保ち、更新を適用できる", async () => {
            const registration = new FakeRegistration();
            const { store, statuses } = await startWithRegistration(registration);
            registration.install(new FakeWorker("installing"));
            testState.registerOptions?.onNeedRefresh?.();

            const v3 = new FakeWorker("installing");
            registration.findUpdate(v3);
            registration.installing = null;
            v3.setState("redundant");

            expect(statuses.at(-1)).toBe("ready");
            await expect(store.handleSwUpdate()).resolves.toBe(true);
            expect(testState.updateServiceWorker).toHaveBeenCalledWith(true);
        });

        it("待機中の SW がない状態の更新操作は skipWaiting を送らず、表示を登録の現状に戻す", async () => {
            const registration = new FakeRegistration();
            const { store, staleStore, statuses } = await startWithRegistration(registration);
            testState.registerOptions?.onNeedRefresh?.();
            expect(statuses.at(-1)).toBe("ready");

            await expect(store.handleSwUpdate()).resolves.toBe(false);

            expect(testState.updateServiceWorker).not.toHaveBeenCalled();
            expect(statuses.at(-1)).toBe("idle");

            // 承認済みにしていないので、後から来た外部更新は reload せず stale 扱いにする。
            Reflect.set(serviceWorkerEvents, "controller", {});
            serviceWorkerEvents.dispatchEvent(new Event("controllerchange"));
            expect(staleStore.staleAssetReloadState.required).toBe(true);
        });

        it("待機中はなくインストール中の SW がある状態の更新操作は installing に戻す", async () => {
            const registration = new FakeRegistration();
            const { store, statuses } = await startWithRegistration(registration);
            testState.registerOptions?.onNeedRefresh?.();
            registration.installing = new FakeWorker("installing");

            await expect(store.handleSwUpdate()).resolves.toBe(false);

            expect(statuses.at(-1)).toBe("installing");
        });

        it("updateServiceWorker の reject は呼び出し側へ伝える", async () => {
            const registration = new FakeRegistration();
            const { store } = await startWithRegistration(registration);
            registration.install(new FakeWorker("installing"));
            testState.updateServiceWorker.mockRejectedValueOnce(new Error("failed"));

            await expect(store.handleSwUpdate()).rejects.toThrow("failed");
        });

        it("連続した更新操作でも controllerchange による reload は一度だけ", async () => {
            const reload = vi.fn();
            vi.stubGlobal("window", { location: { reload } });
            const registration = new FakeRegistration();
            const { store } = await startWithRegistration(registration);
            registration.install(new FakeWorker("installing"));

            await store.handleSwUpdate();
            await store.handleSwUpdate();
            Reflect.set(serviceWorkerEvents, "controller", {});
            serviceWorkerEvents.dispatchEvent(new Event("controllerchange"));
            testState.registerOptions?.onNeedReload?.();

            expect(reload).toHaveBeenCalledOnce();
        });

        it("controller のない初回インストールは更新として表示しない", async () => {
            Reflect.set(serviceWorkerEvents, "controller", null);
            const store = await import("../../stores/swStore.svelte");
            const bootstrap = await import("../../lib/bootstrap/serviceWorkerBootstrap");
            bootstrap.startServiceWorkerRegistration();
            const registration = new FakeRegistration();
            registration.active = null;
            registration.installing = new FakeWorker("installing");
            testState.registerOptions?.onRegistered?.(registration);

            registration.installing.setState("installed");

            const statuses: string[] = [];
            store.swUpdateStatus.subscribe((status) => statuses.push(status));
            expect(statuses).toEqual(["idle"]);
        });
    });

    describe("fetchSwVersion", () => {
        class FakeChannel {
            static last: FakeChannel | null = null;
            port1 = {
                onmessage: null as ((event: { data: unknown }) => void) | null,
                onmessageerror: null,
                close: vi.fn(),
            };
            port2 = {};
            constructor() {
                FakeChannel.last = this;
            }
        }

        beforeEach(() => {
            vi.stubGlobal("MessageChannel", FakeChannel);
            vi.useFakeTimers();
        });

        afterEach(() => {
            vi.useRealTimers();
        });

        it("stores the reported version and closes the channel", async () => {
            const store = await import("../../stores/swStore.svelte");
            store.enableServiceWorkerStore();
            const postMessage = vi.fn();
            Reflect.set(serviceWorkerEvents, "controller", { postMessage });

            const pending = store.fetchSwVersion();
            expect(postMessage).toHaveBeenCalledWith({ type: "GET_VERSION" }, [FakeChannel.last!.port2]);
            FakeChannel.last!.port1.onmessage?.({ data: { version: "v123" } });

            await expect(pending).resolves.toBe("v123");
            expect(store.swVersionStore.value).toBe("v123");
            expect(FakeChannel.last!.port1.close).toHaveBeenCalledOnce();
            expect(vi.getTimerCount()).toBe(0);
        });

        it("resolves null on timeout without leaving the timer or port open", async () => {
            const store = await import("../../stores/swStore.svelte");
            store.enableServiceWorkerStore();
            Reflect.set(serviceWorkerEvents, "controller", { postMessage: vi.fn() });

            const pending = store.fetchSwVersion();
            vi.advanceTimersByTime(2000);

            await expect(pending).resolves.toBeNull();
            expect(FakeChannel.last!.port1.close).toHaveBeenCalledOnce();
            expect(vi.getTimerCount()).toBe(0);
        });
    });
});
