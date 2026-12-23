import { nosskeySignerForSession, nosskeyErrorMessage } from "./nosskeyBridge.svelte";
import { resolveSessionSigner, type SessionSignerResolution } from "@ehagaki/nostr-login-core/sessionSigner";
import { readSessionSecretKey } from "@ehagaki/nostr-login-core/sessionSecretKey";
import { seckeySigner } from "@rx-nostr/crypto";
import type { RxNostr } from "rx-nostr";
import type { EventTemplate } from "nostr-tools";
import { authState } from "../stores/authStore.svelte";
import { writeRelaysStore } from "../stores/relayStore.svelte";
import { isHostRelayConfigActive } from "./hostRelayRuntime";
import { keyManager } from "./appAuthSession";
import { nip46Service } from "./appNip46Service";
import { parentClientAuthService } from "./parentClientAuthService";
import { isSameSignedNostrEvent, isSignedNostrEvent } from "./postHistoryEventUtils";
import { PostEventSender } from "./postEventBuilder";
import { postHistoryLocalRelayService } from "./postHistoryLocalRelayService";
import { RelayConfigUtils } from "./relayConfigUtils";
import {
    attestFullyVerifiedPostHistoryRawEvent,
    type PostHistoryRawEventAttestation,
} from "./postHistoryRawEventVerification";
import { ehagakiDb, type PostHistoryRecord } from "./storage/ehagakiDb";
import { getPostHistoryLocalRevision } from "./storage/postHistoryLocalWriteScope";
import type { SensitivePayloadRepository } from "./storage/sensitivePayloadRepository";
import type { WindowNostr } from "nostr-tools/nip07";
import { sensitivePayloadRepository } from "./storage/sensitivePayloadRepository";
import { getSensitivePayloadReference, verifySensitivePayloadLink, type SensitivePayloadReference } from "./sensitiveContentPayload";
import { postHistoryContextFetchService } from "./postHistoryContextFetchService";
import { relayConfigStore } from "../stores/relayStore.svelte";
import { isFullyVerifiedEvent } from "./sensitiveEventUtils";
import {
    postHistoryDeletionRequestsRepository,
    type PostHistoryDeletionRequestsRepository,
} from "./storage/postHistoryDeletionRequestsRepository";
import type { PostResult, AuthState, KeyManagerInterface, NostrEvent } from "./types";
import { assertActiveSession, isSameAuthSession } from "@ehagaki/nostr-login-core/sessionLiveness";
import {
    prepareSignedEventTemplate,
    validateSignedEventResult,
} from "@ehagaki/nostr-login-core/signedEventResult";

export const POST_DELETION_SUPPORTED_KINDS = [1, 6, 7, 16, 40, 42, 1068, 1111] as const;

export interface DeletionRequestResult extends PostResult {
    deletedAt?: number;
    deletionEventId?: string;
    deletionEvent?: NostrEvent;
    deletionEventAttestation?: PostHistoryRawEventAttestation;
    sensitivePayloadOmitted?: boolean;
}

export interface DeletionSigner {
    signEvent?: (event: EventTemplate) => Promise<unknown>;
}

export interface PostDeletionServiceDeps {
    storeSignedEventsFn?: import("./types").PostManagerDeps["storeSignedEventsFn"];
    authStateStore?: {
        value: AuthState;
    };
    keyManager?: KeyManagerInterface;
    window?: {
        nostr?: Partial<Pick<WindowNostr, "signEvent">>;
    };
    console?: Console;
    seckeySignerFn?: (key: string) => DeletionSigner;
    getNip46SignerForSessionFn?: (
        expectedPubkey: string,
    ) => Promise<DeletionSigner | null | undefined>;
    getParentClientSignerFn?: () => DeletionSigner | null | undefined;
    writeRelaysStore?: {
        value: string[];
    };
    postHistoryDeletionRequestsRepository?: Pick<
        PostHistoryDeletionRequestsRepository,
        "saveLocalDeletion"
    >;
    sensitivePayloadRepository?: Pick<SensitivePayloadRepository, "getByIds">;
    fetchPayloadFn?: typeof postHistoryContextFetchService.fetchEventById;
    saveSensitivePayloadFn?: SensitivePayloadRepository["putCandidate"];
    eventSenderFactory?: (
        rxNostr: RxNostr,
        console: Console,
    ) => Pick<PostEventSender, "sendEvent">;
    now?: () => number;
}

