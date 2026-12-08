import { flushSync } from "svelte";
import { usePostHistoryQuotePreviews } from "../../lib/hooks/usePostHistoryQuotePreviews.svelte";

/**
 * Observes a reactive getter inside a real `$effect` root, recording every
 * emitted value so tests can assert exact re-evaluation counts.
 */
export function observeReactiveValue<T>(read: () => T) {
    const values: T[] = [];
    const dispose = $effect.root(() => {
        $effect(() => {
            values.push(read());
        });
    });
    flushSync();

    return {
        values,
        latest(): T | undefined {
            flushSync();
            return values.at(-1);
        },
        dispose,
    };
}

/**
 * Mounts `usePostHistoryQuotePreviews` inside an `$effect.root` scope for
 * headless reactivity measurement. Tests using this helper should mock
 * `svelte`'s `onDestroy` (e.g. `vi.mock("svelte", ...)`).
 */
export function mountQuotePreviewsTestScope(
    params: Parameters<typeof usePostHistoryQuotePreviews>[0],
) {
    let hook!: ReturnType<typeof usePostHistoryQuotePreviews>;
    const dispose = $effect.root(() => {
        hook = usePostHistoryQuotePreviews(params);
    });
    flushSync();

    return {
        hook,
        dispose,
    };
}
