/**
 * nostrUtils.test.ts
 *
 * nostr-tools のアップデート時の破壊的変更を検出するためのテスト。
 * このファイルの関数は nostr-tools の API を直接ラップしているため、
 * nostr-tools の任意のバージョン変更がここで検出される。
 *
 * 主な検証対象:
 *  - nip19.decode / nip19.npubEncode / nip19.nprofileEncode
 *
 * 鍵の導出（isValidNsec、derivePublicKeyFromNsec など）は
 * packages/keytten-core/test/keys.test.ts にある。
 */

import { describe, it, expect } from 'vitest';
import { nip19 } from 'nostr-tools';
import { containsSecretKey, toNpub, toNprofile, toNevent } from '../../lib/utils/nostrUtils';

// =============================================================================
// テスト用既知値
// - 秘密鍵：secp256k1 の最小有効値 (0x01)
// - 公開鍵：G (生成元) の x 座標 (well-known secp256k1 定数)
// =============================================================================
const KNOWN_PUBKEY_HEX = '79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798';

// 既存テストで使用されている有効な npub（nip19.decode 実動作確認済み）
const KNOWN_VALID_NPUB = 'npub1w0rthyjyp2f5gful0gm2500pwyxfrx93a85289xdz0sd6hyef33sh2cu4x';

// =============================================================================
// containsSecretKey
// =============================================================================
describe('containsSecretKey', () => {
    describe('正常系', () => {
        it('nsec を含むテキストを検出する', () => {
            expect(containsSecretKey('ここに nsec1qpzry9x8gf2tvdw0s3jn54khce6mua7l が含まれる')).toBe(true);
        });

        it('nsec のみのテキストを検出する', () => {
            expect(containsSecretKey('nsec1qpzry9x8gf2tvdw0s3jn54khce6mua7l')).toBe(true);
        });
    });

    describe('異常系', () => {
        it('nsec を含まないテキストを無視する', () => {
            expect(containsSecretKey('これはただのテキストです')).toBe(false);
        });

        it('npub は nsec として検出しない', () => {
            expect(containsSecretKey(KNOWN_VALID_NPUB)).toBe(false);
        });

        it('空文字は検出しない', () => {
            expect(containsSecretKey('')).toBe(false);
        });
    });
});

// =============================================================================
// toNpub
// =============================================================================
describe('toNpub', () => {
    describe('正常系', () => {
        it('有効な pubkey hex から npub1 で始まる文字列を返す', () => {
            const npub = toNpub(KNOWN_PUBKEY_HEX);
            expect(npub.startsWith('npub1')).toBe(true);
        });

        it('ラウンドトリップ: npubEncode → decode → hex', () => {
            const npub = toNpub(KNOWN_PUBKEY_HEX);
            const decoded = nip19.decode(npub);
            expect(decoded.data).toBe(KNOWN_PUBKEY_HEX);
        });
    });

    describe('異常系', () => {
        it('無効な pubkey でフォールバック文字列を返す（例外を投げない）', () => {
            expect(() => toNpub('invalid')).not.toThrow();
        });

        it('空文字でフォールバック文字列を返す', () => {
            const result = toNpub('');
            expect(typeof result).toBe('string');
        });
    });
});

