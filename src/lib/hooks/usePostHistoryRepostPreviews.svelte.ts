import { onDestroy, untrack } from "svelte";
import type { PostHistoryRelatedTargetResolver, RelatedTargetDescriptor } from "../postHistoryRelatedTargetResolver.svelte";
import { getRepostReference, isRepostOuterKind, resolveRepostPreview, verifyRepostTarget, verifySupportedRepostTarget } from "../postRepostUtils";
import { postHistoryRepository } from "../storage/postHistoryRepository";
import { ehagakiDb, type PostHistoryRecord } from "../storage/ehagakiDb";
import { getPostHistoryLocalRevision } from "../storage/postHistoryLocalWriteScope";

let nextScope = 0;
export async function loadStoredRepostTarget(descriptor: RelatedTargetDescriptor) {
    if (!descriptor.sourceEventId) return null;
    const outer = await postHistoryRepository.getByEventId(descriptor.sourceEventId);
    const reference = outer && getRepostReference(outer);
    const target = outer?.repostTarget ?? (outer && reference
        ? await postHistoryRepository.findRepostTargetSnapshot(outer.pubkeyHex, reference.eventId)
        : undefined);
    const verified = reference && reference.eventId === descriptor.targetEventId && target
        // The resolver shares raw events by ID. Each outer's constraints and
        // supported kind are checked by getPreview() and snapshot persistence.
        ? verifyRepostTarget(target.rawEvent, { eventId: descriptor.targetEventId, authorHint: null, relayHints: [] }) : null;
    return verified ? { event: verified.event, relayHints: target!.relayHints } : null;
}

export function usePostHistoryRepostPreviews(params: { getShow: () => boolean;
    getPubkey: () => string | null | undefined; getPosts: () => PostHistoryRecord[];
    resolver: PostHistoryRelatedTargetResolver }) {
    const scopeKey = `post-history-repost:${++nextScope}`;
    let generation = 0;
    let saveErrors = $state<Record<string, boolean>>({});
    function descriptor(post: PostHistoryRecord): RelatedTargetDescriptor | null {
        const reference = post.deletedAt === undefined ? getRepostReference(post) : null;
        return reference ? { targetEventId: reference.eventId, authorHint: reference.authorHint,
            relayHints: reference.relayHints, relationKind: "repost", sourceEventId: post.eventId, scopeKey } : null;
    }
    function getPreview(post: PostHistoryRecord) {
        params.resolver.getScopeRevision(scopeKey);
        const ref = getRepostReference(post);
        return { ...resolveRepostPreview(post, ref ? params.resolver.getTargetSnapshot(ref.eventId) : null),
            saveFailed: saveErrors[post.eventId] ?? false };
    }
    async function ensure(post: PostHistoryRecord, force = false) {
        const desc = descriptor(post);
        const owner = params.getPubkey();
        const current = generation;
        if (!params.getShow() || !desc || !owner) return;
        const expectedRevision = await getPostHistoryLocalRevision(ehagakiDb, owner);
        const isActive = () => generation === current && params.getShow() && params.getPubkey() === owner
            && params.getPosts().some((item) => item.eventId === post.eventId && item.deletedAt === undefined);
        if (!isActive()) return;
        const cached = params.resolver.getTargetSnapshot(desc.targetEventId);
        const snapshot = force
            ? await params.resolver.retryTarget(desc)
            : await params.resolver.ensureTarget(desc, { force: !!post.repostTarget && cached?.status !== "resolved" });
        if (!isActive() || !snapshot?.event) return;
        const reference = getRepostReference(post);
        const verified = reference && verifySupportedRepostTarget(snapshot.event, reference);
        if (!verified) return;
        try {
            await postHistoryRepository.attachRepostTarget({ outerEventId: post.eventId, target: verified.event,
                relayHints: snapshot.relayHints, localWriteScope: { ownerPubkeyHex: owner, expectedRevision, isActive } });
            if (isActive() && saveErrors[post.eventId]) saveErrors = { ...saveErrors, [post.eventId]: false };
        } catch {
            if (isActive()) saveErrors = { ...saveErrors, [post.eventId]: true };
        }
    }
    $effect(() => {
        const show = params.getShow();
        const owner = params.getPubkey();
        if (!show || !owner) return;
        return () => { generation++; params.resolver.invalidateScope(scopeKey); };
    });
    const activeRepostOuterKey = $derived(
        params.getPosts()
            .filter((post) => isRepostOuterKind(post.kind) && post.deletedAt === undefined)
            .map((post) => `${post.eventId}:${post.repostTarget ? 1 : 0}`)
            .join("\n"),
    );
    $effect(() => {
        const show = params.getShow();
        const owner = params.getPubkey();
        activeRepostOuterKey;
        if (!show || !owner) return;
        const posts = untrack(() => params.getPosts());
        for (const post of posts) if (isRepostOuterKind(post.kind) && post.deletedAt === undefined) void ensure(post).catch(() => undefined);
    });
    onDestroy(() => { generation++; params.resolver.invalidateScope(scopeKey); });
    return {
        suspend: () => { generation++; params.resolver.invalidateScope(scopeKey); },
        getPreview,
        collectLocalDescriptors: (posts: PostHistoryRecord[]) => posts.flatMap(post => {
            const target = descriptor(post);
            return target ? [target] : [];
        }),
        retry: (post: PostHistoryRecord) => { void ensure(post, !saveErrors[post.eventId]).catch(() => undefined); },
    };
}
export type RepostPreviewState = ReturnType<ReturnType<typeof usePostHistoryRepostPreviews>["getPreview"]>;
