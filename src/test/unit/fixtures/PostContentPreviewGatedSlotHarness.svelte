<script lang="ts">
    import PostContentPreview from "../../../components/PostContentPreview.svelte";
    import { buildPostContentRenderModel } from "../../../lib/postContentPreview";

    interface Props {
        contentWarning?: boolean;
    }
    let { contentWarning = true }: Props = $props();

    const model = $derived(buildPostContentRenderModel({
        sourceContent: "parent body",
        tags: contentWarning ? [["content-warning", "spoiler"]] : [],
    }));
</script>

<PostContentPreview {model} contentWarningEventId="parent-event">
    {#snippet footer()}
        <div data-testid="preview-footer">action bar</div>
    {/snippet}
    {#snippet afterContentAndMedia()}
        <article data-testid="quoted-card">quoted preview</article>
    {/snippet}
</PostContentPreview>
