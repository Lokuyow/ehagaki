<script lang="ts">
    import { _ } from "svelte-i18n";
    import { Popover } from "bits-ui";
    import type { Editor as TipTapEditor } from "@tiptap/core";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";
    import {
        getHashtagAtSelection,
        refreshHashtagPinDecorations,
    } from "../lib/editor/hashtagPin";
    import type { HashtagRange } from "../lib/tags/hashtagManager";
    import { hashtagPinStore } from "../stores/tagsStore.svelte";

    interface Props {
        editor: TipTapEditor | null;
        enabled?: boolean;
        disabled?: boolean;
    }

    let { editor, enabled = true, disabled = false }: Props = $props();

    const overlayTarget = getAppRuntimeEnvironment().overlayTarget;

    let activeHashtag = $state<HashtagRange | null>(null);
    let pinned = $derived(
        activeHashtag ? hashtagPinStore.has(activeHashtag.hashtag) : false,
    );
    let open = $derived(enabled && !disabled && activeHashtag !== null);

    function sameRange(a: HashtagRange | null, b: HashtagRange | null): boolean {
        return a === b
            || (!!a && !!b && a.from === b.from && a.to === b.to && a.hashtag === b.hashtag);
    }

    $effect(() => {
        const currentEditor = editor;
        if (!currentEditor || !enabled) {
            activeHashtag = null;
            return;
        }

        const update = () => {
            if (
                currentEditor.isDestroyed ||
                !currentEditor.isEditable ||
                !currentEditor.isFocused ||
                currentEditor.view.composing
            ) {
                activeHashtag = null;
                return;
            }
            const next = getHashtagAtSelection(currentEditor.state);
            if (!sameRange(activeHashtag, next)) activeHashtag = next;
        };

        currentEditor.on("selectionUpdate", update);
        currentEditor.on("transaction", update);
        currentEditor.on("focus", update);
        currentEditor.on("blur", update);
        update();

        return () => {
            currentEditor.off("selectionUpdate", update);
            currentEditor.off("transaction", update);
            currentEditor.off("focus", update);
            currentEditor.off("blur", update);
        };
    });

    // ハッシュタグ本文の矩形（折り返し時は先頭行）を Floating UI のアンカーにする
    let anchor = $derived.by(() => {
        const range = activeHashtag;
        const currentEditor = editor;
        if (!range || !currentEditor || currentEditor.isDestroyed) return null;
        return {
            contextElement: currentEditor.view.dom,
            getBoundingClientRect(): DOMRect {
                const view = currentEditor.view;
                try {
                    const start = view.coordsAtPos(range.from, 1);
                    const end = view.coordsAtPos(range.to, -1);
                    const right = start.top === end.top ? end.right : start.right;
                    return new DOMRect(
                        start.left,
                        start.top,
                        Math.max(0, right - start.left),
                        start.bottom - start.top,
                    );
                } catch {
                    return view.dom.getBoundingClientRect();
                }
            },
        };
    });

    function togglePin() {
        const range = activeHashtag;
        if (!range || !editor || disabled) return;
        hashtagPinStore.toggle(range.hashtag);
        refreshHashtagPinDecorations(editor.view);
    }

    // エディターのフォーカスと IME 状態を保つため、押下でフォーカスを移さない
    function keepEditorFocus(event: Event) {
        event.preventDefault();
    }
</script>

{#if anchor}
    <Popover.Root {open}>
        <Popover.Portal to={overlayTarget}>
            <Popover.Content
                class="hashtag-pin-popover"
                customAnchor={anchor}
                side="top"
                sideOffset={6}
                collisionPadding={4}
                trapFocus={false}
                preventScroll={false}
                onOpenAutoFocus={(event) => event.preventDefault()}
                onCloseAutoFocus={(event) => event.preventDefault()}
                onInteractOutside={(event) => event.preventDefault()}
                onEscapeKeydown={(event) => event.preventDefault()}
            >
                <button
                    type="button"
                    class="hashtag-pin-toggle"
                    class:pinned
                    aria-pressed={pinned}
                    aria-label={pinned
                        ? $_("hashtagPin.unpin", { values: { hashtag: activeHashtag?.hashtag ?? "" } })
                        : $_("hashtagPin.pin", { values: { hashtag: activeHashtag?.hashtag ?? "" } })}
                    title={pinned ? $_("hashtagPin.unpin_tooltip") : $_("hashtagPin.pin_tooltip")}
                    onpointerdown={keepEditorFocus}
                    onmousedown={keepEditorFocus}
                    onclick={togglePin}
                >
                    <span
                        class="svg-icon hashtag-pin-toggle-icon"
                        class:pinned
                        aria-hidden="true"
                    ></span>
                    <span class="hashtag-pin-toggle-label">
                        {pinned ? $_("hashtagPin.pinned_label") : $_("hashtagPin.pin_label")}
                    </span>
                </button>
            </Popover.Content>
        </Popover.Portal>
    </Popover.Root>
{/if}

<style>
    :global(.hashtag-pin-popover) {
        z-index: 96;
        outline: none;
    }

    .hashtag-pin-toggle {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        min-height: 32px;
        padding: 2px 10px 2px 6px;
        border: 1px solid var(--border);
        border-radius: 16px;
        background: var(--bg-input);
        color: var(--text);
        font: inherit;
        font-size: 0.875rem;
        font-weight: 600;
        line-height: 1;
        cursor: pointer;
        box-shadow: 0 2px 6px rgb(0 0 0 / 0.2);
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
    }

    .hashtag-pin-toggle.pinned {
        border-color: var(--theme);
        color: var(--theme);
    }

    .hashtag-pin-toggle:focus-visible {
        outline: 2px solid var(--theme);
        outline-offset: 1px;
    }

    .hashtag-pin-toggle-icon {
        width: 20px;
        height: 20px;
        mask-image: url("/icons/keep_off_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .hashtag-pin-toggle-icon.pinned {
        --svg: var(--theme);
        mask-image: url("/icons/keep_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .hashtag-pin-toggle-label {
        white-space: nowrap;
    }
</style>
