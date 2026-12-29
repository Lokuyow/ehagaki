import { onDestroy } from "svelte";
import type { RxNostr } from "rx-nostr";
import type { PostHistoryProfileSyncCoordinator } from "../postHistoryProfileSync";
import {
    buildPostHistoryReactionReadModel,
    POST_HISTORY_REACTION_EAGER_PROFILE_LIMIT,
    type PostHistoryReactionReadModel,
} from "../postHistoryReactionReadModel";
import { postHistoryReactionRecordsAdapter } from "../postHistoryChildInteractionsAdapter";
import {
    postHistoryVisibleRangeChildInteractionRepairService,
    type PostHistoryRelatedReactionTarget,
} from "../postHistoryVisibleRangeChildInteractionRepairService";
import { triggerPostHistoryReactionLifecycle } from "../postHistoryReactionLifecycleTrigger";
import type { ProfileData, RelayConfig } from "../types";
import type { PostHistoryChildInteractionRecord } from "../storage/ehagakiDb";
import type { PostHistoryReactionLifecycleSource } from "../postHistoryReactionLifecycleTypes";

export interface PostHistoryRelatedReactionCardTarget extends PostHistoryRelatedReactionTarget {}

export function usePostHistoryRelatedReactions(params: {
    getShow: () => boolean;
    getSessionOpen?: () => boolean;
    getPubkeyHex: () => string | null | undefined;
    getRxNostr: () => RxNostr | undefined;
    getRelayConfig: () => RelayConfig | null | undefined;
    getTargets: () => PostHistoryRelatedReactionCardTarget[];
    profileSync: PostHistoryProfileSyncCoordinator;
    source?: PostHistoryReactionLifecycleSource;
    /** Count every reaction of a target whose relays cut their first answer short. */
    readOlderPages?: boolean;
}) {
    let recordsByEventId = $state.raw<
        Record<string, PostHistoryChildInteractionRecord[]>
    >({});
    let profilesByPubkey = $state.raw<Record<string, ProfileData | null>>({});
    let loadedEventIds = $state.raw<Record<string, true>>({});
    let retryRevision = $state(0);
    let generation = 0;
    const completedFetchKeys = new Set<string>();
    const completedOlderPageKeys = new Set<string>();
    const inFlightEventIds = new Set<string>();
    const latestAttemptKeys = new Map<string, string>();
    type RepairTask = ReturnType<
        typeof postHistoryVisibleRangeChildInteractionRepairService.repairRelatedCardReactions
    >;
    let repairTask: RepairTask | null = null;
    const lifecycleSource = params.source ?? "related-card-display";

    const unsubscribeProfiles = params.profileSync.subscribe((pubkey, profile) => {
        if (params.getShow()) profilesByPubkey = { ...profilesByPubkey, [pubkey]: profile };
    });
    const retryWhenOnline = () => {
        retryRevision += 1;
    };
    const retryWhenVisible = () => {
        if (document.visibilityState === "visible") retryRevision += 1;
    };
    $effect(() => {
        if (!params.getShow() || typeof window === "undefined") return;
        window.addEventListener("online", retryWhenOnline);
        document.addEventListener("visibilitychange", retryWhenVisible);
        return () => { window.removeEventListener("online", retryWhenOnline); document.removeEventListener("visibilitychange", retryWhenVisible); };
    });
    onDestroy(() => {
        generation += 1;
        repairTask?.cancel();
        if (typeof window !== "undefined") {
            window.removeEventListener("online", retryWhenOnline);
            document.removeEventListener("visibilitychange", retryWhenVisible);
        }
        unsubscribeProfiles();
    });

    function getReadModel(eventId: string): PostHistoryReactionReadModel | null {
        if (!loadedEventIds[eventId]) {
            return null;
        }

        return buildPostHistoryReactionReadModel(
            recordsByEventId[eventId] ?? [],
            profilesByPubkey,
        );
    }

    function lookUpProfiles(records: PostHistoryChildInteractionRecord[]): void {
        const countByEventId = new Map<string, number>();
        let updates: Record<string, ProfileData> | null = null;
        for (const record of records) {
            const count = countByEventId.get(record.parentEventId) ?? 0;
            if (count >= POST_HISTORY_REACTION_EAGER_PROFILE_LIMIT) continue;
            countByEventId.set(record.parentEventId, count + 1);
            const profile = params.profileSync.ensureProfile(record.authorPubkey, record.relayUrls);
            if (profile && profilesByPubkey[record.authorPubkey] !== profile) {
                updates ??= {};
                updates[record.authorPubkey] = profile;
            }
        }
        if (updates) profilesByPubkey = { ...profilesByPubkey, ...updates };
    }

    /** The result arrives through the profile subscription above. */
    function requestReactorProfile(pubkey: string): void {
        let relayUrls: string[] = [];
        for (const records of Object.values(recordsByEventId)) {
            const record = records.find((item) => item.authorPubkey === pubkey);
            if (record) { relayUrls = record.relayUrls; break; }
        }
        params.profileSync.ensureProfile(pubkey, relayUrls);
    }

    function isLoaded(eventId: string): boolean {
        return !!loadedEventIds[eventId];
    }

    $effect(() => {
        const show = params.getShow();
        const pubkey = params.getPubkeyHex() ?? "";
        const rxNostr = params.getRxNostr();
        const relayConfig = params.getRelayConfig();
        const targets = params.getTargets();
        const currentRetryRevision = retryRevision;
        if (!show) {
            generation += 1;
            repairTask?.cancel();
            repairTask = null;
            inFlightEventIds.clear();
            if (!(params.getSessionOpen ?? params.getShow)()) {
                completedFetchKeys.clear(); completedOlderPageKeys.clear(); latestAttemptKeys.clear(); recordsByEventId = {}; loadedEventIds = {};
            }
            return;
        }
        const currentGeneration = ++generation;
        let active = true;
        let localRepairTask: RepairTask | null = null;
        const isActive = () => active
            && currentGeneration === generation
            && params.getShow()
            && (params.getPubkeyHex() ?? "") === pubkey
            && params.getRxNostr() === rxNostr;
        const targetsByEventId = new Map<string, PostHistoryRelatedReactionCardTarget>();
        for (const target of targets) {
            if (!target.eventId) continue;
            const current = targetsByEventId.get(target.eventId);
            targetsByEventId.set(target.eventId, {
                eventId: target.eventId,
                targetAuthorPubkey: target.targetAuthorPubkey ?? current?.targetAuthorPubkey,
                targetKind: target.targetKind ?? current?.targetKind,
                relayHints: Array.from(new Set([
                    ...(current?.relayHints ?? []),
                    ...target.relayHints,
                ])).sort(),
                overflowRelayHints: target.overflowRelayHints ?? current?.overflowRelayHints,
            });
        }
        const uniqueTargets = Array.from(targetsByEventId.values());
        const eventIds = uniqueTargets.map((target) => target.eventId);
        const relayConfigKey = JSON.stringify(
            Object.entries(relayConfig ?? {}).sort(([left], [right]) => left.localeCompare(right)),
        );
        const completedFetchKeyFor = (target: PostHistoryRelatedReactionCardTarget) =>
            JSON.stringify([target.eventId, target.targetAuthorPubkey, target.targetKind, target.relayHints, relayConfigKey]);
        const attemptKeyFor = (target: PostHistoryRelatedReactionCardTarget) =>
            JSON.stringify([completedFetchKeyFor(target), currentRetryRevision]);
        const currentTargetIds = new Set(uniqueTargets.map((target) => target.eventId));
        for (const eventId of latestAttemptKeys.keys()) {
            if (!currentTargetIds.has(eventId)) latestAttemptKeys.delete(eventId);
        }
        uniqueTargets.forEach((target) =>
            latestAttemptKeys.set(target.eventId, attemptKeyFor(target)),
        );

        void (async () => {
            const cachedRecords = await postHistoryReactionRecordsAdapter
                .getReactionRecordsForParents?.(eventIds, uniqueTargets)
                ?? (await Promise.all(eventIds.map((eventId) =>
                    postHistoryReactionRecordsAdapter.getReactionRecords(eventId, targetsByEventId.get(eventId)),
                ))).flat();
            if (!isActive()) {
                return;
            }

            const nextRecords: typeof recordsByEventId = {};
            for (const eventId of eventIds) {
                nextRecords[eventId] = cachedRecords.filter(
                    (record) => record.parentEventId === eventId,
                );
            }
            recordsByEventId = { ...recordsByEventId, ...nextRecords };
            loadedEventIds = {
                ...loadedEventIds,
                ...Object.fromEntries(eventIds.map((eventId) => [eventId, true])),
            };
            lookUpProfiles(cachedRecords);
            if (!rxNostr || eventIds.length === 0) {
                return;
            }

            const lifecycleResult = await triggerPostHistoryReactionLifecycle({
                source: lifecycleSource,
                parentEventIds: eventIds,
                rxNostr,
                relayConfig,
                isActive,
            });
            if (!isActive()) {
                return;
            }
            if (lifecycleResult.deletedReactionEventIds.length > 0) {
                const postDeletionCache = await postHistoryReactionRecordsAdapter
                    .getReactionRecordsForParents?.(eventIds, uniqueTargets)
                    ?? (await Promise.all(eventIds.map((eventId) =>
                        postHistoryReactionRecordsAdapter.getReactionRecords(eventId, targetsByEventId.get(eventId)),
                    ))).flat();
                if (!isActive()) {
                    return;
                }
                const nextAfterDeletion: typeof recordsByEventId = {};
                for (const eventId of eventIds) {
                    nextAfterDeletion[eventId] = postDeletionCache.filter(
                        (record) => record.parentEventId === eventId,
                    );
                }
                recordsByEventId = { ...recordsByEventId, ...nextAfterDeletion };
            }
            const toFetch = uniqueTargets.filter((target) =>
                !completedFetchKeys.has(completedFetchKeyFor(target))
                && !inFlightEventIds.has(target.eventId),
            );
            if (!toFetch.length) {
                return;
            }
            toFetch.forEach((target) => inFlightEventIds.add(target.eventId));
            const attemptKeys = new Map(toFetch.map((target) => [
                target.eventId,
                attemptKeyFor(target),
            ]));
            // The count grows while older pages are read. Names wait for the final
            // read, because more relay hints would look the same ones up again.
            const showSavedReactions = async () => {
                const saved = await Promise.all(toFetch.map((target) =>
                    postHistoryReactionRecordsAdapter.getReactionRecords(target.eventId, target)));
                if (!isActive() || localRepairTask === null) return;
                recordsByEventId = {
                    ...recordsByEventId,
                    ...Object.fromEntries(toFetch.map((target, index) => [target.eventId, saved[index]])),
                };
            };
            localRepairTask = postHistoryVisibleRangeChildInteractionRepairService
                .repairRelatedCardReactions(rxNostr, {
                targets: toFetch,
                relayConfig,
                isActive,
                ...(params.readOlderPages ? {
                    olderPages: {
                        completedKeys: completedOlderPageKeys,
                        onSaved: () => void showSavedReactions().catch(() => undefined),
                    },
                } : {}),
            });
            repairTask = localRepairTask;
            const repairResult = await localRepairTask.promise.catch(() => ({
                status: "partial" as const,
                targetEventIds: toFetch.map((target) => target.eventId),
            }));
            if (repairTask === localRepairTask) {
                repairTask = null;
            }
            localRepairTask = null;
            toFetch.forEach((target) => inFlightEventIds.delete(target.eventId));
            const currentSession = params.getShow()
                && (params.getPubkeyHex() ?? "") === pubkey
                && params.getRxNostr() === rxNostr;
            const needsRestart = toFetch.some((target) => {
                const latestAttemptKey = latestAttemptKeys.get(target.eventId);
                return latestAttemptKey !== undefined
                    && (repairResult.status === "cancelled"
                        || latestAttemptKey !== attemptKeys.get(target.eventId));
            });
            if (currentSession && needsRestart) {
                retryRevision += 1;
            }
            if (!isActive() || repairResult.status === "cancelled") {
                return;
            }

            if (repairResult.status === "success") {
                const fetchedTargetIds = new Set(repairResult.targetEventIds);
                toFetch
                    .filter((target) => fetchedTargetIds.has(target.eventId))
                    .forEach((target) =>
                        completedFetchKeys.add(completedFetchKeyFor(target)),
                    );
            }
            const refreshed = await postHistoryReactionRecordsAdapter
                .getReactionRecordsForParents?.(eventIds, uniqueTargets)
                ?? (await Promise.all(eventIds.map((eventId) =>
                    postHistoryReactionRecordsAdapter.getReactionRecords(eventId, targetsByEventId.get(eventId)),
                ))).flat();
            if (!isActive()) {
                return;
            }
            for (const eventId of eventIds) {
                nextRecords[eventId] = refreshed.filter(
                    (record) => record.parentEventId === eventId,
                );
            }
            recordsByEventId = { ...recordsByEventId, ...nextRecords };
            lookUpProfiles(refreshed);
            const finalDeletionResult = await triggerPostHistoryReactionLifecycle({
                source: lifecycleSource,
                parentEventIds: eventIds,
                rxNostr,
                relayConfig,
                isActive,
            });
            if (!isActive()) {
                return;
            }
            if (finalDeletionResult.deletedReactionEventIds.length > 0) {
                const afterDeletion = await postHistoryReactionRecordsAdapter
                    .getReactionRecordsForParents?.(eventIds, uniqueTargets)
                    ?? (await Promise.all(eventIds.map((eventId) =>
                        postHistoryReactionRecordsAdapter.getReactionRecords(eventId, targetsByEventId.get(eventId)),
                    ))).flat();
                if (!isActive()) {
                    return;
                }
                for (const eventId of eventIds) {
                    nextRecords[eventId] = afterDeletion.filter(
                        (record) => record.parentEventId === eventId,
                    );
                }
                recordsByEventId = { ...recordsByEventId, ...nextRecords };
            }
        })().catch(() => undefined);
        return () => {
            active = false;
            localRepairTask?.cancel();
            if (repairTask === localRepairTask) {
                repairTask = null;
            }
        };
    });

    async function refreshCachedReactions(parentIds: string[]): Promise<void> {
        const current = generation;
        const owner = params.getPubkeyHex();
        const runtime = params.getRxNostr();
        const targets = params.getTargets().filter(target => parentIds.includes(target.eventId));
        const records = await Promise.all(targets.map(target => postHistoryReactionRecordsAdapter.getReactionRecords(target.eventId, target)));
        if (current !== generation || !params.getShow() || params.getPubkeyHex() !== owner || params.getRxNostr() !== runtime) return;
        targets.forEach((target, index) => {
            recordsByEventId = { ...recordsByEventId, [target.eventId]: records[index] };
            loadedEventIds = { ...loadedEventIds, [target.eventId]: true };
            lookUpProfiles(records[index]);
        });
    }
    function suspend() { generation++; repairTask?.cancel(); repairTask = null; inFlightEventIds.clear(); }
    return { getReadModel, isLoaded, requestReactorProfile, refreshCachedReactions, suspend };
}
