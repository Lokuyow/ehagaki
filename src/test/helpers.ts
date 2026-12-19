// Common test helpers and mocks

import { vi } from 'vitest';
import type { RxNostr } from 'rx-nostr';
import type { KeyManagerInterface } from '../lib/types';
import type { StoredSecretKeyReadResult as StoredKeyReadResult } from '@ehagaki/nostr-login-core/storedSecretKey';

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

// Mock Storage implementation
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
        const keys = Object.keys(this.store);
        return keys[index] ?? null;
    }
}

// Mock RxNostr
export const createMockRxNostr = (): RxNostr => ({
    send: vi.fn(),
    use: vi.fn().mockReturnValue({
        subscribe: vi.fn()
    }),
    setDefaultRelays: vi.fn(),
    getDefaultRelays: vi.fn().mockReturnValue({
        'wss://relay1.example.com': { url: 'wss://relay1.example.com', read: true, write: true },
        'wss://relay2.example.com': { url: 'wss://relay2.example.com', read: true, write: true },
    }),
    // Add other necessary methods as needed
} as any);

// Mock KeyManager
export class MockKeyManager implements KeyManagerInterface {
    constructor(
        private storedKey: string | null = null,
        private storageKey: string | null = null,
        private windowNostrAvailable = false
    ) { }

    getFromStore = vi.fn(() => this.storedKey);
    loadFromStorage = vi.fn(() => this.storageKey);
    readStoredKey = vi.fn<(pubkeyHex?: string) => StoredKeyReadResult>(() => this.storageKey
        ? { status: 'found' as const, secretKey: this.storageKey }
        : { status: 'missing' as const });
    writeStoredKeyForMigration = vi.fn(() => ({ status: 'saved' as const }));
    removeStoredKeyForMigration = vi.fn(() => ({ status: 'removed' as const }));
    setCurrentSecretKey = vi.fn((secretKey: string | null) => {
        this.storedKey = secretKey;
    });
    private unlockedKeys = new Map<string, string>();
    rememberUnlockedKey = vi.fn((pubkeyHex: string, secretKey: string) => {
        this.unlockedKeys.set(pubkeyHex, secretKey);
    });
    getUnlockedKey = vi.fn((pubkeyHex: string) => this.unlockedKeys.get(pubkeyHex) ?? null);
    forgetUnlockedKey = vi.fn((pubkeyHex?: string) => {
        if (pubkeyHex === undefined) this.unlockedKeys.clear();
        else this.unlockedKeys.delete(pubkeyHex);
    });
    isWindowNostrAvailable = vi.fn(() => this.windowNostrAvailable);

    // Additional methods for authService tests
    isValidNsec = vi.fn();
    saveToStorage = vi.fn();
    derivePublicKey = vi.fn();
    pubkeyToNpub = vi.fn();
    hasStoredKey = vi.fn().mockReturnValue(false);
    getPublicKeyFromWindowNostr = vi.fn();
    getStorage = vi.fn();
    getExternalAuth = vi.fn();
}

// Mock Observable helper
export function createMockObservable(nextData?: any, shouldError = false, delay = 0) {
    return {
        subscribe: vi.fn((observer) => {
            if (delay > 0) {
                setTimeout(() => {
                    if (shouldError) {
                        observer.error?.(new Error('Mock error'));
                    } else {
                        observer.next?.(nextData);
                        observer.complete?.();
                    }
                }, delay);
            } else {
                if (shouldError) {
                    observer.error?.(new Error('Mock error'));
                } else {
                    observer.next?.(nextData);
                    observer.complete?.();
                }
            }
            return { unsubscribe: vi.fn() };
        })
    };
}
