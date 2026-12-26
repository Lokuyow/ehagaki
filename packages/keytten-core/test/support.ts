import { expect, vi } from "vitest";
import { createLoginStorageKeys } from "keytten-core/storageKeys";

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

const BECH32_CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';

/** The same ncryptsec with another cost byte, re-encoded with a valid checksum (scrypt never runs on it). */
export function withLogN(ncryptsec: string, logN: number): string {
    const words = [...ncryptsec.slice('ncryptsec1'.length, -6)].map((char) => BECH32_CHARSET.indexOf(char));
    const bytes: number[] = [];
    let accumulator = 0;
    let bits = 0;
    for (const word of words) {
        accumulator = (accumulator << 5) | word;
        bits += 5;
        if (bits >= 8) { bits -= 8; bytes.push((accumulator >> bits) & 0xff); }
        accumulator &= (1 << bits) - 1;
    }
    bytes[1] = logN;
    const data: number[] = [];
    accumulator = 0;
    bits = 0;
    for (const byte of bytes) {
        accumulator = (accumulator << 8) | byte;
        bits += 8;
        while (bits >= 5) { bits -= 5; data.push((accumulator >> bits) & 31); }
        accumulator &= (1 << bits) - 1;
    }
    if (bits > 0) data.push((accumulator << (5 - bits)) & 31);
    const generators = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
    const polymod = (values: number[]) => values.reduce((checksum, value) => {
        const top = checksum >> 25;
        let next = ((checksum & 0x1ffffff) << 5) ^ value;
        generators.forEach((generator, index) => { if ((top >> index) & 1) next ^= generator; });
        return next;
    }, 1);
    const prefix = [...'ncryptsec'];
    const expanded = [...prefix.map((c) => c.charCodeAt(0) >> 5), 0, ...prefix.map((c) => c.charCodeAt(0) & 31)];
    const mod = polymod([...expanded, ...data, 0, 0, 0, 0, 0, 0]) ^ 1;
    const checksum = Array.from({ length: 6 }, (_, i) => (mod >> (5 * (5 - i))) & 31);
    return 'ncryptsec1' + [...data, ...checksum].map((word) => BECH32_CHARSET[word]).join('');
}
