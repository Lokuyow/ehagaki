import { requestServiceWorker } from '../lib/utils/serviceWorkerRequest';
import { isRecord } from '../lib/utils/typeGuards';
import {
    createAcceptedServiceWorkerUpdateReloadController,
    getStatusForServiceWorkerRegistration,
    hasWaitingServiceWorker,
    type ServiceWorkerRegistrationLike,
    type SwUpdateStatus,
} from "../lib/swUpdateDetectionUtils";
import {
    markStaleAssetReloadRequired,
    requestStaleReloadPrompt,
    staleAssetReloadState,
} from "./staleAssetReloadStore.svelte";

type StoreSubscriber<T> = (value: T) => void;

const swUpdateStatusSubscribers = new Set<StoreSubscriber<SwUpdateStatus>>();
let swUpdateStatusValue: SwUpdateStatus = "idle";
const dbUpgradeBlockedSubscribers = new Set<StoreSubscriber<boolean>>();
let dbUpgradeBlockedValue = false;
const swNeedRefreshSubscribers = new Set<StoreSubscriber<boolean>>();
const updateReloadController = createAcceptedServiceWorkerUpdateReloadController(
    () => window.location.reload(),
    () => {
        if (markStaleAssetReloadRequired()) {
            requestStaleReloadPrompt();
        }
    },
);

export const DEFAULT_SW_UPDATE_CONTROLLER_CHANGE_TIMEOUT_MS = 15_000;

export interface HandleSwUpdateOptions {
    timeoutMs?: number;
    onTimeout?: () => void;
}

let awaitingControllerChange = false;
let controllerChangeTimeoutId: ReturnType<typeof setTimeout> | null = null;

function clearControllerChangeTimeout(): void {
    if (controllerChangeTimeoutId !== null) {
        clearTimeout(controllerChangeTimeoutId);
        controllerChangeTimeoutId = null;
    }
}

export function clearPendingSwUpdateWait(): void {
    awaitingControllerChange = false;
    clearControllerChangeTimeout();
    updateReloadController.cancelAccepted();
}

export function handleServiceWorkerControlChange() {
    awaitingControllerChange = false;
    clearControllerChangeTimeout();
    return updateReloadController.handleControlChange();
}

export function setSwUpdateStatus(value: SwUpdateStatus) {
    if (swUpdateStatusValue === "ready" && value === "installing") {
        return;
    }

    applySwUpdateStatus(value);
}

function applySwUpdateStatus(value: SwUpdateStatus) {
    if (swUpdateStatusValue === value) {
        return;
    }

    swUpdateStatusValue = value;
    swUpdateStatusSubscribers.forEach((subscriber) => subscriber(value));
    notifySwNeedRefreshSubscribers();
}

export function setDbUpgradeBlocked(value: boolean) {
    if (dbUpgradeBlockedValue === value) {
        return;
    }

    dbUpgradeBlockedValue = value;
    dbUpgradeBlockedSubscribers.forEach((subscriber) => subscriber(value));
    notifySwNeedRefreshSubscribers();
}

function getSwNeedRefreshValue() {
    return swUpdateStatusValue !== "idle" || dbUpgradeBlockedValue;
}

function notifySwNeedRefreshSubscribers() {
    const value = getSwNeedRefreshValue();
    swNeedRefreshSubscribers.forEach((subscriber) => subscriber(value));
}

export const swUpdateStatus = {
    subscribe(run: StoreSubscriber<SwUpdateStatus>) {
        run(swUpdateStatusValue);
        swUpdateStatusSubscribers.add(run);
        return () => swUpdateStatusSubscribers.delete(run);
    },
    set: setSwUpdateStatus,
};

export const swNeedRefresh = {
    subscribe(run: StoreSubscriber<boolean>) {
        run(getSwNeedRefreshValue());
        swNeedRefreshSubscribers.add(run);
        return () => swNeedRefreshSubscribers.delete(run);
    },
    set(value: boolean) {
        setSwUpdateStatus(value ? "ready" : "idle");
    },
};

