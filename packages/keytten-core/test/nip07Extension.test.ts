import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { waitForNip07Extension } from "../src/nip07Extension";

const extension = () => ({ getPublicKey: async () => "ab".repeat(32), signEvent: async () => ({}) as never });

describe("waiting for a NIP-07 extension", () => {
    beforeEach(() => { vi.useFakeTimers(); });
    afterEach(() => {
        // Whatever ended the wait, nothing goes on looking.
        expect(vi.getTimerCount()).toBe(0);
        vi.useRealTimers();
    });

    it("takes one that is there at once", async () => {
        const nostr = extension();
        await expect(waitForNip07Extension({ nostr }, 3_000)).resolves.toBe(nostr);
    });

    it.each([30, 990, 4_900, 60_000])("finds one that comes after %i ms, soon after it came", async (after) => {
        const host: { nostr?: unknown } = {};
        const found = vi.fn();
        void waitForNip07Extension(host, Number.POSITIVE_INFINITY).then(found);
        await vi.advanceTimersByTimeAsync(after);
        expect(found).not.toHaveBeenCalled();
        const nostr = host.nostr = extension();
        await vi.advanceTimersByTimeAsync(after < 1_000 ? 10 : after < 5_000 ? 100 : 1_000);
        expect(found).toHaveBeenCalledExactlyOnceWith(nostr);
    });

    it("ends at the limit when none comes, and looks one last time then", async () => {
        const ended = vi.fn();
        void waitForNip07Extension({}, 3_000).then(ended);
        await vi.advanceTimersByTimeAsync(2_999);
        expect(ended).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(1);
        expect(ended).toHaveBeenCalledExactlyOnceWith(undefined);

        const host: { nostr?: unknown } = {};
        const waiting = waitForNip07Extension(host, 1_050);
        await vi.advanceTimersByTimeAsync(1_049);
        const nostr = host.nostr = extension();
        await vi.advanceTimersByTimeAsync(1);
        await expect(waiting).resolves.toBe(nostr);
    });

    it("ends at once when it is aborted, and listens no more", async () => {
        const controller = new AbortController();
        const removed = vi.spyOn(controller.signal, "removeEventListener");
        const host: { nostr?: unknown } = {};
        const waiting = waitForNip07Extension(host, Number.POSITIVE_INFINITY, { signal: controller.signal });
        await vi.advanceTimersByTimeAsync(10_000);
        controller.abort();
        await expect(waiting).resolves.toBeUndefined();
        expect(removed).toHaveBeenCalled();
        // Aborted before it began, also with an extension there.
        await expect(waitForNip07Extension(host, 3_000, { signal: controller.signal })).resolves.toBeUndefined();
        await expect(waitForNip07Extension({ nostr: extension() }, 3_000, { signal: controller.signal })).resolves.toBeUndefined();
    });

    it("has no limit when none is given as a positive number", async () => {
        const controller = new AbortController();
        const ended = vi.fn();
        for (const limit of [0, -1, Number.NaN]) void waitForNip07Extension({}, limit, { signal: controller.signal }).then(ended);
        await vi.advanceTimersByTimeAsync(600_000);
        expect(ended).not.toHaveBeenCalled();
        controller.abort();
        await vi.advanceTimersByTimeAsync(0);
        expect(ended).toHaveBeenCalledTimes(3);
    });

    it("waits on while something else is there, and never writes to the host", async () => {
        const set = vi.fn();
        let value: unknown = { getPublicKey: async () => "" };
        const host = Object.defineProperty({}, "nostr", { get: () => value, set });
        const waiting = waitForNip07Extension(host, 3_000);
        for (value of ["nostr", null, () => {}, { getPublicKey: 1, signEvent: 1 }, { getPublicKey: async () => "" }]) {
            await vi.advanceTimersByTimeAsync(20);
        }
        const before = Object.getOwnPropertyDescriptor(host, "nostr");
        const nostr = value = extension();
        await vi.advanceTimersByTimeAsync(10);
        await expect(waiting).resolves.toBe(nostr);
        expect(set).not.toHaveBeenCalled();
        expect(Object.getOwnPropertyDescriptor(host, "nostr")).toEqual(before);
    });

    it("waits on while what is there cannot be looked at", async () => {
        let isReady = false;
        const nostr = extension();
        const host = { get nostr() { if (!isReady) throw new Error("not yet"); return nostr; } };
        const waiting = waitForNip07Extension(host, 3_000);
        await vi.advanceTimersByTimeAsync(100);
        isReady = true;
        await vi.advanceTimersByTimeAsync(10);
        await expect(waiting).resolves.toBe(nostr);
    });
});
