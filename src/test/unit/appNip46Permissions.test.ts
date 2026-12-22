import { describe, expect, it } from 'vitest';
import { EHAGAKI_NIP46_PERMISSIONS } from '../../lib/appNip46Permissions';
import { nip46Service } from '../../lib/appNip46Service';

describe('EHAGAKI_NIP46_PERMISSIONS', () => {
    it('keeps the list and order eHagaki sent before the package took it as an option', () => {
        // The comma-joined list is what remote signers receive in `connect`; changing it can reset their approvals.
        expect(EHAGAKI_NIP46_PERMISSIONS.join(',')).toBe(
            'get_public_key,sign_event:1,sign_event:6,sign_event:7,sign_event:16,sign_event:36,sign_event:1111,'
            + 'sign_event:5,sign_event:42,sign_event:1068,sign_event:1018,sign_event:10063,sign_event:10096,'
            + 'sign_event:22242,sign_event:27235,sign_event:24242,sign_event:9734',
        );
    });

    it('requests both upload preference kinds without wildcard signing permission', () => {
        expect(EHAGAKI_NIP46_PERMISSIONS).toContain('sign_event:10063');
        expect(EHAGAKI_NIP46_PERMISSIONS).toContain('sign_event:10096');
        expect(EHAGAKI_NIP46_PERMISSIONS).not.toContain('sign_event');
    });

    it('接続確認用のping権限を要求しない', () => {
        expect(EHAGAKI_NIP46_PERMISSIONS).not.toContain('ping');
        expect(EHAGAKI_NIP46_PERMISSIONS).toContain('get_public_key');
    });

    it('NIP-57 Zap request の署名許可を要求し、Zap receipt は要求しない', () => {
        expect(EHAGAKI_NIP46_PERMISSIONS).toContain('sign_event:9734');
        expect(EHAGAKI_NIP46_PERMISSIONS).not.toContain('sign_event:9735');
    });

    it('Sensitive Content Payload と NIP-22 comment の署名許可を要求し、3636 は要求しない', () => {
        for (const kind of [36, 1111]) {
            expect(EHAGAKI_NIP46_PERMISSIONS).toContain(`sign_event:${kind}`);
        }
        expect(EHAGAKI_NIP46_PERMISSIONS).not.toContain('sign_event:3636');
    });

    it('is the list the app NIP-46 service asks for', () => {
        expect((nip46Service as unknown as { options: { permissions: readonly string[] } }).options.permissions)
            .toEqual(EHAGAKI_NIP46_PERMISSIONS);
    });
});
