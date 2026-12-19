import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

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
            .flatMap((path) => [...readFileSync(path, 'utf8').matchAll(/getSecretKey:\s*\([^)]*\)\s*=>\s*([^\n]+)/g)]
                .map((match) => ({ path, body: match[1].trim() })));

        expect(providers.length).toBeGreaterThan(0);
        for (const provider of providers) {
            expect(provider.body, provider.path).toMatch(/^readSessionSecretKey\(/);
        }
    });
});
