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
        description: string;
        available: boolean;
    }

    let items = $derived(methods.map((method): Item => {
        switch (method) {
            case "nip07":
                return {
                    method,
                    icon: "extension",
                    title: messages.nip07Title,
                    description: running === "nip07"
                        ? messages.nip07Waiting
                        : nip07Available ? messages.nip07Description : messages.nip07Missing,
                    available: nip07Available,
                };
            case "nosskey":
                return {
                    method,
                    icon: "passkey",
                    title: messages.nosskeyTitle,
                    description: running === "nosskey"
                        ? messages.nosskeyWaiting
                        : nosskeySupported ? messages.nosskeyDescription : messages.errorNosskeyUnavailable,
                    available: nosskeySupported,
                };
            case "nip46":
                return {
                    method,
                    icon: "remote",
                    title: messages.nip46Title,
                    description: messages.nip46Description,
                    available: true,
                };
            case "nsec":
                return {
                    method,
                    icon: "key",
                    title: messages.nsecTitle,
                    description: messages.nsecDescription,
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
                class={{ unavailable: !item.available }}
                disabled={!item.available || running !== null}
                aria-busy={running === item.method}
                onclick={() => onSelect(item.method)}
            >
                <span class="tile"><Icon name={item.icon} /></span>
                <span class="text">
                    <span class="title">{item.title}</span>
                    <span class="description">{item.description}</span>
                </span>
                {#if item.available}
                    <span class="arrow"><Icon name="next" /></span>
                {/if}
            </button>
        </li>
    {/each}
</ul>

<style>
    ul {
        display: grid;
        gap: 10px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    button {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 68px;
        padding: 10px 12px;
        color: var(--text);
        font: inherit;
        text-align: start;
        background: var(--surface-raised);
        border: 1px solid var(--line);
        border-radius: var(--radius);
        cursor: pointer;
        transition: border-color 0.15s, background-color 0.15s;
    }

    button:disabled {
        cursor: default;
    }

    button.unavailable {
        background: none;
        border-style: dashed;
    }

    .tile {
        flex: none;
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        color: var(--accent-text);
        background: var(--accent-soft);
        border-radius: var(--radius);
    }

    .unavailable .tile {
        color: var(--text-soft);
        background: var(--surface-raised);
    }

    .text {
        flex: 1;
        display: grid;
        gap: 2px;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .title {
        font-weight: 600;
    }

    .description {
        color: var(--text-soft);
        font-size: 0.875rem;
    }

    .arrow {
        flex: none;
        color: var(--text-soft);
        --icon-size: 20px;
    }

    .unavailable .title {
        color: var(--text-soft);
    }

    @media (hover: hover) {
        button:hover:not(:disabled) {
            background: var(--accent-soft);
            border-color: var(--accent);
        }
    }
</style>
