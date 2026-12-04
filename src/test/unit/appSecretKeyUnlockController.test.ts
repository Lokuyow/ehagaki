import { describe, expect, it, vi } from 'vitest';
import {
    createAppSecretKeyUnlockController,
    resolveSecretKeyUnlockMode,
    type AppSecretKeyUnlockControllerDependencies,
} from '../../lib/appSecretKeyUnlockController';

const PUBKEY = 'ab'.repeat(32);

function createDeps(overrides: Partial<AppSecretKeyUnlockControllerDependencies> = {}) {
    return {
        getSecretKeyStatus: vi.fn(() => ({ storage: 'encrypted' as const, available: false })),
        unlockAccount: vi.fn(async () => ({ success: true, pubkeyHex: PUBKEY })),
        unlockAccountWithPasskey: vi.fn(async () => ({ success: true, pubkeyHex: PUBKEY })),
        unlockAccountWithSecretKey: vi.fn(() => ({ success: true, pubkeyHex: PUBKEY })),
        switchAccount: vi.fn(async () => true),
        loginWithUnsavedSecretKey: vi.fn(async () => undefined),
        openDialog: vi.fn(),
        ...overrides,
    };
}

describe('resolveSecretKeyUnlockMode', () => {
    it('asks for what the account is missing', () => {
        expect(resolveSecretKeyUnlockMode({ storage: 'encrypted', available: false })).toBe('password');
        expect(resolveSecretKeyUnlockMode({ storage: 'passkey', available: false })).toBe('passkey');
        expect(resolveSecretKeyUnlockMode({ storage: 'passkey', available: true })).toBeNull();
        expect(resolveSecretKeyUnlockMode({ storage: 'none', available: false })).toBe('secret-key');
        expect(resolveSecretKeyUnlockMode({ storage: 'encrypted', available: true })).toBeNull();
        expect(resolveSecretKeyUnlockMode({ storage: 'plain', available: true })).toBeNull();
        expect(resolveSecretKeyUnlockMode({ storage: 'unavailable', available: false })).toBeNull();
        expect(resolveSecretKeyUnlockMode(null)).toBeNull();
    });
});

describe('createAppSecretKeyUnlockController', () => {
    it('opens the dialog only for an account that needs its key', () => {
        const getSecretKeyStatus = vi.fn<AppSecretKeyUnlockControllerDependencies['getSecretKeyStatus']>(
            () => ({ storage: 'encrypted', available: false }),
        );
        const deps = createDeps({ getSecretKeyStatus });
        const controller = createAppSecretKeyUnlockController(deps);

        expect(controller.promptIfLocked(PUBKEY)).toBe(true);
        expect(deps.openDialog).toHaveBeenCalledWith({ pubkeyHex: PUBKEY, mode: 'password' });

        getSecretKeyStatus.mockReturnValue({ storage: 'encrypted', available: true });
        expect(controller.promptIfLocked(PUBKEY)).toBe(false);
        expect(controller.promptIfLocked(null)).toBe(false);
        expect(deps.openDialog).toHaveBeenCalledTimes(1);
    });

    it('unlocks with the password and then switches to the account', async () => {
        const deps = createDeps();
        const controller = createAppSecretKeyUnlockController(deps);

        await expect(controller.unlock({ pubkeyHex: PUBKEY, mode: 'password' }, 'correct horse')).resolves.toBeUndefined();
        expect(deps.unlockAccount).toHaveBeenCalledWith(PUBKEY, 'correct horse');
        expect(deps.switchAccount).toHaveBeenCalledWith(PUBKEY);
    });

    it('reports a wrong password without switching, and a failed switch', async () => {
        const deps = createDeps({
            unlockAccount: vi.fn(async () => ({ success: false, error: 'wrong_password' })),
        });
        const controller = createAppSecretKeyUnlockController(deps);
        await expect(controller.unlock({ pubkeyHex: PUBKEY, mode: 'password' }, 'x')).resolves.toBe('wrong_password');
        expect(deps.switchAccount).not.toHaveBeenCalled();

        const failingSwitch = createDeps({ switchAccount: vi.fn(async () => false) });
        await expect(createAppSecretKeyUnlockController(failingSwitch).unlock({ pubkeyHex: PUBKEY, mode: 'password' }, 'x'))
            .resolves.toBe('switch_failed');
    });

    it('signs in with a typed key when none is saved', async () => {
        const deps = createDeps({ loginWithUnsavedSecretKey: vi.fn(async () => 'invalid_secret') });
        const controller = createAppSecretKeyUnlockController(deps);

        await expect(controller.unlock({ pubkeyHex: PUBKEY, mode: 'secret-key' }, 'nsec1typed')).resolves.toBe('invalid_secret');
        expect(deps.loginWithUnsavedSecretKey).toHaveBeenCalledWith('nsec1typed');
        expect(deps.unlockAccount).not.toHaveBeenCalled();
    });

    it('unlocks with the passkey and then switches, or reports why it could not', async () => {
        const deps = createDeps();
        const controller = createAppSecretKeyUnlockController(deps);
        await expect(controller.unlockWithPasskey({ pubkeyHex: PUBKEY, mode: 'password' })).resolves.toBeUndefined();
        expect(deps.unlockAccountWithPasskey).toHaveBeenCalledWith(PUBKEY);
        expect(deps.switchAccount).toHaveBeenCalledWith(PUBKEY);

        const cancelled = createDeps({
            unlockAccountWithPasskey: vi.fn(async () => ({ success: false, error: 'passkey_cancelled' })),
        });
        await expect(createAppSecretKeyUnlockController(cancelled).unlockWithPasskey({ pubkeyHex: PUBKEY, mode: 'password' }))
            .resolves.toBe('passkey_cancelled');
        expect(cancelled.switchAccount).not.toHaveBeenCalled();

        await expect(controller.unlockWithPasskey({ pubkeyHex: PUBKEY, mode: 'secret-key' })).resolves.toBe('not_locked');
    });

    it('unlocks a passkey-only account with its passkey, or with the typed key without saving it', async () => {
        const deps = createDeps();
        const controller = createAppSecretKeyUnlockController(deps);
        const target = { pubkeyHex: PUBKEY, mode: 'passkey' as const };

        await expect(controller.unlockWithPasskey(target)).resolves.toBeUndefined();
        expect(deps.unlockAccountWithPasskey).toHaveBeenCalledWith(PUBKEY);

        await expect(controller.unlock(target, 'nsec1typed')).resolves.toBeUndefined();
        expect(deps.unlockAccountWithSecretKey).toHaveBeenCalledWith(PUBKEY, 'nsec1typed');
        expect(deps.loginWithUnsavedSecretKey).not.toHaveBeenCalled();
        expect(deps.switchAccount).toHaveBeenCalledTimes(2);

        const mismatch = createDeps({
            unlockAccountWithSecretKey: vi.fn(() => ({ success: false, error: 'identity_mismatch' })),
        });
        await expect(createAppSecretKeyUnlockController(mismatch).unlock(target, 'nsec1other'))
            .resolves.toBe('identity_mismatch');
        expect(mismatch.switchAccount).not.toHaveBeenCalled();
    });
});
