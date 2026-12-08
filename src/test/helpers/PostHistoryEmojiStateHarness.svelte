<script lang="ts">
    import { usePostHistoryEmojiState } from "../../lib/hooks/usePostHistoryEmojiState.svelte";

    interface Props {
        urls: string[];
        show?: boolean;
        observeUrl?: string;
        onObservedUrlRead?: (snapshot: {
            state: string | undefined;
            aspectRatio: number | undefined;
        }) => void;
        onStateChanged?: (changedUrls: readonly string[]) => void;
        onReady: (state: ReturnType<typeof usePostHistoryEmojiState>) => void;
    }

    let {
        urls,
        show = true,
        observeUrl = undefined,
        onObservedUrlRead = undefined,
        onStateChanged,
        onReady,
    }: Props = $props();

    const emojiState = usePostHistoryEmojiState({
        getShow: () => show,
        getEmojiUrls: () => urls,
        onStateChanged: (changedUrls) => onStateChanged?.(changedUrls),
    });
    $effect.pre(() => {
        onReady(emojiState);
    });
    $effect(() => {
        if (!observeUrl || !onObservedUrlRead) return;
        onObservedUrlRead({
            state: emojiState.emojiLoadStateByUrl[observeUrl],
            aspectRatio: emojiState.emojiImageMetaByUrl[observeUrl]?.aspectRatio,
        });
    });
</script>
