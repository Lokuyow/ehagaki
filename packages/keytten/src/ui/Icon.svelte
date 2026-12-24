<svelte:options css="injected" />

<script lang="ts" module>
    export type IconName = "extension" | "key" | "remote" | "passkey" | "clear" | "eye" | "eyeOff" | "back" | "close" | "user" | "copy" | "switch" | "logout";

    /** Drawn for this package on a 24 x 24 grid, as strokes. */
    const PATHS: Record<IconName, string> = {
        extension: "M9 5.5a2 2 0 1 1 4 0V7h4v4h1.5a2 2 0 1 1 0 4H17v4h-4.5v-1a1.75 1.75 0 1 0-3.5 0v1H5v-4.5h1a1.75 1.75 0 1 0 0-3.5H5V7h4z",
        key: "M12 3.5a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM12 11.5V20.5M12 16h3.5M12 20h3.5",
        remote: "M4.5 3.5h9v17h-9zM8 17.5h2M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12",
        passkey: "M9.5 4a3.5 3.5 0 1 1 0 7a3.5 3.5 0 1 1 0-7zM3 20v-1.5c0-2.5 2.5-4.5 6.5-4.5c1 0 1.8.1 2.5.3M18 10a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5zM18 15v5.5M18 18h2",
        clear: "M12 3.5a8.5 8.5 0 1 1 0 17a8.5 8.5 0 1 1 0-17zM9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6",
        eye: "M2.5 12c2.5-4 5.7-6 9.5-6s7 2 9.5 6c-2.5 4-5.7 6-9.5 6s-7-2-9.5-6zM12 9a3 3 0 1 1 0 6a3 3 0 1 1 0-6z",
        eyeOff: "M2.5 12c2.5-4 5.7-6 9.5-6s7 2 9.5 6c-2.5 4-5.7 6-9.5 6s-7-2-9.5-6zM12 9a3 3 0 1 1 0 6a3 3 0 1 1 0-6zM4.5 4.5l15 15",
        back: "M14.5 6l-6 6 6 6",
        user: "M12 4a4 4 0 1 1 0 8a4 4 0 1 1 0-8zM4.5 20.5c0-3.5 3-5.5 7.5-5.5s7.5 2 7.5 5.5",
        copy: "M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4",
        switch: "M4 8.5h15M15 4.5l4 4-4 4M20 15.5H5M9 11.5l-4 4 4 4",
        logout: "M13.5 4h-8v16h8M10 12h10M16.5 8l4 4-4 4",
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
