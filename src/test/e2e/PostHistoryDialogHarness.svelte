<script lang="ts">
    import { onMount } from "svelte";
    import { EMPTY } from "rxjs";
    import { finalizeEvent, generateSecretKey, getPublicKey, nip19 } from "nostr-tools";
    import type { RxNostr } from "rx-nostr";
    import { setPublicKeyAuth } from "../../stores/authStore.svelte";
    import PostHistoryDialog from "../../components/PostHistoryDialog.svelte";
    import type { NostrEvent } from "../../lib/types";
    import { clearPersistedPostHistoryListingSnapshots } from "../../lib/hooks/usePostHistoryListing.svelte";
    import { clearPersistedPostHistoryViewStateForPubkey } from "../../lib/postHistoryDialogViewState";
    import { POST_HISTORY_FETCH_KINDS } from "../../lib/postHistoryRelayFetchService";
    import {
        ehagakiDb,
        type PostHistoryRecord,
        type PostHistoryChildInteractionRecord,
    } from "../../lib/storage/ehagakiDb";
    import {
        buildPostHistoryVisibleKindsKey,
        postHistoryVisibleRangeRepository,
    } from "../../lib/storage/postHistoryVisibleRangeRepository";
    import { postHistoryChildInteractionsRepository } from "../../lib/storage/postHistoryChildInteractionsRepository";
    import { postHistoryRepository } from "../../lib/storage/postHistoryRepository";
    import { sensitivePayloadRepository } from "../../lib/storage/sensitivePayloadRepository";
    import { formatPostHistoryMonthLabel } from "../../lib/postHistoryDialogUtils";
    import { toPostHistoryDeletionRequestReferenceRecord } from "../../lib/postHistoryDeletionUtils";

    import { postHistoryRelayCoverageRepository } from "../../lib/storage/postHistoryRelayCoverageRepository";
    import { resolvePostHistoryAuthoredRelayUrls } from "../../lib/postHistoryRelayResolver";
    import { createPostHistoryCoverageHarness } from "./postHistoryCoverageHarness";
    import { createPostHistoryFullScanHarness } from "./postHistoryFullScanHarness";

    const isHistoryTabsScenario = new URLSearchParams(location.search).has("history-tabs");
    let historyTrigger: HTMLButtonElement | null = $state(null);
    let historyRef = $state<{ requestClose(restoreFocus?: boolean): boolean } | null>(null);
    // The app footer history button toggles the panel; the harness footer does the same.
    function toggleHistory() {
        if (showDialog) historyRef?.requestClose();
        else showDialog = true;
    }
    const tabCounters = { localReads: 0, relayRequests: 0 };
    const tabRuntime = { use: () => { tabCounters.relayRequests++; return EMPTY; } } as unknown as RxNostr;
    const relatedEventsToastRuntime = new URLSearchParams(location.search).has("related-events-toast")
        ? { use: () => EMPTY, createAllMessageObservable: () => EMPTY } as unknown as RxNostr
        : null;
    const defaultRuntime = relatedEventsToastRuntime ?? { use: () => EMPTY } as unknown as RxNostr;
    if (isHistoryTabsScenario) Reflect.set(window, "__HISTORY_TAB_COUNTERS__", tabCounters);
    const isRelayCoverageScenario = new URLSearchParams(window.location.search).has("relay-coverage");
    const HARNESS_SECRET_KEY = generateSecretKey();
    const fullScanScenario = new URLSearchParams(window.location.search).get("full-scan");
    const fullScanHarness = fullScanScenario ? createPostHistoryFullScanHarness(HARNESS_SECRET_KEY, fullScanScenario) : null;
    if (fullScanHarness) Object.assign(window, { __POST_HISTORY_FULL_SCAN__: fullScanHarness.control });
    const coverageScenario = new URLSearchParams(window.location.search).get("relay-coverage");
    const coverageHarness = isRelayCoverageScenario ? createPostHistoryCoverageHarness(HARNESS_SECRET_KEY,
        coverageScenario === "empty-gap" || coverageScenario === "new-head" || coverageScenario === "sync-footer" || coverageScenario === "bounded-gap"
            || coverageScenario === "citrine" || coverageScenario === "citrine-gap" || coverageScenario === "citrine-head"
            ? coverageScenario : "gap") : null;
    const HARNESS_PUBKEY = coverageHarness?.control.owner ?? getPublicKey(HARNESS_SECRET_KEY);
    const isInfiniteScrollScenario = new URLSearchParams(window.location.search).has("infinite-scroll");
    const isSearchProgressScenario = new URLSearchParams(window.location.search).has("search-progress");
    const isLongPreviewScenario = new URLSearchParams(window.location.search).has("long-preview");
    const isLayoutStabilityScenario = new URLSearchParams(window.location.search).has("layout-stability");
    const isKind42QuoteScenario = new URLSearchParams(window.location.search).has("kind42-quote");
    const isSensitivePreviewScenario = new URLSearchParams(window.location.search).has("sensitive-preview");
    const isSensitiveQuoteScenario = new URLSearchParams(window.location.search).has("sensitive-quote");
    const isCwParentQuoteScenario = new URLSearchParams(window.location.search).has("cw-parent-quote");
    const isInlineQuoteUriScenario = new URLSearchParams(window.location.search).has("inline-quote-uri");
    const isLongRawJsonScenario = new URLSearchParams(window.location.search).has("long-raw-json");
    const isCwLayoutScenario = new URLSearchParams(window.location.search).has("cw-layout");
    const isSelfQuoteTransitionScenario = new URLSearchParams(window.location.search).has("self-quote-transition");
    const isPublicKeyScenario = new URLSearchParams(location.search).has("public-key");
    const isNoActionsScenario = isPublicKeyScenario || new URLSearchParams(location.search).has("no-actions");
    const isLongQuoteScenario = new URLSearchParams(window.location.search).has("long-quote");
    const isLongPostScenario = new URLSearchParams(window.location.search).has("long-post");
    if (isPublicKeyScenario) {
        setPublicKeyAuth(HARNESS_PUBKEY, nip19.npubEncode(HARNESS_PUBKEY), nip19.nprofileEncode({ pubkey: HARNESS_PUBKEY }));
    }
    const isSparseOldestScenario =new URLSearchParams(window.location.search).has("sparse-oldest");
    const TOTAL_POSTS = isInfiniteScrollScenario
        ? 251
        : isSparseOldestScenario
          ? 120
          : 70;
    const SEARCH_MATCHING_POSTS = 55;
    const isSparseScenario = new URLSearchParams(window.location.search).has("sparse")
        || isSparseOldestScenario;
    const isExportScenario = new URLSearchParams(window.location.search).has("export");
    const HARNESS_YEAR = new Date().getFullYear();
    const STARTED_AT_MS = Date.UTC(HARNESS_YEAR, 0, 20, 12, 0, 0);
    const quoteEventId = new URLSearchParams(window.location.search).has("self-quote-transition")
        ? undefined
        : "9".repeat(64);
    const SENSITIVE_MATCHING_QUOTE_URI = `nostr:${nip19.neventEncode({ id: quoteEventId ?? "9".repeat(64) })}`;
    const SENSITIVE_UNMATCHED_QUOTE_URI = `nostr:${nip19.noteEncode("f".repeat(64))}`;
    const SENSITIVE_PREVIEW_BODY = `playwright sensitive preview body :party: https://example.com/post-history-0.jpg${isSensitiveQuoteScenario ? ` ${SENSITIVE_MATCHING_QUOTE_URI} ${SENSITIVE_UNMATCHED_QUOTE_URI}` : ""}${isLongRawJsonScenario ? ` ${"x".repeat(12000)}` : ""}`;
    const SENSITIVE_PREVIEW_CREATED_AT = Math.floor(STARTED_AT_MS / 1000);
    const CW_LAYOUT_REASON = `sensitive nested warning reason ${"long-reason-segment-".repeat(8)}`;
    const LONG_RAW_JSON_EVENT = isLongRawJsonScenario && !isSensitivePreviewScenario
        ? finalizeEvent({
              kind: 1,
              content: `ordinary long content ${"x".repeat(12000)}`,
              created_at: Math.floor(STARTED_AT_MS / 1000),
              tags: [],
          }, HARNESS_SECRET_KEY)
        : null;
    const SENSITIVE_PREVIEW_PAYLOAD = isSensitivePreviewScenario
        ? finalizeEvent({
              kind: 36,
              content: SENSITIVE_PREVIEW_BODY,
              tags: [["k", "1"]],
              created_at: SENSITIVE_PREVIEW_CREATED_AT,
          }, HARNESS_SECRET_KEY)
        : null;
    const SENSITIVE_PREVIEW_UNRELATED_PAYLOAD = isSensitivePreviewScenario
        ? finalizeEvent({
              kind: 36,
              content: "unrelated payload must not appear",
              created_at: SENSITIVE_PREVIEW_CREATED_AT,
              tags: [["k", "1"]],
          }, HARNESS_SECRET_KEY)
        : null;
    const SENSITIVE_PREVIEW_STRUCTURE = SENSITIVE_PREVIEW_PAYLOAD
        ? finalizeEvent({
              kind: 1,
              content: "",
              tags: [
                  ["content-warning", "Sensitive demo"],
                  ["c", SENSITIVE_PREVIEW_PAYLOAD.id],
                  ...(isSensitiveQuoteScenario && quoteEventId
                      ? [["q", quoteEventId, "wss://relay.example.com/", "e".repeat(64)]]
                      : []),
                  ["emoji", "party", "https://example.com/sensitive-emoji.svg"],
                  ...(isLongRawJsonScenario ? [["test", "y".repeat(12000)]] : []),
              ],
              created_at: SENSITIVE_PREVIEW_CREATED_AT,
          }, HARNESS_SECRET_KEY)
        : null;
    const IMPORT_POST_CONTENT = "playwright imported JSONL post";
    const IMPORT_EVENT_JSONL = JSON.stringify(finalizeEvent({
        kind: 1,
        content: IMPORT_POST_CONTENT,
        tags: [],
        created_at: Math.floor(Date.now() / 1000),
    }, HARNESS_SECRET_KEY));

    let ready = $state(false);
    let showDialog = $state(true);
    if (fullScanHarness) Object.assign(fullScanHarness.control, { closeParent: () => { showDialog = false; } });

    type HarnessState = {
        ready: boolean;
        pubkeyHex: string;
        totalPosts: number;
        matchingPosts: number;
        jumpDate: string;
        initialMonthLabel: string;
        scrollTargetContent: string;
        scrollTargetMonthLabel: string;
        reactionPostEventId: string;
        plainPostEventId: string;
        scrolledReactionPostEventId: string;
        scrolledPlainPostEventId: string;
        quotePostEventId: string;
        quoteEventId: string;
        quoteContent: string;
        matchingSensitiveQuoteUri: string;
        unmatchedSensitiveQuoteUri: string;
        linkTargetUrl: string;
        linkPostEventId: string;
        replyParentEventId: string;
        replyContent: string;
        replyEventId: string;
        grandchildEventId: string;
        threadParentPostEventId: string;
        importPostContent: string;
        importEventJsonl: string;
        sparseVisiblePostContent: string;
        sparseStoredPostContent: string;
        sparseStoredPostEventId: string;
        absoluteOldestPostContent: string;
        infiniteScrollEventIds: string[];
        newerVisibleChunkResultCounts: number[];
        newerVisibleChunkVisibleUntils: number[];
        infiniteScrollOldestPostContent: string;
        layoutStabilityPostEventId: string;
        layoutImageUrl: string;
        layoutVideoUrl: string;
        layoutEmojiSuccessUrl: string;
        layoutEmojiFailureUrl: string;
        deleteSensitivePayload?: () => Promise<void>;
    };

    type HarnessWindow = Window &
        typeof globalThis & {
            __POST_HISTORY_HARNESS__?: HarnessState;
            __POST_HISTORY_ACTION_TARGETS__?: {
                replyEventId: string | null;
                quoteEventId: string | null;
                replyShouldReturnFalse: boolean;
            };
            __POST_HISTORY_SCROLL_LOAD_GATE__?: {
                direction: "older" | "newer" | null;
                entered: boolean;
                release: (() => void) | null;
            };
            __POST_HISTORY_INTERACTION_LOAD_GATE__?: {
                entered: boolean;
                release: (() => void) | null;
            };
            __POST_HISTORY_REACTION_TEST_CONTROL__?: {
                addReactionToQuote: () => Promise<void>;
            };
            __POST_HISTORY_SEARCH_SCAN_GATE__?: {
                entered: boolean;
                reads: number;
                finished: boolean;
                release: (() => void) | null;
            };
        };

    function buildHexId(index: number, suffix: string): string {
        const prefix = index
            .toString(16)
            .padStart(64 - suffix.length, "0");
        return `${prefix}${suffix}`.slice(0, 64);
    }

    function buildPost(index: number): PostHistoryRecord {
        const timestampMs = STARTED_AT_MS - index * 24 * 60 * 60 * 1000;
        const timestampSeconds = Math.floor(timestampMs / 1000);
        const label = index < SEARCH_MATCHING_POSTS ? "alpha" : "beta";
        const isSensitivePreviewPost = isSensitivePreviewScenario && index === 0;
        const isLongRawJsonPost = LONG_RAW_JSON_EVENT !== null && index === 0;
        const eventId = isSensitivePreviewPost && SENSITIVE_PREVIEW_STRUCTURE
            ? SENSITIVE_PREVIEW_STRUCTURE.id
            : isLongRawJsonPost && LONG_RAW_JSON_EVENT
              ? LONG_RAW_JSON_EVENT.id
            : buildHexId(index, "aa");

        return {
            id: eventId,
            eventId,
            pubkeyHex: HARNESS_PUBKEY,
            kind: isSensitivePreviewPost ? 1 : isKind42QuoteScenario ? 42 : 1,
            content: isSensitivePreviewPost
                ? ""
                : isLongRawJsonPost
                  ? LONG_RAW_JSON_EVENT?.content ?? ""
                  : isLongPostScenario && index === 0
                    ? Array.from({ length: 80 }, (_, line) => `long post line ${line + 1}`).join("\n")
                    : `${label} post ${index + 1}`,
            tags: isSensitivePreviewPost
                ? SENSITIVE_PREVIEW_STRUCTURE?.tags ?? [["content-warning", "Sensitive demo"]]
                : [],
            createdAt: timestampSeconds,
            postedAt: timestampMs,
            relayHints: [],
            acceptedRelays: [],
            media:
                !isSensitivePreviewPost && index % 17 === 0
                    ? [
                          {
                              url: `https://example.com/post-history-${index}.jpg`,
                              mimeType: "image/jpeg",
                          },
                      ]
                    : [],
            rawEvent: isSensitivePreviewPost ? SENSITIVE_PREVIEW_STRUCTURE : isLongRawJsonPost ? LONG_RAW_JSON_EVENT : null,
            fetchedAt: timestampMs,
            lastSeenAt: timestampMs,
            updatedAt: timestampMs,
            schemaVersion: 2,
        };
    }

    function buildReactionRecord(index: number, targetEventId = posts[index].eventId): PostHistoryChildInteractionRecord {
        const parentPost = posts[index];
        const createdAt = parentPost.createdAt + 60;
        const targetAuthor = targetEventId === resolvedQuoteEventId ? quoteRecord.pubkeyHex
            : targetEventId === replyEventId ? replyRecord.authorPubkey
            : targetEventId === grandchildEventId ? grandchildRecord.authorPubkey : HARNESS_PUBKEY;
        const targetKind = targetEventId === resolvedQuoteEventId ? quoteRecord.kind
            : targetEventId === replyEventId ? replyRecord.kind
            : targetEventId === grandchildEventId ? grandchildRecord.kind : parentPost.kind;
        const event = finalizeEvent({ kind: 7, content: "+", created_at: createdAt, tags: [
            ["p", targetAuthor], ["e", targetEventId], ["k", String(targetKind)],
        ] }, generateSecretKey());

        return {
            id: event.id,
            eventId: event.id,
            parentEventId: targetEventId,
            authorPubkey: event.pubkey,
            kind: event.kind,
            content: event.content,
            tags: event.tags,
            createdAt,
            relayUrls: ["wss://relay.example.com/"],
            discoveredAs: ["reaction"],
            rawEvent: event,
            fetchedAt: parentPost.updatedAt,
            updatedAt: parentPost.updatedAt,
            schemaVersion: 1,
        };
    }

    const longPreviewContent = Array.from(
        { length: 14 },
        (_, index) => `long preview line ${index + 1}`,
    ).join("\n");
    const layoutImageUrl = new URL("layout-stable-image.svg", window.location.href).href;
    const layoutVideoUrl = new URL("layout-stable-video.mp4", window.location.href).href;
    const layoutEmojiSuccessUrl = new URL("layout-stable-emoji.svg", window.location.href).href;
    const layoutEmojiFailureUrl = new URL("layout-failed-emoji.svg", window.location.href).href;
    const posts = Array.from({ length: TOTAL_POSTS }, (_, index) => {
        const post = buildPost(index);
        if (isLayoutStabilityScenario && index === 0) {
            return {
                ...post,
                content: "Content before :stable_ratio: and :stable_failure: content after.",
                deletedAt: post.createdAt,
                tags: [
                    ["emoji", "stable_ratio", layoutEmojiSuccessUrl],
                    ["emoji", "stable_failure", layoutEmojiFailureUrl],
                ],
                media: [
                    { url: layoutImageUrl, mimeType: "image/png" },
                    { url: layoutVideoUrl, mimeType: "video/mp4" },
                ],
            };
        }
        return isInfiniteScrollScenario
            && isLongPreviewScenario
            && (index === 70 || index === 150)
            ? { ...post, content: longPreviewContent }
            : post;
    });
    const exportPostEvent = finalizeEvent({
        kind: 1,
        content: "playwright export post",
        tags: [],
        created_at: Math.floor(Date.now() / 1000) - 30,
    }, HARNESS_SECRET_KEY);
    const exportChannelEvent = finalizeEvent({
        kind: 42,
        content: "playwright export channel post",
        tags: [],
        created_at: Math.floor(Date.now() / 1000) - 20,
    }, HARNESS_SECRET_KEY);
    const exportDeletionEvent = finalizeEvent({
        kind: 5,
        content: "",
        tags: [["e", exportPostEvent.id]],
        created_at: Math.floor(Date.now() / 1000) - 10,
    }, HARNESS_SECRET_KEY);
    function buildFixturePostRecord(event: NostrEvent): PostHistoryRecord {
        return {
            id: event.id,
            eventId: event.id,
            pubkeyHex: event.pubkey,
            kind: event.kind,
            content: event.content,
            tags: event.tags,
            createdAt: event.created_at,
            postedAt: event.created_at * 1000,
            relayHints: [],
            acceptedRelays: [],
            media: [],
            rawEvent: event,
            updatedAt: event.created_at * 1000,
            schemaVersion: 2,
        };
    }
    const exportPostRecords = [
        buildFixturePostRecord(exportPostEvent),
        buildFixturePostRecord(exportChannelEvent),
    ];
    const exportDeletionRecord = toPostHistoryDeletionRequestReferenceRecord({
        deletionEvent: exportDeletionEvent,
        targetEventId: exportPostEvent.id,
        targetVerified: true,
        fetchedAt: exportDeletionEvent.created_at * 1000,
    });
    const linkTargetUrl = new URL(
        "reference-link-target",
        window.location.href,
    ).href;
    const linkPost = posts[1];
    linkPost.content = [
        `alpha reference ${linkTargetUrl}`,
        "line 2",
        "line 3",
        "line 4",
        "line 5",
        `line 6 ${"long-path-segment-".repeat(12)}`,
    ].join("\n");
    const resolvedQuoteEventId = isSelfQuoteTransitionScenario
        ? posts[60].eventId
        : quoteEventId ?? "9".repeat(64);
    const loadingQuoteEventId = "8".repeat(64);
    const quoteContent = isSelfQuoteTransitionScenario
        ? posts[60].content
        : isLongQuoteScenario
          ? [
                "playwright long quote line 1",
                "playwright long quote line 2",
                "playwright long quote line 3",
                "playwright long quote line 4",
                "playwright long quote line 5",
                "playwright long quote line 6",
                "playwright long quote line 7",
            ].join("\n")
          : `playwright quote source ${linkTargetUrl}`;
    const quoteParentPost = posts[2];
    const threadAncestor = new URLSearchParams(window.location.search).has("nested-parents")
        ? finalizeEvent({
            kind: 1,
            content: "playwright earlier reply target",
            tags: [],
            created_at: quoteParentPost.createdAt - 120,
        }, generateSecretKey())
        : null;
    const channelRootTags = isKind42QuoteScenario
        ? [["e", "c".repeat(64), "wss://relay.example.com/", "root"]]
        : [];
    const quoteTags = [
        ...channelRootTags,
        ...(threadAncestor ? [["e", threadAncestor.id, "", "reply"]] : []),
        ...(isCwLayoutScenario ? [["content-warning", CW_LAYOUT_REASON]] : []),
    ];
    const quoteRecord: PostHistoryRecord = isSelfQuoteTransitionScenario
        ? { ...posts[60] }
        : {
            id: resolvedQuoteEventId,
            eventId: resolvedQuoteEventId,
            pubkeyHex: "e".repeat(64),
            kind: isKind42QuoteScenario ? 42 : 1,
            content: quoteContent,
            tags: quoteTags,
            createdAt: quoteParentPost.createdAt - 60,
            postedAt: quoteParentPost.postedAt - 60_000,
            relayHints: [],
            acceptedRelays: [],
            media: [],
            rawEvent: {
                id: resolvedQuoteEventId,
                pubkey: "e".repeat(64),
                kind: isKind42QuoteScenario ? 42 : 1,
                content: quoteContent,
                tags: quoteTags,
                created_at: quoteParentPost.createdAt - 60,
                sig: "a".repeat(128),
            },
            fetchedAt: quoteParentPost.postedAt,
            lastSeenAt: quoteParentPost.postedAt,
            updatedAt: quoteParentPost.postedAt,
            schemaVersion: 2,
        };
    // Keep this probe focused on fixed-size content; unresolved quote height is
    // the documented exception and has its own existing UI coverage.
    quoteParentPost.tags = isLayoutStabilityScenario
        ? []
        : [
              ...(isCwParentQuoteScenario ? [["content-warning", "Parent warning"]] : []),
              ["q", resolvedQuoteEventId, "wss://relay.example.com/", quoteRecord.pubkeyHex],
              ["q", loadingQuoteEventId, "wss://relay.example.com/", "d".repeat(64)],
          ];
    if (isInlineQuoteUriScenario) {
        quoteParentPost.content = `parent text ${SENSITIVE_MATCHING_QUOTE_URI} ${SENSITIVE_UNMATCHED_QUOTE_URI}`;
    }
    quoteParentPost.rawEvent = {
        id: quoteParentPost.eventId,
        pubkey: HARNESS_PUBKEY,
        kind: 1,
        content: quoteParentPost.content,
        tags: quoteParentPost.tags,
        created_at: quoteParentPost.createdAt,
        sig: "b".repeat(128),
    };
    const threadParentPost = posts[3];
    threadParentPost.kind = quoteRecord.kind;
    threadParentPost.tags = isLayoutStabilityScenario
        ? []
        : [
              ...channelRootTags,
              ["e", resolvedQuoteEventId, "", "reply"],
              ["p", quoteRecord.pubkeyHex],
          ];
    threadParentPost.rawEvent = {
        id: threadParentPost.eventId,
        pubkey: HARNESS_PUBKEY,
        kind: threadParentPost.kind,
        content: threadParentPost.content,
        tags: threadParentPost.tags,
        created_at: threadParentPost.createdAt,
        sig: "e".repeat(128),
    };
    const replyEventId = "7".repeat(64);
    const grandchildEventId = "8".repeat(64);
    const replyContent = `playwright direct reply ${linkTargetUrl}`;
    const replyCreatedAt = linkPost.createdAt + 60;
    const replyRecord: PostHistoryChildInteractionRecord = {
        id: replyEventId,
        eventId: replyEventId,
        parentEventId: linkPost.eventId,
        authorPubkey: "6".repeat(64),
        kind: 1,
        content: replyContent,
        tags: [
            ["p", HARNESS_PUBKEY],
            ["e", linkPost.eventId, "", "reply"],
            ...(isCwLayoutScenario ? [["content-warning", CW_LAYOUT_REASON]] : []),
        ],
        createdAt: replyCreatedAt,
        relayUrls: ["wss://relay.example.com/"],
        discoveredAs: ["direct-reply"],
        rawEvent: {
            id: replyEventId,
            pubkey: "6".repeat(64),
            kind: 1,
            content: replyContent,
            tags: [
                ["p", HARNESS_PUBKEY],
                ["e", linkPost.eventId, "", "reply"],
                ...(isCwLayoutScenario ? [["content-warning", CW_LAYOUT_REASON]] : []),
            ],
            created_at: replyCreatedAt,
            sig: "c".repeat(128),
        },
        fetchedAt: linkPost.updatedAt,
        updatedAt: linkPost.updatedAt,
        schemaVersion: 1,
    };
    const grandchildRecord: PostHistoryChildInteractionRecord = {
        ...replyRecord,
        id: grandchildEventId,
        eventId: grandchildEventId,
        parentEventId: replyEventId,
        authorPubkey: "5".repeat(64),
        content: "playwright nested reply",
        tags: [
            ["e", replyEventId, "wss://relay.example.com/", "reply"],
            ...(isCwLayoutScenario ? [["content-warning", CW_LAYOUT_REASON]] : []),
        ],
        createdAt: replyCreatedAt + 60,
        rawEvent: {
            id: grandchildEventId,
            pubkey: "5".repeat(64),
            kind: 1,
            content: "playwright nested reply",
            tags: [
                ["e", replyEventId, "wss://relay.example.com/", "reply"],
                ...(isCwLayoutScenario ? [["content-warning", CW_LAYOUT_REASON]] : []),
            ],
            created_at: replyCreatedAt + 60,
            sig: "d".repeat(128),
        },
    };
    const interactionRecords = [
        buildReactionRecord(0),
        buildReactionRecord(20),
        buildReactionRecord(30, resolvedQuoteEventId),
        buildReactionRecord(31, replyEventId),
        buildReactionRecord(32, grandchildEventId),
        buildReactionRecord(33, replyEventId),
        buildReactionRecord(34, grandchildEventId),
        buildReactionRecord(35, grandchildEventId),
    ];
    (window as HarnessWindow).__POST_HISTORY_REACTION_TEST_CONTROL__ = {
        addReactionToQuote: async () => {
            await ehagakiDb.postHistoryChildInteractions.put(
                buildReactionRecord(36, resolvedQuoteEventId),
            );
        },
    };
    const jumpDate = new Date(posts[56].postedAt).toISOString().slice(0, 10);
    const newerVisibleChunkResultCounts: number[] = [];
    const newerVisibleChunkVisibleUntils: number[] = [];
    const scrollTargetPost = posts[60];
    const sparseVisiblePost = posts[29];
    const sparseStoredPost = posts[31];
    const absoluteOldestPost = posts[posts.length - 1];
    const initialMonthLabel = formatPostHistoryMonthLabel(
        posts[0].postedAt,
        "ja",
    );
    const scrollTargetMonthLabel = formatPostHistoryMonthLabel(
        scrollTargetPost.postedAt,
        "ja",
    );

    (window as HarnessWindow).__POST_HISTORY_HARNESS__ = {
        ready: false,
        pubkeyHex: HARNESS_PUBKEY,
        totalPosts: TOTAL_POSTS,
        matchingPosts: SEARCH_MATCHING_POSTS,
        jumpDate,
        initialMonthLabel,
        scrollTargetContent: scrollTargetPost.content,
        scrollTargetMonthLabel,
        reactionPostEventId: posts[0].eventId,
        plainPostEventId: posts[1].eventId,
        scrolledReactionPostEventId: posts[20].eventId,
        scrolledPlainPostEventId: posts[21].eventId,
        quotePostEventId: quoteParentPost.eventId,
        quoteEventId: resolvedQuoteEventId,
        quoteContent,
        matchingSensitiveQuoteUri: SENSITIVE_MATCHING_QUOTE_URI,
        unmatchedSensitiveQuoteUri: SENSITIVE_UNMATCHED_QUOTE_URI,
        linkTargetUrl,
        linkPostEventId: linkPost.eventId,
        replyParentEventId: linkPost.eventId,
        replyContent,
        replyEventId,
        grandchildEventId,
        threadParentPostEventId: threadParentPost.eventId,
        importPostContent: IMPORT_POST_CONTENT,
        importEventJsonl: IMPORT_EVENT_JSONL,
        sparseVisiblePostContent: sparseVisiblePost.content,
        sparseStoredPostContent: sparseStoredPost.content,
        sparseStoredPostEventId: sparseStoredPost.eventId,
        absoluteOldestPostContent: absoluteOldestPost.content,
        infiniteScrollEventIds: posts.map((post) => post.eventId),
        newerVisibleChunkResultCounts,
        newerVisibleChunkVisibleUntils,
        infiniteScrollOldestPostContent: absoluteOldestPost.content,
        layoutStabilityPostEventId: posts[0].eventId,
        layoutImageUrl,
        layoutVideoUrl,
        layoutEmojiSuccessUrl,
        layoutEmojiFailureUrl,
        deleteSensitivePayload: async () => {
            if (!SENSITIVE_PREVIEW_PAYLOAD) return;
            await sensitivePayloadRepository.markDeleted({ id: SENSITIVE_PREVIEW_PAYLOAD.id, pubkeyHex: HARNESS_PUBKEY, deletionEventId: "d".repeat(64), deletedAt: Date.now() });
        },
    };
    (window as HarnessWindow).__POST_HISTORY_ACTION_TARGETS__ = {
        replyEventId: null,
        quoteEventId: null,
        replyShouldReturnFalse: false,
    };

    onMount(async () => {
        if (coverageHarness) {
            await coverageHarness.initialize();
            (window as any).__POST_HISTORY_COVERAGE__ = coverageHarness.control;
            ready = true;
            (window as HarnessWindow).__POST_HISTORY_HARNESS__!.ready = true;
            return;
        }
        if (isSearchProgressScenario) {
            const gate = { entered: false, reads: 0, finished: false, release: null as (() => void) | null };
            (window as HarnessWindow).__POST_HISTORY_SEARCH_SCAN_GATE__ = gate;
            const getChunk = postHistoryRepository.getSearchScanChunk.bind(postHistoryRepository);
            postHistoryRepository.getSearchScanChunk = async (options) => {
                gate.reads += 1;
                if (options.cursor && !gate.entered) {
                    gate.entered = true;
                    await new Promise<void>((resolve) => { gate.release = resolve; });
                    gate.release = null;
                }
                // Exercise real IndexedDB batch boundaries with a compact fixture;
                // the production batch size is a tuning value, not a test contract.
                const chunk = await getChunk({ ...options, limit: 25 });
                if (options.cursor) gate.finished = true;
                return chunk;
            };
        }
        const harnessWindow = window as HarnessWindow;
        harnessWindow.__POST_HISTORY_SCROLL_LOAD_GATE__ = {
            direction: null,
            entered: false,
            release: null,
        };
        const originalGetOlderVisibleChunk =
            postHistoryRepository.getOlderVisibleChunk.bind(postHistoryRepository);
        postHistoryRepository.getOlderVisibleChunk = async (options) => {
            const gate = harnessWindow.__POST_HISTORY_SCROLL_LOAD_GATE__;
            if (gate?.direction === "older" && !gate.entered) {
                gate.entered = true;
                await new Promise<void>((resolve) => {
                    gate.release = resolve;
                });
                gate.direction = null;
                gate.release = null;
            }
            return originalGetOlderVisibleChunk(options);
        };
        const originalGetNewerVisibleChunk =
            postHistoryRepository.getNewerVisibleChunk.bind(postHistoryRepository);
        postHistoryRepository.getNewerVisibleChunk = async (options) => {
            const gate = harnessWindow.__POST_HISTORY_SCROLL_LOAD_GATE__;
            if (gate?.direction === "newer" && !gate.entered) {
                gate.entered = true;
                await new Promise<void>((resolve) => {
                    gate.release = resolve;
                });
                gate.direction = null;
                gate.release = null;
            }
            const records = await originalGetNewerVisibleChunk(options);
            newerVisibleChunkResultCounts.push(records.length);
            newerVisibleChunkVisibleUntils.push(Number(options.visibleUntil ?? 0));
            return records;
        };

        clearPersistedPostHistoryListingSnapshots();
        clearPersistedPostHistoryViewStateForPubkey(HARNESS_PUBKEY);
        await postHistoryVisibleRangeRepository.clearForPubkey(HARNESS_PUBKEY);
        await ehagakiDb.postHistory
            .where("pubkeyHex")
            .equals(HARNESS_PUBKEY)
            .delete();
        await ehagakiDb.sensitivePayloads
            .where("pubkeyHex")
            .equals(HARNESS_PUBKEY)
            .delete();
        await ehagakiDb.postHistoryDeletionRequests
            .where("targetAuthorPubkey")
            .equals(HARNESS_PUBKEY)
            .delete();
        await ehagakiDb.postHistoryChildInteractions.clear();
        await ehagakiDb.postHistory.bulkPut(
            isExportScenario ? exportPostRecords : [
                ...posts,
                quoteRecord,
                ...(threadAncestor ? [buildFixturePostRecord(threadAncestor)] : []),
            ],
        );
        if (SENSITIVE_PREVIEW_PAYLOAD) {
            await sensitivePayloadRepository.putCandidate({
                event: SENSITIVE_PREVIEW_PAYLOAD,
                acceptedRelays: ["wss://relay.example.com/"],
            });
        }
        if (SENSITIVE_PREVIEW_UNRELATED_PAYLOAD) {
            await sensitivePayloadRepository.putCandidate({
                event: SENSITIVE_PREVIEW_UNRELATED_PAYLOAD,
                acceptedRelays: ["wss://unrelated.example.com/"],
            });
        }
        if (isExportScenario) {
            await ehagakiDb.postHistoryDeletionRequests.put(exportDeletionRecord);
        }
        await ehagakiDb.postHistoryChildInteractions.bulkPut(
            interactionRecords,
        );
        // The saved-history scenarios explicitly represent previously queried ranges.
        const canonical = resolvePostHistoryAuthoredRelayUrls(fullScanHarness?.relayConfig);
        const revision = await postHistoryRelayCoverageRepository.getLocalRevision(HARNESS_PUBKEY);
        await ehagakiDb.transaction("rw", ehagakiDb.postHistoryExternalCoverage, ehagakiDb.postHistoryWriteGeneration, async () => { await postHistoryRelayCoverageRepository.record({
            ownerPubkeyHex: HARNESS_PUBKEY, kindsKey: buildPostHistoryVisibleKindsKey([...POST_HISTORY_FETCH_KINDS]), expectedRevision: revision, isActive: () => true,
            relays: canonical.map((relayUrl) => ({ relayUrl, ranges: [{
                since: isSparseScenario ? sparseVisiblePost.createdAt : 0, until: Math.floor(Date.now() / 1000),
            }] })),
        }); });
        if (isSparseScenario) {
            await postHistoryVisibleRangeRepository.save({
                pubkeyHex: HARNESS_PUBKEY,
                kindsKey: buildPostHistoryVisibleKindsKey([...POST_HISTORY_FETCH_KINDS]),
                visibleUntil: sparseVisiblePost.createdAt,
            });
        }
        await postHistoryChildInteractionsRepository.upsertChildInteractions({
            parentEventId: linkPost.eventId,
            events: [
                {
                    event: replyRecord.rawEvent as NostrEvent,
                    relayUrls: replyRecord.relayUrls,
                },
            ],
            fetchedAt: replyRecord.fetchedAt,
        });
        await postHistoryChildInteractionsRepository.upsertChildInteractions({
            parentEventId: replyEventId,
            events: [
                {
                    event: grandchildRecord.rawEvent as NostrEvent,
                    relayUrls: grandchildRecord.relayUrls,
                },
            ],
            fetchedAt: grandchildRecord.fetchedAt,
        });

        const interactionLoadGate = {
            entered: false,
            release: null as (() => void) | null,
        };
        harnessWindow.__POST_HISTORY_INTERACTION_LOAD_GATE__ = interactionLoadGate;
        const originalGetChildInteractionsForParents =
            postHistoryChildInteractionsRepository.getChildInteractionsForParents.bind(
                postHistoryChildInteractionsRepository,
            );
        postHistoryChildInteractionsRepository.getChildInteractionsForParents = async (
            parentEventIds,
            reactionTargets,
        ) => {
            if (isLayoutStabilityScenario && !interactionLoadGate.entered) {
                interactionLoadGate.entered = true;
                await new Promise<void>((resolve) => {
                    interactionLoadGate.release = resolve;
                });
                interactionLoadGate.release = null;
            }
            return originalGetChildInteractionsForParents(parentEventIds, reactionTargets);
        };

        if (isHistoryTabsScenario) {
            const originalRead = postHistoryRepository.getLatestVisibleChunk.bind(postHistoryRepository);
            postHistoryRepository.getLatestVisibleChunk = async (options) => { tabCounters.localReads++; return originalRead(options); };
        }
        ready = true;
        (window as HarnessWindow).__POST_HISTORY_HARNESS__ = {
            ready: true,
            pubkeyHex: HARNESS_PUBKEY,
            totalPosts: TOTAL_POSTS,
            matchingPosts: SEARCH_MATCHING_POSTS,
            jumpDate,
            initialMonthLabel,
            scrollTargetContent: scrollTargetPost.content,
            scrollTargetMonthLabel,
            reactionPostEventId: posts[0].eventId,
            plainPostEventId: posts[1].eventId,
            scrolledReactionPostEventId: posts[20].eventId,
            scrolledPlainPostEventId: posts[21].eventId,
            quotePostEventId: quoteParentPost.eventId,
            quoteEventId: resolvedQuoteEventId,
            quoteContent,
            matchingSensitiveQuoteUri: SENSITIVE_MATCHING_QUOTE_URI,
            unmatchedSensitiveQuoteUri: SENSITIVE_UNMATCHED_QUOTE_URI,
            linkTargetUrl,
            linkPostEventId: linkPost.eventId,
            replyParentEventId: linkPost.eventId,
            replyContent,
            replyEventId,
            grandchildEventId,
            threadParentPostEventId: threadParentPost.eventId,
            importPostContent: IMPORT_POST_CONTENT,
            importEventJsonl: IMPORT_EVENT_JSONL,
            sparseVisiblePostContent: sparseVisiblePost.content,
            sparseStoredPostContent: sparseStoredPost.content,
            sparseStoredPostEventId: sparseStoredPost.eventId,
            absoluteOldestPostContent: absoluteOldestPost.content,
            infiniteScrollEventIds: posts.map((post) => post.eventId),
            newerVisibleChunkResultCounts,
            newerVisibleChunkVisibleUntils,
            infiniteScrollOldestPostContent: absoluteOldestPost.content,
            layoutStabilityPostEventId: posts[0].eventId,
            layoutImageUrl,
            layoutVideoUrl,
            layoutEmojiSuccessUrl,
            layoutEmojiFailureUrl,
            deleteSensitivePayload: async () => {
                if (!SENSITIVE_PREVIEW_PAYLOAD) return;
                await sensitivePayloadRepository.markDeleted({ id: SENSITIVE_PREVIEW_PAYLOAD.id, pubkeyHex: HARNESS_PUBKEY, deletionEventId: "d".repeat(64), deletedAt: Date.now() });
            },
        };
    });
