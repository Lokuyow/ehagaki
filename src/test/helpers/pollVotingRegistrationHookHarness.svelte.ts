import {
    usePollVotingRegistration,
    type PollVoteSubmitter,
} from "../../lib/hooks/usePollVotingRegistration.svelte";

export function createPollVotingRegistrationHookHarness(initialComposer: PollVoteSubmitter | null = null) {
    let composer = $state<PollVoteSubmitter | null>(initialComposer);
    const dispose = $effect.root(() => {
        usePollVotingRegistration(() => composer);
    });

    return {
        setComposer(next: PollVoteSubmitter | null) {
            composer = next;
        },
        dispose,
    };
}
