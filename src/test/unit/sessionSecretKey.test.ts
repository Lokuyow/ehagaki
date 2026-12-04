import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { generateSecretKey, getPublicKey, nip19 } from 'nostr-tools';
import { readSessionSecretKey } from '../../lib/auth/sessionSecretKey';

function createAccount() {
    const secretKey = generateSecretKey();
    return { nsec: nip19.nsecEncode(secretKey), pubkey: getPublicKey(secretKey) };
}

function createSource(current: string | null, saved: string | null) {
    return {
        getFromStore: vi.fn(() => current),
        loadFromStorage: vi.fn((_pubkey: string) => saved),
    };
}

describe('readSessionSecretKey', () => {
    it('returns the in-memory key when it belongs to the session', () => {
        const account = createAccount();
        const source = createSource(account.nsec, null);

        expect(readSessionSecretKey(source, account.pubkey)).toBe(account.nsec);
        expect(source.loadFromStorage).not.toHaveBeenCalled();
    });

    it('falls back to the saved key when the in-memory key is another account\'s', () => {
        const account = createAccount();
        const source = createSource(createAccount().nsec, account.nsec);

        expect(readSessionSecretKey(source, account.pubkey)).toBe(account.nsec);
        expect(source.loadFromStorage).toHaveBeenCalledWith(account.pubkey);
    });

    it('returns null when neither key belongs to the session', () => {
        const account = createAccount();
        const other = createAccount();

        expect(readSessionSecretKey(createSource(other.nsec, other.nsec), account.pubkey)).toBeNull();
        expect(readSessionSecretKey(createSource(null, null), account.pubkey)).toBeNull();
        expect(readSessionSecretKey(createSource('nsec1placeholder', 'not-a-key'), account.pubkey)).toBeNull();
    });

    it('returns null without a session pubkey', () => {
        const source = createSource('nsec1placeholder', 'nsec1placeholder');

        expect(readSessionSecretKey(source, '')).toBeNull();
        expect(source.getFromStore).not.toHaveBeenCalled();
    });
});

function listSourceFiles(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) return listSourceFiles(path);
        return /\.(ts|svelte)$/.test(name) ? [path] : [];
    });
}

describe('nsec signer providers', () => {
    it('read the session key only through readSessionSecretKey', () => {
        const providers = listSourceFiles('src/lib')
            .filter((path) => !path.replaceAll('\\', '/').startsWith('src/lib/auth/'))
            .flatMap((path) => [...readFileSync(path, 'utf8').matchAll(/getSecretKey:\s*\([^)]*\)\s*=>\s*([^\n]+)/g)]
                .map((match) => ({ path, body: match[1].trim() })));

        expect(providers.length).toBeGreaterThan(0);
        for (const provider of providers) {
            expect(provider.body, provider.path).toMatch(/^readSessionSecretKey\(/);
        }
    });
});
