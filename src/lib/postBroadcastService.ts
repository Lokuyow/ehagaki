import { createRxBackwardReq, type RxNostr } from "rx-nostr";
import { authState } from "../stores/authStore.svelte";
import { writeRelaysStore } from "../stores/relayStore.svelte";
import { RelayConfigUtils } from "./relayConfigUtils";
import { verifyRelatedEvent } from "./relatedEventVerification";
import { useRelayQuery, type RelayQuerySummary } from "./relay/query";
import { PostEventSender } from "./postEventBuilder";
import type { PostHistoryRecord } from "./storage/ehagakiDb";
import type { NostrEvent, PostResult } from "./types";

export interface PostBroadcastServiceDeps {
    writeRelaysStore?: {
        value: string[];
    };
    console?: Console;
}

function createFallbackConsole(): Console {
    return {
        log: () => undefined,
        warn: () => undefined,
        error: () => undefined,
    } as Console;
}

export function resolveBroadcastEvent(
    post: Pick<PostHistoryRecord, "rawEvent">,
): NostrEvent | null {
    const event = post.rawEvent;
    if (!event || typeof event !== "object") {
        return null;
    }

    const candidate = event as Partial<NostrEvent>;
    if (
        typeof candidate.id !== "string" ||
        typeof candidate.pubkey !== "string" ||
        typeof candidate.created_at !== "number" ||
        typeof candidate.kind !== "number" ||
        !Array.isArray(candidate.tags) ||
        typeof candidate.content !== "string" ||
        typeof candidate.sig !== "string"
    ) {
        return null;
    }

    return candidate as NostrEvent;
}

const LATEST_PROFILE_TIMEOUT_MS = 5_000;

/**
 * The latest version of a profile: the given one, or a newer one on the relays.
 * Null when no relay answered, so an old version is never spread by accident.
 */
export function findLatestProfileEvent(rxNostr: RxNostr, event: NostrEvent, relays: string[]): Promise<NostrEvent | null> {
    return new Promise((resolve) => {
        let latest = event;
        let found = false;
        let summary: RelayQuerySummary | undefined;
        const finish = () => resolve(found || summary?.eoseRelays.length ? latest : null);
        const request = createRxBackwardReq();
        const subscription = useRelayQuery(rxNostr, request, { on: { relays, defaultReadRelays: true } }, {
            timeoutMs: LATEST_PROFILE_TIMEOUT_MS,
            onEnd: (result) => { summary = result; },
        }).subscribe({
            next: (packet) => {
                const candidate = verifyRelatedEvent(packet.event)?.event as NostrEvent | undefined;
                if (candidate?.kind !== 0 || candidate.pubkey !== event.pubkey) return;
                found = true;
                // NIP-01: of two versions with the same time, the lower ID is kept.
                if (candidate.created_at > latest.created_at
                    || (candidate.created_at === latest.created_at && candidate.id < latest.id)) latest = candidate;
            },
            complete: finish,
            error: finish,
        });
        if (!subscription.closed) {
            request.emit({ kinds: [0], authors: [event.pubkey] });
            request.over();
        }
    });
}

export class PostBroadcastService {
    private readonly deps: Required<PostBroadcastServiceDeps>;

    constructor(deps: PostBroadcastServiceDeps = {}) {
        this.deps = {
            writeRelaysStore: deps.writeRelaysStore ?? writeRelaysStore,
            console:
                deps.console
                ?? (typeof globalThis.console !== "undefined"
                    ? globalThis.console
                    : createFallbackConsole()),
        };
    }

    async broadcast(params: {
        post: PostHistoryRecord;
        rxNostr?: RxNostr;
    }): Promise<PostResult> {
        if (!params.rxNostr || authState.value.type === "npub") {
            return { success: false, error: "nostr_not_ready" };
        }

        const rxNostr = params.rxNostr;
        let event = resolveBroadcastEvent(params.post);
        if (!event) {
            return { success: false, error: "invalid_event" };
        }

        const writeRelays = RelayConfigUtils.sanitizeExternalRelayUrls(
            this.deps.writeRelaysStore.value,
        );
        if (writeRelays.length === 0) {
            return { success: false, error: "no_write_relays" };
        }

        if (event.kind === 0) {
            event = await findLatestProfileEvent(rxNostr, event, RelayConfigUtils.sanitizeExternalRelayUrls([
                ...writeRelays,
                ...(params.post.fetchedRelays ?? []),
                ...params.post.relayHints,
            ], { limit: 12 }));
            if (!event) return { success: false, error: "latest_profile_unconfirmed" };
        }

        return new PostEventSender(rxNostr, this.deps.console).sendEvent(event, {
            targetRelays: writeRelays,
            includeDefaultWriteRelays: false,
        });
    }
}

export const postBroadcastService = new PostBroadcastService();