</script>

<svelte:head>
    <title>Post History Dialog Playwright Harness</title>
</svelte:head>

<div class="post-history-playwright-harness">
    <div class="harness-footer" data-app-footer>
        {#if isHistoryTabsScenario}
            <button bind:this={historyTrigger} data-testid="history-launch" aria-pressed={showDialog} onclick={toggleHistory}>履歴</button>
        {:else}
            <button data-testid="post-history-toggle" aria-pressed={showDialog} onclick={toggleHistory}>履歴を開閉</button>
        {/if}
    </div>
    {#if ready && showDialog}
        <div data-testid="post-history-mounted">
            <PostHistoryDialog
                bind:this={historyRef}
                readOnly={isPublicKeyScenario}
                show={showDialog}
                returnFocus={historyTrigger}
                onClose={() => (showDialog = false)}
                pubkeyHex={HARNESS_PUBKEY}
                relayConfig={fullScanHarness?.relayConfig ?? coverageHarness?.relayConfig}
                rxNostr={isHistoryTabsScenario ? tabRuntime : fullScanHarness?.runtime ?? coverageHarness?.rxNostr ?? defaultRuntime}
                onReplyPost={isNoActionsScenario ? undefined : (post) => {
                    (window as HarnessWindow).__POST_HISTORY_ACTION_TARGETS__!.replyEventId =
                        post.eventId;
                    return (window as HarnessWindow).__POST_HISTORY_ACTION_TARGETS__!
                        .replyShouldReturnFalse
                        ? false
                        : true;
                }}
                onQuotePost={isNoActionsScenario ? undefined : (post) => {
                    (window as HarnessWindow).__POST_HISTORY_ACTION_TARGETS__!.quoteEventId =
                        post.eventId;
                }}
            />
        </div>
    {/if}
    {#if ready && !showDialog}
        <button
            type="button"
            data-testid="post-history-reopen"
            onclick={() => (showDialog = true)}
        >
            reopen post history
        </button>
    {/if}
</div>

<style>
    .harness-footer {
        position: fixed;
        inset: auto 0 0 0;
        height: var(--footer-height);
        display: flex;
        align-items: center;
        justify-content: center;
    }
    :global(body) {
        min-height: 100vh;
        margin: 0;
        background: radial-gradient(
                circle at top left,
                rgba(27, 85, 138, 0.14),
                transparent 32%
            ),
            linear-gradient(180deg, #f5f1e8 0%, #efe8dd 100%);
    }

    .post-history-playwright-harness {
        min-height: 100vh;
    }
</style>
