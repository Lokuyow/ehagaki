<script lang="ts">
    import { _, locale } from "svelte-i18n";
    import type { PollSummaryData } from "../lib/pollQuote";
    import { untrack } from "svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import { inViewportAction } from "../lib/hooks/inViewportAction.svelte";
    import {
        canLoadPollResults,
        getPollVoterProfileSource,
        getPollVoting,
        loadPollResults,
        onPollResultsChange,
        recordPollVote,
        type PollResults,
    } from "../lib/pollResults";
    import { profileMentionLabel, shortenProfileMentionLabel } from "../lib/profileMention";
    import { buildProfileExternalClientUrl } from "../lib/postHistoryExternalClient";
    import { subscribePollDeadline } from "../lib/pollDeadlineClock";
    import { formatPollDeadline } from "../lib/pollDeadlineFormat";
    import { settingsStore } from "../stores/settingsStore.svelte";

    /** 選択肢ごとに並べる投票者の上限（超えた分は「+N」） */
    const VOTERS_PER_OPTION_LIMIT = 20;

    /**
     * アンケート（NIP-88 kind 1068）の選択肢と、回答形式・締め切りの行。
     * エディター内の引用カードと、履歴・通知・宛先指定などの投稿プレビューで共通に使う。
     * 文字サイズは親に合わせる（em 指定）。pollId があれば回答（kind 1018）を集計し、
     * 締め切り前は途中経過、締め切り後は結果として票数を出す。「投票者」で選択肢ごとの投票者も出す。
     * allowVote のとき、署名できるログイン中なら締め切り前のアンケートに投票（kind 1018）できる。
     */
    interface Props {
        poll: PollSummaryData;
        /** アンケートのイベント ID。無ければ集計しない */
        pollId?: string | null;
        /** 回答の取得先（アンケートの relay タグや nevent のヒント） */
        relays?: string[];
        /** 選択肢を選んで投票できるようにする（共通の投稿プレビュー）。エディターのカードでは使わない */
        allowVote?: boolean;
        /** スクロールコンテナ（指定時はこの要素を IntersectionObserver の root にする） */
        scrollRoot?: HTMLElement | null;
    }

    let { poll, pollId = null, relays = [], allowVote = false, scrollRoot = null }: Props = $props();

    let results = $state<PollResults | null>(null);
    let loading = $state(false);
    // jsdom など IntersectionObserver が無い環境では即時に読み込む（既存テスト互換）
    let hasEnteredView = $state(typeof IntersectionObserver === "undefined");

    // 中身が変わったときだけ読み直す（親がモデルを作り直しても、同じ値なら読み直さない）
    let optionKey = $derived(poll.options.map((option) => option.id).join(","));
    let relayKey = $derived(relays.join(","));
    let endsAt = $derived(poll.endsAt);
    let pollType = $derived(poll.pollType);

    // 取得関数の変更やこのアンケートへの投票で読み直し、投票の登録変更では voting だけ更新する
    let reloadVersion = $state(0);
    let voting = $state(getPollVoting());
    $effect(() => {
        // 初期化から購読までの間に登録が変わっていても取りこぼさない
        voting = getPollVoting();
        return onPollResultsChange((change) => {
            if (change.type === "voting") {
                voting = getPollVoting();
                return;
            }
            if (change.type === "fetcher" || change.pollId === pollId) {
                reloadVersion += 1;
            }
        });
    });

    let loadedKey = "";
    $effect(() => {
        void reloadVersion;
        const id = pollId;
        const target = { pollId: id ?? "", relays: relayKey ? relayKey.split(",") : [],
            endsAt, pollType, optionIds: optionKey ? optionKey.split(",") : [] };
        // 同じアンケートの読み直し（投票の後など）では、読み終わるまで今の集計を出したままにする
        const key = `${target.pollId}|${optionKey}|${endsAt ?? ""}|${pollType}`;
        if (key !== loadedKey) results = null;
        loadedKey = key;
        if (!hasEnteredView || !id || target.optionIds.length === 0 || !canLoadPollResults()) return;
        const controller = new AbortController();
        loading = true;
        void loadPollResults(target, { signal: controller.signal }).then((next) => {
            if (controller.signal.aborted) return;
            results = next;
            loading = false;
        });
        return () => {
            controller.abort();
            loading = false;
        };
    });

    let showVoters = $state(false);
    const voterProfiles = getPollVoterProfileSource();
    const externalClient = $derived({
        client: settingsStore.externalNostrClient,
        customUrlTemplate: settingsStore.externalNostrClientCustomUrl,
    });

    function shownVoters(optionId: string): string[] {
        return (results?.votersByOption[optionId] ?? []).slice(0, VOTERS_PER_OPTION_LIMIT);
    }

    let shownVoterPubkeys = $derived.by(() => {
        if (!showVoters || !results) return "";
        const pubkeys = new Set(poll.options.flatMap((option) => shownVoters(option.id)));
        return [...pubkeys].sort().join(",");
    });

    // 投票者を開いたときだけ、表示する人のプロフィールを読み込む
    $effect(() => {
        if (!shownVoterPubkeys || !voterProfiles) return;
        const pubkeys = shownVoterPubkeys.split(",");
        untrack(() => voterProfiles.load(pubkeys.map((pubkey) => ({ pubkey, relayHints: [] }))));
    });

    // 開いている間に締め切りを過ぎたら、その時刻に「結果」表示へ切り替えて投票できなくする
    let now = $state(Date.now());
    $effect(() => {
        if (endsAt === null || endsAt * 1000 <= now) return;
        return subscribePollDeadline(endsAt * 1000, () => {
            now = Date.now();
        });
    });
    function hasDeadlinePassed(): boolean {
        return poll.endsAt !== null && poll.endsAt * 1000 <= Date.now();
    }

    let isEnded = $derived(poll.endsAt !== null && poll.endsAt * 1000 <= now);
    // 割合は投票した人に対する割合（複数選択では合計が 100% を超えることがある）
    function percentOf(optionId: string): number {
        if (!results || results.voters === 0) return 0;
        return Math.round(((results.counts[optionId] ?? 0) / results.voters) * 100);
    }

    let isMultiple = $derived(poll.pollType === "multiplechoice");

    // --- 投票 ---
    let canVote = $derived(allowVote && !!voting && !!pollId && !isEnded && poll.options.length > 0);
    /** 自分がいま投票している選択肢（集計から） */
    let myChoices = $derived.by(() => {
        const pubkey = voting?.pubkey;
        if (!results || !pubkey) return [] as string[];
        return poll.options.flatMap((option) =>
            results!.votersByOption[option.id]?.includes(pubkey) ? [option.id] : []);
    });
    let hasVoted = $derived(myChoices.length > 0);
    let selected = $state<string[]>([]);
    let selectionEdited = $state(false);
    let voteStatus = $state<"idle" | "sending" | "done" | "error">("idle");
    let voteError = $state<string | null>(null);

    // アカウントが変わったら、前のアカウントで選んだ内容や送信結果を持ち越さない
    let voterPubkey = $derived(voting?.pubkey ?? null);
    $effect(() => {
        void voterPubkey;
        untrack(() => {
            selectionEdited = false;
            voteStatus = "idle";
            voteError = null;
        });
    });

    /** 送信できなかった理由のうち、利用者が対処できるものだけ個別に伝える */
    function voteErrorKey(error: string | undefined): string {
        if (error === "no_write_relays") return "poll.vote.error_no_write_relays";
        if (error === "nostr_sign_event_not_supported") return "poll.vote.error_sign_unsupported";
        // 送る直前に締め切りを過ぎると、投票イベントの組み立てが拒否する
        if (error === "poll_vote_invalid" && hasDeadlinePassed()) return "poll.vote.error_ended";
        return "poll.vote.failed";
    }

    // 自分で選び直していない間は、集計にある自分の投票を選択状態にする
    $effect(() => {
        const choices = myChoices;
        if (!untrack(() => selectionEdited)) selected = [...choices];
    });

    function toggleOption(event: MouseEvent, optionId: string): void {
        event.preventDefault();
        event.stopPropagation();
        if (!canVote || voteStatus === "sending") return;
        selected = isMultiple
            ? (selected.includes(optionId) ? selected.filter((id) => id !== optionId) : [...selected, optionId])
            : [optionId];
        selectionEdited = true;
        voteStatus = "idle";
        voteError = null;
    }

    let isSameAsMyVote = $derived(selected.length === myChoices.length && selected.every((id) => myChoices.includes(id)));
    let canSubmit = $derived(canVote && voteStatus !== "sending" && selected.length > 0 && !(hasVoted && isSameAsMyVote));

    async function submitVote(event: MouseEvent): Promise<void> {
        event.preventDefault();
        event.stopPropagation();
        const current = voting;
        if (!canSubmit || !current || !pollId) return;
        if (hasDeadlinePassed()) {
            now = Date.now();
            voteStatus = "error";
            voteError = "poll.vote.error_ended";
            return;
        }
        voteStatus = "sending";
        voteError = null;
        // 送信中にアカウントが変わったら、結果は新しいアカウントの表示に出さない
        const isSameVoter = () => voting?.pubkey === current.pubkey;
        try {
            const result = await current.submit({
                pollId,
                pollType: poll.pollType,
                optionIds: poll.options.map((option) => option.id),
                responses: [...selected],
                endsAt: poll.endsAt,
                relays: [...relays],
            });
            // 送れた投票は、表示中のアカウントに関係なく集計へ反映する
            if (result.success && result.event) recordPollVote(result.event);
            if (!isSameVoter()) return;
            if (!result.success) {
                voteStatus = "error";
                voteError = voteErrorKey(result.error);
                if (voteError === "poll.vote.error_ended") now = Date.now();
                return;
            }
            voteStatus = "done";
            selectionEdited = false;
        } catch {
            if (!isSameVoter()) return;
            voteStatus = "error";
            voteError = voteErrorKey(undefined);
        }
    }

    let formattedEndsAt = $derived(
        poll.endsAt ? formatPollDeadline(poll.endsAt, $locale) : null,
    );
    let deadline = $derived(
        formattedEndsAt === null
            ? $_("poll.quote.no_deadline")
            : isEnded
                ? $_("poll.quote.ended", { values: { date: formattedEndsAt } })
                : $_("poll.quote.ends_at", { values: { date: formattedEndsAt } }),
    );
