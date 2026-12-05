import type { RxNostr } from "rx-nostr";
import { getHostReadRelayDefaults, isHostRelayConfigActive } from "../hostRelayRuntime";
import {
    createOwnReplaceableEventsWatcher,
    type OwnReplaceableTarget,
} from "../ownReplaceableEventsWatcher";
import { profileMetadataCache } from "../profileMetadataCache.svelte";
import type { RelayManager } from "../relayManager";
import { RelayConfigUtils } from "../relayConfigUtils";
import type { RelayProfileService } from "../relayProfileService";
import type { NostrEvent, ProfileData } from "../types";

export interface StartOwnReplaceableSyncParams {
    pubkeyHex: string;
    rxNostr: RxNostr;
    relayProfileService: Pick<RelayProfileService, "fetchProfile" | "getRelayManager">;
    followList: {
        applyEvent(event: NostrEvent): Promise<boolean>;
        getStoredCreatedAt(): Promise<number | undefined>;
    };
    customEmoji: { markRemoteChanged(pubkeyHex: string): void };
    applyProfile: (profile: ProfileData) => void;
    /** False while switching the default relays would disturb a running publish. */
    canApplyRelays?: () => boolean;
    /**
     * Settles when the login's own profile load finished, so that its result
     * cannot replace a newer profile applied here.
     */
    profileReady?: Promise<void>;
    signal: AbortSignal;
    isCurrent: () => boolean;
}

/** The account's own lists live on its write relays (NIP-65 outbox); read relays cover older setups. */
export function getOwnReplaceableCheckRelays(rxNostr: Pick<RxNostr, "getDefaultRelays">): string[] {
    if (isHostRelayConfigActive()) return getHostReadRelayDefaults();
    const defaults = Object.values(rxNostr.getDefaultRelays());
    return RelayConfigUtils.sanitizeExternalRelayUrls([
        ...defaults.filter(relay => relay.write).map(relay => relay.url),
        ...defaults.filter(relay => relay.read).map(relay => relay.url),
    ]);
}

export function createOwnReplaceableTargets({
    pubkeyHex,
    relayProfileService,
    followList,
    customEmoji,
    applyProfile,
    canApplyRelays = () => true,
    profileReady,
    isCurrent,
}: Omit<StartOwnReplaceableSyncParams, "rxNostr" | "signal">): OwnReplaceableTarget[] {
    const relayManager: RelayManager = relayProfileService.getRelayManager();
    const targets: OwnReplaceableTarget[] = [];

    // A host-provided relay configuration owns the relays; the account's list is not applied.
    if (!relayManager.hasHostRelayConfig()) {
        targets.push({
            id: "relays",
            kinds: [10002],
            fetchWithoutBaseline: true,
            getKnownCreatedAt: () => relayManager.getStoredKind10002CreatedAt(pubkeyHex),
            // A deferred list is retried by a later check.
            refresh: async event => isCurrent() && canApplyRelays()
                && relayManager.applyKind10002Event(pubkeyHex, event),
        });
    }

    targets.push(
        {
            id: "profile",
            kinds: [0],
            fetchWithoutBaseline: true,
            getKnownCreatedAt: async () =>
                (await profileMetadataCache.getCachedProfile(pubkeyHex))?.updatedAtFromEvent,
            // The shared profile cache owns kind 0 parsing, relay selection and persistence.
            refresh: async event => {
                await profileReady;
                if (!isCurrent()) return false;
                const profile = await relayProfileService.fetchProfile(pubkeyHex, true);
                if (!profile || !isCurrent()) return false;
                // A fetch that could not reach the newer event returns the stored profile.
                if ((profile.updatedAtFromEvent ?? -1) < event.created_at) return false;
                applyProfile(profile);
                return true;
            },
        },
        {
            id: "followList",
            kinds: [3],
            getKnownCreatedAt: () => followList.getStoredCreatedAt(),
            refresh: event => isCurrent() ? followList.applyEvent(event) : Promise.resolve(false),
        },
        {
            id: "customEmoji",
            // Sets authored by others are not watched; the picker refetches them on its next load.
            kinds: [10030, 30030],
            refresh: async () => {
                if (!isCurrent()) return false;
                customEmoji.markRemoteChanged(pubkeyHex);
                return true;
            },
        },
    );
    return targets;
}

/**
 * Keeps the account's own relay list, profile, follow list and emoji list in
 * step with changes made by other clients, at most once per check interval.
 */
export function startOwnReplaceableSync(params: StartOwnReplaceableSyncParams) {
    const watcher = createOwnReplaceableEventsWatcher({
        rxNostr: params.rxNostr,
        pubkeyHex: params.pubkeyHex,
        signal: params.signal,
        targets: createOwnReplaceableTargets(params),
        getRelays: () => getOwnReplaceableCheckRelays(params.rxNostr),
        isActive: params.isCurrent,
    });
    watcher.start();
    return watcher;
}
