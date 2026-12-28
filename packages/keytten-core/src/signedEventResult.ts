import { getEventHash, validateEvent, verifyEvent, type Event, type EventTemplate, type VerifiedEvent } from "nostr-tools";

type SignerEventTemplate = EventTemplate & Record<string, unknown>;

export type SignedEventErrorCode =
    /** What was to be signed is not an event. */
    | "invalid_event"
    /** The signer gave back something else than the event that was asked for, signed. */
    | "invalid_result"
    /** The signer signed the event with another account's key. */
    | "identity_mismatch";

export class SignedEventError extends Error {
    constructor(readonly code: SignedEventErrorCode) {
        super("Invalid signed event result");
        this.name = "SignedEventError";
    }
}

function cloneTags(tags: unknown, code: SignedEventErrorCode): string[][] {
    if (!Array.isArray(tags)) {
        throw new SignedEventError(code);
    }

    return tags.map((tag) => {
        if (!Array.isArray(tag) || !tag.every((value) => typeof value === "string")) {
            throw new SignedEventError(code);
        }
        return [...tag];
    });
}

function tagsEqual(left: string[][], right: string[][]): boolean {
    return left.length === right.length
        && left.every((tag, tagIndex) => (
            tag.length === right[tagIndex]?.length
            && tag.every((value, valueIndex) => value === right[tagIndex][valueIndex])
        ));
}

function snapshotEventTemplate(template: unknown): EventTemplate {
    if (!template || typeof template !== "object") {
        throw new SignedEventError("invalid_event");
    }

    const source = template as Record<string, unknown>;
    if (typeof source.kind !== "number"
        || typeof source.content !== "string"
        || typeof source.created_at !== "number") {
        throw new SignedEventError("invalid_event");
    }

    return {
        kind: source.kind,
        content: source.content,
        created_at: source.created_at,
        tags: cloneTags(source.tags, "invalid_event"),
    };
}

function cloneSignerEventTemplate(template: unknown): SignerEventTemplate {
    const signingFields = snapshotEventTemplate(template);
    return {
        ...(template as Record<string, unknown>),
        ...signingFields,
    } as SignerEventTemplate;
}

/**
 * Captures the caller's requested signing fields before an external signer can
 * mutate them, and provides the signer with a separate mutable copy.
 */
export function prepareSignedEventTemplate(template: unknown): {
    expectedTemplate: EventTemplate;
    signerTemplate: SignerEventTemplate;
} {
    return {
        expectedTemplate: snapshotEventTemplate(template),
        signerTemplate: cloneSignerEventTemplate(template),
    };
}

/**
 * Verifies that a signer returned the exact Nostr signing fields requested by
 * the caller, signed by the active operation's expected public key.
 */
export function validateSignedEventResult(
    template: unknown,
    signedEvent: unknown,
    expectedPubkey: string,
): VerifiedEvent {
    if (!signedEvent || typeof signedEvent !== "object"
        || typeof expectedPubkey !== "string" || !expectedPubkey) {
        throw new SignedEventError("invalid_result");
    }

    const requested = snapshotEventTemplate(template);
    const returned = signedEvent as Record<string, unknown>;
    const returnedTags = cloneTags(returned.tags, "invalid_result");
    const snapshot = {
        id: returned.id,
        pubkey: returned.pubkey,
        created_at: returned.created_at,
        kind: returned.kind,
        tags: returnedTags,
        content: returned.content,
        sig: returned.sig,
    } as Event;

    try {
        if (!validateEvent(snapshot)
            || snapshot.id !== getEventHash(snapshot)
            || !verifyEvent(snapshot)
            || snapshot.kind !== requested.kind
            || snapshot.content !== requested.content
            || snapshot.created_at !== requested.created_at
            || !tagsEqual(returnedTags, requested.tags)) {
            throw new SignedEventError("invalid_result");
        }
    } catch {
        throw new SignedEventError("invalid_result");
    }
    if (snapshot.pubkey !== expectedPubkey) throw new SignedEventError("identity_mismatch");

    return snapshot;
}
