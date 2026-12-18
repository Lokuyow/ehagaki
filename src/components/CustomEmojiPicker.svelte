<script lang="ts">
    import { onMount, untrack } from "svelte";
    import { Command, ScrollArea, Toolbar } from "bits-ui";
    import type { RxNostr } from "rx-nostr";
    import { _ } from "svelte-i18n";
    import {
        CUSTOM_EMOJI_PICKER_DEFAULT_HEIGHT,
        CUSTOM_EMOJI_GRID_CELL_SIZE,
        CUSTOM_EMOJI_PICKER_MIN_HEIGHT,
        CUSTOM_EMOJI_PICKER_RESIZE_HANDLE_HEIGHT,
        CUSTOM_EMOJI_PICKER_RESIZE_HANDLE_OVERLAP,
        CUSTOM_EMOJI_PICKER_SEARCH_ROW_HEIGHT,
        cacheCustomEmojiImages,
        clampCustomEmojiPickerHeight,
        readCustomEmojiPickerHeight,
        writeCustomEmojiPickerHeight,
        type CustomEmojiItem,
    } from "../lib/customEmoji";
    import type {
        CustomEmojiSelection,
        CustomEmojiUsageItem,
    } from "../lib/customEmojiUsage";
    import {
        getCustomEmojiUsageDisplayLimit,
        sortCustomEmojiUsageByFrequency,
    } from "../lib/customEmojiUsage";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import { customEmojiStore } from "../stores/customEmojiStore.svelte";
    import {
        preserveKeyboardForScrollableTouch,
        preventKeyboardFocusChange,
        readComposerKeyboardHeight,
    } from "../lib/utils/keyboardFocusUtils";
    import { getAppStorage } from "../lib/appStorage";

    const VIRTUAL_OVERSCAN_ROWS = 3;
    const CUSTOM_EMOJI_GRID_TOP_PADDING = 8;
    const appStorage = getAppStorage();

    interface Props {
        rxNostr?: RxNostr | null;
        pubkey?: string | null;
        open?: boolean;
        maxHeight?: number | null;
        customEmojiUsageItems?: CustomEmojiUsageItem[];
        /**
         * Whether `customEmojiUsageItems` is the finished history for `pubkey`.
         * While false, the open picker keeps following the items.
         */
        customEmojiUsageReady?: boolean;
        onSelect?: (emoji: CustomEmojiSelection) => void;
        onMoveCaretLeft?: () => void;
        onMoveCaretRight?: () => void;
        onDeleteBackward?: () => void;
        onInsertLineBreak?: () => void;
        /** Per Host-owned element catalog. Undefined retains account-backed behavior. */
        hostCustomEmojiItems?: CustomEmojiItem[];
    }

    let {
        rxNostr,
        pubkey,
        open = false,
        maxHeight = null,
        customEmojiUsageItems = [],
        customEmojiUsageReady = true,
        onSelect,
        onMoveCaretLeft,
        onMoveCaretRight,
        onDeleteBackward,
        onInsertLineBreak,
        hostCustomEmojiItems,
    }: Props = $props();
    let search = $state("");
    let pickerHeight = $state(CUSTOM_EMOJI_PICKER_DEFAULT_HEIGHT);
    let resizing = $state(false);
    let renderItems = $state(false);
    let scrollTop = $state(0);
    let pickerWidth = $state(800);
    let renderItemsFrameId: number | null = null;
    let layoutFrameId: number | null = null;
    let activeResizeEnd: (() => void) | null = null;
    let pickerElement: HTMLDivElement | null = null;
    let usageSectionsHeight = $state(0);
    let lastLoadRxNostr: RxNostr | null | undefined = undefined;
    let lastLoadPubkey: string | null | undefined = undefined;
    let previousRenderOpen = false;
    let previousRenderRxNostr: RxNostr | null | undefined = undefined;
    let previousRenderPubkey: string | null | undefined = undefined;
    let previousOpen = false;
    let previousSearch: string | undefined = undefined;
    let previousPubkey: string | null | undefined = undefined;
    const requestedImageCacheUrls = new Set<string>();
    // Recent/frequent sections show the usage history captured when the picker
    // opens, so selections made while it is open reorder them only on reopen.
    // If the history for the current account is not ready when the picker opens
    // (or the account changes), keep following it until it is ready, then stay
    // fixed even if the history is reloaded later. Selecting an emoji in the
    // picker also fixes the sections so they never move under the pointer.
    let displayedUsageItems = $state.raw<CustomEmojiUsageItem[]>([]);
    let previousUsageOpen = false;
    let previousUsagePubkey: string | null | undefined = undefined;
    let usageSnapshotSettled = false;

    let items = $derived(hostCustomEmojiItems ?? customEmojiStore.items);
    let loading = $derived(hostCustomEmojiItems === undefined && customEmojiStore.loading);
    let filteredItems = $derived.by(() => {
        const query = search.trim().toLowerCase();
        if (!query) return items;
        return items.filter((item) => item.shortcodeLower.includes(query));
    });
    let showUsageSections = $derived(
        search.trim().length === 0 && displayedUsageItems.length > 0,
    );
    let columnCount = $derived(
        Math.max(1, Math.floor(pickerWidth / CUSTOM_EMOJI_GRID_CELL_SIZE)),
    );
    let recentDisplayLimit = $derived(
        getCustomEmojiUsageDisplayLimit(columnCount),
    );
    let visibleRecentItems = $derived(
        displayedUsageItems.slice(0, recentDisplayLimit),
    );
    let visibleFrequentItems = $derived(
        [...displayedUsageItems]
            .sort(sortCustomEmojiUsageByFrequency)
            .slice(0, recentDisplayLimit),
    );
    let totalRowCount = $derived(Math.ceil(filteredItems.length / columnCount));
    let effectivePickerHeight = $derived(
        Math.max(CUSTOM_EMOJI_PICKER_MIN_HEIGHT, pickerHeight),
    );
    let visibleRowCount = $derived(
        Math.ceil(effectivePickerHeight / CUSTOM_EMOJI_GRID_CELL_SIZE) +
            VIRTUAL_OVERSCAN_ROWS * 2,
    );
    let startRow = $derived(
        Math.max(
            0,
            Math.min(
                Math.max(0, totalRowCount - visibleRowCount),
                Math.floor(
                    Math.max(0, scrollTop - usageSectionsHeight) /
                        CUSTOM_EMOJI_GRID_CELL_SIZE,
                ) - VIRTUAL_OVERSCAN_ROWS,
            ),
        ),
    );
    let endRow = $derived(Math.min(totalRowCount, startRow + visibleRowCount));
    let virtualStartIndex = $derived(startRow * columnCount);
    let virtualEndIndex = $derived(
        Math.min(filteredItems.length, endRow * columnCount),
    );
    let visibleItems = $derived(
        filteredItems.slice(virtualStartIndex, virtualEndIndex),
    );
    let virtualListHeight = $derived(
        totalRowCount * CUSTOM_EMOJI_GRID_CELL_SIZE +
            CUSTOM_EMOJI_GRID_TOP_PADDING,
    );
    let virtualOffsetY = $derived(startRow * CUSTOM_EMOJI_GRID_CELL_SIZE);
    let pickerMaxHeight = $derived(
        Number.isFinite(maxHeight)
            ? Math.max(
                  CUSTOM_EMOJI_PICKER_MIN_HEIGHT,
                  Math.floor(maxHeight as number),
              )
            : undefined,
    );
    let pickerStorageMaxHeight = $derived(
        pickerMaxHeight === undefined ? undefined : pickerMaxHeight,
    );
    let pickerChromeStyle = $derived(
        `--custom-emoji-picker-resize-handle-height: ${CUSTOM_EMOJI_PICKER_RESIZE_HANDLE_HEIGHT}px; ` +
            `--custom-emoji-picker-resize-handle-overlap: ${CUSTOM_EMOJI_PICKER_RESIZE_HANDLE_OVERLAP}px; ` +
            `--custom-emoji-picker-search-row-height: ${CUSTOM_EMOJI_PICKER_SEARCH_ROW_HEIGHT}px;`,
    );

    function updatePickerWidth(): void {
        const viewportWidth =
            window.visualViewport?.width ?? window.innerWidth ?? 800;
        pickerWidth = Math.min(800, Math.max(1, viewportWidth));
    }

    function cacheLoadedEmojiImage(url: string): void {
        if (hostCustomEmojiItems !== undefined) return;
        if (requestedImageCacheUrls.has(url)) return;

        requestedImageCacheUrls.add(url);
        cacheCustomEmojiImages([url]);
    }

    function getPickerHeightClampViewport(): number {
        const visualViewportHeight = window.visualViewport?.height ?? 0;
        const keyboardHeight = readComposerKeyboardHeight();
        return Math.max(
            window.innerHeight || 0,
            visualViewportHeight + keyboardHeight,
            visualViewportHeight,
            800,
        );
    }

    function updatePickerLayout(): void {
        updatePickerWidth();
    }

    function getPickerHeightMaxValue(): number {
        if (typeof window === "undefined") {
            return CUSTOM_EMOJI_PICKER_MIN_HEIGHT;
        }

        const viewportHeight = getPickerHeightClampViewport();
        const viewportMaxHeight = Math.floor(viewportHeight * 0.6);
        return Math.max(
            CUSTOM_EMOJI_PICKER_MIN_HEIGHT,
            pickerStorageMaxHeight === undefined
                ? viewportMaxHeight
                : pickerStorageMaxHeight,
        );
    }

    function updatePickerHeight(nextHeight: number): void {
        pickerHeight = writeCustomEmojiPickerHeight(
            appStorage,
            nextHeight,
            getPickerHeightClampViewport(),
            pickerStorageMaxHeight,
        );
    }

    function handleResizeHandleKeyDown(event: KeyboardEvent): void {
        if (event.key === "ArrowUp") {
            event.preventDefault();
            updatePickerHeight(effectivePickerHeight + 24);
            return;
        }

        if (event.key === "ArrowDown") {
            event.preventDefault();
            updatePickerHeight(effectivePickerHeight - 24);
        }
    }

    function schedulePickerLayoutUpdate(): void {
        if (layoutFrameId !== null) {
            cancelAnimationFrame(layoutFrameId);
        }
        layoutFrameId = requestAnimationFrame(() => {
            layoutFrameId = null;
            updatePickerLayout();
        });
    }

    onMount(() => {
        pickerHeight = readCustomEmojiPickerHeight(
            appStorage,
            getPickerHeightClampViewport(),
            pickerStorageMaxHeight,
        );
        updatePickerLayout();

        // 幅だけを追うため scroll は購読しない（iOS のパン中に無駄な更新を避ける）
        window.addEventListener("resize", schedulePickerLayoutUpdate);
        window.visualViewport?.addEventListener(
            "resize",
            schedulePickerLayoutUpdate,
        );

        return () => {
            // ドラッグ中にピッカーが閉じられても window リスナーを残さず、
            // その時点の高さを保存する。
            endActiveResize();
            if (layoutFrameId !== null) {
                cancelAnimationFrame(layoutFrameId);
                layoutFrameId = null;
            }
            window.removeEventListener("resize", schedulePickerLayoutUpdate);
            window.visualViewport?.removeEventListener(
                "resize",
                schedulePickerLayoutUpdate,
            );
        };
    });

    $effect.pre(() => {
        const currentOpen = open;
        const currentPubkey = pubkey;
        const currentItems = customEmojiUsageItems;
        const currentReady = customEmojiUsageReady;
        const startsSnapshot =
            currentOpen &&
            (!previousUsageOpen || currentPubkey !== previousUsagePubkey);

        previousUsageOpen = currentOpen;
        previousUsagePubkey = currentPubkey;

        if (!currentOpen) {
            usageSnapshotSettled = false;
            return;
        }
        if (startsSnapshot) {
            usageSnapshotSettled = false;
        }
        if (usageSnapshotSettled) return;

        displayedUsageItems = $state.snapshot(currentItems);
        usageSnapshotSettled = currentReady;
    });

    $effect(() => {
        const currentOpen = open;
        const currentRxNostr = rxNostr;
        const currentPubkey = pubkey;

        if (hostCustomEmojiItems !== undefined) {
            lastLoadRxNostr = undefined;
            lastLoadPubkey = undefined;
            if (currentOpen) schedulePickerLayoutUpdate();
            return;
        }

        if (!currentOpen) {
            lastLoadRxNostr = undefined;
            lastLoadPubkey = undefined;
            return;
        }

        if (
            currentRxNostr !== lastLoadRxNostr ||
            currentPubkey !== lastLoadPubkey
        ) {
            lastLoadRxNostr = currentRxNostr;
            lastLoadPubkey = currentPubkey;
            void untrack(() =>
                customEmojiStore.load({
                    rxNostr: currentRxNostr,
                    pubkey: currentPubkey,
                }),
            );
        }
        schedulePickerLayoutUpdate();
    });

    $effect(() => {
        const shouldDelayRender =
            open &&
            (!previousRenderOpen ||
                rxNostr !== previousRenderRxNostr ||
                pubkey !== previousRenderPubkey);

        previousRenderOpen = open;
        previousRenderRxNostr = rxNostr;
        previousRenderPubkey = pubkey;

        if (renderItemsFrameId !== null) {
            cancelAnimationFrame(renderItemsFrameId);
            renderItemsFrameId = null;
        }

        if (!open || !shouldDelayRender) {
            if (!open) {
                renderItems = false;
            }
            return;
        }

        renderItems = false;
        renderItemsFrameId = requestAnimationFrame(() => {
            renderItemsFrameId = null;
            renderItems = true;
        });

        return () => {
            if (renderItemsFrameId !== null) {
                cancelAnimationFrame(renderItemsFrameId);
                renderItemsFrameId = null;
            }
        };
    });

    $effect(() => {
        const shouldResetScroll =
            open &&
            (!previousOpen ||
                search !== previousSearch ||
                pubkey !== previousPubkey);

        previousOpen = open;
        previousSearch = search;
        previousPubkey = pubkey;

        if (!shouldResetScroll) return;

        scrollTop = 0;
        pickerElement
            ?.querySelector<HTMLElement>(".custom-emoji-scroll-viewport")
            ?.scrollTo({ top: 0 });
    });

    $effect(() => {
        pickerStorageMaxHeight;
        const viewportHeight = getPickerHeightClampViewport();
        // ドラッグ中はまだ保存していない高さを表示しているので、
        // localStorage から読み直さず現在値を新しい上限でクランプする。
        if (untrack(() => resizing)) {
            pickerHeight = clampCustomEmojiPickerHeight(
                untrack(() => pickerHeight),
                viewportHeight,
                pickerStorageMaxHeight,
            );
            return;
        }
        pickerHeight = readCustomEmojiPickerHeight(
            appStorage,
            viewportHeight,
            pickerStorageMaxHeight,
        );
    });

    function selectEmoji(emoji: CustomEmojiSelection): void {
        usageSnapshotSettled = true;
        onSelect?.(emoji);
    }

    function moveCaretLeft(): void {
        onMoveCaretLeft?.();
    }

    function moveCaretRight(): void {
        onMoveCaretRight?.();
    }

    function deleteBackward(): void {
        onDeleteBackward?.();
    }

    function insertLineBreak(): void {
        onInsertLineBreak?.();
    }

    function endActiveResize(): void {
        activeResizeEnd?.();
    }

    function startResize(event: PointerEvent): void {
        event.preventDefault();
        // 前回のドラッグが pointerup を受け取らずに残っていても、
        // window リスナーを二重登録しないよう先に終了させる。
        endActiveResize();
        updatePickerLayout();
        const startY = event.clientY;
        const startVisibleHeight = effectivePickerHeight;
        const dragViewportHeight = getPickerHeightClampViewport();
        let hasResized = false;
        resizing = true;

        // ドラッグ中はメモリ上でクランプするだけにし、同期的な localStorage 書込や
        // キーボード高さの読取は終了時の 1 回にまとめる。
        const move = (moveEvent: PointerEvent) => {
            moveEvent.preventDefault();
            hasResized = true;
            const nextVisibleHeight =
                startVisibleHeight + (startY - moveEvent.clientY);
            pickerHeight = clampCustomEmojiPickerHeight(
                nextVisibleHeight,
                dragViewportHeight,
                pickerStorageMaxHeight,
            );
        };

        // pointerup / pointercancel に加え、次のドラッグ開始やアンマウントでも
        // 同じ経路で終了し、動かした高さを 1 回だけ保存する。
        const end = () => {
            if (activeResizeEnd === end) {
                activeResizeEnd = null;
            }
            resizing = false;
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", end);
            window.removeEventListener("pointercancel", end);
            if (hasResized) {
                updatePickerHeight(pickerHeight);
            }
        };

        activeResizeEnd = end;
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", end);
        window.addEventListener("pointercancel", end);
    }

    function handleScroll(event: Event): void {
        scrollTop = (event.currentTarget as HTMLElement).scrollTop;
    }
