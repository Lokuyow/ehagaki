import { describe, expect, it, vi } from "vitest";
import type { RxNostr } from "rx-nostr";
import {
    createOwnReplaceableTargets,
    getOwnReplaceableCheckRelays,
} from "../../lib/bootstrap/ownReplaceableSyncBootstrap";
import type { NostrEvent, ProfileData } from "../../lib/types";

const { getCachedProfile, hostRelay } = vi.hoisted(() => ({
    getCachedProfile: vi.fn(),
    hostRelay: { active: false },
}));
vi.mock("../../lib/profileMetadataCache.svelte", () => ({ profileMetadataCache: { getCachedProfile } }));
vi.mock("../../lib/hostRelayRuntime", () => ({
    isHostRelayConfigActive: () => hostRelay.active,
    getHostReadRelayDefaults: () => ["wss://host-read.example/"],
}));

const pubkeyHex = "a".repeat(64);
const event = (kind: number) => ({ kind, pubkey: pubkeyHex, created_at: 10, tags: [], content: "" }) as unknown as NostrEvent;

function setup({ hostConfig = false, current = true, canApplyRelays = (): boolean => true, profileReady = Promise.resolve(), profileCreatedAt = 10 } = {}) {
    const relayManager = {
        hasHostRelayConfig: () => hostConfig,
        getStoredKind10002CreatedAt: vi.fn().mockResolvedValue(5),
        applyKind10002Event: vi.fn().mockResolvedValue(true),
    };
    const profile = { name: "alice", updatedAtFromEvent: profileCreatedAt } as ProfileData;
    const deps = {
        pubkeyHex,
        relayProfileService: {
            getRelayManager: () => relayManager as never,
            fetchProfile: vi.fn().mockResolvedValue(profile),
        },
        followList: { applyEvent: vi.fn().mockResolvedValue(true), getStoredCreatedAt: vi.fn().mockResolvedValue(7) },
        customEmoji: { markRemoteChanged: vi.fn() },
        applyProfile: vi.fn(),
        canApplyRelays,
        profileReady,
        isCurrent: () => current,
    };
    const targets = Object.fromEntries(createOwnReplaceableTargets(deps).map(target => [target.id, target]));
    return { deps, relayManager, profile, targets };
}

describe("own replaceable sync targets", () => {
    it("routes each changed list to its existing owner", async () => {
        const { deps, relayManager, profile, targets } = setup();
        getCachedProfile.mockResolvedValue({ updatedAtFromEvent: 3 });

        expect(Object.keys(targets)).toEqual(["relays", "profile", "followList", "customEmoji"]);
        expect(targets.relays!.fetchWithoutBaseline).toBe(true);
        expect(targets.profile!.fetchWithoutBaseline).toBe(true);
        expect(targets.followList!.fetchWithoutBaseline).toBeUndefined();
        expect(targets.customEmoji!.fetchWithoutBaseline).toBeUndefined();
        await expect(targets.relays!.getKnownCreatedAt!()).resolves.toBe(5);
        await expect(targets.profile!.getKnownCreatedAt!()).resolves.toBe(3);
        await expect(targets.followList!.getKnownCreatedAt!()).resolves.toBe(7);

        await expect(targets.relays!.refresh(event(10002))).resolves.toBe(true);
        expect(relayManager.applyKind10002Event).toHaveBeenCalledWith(pubkeyHex, event(10002));
        await expect(targets.profile!.refresh(event(0))).resolves.toBe(true);
        expect(deps.relayProfileService.fetchProfile).toHaveBeenCalledWith(pubkeyHex, true);
        expect(deps.applyProfile).toHaveBeenCalledWith(profile);
        await expect(targets.followList!.refresh(event(3))).resolves.toBe(true);
        expect(deps.followList.applyEvent).toHaveBeenCalledWith(event(3));
        await expect(targets.customEmoji!.refresh(event(10030))).resolves.toBe(true);
        expect(deps.customEmoji.markRemoteChanged).toHaveBeenCalledWith(pubkeyHex);
    });

    it("retries instead of applying a stale profile or switching relays during a send", async () => {
        const stale = setup({ profileCreatedAt: 9 });
        await expect(stale.targets.profile!.refresh(event(0))).resolves.toBe(false);
        expect(stale.deps.applyProfile).not.toHaveBeenCalled();

        const sending = setup({ canApplyRelays: () => false });
        await expect(sending.targets.relays!.refresh(event(10002))).resolves.toBe(false);
        expect(sending.relayManager.applyKind10002Event).not.toHaveBeenCalled();
    });

    it("waits for the login's own profile load before applying a newer profile", async () => {
        let settle!: () => void;
        const { deps, targets } = setup({ profileReady: new Promise<void>(resolve => { settle = resolve; }) });

        const refreshed = targets.profile!.refresh(event(0));
        await Promise.resolve();
        expect(deps.relayProfileService.fetchProfile).not.toHaveBeenCalled();
        settle();
        await expect(refreshed).resolves.toBe(true);
        expect(deps.applyProfile).toHaveBeenCalledTimes(1);
    });

    it("leaves a host relay configuration alone and ignores a replaced session", async () => {
        expect(Object.keys(setup({ hostConfig: true }).targets)).not.toContain("relays");

        const { deps, targets } = setup({ current: false });
        for (const target of Object.values(targets)) await expect(target.refresh(event(target.kinds[0]!))).resolves.toBe(false);
        expect(deps.relayProfileService.fetchProfile).not.toHaveBeenCalled();
        expect(deps.followList.applyEvent).not.toHaveBeenCalled();
        expect(deps.customEmoji.markRemoteChanged).not.toHaveBeenCalled();
    });

    it("checks the write relays first, or the host read relays when the host owns them", () => {
        const rxNostr = { getDefaultRelays: () => ({
            "wss://read.example/": { url: "wss://read.example/", read: true, write: false },
            "wss://write.example/": { url: "wss://write.example/", read: false, write: true },
        }) } as unknown as RxNostr;

        expect(getOwnReplaceableCheckRelays(rxNostr)).toEqual(["wss://write.example/", "wss://read.example/"]);
        hostRelay.active = true;
        expect(getOwnReplaceableCheckRelays(rxNostr)).toEqual(["wss://host-read.example/"]);
        hostRelay.active = false;
    });
});
