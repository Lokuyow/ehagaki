import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey } from "nostr-tools";
import { createComposerTargetDeletionChecker, isLocallyDeletedEvent } from "../../lib/composerTargetDeletionCheck";
import { DexiePostHistoryDeletionRequestsRepository } from "../../lib/storage/postHistoryDeletionRequestsRepository";
import type { NostrEvent } from "../../lib/types";

const authorKey = generateSecretKey();
const sign = (kind: number, tags: string[][], key = authorKey) =>
    finalizeEvent({ kind, content: "", tags, created_at: 10 }, key) as NostrEvent;

function setup(deletions: NostrEvent[]) {
    const cancel = vi.fn();
    const fetchDeletionRequests = vi.fn(() => ({
        promise: Promise.resolve({ status: "success" as const, fetchedAt: 1, relayUrls: [],
            events: deletions.map(event => ({ event, relayUrls: ["wss://relay.example.com/"] })) }),
        cancel,
    }));
    const repository = new DexiePostHistoryDeletionRequestsRepository();
    return { cancel, fetchDeletionRequests, repository,
        checker: createComposerTargetDeletionChecker({ repository, fetchService: { fetchDeletionRequests } }) };
}
const params = (event: NostrEvent) => ({ event, relayHints: ["wss://hint.example.com/"], rxNostr: {} as never });

describe("composerTargetDeletionCheck", () => {
    it.each([1, 1068, 30023])("作者の削除要求がある kind %s を削除済みと判定し、端末にも残す", async kind => {
        const target = sign(kind, [["d", String(kind)]]);
        const { checker, fetchDeletionRequests, repository } = setup([sign(5, [["e", target.id]])]);
        await expect(checker.check(params(target)).promise).resolves.toBe(true);
        expect(fetchDeletionRequests).toHaveBeenCalledWith({}, expect.objectContaining({
            targets: [{ event: target, relayUrls: ["wss://hint.example.com/"] }],
        }));
        await expect(isLocallyDeletedEvent(target, repository)).resolves.toBe(true);
    });

    it("他人が出した削除要求は無視する", async () => {
        const target = sign(1, [["t", "other"]]);
        const { checker } = setup([sign(5, [["e", target.id]], generateSecretKey())]);
        await expect(checker.check(params(target)).promise).resolves.toBe(false);
    });

    it("中止したら取得を止め、削除済みとしない", async () => {
        const target = sign(1, [["t", "cancel"]]);
        const { checker, cancel } = setup([sign(5, [["e", target.id]])]);
        const task = checker.check(params(target));
        task.cancel();
        await expect(task.promise).resolves.toBe(false);
        expect(cancel).toHaveBeenCalledOnce();
    });

    it("取得や端末の読み出しに失敗しても宛先を止めない", async () => {
        const target = sign(1, []);
        const checker = createComposerTargetDeletionChecker({
            repository: { getDeletedTargets: vi.fn(), upsertValidDeletionRequests: vi.fn() },
            fetchService: { fetchDeletionRequests: () => { throw new Error("offline"); } },
        });
        await expect(checker.check(params(target)).promise).resolves.toBe(false);
        await expect(isLocallyDeletedEvent(target, {
            getDeletedTargets: async () => { throw new Error("db"); },
        })).resolves.toBe(false);
    });
});
