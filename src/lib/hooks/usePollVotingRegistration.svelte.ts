import { setPollVoting, type PollVoteRequest } from "../pollResults";
import type { NostrEvent } from "../types";
import { authState } from "../../stores/authStore.svelte";

export interface PollVoteSubmitter {
    votePoll(request: PollVoteRequest): Promise<{ success: boolean; error?: string; event?: NostrEvent }>;
}

/**
 * 署名できるログイン中だけ、プレビューからアンケートに投票できるようにする。
 * pubkey と送信先（composer）が変わらない authState の更新では再登録・通知しない。
 */
export function usePollVotingRegistration(getComposer: () => PollVoteSubmitter | null): void {
    const votingPubkey = $derived(
        authState.value.isAuthenticated && authState.value.type !== "npub"
            ? authState.value.pubkey
            : "",
    );

    $effect(() => {
        const composer = getComposer();
        const pubkey = votingPubkey;
        if (!composer || !pubkey) {
            setPollVoting(null);
            return;
        }
        setPollVoting({ pubkey, submit: (request) => composer.votePoll(request) });
    });

    $effect(() => () => setPollVoting(null));
}
