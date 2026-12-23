<script lang="ts">
    import { _ } from "svelte-i18n";
    import { Dialog, RadioGroup } from "bits-ui";
    import Button from "./Button.svelte";
    import DialogWrapper from "./DialogWrapper.svelte";
    import RadioButton from "./RadioButton.svelte";
    import { useDialogHistory } from "../lib/hooks/useDialogHistory.svelte";
    import { isNosskeyErrorMessage } from "@ehagaki/nostr-login-core/nosskey/nosskeyErrors";
    import {
        generatePollOptionId,
        isPollOptionsValid,
        normalizePollOptions,
        normalizePollQuestion,
        POLL_MAX_OPTIONS,
        POLL_MIN_OPTIONS,
        POLL_OPTION_MAX_LENGTH,
        POLL_QUESTION_MAX_LENGTH,
        type PollDraft,
        type PollOption,
        type PollType,
    } from "../lib/tags/pollTags";
    import type { PostResult } from "../lib/types";

    interface Props {
        open?: boolean;
        onOpenChange?: (open: boolean) => void;
        /** 閉じたあとのフォーカスの戻り先。未指定なら開いたときの要素 */
        returnFocus?: HTMLElement | null;
        /** kind 1068 を発行し、成功したら本文へ引用を挿入する */
        onSubmit?: (draft: PollDraft) => Promise<PostResult | undefined>;
    }

    let { open = $bindable(false), onOpenChange, returnFocus = null, onSubmit }: Props = $props();

    const DURATION_PRESETS = [
        { key: "none", seconds: null },
        { key: "1h", seconds: 60 * 60 },
        { key: "1d", seconds: 24 * 60 * 60 },
        { key: "3d", seconds: 3 * 24 * 60 * 60 },
        { key: "7d", seconds: 7 * 24 * 60 * 60 },
    ] as const;
    type DurationKey = (typeof DURATION_PRESETS)[number]["key"];

    function createEmptyOption(): PollOption {
        return { id: generatePollOptionId(), label: "" };
    }

    let question = $state("");
    let options = $state<PollOption[]>([createEmptyOption(), createEmptyOption()]);
    let pollType = $state<PollType>("singlechoice");
    let durationKey = $state<DurationKey>("1d");
    let submitting = $state(false);
    let errorMessage = $state("");

    let canSubmit = $derived(
        !submitting && !!normalizePollQuestion(question) && isPollOptionsValid(options),
    );
    let canAddOption = $derived(options.length < POLL_MAX_OPTIONS);
    let canRemoveOption = $derived(options.length > POLL_MIN_OPTIONS);

    function close() {
        open = false;
        onOpenChange?.(false);
    }

    useDialogHistory(() => open, close, true);

    function handleOpenChange(next: boolean) {
        if (!next) close();
    }

    function addOption() {
        if (!canAddOption) return;
        options.push(createEmptyOption());
    }

    function removeOption(id: string) {
        if (!canRemoveOption) return;
        options = options.filter((option) => option.id !== id);
    }

    function resolveErrorMessage(error?: string): string {
        if (isNosskeyErrorMessage(error)) return $_(error!);
        switch (error) {
            case "no_write_relays":
                return $_("poll.error.no_write_relays");
            case "poll_invalid":
                return normalizePollQuestion(question)
                    ? $_("poll.error.options_required")
                    : $_("poll.error.question_required");
            default:
                return $_("poll.error.failed");
        }
    }

    async function submit() {
        if (!canSubmit || !onSubmit) return;
        const preset = DURATION_PRESETS.find((item) => item.key === durationKey);
        submitting = true;
        errorMessage = "";
        try {
            const result = await onSubmit({
                question: normalizePollQuestion(question),
                options: normalizePollOptions(options),
                pollType,
                durationSeconds: preset?.seconds ?? null,
            });
            if (result?.success) {
                close();
                return;
            }
            errorMessage = resolveErrorMessage(result?.error);
        } catch {
            errorMessage = resolveErrorMessage();
        } finally {
            submitting = false;
        }
    }
</script>

<DialogWrapper
    bind:open
    onOpenChange={handleOpenChange}
    title={$_("poll.title")}
    description={$_("poll.description")}
    contentClass="poll-dialog"
    footerVariant="close-button"
    {returnFocus}
