<script lang="ts">
    import IconTile from "../IconTile.svelte";

    interface Props {
        /** Which icon to show in the tile. */
        icon: "extension" | "passkey" | "remote-signer" | "parent-client";
        title: string;
        description?: string;
        /** Shows the trailing arrow that marks the card as an action. */
        showArrow?: boolean;
    }

    let { icon, title, description, showArrow = true }: Props = $props();
</script>

<IconTile>
    <span class="method-icon svg-icon {icon}"></span>
</IconTile>
<span class="method-text">
    <span class="btn-text">{title}</span>
    {#if description}
        <span class="method-description">{description}</span>
    {/if}
</span>
{#if showArrow}
    <span class="method-arrow svg-icon" aria-hidden="true"></span>
{/if}

<style>
    .method-icon.extension {
        mask-image: url("/icons/extension_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }

    .method-icon.passkey {
        mask-image: url("/icons/passkey_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }

    .method-icon.remote-signer {
        mask-image: url("/icons/shield_locked_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }

    .method-icon.parent-client {
        mask-image: url("/icons/account_circle_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .method-text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    .method-text .btn-text {
        color: var(--text);
        font-size: 1.05rem;
        font-weight: 600;
        line-height: 1.3;
        overflow-wrap: anywhere;
    }

    .method-description {
        color: var(--text-light);
        font-size: 0.85rem;
        font-weight: 400;
        line-height: 1.35;
        overflow-wrap: anywhere;
    }

    @media (hover: hover) and (pointer: fine) {
        :global(button.login-method-card:hover:not(:disabled)) .method-arrow {
            translate: 4px 0;
        }
    }

    .method-arrow {
        transition: translate var(--motion-base) var(--ease-out);
        flex: 0 0 auto;
        --svg: var(--text-light);
        --icon-size: 24px;
        mask-image: url("/icons/keyboard_arrow_right_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
</style>
