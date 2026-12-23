<script lang="ts">
    import { Dialog, Progress } from "bits-ui";
    import { onDestroy } from "svelte";
    import { _ } from "svelte-i18n";
    import Button from "./Button.svelte";
    import DialogWrapper from "./DialogWrapper.svelte";
    import { ehagakiDb } from "../lib/storage/ehagakiDb";
    import { getPostHistoryLocalRevision } from "../lib/storage/postHistoryLocalWriteScope";
    import { postHistoryOperationWakeLock } from "../lib/postHistoryOperationWakeLock";
    import {
        postHistoryJsonlImportService,
        type PostHistoryJsonlImportProgress,
        type PostHistoryJsonlImportResult,
    } from "../lib/postHistoryJsonlImportService";

    interface Props {
        open?: boolean;
        ownerPubkeyHex: string | null | undefined;
        getCurrentPubkeyHex: () => string | null | undefined;
        onOpenChange?: (open: boolean) => void;
        onImported?: (result: PostHistoryJsonlImportResult) => void | Promise<void>;
    }

    let {
        open = $bindable(false),
        ownerPubkeyHex,
        getCurrentPubkeyHex,
        onOpenChange = undefined,
        onImported = undefined,
    }: Props = $props();

    let fileInput = $state<HTMLInputElement | null>(null);
    let running = $state(false);
    let result = $state<PostHistoryJsonlImportResult | null>(null);
    let importProgress = $state<PostHistoryJsonlImportProgress | null>(null);
    let processedBytes = $state(0);
    let totalBytes = $state(0);
    let elapsedMs = $state(0);
    // Begin the rolling window after the first successful repository flush,
    // so a fast prefix of other-account events cannot seed the estimate.
    let throughputSamples = $state<Array<{ elapsedMs: number; bytes: number }>>([]);
    let dragDepth = $state(0);
    let abortController: AbortController | null = null;
    let elapsedTimer: ReturnType<typeof setInterval> | null = null;
    let startedAt: number | null = null;
    let requestId = 0;
    let runningOwner: string | null = null;
    let wasOpen = false;
    let wakeLockLease: (() => void) | null = null;

    let displayedProcessedBytes = $derived(importProgress?.processedBytes ?? processedBytes);
    let displayedTotalBytes = $derived(importProgress?.totalBytes ?? totalBytes);
    let progressPercentage = $derived.by(() => {
        if (displayedTotalBytes <= 0) {
            return 0;
        }
        return Math.min(100, Math.max(0, Math.round(
            displayedProcessedBytes / displayedTotalBytes * 100,
        )));
    });
    let remainingTimeMs = $derived.by(() => {
        const first = throughputSamples[0];
        const last = throughputSamples.at(-1);
        if (!first || !last || throughputSamples.length < 3
            || last.elapsedMs - first.elapsedMs < 2000
            || elapsedMs - last.elapsedMs > 10_000
            || displayedProcessedBytes <= 0
            || displayedTotalBytes <= 0
            || displayedProcessedBytes >= displayedTotalBytes
            || elapsedMs <= first.elapsedMs) {
            return null;
        }
        const speed = (last.bytes - first.bytes) / (elapsedMs - first.elapsedMs);
        const remaining = (displayedTotalBytes - displayedProcessedBytes) / speed;
        return Number.isFinite(remaining) && remaining >= 0 ? remaining : null;
    });

    let remainingTimeLabel = $derived.by(() => {
        if (running) {
            return remainingTimeMs === null
                ? $_("postHistory.importRemainingTimeCalculating")
                : formatDuration(remainingTimeMs);
        }
        if (result?.status === "completed" || result?.status === "partial") {
            return formatDuration(0);
        }
        return $_("postHistory.importRemainingTimeUnavailable");
    });

    function formatDuration(durationMs: number): string {
        const totalSeconds = Math.max(0, Math.floor(durationMs / 1000));
        const seconds = String(totalSeconds % 60).padStart(2, "0");
        const totalMinutes = Math.floor(totalSeconds / 60);
        const minutes = totalMinutes % 60;
        if (totalMinutes < 60) {
            return `${minutes}:${seconds}`;
        }
        return `${Math.floor(totalMinutes / 60)}:${String(minutes).padStart(2, "0")}:${seconds}`;
    }

    function updateElapsedTime(): void {
        if (startedAt === null) {
            return;
        }
        elapsedMs = Math.max(0, performance.now() - startedAt);
    }

    function stopElapsedTimer(): void {
        if (elapsedTimer !== null) {
            clearInterval(elapsedTimer);
            elapsedTimer = null;
        }
        startedAt = null;
    }

    function startElapsedTimer(): void {
        stopElapsedTimer();
        elapsedMs = 0;
        startedAt = performance.now();
        elapsedTimer = setInterval(updateElapsedTime, 1000);
    }

    function resetProgressState(): void {
        stopElapsedTimer();
        importProgress = null;
        processedBytes = 0;
        totalBytes = 0;
        elapsedMs = 0;
        throughputSamples = [];
    }

    function sampleThroughput(progress: Readonly<PostHistoryJsonlImportProgress>): void {
        const saved = progress.result.insertedPostCount + progress.result.updatedPostCount
            + progress.result.unchangedPostCount + progress.result.insertedDeletionRequestCount
            + progress.result.updatedDeletionRequestCount + progress.result.unchangedDeletionRequestCount
            + progress.result.savedPayloadCandidateCount;
        if (saved === 0 || (throughputSamples.at(-1)?.elapsedMs ?? -1) >= elapsedMs) return;
        const samples = [...throughputSamples, { elapsedMs, bytes: progress.processedBytes }];
        // Keep one anchor just before the last ten seconds, plus recent samples.
        while (samples.length > 1 && samples[1]!.elapsedMs <= elapsedMs - 10_000) samples.shift();
        throughputSamples = samples;
    }

    function getProgressIndicatorStyle(value: number): string {
        return `translate: -${100 - value}% 0;`;
    }

    let statusKey = $derived.by(() => {
        if (running) return "postHistory.importReading";
        if (!result) return null;
        if (result.status === "completed") return "postHistory.importComplete";
        if (result.status === "partial") return result.restoredRangeSaveFailed
            ? "postHistory.importBackupRangeFailed" : "postHistory.importPartial";
        if (result.status === "account-changed") return "postHistory.importAccountChanged";
        if (result.status === "cancelled") return "postHistory.importCancelled";
        return "postHistory.importFailed";
    });

    function resetState(): void {
        result = null;
        running = false;
        resetProgressState();
        dragDepth = 0;
        abortController = null;
        if (fileInput) {
            fileInput.value = "";
        }
    }

    function cancelImport(): void {
        wakeLockLease?.();
        wakeLockLease = null;
        requestId += 1;
        abortController?.abort();
        abortController = null;
        running = false;
        resetProgressState();
        dragDepth = 0;
    }

    function handleOpenChange(nextOpen: boolean): void {
        if (!nextOpen) {
            cancelImport();
        }
        onOpenChange?.(nextOpen);
    }

    function chooseFile(): void {
        if (!running && ownerPubkeyHex) {
            fileInput?.click();
        }
    }

    function hasDraggedFiles(dataTransfer: DataTransfer | null | undefined): boolean {
        if (!dataTransfer) {
            return false;
        }
        return Array.from(dataTransfer.types).includes("Files")
            || dataTransfer.files.length > 0;
    }

    function handleDragEnter(event: DragEvent): void {
        if (!hasDraggedFiles(event.dataTransfer)) {
            return;
        }
        event.preventDefault();
        dragDepth += 1;
    }

    function handleDragOver(event: DragEvent): void {
        event.preventDefault();
        if (!hasDraggedFiles(event.dataTransfer)) {
            return;
        }
    }

    function handleDragLeave(event: DragEvent): void {
        if (dragDepth === 0 && !hasDraggedFiles(event.dataTransfer)) {
            return;
        }
        dragDepth = Math.max(0, dragDepth - 1);
    }

    function handleDrop(event: DragEvent): void {
        event.preventDefault();
        if (!hasDraggedFiles(event.dataTransfer)) {
            return;
        }
        dragDepth = 0;
        const file = event.dataTransfer?.files[0];
        if (file) {
            void importFile(file);
        }
    }

    async function importFile(file: File): Promise<void> {
        if (running || !ownerPubkeyHex) {
            return;
        }

        const currentRequestId = ++requestId;
        const owner = ownerPubkeyHex;
        runningOwner = owner;
        const controller = new AbortController();
        abortController = controller;
        running = true;
        result = null;
        importProgress = null;
        processedBytes = 0;
        totalBytes = Number.isFinite(file.size) && file.size > 0 ? file.size : 0;
        throughputSamples = [];
        startElapsedTimer();
        const endWakeLock = postHistoryOperationWakeLock.acquire();
        wakeLockLease = endWakeLock;
        try {
            const importResult = await postHistoryJsonlImportService.importFile({
                file,
                ownerPubkeyHex: owner,
                getCurrentPubkeyHex,
                signal: controller.signal,
                onProgress: (progress) => {
                    if (currentRequestId === requestId && open) {
                        importProgress = {
                            result: { ...progress.result },
                            processedBytes: progress.processedBytes,
                            totalBytes: progress.totalBytes,
                        };
                        processedBytes = progress.processedBytes;
                        totalBytes = progress.totalBytes;
                        result = { ...progress.result };
                        updateElapsedTime();
                        sampleThroughput(progress);
                    }
                },
            });
            if (currentRequestId !== requestId || !open) {
                return;
            }

            result = importResult;
            if (getCurrentPubkeyHex() !== owner || ownerPubkeyHex !== owner) return;
            if (importResult.localRevision !== undefined) {
                try {
                    if (await getPostHistoryLocalRevision(ehagakiDb, owner) !== importResult.localRevision) return;
                } catch { return; }
            }
            if (currentRequestId !== requestId || !open || getCurrentPubkeyHex() !== owner) return;
            const changedPostCount = importResult.insertedPostCount
                + importResult.updatedPostCount
                + importResult.appliedDeletionPostCount;
            if (changedPostCount > 0 || importResult.restoredRangeChanged) {
                await onImported?.(importResult);
            }
        } finally {
            endWakeLock();
            if (wakeLockLease === endWakeLock) wakeLockLease = null;
            if (currentRequestId === requestId) {
                running = false;
                stopElapsedTimer();
                abortController = null;
            }
        }
    }

    async function handleFileChange(event: Event): Promise<void> {
        const input = event.currentTarget as HTMLInputElement;
        const file = input.files?.[0];
        input.value = "";
        if (file) {
            await importFile(file);
        }
    }

    $effect(() => {
        if (running && ownerPubkeyHex !== runningOwner) cancelImport();
    });

    $effect(() => {
        if (open && !wasOpen) {
            resetState();
        } else if (!open && wasOpen) {
            cancelImport();
        }
        wasOpen = open;
    });

    onDestroy(() => {
        wakeLockLease?.();
        wakeLockLease = null;
        requestId += 1;
        abortController?.abort();
        stopElapsedTimer();
    });
