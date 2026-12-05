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

function setup({ hostConfig = false, current = true } = {}) {
    const relayManager = {
        hasHostRelayConfig: () => hostConfig,
        getStoredKind10002CreatedAt: vi.fn().mockResolvedValue(5),
        applyKind10002Event: vi.fn().mockResolvedValue(true),
    };
    const profile = { name: "alice" } as ProfileData;
    const deps = {
        pubkeyHex,
        relayProfileService: {
            getRelayManager: () => relayManager as never,
            fetchProfile: vi.fn().mockResolvedValue(profile),
        },
        followList: { applyEvent: vi.fn().mockResolvedValue(true), getStoredCreatedAt: vi.fn().mockResolvedValue(7) },
        customEmoji: { markRemoteChanged: vi.fn() },
        applyProfile: vi.fn(),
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
