import { seckeySigner } from "@rx-nostr/crypto";
import type { Authenticator } from "rx-nostr";
import { keyManager } from "./appAuthSession";
import { readSessionSecretKey } from "@ehagaki/nostr-login-core/sessionSecretKey";
import { nip46Service } from "./appNip46Service";
import { nosskeySignerForSession } from "./nosskeyBridge.svelte";
import {
    createNip42Authenticator,
    NostrAuthService,
    type Nip42AuthenticatorOptions,
    type NostrAuthContext,
    type NostrAuthOperation,
} from "./nostrAuthService";
import { parentClientAuthService } from "./parentClientAuthService";
import { authState } from "../stores/authStore.svelte";

/** Binds upload and relay authorization to eHagaki's session and services. */
export const appNostrAuthContext: NostrAuthContext = {
    authState,
    signerProviders: {
        nip07: () => window.nostr,
        nip46: (pubkey) => nip46Service.getSignerForSession(pubkey),
        parentClient: () => parentClientAuthService.getSigner(),
        nosskey: (snapshot, isActive) => nosskeySignerForSession(authState, snapshot, isActive),
        getSecretKey: (pubkey) => readSessionSecretKey(keyManager, pubkey),
        createSecretKeySigner: seckeySigner,
    },
};

export function createAppNostrAuthService(operation?: NostrAuthOperation): NostrAuthService {
    return new NostrAuthService(appNostrAuthContext, operation);
}

export function createAppNip42Authenticator(
    sessionPubkey: string,
    options?: Nip42AuthenticatorOptions,
): (boundRelayUrl: string) => Authenticator {
    return createNip42Authenticator(appNostrAuthContext, sessionPubkey, options);
}
