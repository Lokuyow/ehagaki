<script lang="ts">
    import { _ } from "svelte-i18n";

    interface Props {
        /** `invalid`: the receipt failed NIP-57 checks. `profileZap`: the zap targets a profile, not an event. */
        kind: "invalid" | "profileZap";
    }

    let { kind }: Props = $props();
</script>

{#if kind === "invalid"}
    <p class="zap-receipt-invalid" role="status">{$_("zap.receipt.invalid")}</p>
{:else}
    <p class="zap-receipt-profile-zap">{$_("zap.receipt.profileZap")}</p>
{/if}

<style>
    p {
        margin: 0;
        color: var(--text-muted);
        font-size: 0.875rem;
    }
</style>
