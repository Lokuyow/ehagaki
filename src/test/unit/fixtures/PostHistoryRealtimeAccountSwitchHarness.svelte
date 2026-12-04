<script lang="ts">
    import type { RxNostr } from "rx-nostr";
    import { untrack } from "svelte";
    import {
        usePostHistoryAuthoredPostsRealtime,
    } from "../../../lib/hooks/usePostHistoryAuthoredPostsRealtime.svelte";
    import {
        usePostHistoryInboundInteractionsRealtime,
    } from "../../../lib/hooks/usePostHistoryInboundInteractionsRealtime.svelte";
    import type { RelayConfig } from "../../../lib/types";

    interface Props {
        initialPubkeyHex: string;
        initialRxNostr: RxNostr;
        initialRelayConfig: RelayConfig | null;
    }

    let { initialPubkeyHex, initialRxNostr, initialRelayConfig }: Props = $props();

    // Mirrors App.svelte: the account session controller replaces these while
    // both realtime hooks stay mounted.
    let pubkeyHex: string | null = $state(untrack(() => initialPubkeyHex));
    let rxNostr: RxNostr | undefined = $state(untrack(() => initialRxNostr));
    let relayConfig: RelayConfig | null = $state(untrack(() => initialRelayConfig));

    usePostHistoryAuthoredPostsRealtime({
        getIsAuthenticated: () => pubkeyHex !== null,
        getPubkeyHex: () => pubkeyHex,
        getRxNostr: () => rxNostr,
        getRelayConfig: () => relayConfig,
    });

    usePostHistoryInboundInteractionsRealtime({
        getIsAuthenticated: () => pubkeyHex !== null,
        getPubkeyHex: () => pubkeyHex,
        getRxNostr: () => rxNostr,
        getRelayConfig: () => relayConfig,
    });

    export function getRxNostr(): RxNostr | undefined {
        return rxNostr;
    }

    export function setRxNostr(next: RxNostr | undefined): void {
        rxNostr = next;
    }

    export function setPubkeyHex(next: string | null): void {
        pubkeyHex = next;
    }

    export function setRelayConfig(next: RelayConfig | null): void {
        relayConfig = next;
    }
</script>
