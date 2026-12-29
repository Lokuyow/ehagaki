<script lang="ts">
    import { _ } from 'svelte-i18n';
    import PostPreviewFooterActionButton from './PostPreviewFooterActionButton.svelte';
    import { profileMetadataCache } from '../lib/profileMetadataCache.svelte';
    import { extractLightningAddress } from '../lib/zap/zapCapability';

    interface Props {
        recipientPubkey: string;
        onZap: () => void;
    }

    let { recipientPubkey, onZap }: Props = $props();

    // Only a cached kind 0 we can read decides "no address". Unknown profiles stay enabled and the dialog explains.
    const metadataRaw = $derived(profileMetadataCache.getReactiveEntry(recipientPubkey)?.metadataRaw ?? null);
    const knownWithoutAddress = $derived(metadataRaw !== null && extractLightningAddress(metadataRaw) === null);
    const label = $derived($_(knownWithoutAddress ? 'zap.noLightningAddress' : 'zap.action'));
</script>

<PostPreviewFooterActionButton type="button" className="post-history-action-button post-preview-action-button zap-action-button"
    ariaLabel={label} tooltipContent={label}
    shape="rounded" contentLayout="icon" disabled={knownWithoutAddress} onClick={onZap}>
    <div class="zap-action-icon svg-icon" aria-hidden="true"></div>
</PostPreviewFooterActionButton>

<style>
    .zap-action-icon { --svg: currentColor; mask-image: url('/icons/bolt_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg'); }
</style>
