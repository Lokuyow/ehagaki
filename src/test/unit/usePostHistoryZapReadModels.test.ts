import "fake-indexeddb/auto";
import { cleanup, render, screen } from "@testing-library/svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { EHagakiDB, type PostHistoryChildInteractionRecord } from "../../lib/storage/ehagakiDb";
import { DexiePostHistoryChildInteractionsRepository } from "../../lib/storage/postHistoryChildInteractionsRepository";
import type { PostHistoryZapReadModelTarget } from "../../lib/hooks/usePostHistoryZapReadModels.svelte";
import type { NostrEvent } from "../../lib/types";
import { signedZapReceipt } from "./fixtures/zapReceiptFixture";
import PostHistoryZapReadModelsHarness from "./fixtures/PostHistoryZapReadModelsHarness.svelte";

/**
 * Current behaviour of the received-zap totals on post cards (#695). These
 * fix what an optimisation of the live read must keep: totals follow zap
 * writes and deletions, replies and reactions do not change them, and only
 * the owner's zappable posts are read.
 */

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

function post(key: Uint8Array, content: string, kind = 1, createdAt = 1_699_999_000): NostrEvent {
    return finalizeEvent({ kind, created_at: createdAt, content, tags: [] }, key) as NostrEvent;
}

function target(event: NostrEvent): PostHistoryZapReadModelTarget {
    return { eventId: event.id, pubkeyHex: event.pubkey, kind: event.kind };
}

