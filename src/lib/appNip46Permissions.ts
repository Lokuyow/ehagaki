/**
 * The permissions eHagaki asks a NIP-46 remote signer for: the operations it
 * signs. Signers that honour requested permissions use them for their
 * approval settings; some ignore them.
 * - get_public_key: reading the user's public key at login
 * - sign_event:1: short text note (posts)
 * - sign_event:6: repost
 * - sign_event:7: reaction
 * - sign_event:16: generic repost
 * - sign_event:36: sensitive content payload
 * - sign_event:1111: NIP-22 comment
 * - sign_event:5: NIP-09 event deletion request
 * - sign_event:42: NIP-28 channel message
 * - sign_event:1068: NIP-88 poll
 * - sign_event:1018: NIP-88 poll response
 * - sign_event:10063: BUD-03 Blossom server list
 * - sign_event:10096: NIP-96 file server preference
 * - sign_event:22242: NIP-42 relay authentication
 * - sign_event:27235: NIP-98 HTTP auth (uploads)
 * - sign_event:24242: Blossom / BUD-11 HTTP auth (uploads)
 * - sign_event:9734: NIP-57 zap request (sent to the LNURL callback, not to relays)
 */
export const EHAGAKI_NIP46_PERMISSIONS = [
    'get_public_key',
    'sign_event:1',
    'sign_event:6',
    'sign_event:7',
    'sign_event:16',
    'sign_event:36',
    'sign_event:1111',
    'sign_event:5',
    'sign_event:42',
    'sign_event:1068',
    'sign_event:1018',
    'sign_event:10063',
    'sign_event:10096',
    'sign_event:22242',
    'sign_event:27235',
    'sign_event:24242',
    'sign_event:9734',
] as const;
