<script lang="ts">
    import { _ } from "svelte-i18n";
    import Button from "../Button.svelte";
    import InfoPopoverButton from "../InfoPopoverButton.svelte";
    import LoadingPlaceholder from "../LoadingPlaceholder.svelte";
    import LoginMethodCardContent from "./LoginMethodCardContent.svelte";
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
    <div class="nosskey-card-row">
    <Button
        shape="square"
        className="nosskey-login-button login-method-card u-control {nosskeyBusy ? 'loading' : ''}"
        onClick={() => void onNosskeyLogin?.()}
        {disabled}
    >
        {#if nosskeyBusy}
            <LoadingPlaceholder text={$_("nosskey.preparing")} showLoader={true} />
        {:else}
            <LoginMethodCardContent
                icon="passkey"
                title={$_("nosskey.login")}
                description={$_("nosskey.login_hint")}
                showArrow={false}
            />
        {/if}
    </Button>
    {#if !nosskeyBusy}
        <span class="nosskey-info">
            <InfoPopoverButton side="top" sideOffset={8} ariaLabel={$_("nosskey.limits_title")}>
                <div class="nosskey-limits-popover">
                    <div>{$_("nosskey.limit_relay_auth")}</div>
                    <div>{$_("nosskey.limit_approvals")}</div>
                    <a class="nosskey-site-link" href="https://nosskey.app/" target="_blank" rel="noopener noreferrer">
                        <span>{$_("nosskey.open_site")}</span>
                        <span class="open-icon svg-icon" aria-hidden="true"></span>
                    </a>
                </div>
            </InfoPopoverButton>
        </span>
    {/if}
    </div>

    {#if nosskeyBusy && onCancelNosskeyLogin}
        <Button
            variant="secondary"
            shape="square"
            className="nosskey-cancel-button"
            onClick={onCancelNosskeyLogin}
        >
            {$_("nosskey.cancel")}
        </Button>
    {/if}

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

    /* The info button sits over the card's right edge, outside the button. */
    .nosskey-card-row {
        position: relative;
        display: flex;
    }

    .nosskey-info {
        position: absolute;
        inset-block: 0;
        inset-inline-end: 6px;
        display: flex;
        align-items: center;
    }

    /* Must outrank LoginDialog's card padding, so the hint never runs under the info button. */
    :global(.ehagaki-app-root .login-dialog .nosskey-card-row button.nosskey-login-button) {
        padding-inline-end: 52px;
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

    .nosskey-site-link {
        display: inline-flex;
        align-items: center;
        align-self: flex-start;
        gap: 4px;
        min-height: 40px;
        color: inherit;
        font-weight: 600;
        text-decoration: underline;
        text-underline-offset: 2px;
    }

    .open-icon {
        --icon-size: 18px;
        background-color: currentColor;
        mask-image: url("/icons/open_in_new_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.nosskey-login-button.loading) {
        cursor: not-allowed;
    }
</style>
