<script lang="ts">
    import { _ } from "svelte-i18n";
    import { Tabs } from "bits-ui";
    import { BUNKER_REGEX } from "../../lib/nip46Service";
    import { preventKeyboardFocusChange } from "../../lib/utils/keyboardFocusUtils";
    import {
        createNip46ConnectionRelayDrafts,
        ensureNip46ConnectionRelayDraftRows,
        getDefaultNip46ConnectionRelayCandidates,
        openNip46ConnectionUri,
        resolveNip46NostrConnectErrorDisplay,
        validateNip46ConnectionRelayDrafts,
    } from "../../lib/nip46ConnectUiUtils";
    import { tryCopyToClipboard } from "../../lib/utils/clipboardUtils";
    import { useOnDialogOpen } from "../../lib/hooks/useOnDialogOpen.svelte";
    import Button from "../Button.svelte";
    import FloatingMessage from "../FloatingMessage.svelte";
    import InfoPopoverButton from "../InfoPopoverButton.svelte";
    import LoadingPlaceholder from "../LoadingPlaceholder.svelte";
    import LoginMethodCardContent from "./LoginMethodCardContent.svelte";
    import QrCodeDisplay from "../QrCodeDisplay.svelte";

    type RemoteSignerTab = "qr" | "bunker";

    interface Props {
        /**
         * Whether the login dialog is open. Each time it opens, the inputs
         * reset and a new nostrconnect:// code is requested.
         */
        open: boolean;
        onNip46Login: (bunkerUrl: string) => Promise<string | undefined>;
        onNostrConnectStart?: (relays: string[]) => Promise<string | undefined>;
        onNostrConnectCancel?: () => void;
        isLoadingNip46?: boolean;
        isPreparingNip46NostrConnect?: boolean;
        isWaitingNip46NostrConnect?: boolean;
        isHandshakeStartedNip46NostrConnect?: boolean;
        nip46NostrConnectUri?: string | null;
        nip46NostrConnectErrorMessage?: string;
        initialNostrConnectRelayCandidates?: string[];
    }

    let {
        open,
        onNip46Login,
        onNostrConnectStart,
        onNostrConnectCancel,
        isLoadingNip46 = false,
        isPreparingNip46NostrConnect = false,
        isWaitingNip46NostrConnect = false,
        isHandshakeStartedNip46NostrConnect = false,
        nip46NostrConnectUri = null,
        nip46NostrConnectErrorMessage = "",
        initialNostrConnectRelayCandidates = [],
    }: Props = $props();

    let clearInputLabel = $derived(
        $_("clearInput") === "clearInput"
            ? "入力内容を消去"
            : $_("clearInput"),
    );

    let bunkerUrl = $state("");
    let activeRemoteSignerTab = $state<RemoteSignerTab>("qr");
    let lastRequestedNostrConnectSignature = $state<string | null>(null);
    let nostrConnectRelayDrafts = $state<string[]>([""]);
    let bunkerInputEl: HTMLInputElement | null = $state(null);
    let nip46ErrorMessage = $state("");
    let hasCopiedNostrConnectUri = $state(false);
    let showNostrConnectDirectOpenHint = $state(false);
    let isNostrConnectOpeningSigner = $state(false);
    let nostrConnectDirectOpenHintTimer:
        | ReturnType<typeof setTimeout>
        | undefined = undefined;
    let pendingDirectOpenHintUri = $state<string | null>(null);

    const NOSTRCONNECT_DIRECT_OPEN_HINT_DELAY_MS = 1200;
    const NOSTRCONNECT_DIRECT_OPEN_HINT_DURATION_MS = 6000;

    function cleanupNostrConnectDirectOpenHint(): void {
        if (nostrConnectDirectOpenHintTimer) {
            clearTimeout(nostrConnectDirectOpenHintTimer);
            nostrConnectDirectOpenHintTimer = undefined;
        }
        pendingDirectOpenHintUri = null;
        showNostrConnectDirectOpenHint = false;
    }

    /** Stops waiting for the signer app opened from this dialog and hides its hint. */
    export function cleanupNostrConnectDirectOpenState(): void {
        cleanupNostrConnectDirectOpenHint();
        isNostrConnectOpeningSigner = false;
    }

    function getResolvedInitialNostrConnectRelayCandidates(): string[] {
        return initialNostrConnectRelayCandidates.length > 0
            ? [...initialNostrConnectRelayCandidates]
            : getDefaultNip46ConnectionRelayCandidates();
    }

    function resetNostrConnectDraftState(): void {
        cleanupNostrConnectDirectOpenState();
        nostrConnectRelayDrafts = createNip46ConnectionRelayDrafts(
            getResolvedInitialNostrConnectRelayCandidates(),
        );
        activeRemoteSignerTab = "qr";
        lastRequestedNostrConnectSignature = null;
    }

    useOnDialogOpen(
        () => open,
        () => {
            bunkerUrl = "";
            nip46ErrorMessage = "";
            hasCopiedNostrConnectUri = false;
            resetNostrConnectDraftState();
            queueMicrotask(() => {
                if (!open || activeRemoteSignerTab !== "qr") {
                    return;
                }
                void handleNostrConnectRegenerate();
            });
        },
    );

    $effect(() => {
        nip46NostrConnectUri;
        hasCopiedNostrConnectUri = false;
        cleanupNostrConnectDirectOpenState();
    });

    $effect(() => {
        if (typeof document === "undefined") {
            return;
        }

        function handleVisibilityChange(): void {
            if (document.visibilityState !== "visible") {
                cleanupNostrConnectDirectOpenHint();
            }
        }

        document.addEventListener("visibilitychange", handleVisibilityChange);
        return () => {
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange,
            );
            cleanupNostrConnectDirectOpenState();
        };
    });

    let nostrConnectRelayValidation = $derived(
        validateNip46ConnectionRelayDrafts(nostrConnectRelayDrafts),
    );
    let nostrConnectRelaySignature = $derived(
        nostrConnectRelayValidation.errorKey === null
            ? nostrConnectRelayValidation.relays.join("\n")
            : null,
    );
    let localNostrConnectErrorMessage = $derived(
        activeRemoteSignerTab === "qr" && nostrConnectRelayValidation.errorKey
            ? $_(nostrConnectRelayValidation.errorKey)
            : "",
    );
    let isNostrConnectPreparing = $derived(isPreparingNip46NostrConnect);
    let isNostrConnectHandshakeStarted = $derived(
        isHandshakeStartedNip46NostrConnect,
    );
    let isNostrConnectPending = $derived(
        isNostrConnectPreparing || isWaitingNip46NostrConnect,
    );
    let isNostrConnectRegenerateDisabled = $derived(
        isNostrConnectPreparing ||
            nostrConnectRelayValidation.errorKey !== null ||
            !nostrConnectRelaySignature ||
            (Boolean(nip46NostrConnectUri) &&
                nostrConnectRelaySignature ===
                    lastRequestedNostrConnectSignature),
    );

    $effect(() => {
        if (!isNostrConnectHandshakeStarted) {
            return;
        }

        isNostrConnectOpeningSigner = false;
        cleanupNostrConnectDirectOpenHint();
    });

    $effect(() => {
        open;
        activeRemoteSignerTab;
        nip46NostrConnectUri;
        isNostrConnectPending;

        if (
            !open ||
            activeRemoteSignerTab !== "qr" ||
            !nip46NostrConnectUri ||
            !isNostrConnectPending
        ) {
            cleanupNostrConnectDirectOpenState();
        }
    });

    function handleBunkerInput(event: Event): void {
        bunkerUrl = (event.currentTarget as HTMLInputElement).value;
        nip46ErrorMessage = "";
        if (bunkerInputEl) {
            bunkerInputEl.setCustomValidity("");
        }
    }

    function handleClearBunkerUrl(): void {
        if (!bunkerUrl) {
            return;
        }
        bunkerUrl = "";
        nip46ErrorMessage = "";
        bunkerInputEl?.setCustomValidity("");
        bunkerInputEl?.focus({ preventScroll: true });
    }

    function resolveNip46ErrorMessage(errorMessage: string): string {
        switch (errorMessage) {
            case "Invalid bunker URL":
                return $_("loginDialog.bunker_invalid");
            case "nip46_connection_failed":
                return $_("loginDialog.bunker_connection_failed");
            default:
                return errorMessage;
        }
    }

    function resolveNostrConnectErrorMessage(errorMessage: string): string {
        const display = resolveNip46NostrConnectErrorDisplay(errorMessage);
        return display.kind === "key"
            ? $_(display.key)
            : display.kind === "hidden"
              ? ""
              : display.message;
    }

    async function handleNip46Login() {
        cleanupNostrConnectDirectOpenState();
        nip46ErrorMessage = "";
        if (bunkerInputEl) {
            const trimmed = bunkerInputEl.value.trim();
            bunkerUrl = trimmed;

            if (bunkerInputEl.validity.valueMissing) {
                nip46ErrorMessage = $_("loginDialog.bunker_url_required");
                bunkerInputEl.setCustomValidity(nip46ErrorMessage);
                bunkerInputEl.reportValidity();
                return;
            }

            if (!BUNKER_REGEX.test(trimmed)) {
                nip46ErrorMessage = $_("loginDialog.bunker_invalid");
                bunkerInputEl.setCustomValidity(nip46ErrorMessage);
                bunkerInputEl.reportValidity();
                return;
            }

            bunkerInputEl.setCustomValidity("");
        }

        const trimmed = bunkerUrl.trim();
        const errorMsg = await onNip46Login?.(trimmed);
        if (errorMsg && bunkerInputEl) {
            const localizedMessage = resolveNip46ErrorMessage(errorMsg);
            nip46ErrorMessage = localizedMessage;
            bunkerInputEl.setCustomValidity(localizedMessage);
            bunkerInputEl.reportValidity();
            return;
        }

        nip46ErrorMessage = "";
    }

    function selectRemoteSignerTab(tab: RemoteSignerTab) {
        if (activeRemoteSignerTab === tab) {
            return;
        }

        activeRemoteSignerTab = tab;
        cleanupNostrConnectDirectOpenState();

        lastRequestedNostrConnectSignature = null;
    }

    function updateNostrConnectRelayDraft(index: number, value: string) {
        const nextDrafts = [...nostrConnectRelayDrafts];
        nextDrafts[index] = value;
        nostrConnectRelayDrafts =
            ensureNip46ConnectionRelayDraftRows(nextDrafts);
    }

    function addNostrConnectRelayDraft() {
        nostrConnectRelayDrafts = [...nostrConnectRelayDrafts, ""];
    }

    function removeNostrConnectRelayDraft(index: number) {
        nostrConnectRelayDrafts = ensureNip46ConnectionRelayDraftRows(
            nostrConnectRelayDrafts.filter(
                (_, relayIndex) => relayIndex !== index,
            ),
        );
    }

    function resetNostrConnectRelaysToDefault() {
        nostrConnectRelayDrafts = createNip46ConnectionRelayDrafts(
            getDefaultNip46ConnectionRelayCandidates(),
        );
    }

    async function handleNostrConnectRegenerate(): Promise<void> {
        if (
            activeRemoteSignerTab !== "qr" ||
            nostrConnectRelayValidation.errorKey !== null ||
            !nostrConnectRelaySignature
        ) {
            return;
        }

        if (isNostrConnectPending) {
            onNostrConnectCancel?.();
        }

        lastRequestedNostrConnectSignature = nostrConnectRelaySignature;
        await onNostrConnectStart?.(nostrConnectRelayValidation.relays);
    }

    function handleOpenNostrConnectUri() {
        if (!nip46NostrConnectUri) {
            return;
        }

        const openedUri = nip46NostrConnectUri;
        cleanupNostrConnectDirectOpenHint();
        pendingDirectOpenHintUri = openedUri;
        isNostrConnectOpeningSigner = true;
        openNip46ConnectionUri(openedUri);

        nostrConnectDirectOpenHintTimer = setTimeout(() => {
            nostrConnectDirectOpenHintTimer = undefined;

            if (
                typeof document !== "undefined" &&
                document.visibilityState !== "visible"
            ) {
                cleanupNostrConnectDirectOpenHint();
                return;
            }

            if (
                open &&
                activeRemoteSignerTab === "qr" &&
                (isPreparingNip46NostrConnect || isWaitingNip46NostrConnect) &&
                !isNostrConnectHandshakeStarted &&
                nip46NostrConnectUri === openedUri &&
                pendingDirectOpenHintUri === openedUri
            ) {
                showNostrConnectDirectOpenHint = true;
                nostrConnectDirectOpenHintTimer = setTimeout(() => {
                    showNostrConnectDirectOpenHint = false;
                    nostrConnectDirectOpenHintTimer = undefined;
                }, NOSTRCONNECT_DIRECT_OPEN_HINT_DURATION_MS);
                return;
            }

            cleanupNostrConnectDirectOpenHint();
        }, NOSTRCONNECT_DIRECT_OPEN_HINT_DELAY_MS);
    }

    async function handleCopyNostrConnectUri(): Promise<boolean> {
        if (!nip46NostrConnectUri) {
            return false;
        }

        const copied = await tryCopyToClipboard(
            nip46NostrConnectUri,
            "nostrconnect",
        );
        hasCopiedNostrConnectUri = copied;
        return copied;
    }

    let resolvedRemoteNostrConnectErrorMessage = $derived(
        nip46NostrConnectErrorMessage
            ? resolveNostrConnectErrorMessage(nip46NostrConnectErrorMessage)
            : "",
    );
    let displayedNostrConnectErrorMessage = $derived(
        activeRemoteSignerTab === "qr"
            ? resolvedRemoteNostrConnectErrorMessage ||
                  localNostrConnectErrorMessage
            : "",
    );