>
    <div class="poll-dialog-body" data-testid="poll-dialog">
        <h2 class="poll-dialog-heading">{$_("poll.title")}</h2>
        <p class="poll-dialog-note">{$_("poll.description")}</p>

        <label class="poll-section">
            <span class="poll-section-label">{$_("poll.question_label")}</span>
            <textarea
                class="poll-question-input"
                rows="2"
                maxlength={POLL_QUESTION_MAX_LENGTH}
                placeholder={$_("poll.question_placeholder")}
                disabled={submitting}
                bind:value={question}
            ></textarea>
        </label>

        <fieldset class="poll-section">
            <legend>{$_("poll.options_label")}</legend>
            <ol class="poll-options">
                {#each options as option, index (option.id)}
                    <li class="poll-option-row">
                        <input
                            class="poll-option-input"
                            type="text"
                            maxlength={POLL_OPTION_MAX_LENGTH}
                            disabled={submitting}
                            placeholder={$_("poll.option_placeholder", { values: { number: index + 1 } })}
                            aria-label={$_("poll.option_placeholder", { values: { number: index + 1 } })}
                            bind:value={option.label}
                        />
                        <Button
                            className="poll-option-remove"
                            shape="square"
                            contentLayout="icon"
                            disabled={!canRemoveOption || submitting}
                            ariaLabel={$_("poll.remove_option", { values: { number: index + 1 } })}
                            onClick={() => removeOption(option.id)}
                        >
                            <span class="svg-icon xmark-icon" aria-hidden="true"></span>
                        </Button>
                    </li>
                {/each}
            </ol>
            <Button
                className="poll-add-option"
                variant="default"
                shape="rounded"
                contentLayout="iconText"
                disabled={!canAddOption || submitting}
                onClick={addOption}
            >
                <span class="svg-icon add-icon" aria-hidden="true"></span>
                <span>{$_("poll.add_option")}</span>
            </Button>
        </fieldset>

        <div class="poll-section">
            <span class="poll-section-label" id="poll-type-label">{$_("poll.type_label")}</span>
            <RadioGroup.Root
                class="poll-radio-group"
                orientation="horizontal"
                value={pollType}
                aria-labelledby="poll-type-label"
                onValueChange={(value) => (pollType = value as PollType)}
            >
                <RadioButton value="singlechoice">{$_("poll.type_single")}</RadioButton>
                <RadioButton value="multiplechoice">{$_("poll.type_multiple")}</RadioButton>
            </RadioGroup.Root>
        </div>

        <div class="poll-section">
            <span class="poll-section-label" id="poll-duration-label">{$_("poll.duration_label")}</span>
            <RadioGroup.Root
                class="poll-radio-group"
                orientation="horizontal"
                value={durationKey}
                aria-labelledby="poll-duration-label"
                onValueChange={(value) => (durationKey = value as DurationKey)}
            >
                {#each DURATION_PRESETS as preset (preset.key)}
                    <RadioButton value={preset.key}>{$_(`poll.duration.${preset.key}`)}</RadioButton>
                {/each}
            </RadioGroup.Root>
        </div>

        {#if errorMessage}
            <p class="poll-dialog-error" role="alert">{errorMessage}</p>
        {/if}

        <div class="poll-actions">
            <Button
                variant="primary"
                shape="rounded"
                className="poll-create"
                disabled={!canSubmit}
                onClick={submit}
            >
                {submitting ? $_("poll.creating") : $_("poll.create")}
            </Button>
        </div>
    </div>

    {#snippet footer()}
        <Dialog.Close>
            {#snippet child({ props })}
                <Button {...props} className="modal-close" shape="square" ariaLabel={$_("global.close")}>
                    <div class="xmark-icon svg-icon" aria-label={$_("global.close")}></div>
                </Button>
            {/snippet}
        </Dialog.Close>
    {/snippet}
</DialogWrapper>

<style>
    .xmark-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .add-icon {
        mask-image: url("/icons/add_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        width: 22px;
        height: 22px;
    }

    :global(.dialog.poll-dialog) {
        max-width: min(440px, calc(100% - 10px));
    }

    .poll-dialog-body {
        display: flex;
        flex-direction: column;
        gap: 14px;
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        text-align: start;
    }

    .poll-dialog-heading {
        margin: 0;
        font-size: 1.1rem;
    }

    .poll-dialog-note {
        margin: 0;
        font-size: 0.875rem;
        color: var(--text-muted);
    }

    .poll-section {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: none;
    }

    .poll-section legend,
    .poll-section-label {
        padding: 0;
        margin-bottom: 6px;
        font-weight: 600;
    }

    .poll-options {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .poll-option-row {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
    }

    .poll-dialog-error {
        margin: 0;
        font-size: 0.875rem;
        color: var(--danger);
    }

    .poll-question-input,
    .poll-option-input {
        flex: 1 1 auto;
        min-width: 0;
        min-height: 40px;
        padding: 8px 10px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--bg-input);
        color: var(--text);
        font: inherit;
        font-size: 1rem;
        outline: none;
        box-sizing: border-box;
    }

    .poll-question-input {
        resize: vertical;
        line-height: 1.4;
    }

    .poll-question-input:focus-visible,
    .poll-option-input:focus-visible {
        outline: 2px solid var(--theme);
        outline-offset: -1px;
    }

    :global(.poll-option-remove) {
        flex: 0 0 auto;
        width: 40px;
        height: 40px;
    }

    :global(.poll-add-option) {
        align-self: flex-start;
    }

    :global(.poll-radio-group) {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }

    .poll-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 8px;
    }
</style>
