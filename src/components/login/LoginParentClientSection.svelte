<script lang="ts">
    import { _ } from "svelte-i18n";
    import Button from "../Button.svelte";
    import LoadingPlaceholder from "../LoadingPlaceholder.svelte";
    import { useOnDialogOpen } from "../../lib/hooks/useOnDialogOpen.svelte";

    interface Props {
        /** Whether the login dialog is open; the error clears each time it opens. */
        open: boolean;
        isLoadingParentClient?: boolean;
        onParentClientLogin?: () => Promise<string | undefined>;
        /** Runs before this login starts. */
        onBeforeLogin?: () => void;
    }

    let {
        open,
        isLoadingParentClient = false,
        onParentClientLogin,
        onBeforeLogin,
    }: Props = $props();

    let parentClientErrorMessage = $state("");

    useOnDialogOpen(
        () => open,
        () => {
            parentClientErrorMessage = "";
        },
    );

    function resolveParentClientErrorMessage(errorMessage: string): string {
        switch (errorMessage) {
            case "parent_client_not_available":
                return $_("loginDialog.parent_client_not_available");
            case "parent_client_timeout":
                return $_("loginDialog.parent_client_timeout");
            case "parent_client_auth_rejected":
                return $_("loginDialog.parent_client_auth_rejected");
            case "parent_client_not_logged_in":
                return $_("loginDialog.parent_client_not_logged_in");
            case "parent_client_disconnected":
                return $_("loginDialog.parent_client_disconnected");
            case "parent_client_invalid_response":
                return $_("loginDialog.parent_client_invalid_response");
            case "parent_client_auth_error":
                return $_("loginDialog.parent_client_auth_error");
            default:
                return errorMessage.startsWith("parent_client_")
                    ? $_("loginDialog.parent_client_auth_error")
                    : errorMessage;
        }
    }

    async function handleParentClientLogin() {
        onBeforeLogin?.();
        parentClientErrorMessage = "";
        const errorMessage = await onParentClientLogin?.();
        if (errorMessage) {
            parentClientErrorMessage =
                resolveParentClientErrorMessage(errorMessage);
        }
    }
</script>

<div class="parent-client-section">
    <Button
        variant="primary"
        shape="square"
        className="parent-client-login-button login-method-card u-control {isLoadingParentClient
            ? 'loading'
            : ''}"
        onClick={handleParentClientLogin}
        disabled={isLoadingParentClient}
    >
        {#if isLoadingParentClient}
            <LoadingPlaceholder text={true} showLoader={true} />
        {:else}
            <div class="parent-client-icon svg-icon"></div>
            <span class="btn-text"
                >{$_("loginDialog.login_with_parent_client")}</span
            >
        {/if}
    </Button>

    <div
        class="parent-client-feedback {parentClientErrorMessage
            ? 'error'
            : 'info'}"
        aria-live="polite"
        role={parentClientErrorMessage ? "alert" : "status"}
    >
        {parentClientErrorMessage ||
            $_("loginDialog.parent_client_hint")}
    </div>
</div>

<style>
    .parent-client-section {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: stretch;
        width: 100%;
        gap: 6px;
    }

    :global(.parent-client-login-button.primary) {
        flex-shrink: 0;
        position: relative;
        overflow: hidden;

        .btn-text {
            font-size: 1.125rem;
        }
    }

    :global(.parent-client-login-button.loading) {
        cursor: not-allowed;
    }

    .svg-icon.parent-client-icon {
        mask-image: url("/icons/account_circle_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        width: 32px;
        height: 32px;
    }
</style>