// =============================================================================
// toNprofile
// =============================================================================
describe('toNprofile', () => {
    describe('正常系', () => {
        it('有効な pubkey hex から nprofile1 で始まる文字列を返す', () => {
            const nprofile = toNprofile(KNOWN_PUBKEY_HEX);
            expect(nprofile.startsWith('nprofile1')).toBe(true);
        });

        it('リレーなしで nprofile1 で始まる文字列を返す', () => {
            const nprofile = toNprofile(KNOWN_PUBKEY_HEX, [], []);
            expect(nprofile.startsWith('nprofile1')).toBe(true);
        });

        it('profileRelays を含む nprofile はラウンドトリップする', () => {
            const profileRelays = ['wss://profile.relay.example/'];
            const nprofile = toNprofile(KNOWN_PUBKEY_HEX, profileRelays, []);
            const decoded = nip19.decode(nprofile);
            expect(decoded.type).toBe('nprofile');
            expect((decoded.data as any).pubkey).toBe(KNOWN_PUBKEY_HEX);
        });

        it('writeRelays を含む nprofile はラウンドトリップする', () => {
            const writeRelays = ['wss://write.relay.example/', 'wss://write2.relay.example/'];
            const nprofile = toNprofile(KNOWN_PUBKEY_HEX, [], writeRelays);
            const decoded = nip19.decode(nprofile);
            expect(decoded.type).toBe('nprofile');
        });

        it('リレー合計は最大 3 つに制限される', () => {
            const profileRelays = ['wss://r1.example/'];
            const writeRelays = ['wss://r2.example/', 'wss://r3.example/', 'wss://r4.example/'];
            const nprofile = toNprofile(KNOWN_PUBKEY_HEX, profileRelays, writeRelays);
            const decoded = nip19.decode(nprofile);
            const relays: string[] = (decoded.data as any).relays ?? [];
            expect(relays.length).toBeLessThanOrEqual(3);
        });
    });

    describe('異常系', () => {
        it('無効な pubkey で空文字を返す（例外を投げない）', () => {
            expect(() => toNprofile('invalid')).not.toThrow();
        });

        it('空 pubkey で空文字を返す', () => {
            const result = toNprofile('');
            expect(typeof result).toBe('string');
        });
    });
});

describe('toNevent', () => {
    it('event id / author / kind / relay hints を含む nevent1 を生成する', () => {
        const eventId = 'a'.repeat(64);
        const authorPubkey = KNOWN_PUBKEY_HEX;

        const nevent = toNevent({
            eventId,
            authorPubkey,
            kind: 1,
            acceptedRelays: ['wss://accepted.example.com/'],
            writeRelays: ['wss://write.example.com/'],
        });

        expect(nevent.startsWith('nevent1')).toBe(true);
        const decoded = nip19.decode(nevent);
        expect(decoded.type).toBe('nevent');
        expect((decoded.data as any).id).toBe(eventId);
        expect((decoded.data as any).author).toBe(authorPubkey);
        expect((decoded.data as any).kind).toBe(1);
        expect((decoded.data as any).relays).toContain('wss://accepted.example.com/');
    });

    it('relay hints は最大3件に制限される', () => {
        const nevent = toNevent({
            eventId: 'a'.repeat(64),
            authorPubkey: KNOWN_PUBKEY_HEX,
            kind: 42,
            acceptedRelays: ['wss://r1.example.com/', 'wss://r2.example.com/'],
            relayHints: ['wss://r3.example.com/', 'wss://r4.example.com/'],
        });

        const decoded = nip19.decode(nevent);
        expect((decoded.data as any).relays).toHaveLength(3);
    });
});

describe('toNevent の長すぎるリレーヒント', () => {
    it('255バイトを超えるURLだけを除いて生成する', () => {
        const nevent = toNevent({
            eventId: 'a'.repeat(64),
            authorPubkey: 'b'.repeat(64),
            kind: 1,
            acceptedRelays: [`wss://relay.example.com/${'x'.repeat(256)}`, 'wss://relay.example.com/'],
        });

        const decoded = nip19.decode(nevent);
        expect(decoded.type).toBe('nevent');
        expect((decoded.data as { relays?: string[] }).relays).toEqual(['wss://relay.example.com/']);
    });
});

describe('formatShortNpub', () => {
    it('shortens a valid pubkey to its npub head and tail', async () => {
        const { formatShortNpub } = await import('../../lib/utils/nostrUtils');
        const pubkey = '79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798';
        const npub = nip19.npubEncode(pubkey);

        expect(formatShortNpub(pubkey)).toBe(`${npub.slice(0, 12)}...${npub.slice(-4)}`);
    });

    it('falls back to the shortened input instead of throwing', async () => {
        const { formatShortNpub } = await import('../../lib/utils/nostrUtils');

        expect(formatShortNpub('not-a-pubkey-but-long-enough')).toBe('not-a-pubk...ough');
        expect(formatShortNpub('short')).toBe('short');
    });
});