</script>

<DialogWrapper
    bind:open
    onOpenChange={handleOpenChange}
    title={$_("postHistory.importTitle")}
    description={$_("postHistory.importDescription")}
    contentClass="post-history-import-dialog"
    footerVariant="close-button"
    initialFocus="content"
>
    <div class="import-heading">
        <h2>{$_("postHistory.importTitle")}</h2>
        <p>{$_("postHistory.importDescription")}</p>
    </div>

    <input
        bind:this={fileInput}
        class="visually-hidden import-file-input"
        type="file"
        aria-label={$_("postHistory.importChooseFile")}
        onchange={handleFileChange}
    />
    <div
        class="import-drop-zone"
        role="presentation"
        class:import-drop-zone-active={dragDepth > 0}
        ondragenter={handleDragEnter}
        ondragover={handleDragOver}
        ondragleave={handleDragLeave}
        ondrop={handleDrop}
    >
        <Button
            className="post-history-import-file-button"
            variant="default"
            shape="rounded"
            disabled={running || !ownerPubkeyHex}
            ariaLabel={$_("postHistory.importChooseFile")}
            onClick={chooseFile}
        >
            <span class="import-icon svg-icon" aria-hidden="true"></span>
            <span>{$_("postHistory.importChooseFile")}</span>
        </Button>
        <p class="import-drop-hint">
            {dragDepth > 0
                ? $_("postHistory.importDropActive")
                : $_("postHistory.importDropHint")}
        </p>
    </div>

    {#if running || result}
        <div class="import-progress" aria-label={$_("postHistory.importProgress")}>
            {#if statusKey}
                <div
                    class="import-progress-status"
                    class:import-progress-status-error={result?.status === "failed"}
                    aria-live="polite"
                >
                    {$_(statusKey)}
                </div>
            {/if}
            <div class="import-progress-summary">
                <span class="import-progress-metric">
                    <span>{$_("postHistory.importProgress")}</span>
                    <span class="import-progress-number">{progressPercentage}%</span>
                </span>
                <span class="import-progress-metric">
                    <span>{$_("postHistory.importElapsedTime")}</span>
                    <span class="import-progress-number">{formatDuration(elapsedMs)}</span>
                </span>
                <span class="import-progress-metric">
                    <span>{$_("postHistory.importEstimatedRemainingTime")}</span>
                    <span class="import-progress-number">{remainingTimeLabel}</span>
                </span>
            </div>
            <Progress.Root
                value={progressPercentage}
                max={100}
                aria-label={$_("postHistory.importProgressBarLabel")}
                aria-valuetext={`${progressPercentage}%`}
                class="import-progress-root"
            >
                <div
                    class="import-progress-indicator"
                    style={getProgressIndicatorStyle(progressPercentage)}
                ></div>
            </Progress.Root>
        </div>
    {/if}

    {#if result}
        <div class="import-results">
            <section aria-labelledby="post-history-import-input-heading">
                <h3 id="post-history-import-input-heading">
                    {$_("postHistory.importInputResults")}
                </h3>
                <dl>
                    <div><dt>{$_("postHistory.importNonEmptyLines")}</dt><dd>{result.nonEmptyLineCount}</dd></div>
                    <div><dt>{$_("postHistory.importFileDuplicates")}</dt><dd>{result.fileDuplicateCount}</dd></div>
                    <div><dt>{$_("postHistory.importOtherAccount")}</dt><dd>{result.otherAccountCount}</dd></div>
                    <div><dt>{$_("postHistory.importUnsupportedKind")}</dt><dd>{result.unsupportedKindCount}</dd></div>
                    <div><dt>{$_("postHistory.importInvalidJson")}</dt><dd>{result.invalidJsonCount}</dd></div>
                    <div><dt>{$_("postHistory.importInvalidStructure")}</dt><dd>{result.invalidStructureCount}</dd></div>
                    <div><dt>{$_("postHistory.importInvalidCrypto")}</dt><dd>{result.invalidIdOrSignatureCount}</dd></div>
                </dl>
            </section>
            <section aria-labelledby="post-history-import-post-heading">
                <h3 id="post-history-import-post-heading">
                    {$_("postHistory.importPostResults")}
                </h3>
                <dl>
                    <div><dt>{$_("postHistory.importPostEvents")}</dt><dd>{result.uniquePostEventCount}</dd></div>
                    <div><dt>{$_("postHistory.importInserted")}</dt><dd>{result.insertedPostCount}</dd></div>
                    <div><dt>{$_("postHistory.importUpdated")}</dt><dd>{result.updatedPostCount}</dd></div>
                    <div><dt>{$_("postHistory.importUnchanged")}</dt><dd>{result.unchangedPostCount}</dd></div>
                    <div><dt>{$_("postHistory.importPostFailures")}</dt><dd>{result.failedPostEventCount}</dd></div>
                    <div><dt>{$_("postHistory.importDeletionApplied")}</dt><dd>{result.appliedDeletionPostCount}</dd></div>
                </dl>
            </section>
            <section aria-labelledby="post-history-import-deletion-heading">
                <h3 id="post-history-import-deletion-heading">
                    {$_("postHistory.importDeletionResults")}
                </h3>
                <dl>
                    <div><dt>{$_("postHistory.importDeletionEvents")}</dt><dd>{result.uniqueDeletionEventCount}</dd></div>
                    <div><dt>{$_("postHistory.importDeletionTags")}</dt><dd>{result.validDeletionETagCount}</dd></div>
                    <div><dt>{$_("postHistory.importDeletionRequestsInserted")}</dt><dd>{result.insertedDeletionRequestCount}</dd></div>
                    <div><dt>{$_("postHistory.importDeletionRequestsUpdated")}</dt><dd>{result.updatedDeletionRequestCount}</dd></div>
                    <div><dt>{$_("postHistory.importDeletionRequestsUnchanged")}</dt><dd>{result.unchangedDeletionRequestCount}</dd></div>
                    <div><dt>{$_("postHistory.importUnsupportedDeletion")}</dt><dd>{result.unsupportedDeletionEventCount}</dd></div>
                    <div><dt>{$_("postHistory.importDeletionFailures")}</dt><dd>{result.failedDeletionEventCount}</dd></div>
                </dl>
            </section>
        </div>
    {/if}

    {#snippet footer()}
        <Dialog.Close>
            {#snippet child({ props })}
                <Button
                    {...props}
                    className="modal-close"
                    shape="square"
                    ariaLabel={$_("global.close")}
                >
                    <div class="xmark-icon svg-icon" aria-hidden="true"></div>
                </Button>
            {/snippet}
        </Dialog.Close>
    {/snippet}
</DialogWrapper>

<style>
    .import-heading {
        width: 100%;
        text-align: left;
    }

    .import-heading h2,
    .import-heading p {
        margin: 0;
    }

    .import-heading h2 {
        font-size: 1.1rem;
    }

    .import-heading p {
        margin-top: 6px;
        color: var(--text-muted);
        font-size: 0.88rem;
        line-height: 1.5;
    }

    :global(.post-history-import-file-button) {
        margin-top: 0;
    }

    .import-drop-zone {
        width: 100%;
        margin-top: 16px;
        padding: 0;
        border: 1px dashed transparent;
        border-radius: var(--radius);
        text-align: center;
        transition: background-color 120ms ease, border-color 120ms ease;
    }

    .import-drop-zone-active {
        border-color: var(--accent-color);
        background: color-mix(in srgb, var(--accent-color), transparent 90%);
    }

    .import-drop-hint {
        display: none;
        margin: 8px 0 0;
        color: var(--text-muted);
        font-size: 0.8rem;
    }

    @media (hover: hover) and (pointer: fine) {
        .import-drop-zone {
            min-height: 136px;
            box-sizing: border-box;
            padding: 20px 16px 28px;
        }

        .import-drop-hint {
            display: block;
        }
    }

    .import-icon {
        mask-image: url("/icons/cloud_download_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .xmark-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .import-progress {
        width: 100%;
        margin-top: 12px;
    }

    .import-progress-status {
        margin-bottom: 8px;
        color: var(--text);
        font-size: 0.9rem;
    }

    .import-progress-status-error {
        color: var(--error-color, #d32f2f);
    }

    .import-progress-summary {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        margin-bottom: 8px;
        color: var(--text-muted);
        font-size: 0.82rem;
        font-variant-numeric: tabular-nums;
    }

    .import-progress-metric {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
        min-width: 0;
    }

    .import-progress-number {
        color: var(--text);
        text-align: center;
    }

    :global(.import-progress-root) {
        width: 100%;
        height: 12px;
        border-radius: 999px;
        background-color: color-mix(in srgb, var(--text) 12%, transparent);
        overflow: hidden;
    }

    :global(.import-progress-indicator) {
        width: 100%;
        height: 100%;
        border-radius: inherit;
        background-color: var(--theme);
        transition: translate 0.3s ease;
    }

    @media (prefers-reduced-motion: reduce) {
        :global(.import-progress-indicator) {
            transition: none;
        }
    }

    .import-results {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        width: 100%;
        margin-top: 12px;
    }

    .import-results section {
        min-width: 0;
        padding: 10px;
        border: 1px solid var(--border-hr);
        border-radius: var(--radius);
    }

    .import-results h3 {
        margin: 0 0 8px;
        font-size: 0.9rem;
    }

    .import-results dl,
    .import-results dl div {
        margin: 0;
    }

    .import-results dl div {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        padding-block: 3px;
        font-size: 0.8rem;
    }

    .import-results dt {
        min-width: 0;
        color: var(--text-muted);
    }

    .import-results dd {
        flex: 0 0 auto;
        font-variant-numeric: tabular-nums;
    }

    :global(.post-history-import-dialog) {
        max-width: min(760px, calc(100% - 10px));
    }

    @media (max-width: 680px) {
        .import-progress-summary {
            grid-template-columns: 1fr;
        }

        .import-progress-metric {
            flex-direction: row;
            justify-content: space-between;
            gap: 6px;
        }

        .import-progress-number {
            text-align: right;
        }

        .import-results {
            grid-template-columns: 1fr;
        }
    }
</style>
