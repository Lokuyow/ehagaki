import { seckeySigner } from "@rx-nostr/crypto";
import type { SignedEvent, UnsignedEvent, ZapSigner } from "anyzap";
import type { EventTemplate } from "nostr-tools";
import { isSameAuthSession } from "keytten-core/sessionLiveness";
import { readSessionSecretKey } from "keytten-core/sessionSecretKey";
import { resolveSessionSigner } from "keytten-core/sessionSigner";
import {
    prepareSignedEventTemplate,
    validateSignedEventResult,
} from "keytten-core/signedEventResult";
import { authState } from "../stores/authStore.svelte";
import { keyManager } from "./appAuthSession";
import { nip46Service } from "./appNip46Service";
import { canUseNosskey, nosskeySignerForSession } from "./nosskeyBridge.svelte";
import { parentClientAuthService } from "./parentClientAuthService";
import type { AuthState, KeyManagerInterface } from "./types";

const HEX_PUBKEY_PATTERN = /^[0-9a-f]{64}$/i;

interface SignerCandidate {
    getPublicKey?: () => Promise<string>;
    signEvent?: (event: EventTemplate) => Promise<unknown>;
}

export interface AnyzapSignerDeps {
    authStateStore?: { value: AuthState };
    keyManager?: KeyManagerInterface;
    canUseNosskey?: () => boolean;
    getNip07Signer?: () => SignerCandidate | null | undefined;
    getNip46Signer?: (pubkey: string) => Promise<SignerCandidate | null | undefined>;
    getParentClientSigner?: () => SignerCandidate | null | undefined;
    seckeySignerFn?: (key: string) => SignerCandidate;
}

/**
 * Adapts eHagaki's active login session to an anyzap `ZapSigner`.
 * Returns `undefined` when anonymous / NIP-07 fallback should be used.
 */
export function createAnyzapSigner(
    auth: AuthState,
    rawDeps: AnyzapSignerDeps = {},
): ZapSigner | undefined {
    const deps = {
        authStateStore: rawDeps.authStateStore ?? authState,
        keyManager: rawDeps.keyManager ?? keyManager,
        canUseNosskey: rawDeps.canUseNosskey ?? canUseNosskey,
        getNip07Signer:
            rawDeps.getNip07Signer ??
            (() => (typeof window !== "undefined" ? window.nostr : null)),
        getNip46Signer:
            rawDeps.getNip46Signer ??
            ((pubkey: string) => nip46Service.getSignerForSession(pubkey)),
        getParentClientSigner:
            rawDeps.getParentClientSigner ??
            (() => parentClientAuthService.getSigner()),
        seckeySignerFn: rawDeps.seckeySignerFn ?? seckeySigner,
    };

    if (!auth.isAuthenticated || auth.type === "none" || auth.type === "npub") {
        return undefined;
    }
    if (!HEX_PUBKEY_PATTERN.test(auth.pubkey)) {
        return undefined;
    }
    if (auth.type === "nosskey" && !deps.canUseNosskey()) {
        return undefined;
    }
    if (auth.type === "nsec" && !readSessionSecretKey(deps.keyManager, auth.pubkey)) {
        return undefined;
    }

    const sessionPubkey = auth.pubkey;
    const pubkey = sessionPubkey.toLowerCase();
    const isCurrent = () => {
        const live = deps.authStateStore.value;
        return (
            isSameAuthSession(live, auth) &&
            live.isAuthenticated &&
            live.pubkey.toLowerCase() === pubkey
        );
    };
    const assertCurrent = () => {
        if (!isCurrent()) {
            throw new Error("Auth session changed while signing zap request");
        }
    };

    return {
        pubkey,
        async signEvent(event: UnsignedEvent): Promise<SignedEvent> {
            if (event.kind !== 9734) {
                throw new Error("Only kind 9734 zap requests can be signed");
            }
            assertCurrent();

            const resolving = resolveSessionSigner({
                auth,
                pubkey: sessionPubkey,
                isActive: isCurrent,
                getCurrentAuth: () => deps.authStateStore.value,
                providers: {
                    nip07: deps.getNip07Signer,
                    nip46: deps.getNip46Signer,
                    parentClient: deps.getParentClientSigner,
                    nosskey: (snapshot, isActive) =>
                        nosskeySignerForSession(
                            deps.authStateStore,
                            snapshot,
                            isActive,
                        ),
                    getSecretKey: (owner) => readSessionSecretKey(deps.keyManager, owner),
                    createSecretKeySigner: deps.seckeySignerFn,
                },
            });

            const resolution = resolving instanceof Promise ? await resolving : resolving;
            assertCurrent();
            if (!resolution.ok) {
                throw new Error(`Signer unavailable: ${resolution.error}`);
            }

            const prepared = prepareSignedEventTemplate({
                kind: event.kind,
                created_at: event.created_at,
                tags: event.tags,
                content: event.content,
            });
            const signed = await resolution.signer.signEvent(prepared.signerTemplate);
            assertCurrent();

            return validateSignedEventResult(
                prepared.expectedTemplate,
                signed,
                sessionPubkey,
            ) as SignedEvent;
        },
    };
}
