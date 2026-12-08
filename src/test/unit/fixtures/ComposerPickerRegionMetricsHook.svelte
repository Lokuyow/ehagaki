<script lang="ts">
    import { useComposerLayoutMetrics } from "../../../lib/hooks/useComposerLayoutMetrics.svelte";

    interface Props {
        pickerOpen: boolean;
        pickerRegionEl: HTMLDivElement | null;
    }

    let { pickerOpen, pickerRegionEl }: Props = $props();

    const metrics = useComposerLayoutMetrics({
        setupViewportListener: () => undefined,
        getComposerScrollRegionEl: () => null,
        getComposerScrollContentEl: () => null,
        getCustomEmojiPickerRegionEl: () => pickerRegionEl,
        getCustomEmojiPickerOpen: () => pickerOpen,
        getReplyQuoteState: () => ({ reply: null, quotes: [] }),
        minHeight: 100,
    });
</script>

<div data-testid="picker-height">{metrics.customEmojiPickerHeight}</div>
