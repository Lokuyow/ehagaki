import { buildStorageVector, negentropySync } from "applesauce-relay/negentropy";
import { Observable } from "rxjs";
import { isPostHistoryRawEventConsistent } from "./postHistoryEventUtils";
import { RAW_EVENT_VERIFICATION_RULE_VERSION } from "./rawEventVerificationState";
import { RelayOperation } from "./relay/operation";
import { RelayConfigUtils } from "./relayConfigUtils";
import type { PostHistoryRelayFetchedEvent } from "./postHistoryRelayFetchService";
import { postHistoryRepository, type PostHistoryTimelineCursor } from "./storage/postHistoryRepository";
import type { PostHistoryRecord } from "./storage/ehagakiDb";
import type { NostrEvent } from "./types";

const EVENT_ID = /^[0-9a-f]{64}$/;
// Relays build their first reply over the whole filter; large histories on strfry
// relays were observed taking 5-9 seconds before the first NEG-MSG.
const FIRST_RESPONSE_MS = 10_000;
// The client frame size limit only bounds outgoing messages. Relays choose their own
// frame size, and strfry was observed sending ~500 KiB (~1M hex chars) per NEG-MSG.
const MAX_INCOMING_HEX_LENGTH = 2 * 1024 * 1024 * 2;
const MAX_ROUNDS = 256;
const MAX_MISSING_IDS = 100_000;

interface IncludedEvent {
    id: string;
    created_at: number;
}

/**
 * A verified local event offered to every relay, with the relays already known to hold it.
 * Only the ID pair is kept: event bodies are re-read when a relay match must be recorded,
 * so large histories do not stay in memory for the whole scan.
 */
export interface PostHistoryNegentropySeed extends IncludedEvent {
    fetchedRelays: ReadonlySet<string>;
}

type HistoryFilter = {
    authors: string[];
    kinds: number[];
    since: number;
    until: number;
};

export async function readPostHistoryNegentropySeeds(
    input: { owner: string; kinds: number[]; until: number; isActive: () => boolean },
    repository: Pick<typeof postHistoryRepository, "getSearchScanChunk"> = postHistoryRepository,
): Promise<PostHistoryNegentropySeed[]> {
    // Every verified local event is offered to every relay: an event already held
    // locally never needs downloading again, whichever relay it originally came from.
    const seeds = new Map<string, PostHistoryNegentropySeed>();
    let cursor: PostHistoryTimelineCursor | undefined;
    while (input.isActive()) {
        const chunk = await repository.getSearchScanChunk({ pubkeyHex: input.owner, cursor, limit: 500 });
        if (!input.isActive()) break;
        for (const record of chunk.items) {
            if (!isUsableSeedRecord(record, input)) continue;
            const event = record.rawEvent;

            const fetchedRelays = new Set((record.fetchedRelays ?? [])
                .map((url) => RelayConfigUtils.normalizeExternalRelayUrl(url))
                .filter((url): url is string => !!url));
            seeds.set(event.id, { id: event.id, created_at: event.created_at, fetchedRelays });
        }
        if (!chunk.hasMore || !chunk.nextCursor) break;
        cursor = chunk.nextCursor;
    }
    return [...seeds.values()];
}

function isUsableSeedRecord(
    record: PostHistoryRecord, input: { owner: string; kinds: number[]; until: number },
): record is PostHistoryRecord & { rawEvent: NostrEvent } {
    const event = record.rawEvent;
    const verification = record.rawEventVerification;
    return record.pubkeyHex === input.owner && input.kinds.includes(record.kind)
        && Number.isSafeInteger(record.createdAt) && record.createdAt >= 0 && record.createdAt <= input.until
        && verification?.status === "valid" && verification.ruleVersion === RAW_EVENT_VERIFICATION_RULE_VERSION
        && isPostHistoryRawEventConsistent(event, record) && EVENT_ID.test(event.id);
}

/** Re-reads matched seed events so the relay can be recorded without downloading them again. */
export async function readPostHistoryNegentropyMatchedEvents(
    input: { owner: string; kinds: number[]; until: number; relayUrl: string; ids: string[] },
    repository: Pick<typeof postHistoryRepository, "getByEventIdsForPubkey"> = postHistoryRepository,
): Promise<PostHistoryRelayFetchedEvent[]> {
    const records = await repository.getByEventIdsForPubkey({ pubkeyHex: input.owner, eventIds: input.ids });
    return records.filter((record) => isUsableSeedRecord(record, input))
        .map((record) => ({ event: record.rawEvent, relayUrls: [input.relayUrl] }));
}

