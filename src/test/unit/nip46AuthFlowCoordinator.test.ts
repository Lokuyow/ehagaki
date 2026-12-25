import { describe, expect, it, vi } from 'vitest';

import { createNip46AuthFlowController } from '../../lib/nip46AuthFlowCoordinator';
import type { PendingNip46AuthSession } from '../../lib/authService';
import { AUTH_SUPERSEDED_ERROR } from '../../lib/constants';
import { createDeferred } from '../deferredTestUtils';

function createPendingSession() {
    const ready = createDeferred<void>();
    const handshakeStarted = createDeferred<void>();
    const completion = createDeferred<{ success: true; pubkeyHex: string }>();
    const cancel = vi.fn().mockResolvedValue(undefined);

    const session: PendingNip46AuthSession = {
        connectionUri: 'nostrconnect://client?relay=wss%3A%2F%2Frelay.example.com%2F',
        ready: ready.promise,
        handshakeStarted: handshakeStarted.promise,
        completion: completion.promise,
        cancel,
    };

    return {
        session,
        ready,
        handshakeStarted,
        completion,
        cancel,
    };
}

describe('createNip46AuthFlowController', () => {
    it('nostrconnect 開始時に pending state を更新し、完了時に authenticated を呼ぶ', async () => {
        const pendingSession = createPendingSession();
        const startNip46NostrConnect = vi.fn().mockResolvedValue(pendingSession.session);
        const finalizeNip46Authentication = vi.fn().mockResolvedValue({
            success: true,
            pubkeyHex: 'pubkey-1',
        });
        const onAuthenticated = vi.fn().mockResolvedValue(undefined);
        const saveLastUsedRelayCandidates = vi.fn();
        const state = {
            setPendingAuthSession: vi.fn(),
            setHasPendingAuthSession: vi.fn(),
            setConnectionUri: vi.fn(),
            setHandshakeStarted: vi.fn(),
            setLoading: vi.fn(),
            setErrorMessage: vi.fn(),
        };
        const controller = createNip46AuthFlowController({
            startNip46NostrConnect,
            finalizeNip46Authentication,
            onAuthenticated,
            saveLastUsedRelayCandidates,
            console: { error: vi.fn() },
            state,
        });

        const startPromise = controller.handleNostrConnectStart(['wss://relay.example.com']);
        await Promise.resolve();

        expect(startNip46NostrConnect).toHaveBeenCalledWith(['wss://relay.example.com']);
        expect(saveLastUsedRelayCandidates).toHaveBeenCalledWith(['wss://relay.example.com']);
        expect(state.setLoading).toHaveBeenCalledWith(true);
        expect(state.setPendingAuthSession).toHaveBeenCalledWith(pendingSession.session);

        pendingSession.ready.resolve();
        pendingSession.handshakeStarted.resolve();
        pendingSession.completion.resolve({ success: true, pubkeyHex: 'pubkey-1' });
        await startPromise;
        await Promise.resolve();

        expect(finalizeNip46Authentication).toHaveBeenCalledWith('pubkey-1', { isCurrent: expect.any(Function) });
        expect(onAuthenticated).toHaveBeenCalledWith('pubkey-1');
        expect(state.setConnectionUri).toHaveBeenCalledWith(pendingSession.session.connectionUri);
        expect(state.setHandshakeStarted).toHaveBeenCalledWith(true);
        expect(state.setLoading).toHaveBeenLastCalledWith(false);
        expect(state.setErrorMessage).toHaveBeenCalledWith('');
    });

    it('確定を待つ間に取り消されたら、確定する側に知らせて、ログイン後の処理を呼ばない', async () => {
        const pendingSession = createPendingSession();
        const finalized = createDeferred<{ success: false; error: string }>();
        const finalizeNip46Authentication = vi.fn((_pubkeyHex: string, _options: { isCurrent: () => boolean }) => finalized.promise);
        const onAuthenticated = vi.fn().mockResolvedValue(undefined);
        const state = {
            setPendingAuthSession: vi.fn(),
            setHasPendingAuthSession: vi.fn(),
            setConnectionUri: vi.fn(),
            setHandshakeStarted: vi.fn(),
            setLoading: vi.fn(),
            setErrorMessage: vi.fn(),
        };
        const controller = createNip46AuthFlowController({
            startNip46NostrConnect: vi.fn().mockResolvedValue(pendingSession.session),
            finalizeNip46Authentication,
            onAuthenticated,
            saveLastUsedRelayCandidates: vi.fn(),
            console: { error: vi.fn() },
            state,
        });

        await controller.handleNostrConnectStart(['wss://relay.example.com']);
        pendingSession.completion.resolve({ success: true, pubkeyHex: 'pubkey-3' });
        await vi.waitFor(() => expect(finalizeNip46Authentication).toHaveBeenCalledOnce());
        const { isCurrent } = finalizeNip46Authentication.mock.calls[0]![1];
        expect(isCurrent()).toBe(true);

        await controller.cancelPendingAuth();
        expect(isCurrent()).toBe(false);
        state.setErrorMessage.mockClear();
        finalized.resolve({ success: false, error: AUTH_SUPERSEDED_ERROR });
        await new Promise((resolve) => setTimeout(resolve, 0));

        expect(onAuthenticated).not.toHaveBeenCalled();
        expect(state.setErrorMessage).not.toHaveBeenCalled();
    });

    it('キャンセル後に古い completion が届いても無視する', async () => {
        const pendingSession = createPendingSession();
        const startNip46NostrConnect = vi.fn().mockResolvedValue(pendingSession.session);
        const finalizeNip46Authentication = vi.fn().mockResolvedValue({
            success: true,
            pubkeyHex: 'pubkey-2',
        });
        const onAuthenticated = vi.fn().mockResolvedValue(undefined);
        const state = {
            setPendingAuthSession: vi.fn(),
            setHasPendingAuthSession: vi.fn(),
            setConnectionUri: vi.fn(),
            setHandshakeStarted: vi.fn(),
            setLoading: vi.fn(),
            setErrorMessage: vi.fn(),
        };
        const controller = createNip46AuthFlowController({
            startNip46NostrConnect,
            finalizeNip46Authentication,
            onAuthenticated,
            saveLastUsedRelayCandidates: vi.fn(),
            console: { error: vi.fn() },
            state,
        });

        const startPromise = controller.handleNostrConnectStart(['wss://relay.example.com']);
        await Promise.resolve();
        await controller.cancelPendingAuth();
        pendingSession.completion.resolve({ success: true, pubkeyHex: 'pubkey-2' });
        pendingSession.ready.resolve();
        pendingSession.handshakeStarted.resolve();
        await startPromise;
        await Promise.resolve();

        expect(pendingSession.cancel).toHaveBeenCalledOnce();
        expect(finalizeNip46Authentication).not.toHaveBeenCalled();
        expect(onAuthenticated).not.toHaveBeenCalled();
        expect(state.setLoading).toHaveBeenLastCalledWith(false);
        expect(state.setPendingAuthSession).toHaveBeenLastCalledWith(null);
    });
});

