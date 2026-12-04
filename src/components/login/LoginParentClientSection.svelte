<script lang="ts">
    import { _ } from "svelte-i18n";
    import Button from "../Button.svelte";
    import LoadingPlaceholder from "../LoadingPlaceholder.svelte";
    import LoginMethodCardContent from "./LoginMethodCardContent.svelte";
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
            <LoginMethodCardContent
                icon="parent-client"
                title={$_("loginDialog.login_with_parent_client")}
                description={$_("loginDialog.parent_client_hint")}
            />
        {/if}
    </Button>

    {#if parentClientErrorMessage}
        <div class="parent-client-feedback error" aria-live="polite" role="alert">
            {parentClientErrorMessage}
        </div>
    {/if}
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

    :global(.parent-client-login-button.loading) {
        cursor: not-allowed;
    }
</style>