</script>

<div
    class="poll-summary"
    use:inViewportAction={{
        enabled: !hasEnteredView,
        once: true,
        root: scrollRoot,
        rootMargin: "160px",
        onEnterView: () => {
            hasEnteredView = true;
        },
    }}
>
    {#if poll.options.length > 0}
        <ul class="poll-summary-options" aria-label={$_("poll.options_label")}>
            {#each poll.options as option (option.id)}
                <li class="poll-summary-item">
                    {#snippet optionContent()}
                        <span class="poll-summary-marker" class:multiple={isMultiple}
                            class:chosen={selected.includes(option.id)} aria-hidden="true"></span>
                        <span class="poll-summary-option-label">{option.label}</span>
                        {#if results}
                            <span class="poll-summary-option-count">
                                {$_("poll.results.option_count", { values: { count: results.counts[option.id] ?? 0, percent: percentOf(option.id) } })}
                            </span>
                        {/if}
                    {/snippet}
                    {#if canVote}
                        <button type="button" class="poll-summary-option selectable" class:has-results={!!results}
                            class:chosen={selected.includes(option.id)}
                            aria-pressed={selected.includes(option.id)} disabled={voteStatus === "sending"}
                            style={results ? `--poll-result-ratio: ${percentOf(option.id)}%;` : undefined}
                            onclick={(event) => toggleOption(event, option.id)}>
                            {@render optionContent()}
                        </button>
                    {:else}
                        <div class="poll-summary-option" class:has-results={!!results}
                            style={results ? `--poll-result-ratio: ${percentOf(option.id)}%;` : undefined}>
                            {@render optionContent()}
                        </div>
                    {/if}
                    {#if showVoters && results && (results.votersByOption[option.id]?.length ?? 0) > 0}
                        {@const voters = results.votersByOption[option.id] ?? []}
                        <ul class="poll-summary-voters" aria-label={$_("poll.results.voters_of", { values: { option: option.label } })}>
                            {#each shownVoters(option.id) as pubkey (pubkey)}
                                {@const profile = voterProfiles?.read(pubkey)}
                                {@const name = profileMentionLabel(pubkey, profile)}
                                <li>
                                    <a class="poll-summary-voter" href={buildProfileExternalClientUrl({ pubkey, relayHints: [] }, externalClient)}
                                        target="_blank" rel="noopener noreferrer" title={name}>
                                        <span class="poll-summary-voter-avatar" aria-hidden="true"><ProfileAvatar
                                            pubkeyHex={pubkey} displayName={profile?.displayName} name={profile?.name} src={profile?.picture}
                                            fallbackAriaLabel="" fallbackDelayMs={0} rootClassName="poll-summary-voter-avatar-root"
                                            imageClassName="poll-summary-voter-avatar-image" /></span>
                                        <span class="poll-summary-voter-name">{shortenProfileMentionLabel(name)}</span>
                                    </a>
                                </li>
                            {/each}
                            {#if voters.length > VOTERS_PER_OPTION_LIMIT}
                                <li class="poll-summary-voters-more">
                                    {$_("poll.results.more_voters", { values: { count: voters.length - VOTERS_PER_OPTION_LIMIT } })}
                                </li>
                            {/if}
                        </ul>
                    {/if}
                </li>
            {/each}
        </ul>
    {/if}
    {#if canVote}
        <div class="poll-summary-vote">
            <button type="button" class="poll-summary-vote-button" disabled={!canSubmit} onclick={submitVote}>
                {$_(voteStatus === "sending" ? "poll.vote.sending" : hasVoted ? "poll.vote.change" : "poll.vote.submit")}
            </button>
            <span class="poll-summary-vote-status" role="status">
                {#if voteStatus === "done"}
                    {$_("poll.vote.done")}
                {:else if voteStatus === "error"}
                    {$_(voteError ?? "poll.vote.failed")}
                {:else if hasVoted}
                    {$_("poll.vote.voted")}
                {/if}
            </span>
        </div>
    {:else if allowVote && voteStatus === "error" && voteError}
        <!-- 締め切りで投票欄が消えても、送れなかった理由は残す -->
        <div class="poll-summary-vote">
            <span class="poll-summary-vote-status" role="status">{$_(voteError)}</span>
        </div>
    {/if}
    <p class="poll-summary-meta">
        <span>{isMultiple ? $_("poll.type_multiple") : $_("poll.type_single")}</span>
        <span class="poll-summary-meta-separator" aria-hidden="true">·</span>
        <span class="svg-icon poll-summary-deadline-icon" aria-hidden="true"></span>
        <span>{deadline}</span>
        {#if results}
            <span class="poll-summary-meta-separator" aria-hidden="true">·</span>
            <span class="poll-summary-results-state">
                {$_(isEnded ? "poll.results.final" : "poll.results.interim", { values: { count: results.voters } })}
            </span>
            {#if results.voters > 0}
                <button type="button" class="poll-summary-voters-toggle" aria-expanded={showVoters}
                    onclick={(event) => { event.preventDefault(); event.stopPropagation(); showVoters = !showVoters; }}>
                    {$_(showVoters ? "poll.results.hide_voters" : "poll.results.show_voters")}
                </button>
            {/if}
        {:else if loading}
            <span class="poll-summary-meta-separator" aria-hidden="true">·</span>
            <span>{$_("poll.results.loading")}</span>
        {/if}
    </p>
</div>

<style>
    .poll-summary {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
    }

    .poll-summary-options {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .poll-summary-item {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
    }

    .poll-summary-option {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        min-height: 38px;
        padding: 6px 12px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--bg);
        box-sizing: border-box;
        font-size: max(0.85em, 0.875rem);
        line-height: 1.35;
    }

    /* 票の割合を選択肢の背景の帯で示す（角は選択肢と同じ 6px） */
    .poll-summary-option.has-results {
        background:
            linear-gradient(
                to right,
                color-mix(in srgb, var(--theme, #2e7d32) 22%, transparent) var(--poll-result-ratio, 0%),
                transparent var(--poll-result-ratio, 0%)
            ),
            var(--bg);
    }

    .poll-summary-option-count {
        flex: 0 0 auto;
        margin-inline-start: auto;
        color: var(--text-muted);
        font-size: 1em;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
    }

    .poll-summary-marker {
        flex: 0 0 auto;
        width: 0.9em;
        height: 0.9em;
        border: 2px solid var(--text-muted);
        border-radius: 50%;
        box-sizing: border-box;
    }

    /* アプリ全体のボタンの既定（中央寄せ・高さ 100%・太字）を打ち消し、表示だけのときと同じ見た目にする */
    .poll-summary-option.selectable {
        justify-content: flex-start;
        width: 100%;
        height: auto;
        color: inherit;
        font-family: inherit;
        font-weight: inherit;
        text-align: start;
        cursor: pointer;
    }

    /* アプリ全体のボタンの hover 色（灰色）で、票の帯と文字が見えなくならないようにする */
    .poll-summary-option.selectable:hover:not(:disabled) {
        border-color: var(--text-muted);
        background-color: var(--bg);
        color: var(--text);
    }

    /* 送信中は押せないだけで、選択肢と票数は読めるままにする */
    .poll-summary-option.selectable:disabled {
        opacity: 1;
        cursor: progress;
    }

    .poll-summary-option.selectable:focus-visible {
        outline: 2px solid var(--theme);
        outline-offset: 1px;
    }

    .poll-summary-option.chosen {
        border-color: var(--theme);
    }

    .poll-summary-marker.chosen {
        border-color: var(--theme);
        background: radial-gradient(circle, var(--theme) 0 45%, transparent 50%);
    }

    .poll-summary-marker.multiple.chosen {
        background: var(--theme);
    }

    .poll-summary-vote {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
    }

    .poll-summary-vote-button {
        height: auto;
        min-height: 36px;
        padding: 0 16px;
        border: 1px solid var(--theme);
        border-radius: var(--radius);
        background: var(--theme);
        color: #fff;
        font: inherit;
        font-size: max(0.85em, 0.875rem);
        cursor: pointer;
    }

    .poll-summary-vote-button:hover:not(:disabled) {
        background-color: color-mix(in srgb, var(--theme) 88%, black);
        color: #fff;
    }

    .poll-summary-vote-button:disabled {
        opacity: 1;
        border-color: var(--border);
        background: transparent;
        color: var(--text-muted);
        cursor: default;
    }

    .poll-summary-vote-status {
        color: var(--text-muted);
        font-size: max(0.75em, 0.8125rem);
    }

    .poll-summary-marker.multiple {
        border-radius: var(--radius);
    }

    .poll-summary-option-label {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .poll-summary-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px;
        margin: 0;
        color: var(--text-muted);
        /* 本文が小さいプレビューでも読めるよう下限を設ける */
        font-size: max(0.75em, 0.8125rem);
    }

    .poll-summary-voters-toggle {
        min-height: 24px;
        margin-inline-start: 4px;
        padding: 0 6px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: transparent;
        color: var(--text-muted);
        font: inherit;
        cursor: pointer;
    }

    .poll-summary-voters-toggle:hover,
    .poll-summary-voters-toggle[aria-expanded="true"] {
        color: var(--text);
        border-color: var(--text-muted);
    }

    .poll-summary-voters {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 10px;
        margin: 0;
        padding: 0 4px 2px 12px;
        list-style: none;
        font-size: max(0.75em, 0.8125rem);
    }

    .poll-summary-voter {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        max-width: 100%;
        min-width: 0;
        color: var(--text);
        text-decoration: none;
    }

    .poll-summary-voter:hover .poll-summary-voter-name {
        text-decoration: underline;
    }

    .poll-summary-voter-name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .poll-summary-voter-avatar {
        flex: 0 0 auto;
        width: 1.5em;
        height: 1.5em;
    }

    .poll-summary-voter-avatar :global(.poll-summary-voter-avatar-root) {
        display: block;
        width: 100%;
        height: 100%;
        overflow: hidden;
        border-radius: var(--radius);
    }

    .poll-summary-voter-avatar :global(.poll-summary-voter-avatar-image) {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .poll-summary-voters-more {
        align-self: center;
        color: var(--text-muted);
    }

    .poll-summary-meta-separator {
        margin-inline: 2px;
    }

    .poll-summary-deadline-icon {
        --svg: var(--text-muted);
        width: 1.2em;
        height: 1.2em;
        mask-image: url("/icons/calendar_today_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
</style>