type SupportedPostKind = (typeof POST_DELETION_SUPPORTED_KINDS)[number];

/** A verified kind:36 payload deleted together with its structure event. */
interface AssociatedPayload {
    id: string;
    acceptedRelays?: string[];
    fetchedRelays?: string[];
}

type DeletionRequestTemplate = {
    kind: 5;
    pubkey: string;
    content: "";
    tags: string[][];
    created_at: number;
};

function createFallbackConsole(): Console {
    return {
        log: () => undefined,
        warn: () => undefined,
        error: () => undefined,
    } as Console;
}

export function canRequestPostDeletion(
    post: Pick<PostHistoryRecord, "eventId" | "kind" | "pubkeyHex" | "deletedAt">,
    currentPubkey: string | null | undefined,
): boolean {
    if (!currentPubkey || post.pubkeyHex !== currentPubkey) {
        return false;
    }

    if (typeof post.deletedAt === "number") {
        return false;
    }

    return POST_DELETION_SUPPORTED_KINDS.includes(post.kind as SupportedPostKind)
        && typeof post.eventId === "string"
        && post.eventId.length > 0;
}

export function buildDeletionRequestEvent(
    post: Pick<PostHistoryRecord, "eventId" | "kind" | "pubkeyHex">,
    createdAt: number = Math.floor(Date.now() / 1000),
    payloadEventId?: string,
): DeletionRequestTemplate {
    const targets: string[][] = [["e", post.eventId], ["k", String(post.kind)]];
    if (payloadEventId) {
        targets.push(["e", payloadEventId], ["k", "36"]);
    }
    return {
        kind: 5,
        pubkey: post.pubkeyHex,
        content: "",
        tags: targets,
        created_at: createdAt,
    };
}

export function buildDeletionRelayUrls(
    post: Pick<
        PostHistoryRecord,
        | "kind"
        | "acceptedRelays"
        | "fetchedRelays"
        | "relayHints"
        | "channelRelayHints"
    >,
    writeRelays: string[],
    payloadEvidence?: { acceptedRelays?: string[]; fetchedRelays?: string[] },
): string[] {
    return RelayConfigUtils.sanitizeExternalRelayUrls([
        ...(post.acceptedRelays ?? []),
        ...(post.fetchedRelays ?? []),
        ...(post.relayHints ?? []),
        ...(post.kind === 42 ? post.channelRelayHints ?? [] : []),
        ...(payloadEvidence?.acceptedRelays ?? []),
        ...(payloadEvidence?.fetchedRelays ?? []),
        ...writeRelays,
    ]);
}

export class PostDeletionService {
    private readonly deps: Required<
        Omit<
            PostDeletionServiceDeps,
            "eventSenderFactory" | "postHistoryRepository"
        >
    > & {
        eventSenderFactory?: PostDeletionServiceDeps["eventSenderFactory"];
        postHistoryDeletionRequestsRepository: Pick<
            PostHistoryDeletionRequestsRepository,
            "saveLocalDeletion"
        >;
        sensitivePayloadRepository: Pick<SensitivePayloadRepository, "getByIds">;
    };

