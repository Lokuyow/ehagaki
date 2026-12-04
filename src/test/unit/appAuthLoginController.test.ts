import { describe, expect, it, vi } from 'vitest';

import { createAppAuthLoginController } from '../../lib/appAuthLoginController';

function createController(overrides: Record<string, unknown> = {}) {
    let rxNostr: unknown = { dispose: vi.fn() };

    const deps = {
        beginParentClientTransition: vi.fn(() => 1),
        isAuthTransitionCurrent: vi.fn(() => true),
        finishParentClientTransition: vi.fn(),
        parentClientAuthCoordinator: {
            synchronizeParentClientAuth: vi.fn(async () => ({
                success: true,
                pubkeyHex: 'ab'.repeat(32),
            })),
        },
        getCurrentAuthType: () => 'nip46',
        getCurrentPubkeyHex: () => 'cd'.repeat(32),
        getCurrentRxNostr: () => rxNostr,
        setCurrentRxNostr: (next: undefined) => {
            rxNostr = next;
        },
        clearNip46RuntimeForAuthChange: vi.fn(async () => undefined),
        nip46Service: {
            disconnect: vi.fn(async () => undefined),
        },
        disposeNostrSession: vi.fn(() => undefined),
        handlePostAuth: vi.fn(async () => undefined),
        cancelPendingNip46Auth: vi.fn(async () => undefined),
        authenticateWithNsec: vi.fn(async () => ({ success: true, pubkeyHex: 'ef'.repeat(32) })),
        authenticateWithNcryptsec: vi.fn(async () => ({ success: true, pubkeyHex: 'ef'.repeat(32) })),
        handleSuccessfulAuthResult: vi.fn(async () => true),
        clearSecretKeyInput: vi.fn(),
        setProfileLoading: vi.fn(),
        logger: { error: vi.fn() },
        ...overrides,
    };

    return {
        deps,
        controller: createAppAuthLoginController(deps as never),
    };
}

