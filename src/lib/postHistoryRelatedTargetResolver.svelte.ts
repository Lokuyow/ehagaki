import { SvelteMap } from "svelte/reactivity";
import type { RxNostr } from "rx-nostr";
import { postHistoryLocalRelayService } from "./postHistoryLocalRelayService";
import { ehagakiDb } from "./storage/ehagakiDb";
import { getPostHistoryLocalRevision } from "./storage/postHistoryLocalWriteScope";
import { isRepostTargetKind, verifyRepostTarget } from "./postRepostUtils";
import { createPlainNostrEventSnapshot, isSameSignedNostrEvent } from "./postHistoryEventUtils";
import { matchesRelatedEventHints, verifyRelatedEvent } from "./relatedEventVerification";
import { EventRepository } from './storage/eventRepository';
import { getPostHistoryAuthoredRelayScopeKey } from './postHistoryRelayResolver';
import {
    postHistoryContextFetchService,
    type PostHistoryContextFetchService,
    type PostHistoryContextFetchTask,
} from "./postHistoryContextFetchService";
import {
    postHistoryDeletionFetchService,
    type PostHistoryDeletionFetchService,
    type PostHistoryDeletionFetchTask,
} from "./postHistoryDeletionFetchService";
import { RelayConfigUtils } from "./relayConfigUtils";
import {
    postHistoryDeletionRequestsRepository,
    type PostHistoryDeletionRequestsRepository,
} from "./storage/postHistoryDeletionRequestsRepository";
import {
    postHistoryRepository,
    type PostHistoryRepository,
} from "./storage/postHistoryRepository";
import { toEventFromPostHistoryRecord } from "./postHistoryThreadGraphUtils";
import type { NostrEvent, ProfileData, RelayConfig } from "./types";
import {
    createPostHistoryProfileSyncCoordinator,
    type PostHistoryProfileSyncCoordinator,
} from "./postHistoryProfileSync";
import { areStringArraysEqual } from "./utils/arrayEqualityUtils";
import { createNotificationTargetWorkQueue } from "./notificationTargetQueue";
import { isZapReceiptKind, parseZapReceipt, resolveEventDisplayAuthorPubkey } from "./zap/zapReceipt";

const POST_HISTORY_RELATED_TARGET_RELAY_LIMIT = 8;

export type PostHistoryRelatedTargetStatus =
    | "loading"
    | "resolved"
    | "not-found"
    | "deleted"
    | "error";

export type PostHistoryRelatedTargetErrorCode =
    | "fetch_failed"
    | "nostr_not_ready"
    | "invalid_event"
    | null;

export interface RelatedTargetDescriptor {
    targetEventId: string;
    relationKind: string;
    scopeKey: string;
    sourceEventId?: string;
    relayHints?: string[];
    authorHint?: string | null;
    authorHints?: string[];
    targetKindHint?: number | null;
    excludedKinds?: number[];
}

type RelatedTargetConstraints = Pick<RelatedTargetDescriptor, 'authorHint' | 'authorHints' | 'targetKindHint' | 'excludedKinds'>;

export interface PostHistoryRelatedTargetSnapshot {
    targetEventId: string;
    status: PostHistoryRelatedTargetStatus;
    event: NostrEvent | null;
    profile: ProfileData | null;
    authorPubkey: string | null;
    relayHints: string[];
    errorCode: PostHistoryRelatedTargetErrorCode;
    updatedAt: number | null;
}

interface CreatePostHistoryRelatedTargetResolverParams {
    getOwner?: () => string | null | undefined;
    eventRepositoryImpl?: Pick<EventRepository, 'get' | 'save' | 'link'> & Partial<Pick<EventRepository, 'getMany'>>;
    requireFullVerification?: boolean;
    notificationPreviews?: boolean;
    loadRepostTarget?: (descriptor: RelatedTargetDescriptor) => Promise<{ event: NostrEvent; relayHints: string[] } | null>;
    getShow: () => boolean;
    getRxNostr: () => RxNostr | undefined;
    getRelayConfig: () => RelayConfig | null | undefined;
    postHistoryRepositoryImpl?: Pick<PostHistoryRepository, "getByEventId">;
    contextFetchService?: Pick<PostHistoryContextFetchService, "fetchEventById">;
    deletionRequestsRepositoryImpl?: Pick<
        PostHistoryDeletionRequestsRepository,
        "getDeletedTargets" | "upsertValidDeletionRequests"
    >;
    deletionFetchService?: Pick<PostHistoryDeletionFetchService, "fetchDeletionRequests">;
    profileSyncCoordinator?: PostHistoryProfileSyncCoordinator;
}

interface EnsureRelatedTargetOptions {
    requireRelayHint?: boolean;
    force?: boolean;
    background?: boolean;
}

interface RelatedTargetSnapshotUpdate {
    status?: PostHistoryRelatedTargetStatus;
    event?: NostrEvent | null;
    profile?: ProfileData | null;
    authorPubkey?: string | null;
    relayHints?: string[];
    errorCode?: PostHistoryRelatedTargetErrorCode;
    updatedAt?: number | null;
}

function sanitizeRelayHints(relayHints: string[]): string[] {
    return RelayConfigUtils.sanitizeExternalRelayUrls(relayHints, {
        limit: POST_HISTORY_RELATED_TARGET_RELAY_LIMIT,
    });
}

function createSyntheticTargetEvent(
    targetEventId: string,
    pubkey: string,
): NostrEvent {
    return {
        id: targetEventId,
        pubkey,
        kind: 1,
        content: "",
        tags: [],
        created_at: 0,
        sig: "",
    };
}

function createInitialSnapshot(
    descriptor: RelatedTargetDescriptor,
): PostHistoryRelatedTargetSnapshot {
    return {
        targetEventId: descriptor.targetEventId,
        status: "loading",
        event: null,
        profile: null,
        authorPubkey: descriptor.authorHint ?? null,
        relayHints: sanitizeRelayHints(descriptor.relayHints ?? []),
        errorCode: null,
        updatedAt: null,
    };
}