    constructor(deps: PostDeletionServiceDeps = {}) {
        this.deps = {
            authStateStore: deps.authStateStore ?? authState,
            keyManager: deps.keyManager ?? keyManager,
            window: deps.window ?? (typeof window !== "undefined" ? window : {}),
            console:
                deps.console
                ?? (typeof globalThis.console !== "undefined"
                    ? globalThis.console
                    : createFallbackConsole()),
            seckeySignerFn: deps.seckeySignerFn ?? seckeySigner,
            getNip46SignerForSessionFn:
                deps.getNip46SignerForSessionFn
                ?? ((expectedPubkey) => nip46Service.getSignerForSession(expectedPubkey)),
            getParentClientSignerFn:
                deps.getParentClientSignerFn
                ?? (() => parentClientAuthService.getSigner()),
            writeRelaysStore: deps.writeRelaysStore ?? writeRelaysStore,
            postHistoryDeletionRequestsRepository:
                deps.postHistoryDeletionRequestsRepository
                ?? postHistoryDeletionRequestsRepository,
            eventSenderFactory: deps.eventSenderFactory,
            sensitivePayloadRepository: deps.sensitivePayloadRepository ?? sensitivePayloadRepository,
            fetchPayloadFn: deps.fetchPayloadFn ?? postHistoryContextFetchService.fetchEventById.bind(postHistoryContextFetchService),
            saveSensitivePayloadFn: deps.saveSensitivePayloadFn ?? sensitivePayloadRepository.putCandidate.bind(sensitivePayloadRepository),
            now: deps.now ?? Date.now,
            storeSignedEventsFn: deps.storeSignedEventsFn ?? (() => undefined),
        };
    }