</script>

<div
    class="custom-emoji-picker"
    data-resizing={resizing}
    bind:this={pickerElement}
    style={pickerChromeStyle}
>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <div
        class="resize-handle"
        role="separator"
        tabindex="0"
        aria-orientation="horizontal"
        aria-label={$_("customEmoji.resize")}
        aria-valuemin={CUSTOM_EMOJI_PICKER_MIN_HEIGHT}
        aria-valuenow={effectivePickerHeight}
        aria-valuemax={getPickerHeightMaxValue()}
        onpointerdown={startResize}
        onkeydown={handleResizeHandleKeyDown}
    ></div>
    <Command.Root
        class="custom-emoji-command"
        label={$_("customEmoji.search_label")}
        shouldFilter={false}
        loop={true}
    >
        <ScrollArea.Root
            type="auto"
            class="custom-emoji-scroll-root"
            style={`height: ${effectivePickerHeight}px;`}
        >
            <ScrollArea.Viewport
                class="custom-emoji-scroll-viewport"
                onscroll={handleScroll}
            >
                <Command.List class="custom-emoji-list">
                    {#if loading || !renderItems}
                        <Command.Loading class="custom-emoji-message">
                            <LoadingPlaceholder
                                showLoader={true}
                                text={$_("customEmoji.loading")}
                                customClass="custom-emoji-loading"
                            />
                        </Command.Loading>
                    {:else if filteredItems.length === 0 && !showUsageSections}
                        <Command.Empty class="custom-emoji-message">
                            {$_("customEmoji.empty")}
                        </Command.Empty>
                    {:else}
                        {#if showUsageSections}
                            <div bind:clientHeight={usageSectionsHeight}>
                                <section
                                    class="custom-emoji-usage-section"
                                    aria-label={$_("customEmoji.recent")}
                                >
                                    <div class="custom-emoji-usage-title">
                                        {$_("customEmoji.recent")}
                                    </div>
                                    <div
                                        class="custom-emoji-usage-grid"
                                        style={`grid-template-columns: repeat(${columnCount}, minmax(0, 1fr));`}
                                    >
                                        {#each visibleRecentItems as emoji (emoji.identityKey)}
                                            <Command.Item
                                                value={`recent:${emoji.identityKey}`}
                                                keywords={[emoji.shortcode]}
                                                class="emoji-item custom-emoji-usage-item"
                                                onSelect={() =>
                                                    selectEmoji(emoji)}
                                                onmousedown={preventKeyboardFocusChange}
                                                ontouchstart={preserveKeyboardForScrollableTouch}
                                            >
                                                <img
                                                    src={emoji.src}
                                                    alt={`:${emoji.shortcode}:`}
                                                    title={`:${emoji.shortcode}:`}
                                                    class="emoji-image"
                                                    draggable="false"
                                                    loading="lazy"
                                                    decoding="async"
                                                    onload={() => cacheLoadedEmojiImage(emoji.src)}
                                                />
                                            </Command.Item>
                                        {/each}
                                    </div>
                                </section>
                                <section
                                    class="custom-emoji-usage-section"
                                    aria-label={$_("customEmoji.frequent")}
                                >
                                    <div class="custom-emoji-usage-title">
                                        {$_("customEmoji.frequent")}
                                    </div>
                                    <div
                                        class="custom-emoji-usage-grid"
                                        style={`grid-template-columns: repeat(${columnCount}, minmax(0, 1fr));`}
                                    >
                                        {#each visibleFrequentItems as emoji (emoji.identityKey)}
                                            <Command.Item
                                                value={`frequent:${emoji.identityKey}`}
                                                keywords={[emoji.shortcode]}
                                                class="emoji-item custom-emoji-usage-item"
                                                onSelect={() =>
                                                    selectEmoji(emoji)}
                                                onmousedown={preventKeyboardFocusChange}
                                                ontouchstart={preserveKeyboardForScrollableTouch}
                                            >
                                                <img
                                                    src={emoji.src}
                                                    alt={`:${emoji.shortcode}:`}
                                                    title={`:${emoji.shortcode}:`}
                                                    class="emoji-image"
                                                    draggable="false"
                                                    loading="lazy"
                                                    decoding="async"
                                                    onload={() => cacheLoadedEmojiImage(emoji.src)}
                                                />
                                            </Command.Item>
                                        {/each}
                                    </div>
                                </section>
                            </div>
                        {:else}
                            <div bind:clientHeight={usageSectionsHeight}></div>
                        {/if}
                        <div
                            class="emoji-virtual-list"
                            style={`height: ${virtualListHeight}px;`}
                        >
                            <div
                                class="emoji-grid"
                                style={`transform: translateY(${virtualOffsetY}px); grid-template-columns: repeat(${columnCount}, minmax(0, 1fr)); grid-auto-rows: ${CUSTOM_EMOJI_GRID_CELL_SIZE}px;`}
                            >
                                {#each visibleItems as emoji (emoji.identityKey)}
                                    <Command.Item
                                        value={emoji.identityKey}
                                        keywords={[emoji.shortcode]}
                                        class="emoji-item"
                                        onSelect={() => selectEmoji(emoji)}
                                        onmousedown={preventKeyboardFocusChange}
                                        ontouchstart={preserveKeyboardForScrollableTouch}
                                    >
                                        <img
                                            src={emoji.src}
                                            alt={`:${emoji.shortcode}:`}
                                            title={`:${emoji.shortcode}:`}
                                            class="emoji-image"
                                            draggable="false"
                                            loading="lazy"
                                            decoding="async"
                                            onload={() => cacheLoadedEmojiImage(emoji.src)}
                                        />
                                    </Command.Item>
                                {/each}
                            </div>
                        </div>
                    {/if}
                </Command.List>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar orientation="vertical" class="scrollbar">
                <ScrollArea.Thumb class="scrollbar-thumb" />
            </ScrollArea.Scrollbar>
        </ScrollArea.Root>
        <div class="custom-emoji-search-row">
            <Command.Input
                class="custom-emoji-search"
                bind:value={search}
                placeholder={$_("customEmoji.search_placeholder")}
            />
            <Toolbar.Root
                class="custom-emoji-editor-toolbar"
                orientation="horizontal"
                loop={false}
                aria-label={$_("customEmoji.editor_toolbar")}
            >
                <div class="arrow-keys">
                    <Toolbar.Button
                        class="custom-emoji-editor-button left"
                        aria-label={$_("customEmoji.move_left")}
                        onmousedown={preventKeyboardFocusChange}
                        ontouchstart={preventKeyboardFocusChange}
                        onclick={moveCaretLeft}
                    >
                        <span class="caret-left-icon svg-icon"></span>
                    </Toolbar.Button>
                    <Toolbar.Button
                        class="custom-emoji-editor-button right"
                        aria-label={$_("customEmoji.move_right")}
                        onmousedown={preventKeyboardFocusChange}
                        ontouchstart={preventKeyboardFocusChange}
                        onclick={moveCaretRight}
                    >
                        <span class="caret-right-icon svg-icon"></span>
                    </Toolbar.Button>
                </div>
                <div class="line-break-delete">
                    <Toolbar.Button
                        class="custom-emoji-editor-button line-break"
                        aria-label={$_("customEmoji.insert_line_break")}
                        onmousedown={preventKeyboardFocusChange}
                        ontouchstart={preventKeyboardFocusChange}
                        onclick={insertLineBreak}
                    >
                        <span class="enter-key-icon svg-icon"></span>
                    </Toolbar.Button>

                    <Toolbar.Button
                        class="custom-emoji-editor-button delete"
                        aria-label={$_("customEmoji.delete_backward")}
                        onmousedown={preventKeyboardFocusChange}
                        ontouchstart={preventKeyboardFocusChange}
                        onclick={deleteBackward}
                    >
                        <span class="delete-left-icon svg-icon"></span>
                    </Toolbar.Button>
                </div>
            </Toolbar.Root>
        </div>
    </Command.Root>
</div>

<style>
    .custom-emoji-picker {
        width: 100%;
        max-width: 800px;
        background: var(--dialog-bg);
        color: var(--text);
        overflow: hidden;
        position: relative;
        z-index: 99;
    }

    .resize-handle {
        width: 100%;
        height: var(--custom-emoji-picker-resize-handle-height);
        margin-bottom: calc(
            var(--custom-emoji-picker-resize-handle-overlap) * -1
        );
        cursor: ns-resize;
        touch-action: none;
        position: relative;
        z-index: 1;
        background: transparent;
    }

    .resize-handle::before {
        content: "";
        position: absolute;
        inset: 0 0 auto 0;
        height: 12px;
        background: var(--bg-buttonbar);
    }

    .resize-handle::after {
        content: "";
        position: absolute;
        left: 50%;
        top: 6px;
        width: 38px;
        height: 4px;
        border-radius: 999px;
        translate: -50% -50%;
        background: var(--border);
    }

    :global(.custom-emoji-command) {
        display: flex;
        flex-direction: column;
    }

    .custom-emoji-search-row {
        display: flex;
        align-items: center;
        width: 100%;
        min-height: var(--custom-emoji-picker-search-row-height);
        border-top: 1px solid var(--border);
        background: var(--input-bg, var(--dialog-bg));
    }

    :global(.custom-emoji-search) {
        flex: 1 1 auto;
        min-width: 0;
        width: 100%;
        height: var(--custom-emoji-picker-search-row-height);
        padding: 0 8px;
        border: 0;
        background: transparent;
        color: var(--text);
        font-size: 1rem;
        outline: none;
    }

    :global(.custom-emoji-editor-toolbar) {
        display: flex;
        align-items: center;
        flex: 0 0 auto;
        height: var(--custom-emoji-picker-search-row-height);
        gap: 2px;

        .arrow-keys {
            display: flex;
            align-items: center;
            height: 100%;
            gap: 2px;
        }

        .line-break-delete {
            display: flex;
            align-items: center;
            height: 100%;
            gap: 2px;

            :global(.line-break) {
                width: 62px;
            }

            :global(.delete) {
                width: 62px;
            }
        }
    }

    :global(.custom-emoji-editor-button) {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 50px;
        height: 100%;
        padding: 0;
        color: var(--text);
        background-color: var(--btn-bg);
        touch-action: manipulation;

        @media (hover: hover) and (pointer: fine) {
            &:hover {
                background: var(--btn-bg);
            }
        }
    }

    :global(.custom-emoji-editor-button:active) {
        scale: 0.94;
    }

    :global(.custom-emoji-editor-button .svg-icon) {
        width: 34px;
        height: 34px;
        background-color: var(--svg, currentColor);
        mask-repeat: no-repeat;
        mask-position: center;
        mask-size: contain;
    }

    .caret-left-icon {
        mask-image: url("/icons/arrow_left_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .caret-right-icon {
        mask-image: url("/icons/arrow_right_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .delete-left-icon {
        mask-image: url("/icons/backspace_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .enter-key-icon {
        mask-image: url("/icons/keyboard_return_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.custom-emoji-scroll-root),
    :global(.custom-emoji-scroll-viewport) {
        width: 100%;
    }

    :global(.custom-emoji-scroll-root) {
        overflow: hidden;
    }

    :global(.custom-emoji-scroll-viewport) {
        height: 100%;
        overflow-y: auto;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
    }

    :global(.custom-emoji-list) {
        min-height: 100%;
    }

    .emoji-virtual-list {
        position: relative;
        width: 100%;
    }

    .emoji-grid {
        position: absolute;
        inset: 4px 4px auto 4px;
        display: grid;
        justify-items: center;
    }

    .custom-emoji-usage-section {
        padding: 4px;
        border-bottom: 1px solid var(--border);
    }

    .custom-emoji-usage-title {
        padding: 0 6px 2px;
        color: var(--text-muted, var(--text));
        font-size: 0.78rem;
        font-weight: 700;
    }

    .custom-emoji-usage-grid {
        display: grid;
        grid-auto-rows: 40px;
        justify-items: center;
    }

    :global(.emoji-item) {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        cursor: pointer;
        outline: none;
    }

    :global(.emoji-item[data-highlighted]) {
        background: var(--btn-hover-bg);
    }

    @media (hover: hover) and (pointer: fine) {
        :global(.emoji-item:hover) {
            background: var(--btn-hover-bg);
        }
    }

    .emoji-image {
        width: 32px;
        height: 32px;
        object-fit: contain;
        user-select: none;
        -webkit-user-drag: none;
    }

    :global(.custom-emoji-message) {
        padding: 18px 12px;
        text-align: center;
        color: var(--text-muted, var(--text));
        font-size: 0.9rem;
    }

    :global(.custom-emoji-loading) {
        min-height: 96px;

        :global(.placeholder-text.loading-text) {
            font-size: 1rem;
        }
    }

    :global(.scrollbar) {
        display: flex;
        width: 8px;
        padding: 1px;
        background: transparent;
    }

    :global(.scrollbar-thumb) {
        flex: 1;
        border-radius: 999px;
        background: var(--border);
    }
</style>