describe('createAppAuthLoginController', () => {
    it('persists Nosskey login, then releases the previous NIP-46 session and bootstraps', async () => {
        const pubkeyHex = 'ab'.repeat(32);
        const nosskey = {
            beginTransition: vi.fn(() => 3),
            readPublicKey: vi.fn(async () => pubkeyHex),
            authenticate: vi.fn(() => ({ success: true, pubkeyHex })),
            reportError: vi.fn(),
            setStatus: vi.fn(),
        };
        const { deps, controller } = createController({ nosskey });

        await controller.handleNosskeyLogin();

        expect(nosskey.authenticate).toHaveBeenCalledWith(pubkeyHex);
        expect(deps.clearNip46RuntimeForAuthChange).toHaveBeenCalledExactlyOnceWith({
            currentAuthType: 'nip46',
            currentPubkeyHex: 'cd'.repeat(32),
            nextAuthType: 'nosskey',
            nextPubkeyHex: pubkeyHex,
            nip46Service: deps.nip46Service,
        });
        expect(deps.handlePostAuth).toHaveBeenCalledExactlyOnceWith(pubkeyHex, { generation: 3 });
        expect(nosskey.setStatus.mock.calls).toEqual([['confirming'], ['committing'], ['idle']]);
    });

    it('ignores a second submit and drops an approval from a superseded Nosskey login', async () => {
        let current = true;
        let approve!: (pubkeyHex: string) => void;
        const nosskey = {
            beginTransition: vi.fn(() => 3),
            readPublicKey: vi.fn(() => new Promise<string>(resolve => { approve = resolve; })),
            authenticate: vi.fn(),
            reportError: vi.fn(),
            setStatus: vi.fn(),
        };
        const { deps, controller } = createController({ nosskey, isAuthTransitionCurrent: () => current });

        const login = controller.handleNosskeyLogin();
        await vi.waitFor(() => expect(nosskey.readPublicKey).toHaveBeenCalledOnce());
        await controller.handleNosskeyLogin();
        expect(nosskey.beginTransition).toHaveBeenCalledOnce();

        current = false;
        approve('ab'.repeat(32));
        await login;

        expect(nosskey.authenticate).not.toHaveBeenCalled();
        expect(deps.clearNip46RuntimeForAuthChange).not.toHaveBeenCalled();
        expect(deps.handlePostAuth).not.toHaveBeenCalled();
        expect(nosskey.setStatus.mock.calls).toEqual([['confirming'], ['idle']]);
    });

    it('cancels a pending login and ignores its late approval after a retry', async () => {
        const approvals: Array<(pubkey: string) => void> = [];
        const nosskey = {
            beginTransition: vi.fn(() => 3),
            readPublicKey: vi.fn(() => new Promise<string>(resolve => { approvals.push(resolve); })),
            authenticate: vi.fn((pubkeyHex: string) => ({ success: true, pubkeyHex })),
            reportError: vi.fn(),
            setStatus: vi.fn(),
        };
        const { controller } = createController({ nosskey });
        const first = controller.handleNosskeyLogin();
        await vi.waitFor(() => expect(approvals).toHaveLength(1));
        controller.cancelNosskeyLogin();
        const second = controller.handleNosskeyLogin();
        await vi.waitFor(() => expect(approvals).toHaveLength(2));
        approvals[0]('aa'.repeat(32));
        await first;
        expect(nosskey.authenticate).not.toHaveBeenCalled();
        expect(nosskey.setStatus.mock.calls).toEqual([['confirming'], ['idle'], ['confirming']]);
        approvals[1]('bb'.repeat(32));
        await second;
        expect(nosskey.authenticate).toHaveBeenCalledExactlyOnceWith('bb'.repeat(32));
    });

    it('activateParentClientAuth success で session を更新し post auth する', async () => {
        const { deps, controller } = createController();

        await expect(controller.activateParentClientAuth()).resolves.toBeUndefined();

        expect(
            deps.parentClientAuthCoordinator.synchronizeParentClientAuth,
        ).toHaveBeenCalledTimes(1);
        expect(deps.clearNip46RuntimeForAuthChange).toHaveBeenCalledTimes(1);
        expect(deps.disposeNostrSession).toHaveBeenCalledTimes(1);
        expect(deps.handlePostAuth).toHaveBeenCalledWith('ab'.repeat(32), { generation: 1 });
    });

    it('activateParentClientAuth failure は error code を返す', async () => {
        const { controller } = createController({
            parentClientAuthCoordinator: {
                synchronizeParentClientAuth: vi.fn(async () => ({
                    success: false,
                    error: 'parent_sync_failed',
                })),
            },
        });

        await expect(controller.activateParentClientAuth()).resolves.toBe('parent_sync_failed');
    });

    it('手動・自動ログインが重なってもpost-auth完了まで同じ処理を共有する', async () => {
        let finishPostAuth!: () => void;
        const { deps, controller } = createController({
            handlePostAuth: vi.fn(() => new Promise<void>(resolve => { finishPostAuth = resolve; })),
        });
        const automatic = controller.activateParentClientAuth({ silent: true });
        await vi.waitFor(() => expect(deps.handlePostAuth).toHaveBeenCalledTimes(1));
        const repeated = controller.activateParentClientAuth({ silent: true });
        const manual = controller.handleParentClientLogin();
        expect(repeated).toBe(automatic);
        expect(controller.hasPendingParentClientTransition()).toBe(true);
        expect(deps.beginParentClientTransition).toHaveBeenCalledTimes(1);
        expect(deps.disposeNostrSession).toHaveBeenCalledTimes(1);
        finishPostAuth();
        await Promise.all([automatic, repeated, manual]);
        expect(deps.handlePostAuth).toHaveBeenCalledTimes(1);
        expect(deps.cancelPendingNip46Auth).toHaveBeenCalledTimes(1);
        expect(deps.finishParentClientTransition).toHaveBeenCalledTimes(1);
        expect(controller.hasPendingParentClientTransition()).toBe(false);
    });

    it('認証応答前の遷移で無効になったログインはruntimeを置き換えない', async () => {
        let current = true;
        let authenticate!: (value: { success: boolean; pubkeyHex: string }) => void;
        const { deps, controller } = createController({
            isAuthTransitionCurrent: () => current,
            parentClientAuthCoordinator: {
                synchronizeParentClientAuth: vi.fn(() => new Promise(resolve => { authenticate = resolve; })),
            },
        });
        const task = controller.activateParentClientAuth();
        await vi.waitFor(() => expect(authenticate).toBeTypeOf('function'));
        current = false;
        authenticate({ success: true, pubkeyHex: 'ab'.repeat(32) });
        await task;
        expect(deps.disposeNostrSession).not.toHaveBeenCalled();
        expect(deps.handlePostAuth).not.toHaveBeenCalled();
        expect(deps.finishParentClientTransition).toHaveBeenCalledTimes(1);
    });

    it('失敗した処理を解放し、次の明示的なログインを受け付ける', async () => {
        const { deps, controller } = createController({
            handlePostAuth: vi.fn().mockRejectedValueOnce(new Error('bootstrap failed')).mockResolvedValue(undefined),
        });
        await expect(controller.activateParentClientAuth()).rejects.toThrow('bootstrap failed');
        expect(controller.hasPendingParentClientTransition()).toBe(false);
        await controller.activateParentClientAuth();
        expect(deps.handlePostAuth).toHaveBeenCalledTimes(2);
        expect(deps.finishParentClientTransition).toHaveBeenCalledTimes(2);
    });

    it('saveSecretKey failure はエラーコードを返し、入力を保持する', async () => {
        const { deps, controller } = createController({
            authenticateWithNsec: vi.fn(async () => ({ success: false, error: 'error_saving' })),
        });

        await expect(controller.saveSecretKey('nsec1...')).resolves.toBe('error_saving');

        expect(deps.cancelPendingNip46Auth).toHaveBeenCalledTimes(1);
        expect(deps.clearSecretKeyInput).not.toHaveBeenCalled();
        expect(deps.handleSuccessfulAuthResult).not.toHaveBeenCalled();
    });

    it('saveSecretKey passes the storage choice for an nsec and routes an ncryptsec with its password', async () => {
        const { deps, controller } = createController();

        await controller.saveSecretKey('nsec1typed', undefined, { storage: 'encrypted', password: 'correct horse' });
        expect(deps.authenticateWithNsec).toHaveBeenCalledWith('nsec1typed', { storage: 'encrypted', password: 'correct horse' });

        await controller.saveSecretKey(' ncryptsec1typed', undefined, { storage: 'none', password: 'correct horse' });
        await controller.saveSecretKey('ncryptsec1typed', undefined, { storage: 'plain', password: 'correct horse' });
        expect(deps.authenticateWithNcryptsec).toHaveBeenNthCalledWith(1, ' ncryptsec1typed', 'correct horse', { storage: 'none' });
        // An ncryptsec is never saved as plain text.
        expect(deps.authenticateWithNcryptsec).toHaveBeenNthCalledWith(2, 'ncryptsec1typed', 'correct horse', { storage: 'encrypted' });
        expect(deps.authenticateWithNsec).toHaveBeenCalledTimes(1);
    });

    it('saveSecretKey success は入力を消去して auth result を処理する', async () => {
        const { deps, controller } = createController();

        await expect(controller.saveSecretKey('nsec1...')).resolves.toBeUndefined();

        expect(deps.clearSecretKeyInput).toHaveBeenCalledTimes(1);
        expect(deps.clearNip46RuntimeForAuthChange).toHaveBeenCalledTimes(1);
        expect(deps.handleSuccessfulAuthResult).toHaveBeenCalledTimes(1);
    });

    it('saveSecretKey は認証で置き換わる前のセッションを NIP-46 runtime 解放に渡す', async () => {
        let authType = 'nip46';
        let pubkeyHex = 'cd'.repeat(32);
        const { deps, controller } = createController({
            getCurrentAuthType: () => authType,
            getCurrentPubkeyHex: () => pubkeyHex,
            authenticateWithNsec: vi.fn(async () => {
                authType = 'nsec';
                pubkeyHex = 'ef'.repeat(32);
                return { success: true, pubkeyHex };
            }),
        });

        await controller.saveSecretKey('nsec1...');

        expect(deps.clearNip46RuntimeForAuthChange).toHaveBeenCalledWith(expect.objectContaining({
            currentAuthType: 'nip46',
            currentPubkeyHex: 'cd'.repeat(32),
            nextAuthType: 'nsec',
            nextPubkeyHex: 'ef'.repeat(32),
        }));
    });

    it('saveSecretKey は実行中の二重送信を無視する', async () => {
        let finishAuth!: (value: { success: boolean; pubkeyHex: string }) => void;
        const { deps, controller } = createController({
            authenticateWithNsec: vi.fn()
                .mockImplementationOnce(() => new Promise(resolve => { finishAuth = resolve; }))
                .mockResolvedValue({ success: true, pubkeyHex: 'ef'.repeat(32) }),
        });

        const first = controller.saveSecretKey('nsec1...');
        await vi.waitFor(() => expect(deps.authenticateWithNsec).toHaveBeenCalledTimes(1));
        await expect(controller.saveSecretKey('nsec1...')).resolves.toBeUndefined();
        finishAuth({ success: true, pubkeyHex: 'ef'.repeat(32) });
        await first;

        expect(deps.authenticateWithNsec).toHaveBeenCalledTimes(1);
        expect(deps.handleSuccessfulAuthResult).toHaveBeenCalledTimes(1);

        await controller.saveSecretKey('nsec1...');
        expect(deps.authenticateWithNsec).toHaveBeenCalledTimes(2);
    });

    it('親クライアント認証で置き換わる前のセッションを NIP-46 runtime 解放に渡す', async () => {
        let authType = 'nip46';
        const { deps, controller } = createController({
            getCurrentAuthType: () => authType,
            parentClientAuthCoordinator: {
                synchronizeParentClientAuth: vi.fn(async () => {
                    authType = 'parentClient';
                    return { success: true, pubkeyHex: 'ab'.repeat(32) };
                }),
            },
        });

        await controller.activateParentClientAuth();

        expect(deps.clearNip46RuntimeForAuthChange).toHaveBeenCalledWith(expect.objectContaining({
            currentAuthType: 'nip46',
            nextAuthType: 'parentClient',
        }));
    });

    it('handleParentClientLogin は pending auth を cancel して activate する', async () => {
        const { deps, controller } = createController();

        await expect(controller.handleParentClientLogin()).resolves.toBeUndefined();

        expect(deps.cancelPendingNip46Auth).toHaveBeenCalledTimes(1);
        expect(
            deps.parentClientAuthCoordinator.synchronizeParentClientAuth,
        ).toHaveBeenCalledTimes(1);
    });
});
