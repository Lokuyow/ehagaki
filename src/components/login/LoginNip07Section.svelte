<script lang="ts">
    import { _ } from "svelte-i18n";
    import Button from "../Button.svelte";
    import LoadingPlaceholder from "../LoadingPlaceholder.svelte";
    import { useOnDialogOpen } from "../../lib/hooks/useOnDialogOpen.svelte";

    interface Props {
        /** Whether the login dialog is open; the error clears each time it opens. */
        open: boolean;
        isNip07Available?: boolean;
        isLoadingNip07?: boolean;
        onNip07Login: () => Promise<string | undefined>;
        /** Runs before this login starts. */
        onBeforeLogin?: () => void;
    }

    let {
        open,
        isNip07Available = false,
        isLoadingNip07 = false,
        onNip07Login,
        onBeforeLogin,
    }: Props = $props();

    let nip07ErrorMessage = $state("");

    useOnDialogOpen(
        () => open,
        () => {
            nip07ErrorMessage = "";
        },
    );

    function resolveNip07ErrorMessage(errorMessage: string): string {
        switch (errorMessage) {
            case "nip07_not_available":
                return $_("loginDialog.extension_not_found");
            case "nip07_auth_error":
                return $_("loginDialog.extension_login_failed");
            default:
                return errorMessage.startsWith("nip07_")
                    ? $_("loginDialog.extension_login_failed")
                    : errorMessage;
        }
    }

    async function handleNip07Login() {
        onBeforeLogin?.();
        nip07ErrorMessage = "";
        const errorMessage = await onNip07Login?.();
        if (errorMessage) {
            nip07ErrorMessage = resolveNip07ErrorMessage(errorMessage);
        }
    }
</script>

<div class="nip07-login-section">
    <Button
        variant="primary"
        shape="square"
        className="nip07-login-button u-control {isLoadingNip07
            ? 'loading'
            : ''}"
        onClick={handleNip07Login}
        disabled={isLoadingNip07 || !isNip07Available}
    >
        {#if isLoadingNip07}
            <LoadingPlaceholder text={true} showLoader={true} />
        {:else}
            <div class="extension-icon svg-icon"></div>
            <span class="btn-text"
                >{$_("loginDialog.login_with_extension")}</span
            >
        {/if}
    </Button>

    {#if nip07ErrorMessage || !isNip07Available}
        <div
            class="section-feedback {nip07ErrorMessage ? 'error' : 'info'}"
            aria-live="polite"
            role={nip07ErrorMessage ? "alert" : "status"}
        >
            {nip07ErrorMessage || $_("loginDialog.extension_not_found")}
        </div>
    {/if}
</div>

<style>
    .nip07-login-section {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: stretch;
        width: 100%;
        gap: 6px;
    }

    :global(.nip07-login-button.primary) {
        flex-shrink: 0;
        position: relative;
        overflow: hidden;

        .btn-text {
            font-size: 1.125rem;
        }
    }

    :global(.nip07-login-button.loading) {
        cursor: not-allowed;
    }

    .svg-icon.extension-icon {
        mask-image: url("/icons/extension_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
        width: 32px;
        height: 32px;
    }
</style>
