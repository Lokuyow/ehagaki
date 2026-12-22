import { expect, vi } from "vitest";
import { createLoginStorageKeys } from "@ehagaki/nostr-login-core/storageKeys";

export type MockConsole = Console & {
    log: ReturnType<typeof vi.fn>;
    debug: ReturnType<typeof vi.fn>;
    info: ReturnType<typeof vi.fn>;
    warn: ReturnType<typeof vi.fn>;
    error: ReturnType<typeof vi.fn>;
};

export function createMockConsole(): MockConsole {
    return {
        log: vi.fn(),
        debug: vi.fn(),
        info: vi.fn(),
        warn: vi.fn(),
        error: vi.fn(),
    } as unknown as MockConsole;
}

/** An in-memory Storage whose methods tests may replace to simulate failures. */
export class MockStorage implements Storage {
    private store: Record<string, string> = {};

    get length() { return Object.keys(this.store).length; }

    getItem(key: string): string | null {
        return this.store[key] ?? null;
    }

    setItem(key: string, value: string): void {
        this.store[key] = value;
    }

    removeItem(key: string): void {
        delete this.store[key];
    }

    clear(): void {
        this.store = {};
    }

    key(index: number): string | null {
        return Object.keys(this.store)[index] ?? null;
    }
}

export interface Deferred<T> {
    promise: Promise<T>;
    resolve: (value?: T | PromiseLike<T>) => void;
    reject: (reason?: unknown) => void;
}

export function createDeferred<T>(): Deferred<T> {
    let resolve!: (value?: T | PromiseLike<T>) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((resolvePromise, rejectPromise) => {
        resolve = (value?: T | PromiseLike<T>) => {
            resolvePromise(value as T | PromiseLike<T>);
        };
        reject = rejectPromise;
    });

    return { promise, resolve, reject };
}

type ConsoleSpy = {
    mock: {
        calls: unknown[][];
    };
};

function collectValueStrings(value: unknown, seen: WeakSet<object>, result: string[]): void {
    if (typeof value === "string") {
        result.push(value);
        return;
    }
    if (value === null || typeof value === "number" || typeof value === "boolean" || typeof value === "bigint") {
        result.push(String(value));
        return;
    }
    if (typeof value !== "object" || seen.has(value)) {
        return;
    }
    seen.add(value);
    for (const key of Reflect.ownKeys(value)) {
        const descriptor = Object.getOwnPropertyDescriptor(value, key);
        if (descriptor && "value" in descriptor) {
            collectValueStrings(descriptor.value, seen, result);
        }
    }
}

/** Fails if any logged value contains one of `forbiddenValues` (keys, tokens). */
export function expectConsoleCallsNotToContain(
    spies: readonly ConsoleSpy[],
    forbiddenValues: readonly string[],
): void {
    const values: string[] = [];
    const seen = new WeakSet<object>();
    for (const spy of spies) {
        for (const call of spy.mock.calls) {
            for (const argument of call) {
                collectValueStrings(argument, seen, values);
            }
        }
    }
    for (const forbiddenValue of forbiddenValues) {
        expect(values.some((value) => value.includes(forbiddenValue))).toBe(false);
    }
}

/** Storage keys under a prefix of the tests' own, apart from any client's. */
export const TEST_STORAGE_KEYS = createLoginStorageKeys("test:");