function setup() {
    const db = new EHagakiDB(`zap-hook-${crypto.randomUUID()}`);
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

function summary(receipts: NostrEvent[], totalSats: number) {
    return `${receipts.length}:${totalSats * 1000}:${receipts.map((receipt) => receipt.id.slice(0, 8)).join("|")}`;
}

describe("usePostHistoryZapReadModels (#695 current behaviour)", () => {
    it("reads nothing while hidden, without an owner, or without the owner's zappable posts", async () => {
        const { repository, save } = setup();
        const own = post(ownerKey, "own");
        await save(own, [signedZapReceipt({ recipient: OWNER, targetEventId: own.id })]);
        const othersPost = post(otherOwnerKey, "others");
        const ownRepost = post(ownerKey, "repost", 6);

        const view = render(PostHistoryZapReadModelsHarness, {
            show: false, owner: OWNER, targets: [target(own)], probeIds: [own.id], repository,
        });
        await view.rerender({ show: true, owner: null, targets: [target(own)], probeIds: [own.id], repository });
        await view.rerender({ show: true, owner: OWNER, targets: [target(othersPost), target(ownRepost)], probeIds: [own.id], repository });
        await view.rerender({ show: true, owner: OWNER, targets: [], probeIds: [own.id], repository });
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(repository.getZapInteractionsForParents).not.toHaveBeenCalled();
        expect(zapText(own.id)).toBe("none");
    });

    it("totals receipts per own post, newest first, dropping self-zaps and signer mismatches", async () => {
        const { repository, calls, save } = setup();
        const first = post(ownerKey, "first");
        const second = post(ownerKey, "second", 1, 1_699_999_100);
        const othersPost = post(otherOwnerKey, "others");
        const older = signedZapReceipt({ recipient: OWNER, targetEventId: first.id, amountSats: 21, createdAt: 1_700_000_000 });
        const newer = signedZapReceipt({ recipient: OWNER, targetEventId: first.id, amountSats: 100, createdAt: 1_700_000_100 });
        const self = signedZapReceipt({ recipient: OWNER, targetEventId: first.id, senderKey: ownerKey, amountSats: 5 });
        const mismatch = signedZapReceipt({ recipient: OWNER, targetEventId: second.id, amountSats: 7 });
        signerState.mismatchIds.add(mismatch.id);
        await save(first, [older, newer, self]);
        await save(second, [mismatch]);

        render(PostHistoryZapReadModelsHarness, {
            show: true, owner: OWNER,
            targets: [target(second), target(othersPost), target(first), target(first)],
            probeIds: [first.id, second.id, othersPost.id], repository,
        });

        await expect.poll(() => zapText(first.id)).toBe(summary([newer, older], 121));
        expect(zapText(second.id)).toBe("none");
        expect(zapText(othersPost.id)).toBe("none");
        expect(signerState.ensured).toContain(OWNER);
        // Only the owner's zappable posts are read.
        expect(new Set(calls.flat())).toEqual(new Set([first.id, second.id]));
    });

    it("updates the totals when a receipt is saved or deleted, and keeps them when replies or reactions are saved", async () => {
        const { dexieRepository, repository, save } = setup();
        const own = post(ownerKey, "own");
        const quiet = post(ownerKey, "quiet", 1, 1_699_999_100);
        render(PostHistoryZapReadModelsHarness, {
            show: true, owner: OWNER, targets: [target(own), target(quiet)], probeIds: [own.id, quiet.id], repository,
        });
        await expect.poll(() => repository.getZapInteractionsForParents.mock.calls.length).toBeGreaterThan(0);
        expect(zapText(own.id)).toBe("none");

        const first = signedZapReceipt({ recipient: OWNER, targetEventId: own.id, amountSats: 21, createdAt: 1_700_000_000 });
        await save(own, [first]);
        await expect.poll(() => zapText(own.id)).toBe(summary([first], 21));

        const reply = finalizeEvent({ kind: 1, created_at: 1_700_000_010, content: "reply",
            tags: [["e", own.id, "", "root"], ["p", OWNER]] }, generateSecretKey()) as NostrEvent;
        const reaction = finalizeEvent({ kind: 7, created_at: 1_700_000_020, content: "+",
            tags: [["e", quiet.id], ["p", OWNER], ["k", "1"]] }, generateSecretKey()) as NostrEvent;
        await save(own, [reply]);
        await save(quiet, [reaction]);
        const second = signedZapReceipt({ recipient: OWNER, targetEventId: own.id, amountSats: 100, createdAt: 1_700_000_100 });
        await save(own, [second]);
        await expect.poll(() => zapText(own.id)).toBe(summary([second, first], 121));
        expect(zapText(quiet.id)).toBe("none");

        await dexieRepository.deleteChildInteractionByEventId(second.id);
        await expect.poll(() => zapText(own.id)).toBe(summary([first], 21));
        await dexieRepository.deleteChildInteractionByEventId(first.id);
        await expect.poll(() => zapText(own.id)).toBe("none");
    });

    it("does not read again when the same posts are reordered or duplicated", async () => {
        const { repository, save } = setup();
        const first = post(ownerKey, "first");
        const second = post(ownerKey, "second", 1, 1_699_999_100);
        await save(first, [signedZapReceipt({ recipient: OWNER, targetEventId: first.id })]);
        const view = render(PostHistoryZapReadModelsHarness, {
            show: true, owner: OWNER, targets: [target(first), target(second)], probeIds: [first.id], repository,
        });
        await expect.poll(() => zapText(first.id)).not.toBe("none");
        const callsAfterFirstRead = repository.getZapInteractionsForParents.mock.calls.length;

        await view.rerender({ show: true, owner: OWNER, targets: [target(second), target(first), target(second)], probeIds: [first.id], repository });
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(repository.getZapInteractionsForParents.mock.calls.length).toBe(callsAfterFirstRead);
        expect(zapText(first.id)).not.toBe("none");
    });

    it("reads the added posts when more posts are loaded", async () => {
        const { repository, calls, save } = setup();
        const first = post(ownerKey, "first");
        const later = post(ownerKey, "later page", 1, 1_699_000_000);
        const laterZap = signedZapReceipt({ recipient: OWNER, targetEventId: later.id, amountSats: 30 });
        await save(later, [laterZap]);
        const view = render(PostHistoryZapReadModelsHarness, {
            show: true, owner: OWNER, targets: [target(first)], probeIds: [first.id, later.id], repository,
        });
        await expect.poll(() => calls.length).toBeGreaterThan(0);
        expect(zapText(later.id)).toBe("none");

        await view.rerender({ show: true, owner: OWNER, targets: [target(first), target(later)], probeIds: [first.id, later.id], repository });
        await expect.poll(() => zapText(later.id)).toBe(summary([laterZap], 30));
    });

    it("ignores a slower read for the previous posts after the posts change", async () => {
        const { dexieRepository, save } = setup();
        const stale = post(ownerKey, "stale");
        const fresh = post(ownerKey, "fresh", 1, 1_699_999_100);
        const staleZap = signedZapReceipt({ recipient: OWNER, targetEventId: stale.id, amountSats: 1 });
        const freshZap = signedZapReceipt({ recipient: OWNER, targetEventId: fresh.id, amountSats: 2 });
        await save(stale, [staleZap]);
        await save(fresh, [freshZap]);
        let releaseStale!: () => void;
        const staleGate = new Promise<void>((resolve) => { releaseStale = resolve; });
        const repository = {
            getZapInteractionsForParents: vi.fn(async (parentEventIds: string[]) => {
                if (parentEventIds.includes(stale.id)) await staleGate;
                return dexieRepository.getZapInteractionsForParents(parentEventIds);
            }),
        };
        const view = render(PostHistoryZapReadModelsHarness, {
            show: true, owner: OWNER, targets: [target(stale)], probeIds: [stale.id, fresh.id], repository,
        });
        await expect.poll(() => repository.getZapInteractionsForParents.mock.calls.length).toBe(1);

        await view.rerender({ show: true, owner: OWNER, targets: [target(fresh)], probeIds: [stale.id, fresh.id], repository });
        await expect.poll(() => zapText(fresh.id)).toBe(summary([freshZap], 2));
        releaseStale();
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(zapText(stale.id)).toBe("none");
        expect(zapText(fresh.id)).toBe(summary([freshZap], 2));
    });

    it("switches to the new account's posts and recipient when the owner changes", async () => {
        const { repository, save } = setup();
        const own = post(ownerKey, "own");
        const othersPost = post(otherOwnerKey, "others");
        const ownZap = signedZapReceipt({ recipient: OWNER, targetEventId: own.id, amountSats: 10 });
        const othersZap = signedZapReceipt({ recipient: OTHER_OWNER, targetEventId: othersPost.id, amountSats: 20 });
        await save(own, [ownZap]);
        await save(othersPost, [othersZap]);
        const targets = [target(own), target(othersPost)];
        const view = render(PostHistoryZapReadModelsHarness, {
            show: true, owner: OWNER, targets, probeIds: [own.id, othersPost.id], repository,
        });
        await expect.poll(() => zapText(own.id)).toBe(summary([ownZap], 10));
        expect(zapText(othersPost.id)).toBe("none");

        await view.rerender({ show: true, owner: OTHER_OWNER, targets, probeIds: [own.id, othersPost.id], repository });
        await expect.poll(() => zapText(othersPost.id)).toBe(summary([othersZap], 20));
        expect(zapText(own.id)).toBe("none");
        expect(signerState.ensured).toEqual(expect.arrayContaining([OWNER, OTHER_OWNER]));
    });

    it("shows no totals when the read fails", async () => {
        const repository = { getZapInteractionsForParents: vi.fn(async () => { throw new Error("db closed"); }) };
        const own = post(ownerKey, "own");
        render(PostHistoryZapReadModelsHarness, {
            show: true, owner: OWNER, targets: [target(own)], probeIds: [own.id], repository,
        });
        await expect.poll(() => repository.getZapInteractionsForParents.mock.calls.length).toBeGreaterThan(0);
        expect(zapText(own.id)).toBe("none");
    });
});
