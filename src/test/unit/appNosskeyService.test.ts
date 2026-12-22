import { afterEach, describe, expect, it, vi } from 'vitest';
import type { NosskeyServiceOptions } from '@ehagaki/nostr-login-core/nosskey/nosskeyService';

const captured = vi.hoisted(() => ({ options: undefined as NosskeyServiceOptions | undefined }));

vi.mock('@ehagaki/nostr-login-core/nosskey/nosskeyService', () => ({
    createNosskeyService: (options: NosskeyServiceOptions) => {
        captured.options = options;
        return {};
    },
}));

describe('eHagaki Nosskey service', () => {
    afterEach(() => {
        document.documentElement.classList.remove('dark');
    });

    it('starts the iframe in the theme of <html class="dark"> at that moment', async () => {
        await import('../../lib/appNosskeyService.svelte');
        const theme = captured.options?.theme;
        expect(typeof theme).toBe('function');
        const read = theme as () => string;
        expect(read()).toBe('neutral-light');
        document.documentElement.classList.add('dark');
        expect(read()).toBe('neutral-dark');
        document.documentElement.classList.remove('dark');
        expect(read()).toBe('neutral-light');
    });
});
