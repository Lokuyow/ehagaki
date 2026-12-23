<svelte:options css="injected" />

<script lang="ts" module>
    export type IconName = "extension" | "key" | "remote" | "passkey" | "lock" | "next" | "back" | "close";

    /** Drawn for this package on a 24 x 24 grid, as strokes. */
    const PATHS: Record<IconName, string> = {
        extension: "M9 5.5a2 2 0 1 1 4 0V7h4v4h1.5a2 2 0 1 1 0 4H17v4h-4.5v-1a1.75 1.75 0 1 0-3.5 0v1H5v-4.5h1a1.75 1.75 0 1 0 0-3.5H5V7h4z",
        key: "M12 3.5a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM12 11.5V20.5M12 16h3.5M12 20h3.5",
        remote: "M4.5 3.5h9v17h-9zM8 17.5h2M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12",
        passkey: "M9.5 4a3.5 3.5 0 1 1 0 7a3.5 3.5 0 1 1 0-7zM3 20v-1.5c0-2.5 2.5-4.5 6.5-4.5c1 0 1.8.1 2.5.3M18 10a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5zM18 15v5.5M18 18h2",
        lock: "M6 10.5h12v9H6zM8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3M12 14v2.5",
        next: "M9.5 6l6 6-6 6",
        back: "M14.5 6l-6 6 6 6",
        close: "M6.5 6.5l11 11M17.5 6.5l-11 11",
    };
</script>

<script lang="ts">
    interface Props {
        name: IconName;
    }

    let { name }: Props = $props();
</script>

<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d={PATHS[name]} />
</svg>

<style>
    svg {
        display: block;
        width: var(--icon-size, 24px);
        height: var(--icon-size, 24px);
        fill: none;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
    }
</style>