    async requestDeletion(params: {
        post: PostHistoryRecord;
        rxNostr?: RxNostr;
    }): Promise<DeletionRequestResult> {
        const auth = this.deps.authStateStore.value;
        const currentPubkey = auth.pubkey || null;

        if (!params.rxNostr) {
            return { success: false, error: "nostr_not_ready" };
        }

        if (!auth.isAuthenticated || !currentPubkey) {
            return { success: false, error: "pubkey_not_found" };
        }

        if (
            isHostRelayConfigActive()
            && RelayConfigUtils.sanitizeExternalRelayUrls(
                this.deps.writeRelaysStore.value,
            ).length === 0
        ) {
            return { success: false, error: "no_write_relays" };
        }

        const assertSession = () => assertActiveSession(
            this.deps.authStateStore,
            currentPubkey,
        );

        if (!canRequestPostDeletion(params.post, currentPubkey)) {
            return { success: false, error: "deletion_request_not_allowed" };
        }

        const resolveSigner = () => resolveSessionSigner({
            auth,
            pubkey: currentPubkey,
            getCurrentAuth: () => this.deps.authStateStore.value,
            providers: {
                nip07: () => this.deps.window.nostr,
                nip46: (pubkey) => this.deps.getNip46SignerForSessionFn(pubkey),
                parentClient: () => this.deps.getParentClientSignerFn(),
                nosskey: (snapshot, isActive) => nosskeySignerForSession(this.deps.authStateStore, snapshot, isActive),
                getSecretKey: (pubkey) => readSessionSecretKey(this.deps.keyManager, pubkey),
                createSecretKeySigner: (secretKey) => this.deps.seckeySignerFn(secretKey),
            },
        });

        let signerResolution: SessionSignerResolution;
        if (auth.type === "nip46") {
            // The remote signer lookup can fail; report it as a deletion error.
            // resolveSessionSigner re-checks the NIP-46 session after the fetch.
            try {
                assertSession();
                signerResolution = await resolveSigner();
            } catch {
                this.deps.console.error("post_deletion_nip46_signer_failed", {
                    stage: 'resolve-signer',
                    reason: 'unexpected',
                });
                return { success: false, error: "post_error" };
            }
        } else {
            // Provider errors are thrown as they are; resolve them to a result
            // so callers never wait on a rejected deletion request.
            try {
                signerResolution = await resolveSigner();
            } catch (error) {
                const nosskeyFailure = nosskeyErrorMessage(error);
                if (nosskeyFailure) return { success: false, error: nosskeyFailure };
                this.deps.console.error("post_deletion_signer_failed", {
                    stage: 'resolve-signer',
                    reason: 'unexpected',
                });
                return { success: false, error: "post_error" };
            }
        }
        if (!signerResolution.ok) {
            return { success: false, error: signerResolution.error };
        }

        try {
            assertSession();
        } catch {
            return { success: false, error: "post_error" };
        }

        const rawStructure = params.post.rawEvent as NostrEvent;
        const candidateReference = isSignedNostrEvent(rawStructure)
            ? getSensitivePayloadReference(rawStructure)
            : null;
        // Full signature verification runs at most once and only when needed:
        // before publishing for a `c` payload reference, otherwise for the
        // local save after publishing.
        let targetVerifiedResult: boolean | undefined;
        const getVerifiedTargetEvent = (): NostrEvent | undefined => {
            if (targetVerifiedResult === undefined) {
                targetVerifiedResult = isFullyVerifiedEvent(params.post.rawEvent);
            }
            return targetVerifiedResult ? rawStructure : undefined;
        };

        let associatedPayload: AssociatedPayload | undefined;
        let sensitivePayloadOmitted = false;
        if (candidateReference) {
            const verifiedStructure = getVerifiedTargetEvent();
            if (verifiedStructure) {
                associatedPayload = await this.resolveAssociatedPayload(
                    params.post,
                    params.rxNostr,
                    verifiedStructure,
                    candidateReference,
                );
                sensitivePayloadOmitted = !associatedPayload;
            }
        }
        const deletionEvent = buildDeletionRequestEvent(
            params.post,
            Math.floor(this.deps.now() / 1000),
            associatedPayload?.id,
        );

        let signedEvent: NostrEvent;
        try {
            assertSession();
            const prepared = prepareSignedEventTemplate(deletionEvent);
            const signerResult = await signerResolution.signer.signEvent(prepared.signerTemplate);
            assertSession();
            signedEvent = validateSignedEventResult(
                prepared.expectedTemplate,
                signerResult,
                currentPubkey,
            );
            assertSession();
        } catch (error) {
            const nosskeyFailure = nosskeyErrorMessage(error);
            if (nosskeyFailure) return { success: false, error: nosskeyFailure };
            this.deps.console.error("post_deletion_sign_failed", {
                stage: 'sign-event',
                reason: 'unexpected',
            });
            return { success: false, error: "post_error" };
        }

        const verifiedDeletionEvent = attestFullyVerifiedPostHistoryRawEvent(
            signedEvent,
        );
        if (!verifiedDeletionEvent) {
            return { success: false, error: "post_error" };
        }

        const additionalWriteRelays = buildDeletionRelayUrls(
            params.post,
            this.deps.writeRelaysStore.value,
            associatedPayload,
        );

        let result: PostResult;
        try {
            assertSession();
            result = await this.createEventSender(params.rxNostr).sendEvent(
                verifiedDeletionEvent.event,
                {
                    targetRelays: additionalWriteRelays,
                    includeDefaultWriteRelays: true,
                },
            );
        } catch {
            this.deps.console.error("post_deletion_send_failed", {
                stage: 'publish',
                reason: 'unexpected',
            });
            return { success: false, error: "post_error" };
        }

        if (!result.success) {
            return result;
        }

        try {
            void Promise.resolve(this.deps.storeSignedEventsFn([verifiedDeletionEvent],
                () => isSameAuthSession(this.deps.authStateStore.value, auth) && auth.isAuthenticated)).catch(() => undefined);
        } catch { /* Local archival never changes external delivery. */ }

        const deletionEventId = verifiedDeletionEvent.event.id ?? result.eventId;
        if (!deletionEventId) {
            return { success: false, error: "post_error" };
        }

        const deletedAt = this.deps.now();

        try {
            await this.deps.postHistoryDeletionRequestsRepository.saveLocalDeletion({
                targetEvent: getVerifiedTargetEvent(),
                targetEventIds: deletionEvent.tags
                    .filter((tag) => tag[0] === "e")
                    .map((tag) => tag[1]!),
                deletionEvent: verifiedDeletionEvent.event,
                attestation: verifiedDeletionEvent.attestation,
                deletedAt,
                relayUrls: additionalWriteRelays,
            });
        } catch {
            this.deps.console.warn("post_history_local_deletion_save_failed", {
                stage: 'post-history',
                reason: 'unexpected',
            });
        }

        return {
            ...result,
            eventId: deletionEventId,
            deletionEventId,
            deletionEvent: verifiedDeletionEvent.event,
            deletionEventAttestation: verifiedDeletionEvent.attestation,
            deletedAt,
            ...(sensitivePayloadOmitted ? { sensitivePayloadOmitted: true } : {}),
        };
    }