</script>

<div class="remote-signer-section">
    <Button
        type="button"
        shape="square"
        ariaLabel={isNostrConnectHandshakeStarted
            ? $_("loginDialog.nostrconnect_handshake_started")
            : isNostrConnectOpeningSigner
              ? $_("loginDialog.nostrconnect_opening_signer")
              : $_("loginDialog.nostrconnect_open")}
        onClick={handleOpenNostrConnectUri}
        disabled={isNostrConnectPreparing ||
            !nip46NostrConnectUri ||
            isNostrConnectOpeningSigner ||
            isNostrConnectHandshakeStarted}
        className="nostrconnect-open-btn login-method-card u-control {(isNostrConnectPreparing &&
            !nip46NostrConnectUri) ||
        isNostrConnectOpeningSigner ||
        isNostrConnectHandshakeStarted
            ? 'loading'
            : ''}"
        data-testid="nostrconnect-open-button"
    >
        {#if isNostrConnectPreparing && !nip46NostrConnectUri}
            <LoadingPlaceholder
                text={$_("loginDialog.nostrconnect_preparing")}
                showLoader={true}
            />
        {:else if isNostrConnectHandshakeStarted}
            <LoadingPlaceholder
                text={$_("loginDialog.nostrconnect_handshake_started")}
                showLoader={true}
            />
        {:else if isNostrConnectOpeningSigner}
            <LoadingPlaceholder
                text={$_("loginDialog.nostrconnect_opening_signer")}
                showLoader={true}
            />
        {:else}
            <LoginMethodCardContent
                icon="remote-signer"
                title={$_("loginDialog.remote_signer_title")}
                description={$_("loginDialog.remote_signer_description")}
            />
        {/if}
    </Button>

    <details class="remote-signer-details">
        <summary>{$_("loginDialog.nostrconnect_input_title")}</summary>

        <Tabs.Root
            value={activeRemoteSignerTab}
            onValueChange={(value) =>
                selectRemoteSignerTab(value as RemoteSignerTab)}
            class="remote-signer-tabs"
        >
            <Tabs.List class="remote-signer-tab-list">
                <Tabs.Trigger
                    value="qr"
                    class="remote-signer-tab"
                    data-testid="nostrconnect-qr-tab"
                >
                    {$_("loginDialog.nostrconnect_qr_tab")}
                </Tabs.Trigger>
                <Tabs.Trigger
                    value="bunker"
                    class="remote-signer-tab"
                    data-testid="nostrconnect-bunker-tab"
                >
                    {$_("loginDialog.nostrconnect_bunker_tab")}
                </Tabs.Trigger>
            </Tabs.List>

            {#if activeRemoteSignerTab === "qr"}
                <Tabs.Content
                    value="qr"
                    class="remote-signer-panel nostrconnect-panel"
                >
                    {#if nip46NostrConnectUri}
                        <div
                            class="nostrconnect-qr-shell"
                            data-testid="nostrconnect-qr-code"
                        >
                            <QrCodeDisplay
                                value={nip46NostrConnectUri}
                                label={$_(
                                    "loginDialog.nostrconnect_qr_alt",
                                )}
                            />
                        </div>
                    {:else if isNostrConnectPreparing}
                        <div class="nostrconnect-qr-loading">
                            <LoadingPlaceholder
                                text={true}
                                showLoader={true}
                            />
                        </div>
                    {/if}

                    <div class="nostrconnect-uri-card">
                        <div
                            class="nostrconnect-uri"
                            data-testid="nostrconnect-uri"
                        >
                            <input
                                type="text"
                                readonly
                                value={nip46NostrConnectUri || ""}
                                spellcheck="false"
                                autocomplete="off"
                                title={nip46NostrConnectUri || ""}
                            />
                            <Button
                                type="button"
                                variant="copy"
                                shape="square"
                                contentLayout="icon"
                                onClick={handleCopyNostrConnectUri}
                                floatingMessage={$_("common.copySuccess")}
                                disabled={isNostrConnectPreparing ||
                                    !nip46NostrConnectUri}
                                className="nostrconnect-copy-btn"
                                ariaLabel={hasCopiedNostrConnectUri
                                    ? $_("loginDialog.nostrconnect_copied")
                                    : $_("loginDialog.nostrconnect_copy")}
                                data-testid="nostrconnect-copy-button"
                            >
                                <div
                                    class="copy-icon svg-icon"
                                    aria-hidden="true"
                                ></div>
                            </Button>
                        </div>
                    </div>

                    <div
                        class="section-feedback info nostrconnect-status"
                        role="status"
                    >
                        {#if isNostrConnectPreparing}
                            {$_("loginDialog.nostrconnect_preparing")}
                        {:else if isNostrConnectOpeningSigner}
                            <LoadingPlaceholder
                                text={$_(
                                    "loginDialog.nostrconnect_opening_signer",
                                )}
                                showLoader={true}
                            />
                        {:else if isNostrConnectHandshakeStarted}
                            <LoadingPlaceholder
                                text={$_(
                                    "loginDialog.nostrconnect_handshake_started",
                                )}
                                showLoader={true}
                            />
                        {:else if isWaitingNip46NostrConnect}
                            {$_("loginDialog.nostrconnect_waiting")}
                        {:else}
                            {$_("loginDialog.nostrconnect_idle")}
                        {/if}
                    </div>

                    <div class="nostrconnect-relay-settings">
                        <div class="nostrconnect-relay-settings-header">
                            <div
                                class="nostrconnect-relay-settings-title-row"
                            >
                                <span
                                    class="nostrconnect-relay-settings-title"
                                    >{$_(
                                        "loginDialog.nostrconnect_edit_relays",
                                    )}</span
                                >
                                <InfoPopoverButton
                                    side="top"
                                    sideOffset={8}
                                    ariaLabel={$_(
                                        "loginDialog.nostrconnect_relay_settings_description",
                                    )}
                                >
                                    <div class="nostrconnect-relay-popover">
                                        <div>
                                            {$_(
                                                "loginDialog.nostrconnect_relay_hint",
                                            )}
                                        </div>
                                        <div>
                                            {$_(
                                                "loginDialog.nostrconnect_relay_update_hint",
                                            )}
                                        </div>
                                        <div>
                                            {$_(
                                                "loginDialog.nostrconnect_relay_switch_hint",
                                            )}
                                        </div>
                                    </div>
                                </InfoPopoverButton>
                            </div>
                        </div>

                        <div class="nostrconnect-relay-editor-list">
                            {#each nostrConnectRelayDrafts as relay, index}
                                <div class="nostrconnect-relay-row">
                                    <input
                                        type="url"
                                        value={relay}
                                        class="nostrconnect-relay-field"
                                        placeholder={$_(
                                            "loginDialog.nostrconnect_relay_placeholder",
                                        )}
                                        oninput={(event) =>
                                            updateNostrConnectRelayDraft(
                                                index,
                                                (
                                                    event.currentTarget as HTMLInputElement
                                                ).value,
                                            )}
                                    />
                                    <Button
                                        type="button"
                                        variant="close"
                                        shape="square"
                                        className="nostrconnect-remove-relay-btn"
                                        ariaLabel={$_(
                                            "loginDialog.nostrconnect_remove_relay",
                                        )}
                                        onClick={() =>
                                            removeNostrConnectRelayDraft(
                                                index,
                                            )}
                                        disabled={nostrConnectRelayDrafts.length ===
                                            1 && !relay.trim()}
                                    >
                                        <div
                                            class="close-icon svg-icon"
                                            aria-hidden="true"
                                        ></div>
                                    </Button>
                                </div>
                            {/each}
                        </div>

                        <div class="nostrconnect-relay-editor-actions">
                            <Button
                                type="button"
                                variant="primary"
                                className="nostrconnect-relay-action"
                                onClick={handleNostrConnectRegenerate}
                                disabled={isNostrConnectRegenerateDisabled}
                                data-testid="nostrconnect-regenerate"
                            >
                                {$_("loginDialog.nostrconnect_generate")}
                            </Button>
                            <Button
                                type="button"
                                variant="secondary"
                                className="nostrconnect-relay-action outlined"
                                onClick={addNostrConnectRelayDraft}
                            >
                                {$_("loginDialog.nostrconnect_add_relay")}
                            </Button>
                            <Button
                                type="button"
                                variant="secondary"
                                className="nostrconnect-relay-action outlined"
                                onClick={resetNostrConnectRelaysToDefault}
                                data-testid="nostrconnect-reset-relays"
                            >
                                {$_(
                                    "loginDialog.nostrconnect_reset_relays",
                                )}
                            </Button>
                        </div>
                    </div>

                    {#if displayedNostrConnectErrorMessage}
                        <div
                            class="section-feedback error"
                            aria-live="polite"
                            role="alert"
                        >
                            {displayedNostrConnectErrorMessage}
                        </div>
                    {/if}
                </Tabs.Content>
            {:else}
                <Tabs.Content
                    value="bunker"
                    class="remote-signer-panel bunker-panel"
                >
                    <form
                        novalidate
                        onsubmit={(e) => {
                            e.preventDefault();
                            handleNip46Login();
                        }}
                    >
                        <div class="bunker-input-row">
                            <div class="input-shell">
                                <input
                                    type="password"
                                    value={bunkerUrl}
                                    placeholder="bunker://..."
                                    class="bunker-input u-control"
                                    required
                                    autocomplete="off"
                                    bind:this={bunkerInputEl}
                                    disabled={isLoadingNip46}
                                    oninput={handleBunkerInput}
                                />
                                {#if bunkerUrl.length > 0}
                                    <Button
                                        variant="secondary"
                                        type="button"
                                        className="clear-input-btn"
                                        ariaLabel={clearInputLabel}
                                        onClick={handleClearBunkerUrl}
                                        onmousedown={preventKeyboardFocusChange}
                                        ontouchstart={preventKeyboardFocusChange}
                                        disabled={isLoadingNip46}
                                    >
                                        <div
                                            class="clear-input-icon svg-icon"
                                            aria-hidden="true"
                                        ></div>
                                    </Button>
                                {/if}
                            </div>
                            <Button
                                variant="primary"
                                shape="square"
                                type="submit"
                                disabled={isLoadingNip46}
                                className="bunker-connect-btn u-control {isLoadingNip46
                                    ? 'loading'
                                    : ''}"
                            >
                                {#if isLoadingNip46}
                                    <LoadingPlaceholder showLoader={true} />
                                {:else}
                                    {$_("loginDialog.bunker_connect")}
                                {/if}
                            </Button>
                        </div>

                        {#if nip46ErrorMessage}
                            <div
                                class="section-feedback error"
                                aria-live="polite"
                                role="alert"
                            >
                                {nip46ErrorMessage}
                            </div>
                        {/if}
                    </form>
                </Tabs.Content>
            {/if}
        </Tabs.Root>
    </details>
</div>

<FloatingMessage show={showNostrConnectDirectOpenHint} variant="top-right">
    <div>{$_("loginDialog.nostrconnect_direct_open_hint")}</div>
</FloatingMessage>

<style>
    .remote-signer-section {
        display: flex;
        flex-direction: column;
        width: 100%;
        gap: 6px;
    }

    :global(.remote-signer-panel) {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    /* Matches the login method cards: same surface and border. */
    .remote-signer-details {
        width: 100%;
        box-sizing: border-box;
        background: var(--dialog-bg2);
        border: 1px solid var(--border-hr);
    }

    .remote-signer-details summary {
        padding: 12px 14px;
        cursor: pointer;
        font-size: 0.95rem;
        font-weight: 600;
    }

    :global(.nostrconnect-open-btn.loading) {
        cursor: not-allowed;
    }

    :global(.remote-signer-tabs) {
        display: flex;
        flex-direction: column;
        padding: 0 12px 12px;
        gap: 10px;
    }

    :global(.remote-signer-tab-list) {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    /* A segmented switch: the chosen tab is tinted and underlined in the theme color. */
    :global(.ehagaki-app-root .remote-signer-tab) {
        --btn-bg: var(--dialog-bg);
        background: var(--btn-bg);
        color: var(--text-light);
        padding: 12px 16px;
        border: 1px solid var(--border-hr);
        border-bottom: 2px solid var(--border-hr);
        font-size: 0.95rem;
        font-weight: 600;
        cursor: pointer;
    }

    :global(.ehagaki-app-root .remote-signer-tab[data-state="active"]) {
        --btn-bg: color-mix(in srgb, var(--dialog-bg), var(--theme) 14%);
        background: var(--btn-bg);
        color: var(--text);
        border-bottom-color: var(--theme);
    }

    .nostrconnect-qr-shell,
    .nostrconnect-qr-loading {
        width: 100%;
    }

    .nostrconnect-qr-loading {
        min-height: 320px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: var(--dialog-bg);
        border: 1px solid var(--border-hr);
    }

    .nostrconnect-uri-card {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .nostrconnect-uri {
        display: flex;
        align-items: center;
        position: relative;
        height: 44px;
        padding: 0 48px 0 12px;
        background: var(--dialog-bg);
        border: 1px solid var(--border-hr);
        font-family: monospace;
        font-size: 0.9rem;
    }

    .nostrconnect-uri input {
        width: 100%;
        border: none;
        background: transparent;
        font-family: inherit;
        font-size: inherit;
        outline: none;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    :global(button.nostrconnect-copy-btn.copy) {
        position: absolute;
        inset: 0 0 0 auto;
        width: 44px;
        min-width: 44px;
        height: 100%;
        flex: 0 0 44px;
        --btn-bg: transparent;
        border-inline-start: 1px solid var(--border-hr);
        z-index: 1;
    }

    :global(button.nostrconnect-copy-btn .copy-icon) {
        width: 18px;
        height: 18px;
        mask-image: url("/icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .nostrconnect-relay-editor-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }

    .nostrconnect-relay-settings {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 4px 12px 12px;
        background: var(--dialog-bg);
        border: 1px solid var(--border-hr);
    }

    :global(.nostrconnect-relay-editor-actions button.nostrconnect-relay-action) {
        min-height: 40px;
    }

    /* Quiet outlined buttons, so the green apply button stays the main one. */
    :global(.ehagaki-app-root .nostrconnect-relay-editor-actions button.nostrconnect-relay-action.outlined) {
        --btn-bg: transparent;
        --text: var(--text);
        border: 1px solid var(--border-hr);
        color: var(--text);
    }

    @media (hover: hover) and (pointer: fine) {
        :global(.ehagaki-app-root .nostrconnect-relay-editor-actions button.nostrconnect-relay-action.outlined:hover:not(:disabled)) {
            border-color: var(--theme);
            background: color-mix(in srgb, transparent, var(--theme) 8%);
            color: var(--text);
        }
    }

    .nostrconnect-relay-settings-title-row {
        display: flex;
        align-items: center;
    }

    .nostrconnect-relay-settings-title {
        font-weight: 600;
    }

    .nostrconnect-relay-popover {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .nostrconnect-relay-editor-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .nostrconnect-relay-row {
        display: flex;
        align-items: stretch;
        height: 40px;

        :global(.nostrconnect-remove-relay-btn) {
            width: auto;
            height: auto;
            --btn-bg: var(--dialog-bg2);
            border: 1px solid var(--border-hr);
            border-inline-start: none;
            opacity: 1;
            aspect-ratio: 1;

            :global(.close-icon) {
                --svg: currentColor;
                width: 24px;
                height: 24px;
            }
        }
    }

    .nostrconnect-relay-field {
        flex: 1;
        width: auto;
        height: auto;
        min-width: 0;
        padding: 0 0.75rem;
        background: var(--dialog-bg2);
        border: 1px solid var(--border-hr);
        font-family: monospace;
        font-size: 0.95rem;
    }
</style>
