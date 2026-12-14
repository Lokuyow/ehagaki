// NIP-88 アンケート添付状態（投稿 1 件ごとにリセット）

import type { PollOption, PollType } from "../lib/tags/pollTags";

export interface PollDraft {
    options: PollOption[];
    pollType: PollType;
    /** 投稿時刻からの締切秒数。null は締切なし。 */
    durationSeconds: number | null;
}

export interface PollStoreLike {
    readonly value: PollDraft | null;
    reset(): void;
}

let sveltePollDraft = $state<PollDraft | null>(null);

export const pollStore = {
    get value(): PollDraft | null { return sveltePollDraft; },
    get attached(): boolean { return sveltePollDraft !== null; },
    set: (draft: PollDraft) => {
        sveltePollDraft = {
            options: draft.options.map((option) => ({ ...option })),
            pollType: draft.pollType,
            durationSeconds: draft.durationSeconds,
        };
    },
    reset: () => { sveltePollDraft = null; },
};
