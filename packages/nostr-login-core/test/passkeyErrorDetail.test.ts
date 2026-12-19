import { describe, expect, it } from 'vitest';
import {
    appendPasskeyErrorDetail,
    splitPasskeyErrorDetail,
    withPasskeyErrorDetail,
} from '@ehagaki/nostr-login-core/passkeyErrorDetail';

describe('passkey error detail', () => {
    it('carries a detail after the code and splits it back', () => {
        const error = withPasskeyErrorDetail('passkey_create_failed', 'create:NotReadableError');
        expect(error).toBe('passkey_create_failed#create:NotReadableError');
        expect(splitPasskeyErrorDetail(error)).toEqual({ code: 'passkey_create_failed', detail: 'create:NotReadableError' });
        expect(appendPasskeyErrorDetail('失敗しました', 'create:NotReadableError')).toBe('失敗しました（create:NotReadableError）');
    });

    it('leaves plain codes alone and drops a detail that is not a step and cause', () => {
        expect(withPasskeyErrorDetail('passkey_failed')).toBe('passkey_failed');
        expect(withPasskeyErrorDetail('passkey_failed', 'nsec1abc def')).toBe('passkey_failed');
        expect(splitPasskeyErrorDetail('wrong_password')).toEqual({ code: 'wrong_password', detail: null });
        expect(splitPasskeyErrorDetail('passkey_failed#<script>')).toEqual({ code: 'passkey_failed', detail: null });
        expect(appendPasskeyErrorDetail('失敗しました', null)).toBe('失敗しました');
    });
});
