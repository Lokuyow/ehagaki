/** A setting that can change later, and who follows it. */
export interface Live<T> {
    readonly value: T;
    set(value: T): void;
    /** Calls the listener on every change; returns the unsubscribe. */
    subscribe(listener: () => void): () => void;
}

export function createLive<T>(value: T): Live<T> {
    const listeners = new Set<() => void>();
    return {
        get value() { return value; },
        set(next) {
            if (next === value) return;
            value = next;
            for (const listener of [...listeners]) listener();
        },
        subscribe(listener) {
            listeners.add(listener);
            return () => { listeners.delete(listener); };
        },
    };
}
