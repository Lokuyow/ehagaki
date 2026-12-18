import { RelayConfigUtils } from "./relayConfigUtils";
import type { RelayProfileService } from "./relayProfileService";
import type {
    ProfileData,
    ReplyQuoteComposerState,
    ReplyQuoteState,
    ReplyQuoteUpdateTarget,
} from "./types";
import {
    isZapReceiptKind,
    parseZapReceipt,
    resolveEventDisplayProfileRelayHints,
    resolveReplyQuoteDisplayAuthorPubkey,
} from "./zap/zapReceipt";

interface ReplyQuoteProfileTarget {
    key: string;
    presentation: ProfilePresentation;
    requiresProfileSyncPresentation: boolean;
    applyProfile: (profile: ProfilePresentation) => void;
    ownerToken: symbol;
}

interface ProfilePresentation {
    displayName: string | null;
    picture: string | null;
}

interface DesiredProfileSync {
    pubkey: string;
    relayHints: string[];
    targets: Map<string, ReplyQuoteProfileTarget>;
}

interface ActiveProfileSync extends DesiredProfileSync {
    unsubscribe: () => void;
    lastProfile: ProfileData | null;
    disposed: boolean;
    requestRevision: number;
    nullRetryUsed: boolean;
}

export interface ReplyQuoteProfileSyncDependencies {
    relayProfileService: Pick<
        RelayProfileService,
        "fetchProfileRealtime" | "subscribeProfile"
    >;
    updateAuthorProfile: (
        target: ReplyQuoteUpdateTarget,
        pubkey: string,
        profile: {
            displayName: string | null;
            picture: string | null;
        },
    ) => void;
    updateReplyNotificationRecipientProfile: (
        target: ReplyQuoteUpdateTarget,
        pubkey: string,
        profile: {
            displayName: string | null;
            picture: string | null;
        },
    ) => void;
    logger?: Pick<Console, "error">;
}

export interface ReplyQuoteProfileSyncController {
    sync(state: ReplyQuoteComposerState): void;
    dispose(): void;
}

function toProfilePresentation(profile: ProfileData): ProfilePresentation {
    return {
        displayName: profile.displayName.trim() || profile.name.trim() || null,
        picture: profile.picture.trim() || null,
    };
}

function areProfilePresentationsEqual(
    left: ProfilePresentation,
    right: ProfilePresentation,
): boolean {
    return left.displayName === right.displayName
        && left.picture === right.picture;
}

function appendReferenceTargets(
    desiredByPubkey: Map<string, DesiredProfileSync>,
    reference: ReplyQuoteState,
    deps: ReplyQuoteProfileSyncDependencies,
): void {
    if (!reference.ownerToken) return;
    const updateTarget: ReplyQuoteUpdateTarget = {
        eventId: reference.eventId,
        mode: reference.mode,
        ownerToken: reference.ownerToken,
    };
    const appendTarget = (
        pubkey: string,
        target: ReplyQuoteProfileTarget,
        relayHints: readonly string[] = reference.relayHints,
    ) => {
        if (!pubkey) {
            return;
        }

        const current = desiredByPubkey.get(pubkey) ?? {
            pubkey,
            relayHints: [],
            targets: new Map<string, ReplyQuoteProfileTarget>(),
        };
        current.relayHints = RelayConfigUtils.sanitizeExternalRelayUrls([
            ...current.relayHints,
            ...relayHints,
        ], {
            limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT,
        });
        current.targets.set(target.key, target);
        desiredByPubkey.set(pubkey, current);
    };

    const displayAuthorPubkey = resolveReplyQuoteDisplayAuthorPubkey(reference);
    const authorRelayHints = resolveEventDisplayProfileRelayHints(
        reference.referencedEvent,
        reference.relayHints,
    );
    if (displayAuthorPubkey) {
        appendTarget(displayAuthorPubkey, {
            key: `${reference.mode}:author:${reference.eventId}:${displayAuthorPubkey}`,
            presentation: {
                displayName: reference.authorDisplayName,
                picture: reference.authorPicture,
            },
            requiresProfileSyncPresentation:
                reference.authorPreviewPresentationSource !== 'profile-sync',
            ownerToken: reference.ownerToken,
            applyProfile: (profile) => {
                deps.updateAuthorProfile(
                    updateTarget,
                    displayAuthorPubkey,
                    profile,
                );
            },
        }, authorRelayHints);
    }

    if (isZapReceiptKind(reference.referencedEvent?.kind)) {
        const parsedZap = parseZapReceipt(reference.referencedEvent);
        if (parsedZap) {
            appendTarget(parsedZap.recipientPubkey, {
                key: `${reference.mode}:zap-recipient:${reference.eventId}:${parsedZap.recipientPubkey}`,
                presentation: { displayName: null, picture: null },
                requiresProfileSyncPresentation: false,
                ownerToken: reference.ownerToken,
                applyProfile: () => undefined,
            }, authorRelayHints);
        }
    }

    for (const recipient of reference.replyNotificationRecipients ?? []) {
        appendTarget(recipient.pubkey, {
            key: `${reference.mode}:recipient:${reference.eventId}:${recipient.pubkey}`,
            presentation: {
                displayName: recipient.displayName,
                picture: recipient.picture,
            },
            requiresProfileSyncPresentation: false,
            ownerToken: reference.ownerToken,
            applyProfile: (profile) => {
                deps.updateReplyNotificationRecipientProfile(
                    updateTarget,
                    recipient.pubkey,
                    profile,
                );
            },
        });
    }
}

