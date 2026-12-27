import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { NIP07_GET_PUBLIC_KEY_TIMEOUT_MS, Nip07AuthService, type Nip07Host } from '../src/nip07AuthService';
import { createMockConsole, type MockConsole } from './support';

// --- Nip07AuthService テスト ---

function createMockWindow(nostr?: any): Nip07Host {
    return { nostr };
}

describe('Nip07AuthService', () => {
    let mockConsole: MockConsole;

    beforeEach(() => {
        mockConsole = createMockConsole();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    describe('authenticate identity validation', () => {
        const createService = (pubkey: unknown) => new Nip07AuthService(
            createMockWindow({
                getPublicKey: vi.fn().mockResolvedValue(pubkey),
                signEvent: vi.fn(),
            }),
            mockConsole,
        );

        it.each([
            ['短いhex', 'abcdef1234567890'],
            ['hex以外の文字', 'zz'.repeat(32)],
            ['npub形式', 'npub1' + 'q'.repeat(58)],
            ['文字列以外', { hex: 'ab'.repeat(32) }],
        ])('%s は公開鍵として受け付けない', async (_label, pubkey) => {
            await expect(createService(pubkey).authenticate()).resolves.toEqual({
                success: false,
                error: 'nip07_invalid_pubkey',
            });
        });

        it('大文字hexは小文字へ正規化して受け付ける', async () => {
            const result = await createService('AB'.repeat(32)).authenticate();

            expect(result).toMatchObject({
                success: true,
                pubkeyHex: 'ab'.repeat(32),
                pubkeyData: { hex: 'ab'.repeat(32) },
            });
        });
    });

    describe('isAvailable', () => {
        it('window.nostrが存在しない場合はfalseを返す', () => {
            const service = new Nip07AuthService(createMockWindow(), mockConsole);
            expect(service.isAvailable()).toBe(false);
        });

        it('window.nostrがnullの場合はfalseを返す', () => {
            const service = new Nip07AuthService(createMockWindow(null), mockConsole);
            expect(service.isAvailable()).toBe(false);
        });

        it('window.nostrにgetPublicKeyがない場合はfalseを返す', () => {
            const service = new Nip07AuthService(
                createMockWindow({ signEvent: vi.fn() }),
                mockConsole
            );
            expect(service.isAvailable()).toBe(false);
        });

        it('window.nostrにsignEventがない場合はfalseを返す', () => {
            const service = new Nip07AuthService(
                createMockWindow({ getPublicKey: vi.fn() }),
                mockConsole
            );
            expect(service.isAvailable()).toBe(false);
        });

        it('window.nostrが完全な場合はtrueを返す', () => {
            const service = new Nip07AuthService(
                createMockWindow({
                    getPublicKey: vi.fn(),
                    signEvent: vi.fn(),
                }),
                mockConsole
            );
            expect(service.isAvailable()).toBe(true);
        });
    });

    describe('waitForExtension', () => {
        it('AbortSignalをawaiterへ転送する', async () => {
            const mockWaitNostr = vi.fn().mockResolvedValue(undefined);
            const service = new Nip07AuthService(createMockWindow(), mockConsole, mockWaitNostr);
            const controller = new AbortController();

            await service.waitForExtension(Number.POSITIVE_INFINITY, { signal: controller.signal });

            expect(mockWaitNostr).toHaveBeenCalledWith(Number.POSITIVE_INFINITY, {
                signal: controller.signal,
            });
        });

        it('待つ関数を渡さなければ、渡された host に現れるのを待つ', async () => {
            vi.useFakeTimers();
            const host: { nostr?: unknown } = {};
            const service = new Nip07AuthService(host, mockConsole);
            const waiting = service.waitForExtension();
            await vi.advanceTimersByTimeAsync(500);
            expect(service.isAvailable()).toBe(false);

            host.nostr = { getPublicKey: vi.fn().mockResolvedValue('ab'.repeat(32)), signEvent: vi.fn() };
            await vi.advanceTimersByTimeAsync(20);
            await expect(waiting).resolves.toBe(true);
            await expect(service.getPublicKey()).resolves.toBe('ab'.repeat(32));
        });

        it('既に利用可能な場合は即座にtrueを返す', async () => {
            const mockWaitNostr = vi.fn();
            const service = new Nip07AuthService(
                createMockWindow({ getPublicKey: vi.fn(), signEvent: vi.fn() }),
                mockConsole,
                mockWaitNostr,
            );

            const result = await service.waitForExtension(100);
            expect(result).toBe(true);
            // 既に利用可能なのでwaitNostrは呼ばれない
            expect(mockWaitNostr).not.toHaveBeenCalled();
        });

        it('タイムアウト後にfalseを返す', async () => {
            const mockWaitNostr = vi.fn().mockResolvedValue(undefined);
            const service = new Nip07AuthService(createMockWindow(), mockConsole, mockWaitNostr);

            const result = await service.waitForExtension(50);
            expect(result).toBe(false);
            expect(mockWaitNostr).toHaveBeenCalledWith(50);
        });

        it('遅延後に利用可能になった場合はtrueを返す', async () => {
            const mockNostr = { getPublicKey: vi.fn(), signEvent: vi.fn() };
            const mockWaitNostr = vi.fn().mockResolvedValue(mockNostr);
            const service = new Nip07AuthService(createMockWindow(), mockConsole, mockWaitNostr);

            const result = await service.waitForExtension(200);
            expect(result).toBe(true);
            expect(mockWaitNostr).toHaveBeenCalledWith(200);
        });

        it.each([
            ['signEventがない', { getPublicKey: vi.fn() }],
            ['getPublicKeyが関数でない', { getPublicKey: 'a'.repeat(64), signEvent: vi.fn() }],
            ['オブジェクトでない', 'nostr'],
        ])('awaiterが返したものが拡張機能の形でない（%s）ならfalseを返し、利用不可のままにする', async (_label, found) => {
            const mockWaitNostr = vi.fn().mockResolvedValue(found);
            const service = new Nip07AuthService(createMockWindow(), mockConsole, mockWaitNostr);

            await expect(service.waitForExtension(50)).resolves.toBe(false);
            expect(service.isAvailable()).toBe(false);
            await expect(service.authenticate()).resolves.toEqual({ success: false, error: 'nip07_not_available' });
        });

        it('待った結果が、見るだけで例外を投げるものなら false を返す', async () => {
            const broken = { get getPublicKey(): never { throw new Error('not yet'); }, signEvent: vi.fn() };
            const service = new Nip07AuthService({}, { error: vi.fn() }, async () => broken as never);
            await expect(service.waitForExtension(50)).resolves.toBe(false);
            expect(service.isAvailable()).toBe(false);
        });

        it('awaiterが例外を投げた場合はfalseを返し、利用不可のままにする', async () => {
            const mockWaitNostr = vi.fn().mockRejectedValue(new Error('window is not defined'));
            const service = new Nip07AuthService(createMockWindow(), mockConsole, mockWaitNostr);

            await expect(service.waitForExtension(50)).resolves.toBe(false);
            expect(service.isAvailable()).toBe(false);
        });
    });

    describe('getPublicKey', () => {
        const createService = (pubkey: unknown) => new Nip07AuthService(
            createMockWindow({ getPublicKey: vi.fn().mockResolvedValue(pubkey), signEvent: vi.fn() }),
            mockConsole,
        );

        it('拡張機能の公開鍵を確かめて小文字で返す', async () => {
            await expect(createService('AB'.repeat(32)).getPublicKey()).resolves.toBe('ab'.repeat(32));
        });

        it.each([
            ['空', '', 'nip07_no_pubkey'],
            ['短いhex', 'abcdef', 'nip07_invalid_pubkey'],
            ['npub形式', 'npub1' + 'q'.repeat(58), 'nip07_invalid_pubkey'],
        ])('%s の公開鍵は投げる', async (_label, pubkey, error) => {
            await expect(createService(pubkey).getPublicKey()).rejects.toThrow(error);
        });

        it('拡張機能が答えなければ既定の時間で投げ、時間は変えられる', async () => {
            vi.useFakeTimers();
            const service = new Nip07AuthService(
                createMockWindow({ getPublicKey: vi.fn(() => new Promise(() => { })), signEvent: vi.fn() }),
                mockConsole,
            );

            const waiting = expect(service.getPublicKey()).rejects.toThrow('nip07_identity_read_timeout');
            await vi.advanceTimersByTimeAsync(NIP07_GET_PUBLIC_KEY_TIMEOUT_MS);
            await waiting;

            const short = expect(service.getPublicKey({ timeoutMs: 50 })).rejects.toThrow('nip07_identity_read_timeout');
            await vi.advanceTimersByTimeAsync(50);
            await short;
        });

        it.each([-1, Number.NaN, Number.POSITIVE_INFINITY])('待ち時間 %s は上限を黙って外さず、TypeError で拒む', async (timeoutMs) => {
            const getPublicKey = vi.fn();
            const service = new Nip07AuthService(createMockWindow({ getPublicKey, signEvent: vi.fn() }), mockConsole);
            await expect(service.getPublicKey({ timeoutMs })).rejects.toThrow(TypeError);
            await expect(service.authenticate({ timeoutMs })).rejects.toThrow(TypeError);
            expect(getPublicKey).not.toHaveBeenCalled();
        });

        it('待ち時間 0 は答えを待ち続ける', async () => {
            vi.useFakeTimers();
            let answer!: (pubkey: string) => void;
            const service = new Nip07AuthService(
                createMockWindow({ getPublicKey: vi.fn(() => new Promise((resolve) => { answer = resolve; })), signEvent: vi.fn() }),
                mockConsole,
            );
            const reading = service.getPublicKey({ timeoutMs: 0 });
            await vi.advanceTimersByTimeAsync(NIP07_GET_PUBLIC_KEY_TIMEOUT_MS * 2);
            answer('cd'.repeat(32));
            await expect(reading).resolves.toBe('cd'.repeat(32));
        });

        it('拡張機能がなければ投げる', async () => {
            await expect(new Nip07AuthService(createMockWindow(), mockConsole).getPublicKey())
                .rejects.toThrow('nip07_not_available');
        });
    });

    describe('host の型', () => {
        it('nostr を宣言していない window の型のまま渡せる', () => {
            // A client's Window type without `nostr`. A host type with only an
            // optional `nostr` made TypeScript refuse it (TS2559).
            interface WindowWithoutNostr { document: object; location: object }
            const host: WindowWithoutNostr = { document: {}, location: {} };
            expect(new Nip07AuthService(host, mockConsole).isAvailable()).toBe(false);
        });

        it('window の代わりに拡張機能そのものを渡すと型の誤りになる', () => {
            const extension = { getPublicKey: vi.fn(), signEvent: vi.fn() };
            // @ts-expect-error The extension is `window.nostr`, not the host it is injected into.
            const host: Nip07Host = extension;
            expect(new Nip07AuthService(host, mockConsole).isAvailable()).toBe(false);
            expect(new Nip07AuthService({ nostr: extension }, mockConsole).isAvailable()).toBe(true);
        });
    });

    describe('既定のhost', () => {
        const globals = globalThis as { nostr?: unknown };
        let previousNostr: unknown;
        let hadNostr: boolean;

        beforeEach(() => {
            hadNostr = 'nostr' in globals;
            previousNostr = globals.nostr;
        });

        afterEach(() => {
            if (hadNostr) {
                globals.nostr = previousNostr;
            } else {
                delete globals.nostr;
            }
        });

        it('引数を省略するとglobalThis.nostrを構築時に捕捉する', async () => {
            const signedEvent = { id: 'id', pubkey: 'ab'.repeat(32), created_at: 0, kind: 1, tags: [], content: '', sig: 'sig' };
            const signEvent = vi.fn().mockResolvedValue(signedEvent);
            globals.nostr = { getPublicKey: vi.fn().mockResolvedValue('ab'.repeat(32)), signEvent };

            const service = new Nip07AuthService();

            expect(service.isAvailable()).toBe(true);
            await expect(service.authenticate()).resolves.toMatchObject({ success: true, pubkeyHex: 'ab'.repeat(32) });
            await expect(service.signEvent({ kind: 1, content: '', created_at: 0, tags: [] })).resolves.toBe(signedEvent);
        });

        it('globalThis.nostrがなければ利用不可になる', () => {
            delete globals.nostr;

            expect(new Nip07AuthService().isAvailable()).toBe(false);
        });
    });

    describe('authenticate', () => {
        it('window.nostrが利用不可の場合にエラーを返す', async () => {
            const service = new Nip07AuthService(createMockWindow(), mockConsole);

            const result = await service.authenticate();

            expect(result.success).toBe(false);
            expect(result).toMatchObject({ error: 'nip07_not_available' });
        });

        it('getPublicKeyが空文字を返す場合にエラーを返す', async () => {
            const service = new Nip07AuthService(
                createMockWindow({
                    getPublicKey: vi.fn().mockResolvedValue(''),
                    signEvent: vi.fn(),
                }),
                mockConsole
            );

            const result = await service.authenticate();

            expect(result.success).toBe(false);
            expect(result).toMatchObject({ error: 'nip07_no_pubkey' });
        });

        it('正常に公開鍵を取得し認証に成功する', async () => {
            const testPubkeyHex = 'a'.repeat(64);
            const service = new Nip07AuthService(
                createMockWindow({
                    getPublicKey: vi.fn().mockResolvedValue(testPubkeyHex),
                    signEvent: vi.fn(),
                }),
                mockConsole
            );

            const result = await service.authenticate();

            expect(result).toMatchObject({
                success: true,
                pubkeyHex: testPubkeyHex,
                pubkeyData: {
                    hex: testPubkeyHex,
                    npub: expect.stringMatching(/^npub1/),
                    nprofile: expect.stringMatching(/^nprofile1/),
                },
            });
        });

        it('getPublicKeyが例外を投げた場合にエラーを返す', async () => {
            const service = new Nip07AuthService(
                createMockWindow({
                    getPublicKey: vi.fn().mockRejectedValue(new Error('User denied')),
                    signEvent: vi.fn(),
                }),
                mockConsole
            );

            const result = await service.authenticate();

            expect(result.success).toBe(false);
            expect(result).toMatchObject({ error: 'nip07_auth_error' });
            expect(mockConsole.error).toHaveBeenCalled();
        });

        it('getPublicKeyがundefinedを返す場合にエラーを返す', async () => {
            const service = new Nip07AuthService(
                createMockWindow({
                    getPublicKey: vi.fn().mockResolvedValue(undefined),
                    signEvent: vi.fn(),
                }),
                mockConsole
            );

            const result = await service.authenticate();

            expect(result.success).toBe(false);
            expect(result).toMatchObject({ error: 'nip07_no_pubkey' });
        });

        it('timeout指定時はidentity readを有限時間で失敗させ、詳細をログ出力しない', async () => {
            vi.useFakeTimers();
            let resolvePublicKey: ((value: string) => void) | undefined;
            const service = new Nip07AuthService(
                createMockWindow({
                    getPublicKey: vi.fn(() => new Promise<string>((resolve) => {
                        resolvePublicKey = resolve;
                    })),
                    signEvent: vi.fn(),
                }),
                mockConsole,
            );

            const resultPromise = service.authenticate({ timeoutMs: 3_000 });
            await vi.advanceTimersByTimeAsync(3_000);

            await expect(resultPromise).resolves.toEqual({
                success: false,
                error: 'nip07_auth_error',
            });
            expect(mockConsole.error).not.toHaveBeenCalled();

            resolvePublicKey?.('a'.repeat(64));
            await Promise.resolve();
            expect(mockConsole.error).not.toHaveBeenCalled();
        });

        it('timeout未指定の明示認証は遅延identity readを待ち続ける', async () => {
            vi.useFakeTimers();
            let resolvePublicKey: ((value: string) => void) | undefined;
            const service = new Nip07AuthService(
                createMockWindow({
                    getPublicKey: vi.fn(() => new Promise<string>((resolve) => {
                        resolvePublicKey = resolve;
                    })),
                    signEvent: vi.fn(),
                }),
                mockConsole,
            );

            let settled = false;
            const resultPromise = service.authenticate().then((result) => {
                settled = true;
                return result;
            });
            await vi.advanceTimersByTimeAsync(3_001);
            expect(settled).toBe(false);

            resolvePublicKey?.('a'.repeat(64));
            await expect(resultPromise).resolves.toMatchObject({
                success: true,
                pubkeyHex: 'a'.repeat(64),
            });
        });
    });

    describe('signEvent', () => {
        it('window.nostrが利用不可の場合に例外を投げる', async () => {
            const service = new Nip07AuthService(createMockWindow(), mockConsole);

            await expect(service.signEvent({ kind: 1, content: '', created_at: 0, tags: [] })).rejects.toThrow(
                'NIP-07 extension is not available'
            );
        });

        it('正常にイベントに署名する', async () => {
            const signedEvent = {
                id: 'test-id',
                pubkey: 'test-pubkey',
                created_at: 0,
                kind: 1,
                tags: [],
                content: '',
                sig: 'test-sig',
            };
            const service = new Nip07AuthService(
                createMockWindow({
                    getPublicKey: vi.fn(),
                    signEvent: vi.fn().mockResolvedValue(signedEvent),
                }),
                mockConsole
            );

            const result = await service.signEvent({ kind: 1, content: '', created_at: 0, tags: [] });

            expect(result).toBe(signedEvent);
        });
    });

    describe('nip44', () => {
        const keys = { getPublicKey: vi.fn(), signEvent: vi.fn() };

        it('拡張機能の nip44 を、拡張機能に束縛したまま使う', async () => {
            const nip44 = {
                marker: 'extension',
                async encrypt(this: { marker: string }, pubkey: string, text: string) { return `${this.marker}:${pubkey}:${text}`; },
                async decrypt(this: { marker: string }) { return this.marker; },
            };
            const service = new Nip07AuthService(createMockWindow({ ...keys, nip44 }), mockConsole);

            await expect(service.nip44?.encrypt('peer', 'text')).resolves.toBe('extension:peer:text');
            await expect(service.nip44?.decrypt('peer', 'payload')).resolves.toBe('extension');
        });

        it('拡張機能がないか、nip44 を持たなければ undefined', () => {
            expect(new Nip07AuthService(createMockWindow(), mockConsole).nip44).toBeUndefined();
            expect(new Nip07AuthService(createMockWindow({ ...keys }), mockConsole).nip44).toBeUndefined();
        });
    });
});