export function createPostHistoryRelatedTargetResolver({
    getShow,
    getRxNostr,
    getRelayConfig,
    postHistoryRepositoryImpl = postHistoryRepository,
    contextFetchService = postHistoryContextFetchService,
    deletionRequestsRepositoryImpl = postHistoryDeletionRequestsRepository,
    deletionFetchService = postHistoryDeletionFetchService,
    profileSyncCoordinator = undefined,
    loadRepostTarget = undefined,
    requireFullVerification: verifyFully = false,
    notificationPreviews = false,
    getOwner = () => undefined,
    eventRepositoryImpl = postHistoryRepositoryImpl === postHistoryRepository ? new EventRepository(ehagakiDb) : undefined,
}: CreatePostHistoryRelatedTargetResolverParams) {
    const requireFullVerification = verifyFully || notificationPreviews;
    const profileSync = profileSyncCoordinator
        ?? createPostHistoryProfileSyncCoordinator({ getShow, getRxNostr });
    const ownsProfileSync = !profileSyncCoordinator;
    const snapshotsByTargetId = new SvelteMap<string, PostHistoryRelatedTargetSnapshot>();
    const scopeRevisionByKey = new SvelteMap<string, number>();
    const scopeGenerationByKey = new Map<string, number>();

    const targetIdsByScopeKey = new Map<string, Set<string>>();
    const scopeKeysByTargetId = new Map<string, Set<string>>();
    const targetIdsByAuthorPubkey = new Map<string, Set<string>>();
    const pendingLoadsByTargetId = new Map<string, Promise<PostHistoryRelatedTargetSnapshot | null>>();
    const loadTasksByTargetId = new Map<string, PostHistoryContextFetchTask>();
    const pendingDeletionChecksByTarget = new Map<string, Promise<boolean>>();
    const deletionTasksByTarget = new Map<string, PostHistoryDeletionFetchTask>();
    const loadRequestIdsByTargetId = new Map<string, number>();
    const preparedTargetEvents = new WeakSet<NostrEvent>();
    /**
     * Verified signature proofs, kept per event object handed out in snapshots.
     * The baseline is a private copy taken at verification time, so comparing
     * the live event with it field by field detects in-place mutation without
     * cloning and hashing the event on every read.
     */
    const verifiedEventBaselineByEvent = new WeakMap<NostrEvent, NostrEvent>();
    /** One stable rejected projection per snapshot, so repeated reads keep the same reference. */
    const rejectedProjectionBySnapshot = new WeakMap<PostHistoryRelatedTargetSnapshot, PostHistoryRelatedTargetSnapshot>();
    const notificationWork = notificationPreviews ? {
        local: createNotificationTargetWorkQueue(),
        fetch: createNotificationTargetWorkQueue(),
        deletion: createNotificationTargetWorkQueue(),
    } : null;
    const previewDeletionChecks = new Map<string, { completed: boolean }>();
    let nextLoadRequestId = 0;

    function bumpScopeRevision(scopeKey: string): void {
        scopeRevisionByKey.set(scopeKey, (scopeRevisionByKey.get(scopeKey) ?? 0) + 1);
    }

    function bumpTargetScopeRevisions(targetEventId: string): void {
        const scopeKeys = scopeKeysByTargetId.get(targetEventId);
        if (!scopeKeys) {
            return;
        }

        for (const scopeKey of scopeKeys) {
            bumpScopeRevision(scopeKey);
        }
    }

    /** Keeps `targetIdsByAuthorPubkey` in step with each snapshot's display author. */
    function resolveSnapshotProfilePubkey(
        event: NostrEvent | null,
        fallbackAuthorPubkey: string | null,
    ): string | null {
        return event ? resolveEventDisplayAuthorPubkey(event) : fallbackAuthorPubkey;
    }

    function reindexTargetAuthor(targetEventId: string, previous: string | null, next: string | null): void {
        if (previous === next) return;
        const previousTargets = previous ? targetIdsByAuthorPubkey.get(previous) : undefined;
        previousTargets?.delete(targetEventId);
        if (previous && previousTargets?.size === 0) targetIdsByAuthorPubkey.delete(previous);
        if (!next) return;
        const nextTargets = targetIdsByAuthorPubkey.get(next);
        if (nextTargets) nextTargets.add(targetEventId);
        else targetIdsByAuthorPubkey.set(next, new Set([targetEventId]));
    }

    function updateSnapshot(
        targetEventId: string,
        updater: (
            current: PostHistoryRelatedTargetSnapshot | undefined,
        ) => PostHistoryRelatedTargetSnapshot,
    ): PostHistoryRelatedTargetSnapshot {
        const current = snapshotsByTargetId.get(targetEventId);
        const next = updater(current);
        if (
            current
            && current.status === next.status
            && current.event === next.event
            && current.profile === next.profile
            && current.authorPubkey === next.authorPubkey
            && current.errorCode === next.errorCode
            && current.updatedAt === next.updatedAt
            && areStringArraysEqual(current.relayHints, next.relayHints)
        ) {
            return current;
        }

        reindexTargetAuthor(
            targetEventId,
            current ? resolveSnapshotProfilePubkey(current.event, current.authorPubkey) : null,
            resolveSnapshotProfilePubkey(next.event, next.authorPubkey),
        );
        snapshotsByTargetId.set(targetEventId, next);
        bumpTargetScopeRevisions(targetEventId);
        return next;
    }

    function applySnapshotUpdate(
        targetEventId: string,
        update: RelatedTargetSnapshotUpdate,
    ): PostHistoryRelatedTargetSnapshot {
        return updateSnapshot(targetEventId, (current) => {
            const base = current ?? createInitialSnapshot({
                targetEventId,
                relationKind: "related-target",
                scopeKey: "",
            });

            const authorPubkey = update.authorPubkey !== undefined
                ? update.authorPubkey
                : base.authorPubkey;
            const nextEvent = update.event !== undefined
                ? update.event
                : base.event;
            const previousProfilePubkey = resolveSnapshotProfilePubkey(
                base.event,
                base.authorPubkey,
            );
            const nextProfilePubkey = resolveSnapshotProfilePubkey(
                nextEvent,
                authorPubkey,
            );
            // A profile belongs to its display author: one merged for an unverified
            // author hint or LNURL signer must not stay on a target resolved to another author.
            const baseProfile = nextProfilePubkey !== null && nextProfilePubkey === previousProfilePubkey
                ? base.profile
                : null;

            return {
                targetEventId,
                status: update.status ?? base.status,
                event: nextEvent,
                profile: update.profile !== undefined ? update.profile : baseProfile,
                authorPubkey,
                relayHints: update.relayHints
                    ? sanitizeRelayHints(update.relayHints)
                    : base.relayHints,
                errorCode: update.errorCode !== undefined ? update.errorCode : base.errorCode,
                updatedAt: update.updatedAt !== undefined ? update.updatedAt : base.updatedAt,
            };
        });
    }

    function mergeDescriptorContext(descriptor: RelatedTargetDescriptor): boolean {
        const current = snapshotsByTargetId.get(descriptor.targetEventId);
        const nextRelayHints = sanitizeRelayHints([
            ...(current?.relayHints ?? []),
            ...(descriptor.relayHints ?? []),
        ]);
        const nextAuthorPubkey = current?.authorPubkey ?? descriptor.authorHint ?? null;
        const changed = !current
            || current.authorPubkey !== nextAuthorPubkey
            || !areStringArraysEqual(current.relayHints, nextRelayHints);

        applySnapshotUpdate(descriptor.targetEventId, {
            authorPubkey: nextAuthorPubkey,
            relayHints: nextRelayHints,
        });
        return changed;
    }

    function registerDescriptor(descriptor: RelatedTargetDescriptor): void {
        const scopeTargetIds = targetIdsByScopeKey.get(descriptor.scopeKey) ?? new Set<string>();
        scopeTargetIds.add(descriptor.targetEventId);
        targetIdsByScopeKey.set(descriptor.scopeKey, scopeTargetIds);

        const targetScopeKeys = scopeKeysByTargetId.get(descriptor.targetEventId) ?? new Set<string>();
        targetScopeKeys.add(descriptor.scopeKey);
        scopeKeysByTargetId.set(descriptor.targetEventId, targetScopeKeys);

        if (!scopeGenerationByKey.has(descriptor.scopeKey)) {
            scopeGenerationByKey.set(descriptor.scopeKey, 0);
        }
        if (!scopeRevisionByKey.has(descriptor.scopeKey)) {
            scopeRevisionByKey.set(descriptor.scopeKey, 0);
        }
    }

    async function isDeletedTarget(
        authorPubkey: string,
        targetEventId: string,
    ): Promise<boolean> {
        const deletedTargets = await deletionRequestsRepositoryImpl.getDeletedTargets([
            {
                targetAuthorPubkey: authorPubkey,
                targetEventId,
            },
        ]);

        return deletedTargets.get(authorPubkey)?.has(targetEventId) ?? false;
    }

    function matchesStoredTarget(event: NostrEvent, descriptor: RelatedTargetDescriptor): boolean {
        const verified = verifyRelatedEvent(event, {
            eventId: descriptor.targetEventId,
            authorHint: requireFullVerification ? null : descriptor.authorHint ?? null,
            authorHints: requireFullVerification ? undefined : descriptor.authorHints,
            targetKindHint: requireFullVerification ? undefined : descriptor.targetKindHint,
            relayHints: [],
        });
        if (!verified) {
            return false;
        }
        if (!requireFullVerification && descriptor.excludedKinds?.includes(event.kind)) {
            return false;
        }
        rememberVerifiedEvent(event, verified.event);
        return true;
    }

    /** Stage verified local targets for the same synchronous commit as the next list window. */
    async function prepareLocalTargets(descriptors: RelatedTargetDescriptor[], isCurrent: () => boolean) {
        if (!eventRepositoryImpl?.getMany || !descriptors.length || !isCurrent()) return;
        const candidates = new Map<string, RelatedTargetDescriptor[]>();
        for (const descriptor of descriptors) {
            const id = descriptor.targetEventId;
            const snapshot = snapshotsByTargetId.get(id);
            if (snapshot?.status === "deleted") continue;
            const group = candidates.get(id);
            if (group) group.push(descriptor);
            else candidates.set(id, [descriptor]);
        }
        if (!candidates.size) return;
        const previous = new Map([...candidates.keys()].map(id => [id, snapshotsByTargetId.get(id)]));
        const records = (await eventRepositoryImpl.getMany([...candidates.keys()]))
            .filter(record => candidates.get(record.id)?.some(descriptor => matchesStoredTarget(record.rawEvent, descriptor)));
        if (!records.length || !isCurrent()) return;
        const deletions = await deletionRequestsRepositoryImpl.getDeletedTargets(records.map(record => ({
            targetAuthorPubkey: record.rawEvent.pubkey,
            targetEventId: record.id,
        })));
        if (!isCurrent()) return;

        return () => {
            if (!isCurrent()) return;
            for (const record of records) {
                if (snapshotsByTargetId.get(record.id) !== previous.get(record.id)) continue;
                const event = record.rawEvent;
                const deleted = record.deletedAt !== undefined || deletions.get(event.pubkey)?.has(record.id);
                if (!deleted && previous.get(record.id)?.status === "resolved") continue;
                if (!deleted) preparedTargetEvents.add(event);
                applySnapshotUpdate(record.id, {
                    status: deleted ? "deleted" : "resolved",
                    event: deleted ? null : event,
                    authorPubkey: event.pubkey,
                    relayHints: sanitizeRelayHints([...record.relayUrls, ...(previous.get(record.id)?.relayHints ?? [])]),
                    errorCode: null,
                    updatedAt: Date.now(),
                });
            }
        };
    }

    /** Show already verified local targets at once. `ensureTarget` still checks each for deletion. */
    function seedVerifiedTargets(targets: Iterable<{ event: NostrEvent; relayUrls: string[] }>): void {
        for (const { event, relayUrls } of targets) {
            if (snapshotsByTargetId.has(event.id) || !getVerifiedEventBaseline(event, event.id)) continue;
            preparedTargetEvents.add(event);
            applySnapshotUpdate(event.id, { status: "resolved", event, authorPubkey: event.pubkey,
                relayHints: relayUrls, errorCode: null, updatedAt: Date.now() });
            ensureProfileForEvent(event, relayUrls);
        }
    }

    function mergeProfileForPubkey(pubkey: string, profile: ProfileData | null): void {
        if (!pubkey || !profile) {
            return;
        }

        // A profile-only update keeps each target's author, so the index set is
        // not changed while it is iterated.
        for (const targetEventId of targetIdsByAuthorPubkey.get(pubkey) ?? []) {
            applySnapshotUpdate(targetEventId, { profile });
        }
    }

    function ensureProfileForTarget(
        pubkey: string,
        relayHints: string[],
    ): void {
        const knownProfile = profileSync.ensureProfile(pubkey, relayHints);
        mergeProfileForPubkey(pubkey, knownProfile);
    }

    function ensureProfileForEvent(
        event: NostrEvent,
        relayHints: string[],
    ): void {
        if (isZapReceiptKind(event.kind)) {
            const parsed = parseZapReceipt(event);
            if (!parsed) return;
            const combinedHints = sanitizeRelayHints([...relayHints, ...parsed.relayHints]);
            ensureProfileForTarget(parsed.senderPubkey, combinedHints);
            profileSync.ensureProfile(parsed.recipientPubkey, combinedHints);
            return;
        }
        ensureProfileForTarget(event.pubkey, relayHints);
    }

    profileSync.subscribe((pubkey, profile) => {
        if (getShow()) {
            mergeProfileForPubkey(pubkey, profile);
        }
    });

    async function runDeletionCheck(
        targetEvent: NostrEvent,
        relayHints: string[],
        options: { background?: boolean } = {},
    ): Promise<boolean> {
        if (!targetEvent.pubkey || !targetEvent.id) {
            return false;
        }

        const scopes = scopeKeysByTargetId.get(targetEvent.id);
        const runtime = getRxNostr();
        const owner = getOwner();
        const relayScope = getPostHistoryAuthoredRelayScopeKey(getRelayConfig());
        const isActive = () => getShow() && getRxNostr() === runtime && getOwner() === owner
            && getPostHistoryAuthoredRelayScopeKey(getRelayConfig()) === relayScope
            && scopes === scopeKeysByTargetId.get(targetEvent.id) && !!scopes?.size;
        const locallyDeleted = await isDeletedTarget(targetEvent.pubkey, targetEvent.id);
        if (!isActive()) return false;
        if (locallyDeleted) {
            applySnapshotUpdate(targetEvent.id, {
                status: "deleted",
                event: null,
                authorPubkey: targetEvent.pubkey,
                relayHints,
                errorCode: null,
                updatedAt: Date.now(),
            });
            return true;
        }

        const rxNostr = getRxNostr();
        if (!rxNostr) {
            return false;
        }

        // An unverified author hint for the same ID must not satisfy a verified author's check.
        const deletionKey = `${targetEvent.pubkey}:${targetEvent.id}`;
        const taskPromise: Promise<boolean> = pendingDeletionChecksByTarget.get(deletionKey) ?? Promise.resolve().then(async () => {
            try {
                if (!isActive()) return false;
                const revisionReady = getPostHistoryLocalRevision(ehagakiDb, targetEvent.pubkey);
                const task = deletionFetchService.fetchDeletionRequests(rxNostr, {
                    targets: [{ event: targetEvent, relayUrls: relayHints }],
                    relayHints,
                    relayConfig: getRelayConfig(),
                });
                deletionTasksByTarget.set(deletionKey, task);

                const result = await task.promise;
                if (!isActive()) return false;
                if (result.events.length > 0) {
                    await deletionRequestsRepositoryImpl.upsertValidDeletionRequests({
                        targetEvents: [targetEvent],
                        deletionEvents: result.events,
                        fetchedAt: result.fetchedAt,
                    });
                    if (!isActive()) return false;
                    void postHistoryLocalRelayService.archiveAdoptedAuthored([{ event: targetEvent }], {
                        ownerPubkeyHex: targetEvent.pubkey,
                        expectedRevision: await revisionReady,
                        isActive,
                    });
                }

                const deleted = await isDeletedTarget(targetEvent.pubkey, targetEvent.id);
                if (!isActive()) return false;
                if (deleted) {
                    applySnapshotUpdate(targetEvent.id, {
                        status: "deleted",
                        event: null,
                        authorPubkey: targetEvent.pubkey,
                        relayHints,
                        errorCode: null,
                        updatedAt: Date.now(),
                    });
                }

                return deleted;
            } catch {
                return false;
            } finally {
                if (pendingDeletionChecksByTarget.get(deletionKey) === taskPromise) {
                    deletionTasksByTarget.delete(deletionKey);
                    pendingDeletionChecksByTarget.delete(deletionKey);
                }
            }
        });
        pendingDeletionChecksByTarget.set(deletionKey, taskPromise);
        if (options.background) {
            void taskPromise;
            return false;
        }

        return await taskPromise;
    }

    function schedulePreviewDeletionCheck(event: NostrEvent, relayHints: string[]) {
        const scopes = scopeKeysByTargetId.get(event.id);
        if (!notificationWork || !scopes?.size || !getRxNostr() || previewDeletionChecks.has(event.id)) return;
        const check = { completed: false };
        previewDeletionChecks.set(event.id, check);
        void notificationWork.deletion.run(event.id, () => runDeletionCheck(event, relayHints)).then(
            () => { check.completed = true; },
            () => { if (previewDeletionChecks.get(event.id) === check) previewDeletionChecks.delete(event.id); },
        );
    }

    async function publishNotificationPreview(
        event: NostrEvent,
        relayHints: string[],
        isCurrent: () => boolean,
        save?: () => Promise<void>,
    ) {
        if (!isCurrent()) return null;
        let deleted = await isDeletedTarget(event.pubkey, event.id);
        if (!isCurrent()) return null;
        if (!deleted && save) {
            await save();
            if (!isCurrent()) return null;
            deleted = await isDeletedTarget(event.pubkey, event.id);
            if (!isCurrent()) return null;
        }
        const snapshot = applySnapshotUpdate(event.id, {
            status: deleted ? "deleted" : "resolved",
            event: deleted ? null : event,
            authorPubkey: event.pubkey,
            relayHints,
            errorCode: null,
            updatedAt: Date.now(),
        });
        if (!deleted) {
            ensureProfileForEvent(event, relayHints);
            schedulePreviewDeletionCheck(event, relayHints);
        }
        return snapshot;
    }

    function isCurrentLoadRequest(targetEventId: string, requestId: number): boolean {
        return loadRequestIdsByTargetId.get(targetEventId) === requestId;
    }

    async function resolveTarget(
        descriptor: RelatedTargetDescriptor,
        options: EnsureRelatedTargetOptions = {},
        repostPreparation?: { target: NostrEvent },
    ): Promise<PostHistoryRelatedTargetSnapshot | null> {
        registerDescriptor(descriptor);
        const existingBeforeMerge = snapshotsByTargetId.get(descriptor.targetEventId);
        const contextChanged = mergeDescriptorContext(descriptor);
        const mergedSnapshot = snapshotsByTargetId.get(descriptor.targetEventId)
            ?? createInitialSnapshot(descriptor);
        const previewWork = repostPreparation ? null : notificationWork;
        const preserveResolvedState = !!options.background && existingBeforeMerge?.status === "resolved";
        if (requireFullVerification && existingBeforeMerge?.status === "resolved") {
            if (!existingBeforeMerge.event || !getVerifiedEventBaseline(existingBeforeMerge.event, descriptor.targetEventId)) {
                options = { ...options, force: true };
            } else if (projectSnapshot(existingBeforeMerge, descriptor)?.status === 'error') {
                // A conflicting reference cannot invalidate an independently verified ID.
                return existingBeforeMerge;
            }
        }
        // A signed event of another kind can still be valid for a quote/thread.
        // Let the Repost projection reject it without poisoning the shared ID cache.
        if ((descriptor.relationKind === "repost" || requireFullVerification) && existingBeforeMerge?.status === "resolved") {
            const cached = existingBeforeMerge.event
                ? getVerifiedEventBaseline(existingBeforeMerge.event, descriptor.targetEventId)
                : null;
            if (cached?.id === descriptor.targetEventId
                && (requireFullVerification || !descriptor.excludedKinds?.includes(cached.kind))) {
                const generation = scopeGenerationByKey.get(descriptor.scopeKey);
                const scopes = scopeKeysByTargetId.get(cached.id);
                const isCurrent = () => getShow() && generation === scopeGenerationByKey.get(descriptor.scopeKey)
                    && scopes === scopeKeysByTargetId.get(cached.id) && scopes?.has(descriptor.scopeKey);
                const check = () => isCurrent() ? isDeletedTarget(cached.pubkey, cached.id) : Promise.resolve(false);
                const deleted = await (previewWork ? previewWork.local.run(cached.id, check) : check());
                if (!isCurrent()) return null;
                if (deleted) return applySnapshotUpdate(cached.id, { status: "deleted", event: null,
                    authorPubkey: cached.pubkey, errorCode: null, updatedAt: Date.now() });
            }
        }

        if (!options.force && existingBeforeMerge && (!options.requireRelayHint || existingBeforeMerge.relayHints.length > 0)) {
            if (
                existingBeforeMerge.status === "resolved"
                || existingBeforeMerge.status === "deleted"
            ) {
                if (descriptor.relationKind === "repost" && existingBeforeMerge.status === "resolved"
                    && !verifyRepostTarget(existingBeforeMerge.event, { eventId: descriptor.targetEventId, authorHint: null, relayHints: [] })) {
                    return await resolveTarget(descriptor, { ...options, force: true }, repostPreparation);
                }
                if (existingBeforeMerge.status === "resolved") {
                    const hints = snapshotsByTargetId.get(descriptor.targetEventId)?.relayHints
                        ?? existingBeforeMerge.relayHints;
                    if (existingBeforeMerge.event) {
                        ensureProfileForEvent(existingBeforeMerge.event, hints);
                    } else if (existingBeforeMerge.authorPubkey) {
                        ensureProfileForTarget(existingBeforeMerge.authorPubkey, hints);
                    }
                    // A listing refresh can replace the watching scope and cancel
                    // its background check while retaining the resolved snapshot.
                    const event = existingBeforeMerge.event;
                    const prepared = !!event && preparedTargetEvents.has(event);
                    if (event && !repostPreparation) {
                        const hints = snapshotsByTargetId.get(descriptor.targetEventId)?.relayHints ?? existingBeforeMerge.relayHints;
                        if (previewWork) schedulePreviewDeletionCheck(event, hints);
                        else if (descriptor.relationKind === "repost" || prepared) void runDeletionCheck(event, hints, { background: true });
                    }
                    if (prepared && descriptor.sourceEventId && eventRepositoryImpl) {
                        const generation = scopeGenerationByKey.get(descriptor.scopeKey);
                        const owner = getOwner(), runtime = getRxNostr();
                        void eventRepositoryImpl.link(descriptor.sourceEventId, event.id, () =>
                            getShow() && owner === getOwner() && runtime === getRxNostr()
                            && generation === scopeGenerationByKey.get(descriptor.scopeKey),
                        ).catch(() => undefined);
                    }
                }
                return snapshotsByTargetId.get(descriptor.targetEventId) ?? existingBeforeMerge;
            }

            if (
                existingBeforeMerge.status === "loading"
                && !repostPreparation
                && pendingLoadsByTargetId.has(descriptor.targetEventId)
            ) {
                return await pendingLoadsByTargetId.get(descriptor.targetEventId)
                    ?? snapshotsByTargetId.get(descriptor.targetEventId)
                    ?? existingBeforeMerge;
            }

            if (!contextChanged && !repostPreparation) {
                if (existingBeforeMerge.status === "not-found" || existingBeforeMerge.status === "error") {
                    return snapshotsByTargetId.get(descriptor.targetEventId) ?? existingBeforeMerge;
                }
            }
        }

        if (!options.force && !repostPreparation && pendingLoadsByTargetId.has(descriptor.targetEventId)) {
            return await pendingLoadsByTargetId.get(descriptor.targetEventId)
                ?? snapshotsByTargetId.get(descriptor.targetEventId)
                ?? mergedSnapshot;
        }

        if (options.force) {
            if (previewWork && previewDeletionChecks.get(descriptor.targetEventId)?.completed) {
                previewDeletionChecks.delete(descriptor.targetEventId);
            }
            loadTasksByTargetId.get(descriptor.targetEventId)?.cancel();
            loadTasksByTargetId.delete(descriptor.targetEventId);
            pendingLoadsByTargetId.delete(descriptor.targetEventId);
        }

        const requestId = ++nextLoadRequestId;
        loadRequestIdsByTargetId.set(descriptor.targetEventId, requestId);
        const requestedOwner = getOwner(), requestedRuntime = getRxNostr();
        const requestedRelayScope = getPostHistoryAuthoredRelayScopeKey(getRelayConfig());
        const canPersist = () => getShow() && isCurrentLoadRequest(descriptor.targetEventId, requestId)
            && getOwner() === requestedOwner && getRxNostr() === requestedRuntime
            && getPostHistoryAuthoredRelayScopeKey(getRelayConfig()) === requestedRelayScope;

        async function loadLocalTarget() {
            if (!canPersist()) return null;
            const cached = await eventRepositoryImpl?.get(descriptor.targetEventId);
            if (!canPersist()) return null;
            if (cached && (!options.requireRelayHint || cached.relayUrls.length)
                && matchesStoredTarget(cached.rawEvent, descriptor)) {
                const hints = sanitizeRelayHints([...cached.relayUrls, ...mergedSnapshot.relayHints]);
                if (cached.deletedAt !== undefined) return applySnapshotUpdate(descriptor.targetEventId,
                    { status: 'deleted', event: null, relayHints: hints, updatedAt: Date.now() });
                if (descriptor.sourceEventId) await eventRepositoryImpl!.link(descriptor.sourceEventId, cached.id, canPersist);
                if (!canPersist()) return null;
                if (previewWork) return publishNotificationPreview(cached.rawEvent, hints, canPersist);
                const snapshot = applySnapshotUpdate(descriptor.targetEventId, { status: 'resolved',
                    event: cached.rawEvent, authorPubkey: cached.rawEvent.pubkey, relayHints: hints,
                    errorCode: null, updatedAt: Date.now() });
                ensureProfileForEvent(cached.rawEvent, hints);
                if (!repostPreparation) void runDeletionCheck(cached.rawEvent, hints, { background: true });
                return snapshot;
            }
            const repostLocal = repostPreparation
                ? { event: repostPreparation.target, relayHints: mergedSnapshot.relayHints }
                : descriptor.relationKind === "repost" ? await loadRepostTarget?.(descriptor) : null;
            if (!canPersist()) return null;
            const localVerified = repostLocal && verifyRepostTarget(repostLocal.event, {
                eventId: descriptor.targetEventId, authorHint: null, relayHints: descriptor.relayHints ?? [],
            });
            if (localVerified && (!options.requireRelayHint || repostLocal!.relayHints.length > 0)) {
                const hints = sanitizeRelayHints([...repostLocal!.relayHints, ...mergedSnapshot.relayHints]);
                if (previewWork) return publishNotificationPreview(localVerified.event, hints, canPersist);
                const snapshot = applySnapshotUpdate(descriptor.targetEventId, { status: "resolved",
                    event: localVerified.event, authorPubkey: localVerified.event.pubkey, relayHints: hints,
                    errorCode: null, updatedAt: Date.now() });
                ensureProfileForEvent(localVerified.event, hints);
                if (!repostPreparation) void runDeletionCheck(localVerified.event, hints, { background: true });
                return snapshot;
            }
            const existingRecord = await postHistoryRepositoryImpl.getByEventId(
                descriptor.targetEventId,
            );
            if (!canPersist()) {
                return snapshotsByTargetId.get(descriptor.targetEventId) ?? null;
            }

            const verifiedRecord = requireFullVerification && existingRecord
                ? verifyRelatedEvent(existingRecord.rawEvent, { eventId: descriptor.targetEventId,
                    authorHint: null, relayHints: [] }) : null;
            if (existingRecord && (!requireFullVerification || verifiedRecord)
                && (!options.requireRelayHint || [...existingRecord.relayHints, ...existingRecord.acceptedRelays, ...(existingRecord.fetchedRelays ?? [])].length > 0)
                && (descriptor.relationKind !== "repost" || verifyRepostTarget(existingRecord.rawEvent, {
                eventId: descriptor.targetEventId, authorHint: null, relayHints: [],
            }))) {
                const recordRelayHints = sanitizeRelayHints([
                    ...mergedSnapshot.relayHints,
                    ...existingRecord.relayHints,
                    ...existingRecord.acceptedRelays,
                    ...(existingRecord.fetchedRelays ?? []),
                ]);
                if (typeof existingRecord.deletedAt === "number") {
                    return applySnapshotUpdate(descriptor.targetEventId, {
                        status: "deleted",
                        event: null,
                        authorPubkey: verifiedRecord?.event.pubkey ?? existingRecord.pubkeyHex,
                        relayHints: recordRelayHints,
                        errorCode: null,
                        updatedAt: Date.now(),
                    });
                }

                const storedEvent = verifiedRecord?.event ?? (descriptor.relationKind === "repost"
                    ? verifyRepostTarget(existingRecord.rawEvent)!.event
                    : toEventFromPostHistoryRecord(existingRecord));
                if (verifiedRecord) {
                    rememberVerifiedEvent(storedEvent, verifiedRecord.event);
                }
                const event = storedEvent;
                const targetRelayHints = recordRelayHints;
                if (previewWork) return publishNotificationPreview(event, targetRelayHints, canPersist);
                const snapshot = applySnapshotUpdate(descriptor.targetEventId, {
                    status: "resolved",
                    event,
                    authorPubkey: event.pubkey,
                    relayHints: targetRelayHints,
                    errorCode: null,
                    updatedAt: Date.now(),
                });
                ensureProfileForEvent(event, targetRelayHints);
                if (!repostPreparation) void runDeletionCheck(event, targetRelayHints, { background: true });
                return snapshotsByTargetId.get(descriptor.targetEventId) ?? snapshot;
            }
            return null;
        }

        const taskPromise = (async (): Promise<PostHistoryRelatedTargetSnapshot | null> => {
            try {
                if (!preserveResolvedState) {
                    applySnapshotUpdate(descriptor.targetEventId, {
                        status: "loading",
                        errorCode: null,
                    });
                }

                const local = await (previewWork ? previewWork.local.run(descriptor.targetEventId, loadLocalTarget) : loadLocalTarget());
                if (local || !canPersist()) return local;

                if (!requireFullVerification && descriptor.authorHint && descriptor.relationKind !== "repost") {
                    const deletedByAuthorHint = await runDeletionCheck(
                        createSyntheticTargetEvent(
                            descriptor.targetEventId,
                            descriptor.authorHint,
                        ),
                        mergedSnapshot.relayHints,
                    );
                    if (!canPersist()) {
                        return snapshotsByTargetId.get(descriptor.targetEventId) ?? null;
                    }

                    if (deletedByAuthorHint) {
                        return snapshotsByTargetId.get(descriptor.targetEventId) ?? null;
                    }
                }

                const rxNostr = getRxNostr();
                if (!rxNostr || !getShow()) {
                    if (!preserveResolvedState) {
                        return applySnapshotUpdate(descriptor.targetEventId, {
                            status: "error",
                            event: null,
                            authorPubkey: mergedSnapshot.authorPubkey,
                            relayHints: mergedSnapshot.relayHints,
                            errorCode: "nostr_not_ready",
                            updatedAt: Date.now(),
                        });
                    }

                    return snapshotsByTargetId.get(descriptor.targetEventId) ?? mergedSnapshot;
                }

                // A preview load may be waiting on deletion discovery. Repost
                // needs only its target fetch/provenance, never that whole load.
                const fetchTarget = async () => {
                    if (!canPersist()) return null;
                    const fetchTask = (repostPreparation ? loadTasksByTargetId.get(descriptor.targetEventId) : undefined)
                        ?? contextFetchService.fetchEventById(rxNostr, {
                            eventId: descriptor.targetEventId,
                            authorHint: descriptor.authorHint,
                            relayHints: mergedSnapshot.relayHints,
                            relayConfig: getRelayConfig(),
                        });
                    loadTasksByTargetId.set(descriptor.targetEventId, fetchTask);
                    return fetchTask.promise;
                };
                const result = await (previewWork ? previewWork.fetch.run(descriptor.targetEventId, fetchTarget) : fetchTarget());

                if (!canPersist() || !result) {
                    return snapshotsByTargetId.get(descriptor.targetEventId) ?? null;
                }
                loadTasksByTargetId.delete(descriptor.targetEventId);

                if (!result.event) {
                    if (!requireFullVerification && descriptor.authorHint && descriptor.relationKind !== "repost") {
                        const deletedAfterFetch = await runDeletionCheck(
                            createSyntheticTargetEvent(
                                descriptor.targetEventId,
                                descriptor.authorHint,
                            ),
                            mergedSnapshot.relayHints,
                        );
                        if (!canPersist()) {
                            return snapshotsByTargetId.get(descriptor.targetEventId) ?? null;
                        }

                        if (deletedAfterFetch) {
                            return snapshotsByTargetId.get(descriptor.targetEventId) ?? null;
                        }
                    }

                    if (preserveResolvedState) {
                        return snapshotsByTargetId.get(descriptor.targetEventId) ?? mergedSnapshot;
                    }

                    return applySnapshotUpdate(descriptor.targetEventId, {
                        status: "not-found",
                        event: null,
                        authorPubkey: mergedSnapshot.authorPubkey,
                        relayHints: mergedSnapshot.relayHints,
                        errorCode: null,
                        updatedAt: Date.now(),
                    });
                }

                const pointerRelayHints = sanitizeRelayHints([
                    ...(result.relayUrl ? [result.relayUrl] : []),
                    ...mergedSnapshot.relayHints,
                ]);
                const verifiedResult = requireFullVerification ? verifyRelatedEvent(result.event, {
                    eventId: descriptor.targetEventId, authorHint: null, relayHints: [],
                }) : null;
                if (requireFullVerification && !verifiedResult) {
                    return applySnapshotUpdate(descriptor.targetEventId, { status: "error", event: null,
                        errorCode: "invalid_event", updatedAt: Date.now() });
                }
                const resolvedEvent = verifiedResult?.event ?? result.event;
                if (verifiedResult) {
                    rememberVerifiedEvent(resolvedEvent, verifiedResult.event);
                }
                if (!requireFullVerification && descriptor.excludedKinds?.includes(resolvedEvent.kind)) {
                    return applySnapshotUpdate(descriptor.targetEventId, { status: "error", event: null,
                        errorCode: "invalid_event", updatedAt: Date.now() });
                }
                if (descriptor.relationKind === "repost" && !verifyRepostTarget(resolvedEvent, {
                    eventId: descriptor.targetEventId, authorHint: null, relayHints: [],
                })) throw new Error("invalid_repost_target");
                const resolvedRelayHints = pointerRelayHints;
                if (previewWork) {
                    const save = eventRepositoryImpl
                        ? () => eventRepositoryImpl.save(resolvedEvent, resolvedRelayHints, canPersist, descriptor.sourceEventId)
                        : undefined;
                    return await previewWork.local.run(descriptor.targetEventId, () =>
                        publishNotificationPreview(resolvedEvent, resolvedRelayHints, canPersist, save));
                }
                const deletedAfterResolve = !repostPreparation && await runDeletionCheck(
                    resolvedEvent,
                    resolvedRelayHints,
                    // Reposts wait only for known local deletions before showing
                    // the verified target; relay discovery can update it later.
                    { background: descriptor.relationKind === "repost" },
                );
                if (!canPersist()) {
                    return snapshotsByTargetId.get(descriptor.targetEventId) ?? null;
                }

                if (deletedAfterResolve) {
                    if (resolvedEvent.id !== descriptor.targetEventId) {
                        applySnapshotUpdate(descriptor.targetEventId, {
                            status: "deleted",
                            event: null,
                            authorPubkey: resolvedEvent.pubkey,
                            relayHints: resolvedRelayHints,
                            errorCode: null,
                            updatedAt: Date.now(),
                        });
                    }
                    return snapshotsByTargetId.get(descriptor.targetEventId) ?? null;
                }

                if (eventRepositoryImpl) {
                    const verified = verifiedResult ?? verifyRelatedEvent(resolvedEvent, { eventId: descriptor.targetEventId,
                        authorHint: requireFullVerification ? null : descriptor.authorHint ?? null,
                        authorHints: requireFullVerification ? undefined : descriptor.authorHints,
                        targetKindHint: requireFullVerification ? undefined : descriptor.targetKindHint, relayHints: [] });
                    if (!verified && requireFullVerification) throw new Error('invalid_related_event');
                    if (verified) await eventRepositoryImpl.save(verified.event, resolvedRelayHints,
                        canPersist, descriptor.sourceEventId);
                    if (!canPersist()) return null;
                }
                const snapshot = applySnapshotUpdate(descriptor.targetEventId, {
                    status: "resolved",
                    event: resolvedEvent,
                    authorPubkey: resolvedEvent.pubkey,
                    relayHints: resolvedRelayHints,
                    errorCode: null,
                    updatedAt: Date.now(),
                });
                ensureProfileForEvent(
                    resolvedEvent,
                    resolvedRelayHints,
                );
                return snapshotsByTargetId.get(descriptor.targetEventId) ?? snapshot;
            } catch {
                if (!canPersist()) {
                    return snapshotsByTargetId.get(descriptor.targetEventId) ?? null;
                }

                if (preserveResolvedState) {
                    return snapshotsByTargetId.get(descriptor.targetEventId) ?? mergedSnapshot;
                }

                return applySnapshotUpdate(descriptor.targetEventId, {
                    status: "error",
                    event: null,
                    authorPubkey: mergedSnapshot.authorPubkey,
                    relayHints: mergedSnapshot.relayHints,
                    errorCode: "fetch_failed",
                    updatedAt: Date.now(),
                });
            } finally {
                if (isCurrentLoadRequest(descriptor.targetEventId, requestId)) {
                    loadTasksByTargetId.delete(descriptor.targetEventId);
                    pendingLoadsByTargetId.delete(descriptor.targetEventId);
                }
            }
        })();

        pendingLoadsByTargetId.set(descriptor.targetEventId, taskPromise);
        return await taskPromise;
    }

    async function ensureTarget(descriptor: RelatedTargetDescriptor, options: EnsureRelatedTargetOptions = {}) {
        return projectSnapshot(await resolveTarget(descriptor, options), descriptor);
    }

    /** Validate provenance and known local deletions without waiting for network deletion checks. */
    async function prepareRepostTarget(descriptor: RelatedTargetDescriptor, target: NostrEvent) {
        const verified = verifyRepostTarget(target, { eventId: descriptor.targetEventId,
            authorHint: descriptor.authorHint ?? null, relayHints: descriptor.relayHints ?? [] });
        if (descriptor.relationKind !== "repost" || !verified || !isRepostTargetKind(verified.event.kind) || !getShow() || !getRxNostr()) return null;
        registerDescriptor(descriptor);
        const scopes = scopeKeysByTargetId.get(descriptor.targetEventId);
        const generation = scopeGenerationByKey.get(descriptor.scopeKey);
        const runtime = getRxNostr();
        const isCurrent = () => getShow() && getRxNostr() === runtime
            && scopes === scopeKeysByTargetId.get(descriptor.targetEventId)
            && scopes?.has(descriptor.scopeKey) && generation === scopeGenerationByKey.get(descriptor.scopeKey);
        const snapshot = await resolveTarget(descriptor, { requireRelayHint: true }, { target: verified.event });
        if (!isCurrent() || snapshot?.status !== "resolved" || !verifyRepostTarget(snapshot.event, {
            eventId: verified.event.id, authorHint: verified.event.pubkey, relayHints: [],
        })) return null;
        const deleted = await isDeletedTarget(verified.event.pubkey, verified.event.id);
        if (!isCurrent()) return null;
        return deleted ? applySnapshotUpdate(verified.event.id, { status: "deleted", event: null,
            authorPubkey: verified.event.pubkey, errorCode: null, updatedAt: Date.now() }) : snapshot;
    }

    async function ensureTargets(
        descriptors: RelatedTargetDescriptor[],
        options: EnsureRelatedTargetOptions = {},
    ): Promise<Array<PostHistoryRelatedTargetSnapshot | null>> {
        return await Promise.all(
            descriptors.map((descriptor) => ensureTarget(descriptor, options)),
        );
    }

    async function retryTarget(
        descriptor: RelatedTargetDescriptor,
        options: Omit<EnsureRelatedTargetOptions, "force"> = {},
    ): Promise<PostHistoryRelatedTargetSnapshot | null> {
        return await ensureTarget(descriptor, {
            ...options,
            force: true,
        });
    }

    function rememberVerifiedEvent(event: NostrEvent, verifiedEvent: NostrEvent): void {
        // A baseline that is the shared object itself would follow its mutations.
        verifiedEventBaselineByEvent.set(event, verifiedEvent === event
            ? createPlainNostrEventSnapshot(verifiedEvent)
            : verifiedEvent);
    }

    /** The verified copy of `event`, re-verifying it unless it is unchanged since its last proof. */
    function getVerifiedEventBaseline(
        event: NostrEvent,
        targetEventId: string,
    ): NostrEvent | null {
        const baseline = verifiedEventBaselineByEvent.get(event);
        if (baseline?.id === targetEventId && isSameSignedNostrEvent(event, baseline)) {
            return baseline;
        }
        verifiedEventBaselineByEvent.delete(event);

        const verified = verifyRelatedEvent(event, {
            eventId: targetEventId,
            authorHint: null,
            relayHints: [],
        });
        if (!verified) {
            return null;
        }

        rememberVerifiedEvent(event, verified.event);
        return verified.event;
    }

    function matchesRelatedTargetConstraints(
        event: NostrEvent,
        constraints: RelatedTargetConstraints,
    ): boolean {
        return matchesRelatedEventHints(event, constraints)
            && !constraints.excludedKinds?.includes(event.kind);
    }

    function getRejectedProjection(
        snapshot: PostHistoryRelatedTargetSnapshot,
    ): PostHistoryRelatedTargetSnapshot {
        let rejected = rejectedProjectionBySnapshot.get(snapshot);
        if (!rejected) {
            rejected = {
                ...snapshot,
                status: "error",
                event: null,
                errorCode: "invalid_event",
            };
            rejectedProjectionBySnapshot.set(snapshot, rejected);
        }
        return rejected;
    }

    function projectSnapshot(snapshot: PostHistoryRelatedTargetSnapshot | null, constraints?: RelatedTargetConstraints): PostHistoryRelatedTargetSnapshot | null {
        if (!constraints || !snapshot?.event
            || (!requireFullVerification && !preparedTargetEvents.has(snapshot.event))) return snapshot;
        const verifiedEvent = getVerifiedEventBaseline(snapshot.event, snapshot.targetEventId);
        if (!verifiedEvent || !matchesRelatedTargetConstraints(verifiedEvent, constraints)) {
            return getRejectedProjection(snapshot);
        }
        return snapshot;
    }

    function getTargetSnapshot(targetEventId: string, constraints?: RelatedTargetConstraints): PostHistoryRelatedTargetSnapshot | null {
        return projectSnapshot(snapshotsByTargetId.get(targetEventId) ?? null, constraints);
    }

    function getScopeRevision(scopeKey: string): number {
        return scopeRevisionByKey.get(scopeKey) ?? 0;
    }

    function invalidateScope(scopeKey: string): void {
        const targetIds = targetIdsByScopeKey.get(scopeKey);
        if (targetIds) {
            for (const targetEventId of targetIds) {
                const scopeKeys = scopeKeysByTargetId.get(targetEventId);
                if (!scopeKeys) {
                    continue;
                }

                scopeKeys.delete(scopeKey);
                if (scopeKeys.size > 0) {
                    continue;
                }

                scopeKeysByTargetId.delete(targetEventId);
                previewDeletionChecks.delete(targetEventId);
                notificationWork?.local.cancel(targetEventId);
                notificationWork?.fetch.cancel(targetEventId);
                notificationWork?.deletion.cancel(targetEventId);
                loadRequestIdsByTargetId.delete(targetEventId);
                loadTasksByTargetId.get(targetEventId)?.cancel();
                loadTasksByTargetId.delete(targetEventId);
                for (const key of pendingDeletionChecksByTarget.keys()) {
                    if (!key.endsWith(`:${targetEventId}`)) continue;
                    deletionTasksByTarget.get(key)?.cancel();
                    deletionTasksByTarget.delete(key);
                    pendingDeletionChecksByTarget.delete(key);
                }
                pendingLoadsByTargetId.delete(targetEventId);
            }
        }

        targetIdsByScopeKey.delete(scopeKey);
        scopeGenerationByKey.set(scopeKey, (scopeGenerationByKey.get(scopeKey) ?? 0) + 1);
        bumpScopeRevision(scopeKey);
    }

    function reset(): void {
        notificationWork?.local.reset();
        notificationWork?.fetch.reset();
        notificationWork?.deletion.reset();
        previewDeletionChecks.clear();
        loadTasksByTargetId.forEach((task) => task.cancel());
        deletionTasksByTarget.forEach((task) => task.cancel());
        loadTasksByTargetId.clear();
        deletionTasksByTarget.clear();
        pendingLoadsByTargetId.clear();
        pendingDeletionChecksByTarget.clear();
        targetIdsByScopeKey.clear();
        scopeKeysByTargetId.clear();
        targetIdsByAuthorPubkey.clear();
        if (ownsProfileSync) {
            profileSync.reset();
        }
        loadRequestIdsByTargetId.clear();
        snapshotsByTargetId.clear();
        scopeRevisionByKey.clear();
        scopeGenerationByKey.clear();
    }

    return {
        ensureTarget,
        prepareLocalTargets,
        seedVerifiedTargets,
        prepareRepostTarget,
        ensureTargets,
        retryTarget,
        getTargetSnapshot,
        getScopeRevision,
        invalidateScope,
        reset,
    };
}

export type PostHistoryRelatedTargetResolver = ReturnType<
    typeof createPostHistoryRelatedTargetResolver
>;
