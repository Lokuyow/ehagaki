<script lang="ts">
    import { _ } from "svelte-i18n";
    import Button from "../Button.svelte";
    import InfoPopoverButton from "../InfoPopoverButton.svelte";
    import LoadingPlaceholder from "../LoadingPlaceholder.svelte";
    import NosskeyNotice from "../NosskeyNotice.svelte";

    interface Props {
        nosskeyBusy?: boolean;
        /** Disables the login button while another login is in progress. */
        disabled?: boolean;
        onNosskeyLogin: () => Promise<void>;
        onCancelNosskeyLogin?: () => void;
    }

    let {
        nosskeyBusy = false,
        disabled = false,
        onNosskeyLogin,
        onCancelNosskeyLogin,
    }: Props = $props();
</script>

<section class="nosskey-login-section" aria-label={$_("nosskey.badge")}>
    <Button
        variant="primary"
        shape="square"
        className="nosskey-login-button login-method-card u-control {nosskeyBusy ? 'loading' : ''}"
        onClick={() => void onNosskeyLogin?.()}
        {disabled}
    >
        {#if nosskeyBusy}
            <LoadingPlaceholder text={$_("nosskey.preparing")} showLoader={true} />
        {:else}
            <div class="passkey-icon svg-icon" aria-hidden="true"></div>
            <span class="btn-text">{$_("nosskey.login")}</span>
        {/if}
    </Button>

    {#if nosskeyBusy && onCancelNosskeyLogin}
        <Button
            variant="secondary"
            shape="rounded"
            className="nosskey-cancel-button"
            onClick={onCancelNosskeyLogin}
        >
            {$_("nosskey.cancel")}
        </Button>
    {/if}

    <div class="nosskey-hint-row">
        <span class="section-feedback info">{$_("nosskey.login_hint")}</span>
        <InfoPopoverButton side="top" sideOffset={8} ariaLabel={$_("nosskey.limits_title")}>
            <div class="nosskey-limits-popover">
                <div>{$_("nosskey.limit_relay_auth")}</div>
                <div>{$_("nosskey.limit_approvals")}</div>
            </div>
        </InfoPopoverButton>
    </div>

    <NosskeyNotice />
</section>

<style>
    .nosskey-login-section {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        width: 100%;
        gap: 6px;
    }

    .nosskey-hint-row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 2px;

        .section-feedback {
            min-width: 0;
        }
    }

    :global(.nosskey-login-section .nosskey-cancel-button) {
        align-self: center;
        min-width: 120px;
    }

    .nosskey-limits-popover {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-width: min(320px, calc(100vw - 48px));
    }

    :global(.nosskey-login-button.primary) {
        flex-shrink: 0;
        position: relative;
        overflow: hidden;

        .btn-text {
            font-size: 1.125rem;
        }
    }

    :global(.nosskey-login-button.loading) {
        cursor: not-allowed;
    }

    .svg-icon.passkey-icon {
        mask-image: url("/icons/passkey_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
        width: 32px;
        height: 32px;
    }
</style>