    private createEventSender(rxNostr: RxNostr): Pick<PostEventSender, "sendEvent"> {
        return this.deps.eventSenderFactory
            ? this.deps.eventSenderFactory(rxNostr, this.deps.console)
            : new PostEventSender(rxNostr, this.deps.console);
    }

    private async resolveAssociatedPayload(
        post: PostHistoryRecord,
        rxNostr: RxNostr,
        structure: NostrEvent,
        reference: SensitivePayloadReference,
    ): Promise<AssociatedPayload | undefined> {
        if (structure.id !== post.eventId || structure.pubkey !== post.pubkeyHex) {
            return undefined;
        }
        let record;
        try {
            [record] = await this.deps.sensitivePayloadRepository.getByIds([reference.eventId]);
        } catch {
            return undefined;
        }
        if (record?.deletedAt !== undefined) return undefined;
        let linkAlreadyVerified = false;
        if (!record) {
            let expectedRevision: number;
            try {
                expectedRevision = await getPostHistoryLocalRevision(ehagakiDb, post.pubkeyHex);
            } catch {
                return undefined;
            }
            const task = this.deps.fetchPayloadFn(rxNostr, {
                eventId: reference.eventId,
                relayHints: RelayConfigUtils.sanitizeExternalRelayUrls([
                    ...(reference.relayHint ? [reference.relayHint] : []),
                    ...(post.acceptedRelays ?? []), ...(post.fetchedRelays ?? []), ...(post.relayHints ?? []),
                ]),
                relayConfig: relayConfigStore.value,
            });
            try {
                const fetched = await task.promise;
                if (!fetched.event || !verifySensitivePayloadLink(structure, fetched.event, reference.eventId)) return undefined;
                const fetchedRelays = RelayConfigUtils.sanitizeExternalRelayUrls(fetched.relayUrl ? [fetched.relayUrl] : []);
                try {
                    await this.deps.saveSensitivePayloadFn({
                        event: fetched.event,
                        fetchedRelays,
                        localWriteScope: {
                            ownerPubkeyHex: post.pubkeyHex,
                            expectedRevision,
                            isActive: () => true,
                        },
                    });
                } catch {
                    this.deps.console.warn("sensitive_payload_cache_save_failed", { stage: "deletion", reason: "storage" });
                }
                [record] = await this.deps.sensitivePayloadRepository.getByIds([reference.eventId]);
                if (record?.deletedAt !== undefined) return undefined;
                // A cache failure must not turn an unverified c pointer into a deletion target.
                if (!record) return { id: fetched.event.id, fetchedRelays };
                linkAlreadyVerified = isSameSignedNostrEvent(record.rawEvent, fetched.event);
            } catch {
                return undefined;
            } finally {
                task.cancel();
            }
        }
        const payload = record.rawEvent as NostrEvent;
        if (!linkAlreadyVerified && !verifySensitivePayloadLink(structure, payload, reference.eventId)) return undefined;
        return {
            id: reference.eventId,
            acceptedRelays: record.acceptedRelays,
            fetchedRelays: record.fetchedRelays,
        };
    }
}

export const postDeletionService = new PostDeletionService({
    storeSignedEventsFn: (inputs, isActive) => postHistoryLocalRelayService.storeSignedEventsBestEffort(inputs, isActive),
});
