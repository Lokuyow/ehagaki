import { setPollVoting, type PollVoting } from "../pollResults";
import { authState } from "../../stores/authStore.svelte";

/** 投票を送る側（App では PostComponent） */
export interface PollVoteSubmitter {
    votePoll: PollVoting["submit"];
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

    // 再実行のたびに解除すると null を挟んで通知が 2 回になるので、解除は破棄のときだけにする
    $effect(() => () => setPollVoting(null));
}
