import type { Event } from "nostr-tools";
import type { SimplePool } from "nostr-tools/pool";
import type { LoginClient } from "./loginClient";

/** What Host-owned Composer Lite hands to `submit` (see docs/WEB_COMPONENT.md). */
export interface ComposerOutput {
    content: string;
    tags: string[][];
    /** The reply, quote and channel the composer was given. This example ignores it. */
    context: unknown;
}

interface HostOwnedComposerElement extends HTMLElement {
    assetBase: string;
    configureHostOwned(options: {
        submit(output: ComposerOutput, options: { signal: AbortSignal }): Promise<{ eventId: string }>;
    }): void;
    whenReady(): Promise<void>;
}

/** Signs a kind 1 note for the session's account and sends it to the relays. */
export async function publishNote(
    client: LoginClient,
    pool: Pick<SimplePool, "publish">,
    relays: string[],
    output: ComposerOutput,
    signal?: AbortSignal,
): Promise<Event> {
    if (!client.session.value.isAuthenticated) throw new Error("not_signed_in");
    const auth = client.createAuthService(signal);
    const signer = await auth.getEventSigner(client.session.value.pubkey);
    const event = await signer.signEvent({
        kind: 1,
        content: output.content,
        tags: output.tags,
        created_at: Math.floor(Date.now() / 1000),
    });
    const results = await Promise.allSettled(pool.publish(relays, event));
    if (!results.some((result) => result.status === "fulfilled")) throw new Error("publish_failed");
    return event;
}

/**
 * Loads the Lite distribution from `liteBase` (a URL ending in `/`) and
 * mounts one composer whose submit calls `onSubmit`.
 */
export async function mountComposer(
    container: HTMLElement,
    liteBase: URL,
    onSubmit: (output: ComposerOutput, signal: AbortSignal) => Promise<Event>,
): Promise<HostOwnedComposerElement> {
    await import(/* @vite-ignore */ new URL("ehagaki-composer.js", liteBase).href);
    const composer = document.createElement("ehagaki-composer") as HostOwnedComposerElement;
    composer.assetBase = liteBase.href;
    composer.configureHostOwned({
        async submit(output, { signal }) {
            const event = await onSubmit(output, signal);
            return { eventId: event.id };
        },
    });
    container.append(composer);
    await composer.whenReady();
    return composer;
}
