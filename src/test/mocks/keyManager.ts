import { vi } from 'vitest';

const mockKeyManager = {
    keyManager: {
        isValidNsec: vi.fn(),
        saveToStorage: vi.fn(),
        derivePublicKey: vi.fn(),
        loadFromStorage: vi.fn(),
        pubkeyToNpub: vi.fn(),
        getFromStore: vi.fn(),
        hasStoredKey: vi.fn().mockReturnValue(false)
    },
    KeyManager: vi.fn().mockImplementation(function () {
        return {
        isValidNsec: vi.fn(),
        saveToStorage: vi.fn(),
        derivePublicKey: vi.fn(),
        loadFromStorage: vi.fn(),
        pubkeyToNpub: vi.fn(),
        getFromStore: vi.fn(),
        hasStoredKey: vi.fn().mockReturnValue(false),
        isWindowNostrAvailable: vi.fn().mockReturnValue(false),
        getPublicKeyFromWindowNostr: vi.fn()
        };
    }),
    ExternalAuthChecker: vi.fn().mockImplementation(function (win?: Window) {
        return {
            isWindowNostrAvailable: vi.fn().mockImplementation(() => {
                if (!win) return false;
                return 'nostr' in (win as any) &&
                    typeof (win as any).nostr === 'object' &&
                    (win as any).nostr !== null &&
                    typeof (win as any).nostr.getPublicKey === 'function';
            }),
            getPublicKeyFromWindowNostr: vi.fn()
        };
    }),
    PublicKeyState: vi.fn().mockImplementation(function () {
        let _currentIsValid = false;
        let _currentHex = '';

        return {
            setNsec: vi.fn((nsec) => {
                // 簡易的な実装（テスト用）
                if (nsec && nsec.startsWith('nsec')) {
                    _currentIsValid = true;
                    _currentHex = 'test-hex';
                } else {
                    _currentIsValid = false;
                    _currentHex = '';
                }
            }),
            setDerivedNsec: vi.fn((nsec, derived) => {
                _currentIsValid = !!nsec && !!derived?.hex;
                _currentHex = _currentIsValid ? derived.hex : '';
            }),
            clear: vi.fn(() => {
                _currentIsValid = false;
                _currentHex = '';
            }),
            get currentIsValid() {
                return _currentIsValid;
            },
            get currentHex() {
                return _currentHex;
            }
        };
    })
};

export default mockKeyManager;