export const dbUpgradeBlocked = {
    subscribe(run: StoreSubscriber<boolean>) {
        run(dbUpgradeBlockedValue);
        dbUpgradeBlockedSubscribers.add(run);
        return () => dbUpgradeBlockedSubscribers.delete(run);
    },
    set: setDbUpgradeBlocked,
};

let serviceWorkerEnabled = false;
let swUpdateRegistration: ServiceWorkerRegistrationLike | null = null;
let swUpdateServiceWorkerImpl: (reloadPage?: boolean) => void | Promise<void> =
    () => undefined;

export function enableServiceWorkerStore(): void {
    serviceWorkerEnabled = true;
}

export function configureSwUpdateServiceWorker(
    updateServiceWorker: (reloadPage?: boolean) => void | Promise<void>,
): void {
    swUpdateServiceWorkerImpl = updateServiceWorker;
}

export function configureSwUpdateRegistration(
    registration: ServiceWorkerRegistrationLike | null,
): void {
    swUpdateRegistration = registration;
}

export function hasSwUpdateRegistration(): boolean {
    return swUpdateRegistration !== null;
}

export function syncSwUpdateStatusFromRegistration(): SwUpdateStatus {
    if (!swUpdateRegistration) {
        return swUpdateStatusValue;
    }
    if (
        typeof navigator !== "undefined" &&
        !navigator.serviceWorker?.controller &&
        !swUpdateRegistration.active
    ) {
        return swUpdateStatusValue;
    }
    const nextStatus = getStatusForServiceWorkerRegistration(swUpdateRegistration);
    applySwUpdateStatus(nextStatus);
    return nextStatus;
}

export function swUpdateServiceWorker(reloadPage?: boolean): void | Promise<void> {
    return swUpdateServiceWorkerImpl(reloadPage);
}

let swVersion = $state<string | null>(null);

export const swVersionStore = {
    get value() { return swVersion; },
    set: (value: string | null) => { swVersion = value; }
};

/**
 * 更新の適用を要求する。
 * 戻り値は controllerchange（reload）を待つ状態になったかどうか。
 * false のときは呼び出し側が「更新中」表示を戻す。
 */
export async function handleSwUpdate(
    options: HandleSwUpdateOptions = {},
): Promise<boolean> {
    if (staleAssetReloadState.required) {
        requestStaleReloadPrompt();
        return false;
    }

    const registration = swUpdateRegistration;
    if (registration && !hasWaitingServiceWorker(registration)) {
        // skipWaiting を送る相手がいないので controllerchange は来ない。
        // 表示を登録の現状に合わせ直し、承認済みにはしない。
        applySwUpdateStatus(getStatusForServiceWorkerRegistration(registration));
        return false;
    }

    clearControllerChangeTimeout();
    updateReloadController.markAccepted();
    awaitingControllerChange = true;
    try {
        await swUpdateServiceWorker(true);
    } catch (error) {
        awaitingControllerChange = false;
        updateReloadController.cancelAccepted();
        throw error;
    }

    if (awaitingControllerChange) {
        const timeoutMs =
            options.timeoutMs ?? DEFAULT_SW_UPDATE_CONTROLLER_CHANGE_TIMEOUT_MS;
        controllerChangeTimeoutId = setTimeout(() => {
            controllerChangeTimeoutId = null;
            if (!awaitingControllerChange) {
                return;
            }
            awaitingControllerChange = false;
            updateReloadController.cancelAccepted();
            syncSwUpdateStatusFromRegistration();
            options.onTimeout?.();
        }, timeoutMs);
    }
    return true;
}

export function fetchSwVersion(): Promise<string | null> {
    if (!serviceWorkerEnabled) return Promise.resolve(null);
    if (!navigator.serviceWorker?.controller) return Promise.resolve(null);
    return requestServiceWorker(
        navigator.serviceWorker.controller,
        { type: 'GET_VERSION' },
        2000,
    ).then((reply) => {
        const version = reply.status === 'reply' && isRecord(reply.data)
            ? reply.data.version
            : undefined;
        if (!version) return null;
        swVersionStore.set(version as string);
        return version as string;
    });
}