function collectDesiredProfileSyncs(
    state: ReplyQuoteComposerState,
    deps: ReplyQuoteProfileSyncDependencies,
): Map<string, DesiredProfileSync> {
    const desiredByPubkey = new Map<string, DesiredProfileSync>();
    if (state.reply) {
        appendReferenceTargets(desiredByPubkey, state.reply, deps);
    }
    for (const quote of state.quotes) {
        appendReferenceTargets(desiredByPubkey, quote, deps);
    }
    return desiredByPubkey;
}

export function createReplyQuoteProfileSyncController(
    deps: ReplyQuoteProfileSyncDependencies,
): ReplyQuoteProfileSyncController {
    const logger = deps.logger ?? console;
    const activeByPubkey = new Map<string, ActiveProfileSync>();

    const applyProfile = (active: ActiveProfileSync, profile: ProfileData | null) => {
        if (active.disposed || !profile) {
            return;
        }

        active.lastProfile = profile;
        const presentation = toProfilePresentation(profile);

        for (const target of active.targets.values()) {
            if (
                areProfilePresentationsEqual(target.presentation, presentation)
                && !target.requiresProfileSyncPresentation
            ) {
                continue;
            }
            target.presentation = presentation;
            target.requiresProfileSyncPresentation = false;
            target.applyProfile(presentation);
        }
    };

    const requestProfile = (active: ActiveProfileSync) => {
        const requestRevision = ++active.requestRevision;
        void deps.relayProfileService.fetchProfileRealtime(active.pubkey, {
            additionalRelays: active.relayHints,
        }).then((profile) => {
            if (
                activeByPubkey.get(active.pubkey) !== active
                || active.requestRevision !== requestRevision
            ) {
                return;
            }

            if (profile === null && !active.nullRetryUsed) {
                active.nullRetryUsed = true;
                requestProfile(active);
                return;
            }

            applyProfile(active, profile);
        }).catch((error) => {
            logger.error("返信・引用プロフィールの取得に失敗:", error);
        });
    };

    const sync = (state: ReplyQuoteComposerState) => {
        const desiredByPubkey = collectDesiredProfileSyncs(state, deps);

        for (const [pubkey, active] of activeByPubkey.entries()) {
            if (desiredByPubkey.has(pubkey)) {
                continue;
            }
            active.disposed = true;
            active.unsubscribe();
            activeByPubkey.delete(pubkey);
        }

        for (const [pubkey, desired] of desiredByPubkey.entries()) {
            const current = activeByPubkey.get(pubkey);
            const ownerChanged = current
                ? [...desired.targets.entries()].some(
                    ([key, target]) =>
                        current.targets.get(key)?.ownerToken !== target.ownerToken,
                )
                : false;
            if (current && !ownerChanged) {
                const previousRelayHints = current.relayHints.join("\n");
                current.relayHints = desired.relayHints;
                current.targets = desired.targets;
                if (current.lastProfile) {
                    applyProfile(current, current.lastProfile);
                }
                if (previousRelayHints !== current.relayHints.join("\n")) {
                    requestProfile(current);
                }
                continue;
            }
            if (current) {
                current.disposed = true;
                current.unsubscribe();
                activeByPubkey.delete(pubkey);
            }

            const active: ActiveProfileSync = {
                ...desired,
                unsubscribe: () => undefined,
                lastProfile: null,
                disposed: false,
                requestRevision: 0,
                nullRetryUsed: false,
            };
            activeByPubkey.set(pubkey, active);
            active.unsubscribe = deps.relayProfileService.subscribeProfile(
                pubkey,
                (profile) => applyProfile(active, profile),
            );
            requestProfile(active);
        }
    };

    const dispose = () => {
        for (const active of activeByPubkey.values()) {
            active.disposed = true;
            active.unsubscribe();
        }
        activeByPubkey.clear();
    };

    return { sync, dispose };
}
