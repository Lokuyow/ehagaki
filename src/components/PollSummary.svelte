<script lang="ts">
    import { _, locale } from "svelte-i18n";
    import type { PollSummaryData } from "../lib/pollQuote";
    import { untrack } from "svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import {
        canLoadPollResults,
        getPollVoterProfileSource,
        loadPollResults,
        onPollVotesFetcherChange,
        type PollResults,
    } from "../lib/pollResults";
    import { profileMentionLabel, shortenProfileMentionLabel } from "../lib/profileMention";
    import { buildProfileExternalClientUrl } from "../lib/postHistoryExternalClient";
    import { settingsStore } from "../stores/settingsStore.svelte";

    /** 選択肢ごとに並べる投票者の上限（超えた分は「+N」） */
    const VOTERS_PER_OPTION_LIMIT = 20;

    /**
     * アンケート（NIP-88 kind 1068）の選択肢と、回答形式・締め切りの行。
     * エディター内の引用カードと、履歴・通知・宛先指定などの投稿プレビューで共通に使う。
     * 文字サイズは親に合わせる（em 指定）。pollId があれば回答（kind 1018）を集計し、
     * 締め切り前は途中経過、締め切り後は結果として票数を出す。「投票者」で選択肢ごとの投票者も出す。
     * 投票はできない（表示のみ）。
     */
    interface Props {
        poll: PollSummaryData;
        /** アンケートのイベント ID。無ければ集計しない */
        pollId?: string | null;
        /** 回答の取得先（アンケートの relay タグや nevent のヒント） */
        relays?: string[];
    }

    let { poll, pollId = null, relays = [] }: Props = $props();

    let results = $state<PollResults | null>(null);
    let loading = $state(false);

    // 中身が変わったときだけ読み直す（親がモデルを作り直しても、同じ値なら読み直さない）
    let optionKey = $derived(poll.options.map((option) => option.id).join(","));
    let relayKey = $derived(relays.join(","));
    let endsAt = $derived(poll.endsAt);
    let pollType = $derived(poll.pollType);

    // 起動直後やアカウント切り替えで取得関数が登録し直されたら読み直す
    let fetcherVersion = $state(0);
    $effect(() => onPollVotesFetcherChange(() => { fetcherVersion += 1; }));

    $effect(() => {
        void fetcherVersion;
        const id = pollId;
        const target = { pollId: id ?? "", relays: relayKey ? relayKey.split(",") : [],
            endsAt, pollType, optionIds: optionKey ? optionKey.split(",") : [] };
        results = null;
        if (!id || target.optionIds.length === 0 || !canLoadPollResults()) return;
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

    // 投票者を開いたときだけ、表示する人のプロフィールを読み込む
    $effect(() => {
        if (!showVoters || !results || !voterProfiles) return;
        const pubkeys = new Set(poll.options.flatMap((option) => shownVoters(option.id)));
        untrack(() => voterProfiles.load([...pubkeys].map((pubkey) => ({ pubkey, relayHints: [] }))));
    });

    let isEnded = $derived(poll.endsAt !== null && poll.endsAt * 1000 <= Date.now());
    // 割合は投票した人に対する割合（複数選択では合計が 100% を超えることがある）
    function percentOf(optionId: string): number {
        if (!results || results.voters === 0) return 0;
        return Math.round(((results.counts[optionId] ?? 0) / results.voters) * 100);
    }

    let isMultiple = $derived(poll.pollType === "multiplechoice");

    let deadline = $derived.by(() => {
        if (!poll.endsAt) return $_("poll.quote.no_deadline");
        const date = new Date(poll.endsAt * 1000);
        let formatted: string;
        try {
            formatted = new Intl.DateTimeFormat($locale ?? undefined, {
                dateStyle: "medium",
                timeStyle: "short",
            }).format(date);
        } catch {
            formatted = date.toLocaleString();
        }
        return poll.endsAt * 1000 <= Date.now()
            ? $_("poll.quote.ended", { values: { date: formatted } })
            : $_("poll.quote.ends_at", { values: { date: formatted } });
    });
</script>

<div class="poll-summary">
    {#if poll.options.length > 0}
        <ul class="poll-summary-options" aria-label={$_("poll.options_label")}>
            {#each poll.options as option (option.id)}
                <li class="poll-summary-item">
                    <div class="poll-summary-option" class:has-results={!!results}
                        style={results ? `--poll-result-ratio: ${percentOf(option.id)}%;` : undefined}>
                        <span class="poll-summary-marker" class:multiple={isMultiple} aria-hidden="true"></span>
                        <span class="poll-summary-option-label">{option.label}</span>
                        {#if results}
                            <span class="poll-summary-option-count">
                                {$_("poll.results.option_count", { values: { count: results.counts[option.id] ?? 0, percent: percentOf(option.id) } })}
                            </span>
                        {/if}
                    </div>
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
        border-radius: 6px;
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

    .poll-summary-marker.multiple {
        border-radius: 3px;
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
        border-radius: 6px;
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
        border-radius: 50%;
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