describe('nostrconnect の失敗の表示', () => {
    it('確定を待つ間に別のアカウントへ移っていたら、エラーを出さずに待ちを終える', async () => {
        const pendingSession = createPendingSession();
        const onAuthenticated = vi.fn();
        const { controller, state } = createController({
            startNip46NostrConnect: vi.fn().mockResolvedValue(pendingSession.session),
            finalizeNip46Authentication: vi.fn().mockResolvedValue({ success: false, error: AUTH_SUPERSEDED_ERROR }),
            onAuthenticated,
        });

        await controller.handleNostrConnectStart(['wss://relay.example.com']);
        pendingSession.completion.resolve({ success: true, pubkeyHex: 'pubkey-4' });
        await vi.waitFor(() => expect(state.setPendingAuthSession).toHaveBeenLastCalledWith(null));

        expect(state.setErrorMessage).not.toHaveBeenCalledWith(AUTH_SUPERSEDED_ERROR);
        expect(onAuthenticated).not.toHaveBeenCalled();
    });

    function createController(overrides: Record<string, unknown>) {
        const state = {
            setPendingAuthSession: vi.fn(),
            setHasPendingAuthSession: vi.fn(),
            setConnectionUri: vi.fn(),
            setHandshakeStarted: vi.fn(),
            setLoading: vi.fn(),
            setErrorMessage: vi.fn(),
        };
        const controller = createNip46AuthFlowController({
            startNip46NostrConnect: vi.fn(),
            finalizeNip46Authentication: vi.fn(),
            onAuthenticated: vi.fn(),
            saveLastUsedRelayCandidates: vi.fn(),
            console: { error: vi.fn() },
            state,
            ...overrides,
        });
        return { controller, state };
    }

    it('ログインの確定に失敗したら、エラーを表示する', async () => {
        const pending = createPendingSession();
        const onAuthenticated = vi.fn();
        const { controller, state } = createController({
            startNip46NostrConnect: vi.fn().mockResolvedValue(pending.session),
            finalizeNip46Authentication: vi.fn().mockResolvedValue({ success: false, error: 'nip46_connection_failed' }),
            onAuthenticated,
        });

        await controller.handleNostrConnectStart(['wss://relay.example.com']);
        pending.completion.resolve({ success: true, pubkeyHex: 'pubkey-1' });

        await vi.waitFor(() => expect(state.setErrorMessage).toHaveBeenLastCalledWith('nip46_connection_failed'));
        expect(onAuthenticated).not.toHaveBeenCalled();
    });

    it('Error でない値で開始に失敗したら、翻訳できる値を渡す', async () => {
        const { controller, state } = createController({
            startNip46NostrConnect: vi.fn().mockRejectedValue('boom'),
        });

        await controller.handleNostrConnectStart(['wss://relay.example.com']);

        expect(state.setErrorMessage).toHaveBeenLastCalledWith('nip46_connection_failed');
    });
});