interface PostHistoryNegentropyResult {
    /** Relay-only IDs that still have to be downloaded. */
    ids: string[];
    /** Seed IDs whose events the relay also holds, proven by the completed reconciliation. */
    matchedIds: string[];
    hasMatchedLocalEvents: boolean;
}

export function reconcilePostHistoryRelay(input: {
    relayUrl: string;
    filter: HistoryFilter;
    seed: IncludedEvent[];
    timeoutMs: number;
    signal: AbortSignal;
}): Promise<PostHistoryNegentropyResult | null> {
    return new Promise((resolve) => {
        let result: PostHistoryNegentropyResult | null = null;
        const operation = new RelayOperation(Math.min(35_000, input.timeoutMs), () => resolve(result));
        operation.bind(input.signal);
        if (operation.reason) return;
        operation.schedule("first-response", operation.startedAt + FIRST_RESPONSE_MS, () => operation.finish("timeout"));

        try {
            const storage = buildStorageVector(input.seed);
            const seedIds = new Set(input.seed.map(({ id }) => id));
            const localOnly = new Set<string>();
            const missing = new Set<string>();
            let send = (_message: unknown): void => {};
            const socket: Parameters<typeof negentropySync>[1] = {
                next: (message: unknown) => { if (!operation.reason) send(message); },
                multiplex: (open, close, matches) => new Observable<unknown[]>((subscriber) => {
                    const ws = new WebSocket(input.relayUrl);
                    let waitingForResponse = false;
                    send = (message) => {
                        waitingForResponse = true;
                        try { ws.send(JSON.stringify(message)); }
                        catch { operation.finish("error"); }
                    };
                    const openSubscription = () => send(open());
                    const fail = () => subscriber.error(new Error("Negentropy connection ended"));
                    let rounds = 0;
                    const receive = ({ data }: MessageEvent<unknown>) => {
                        try {
                            if (typeof data !== "string" || data.length > MAX_INCOMING_HEX_LENGTH + 1024) {
                                throw new Error("Invalid Negentropy frame size");
                            }
                            const message: unknown = JSON.parse(data);
                            if (!Array.isArray(message) || message[0] === "AUTH") {
                                throw new Error("Invalid Negentropy response or relay requires authentication");
                            }
                            if (!matches(message)) return;
                            if (!waitingForResponse) throw new Error("Unexpected Negentropy response");
                            waitingForResponse = false;
                            if (message[0] === "NEG-MSG") {
                                const hex: unknown = message[2];
                                if (typeof hex !== "string" || hex.length > MAX_INCOMING_HEX_LENGTH
                                    || hex.length < 2 || hex.length % 2 || !/^[0-9a-f]+$/i.test(hex)
                                    || ++rounds > MAX_ROUNDS) throw new Error("Invalid Negentropy message");
                                operation.unschedule("first-response");
                            }
                            subscriber.next(message);
                        } catch (error) {
                            subscriber.error(error);
                        }
                    };
                    ws.addEventListener("open", openSubscription);
                    ws.addEventListener("close", fail);
                    ws.addEventListener("error", fail);
                    ws.addEventListener("message", receive);
                    return () => {
                        ws.removeEventListener("open", openSubscription);
                        ws.removeEventListener("close", fail);
                        ws.removeEventListener("error", fail);
                        ws.removeEventListener("message", receive);
                        send = () => undefined;
                        if (ws.readyState === WebSocket.OPEN) {
                            try { ws.send(JSON.stringify(close())); }
                            catch { /* closing the socket also ends the subscription */ }
                        }
                        ws.close();
                    };
                }),
            };
            const subscription = negentropySync(storage, socket, input.filter, { frameSizeLimit: 50_000 }).subscribe({
                next: ({ have, need }) => {
                    if (have.some((id) => !seedIds.has(id)) || need.some((id) => !EVENT_ID.test(id) || seedIds.has(id))) {
                        operation.finish("error");
                        return;
                    }
                    have.forEach((id) => localOnly.add(id));
                    need.forEach((id) => missing.add(id));
                    if (missing.size > MAX_MISSING_IDS) operation.finish("error");
                },
                error: () => operation.finish("error"),
                complete: () => {
                    if (operation.reason) return;
                    const matchedIds = [...seedIds].filter((id) => !localOnly.has(id));
                    result = { ids: [...missing], matchedIds, hasMatchedLocalEvents: matchedIds.length > 0 };
                    operation.finish();
                },
            });
            operation.add(() => subscription.unsubscribe());
        } catch {
            operation.finish("error");
        }
    });
}
