<svelte:options css="injected" />

<script lang="ts">
    import type { KeyttenMethod } from "../createKeytten";
    import type { Messages } from "../i18n";
    import Icon, { type IconName } from "./Icon.svelte";

    interface Props {
        methods: readonly KeyttenMethod[];
        messages: Messages;
        /** False once the page was given time to get an extension and has none. */
        nip07Available: boolean;
        nosskeySupported: boolean;
        /** The method whose login runs now. */
        running: KeyttenMethod | null;
        onSelect: (method: KeyttenMethod) => void;
    }

    let { methods, messages, nip07Available, nosskeySupported, running, onSelect }: Props = $props();

    interface Item {
        method: KeyttenMethod;
        icon: IconName;
        title: string;
        /** What it waits for, or why it cannot be used. */
        note: string;
        available: boolean;
    }

    let items = $derived(methods.map((method): Item => {
        switch (method) {
            case "nip07":
                return {
                    method,
                    icon: "extension",
                    title: messages.nip07Title,
                    note: running === "nip07"
                        ? messages.nip07Waiting
                        : nip07Available ? "" : messages.nip07Missing,
                    available: nip07Available,
                };
            case "nosskey":
                return {
                    method,
                    icon: "passkey",
                    title: messages.nosskeyTitle,
                    note: running === "nosskey"
                        ? messages.nosskeyWaiting
                        : nosskeySupported ? "" : messages.errorNosskeyUnavailable,
                    available: nosskeySupported,
                };
            case "nip46":
                return {
                    method,
                    icon: "remote",
                    title: messages.nip46Title,
                    note: "",
                    available: true,
                };
            case "nsec":
                return {
                    method,
                    icon: "key",
                    title: messages.nsecTitle,
                    note: "",
                    available: true,
                };
        }
    }));
</script>

<ul>
    {#each items as item (item.method)}
        <li>
            <button
                type="button"
                data-method={item.method}
                disabled={!item.available || running !== null}
                aria-busy={running === item.method}
                onclick={() => onSelect(item.method)}
            >
                <Icon name={item.icon} />
                <span class="text">
                    {item.title}
                    {#if item.note}
                        <small>{item.note}</small>
                    {/if}
                </span>
            </button>
        </li>
    {/each}
</ul>

<style>
    ul {
        display: grid;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    button {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 48px;
        padding: 8px 12px;
        color: var(--text);
        font: inherit;
        text-align: start;
        background: none;
        border: 1px solid var(--line);
        border-radius: var(--radius);
        cursor: pointer;
    }

    button:disabled {
        color: var(--text-soft);
        cursor: default;
    }

    .text {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    small {
        display: block;
        color: var(--text-soft);
        font-size: 0.8125rem;
    }

    @media (hover: hover) {
        button:hover:not(:disabled) {
            background: var(--surface-raised);
        }
    }
</style>
