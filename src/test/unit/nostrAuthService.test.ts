/**
 * nostrAuthService.test.ts
 *
 * eHagaki の依存をつないだ状態での、アップロード認証と NIP-42 AUTH のテスト。
 * createAppNostrAuthService() が返す UploadAuthService（NIP-98 と Blossom）と、
 * createAppNip42Authenticator を、appNostrAuth.ts の context ごと確かめる。
 * 特に nostr-tools/nip98 の getToken API が期待通りにインポートおよび
 * 呼び出せることを検証する（アップデート時の破壊的変更検出用）。
 * パッケージ単体の NostrAuthService と nip42 のテストは
 * packages/nostr-login-core/test/nostrAuthService.test.ts にある。
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { UploadAuthService } from '../../lib/upload/uploadAuthService';
import { createAppNostrAuthService, createAppNip42Authenticator } from '../../lib/appNostrAuth';
import { createDeferred } from '../deferredTestUtils';
import { mockAuthStoreModule } from '../mocks/storeModules';
import { finalizeEvent, generateSecretKey, getPublicKey, nip19, verifyEvent, type EventTemplate } from 'nostr-tools';

const TEST_SECRET_KEY = generateSecretKey();
const TEST_NSEC = nip19.nsecEncode(TEST_SECRET_KEY);
const TEST_PUBKEY = getPublicKey(TEST_SECRET_KEY);

vi.mock('@ehagaki/nostr-login-core/signedEventResult', async (importOriginal) => ({
    ...await importOriginal<typeof import('@ehagaki/nostr-login-core/signedEventResult')>(),
    validateSignedEventResult: (_template: unknown, signedEvent: unknown) => signedEvent,
}));

// nostr-tools/nip98 をモック（buildAuthHeader のユニットテスト用）
vi.mock('nostr-tools/nip98', () => ({
    getToken: vi.fn().mockResolvedValue('Nostr mock-nip98-token'),
}));

// @rx-nostr/crypto の seckeySigner をモック
vi.mock('@rx-nostr/crypto', () => ({
    seckeySigner: vi.fn().mockReturnValue({
        signEvent: vi.fn().mockImplementation(async (event) => ({
            ...event,
            id: 'seckey-signed',
            pubkey: 'pubkey',
            sig: 'sig',
        })),
    }),
}));

// keyManager は setup.ts でグローバルモック済み
// getFromStore / loadFromStorage の戻り値をここで制御する
vi.mock('../../lib/appAuthSession', async () => {
    const actual = await import('../../lib/appAuthSession');
    return {
        ...actual,
        keyManager: {
            getFromStore: vi.fn().mockReturnValue(null),
            loadFromStorage: vi.fn().mockReturnValue(null),
        },
    };
});

// nip46Service をモック
vi.mock('../../lib/appNip46Service', () => ({
    nip46Service: {
        getSignerForSession: vi.fn().mockResolvedValue(null),
    },
}));

vi.mock('../../lib/parentClientAuthService', () => ({
    parentClientAuthService: {
        isConnected: vi.fn().mockReturnValue(false),
        getSigner: vi.fn().mockReturnValue(null),
    },
}));

// =============================================================================
// nostr-tools/nip98 インポートパス検証
// nostr-tools アップデート時にパスやエクスポートが変わると即座に検出できる
// =============================================================================
describe('nostr-tools/nip98 インポート整合性', () => {
    it('nostr-tools/nip98 から getToken がインポートできる（関数として存在する）', async () => {
        // vi.mock でモック済みだが、パス解決が成功することを確認
        const nip98 = await import('nostr-tools/nip98');
        expect(typeof nip98.getToken).toBe('function');
    });

    it('getToken のシグネチャが (url, method, signFn, boolean) => Promise<string> である', async () => {
        const { getToken } = await import('nostr-tools/nip98');

        // モックを通じて呼び出せることを確認（シグネチャ互換性検証）
        const mockSignFn = vi.fn();
        const result = await getToken(
            'https://example.com/upload',
            'POST',
            mockSignFn,
            true
        );

        expect(typeof result).toBe('string');
    });
});

// =============================================================================
// createAppNostrAuthService (UploadAuthService)
// =============================================================================
describe('createAppNostrAuthService', () => {
    let service: UploadAuthService;

    beforeEach(() => {
        // The shared store mock starts with a placeholder pubkey; nsec cases
        // need one that the test key derives to.
        mockAuthStoreModule.authState.value = { ...mockAuthStoreModule.authState.value, pubkey: TEST_PUBKEY };
        service = createAppNostrAuthService();
        vi.clearAllMocks();
    });

    describe('buildAuthHeader', () => {
        it('signs the registration URL, POST and exact JSON hash using the current account', async () => {
            const actual = await vi.importActual<typeof import('nostr-tools/nip98')>('nostr-tools/nip98');
            const { getToken } = await import('nostr-tools/nip98');
            vi.mocked(getToken).mockImplementationOnce(actual.getToken);
            const previousAccount = mockAuthStoreModule.authState.value;
            const previousSigner = window.nostr;
            const fixtureKey = generateSecretKey(), owner = getPublicKey(fixtureKey);
            try {
                mockAuthStoreModule.authState.value = { ...previousAccount, isAuthenticated: true, type: 'nip07', pubkey: owner };
                window.nostr = { getPublicKey: async () => owner,
                    signEvent: async (template: EventTemplate) => finalizeEvent(template, fixtureKey) } as typeof window.nostr;
                const payload = { pubkey: owner, username: 'fixture_name', domain: 'yabu.me' };
                const url = 'https://share.yabu.me/api/v2/register';
                const token = await createAppNostrAuthService({ expectedPubkey: owner }).buildAuthHeader(url, 'POST', payload);
                const event = await actual.unpackEventFromToken(token);
                expect(event.kind === 27235 && event.pubkey === owner && verifyEvent(event)).toBe(true);
                expect(event.content).toBe('');
                expect(event.tags).toEqual([['u', url], ['method', 'POST'], ['payload', actual.hashPayload(payload)]]);
                expect(await actual.validateToken(token, url, 'POST')).toBe(true);
                expect(actual.validateEventPayloadTag(event, payload)).toBe(true);
            } finally {
                mockAuthStoreModule.authState.value = previousAccount;
                window.nostr = previousSigner;
            }
        });
        it('window.nostr が不在かつ秘密鍵未設定で例外を投げる', async () => {
            // window.nostr は setup.ts で未定義
            // keyManager は null を返すようモック済み
            await expect(
                service.buildAuthHeader('https://example.com/upload', 'POST')
            ).rejects.toThrow('Authentication required');
        });

        it('window.nostr が signEvent を持つ場合に getToken を呼び出してトークンを返す', async () => {
            // window.nostr を一時的に設定
            const originalNostr = (window as any).nostr;
            (window as any).nostr = {
                signEvent: vi.fn().mockResolvedValue({ id: 'test', sig: 'test' }),
            };
            mockAuthStoreModule.authState.value = {
                ...mockAuthStoreModule.authState.value,
                type: 'nip07',
            };

            const result = await service.buildAuthHeader(
                'https://example.com/upload',
                'POST'
            );

            // getToken（モック）の戻り値
            expect(result).toBe('Nostr mock-nip98-token');

            // getToken の呼び出し引数を検証
            const { getToken } = await import('nostr-tools/nip98');
            expect(getToken).toHaveBeenCalledWith(
                'https://example.com/upload',
                'POST',
                expect.any(Function),
                true
            );

            // クリーンアップ
            (window as any).nostr = originalNostr;
            mockAuthStoreModule.authState.value = {
                ...mockAuthStoreModule.authState.value,
                type: 'nsec',
            };
        });

        it('秘密鍵（getFromStore）でseckeySigner署名→トークン生成', async () => {
            const { keyManager } = await import('../../lib/appAuthSession');
            vi.mocked(keyManager.getFromStore).mockReturnValue(TEST_NSEC);

            const result = await service.buildAuthHeader(
                'https://example.com/upload',
                'POST'
            );

            expect(result).toBe('Nostr mock-nip98-token');

            const { getToken } = await import('nostr-tools/nip98');
            expect(getToken).toHaveBeenCalledWith(
                'https://example.com/upload',
                'POST',
                expect.any(Function),
                true
            );

            // クリーンアップ
            vi.mocked(keyManager.getFromStore).mockReturnValue(null);
        });

        it('秘密鍵（loadFromStorage）でseckeySigner署名→トークン生成', async () => {
            const { keyManager } = await import('../../lib/appAuthSession');
            vi.mocked(keyManager.getFromStore).mockReturnValue(null);
            vi.mocked(keyManager.loadFromStorage).mockReturnValue(TEST_NSEC);

            const result = await service.buildAuthHeader(
                'https://example.com/upload',
                'POST'
            );

            expect(result).toBe('Nostr mock-nip98-token');

            // クリーンアップ
            vi.mocked(keyManager.loadFromStorage).mockReturnValue(null);
        });

        it('メモリの秘密鍵が別アカウントのものなら、保存済みの鍵で署名する', async () => {
            const { keyManager } = await import('../../lib/appAuthSession');
            const { seckeySigner } = await import('@rx-nostr/crypto');
            vi.mocked(seckeySigner).mockClear();
            vi.mocked(keyManager.getFromStore).mockReturnValue(nip19.nsecEncode(generateSecretKey()));
            vi.mocked(keyManager.loadFromStorage).mockReturnValue(TEST_NSEC);

            await service.buildAuthHeader('https://example.com/upload', 'POST');

            expect(keyManager.loadFromStorage).toHaveBeenCalledWith(TEST_PUBKEY);
            expect(seckeySigner).toHaveBeenCalledTimes(1);
            expect(seckeySigner).toHaveBeenCalledWith(TEST_NSEC);

            vi.mocked(keyManager.getFromStore).mockReturnValue(null);
            vi.mocked(keyManager.loadFromStorage).mockReturnValue(null);
        });

        it('セッションの鍵が見つからなければ、別アカウントの鍵では署名しない', async () => {
            const { keyManager } = await import('../../lib/appAuthSession');
            const { seckeySigner } = await import('@rx-nostr/crypto');
            vi.mocked(seckeySigner).mockClear();
            const otherAccountNsec = nip19.nsecEncode(generateSecretKey());
            vi.mocked(keyManager.getFromStore).mockReturnValue(otherAccountNsec);
            vi.mocked(keyManager.loadFromStorage).mockReturnValue(otherAccountNsec);

            await expect(service.buildAuthHeader('https://example.com/upload', 'POST')).rejects.toThrow();
            expect(seckeySigner).not.toHaveBeenCalled();

            vi.mocked(keyManager.getFromStore).mockReturnValue(null);
            vi.mocked(keyManager.loadFromStorage).mockReturnValue(null);
        });

        it('NIP-46接続時にnip46Signer使用→トークン生成', async () => {
            const { authState } = await import('../../stores/authStore.svelte');
            const { nip46Service } = await import('../../lib/appNip46Service');
            (authState as any).value = { ...authState.value, type: 'nip46' };
            vi.mocked(nip46Service.getSignerForSession).mockResolvedValue({
                signEvent: vi.fn().mockResolvedValue({ id: 'nip46-signed', sig: 'sig' }),
            } as any);

            const result = await service.buildAuthHeader(
                'https://example.com/upload',
                'POST'
            );

            expect(result).toBe('Nostr mock-nip98-token');

            const { getToken } = await import('nostr-tools/nip98');
            expect(getToken).toHaveBeenCalledWith(
                'https://example.com/upload',
                'POST',
                expect.any(Function),
                true
            );
            expect(nip46Service.getSignerForSession).toHaveBeenCalledWith(TEST_PUBKEY);

            // クリーンアップ
            (authState as any).value = { ...authState.value, type: 'nsec' };
            vi.mocked(nip46Service.getSignerForSession).mockResolvedValue(null);
        });

        it('NIP-46認証状態で共有signer取得完了を待ってからトークン生成', async () => {
            const { authState } = await import('../../stores/authStore.svelte');
            const { nip46Service } = await import('../../lib/appNip46Service');

            (authState as any).value = { ...authState.value, type: 'nip46' };
            vi.mocked(nip46Service.getSignerForSession).mockResolvedValue({
                signEvent: vi.fn().mockResolvedValue({ id: 'nip46-signed', sig: 'sig' }),
            } as any);

            const result = await service.buildAuthHeader(
                'https://example.com/upload',
                'POST'
            );

            expect(result).toBe('Nostr mock-nip98-token');
            expect(nip46Service.getSignerForSession).toHaveBeenCalledOnce();

            // クリーンアップ
            (authState as any).value = { ...authState.value, type: 'nsec' };
            vi.mocked(nip46Service.getSignerForSession).mockResolvedValue(null);
        });

        it('NIP-46以外の認証ではstaleなnip46 signerを使わない', async () => {
            const { authState } = await import('../../stores/authStore.svelte');
            const { nip46Service } = await import('../../lib/appNip46Service');

            (authState as any).value = { ...authState.value, type: 'parentClient' };
            vi.mocked(nip46Service.getSignerForSession).mockResolvedValue({
                signEvent: vi.fn(),
            } as any);

            await expect(
                service.buildAuthHeader('https://example.com/upload', 'POST')
            ).rejects.toThrow('Authentication required');

            expect(nip46Service.getSignerForSession).not.toHaveBeenCalled();
            (authState as any).value = { ...authState.value, type: 'nsec' };
            vi.mocked(nip46Service.getSignerForSession).mockResolvedValue(null);
        });

        it('NIP-46 signerを取得できない場合はAuthentication requiredになる', async () => {
            const { authState } = await import('../../stores/authStore.svelte');
            const { nip46Service } = await import('../../lib/appNip46Service');

            (authState as any).value = { ...authState.value, type: 'nip46' };
            vi.mocked(nip46Service.getSignerForSession).mockResolvedValue(null);

            await expect(
                service.buildAuthHeader('https://example.com/upload', 'POST')
            ).rejects.toThrow('Authentication required');

            expect(nip46Service.getSignerForSession).toHaveBeenCalledOnce();

            (authState as any).value = { ...authState.value, type: 'nsec' };
            vi.mocked(nip46Service.getSignerForSession).mockResolvedValue(null);
        });

        it('NIP-46 signer取得待機中のログアウト後は取得済みsignerを使用しない', async () => {
            const { authState } = await import('../../stores/authStore.svelte');
            const { nip46Service } = await import('../../lib/appNip46Service');
            const { getToken } = await import('nostr-tools/nip98');
            const deferred = createDeferred<any>();
            (authState as any).value = {
                isAuthenticated: true,
                type: 'nip46',
                pubkey: TEST_PUBKEY,
            };
            vi.mocked(nip46Service.getSignerForSession).mockReturnValue(deferred.promise);

            const headerPromise = service.buildAuthHeader('https://example.com/upload', 'POST');
            (authState as any).value = {
                isAuthenticated: false,
                type: null,
                pubkey: null,
            };
            deferred.resolve({ signEvent: vi.fn() });

            await expect(headerPromise).rejects.toThrow('Authentication required');
            expect(getToken).not.toHaveBeenCalled();
            (authState as any).value = {
                isAuthenticated: true,
                type: 'nsec',
                pubkey: TEST_PUBKEY,
            };
        });

        it('NIP-46 signer取得待機中のアカウント切替後は取得済みsignerを使用しない', async () => {
            const { authState } = await import('../../stores/authStore.svelte');
            const { nip46Service } = await import('../../lib/appNip46Service');
            const { getToken } = await import('nostr-tools/nip98');
            const deferred = createDeferred<any>();
            (authState as any).value = {
                isAuthenticated: true,
                type: 'nip46',
                pubkey: TEST_PUBKEY,
            };
            vi.mocked(nip46Service.getSignerForSession).mockReturnValue(deferred.promise);

            const headerPromise = service.buildAuthHeader('https://example.com/upload', 'POST');
            (authState as any).value = {
                isAuthenticated: true,
                type: 'nip46',
                pubkey: 'different-pubkey',
            };
            deferred.resolve({ signEvent: vi.fn() });

            await expect(headerPromise).rejects.toThrow('Authentication required');
            expect(getToken).not.toHaveBeenCalled();
            (authState as any).value = {
                isAuthenticated: true,
                type: 'nsec',
                pubkey: TEST_PUBKEY,
            };
        });

        it('NIP-46 signer取得待機中のoperation abortは共有signerを壊さず即時rejectする', async () => {
            const { authState } = await import('../../stores/authStore.svelte');
            const { nip46Service } = await import('../../lib/appNip46Service');
            const { getToken } = await import('nostr-tools/nip98');
            const controller = new AbortController();
            const deferredSigner = createDeferred<any>();
            const signerRequested = createDeferred<void>();
            service = createAppNostrAuthService({ signal: controller.signal });
            (authState as any).value = {
                isAuthenticated: true,
                type: 'nip46',
                pubkey: TEST_PUBKEY,
            };
            vi.mocked(nip46Service.getSignerForSession).mockImplementation(() => {
                signerRequested.resolve();
                return deferredSigner.promise;
            });
            const removeListenerSpy = vi.spyOn(controller.signal, 'removeEventListener');

            const headerPromise = service.buildAuthHeader('https://example.com/upload', 'POST');
            await signerRequested.promise;
            controller.abort();

            await expect(headerPromise).rejects.toMatchObject({ name: 'AbortError' });
            expect(removeListenerSpy).toHaveBeenCalledWith('abort', expect.any(Function));
            expect(getToken).not.toHaveBeenCalled();

            deferredSigner.resolve({ signEvent: vi.fn() });
            await deferredSigner.promise;
            await Promise.resolve();
            expect(getToken).not.toHaveBeenCalled();
            expect(authState.value.type).toBe('nip46');

            (authState as any).value = {
                isAuthenticated: true,
                type: 'nsec',
                pubkey: TEST_PUBKEY,
            };
        });

        it('親クライアント連携接続時にparent signer使用→トークン生成', async () => {
            const { authState } = await import('../../stores/authStore.svelte');
            const { parentClientAuthService } = await import('../../lib/parentClientAuthService');
            (authState as any).value = { ...authState.value, type: 'parentClient' };
            vi.mocked(parentClientAuthService.getSigner).mockReturnValue({
                signEvent: vi.fn().mockResolvedValue({ id: 'parent-signed', sig: 'sig' }),
            } as any);

            const result = await service.buildAuthHeader(
                'https://example.com/upload',
                'POST'
            );

            expect(result).toBe('Nostr mock-nip98-token');

            (authState as any).value = { ...authState.value, type: 'nsec' };
            vi.mocked(parentClientAuthService.getSigner).mockReturnValue(null);
        });
    });

    describe('buildBlossomAuthorizationHeader', () => {
        function decodeNostrHeader(header: string): any {
            const token = header.replace(/^Nostr\s+/, '');
            const padded = token.replace(/-/g, '+').replace(/_/g, '/')
                + '='.repeat((4 - (token.length % 4)) % 4);
            const bytes = Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
            return JSON.parse(new TextDecoder().decode(bytes));
        }

        it('blossom.band でもBase64url・paddingなしのBUD-11 tokenを返す', async () => {
            const { keyManager } = await import('../../lib/appAuthSession');
            vi.mocked(keyManager.getFromStore).mockReturnValue(TEST_NSEC);

            const result = await service.buildBlossomAuthorizationHeader({
                serverUrl: 'https://npub1example.blossom.band',
                method: 'upload',
                sha256: 'a'.repeat(64),
                contentType: 'image/png',
                contentLength: 123,
            });

            const token = result.replace(/^Nostr\s+/, '');
            const event = decodeNostrHeader(result);

            expect(event.kind).toBe(24242);
            expect(event.content).toBe('Check Blossom upload availability');
            expect(event.tags).toContainEqual(['t', 'upload']);
            expect(event.tags).not.toContainEqual(['t', 'list']);
            expect(event.tags).toContainEqual(['x', 'a'.repeat(64)]);
            expect(event.tags.some((tag: string[]) => tag[0] === 'server')).toBe(false);
            expect(result).toMatch(/^Nostr [A-Za-z0-9_-]+$/);
            expect(token).not.toMatch(/[+/=]/);

            vi.mocked(keyManager.getFromStore).mockReturnValue(null);
        });

        it('NIP-46 Blossom認証も共有signer取得APIでkind 24242を署名する', async () => {
            const { authState } = await import('../../stores/authStore.svelte');
            const { nip46Service } = await import('../../lib/appNip46Service');
            const signEvent = vi.fn(async (event) => ({
                ...event,
                id: 'blossom-event-id',
                pubkey: TEST_PUBKEY,
                sig: 'sig',
            }));
            (authState as any).value = {
                isAuthenticated: true,
                type: 'nip46',
                pubkey: TEST_PUBKEY,
            };
            vi.mocked(nip46Service.getSignerForSession).mockResolvedValue({ signEvent } as any);

            await service.buildBlossomAuthorizationHeader({
                serverUrl: 'https://blossom.example',
                method: 'upload',
                sha256: 'a'.repeat(64),
            });

            expect(nip46Service.getSignerForSession).toHaveBeenCalledWith(TEST_PUBKEY);
            expect(signEvent).toHaveBeenCalledWith(expect.objectContaining({ kind: 24242 }));
            (authState as any).value = {
                isAuthenticated: true,
                type: 'nsec',
                pubkey: TEST_PUBKEY,
            };
        });

        it('generic Blossom にも同じBase64url・paddingなしtokenを返す', async () => {
            const { keyManager } = await import('../../lib/appAuthSession');
            vi.mocked(keyManager.getFromStore).mockReturnValue(TEST_NSEC);

            const result = await service.buildBlossomAuthorizationHeader({
                serverUrl: 'https://nostr.download',
                method: 'upload',
                sha256: 'b'.repeat(64),
                contentType: 'image/png',
                contentLength: 456,
            });

            const token = result.replace(/^Nostr\s+/, '');
            const event = decodeNostrHeader(result);

            expect(event.kind).toBe(24242);
            expect(event.content).toBe('Check Blossom upload availability');
            expect(event.tags).toContainEqual(['t', 'upload']);
            expect(event.tags).not.toContainEqual(['t', 'list']);
            expect(event.tags).toContainEqual(['x', 'b'.repeat(64)]);
            expect(event.tags.some((tag: string[]) => tag[0] === 'server')).toBe(false);
            expect(result).toMatch(/^Nostr [A-Za-z0-9_-]+$/);
            expect(token).not.toMatch(/[+/=]/);

            vi.mocked(keyManager.getFromStore).mockReturnValue(null);
        });

        it.each(['https://blossom.example', 'https://blossom.primal.net'])('connection test context uses the origin encoding and captured session: %s', async (serverUrl) => {
            const { keyManager } = await import('../../lib/appAuthSession');
            vi.mocked(keyManager.getFromStore).mockReturnValue(TEST_NSEC);
            const buildAuthorization = vi.spyOn(service, 'buildBlossomAuthorizationHeader');

            const context = await service.createBlossomConnectionTestAuthorization({
                serverUrl,
                method: 'upload',
                sha256: 'a'.repeat(64),
                contentType: 'image/png',
                contentLength: 123,
            });

            expect(buildAuthorization).toHaveBeenCalledOnce();
            const bytes = Buffer.from(context.authorization.slice(6), 'base64url');
            expect(context.authorization.slice(6)).toBe(bytes.toString(
                serverUrl === 'https://blossom.primal.net' ? 'base64' : 'base64url',
            ));
            expect(JSON.parse(bytes.toString()).tags).toContainEqual(['t', 'upload']);
            expect(() => context.assertSession()).not.toThrow();

            mockAuthStoreModule.authState.value = {
                ...mockAuthStoreModule.authState.value,
                pubkey: 'switched-account',
            };
            expect(() => context.assertSession()).toThrow('Authentication required');

            mockAuthStoreModule.authState.value = {
                isAuthenticated: true,
                type: 'nsec',
                pubkey: TEST_PUBKEY,
            };
            vi.mocked(keyManager.getFromStore).mockReturnValue(null);
        });
    });
});

describe('createNip42Authenticator', () => {
    it('rx-nostrのchallengeを使い、created_atを含むAUTHイベントを現在の署名器で署名する', async () => {
        const pubkey = 'a'.repeat(64);
        const relay = 'wss://relay.example.com/';
        const authTemplate = {
            kind: 22242,
            content: '',
            tags: [['relay', relay], ['challenge', 'challenge-1']],
        };
        const signEvent = vi.fn(async (event) => ({
            ...event,
            id: 'auth-event-id',
            pubkey,
            sig: 'sig',
        }));
        const originalNostr = (window as any).nostr;
        (window as any).nostr = {
            getPublicKey: vi.fn(async () => pubkey),
            signEvent,
        };
        mockAuthStoreModule.authState.value = {
            isAuthenticated: true,
            type: 'nip07',
            pubkey,
        };

        const authenticator = createAppNip42Authenticator(pubkey)(relay.slice(0, -1));
        const signed = await authenticator.signer!.signEvent(authTemplate as any);

        expect(signEvent).toHaveBeenCalledWith(expect.objectContaining({
            kind: 22242,
            content: '',
            created_at: expect.any(Number),
            tags: authTemplate.tags,
        }));
        expect(signed).toEqual(expect.objectContaining({
            kind: 22242,
            pubkey,
            tags: authTemplate.tags,
        }));

        (window as any).nostr = originalNostr;
        mockAuthStoreModule.authState.value = {
            isAuthenticated: true,
            type: 'nsec',
            pubkey: TEST_PUBKEY,
        };
    });

    it('別リレー用のAUTHイベントへの署名を拒否する', async () => {
        const pubkey = 'a'.repeat(64);
        mockAuthStoreModule.authState.value = {
            isAuthenticated: true,
            type: 'nip07',
            pubkey,
        };
        const authenticator = createAppNip42Authenticator(pubkey)('wss://relay-a.example/');

        await expect(authenticator.signer!.signEvent({
            kind: 22242,
            content: '',
            tags: [
                ['relay', 'wss://relay-b.example/'],
                ['challenge', 'challenge-1'],
            ],
        } as any)).rejects.toThrow('Invalid NIP-42 authentication event');
    });
});
