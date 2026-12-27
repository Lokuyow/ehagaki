<svelte:options css="injected" />

<!--
    A gray shape in the place of what is still being looked up, in the size that
    its parent gives it. Nothing for a screen reader. What is found at once never
    shows it, as it stays invisible at first.
-->
<span class="skeleton" aria-hidden="true"></span>

<style>
    .skeleton {
        display: inline-block;
        width: 100%;
        height: 100%;
        vertical-align: middle;
        background: var(--line);
        border-radius: inherit;
        animation:
            appear 200ms ease-out 200ms backwards,
            pulse 1200ms ease-in-out 400ms infinite alternate;
    }

    @keyframes appear {
        from {
            opacity: 0;
        }
    }

    @keyframes pulse {
        to {
            opacity: 0.4;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .skeleton {
            animation: appear 1ms 200ms backwards;
        }
    }
</style>
