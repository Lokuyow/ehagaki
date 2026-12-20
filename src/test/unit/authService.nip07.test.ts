import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createMockConsole } from '../helpers';

// nip07-awaiterをモック（AuthService経由で使われる場合のデフォルト値）
vi.mock('nip07-awaiter', () => ({
    waitNostr: vi.fn().mockResolvedValue(undefined),
    getNostr: vi.fn().mockReturnValue(undefined),
    isNostr: vi.fn().mockReturnValue(false),
}));

function createMockWindow(nostr?: any): Window {
    return { nostr } as any;
}

// --- AuthService NIP-07認証テスト ---

vi.mock('../../lib/appNip46Service', () => ({
    nip46Service: {
        connect: vi.fn(),
        reconnect: vi.fn(),
        disconnect: vi.fn().mockResolvedValue(undefined),
        isConnected: vi.fn().mockReturnValue(false),
        getSigner: vi.fn().mockReturnValue(null),
        getUserPubkey: vi.fn().mockReturnValue(null),
        saveSession: vi.fn(),
    },
}));

vi.mock('@ehagaki/nostr-login-core/nip46Service', () => ({
    Nip46Service: {
        loadSession: vi.fn().mockResolvedValue(null),
        clearSession: vi.fn(),
    },
    BUNKER_REGEX: /^bunker:\/\/[0-9a-f]{64}\??[?\/\w:.=&%-]*$/,
}));

import { AuthService } from '../../lib/authService';
import { MockStorage, MockKeyManager } from '../helpers';
import { createMockAuthSessionSink } from './authServiceTestUtils';

describe('AuthService NIP-07認証', () => {
    let mockSetNip07Auth: ReturnType<typeof vi.fn<(pubkey: string, npub: string, nprofile: string) => void>>;
    let mockConsole: Console;

    beforeEach(() => {
        mockSetNip07Auth = vi.fn<(pubkey: string, npub: string, nprofile: string) => void>();
        mockConsole = createMockConsole();
    });

    function createAuthServiceWithWindow(windowObj: any): AuthService {
        return new AuthService({
            session: createMockAuthSessionSink(),
            nip46Service: {} as never,
            parentClientAuthService: {} as never,
            keyManager: new MockKeyManager() as any,
            localStorage: new MockStorage(),
            serviceWorkerEnabled: true,
            localNsecAuthEnabled: true,
            publicKeyAuthEnabled: true,
            window: windowObj,
            navigator: {} as Navigator,
            console: mockConsole,
            setNsecAuth: vi.fn(),
            setNip07Auth: mockSetNip07Auth,
            setNip46Auth: vi.fn(),
        });
    }

    it('NIP-07が利用不可の場合にエラーを返す', async () => {
        const authService = createAuthServiceWithWindow(createMockWindow() as any);
        const result = await authService.authenticateWithNip07();

        expect(result.success).toBe(false);
        expect(result.error).toBe('nip07_not_available');
        expect(mockSetNip07Auth).not.toHaveBeenCalled();
    });

    it('NIP-07が利用可能な場合に認証に成功する', async () => {
        const testPubkeyHex = 'b'.repeat(64);
        const authService = createAuthServiceWithWindow(createMockWindow({
            getPublicKey: vi.fn().mockResolvedValue(testPubkeyHex),
            signEvent: vi.fn(),
        }) as any);

        const result = await authService.authenticateWithNip07();

        expect(result.success).toBe(true);
        expect(result.pubkeyHex).toBe(testPubkeyHex);
        expect(mockSetNip07Auth).toHaveBeenCalledWith(
            testPubkeyHex,
            expect.stringMatching(/^npub1/),
            expect.stringMatching(/^nprofile1/)
        );
    });

    it('isNip07Availableが正しくチェックする', () => {
        const noAuth = createAuthServiceWithWindow(createMockWindow() as any);
        expect(noAuth.isNip07Available()).toBe(false);

        const withAuth = createAuthServiceWithWindow(createMockWindow({
            getPublicKey: vi.fn(),
            signEvent: vi.fn(),
        }) as any);
        expect(withAuth.isNip07Available()).toBe(true);
    });
});
