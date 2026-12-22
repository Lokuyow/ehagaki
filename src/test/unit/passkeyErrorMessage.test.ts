import { describe, expect, it } from 'vitest';
import { appendPasskeyErrorDetail } from '../../lib/passkeyErrorMessage';

describe('eHagaki passkey error message', () => {
    it('shows the failed step in full-width parentheses after the message', () => {
        expect(appendPasskeyErrorDetail('失敗しました', 'create:NotReadableError')).toBe('失敗しました（create:NotReadableError）');
        expect(appendPasskeyErrorDetail('失敗しました', null)).toBe('失敗しました');
    });
});
