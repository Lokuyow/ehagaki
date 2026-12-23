<script lang="ts">
    /**
     * 投稿が届いたときに切手のマスコットへ押す消印。
     * 日本の郵便で使われる櫛型印の形（中央に日付、上下に縦線）にする。装飾なので支援技術には伝えない。
     */
    interface Props {
        /** 消印に入れる日付 */
        date: Date;
        /** 押し始めてから紙に当たって落ち着くまでの時間 */
        stampMs: number;
        /** 押し始めてから消えるまでの時間 */
        visibleMs: number;
    }

    let { date, stampMs, visibleMs }: Props = $props();

    const FADE_MS = 400;
    /** 上下の縦線（[x, 円の内側での端の y]）。下側は上下を反転して使う */
    const COMB_LINES = [
        [26, 23],
        [38, 14],
        [50, 12],
        [62, 14],
        [74, 23],
    ] as const;

    let dateText = $derived(`${date.getMonth() + 1}.${date.getDate()}`);
</script>

<svg
    class="mascot-postmark"
    viewBox="0 0 100 100"
    aria-hidden="true"
    style:--postmark-stamp-ms={`${stampMs}ms`}
    style:--postmark-fade-ms={`${FADE_MS}ms`}
    style:--postmark-fade-delay={`${visibleMs - FADE_MS}ms`}
>
    <circle cx="50" cy="50" r="46" />
    {#each COMB_LINES as [x, edge] (x)}
        <path d={`M${x} ${edge}V31M${x} ${100 - edge}V69`} />
    {/each}
    <path d="M8 32H92M8 68H92" />
    <text x="50" y="61" text-anchor="middle">{dateText}</text>
</svg>

<style>
    .mascot-postmark {
        /* 切手の白地にも暗い紙にも載るので、テーマで変えない朱色にする */
        --postmark-ink: hsl(4, 78%, 52%);
        position: absolute;
        inset-inline-end: -6px;
        bottom: -6px;
        width: 37px;
        height: 37px;
        overflow: visible;
        rotate: -14deg;
        pointer-events: none;
        fill: none;
        stroke: var(--postmark-ink);
        stroke-width: 5;
        animation:
            postmark-stamp var(--postmark-stamp-ms) linear,
            postmark-fade var(--postmark-fade-ms) var(--postmark-fade-delay) ease-out forwards;
    }

    .mascot-postmark text {
        font-family: Arial, sans-serif;
        font-size: 31px;
        font-weight: 700;
        letter-spacing: -1px;
        fill: var(--postmark-ink);
        stroke: none;
    }

    /* 28% で紙に当たる。マスコットが沈む動き（mascot-delivery-complete）と時刻を合わせる */
    @keyframes postmark-stamp {
        0% {
            opacity: 0;
            transform: scale(2.4);
            animation-timing-function: cubic-bezier(0.6, 0, 1, 0.6);
        }
        28% {
            opacity: 1;
            transform: scale(0.9);
            animation-timing-function: ease-out;
        }
        50% {
            transform: scale(1.05);
        }
        70%,
        100% {
            transform: scale(1);
        }
    }

    @keyframes postmark-fade {
        to {
            opacity: 0;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .mascot-postmark {
            animation: none;
        }
    }
</style>
