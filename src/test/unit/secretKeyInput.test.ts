import { describe, expect, it } from 'vitest';
import { isSecretKeyFieldInput, isUserEdit } from '../../lib/utils/secretKeyInput';

const GENERATED = 'Xk7#pV2!mQ9$tL4z';

describe('isSecretKeyFieldInput', () => {
    it.each(['insertText', 'insertCompositionText', 'insertFromPaste', 'insertFromDrop', 'deleteContentBackward', 'historyUndo'])(
        'accepts any text the user enters: %s',
        (inputType) => {
            expect(isUserEdit({ isTrusted: true, inputType })).toBe(true);
            expect(isSecretKeyFieldInput('ns', { isTrusted: true, inputType })).toBe(true);
            expect(isSecretKeyFieldInput('', { isTrusted: true, inputType })).toBe(true);
        },
    );

    it.each([
        ['an extension', { isTrusted: false }],
        ['an extension that imitates typing', { isTrusted: false, inputType: 'insertText' }],
        ["the browser's own autofill", { isTrusted: true }],
        ["Firefox's own autofill", { isTrusted: true, inputType: 'insertReplacementText' }],
    ])('accepts only a key from %s', (_, event) => {
        expect(isUserEdit(event)).toBe(false);
        expect(isSecretKeyFieldInput(GENERATED, event)).toBe(false);
        expect(isSecretKeyFieldInput('', event)).toBe(false);
        for (const prefix of ['nsec1', ' ncryptsec1', 'npub1', 'NPROFILE1']) {
            expect(isSecretKeyFieldInput(`${prefix}qqqq`, event)).toBe(true);
        }
    });
});
