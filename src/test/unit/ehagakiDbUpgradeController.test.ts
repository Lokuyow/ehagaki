import "fake-indexeddb/auto";
import Dexie from "dexie";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EHAGAKI_DB_NAME, EHAGAKI_DB_NATIVE_VERSION, NEXT_EHAGAKI_DB_NATIVE_VERSION } from "../../lib/storage/ehagakiDbConstants";
import {
    EHAGAKI_DB_CAPABILITY_PROBE,
    EHAGAKI_DB_CAPABILITY_REPORT,
    EHAGAKI_DB_UPGRADE_COMPLETE,
    EHAGAKI_DB_UPGRADE_REQUEST,
    createEhagakiDbUpgradeController,
} from "../../lib/storage/ehagakiDbUpgradeController";
import { createDeferred } from "../deferredTestUtils";

afterEach(async () => {
    await Dexie.delete(EHAGAKI_DB_NAME);
});

async function openNative(version: number): Promise<void> {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
        const request = indexedDB.open(EHAGAKI_DB_NAME, version);
        request.onupgradeneeded = () => {
            request.result.createObjectStore("drafts", { keyPath: "id" });
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
    db.close();
}

describe("eHagaki database upgrade controller", () => {
    it("does not report completion when the database is newer than this build", async () => {
        await openNative(NEXT_EHAGAKI_DB_NATIVE_VERSION);
        const messages: string[] = [];
        const controller = createEhagakiDbUpgradeController({
            indexedDb: indexedDB,
            clients: {
                matchAll: async () => [{
                    id: "client",
                    postMessage: (message: unknown) => {
                        const type = (message as { type?: string }).type;
                        if (type) messages.push(type);
                    },
                }],
            },
        });
        await expect(controller.requestUpgrade()).resolves.toBe(false);
        expect(messages).not.toContain(EHAGAKI_DB_UPGRADE_COMPLETE);
        expect(await readVersion()).toBe(NEXT_EHAGAKI_DB_NATIVE_VERSION);
    });

    it("reports completion for a Dexie patch inside the current version slot", async () => {
        await openNative(EHAGAKI_DB_NATIVE_VERSION + 1);
        const messages: string[] = [];
        const controller = createEhagakiDbUpgradeController({
            indexedDb: indexedDB,
            clients: {
                matchAll: async () => [{
                    id: "client",
                    postMessage: (message: unknown) => {
                        const type = (message as { type?: string }).type;
                        if (type) messages.push(type);
                    },
                }],
            },
        });
        await expect(controller.requestUpgrade()).resolves.toBe(true);
        expect(messages).toContain(EHAGAKI_DB_UPGRADE_COMPLETE);
        expect(await readVersion()).toBe(EHAGAKI_DB_NATIVE_VERSION + 1);
    });
    describe("ページから要求されたアップグレードの寿命（#706）", () => {
        it("アップグレード要求の message は、アップグレードが終わるまで解決しない（waitUntil に渡す）", async () => {
            const databases = createDeferred<IDBDatabaseInfo[]>();
            const controller = createEhagakiDbUpgradeController({
                indexedDb: { databases: () => databases.promise } as unknown as IDBFactory,
                clients: { matchAll: async () => [] },
            });
            let settled = false;
            const handled = controller.handleClientMessage({ data: { type: EHAGAKI_DB_UPGRADE_REQUEST } });
            void Promise.resolve(handled).then(() => { settled = true; });
            await Promise.resolve();
            await Promise.resolve();
            expect(settled).toBe(false);
            databases.resolve([]);
            await handled;
            expect(settled).toBe(true);
        });

        it("ページの capability 報告を待つあいだも、報告の message は先に処理できる", async () => {
            await openNative(EHAGAKI_DB_NATIVE_VERSION - 10);
            const client = {
                id: "client",
                postMessage: vi.fn((message: unknown) => {
                    if ((message as { type?: string }).type !== EHAGAKI_DB_CAPABILITY_PROBE) return;
                    queueMicrotask(() => {
                        void controller.handleClientMessage({
                            source: { id: "client" },
                            data: { type: EHAGAKI_DB_CAPABILITY_REPORT, supportedNativeVersion: EHAGAKI_DB_NATIVE_VERSION },
                        });
                    });
                }),
            };
            const controller = createEhagakiDbUpgradeController({
                indexedDb: indexedDB,
                clients: { matchAll: async () => [client] },
                timeoutMs: 10_000,
            });
            await controller.handleClientMessage({ data: { type: EHAGAKI_DB_UPGRADE_REQUEST } });
            expect(await readVersion()).toBe(EHAGAKI_DB_NATIVE_VERSION);
            expect(client.postMessage).toHaveBeenCalledWith({ type: EHAGAKI_DB_UPGRADE_COMPLETE });
        });

        it("失敗したアップグレードは、次の要求でやり直す", async () => {
            const databases = vi.fn()
                .mockRejectedValueOnce(new Error("IndexedDB unavailable"))
                .mockResolvedValueOnce([]);
            const controller = createEhagakiDbUpgradeController({
                indexedDb: { databases } as unknown as IDBFactory,
                clients: { matchAll: async () => [] },
            });
            await expect(controller.handleClientMessage({ data: { type: EHAGAKI_DB_UPGRADE_REQUEST } }))
                .rejects.toThrow("IndexedDB unavailable");
            await expect(controller.handleClientMessage({ data: { type: EHAGAKI_DB_UPGRADE_REQUEST } }))
                .resolves.toBeUndefined();
            expect(databases).toHaveBeenCalledTimes(2);
        });
    });
});

function readVersion(): Promise<number> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(EHAGAKI_DB_NAME);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            const version = request.result.version;
            request.result.close();
            resolve(version);
        };
    });
}
