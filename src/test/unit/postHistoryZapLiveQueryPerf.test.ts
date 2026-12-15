import "fake-indexeddb/auto";
import { cleanup, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { buildPostHistoryZapReadModels, type PostHistoryZapReadModel } from "../../lib/postHistoryZapReadModel";
import { EHagakiDB, type PostHistoryChildInteractionRecord } from "../../lib/storage/ehagakiDb";
import { DexiePostHistoryChildInteractionsRepository } from "../../lib/storage/postHistoryChildInteractionsRepository";
import type { PostHistoryZapReadModelTarget } from "../../lib/hooks/usePostHistoryZapReadModels.svelte";
import type { NostrEvent } from "../../lib/types";
import { signedZapReceipt } from "./fixtures/zapReceiptFixture";
import PostHistoryZapLiveQueryPerfHarness from "./fixtures/PostHistoryZapLiveQueryPerfHarness.svelte";

const { signerState } = vi.hoisted(() => ({
    signerState: { mismatchIds: new Set<string>(), ensured: [] as string[] },
}));

vi.mock("../../lib/zap/zapSignerDirectory.svelte", () => ({
    zapSignerDirectory: { ensure: (pubkey: string) => { signerState.ensured.push(pubkey); } },
    isDisplayableZapReceipt: (event: NostrEvent) => !signerState.mismatchIds.has(event.id),
}));

const ownerKey = generateSecretKey();
const OWNER = getPublicKey(ownerKey);
const otherOwnerKey = generateSecretKey();
const OTHER_OWNER = getPublicKey(otherOwnerKey);
const databases: EHagakiDB[] = [];

afterEach(async () => {
    cleanup();
    signerState.mismatchIds.clear();
    signerState.ensured.length = 0;
    for (const db of databases.splice(0)) await db.delete();
});

function post(key: Uint8Array, content: string, createdAt = 1_699_999_000): NostrEvent {
    return finalizeEvent({ kind: 1, created_at: createdAt, content, tags: [] }, key) as NostrEvent;
}

function target(event: NostrEvent): PostHistoryZapReadModelTarget {
    return { eventId: event.id, pubkeyHex: event.pubkey, kind: event.kind };
}

function setup() {
    const db = new EHagakiDB(`zap-perf-${crypto.randomUUID()}`);
    databases.push(db);
    const dexieRepository = new DexiePostHistoryChildInteractionsRepository(db);
    const calls: string[][] = [];
    const repository = {
        getZapInteractionsForParents: vi.fn((parentEventIds: string[]): Promise<PostHistoryChildInteractionRecord[]> => {
            calls.push([...parentEventIds]);
            return dexieRepository.getZapInteractionsForParents(parentEventIds);
        }),
    };
    const save = (parent: NostrEvent, events: NostrEvent[]) => dexieRepository.upsertChildInteractions({
        parentEventId: parent.id,
        events: events.map((event) => ({ event })),
        reactionTarget: { eventId: parent.id, targetAuthorPubkey: parent.pubkey, targetKind: parent.kind },
    });
    return { db, dexieRepository, repository, calls, save };
}

function zapText(eventId: string) {
    return screen.getByTestId(`zap-${eventId}`).textContent;
}

async function flushAsync(ms = 60) {
    await new Promise((resolve) => setTimeout(resolve, ms));
}

describe("usePostHistoryZapReadModels Step 2 optimization metrics (#695)", () => {
    it("metric 1: saving or deleting reactions and replies triggers 0 getZapInteractionsForParents calls", async () => {
        const { db, dexieRepository, repository, calls, save } = setup();
        const own = post(ownerKey, "own");
        const initialZap = signedZapReceipt({ recipient: OWNER, targetEventId: own.id, amountSats: 21 });
        await save(own, [initialZap]);

        render(PostHistoryZapLiveQueryPerfHarness, {
            show: true,
            owner: OWNER,
            targets: [target(own)],
            probeIds: [own.id],
            repository,
        });
        await expect.poll(() => zapText(own.id)).toBe("1:21000");
        const callsAfterInitial = calls.length;

        const reaction = finalizeEvent({
            kind: 7,
            created_at: 1_700_000_010,
            content: "+",
            tags: [["e", own.id], ["p", OWNER], ["k", "1"]],
        }, generateSecretKey()) as NostrEvent;
        await save(own, [reaction]);
        await flushAsync();
        expect(calls.length - callsAfterInitial).toBe(0);

        const reply = finalizeEvent({
            kind: 1,
            created_at: 1_700_000_020,
            content: "reply",
            tags: [["e", own.id, "", "root"], ["p", OWNER]],
        }, generateSecretKey()) as NostrEvent;
        const reply42 = finalizeEvent({
            kind: 42,
            created_at: 1_700_000_021,
            content: "channel reply",
            tags: [["e", own.id, "", "root"], ["p", OWNER]],
        }, generateSecretKey()) as NostrEvent;
        const reply1111 = finalizeEvent({
            kind: 1111,
            created_at: 1_700_000_022,
            content: "comment",
            tags: [["e", own.id], ["p", OWNER]],
        }, generateSecretKey()) as NostrEvent;
        await save(own, [reply, reply42, reply1111]);
        await flushAsync();
        expect(calls.length - callsAfterInitial).toBe(0);

        // Direct Dexie table writes/deletes for non-9735 interactions must also skip re-querying.
        const directReaction = finalizeEvent({
            kind: 7,
            created_at: 1_700_000_030,
            content: "🔥",
            tags: [["e", own.id], ["p", OWNER], ["k", "1"]],
        }, generateSecretKey()) as NostrEvent;
        await db.postHistoryChildInteractions.put({
            id: directReaction.id,
            eventId: directReaction.id,
            parentEventId: own.id,
            authorPubkey: directReaction.pubkey,
            kind: 7,
            content: directReaction.content,
            tags: directReaction.tags,
            createdAt: directReaction.created_at,
            relayUrls: [],
            discoveredAs: ["reaction"],
            rawEvent: directReaction,
            fetchedAt: 1,
            updatedAt: 1,
            schemaVersion: 1,
        });
        await dexieRepository.deleteChildInteractionByEventId(reaction.id);
        await db.events.delete(reply.id);
        await flushAsync();

        expect(calls.length - callsAfterInitial).toBe(0);
        expect(zapText(own.id)).toBe("1:21000");
    });

    it("metric 2: saving a zap on parent A preserves exact PostHistoryZapReadModel identity (===) on unchanged parent B", async () => {
        const { repository, save } = setup();
        const parentA = post(ownerKey, "parent A", 1_699_999_000);
        const parentB = post(ownerKey, "parent B", 1_699_999_100);
        const parentC = post(ownerKey, "parent C (no zaps)", 1_699_999_200);
        const zapA1 = signedZapReceipt({ recipient: OWNER, targetEventId: parentA.id, amountSats: 10, createdAt: 1_700_000_000 });
        const zapB1 = signedZapReceipt({ recipient: OWNER, targetEventId: parentB.id, amountSats: 50, createdAt: 1_700_000_010 });
        await save(parentA, [zapA1]);
        await save(parentB, [zapB1]);

        let api!: { getReadModel: (eventId: string) => PostHistoryZapReadModel | null };
        render(PostHistoryZapLiveQueryPerfHarness, {
            show: true,
            owner: OWNER,
            targets: [target(parentA), target(parentB), target(parentC)],
            probeIds: [parentA.id, parentB.id, parentC.id],
            repository,
            onHarnessReady: (nextApi) => { api = nextApi; },
        });
        await expect.poll(() => zapText(parentA.id)).toBe("1:10000");
        await expect.poll(() => zapText(parentB.id)).toBe("1:50000");

        const modelABefore = api.getReadModel(parentA.id);
        const modelBBefore = api.getReadModel(parentB.id);
        expect(modelABefore).not.toBeNull();
        expect(modelBBefore).not.toBeNull();
        expect(api.getReadModel(parentC.id)).toBeNull();

        const zapA2 = signedZapReceipt({ recipient: OWNER, targetEventId: parentA.id, amountSats: 25, createdAt: 1_700_000_100 });
        await save(parentA, [zapA2]);
        await expect.poll(() => zapText(parentA.id)).toBe("2:35000");

        const modelAAfter = api.getReadModel(parentA.id);
        const modelBAfter = api.getReadModel(parentB.id);
        expect(modelAAfter).not.toBe(modelABefore);
        expect(modelBAfter).toBe(modelBBefore);
        expect(api.getReadModel(parentC.id)).toBeNull();
    });

    it("metric 3: appending a page queries only the newly added parent IDs (all -> delta) and preserves prior identities", async () => {
        const { repository, calls, save } = setup();
        const p1 = post(ownerKey, "page 1 post 1", 1_699_999_000);
        const p2 = post(ownerKey, "page 1 post 2", 1_699_999_100);
        const p3 = post(ownerKey, "page 2 post 1", 1_699_999_200);
        const p4 = post(ownerKey, "page 2 post 2", 1_699_999_300);
        const zap1 = signedZapReceipt({ recipient: OWNER, targetEventId: p1.id, amountSats: 21 });
        const zap3 = signedZapReceipt({ recipient: OWNER, targetEventId: p3.id, amountSats: 42 });
        await save(p1, [zap1]);
        await save(p3, [zap3]);

        let api!: { getReadModel: (eventId: string) => PostHistoryZapReadModel | null };
        const view = render(PostHistoryZapLiveQueryPerfHarness, {
            show: true,
            owner: OWNER,
            targets: [target(p1), target(p2)],
            probeIds: [p1.id, p2.id, p3.id, p4.id],
            repository,
            onHarnessReady: (nextApi) => { api = nextApi; },
        });
        await expect.poll(() => zapText(p1.id)).toBe("1:21000");
        expect(calls.length).toBe(1);
        expect(new Set(calls[0])).toEqual(new Set([p1.id, p2.id]));
        const p1BeforeAppend = api.getReadModel(p1.id);

        await view.rerender({
            show: true,
            owner: OWNER,
            targets: [target(p1), target(p2), target(p3), target(p4)],
            probeIds: [p1.id, p2.id, p3.id, p4.id],
            repository,
        });
        await expect.poll(() => zapText(p3.id)).toBe("1:42000");
        expect(calls.length).toBe(2);
        expect(new Set(calls[1])).toEqual(new Set([p3.id, p4.id]));
        expect(calls[1]).not.toContain(p1.id);
        expect(calls[1]).not.toContain(p2.id);
        expect(api.getReadModel(p1.id)).toBe(p1BeforeAppend);
        expect(api.getReadModel(p2.id)).toBeNull();
        expect(api.getReadModel(p4.id)).toBeNull();
    });

    it("refreshes only affected parents on direct zap put, deletion, and orphan events table delete", async () => {
        const { db, dexieRepository, repository, calls, save } = setup();
        const p1 = post(ownerKey, "p1", 1_699_999_000);
        const p2 = post(ownerKey, "p2", 1_699_999_100);
        const z1 = signedZapReceipt({ recipient: OWNER, targetEventId: p1.id, amountSats: 15, createdAt: 1_700_000_000 });
        const z2 = signedZapReceipt({ recipient: OWNER, targetEventId: p2.id, amountSats: 30, createdAt: 1_700_000_010 });
        await save(p1, [z1]);
        await save(p2, [z2]);

        let api!: { getReadModel: (eventId: string) => PostHistoryZapReadModel | null };
        render(PostHistoryZapLiveQueryPerfHarness, {
            show: true,
            owner: OWNER,
            targets: [target(p1), target(p2)],
            probeIds: [p1.id, p2.id],
            repository,
            onHarnessReady: (nextApi) => { api = nextApi; },
        });
        await expect.poll(() => zapText(p1.id)).toBe("1:15000");
        await expect.poll(() => zapText(p2.id)).toBe("1:30000");
        const p2Before = api.getReadModel(p2.id);

        // Direct put on db.postHistoryChildInteractions for p1 only
        const z1b = signedZapReceipt({ recipient: OWNER, targetEventId: p1.id, amountSats: 25, createdAt: 1_700_000_020 });
        await db.postHistoryChildInteractions.put({
            id: z1b.id,
            eventId: z1b.id,
            parentEventId: p1.id,
            authorPubkey: z1b.pubkey,
            kind: 9735,
            content: z1b.content,
            tags: z1b.tags,
            createdAt: z1b.created_at,
            relayUrls: [],
            discoveredAs: ["zap"],
            rawEvent: z1b,
            fetchedAt: 1,
            updatedAt: 1,
            schemaVersion: 1,
        });
        await expect.poll(() => zapText(p1.id)).toBe("2:40000");
        expect(calls[calls.length - 1]).toEqual([p1.id]);
        expect(api.getReadModel(p2.id)).toBe(p2Before);

        // Delete z1 from db.events -> affects p1 only
        await db.events.delete(z1.id);
        await expect.poll(() => zapText(p1.id)).toBe("1:25000");
        expect(api.getReadModel(p2.id)).toBe(p2Before);

        // Delete z1b from child interactions -> p1 becomes none
        await dexieRepository.deleteChildInteractionByEventId(z1b.id);
        await expect.poll(() => zapText(p1.id)).toBe("none");
        expect(api.getReadModel(p2.id)).toBe(p2Before);
    });

    it("resets incremental cache on hide and account switch", async () => {
        const { repository, calls, save } = setup();
        const own = post(ownerKey, "own");
        const other = post(otherOwnerKey, "other", 1_699_999_100);
        const ownZap = signedZapReceipt({ recipient: OWNER, targetEventId: own.id, amountSats: 11 });
        const otherZap = signedZapReceipt({ recipient: OTHER_OWNER, targetEventId: other.id, amountSats: 22 });
        await save(own, [ownZap]);
        await save(other, [otherZap]);

        const view = render(PostHistoryZapLiveQueryPerfHarness, {
            show: true,
            owner: OWNER,
            targets: [target(own), target(other)],
            probeIds: [own.id, other.id],
            repository,
        });
        await expect.poll(() => zapText(own.id)).toBe("1:11000");

        await view.rerender({ show: false, owner: OWNER, targets: [target(own), target(other)], probeIds: [own.id, other.id], repository });
        expect(zapText(own.id)).toBe("none");

        const callsBeforeShow = calls.length;
        await view.rerender({ show: true, owner: OWNER, targets: [target(own), target(other)], probeIds: [own.id, other.id], repository });
        await expect.poll(() => zapText(own.id)).toBe("1:11000");
        expect(calls.length).toBeGreaterThan(callsBeforeShow);

        await view.rerender({ show: true, owner: OTHER_OWNER, targets: [target(own), target(other)], probeIds: [own.id, other.id], repository });
        await expect.poll(() => zapText(other.id)).toBe("1:22000");
        expect(zapText(own.id)).toBe("none");
    });

    it("buildPostHistoryZapReadModels reuses previous model instances when unchanged and omits empty parents", () => {
        const p1 = post(ownerKey, "p1");
        const p2 = post(ownerKey, "p2", 1_699_999_100);
        const z1 = signedZapReceipt({ recipient: OWNER, targetEventId: p1.id, amountSats: 21, createdAt: 1_700_000_000 });
        const z2 = signedZapReceipt({ recipient: OWNER, targetEventId: p2.id, amountSats: 50, createdAt: 1_700_000_010 });
        const r1 = { eventId: z1.id, parentEventId: p1.id, rawEvent: z1 } as PostHistoryChildInteractionRecord;
        const r2 = { eventId: z2.id, parentEventId: p2.id, rawEvent: z2 } as PostHistoryChildInteractionRecord;

        const first = buildPostHistoryZapReadModels([r1, r2], { recipientPubkey: OWNER });
        const z1b = signedZapReceipt({ recipient: OWNER, targetEventId: p1.id, amountSats: 10, createdAt: 1_700_000_020 });
        const r1b = { eventId: z1b.id, parentEventId: p1.id, rawEvent: z1b } as PostHistoryChildInteractionRecord;

        const second = buildPostHistoryZapReadModels([r1, r1b, r2], {
            recipientPubkey: OWNER,
            previousModels: first,
        });
        expect(second.get(p1.id)).not.toBe(first.get(p1.id));
        expect(second.get(p2.id)).toBe(first.get(p2.id));
        expect(second.has("f".repeat(64))).toBe(false);
    });

    it("does not lose page 1 when page 2 is appended while page 1 is still loading", async () => {
        const { dexieRepository, save } = setup();
        const p1 = post(ownerKey, "page 1", 1_699_999_000);
        const p2 = post(ownerKey, "page 2", 1_699_999_100);
        const z1 = signedZapReceipt({ recipient: OWNER, targetEventId: p1.id, amountSats: 12 });
        const z2 = signedZapReceipt({ recipient: OWNER, targetEventId: p2.id, amountSats: 34 });
        await save(p1, [z1]);
        await save(p2, [z2]);

        let releasePage1!: () => void;
        const page1Gate = new Promise<void>((resolve) => { releasePage1 = resolve; });
        const calls: string[][] = [];
        const repository = {
            getZapInteractionsForParents: vi.fn(async (parentEventIds: string[]) => {
                calls.push([...parentEventIds]);
                if (parentEventIds.includes(p1.id)) await page1Gate;
                return dexieRepository.getZapInteractionsForParents(parentEventIds);
            }),
        };

        const view = render(PostHistoryZapLiveQueryPerfHarness, {
            show: true,
            owner: OWNER,
            targets: [target(p1)],
            probeIds: [p1.id, p2.id],
            repository,
        });
        await expect.poll(() => calls.length).toBe(1);

        await view.rerender({
            show: true,
            owner: OWNER,
            targets: [target(p1), target(p2)],
            probeIds: [p1.id, p2.id],
            repository,
        });
        await expect.poll(() => zapText(p2.id)).toBe("1:34000");
        expect(calls).toEqual([[p1.id], [p2.id]]);

        releasePage1();
        await expect.poll(() => zapText(p1.id)).toBe("1:12000");
        expect(zapText(p2.id)).toBe("1:34000");
    });

    it("does not trigger getZapInteractionsForParents when a zap transaction aborts", async () => {
        const { db, repository, calls } = setup();
        const own = post(ownerKey, "own");
        render(PostHistoryZapLiveQueryPerfHarness, {
            show: true,
            owner: OWNER,
            targets: [target(own)],
            probeIds: [own.id],
            repository,
        });
        await expect.poll(() => calls.length).toBe(1);

        const abortedZap = signedZapReceipt({ recipient: OWNER, targetEventId: own.id, amountSats: 99 });
        await expect(db.transaction("rw", db.events, db.postHistoryChildInteractions, async (tx) => {
            await db.postHistoryChildInteractions.put({
                id: abortedZap.id,
                eventId: abortedZap.id,
                parentEventId: own.id,
                authorPubkey: abortedZap.pubkey,
                kind: 9735,
                content: abortedZap.content,
                tags: abortedZap.tags,
                createdAt: abortedZap.created_at,
                relayUrls: [],
                discoveredAs: ["zap"],
                rawEvent: abortedZap,
                fetchedAt: 1,
                updatedAt: 1,
                schemaVersion: 1,
            });
            tx.abort();
        })).rejects.toBeDefined();

        await flushAsync();
        expect(calls.length).toBe(1);
        expect(zapText(own.id)).toBe("none");
    });
    it("reads a post again when a receipt body it is still reading is deleted", async () => {
        const { db, dexieRepository, save } = setup();
        const own = post(ownerKey, "own");
        const kept = signedZapReceipt({ recipient: OWNER, targetEventId: own.id, amountSats: 3, createdAt: 1_700_000_000 });
        const removed = signedZapReceipt({ recipient: OWNER, targetEventId: own.id, amountSats: 40, createdAt: 1_700_000_010 });
        await save(own, [kept, removed]);
        let releaseFirstRead!: () => void;
        const firstReadGate = new Promise<void>((resolve) => { releaseFirstRead = resolve; });
        let readCount = 0;
        const repository = {
            getZapInteractionsForParents: vi.fn(async (parentEventIds: string[]) => {
                const records = await dexieRepository.getZapInteractionsForParents(parentEventIds);
                readCount += 1;
                if (readCount === 1) await firstReadGate;
                return records;
            }),
        };
        render(PostHistoryZapLiveQueryPerfHarness, {
            show: true, owner: OWNER, targets: [target(own)], probeIds: [own.id], repository,
        });
        await expect.poll(() => readCount).toBe(1);

        // The first read already holds the body; deleting it must not leave it counted.
        await db.events.delete(removed.id);
        releaseFirstRead();
        await expect.poll(() => zapText(own.id)).toBe("1:3000");
        expect(repository.getZapInteractionsForParents).toHaveBeenCalledTimes(2);
    });

    it("forgets a removed post and reads it again when it comes back", async () => {
        const { repository, calls, save } = setup();
        const first = post(ownerKey, "first", 1_699_999_000);
        const second = post(ownerKey, "second", 1_699_999_100);
        const secondZap = signedZapReceipt({ recipient: OWNER, targetEventId: second.id, amountSats: 8 });
        await save(second, [secondZap]);
        const view = render(PostHistoryZapLiveQueryPerfHarness, {
            show: true, owner: OWNER, targets: [target(first), target(second)], probeIds: [first.id, second.id], repository,
        });
        await expect.poll(() => zapText(second.id)).toBe("1:8000");

        await view.rerender({ show: true, owner: OWNER, targets: [target(first)], probeIds: [first.id, second.id], repository });
        await expect.poll(() => zapText(second.id)).toBe("none");
        // A zap for a post that is no longer shown is not read.
        const callsWhileRemoved = calls.length;
        await save(second, [signedZapReceipt({ recipient: OWNER, targetEventId: second.id, amountSats: 2 })]);
        await flushAsync();
        expect(calls.length).toBe(callsWhileRemoved);

        await view.rerender({ show: true, owner: OWNER, targets: [target(first), target(second)], probeIds: [first.id, second.id], repository });
        await expect.poll(() => zapText(second.id)).toBe("2:10000");
        expect(calls[calls.length - 1]).toEqual([second.id]);
    });
});
