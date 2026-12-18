import { untrack } from 'svelte';
import type { RelayProfileService } from '../relayProfileService';
import type { ProfileData } from '../types';
import type { ReactionComposerState } from '../../stores/reactionComposerStore.svelte';
import {
    isZapReceiptKind,
    parseZapReceipt,
    resolveEventDisplayAuthorPubkey,
    resolveEventDisplayProfileRelayHints,
} from '../zap/zapReceipt';

export type ReactionTargetProfileService = Pick<RelayProfileService, 'fetchProfileRealtime' | 'subscribeProfile'>;

export function useReactionTargetProfile(params: {
    getTarget: () => ReactionComposerState;
    getProfileService: () => ReactionTargetProfileService | undefined;
}) {
    let profile = $state.raw<ProfileData | null>(null);
    let owner = $state<symbol | null>(null);
    $effect(() => {
        const target = params.getTarget();
        const service = params.getProfileService();
        owner = target.ownerToken;
        profile = null;
        if (!service) return;
        const displayAuthorPubkey = resolveEventDisplayAuthorPubkey(target.event);
        if (!displayAuthorPubkey) return;
        const additionalRelays = resolveEventDisplayProfileRelayHints(target.event, target.relayHints);
        let active = true;
        const apply = (next: ProfileData | null) => {
            if (active && next && params.getTarget().ownerToken === target.ownerToken
                && params.getProfileService() === service) profile = next;
        };
        const unsubscribe = untrack(() => service.subscribeProfile(displayAuthorPubkey, apply));
        untrack(() => {
            void service.fetchProfileRealtime(displayAuthorPubkey, { additionalRelays }).then(apply).catch(() => undefined);
            if (isZapReceiptKind(target.event.kind)) {
                const parsedZap = parseZapReceipt(target.event);
                if (parsedZap) {
                    void service.fetchProfileRealtime(parsedZap.recipientPubkey, { additionalRelays }).catch(() => undefined);
                }
            }
        });
        return () => { active = false; unsubscribe(); };
    });
    return { get profile() { return params.getTarget().ownerToken === owner ? profile : null; } };
}
