import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { nip19 } from 'nostr-tools';
import {
  getChannelFromEmbedPayload,
  getChannelFromUrlQuery,
  getContentFromUrlQuery,
  cleanupAllQueryParams,
  hasContentQueryParam,
  hasChannelQueryParam,
  getReplyQuoteFromEmbedPayload,
  getReplyQuoteFromUrlQuery,
  hasReplyQuoteQueryParam,
  buildComposerTargetUrl,
  getComposerTargetInputFromUrlQuery,
  hasComposerTargetQueryParam,
} from '../../lib/urlQueryHandler';
import { configureAppRuntimeEnvironment, getAppRuntimeEnvironment } from '../../lib/appRuntimeEnvironment';

describe('urlQueryHandler', () => {
  let originalLocation: Location;
  let originalHistory: History;

  beforeEach(() => {
    originalLocation = window.location;
    originalHistory = window.history;
    // @ts-ignore
    delete window.location;
    // @ts-ignore
    delete window.history;
  });

  afterEach(() => {
    // @ts-ignore
    window.location = originalLocation;
    // @ts-ignore
    window.history = originalHistory;
  });

  describe('getContentFromUrlQuery', () => {
    it('URLクエリパラメータからコンテンツを取得できる', () => {
      // @ts-ignore
      window.location = {
        search: '?content=Hello%20World',
      } as Location;

      const result = getContentFromUrlQuery();
      expect(result).toBe('Hello World');
    });

    it('日本語のコンテンツをデコードできる', () => {
      // @ts-ignore
      window.location = {
        search: '?content=%E3%81%93%E3%82%93%E3%81%AB%E3%81%A1%E3%81%AF',
      } as Location;

      const result = getContentFromUrlQuery();
      expect(result).toBe('こんにちは');
    });

    it('contentパラメータがない場合はnullを返す', () => {
      // @ts-ignore
      window.location = {
        search: '?other=value',
      } as Location;

      const result = getContentFromUrlQuery();
      expect(result).toBeNull();
    });

    it('空のクエリの場合はnullを返す', () => {
      // @ts-ignore
      window.location = {
        search: '',
      } as Location;

      const result = getContentFromUrlQuery();
      expect(result).toBeNull();
    });

    it('改行を含むコンテンツを正しくデコードできる', () => {
      // @ts-ignore
      window.location = {
        search: '?content=Line1%0ALine2',
      } as Location;

      const result = getContentFromUrlQuery();
      expect(result).toBe('Line1\nLine2');
    });

    it('CRLF改行を含むコンテンツを正しく正規化できる', () => {
      // @ts-ignore
      window.location = {
        search: '?content=Line1%0D%0ALine2',
      } as Location;

      const result = getContentFromUrlQuery();
      expect(result).toBe('Line1\nLine2');
    });

    it('CR改行を含むコンテンツを正しく正規化できる', () => {
      // @ts-ignore
      window.location = {
        search: '?content=Line1%0DLine2',
      } as Location;

      const result = getContentFromUrlQuery();
      expect(result).toBe('Line1\nLine2');
    });

    it('空行を含むコンテンツを正しく処理できる', () => {
      // @ts-ignore
      window.location = {
        search: '?content=Line1%0D%0A%0D%0ALine2',
      } as Location;

      const result = getContentFromUrlQuery();
      expect(result).toBe('Line1\n\nLine2');
    });

    it('特殊文字を含むコンテンツを正しくデコードできる', () => {
      // @ts-ignore
      window.location = {
        search: '?content=%23hashtag%20%40mention%20https%3A%2F%2Fexample.com',
      } as Location;

      const result = getContentFromUrlQuery();
      expect(result).toBe('#hashtag @mention https://example.com');
    });
  });

  describe('hasContentQueryParam', () => {
    it('contentパラメータがある場合trueを返す', () => {
      // @ts-ignore
      window.location = {
        search: '?content=test',
      } as Location;

      expect(hasContentQueryParam()).toBe(true);
    });

    it('contentパラメータがない場合falseを返す', () => {
      // @ts-ignore
      window.location = {
        search: '?other=value',
      } as Location;

      expect(hasContentQueryParam()).toBe(false);
    });

    it('空のクエリの場合falseを返す', () => {
      // @ts-ignore
      window.location = {
        search: '',
      } as Location;

      expect(hasContentQueryParam()).toBe(false);
    });
  });

  describe('cleanupAllQueryParams', () => {
    it('targetパラメータを削除し、他のパラメータは保持する', () => {
      const mockReplaceState = vi.fn();
      // @ts-ignore
      window.location = {
        search: '?target=note1xxx&other=value',
        pathname: '/test',
      } as Location;
      // @ts-ignore
      window.history = {
        replaceState: mockReplaceState,
      } as History;

      cleanupAllQueryParams();

      expect(mockReplaceState).toHaveBeenCalledWith({}, '', '/test?other=value');
    });

    it('contentパラメータを削除する', () => {
      const mockReplaceState = vi.fn();
      // @ts-ignore
      window.location = {
        search: '?content=test&other=value',
        pathname: '/test',
      } as Location;
      // @ts-ignore
      window.history = {
        replaceState: mockReplaceState,
      } as History;

      cleanupAllQueryParams();

      expect(mockReplaceState).toHaveBeenCalledWith({}, '', '/test?other=value');
    });

    it('空のcontentパラメータを削除する', () => {
      const mockReplaceState = vi.fn();
      // @ts-ignore
      window.location = {
        search: '?content=',
        pathname: '/test',
      } as Location;
      // @ts-ignore
      window.history = {
        replaceState: mockReplaceState,
      } as History;

      cleanupAllQueryParams();

      expect(mockReplaceState).toHaveBeenCalledWith({}, '', '/test');
    });

    it('contentパラメータのみの場合、クエリ文字列全体を削除する', () => {
      const mockReplaceState = vi.fn();
      // @ts-ignore
      window.location = {
        search: '?content=test',
        pathname: '/test',
      } as Location;
      // @ts-ignore
      window.history = {
        replaceState: mockReplaceState,
      } as History;

      cleanupAllQueryParams();

      expect(mockReplaceState).toHaveBeenCalledWith({}, '', '/test');
    });

    it('消費対象でないパラメータは保持する', () => {
      const mockReplaceState = vi.fn();
      // @ts-ignore
      window.location = {
        search: '?unknown=value&other=test',
        pathname: '/test',
      } as Location;
      // @ts-ignore
      window.history = {
        replaceState: mockReplaceState,
      } as History;

      cleanupAllQueryParams();

      expect(mockReplaceState).not.toHaveBeenCalled();
    });

    it('クエリパラメータがない場合は何もしない', () => {
      const mockReplaceState = vi.fn();
      // @ts-ignore
      window.location = {
        search: '',
        pathname: '/test',
      } as Location;
      // @ts-ignore
      window.history = {
        replaceState: mockReplaceState,
      } as History;

      cleanupAllQueryParams();

      expect(mockReplaceState).not.toHaveBeenCalled();
    });

    it('contentと他のパラメータが混在する場合、消費対象だけ削除する', () => {
      const mockReplaceState = vi.fn();
      // @ts-ignore
      window.location = {
        search: '?content=test&foo=bar&baz=qux',
        pathname: '/test',
      } as Location;
      // @ts-ignore
      window.history = {
        replaceState: mockReplaceState,
      } as History;

      cleanupAllQueryParams();

      expect(mockReplaceState).toHaveBeenCalledWith({}, '', '/test?foo=bar&baz=qux');
    });

    it('channel 関連パラメータも消費対象として削除する', () => {
      const mockReplaceState = vi.fn();
      // @ts-ignore
      window.location = {
        search: '?channel=note1424242424242424242424242424242424242424242424242424qv3q9y6&channelRelays=wss%3A%2F%2Frelay.example.com&channelName=General&channelAbout=Talk&channelPicture=https%3A%2F%2Fexample.com%2Fchannel.png&other=value',
        pathname: '/test',
      } as Location;
      // @ts-ignore
      window.history = {
        replaceState: mockReplaceState,
      } as History;

      cleanupAllQueryParams();

      expect(mockReplaceState).toHaveBeenCalledWith({}, '', '/test?other=value');
    });
  });

  describe('target query helpers', () => {
    const eventId = 'a'.repeat(64);
    const pubkey = 'b'.repeat(64);
    const note = nip19.noteEncode(eventId);
    const nevent = nip19.neventEncode({ id: eventId, relays: ['wss://relay.example.com'] });
    const npub = nip19.npubEncode(pubkey);
    const nprofile = nip19.nprofileEncode({ pubkey, relays: ['wss://relay.example.com'] });
    const nsec = nip19.nsecEncode(new Uint8Array(32).fill(1));

    function setSearch(search: string) {
      // @ts-ignore
      window.location = { search } as Location;
    }

    it('target パラメータの有無を判定できる', () => {
      setSearch(`?target=${note}`);
      expect(hasComposerTargetQueryParam()).toBe(true);
      setSearch('?reply=note1xxx');
      expect(hasComposerTargetQueryParam()).toBe(false);
    });

    it.each([
      ['note', note],
      ['nevent', nevent],
      ['nostr: 付き note', `nostr:${note}`],
      ['nostr: 付き nevent', `nostr:${nevent}`],
      ['npub', npub],
      ['nprofile', nprofile],
      ['nostr: 付き nprofile', `nostr:${nprofile}`],
    ])('%s をそのまま返す', (_label, value) => {
      setSearch(`?target=${encodeURIComponent(value)}`);
      expect(getComposerTargetInputFromUrlQuery()).toBe(value);
    });

    it('前後の空白を除く', () => {
      setSearch(`?target=%20${note}%20`);
      expect(getComposerTargetInputFromUrlQuery()).toBe(note);
    });

    it.each([
      ['未指定', ''],
      ['空', '?target='],
      ['不正な文字列', '?target=hello'],
      ['64桁hex', `?target=${eventId}`],
      ['秘密鍵', `?target=${nsec}`],
      ['nostr: 付き秘密鍵', `?target=nostr:${nsec}`],
    ])('%s は null を返す', (_label, search) => {
      setSearch(search);
      expect(getComposerTargetInputFromUrlQuery()).toBeNull();
    });
  });

  describe('buildComposerTargetUrl', () => {
    const eventId = 'a'.repeat(64);
    const pubkey = 'b'.repeat(64);
    const note = nip19.noteEncode(eventId);
    const nevent = nip19.neventEncode({ id: eventId, relays: ['wss://relay.example.com'], kind: 1068 });
    const previousEnvironment = getAppRuntimeEnvironment();

    beforeEach(() => {
      configureAppRuntimeEnvironment({
        runtimeKind: 'standalone',
        assetBase: new URL('https://app.example/ehagaki/'),
      });
    });

    afterEach(() => {
      configureAppRuntimeEnvironment(previousEnvironment);
    });

    it.each([
      ['note', note, note],
      ['nevent', nevent, nevent],
      ['前後の空白と nostr: 付き nevent', ` nostr:${nevent}\n`, nevent],
      ['npub', nip19.npubEncode(pubkey), nip19.npubEncode(pubkey)],
      ['nprofile', nip19.nprofileEncode({ pubkey }), nip19.nprofileEncode({ pubkey })],
      ['プロフィールの naddr', nip19.naddrEncode({ kind: 0, pubkey, identifier: '' }), nip19.naddrEncode({ kind: 0, pubkey, identifier: '' })],
    ])('%s のリンクを作り、開くと同じ ID を読み取れる', (_label, input, id) => {
      const url = buildComposerTargetUrl(input);
      expect(url).toBe(`https://app.example/ehagaki/?target=${id}`);

      // @ts-ignore
      window.location = { search: new URL(url!).search } as Location;
      expect(getComposerTargetInputFromUrlQuery()).toBe(id);
    });

    it.each([
      ['空', ''],
      ['不正な文字列', 'hello'],
      ['64桁hex', eventId],
      ['未対応の naddr', nip19.naddrEncode({ kind: 30023, pubkey, identifier: 'a' })],
      ['秘密鍵', nip19.nsecEncode(new Uint8Array(32).fill(1))],
      ['nostr: 付き秘密鍵', `nostr:${nip19.nsecEncode(new Uint8Array(32).fill(1))}`],
    ])('%s はリンクにしない', (_label, input) => {
      expect(buildComposerTargetUrl(input)).toBeNull();
    });
  });

  describe('channel query helpers', () => {
    const validChannelNevent = nip19.neventEncode({
      id: 'a'.repeat(64),
      relays: ['wss://relay.example.com'],
      author: 'b'.repeat(64),
    });
    const validChannelNote = nip19.noteEncode('a'.repeat(64));

    it('channel パラメータがある場合 true を返す', () => {
      // @ts-ignore
      window.location = {
        search: '?channel=note1424242424242424242424242424242424242424242424242424qv3q9y6',
      } as Location;

      expect(hasChannelQueryParam()).toBe(true);
    });

    it('channel metadata を含む URL クエリを取得できる', () => {
      // @ts-ignore
      window.location = {
        search: `?channel=${validChannelNevent}&channelRelays=wss%3A%2F%2Fchannel-write.example.com%2Chttps%3A%2F%2Finvalid.example.com&channelName=General&channelAbout=General%20discussion&channelPicture=https%3A%2F%2Fexample.com%2Fchannel.png`,
      } as Location;

      expect(getChannelFromUrlQuery()).toEqual({
        eventId: 'a'.repeat(64),
        relayHints: ['wss://relay.example.com/'],
        channelRelays: ['wss://channel-write.example.com/'],
        name: 'General',
        about: 'General discussion',
        picture: 'https://example.com/channel.png',
      });
    });

    it('channelRelays は空白を除去して複数 relay を取得できる', () => {
      // @ts-ignore
      window.location = {
        search: `?channel=${validChannelNevent}&channelRelays=wss%3A%2F%2Fchannel-write.example.com%2C%20wss%3A%2F%2Fchannel-backup.example.com`,
      } as Location;

      expect(getChannelFromUrlQuery()?.channelRelays).toEqual([
        'wss://channel-write.example.com/',
        'wss://channel-backup.example.com/',
      ]);
    });

    it('URLの欠落・空metadataは未指定として省略し、DB補完を妨げない', () => {
      // @ts-ignore
      window.location = {
        search: `?channel=${validChannelNote}&channelName=&channelAbout=%20%20`,
      } as Location;

      expect(getChannelFromUrlQuery()).toEqual({
        eventId: 'a'.repeat(64),
        relayHints: [],
      });
    });

    it('embed payload から channel metadata を取得できる', () => {
      expect(getChannelFromEmbedPayload({
        channel: {
          reference: validChannelNevent,
          relays: ['wss://channel-write.example.com'],
          name: 'General',
          about: 'General discussion',
          picture: 'https://example.com/channel.png',
        },
      } as any)).toEqual({
        eventId: 'a'.repeat(64),
        relayHints: ['wss://relay.example.com/'],
        channelRelays: ['wss://channel-write.example.com'],
        name: 'General',
        about: 'General discussion',
        picture: 'https://example.com/channel.png',
      });
    });

    it('embed metadataはundefinedと不正pictureを省略し、明示nullを保持する', () => {
      expect(getChannelFromEmbedPayload({
        channel: {
          reference: validChannelNote,
          name: null,
          picture: ' Picture ',
        },
      })).toEqual({
        eventId: 'a'.repeat(64),
        relayHints: [],
        name: null,
      });
    });

    it('embedの明示null pictureは保持する', () => {
      expect(getChannelFromEmbedPayload({
        channel: {
          reference: validChannelNote,
          picture: null,
        },
      })).toEqual({
        eventId: 'a'.repeat(64),
        relayHints: [],
        picture: null,
      });
    });

    it('embed metadataのown undefinedは未指定として扱う', () => {
      expect(getChannelFromEmbedPayload({
        channel: {
          reference: validChannelNote,
          name: undefined,
        },
      })).toEqual({
        eventId: 'a'.repeat(64),
        relayHints: [],
      });
    });

  });

  describe('getReplyQuoteFromUrlQuery', () => {
    const validNevent = 'nevent1qgsthwamhwamhwamhwamhwamhwamhwamhwamhwamhwamhwamhwamhwcpzamhxue69uhhyetvv9ujuetcv9khqmr99e3k7mgqyz424242424242424242424242424242424242424242424242425grql2v';
    const validNote = 'note1424242424242424242424242424242424242424242424242424qv3q9y6';
    const expectedEventId = 'a'.repeat(64);
    const secondEventId = 'b'.repeat(64);
    const secondQuoteNote = nip19.noteEncode(secondEventId);

    it('replyパラメータからneventをデコードできる', () => {
      // @ts-ignore
      window.location = {
        search: `?reply=${validNevent}`,
      } as Location;

      const result = getReplyQuoteFromUrlQuery();
      expect(result).not.toBeNull();
      expect(result!.reply).toEqual({
        eventId: expectedEventId,
        relayHints: ['wss://relay.example.com/'],
        authorPubkey: 'b'.repeat(64),
      });
      expect(result!.quotes).toEqual([]);
    });

    it('quoteパラメータからneventをデコードできる', () => {
      // @ts-ignore
      window.location = {
        search: `?quote=${validNevent}`,
      } as Location;

      const result = getReplyQuoteFromUrlQuery();
      expect(result).not.toBeNull();
      expect(result!.reply).toBeNull();
      expect(result!.quotes).toEqual([
        {
          eventId: expectedEventId,
          relayHints: ['wss://relay.example.com/'],
          authorPubkey: 'b'.repeat(64),
        },
      ]);
    });

    it('noteフォーマットをデコードできる', () => {
      // @ts-ignore
      window.location = {
        search: `?reply=${validNote}`,
      } as Location;

      const result = getReplyQuoteFromUrlQuery();
      expect(result).not.toBeNull();
      expect(result!.reply).toEqual({
        eventId: expectedEventId,
        relayHints: [],
        authorPubkey: null,
      });
      expect(result!.quotes).toEqual([]);
    });

    it('reply と複数 quote を同時にデコードできる', () => {
      // @ts-ignore
      window.location = {
        search: `?reply=${validNote}&quote=${validNevent}&quote=${secondQuoteNote}`,
      } as Location;

      const result = getReplyQuoteFromUrlQuery();
      expect(result).not.toBeNull();
      expect(result!.reply).toEqual({
        eventId: expectedEventId,
        relayHints: [],
        authorPubkey: null,
      });
      expect(result!.quotes).toHaveLength(2);
      expect(result!.quotes[0].eventId).toBe(expectedEventId);
      expect(result!.quotes[1].eventId).toBe(secondEventId);
    });

    it('relay hints を ws/wss のみへ正規化し件数上限と重複排除を行う', () => {
      const eventId = 'c'.repeat(64);
      const encoded = nip19.neventEncode({
        id: eventId,
        relays: [
          'wss://relay.example.com',
          'wss://relay.example.com/',
          'https://invalid.example.com',
          'wss://relay-2.example.com',
          'wss://relay-3.example.com',
          'wss://relay-4.example.com',
          'wss://user:pass@secret.example.com',
        ],
      });

      // @ts-ignore
      window.location = {
        search: `?reply=${encoded}`,
      } as Location;

      const result = getReplyQuoteFromUrlQuery();
      expect(result?.reply?.relayHints).toEqual([
        'wss://relay.example.com/',
        'wss://relay-2.example.com/',
        'wss://relay-3.example.com/',
      ]);
    });

    it('パラメータがない場合はnullを返す', () => {
      // @ts-ignore
      window.location = {
        search: '',
      } as Location;

      const result = getReplyQuoteFromUrlQuery();
      expect(result).toBeNull();
    });

    it('無効なbech32の場合はnullを返す', () => {
      // @ts-ignore
      window.location = {
        search: '?reply=invalid_value',
      } as Location;

      const result = getReplyQuoteFromUrlQuery();
      expect(result).toBeNull();
    });
  });

  describe('getReplyQuoteFromEmbedPayload', () => {
    const validNevent = 'nevent1qgsthwamhwamhwamhwamhwamhwamhwamhwamhwamhwamhwamhwamhwcpzamhxue69uhhyetvv9ujuetcv9khqmr99e3k7mgqyz424242424242424242424242424242424242424242424242425grql2v';
    const validNote = 'note1424242424242424242424242424242424242424242424242424qv3q9y6';

    it('reply と quotes を runtime payload からデコードできる', () => {
      const result = getReplyQuoteFromEmbedPayload({
        reply: validNevent,
        quotes: [validNote],
      });

      expect(result).not.toBeNull();
      expect(result?.reply?.eventId).toBe('a'.repeat(64));
      expect(result?.quotes).toEqual([
        {
          eventId: 'a'.repeat(64),
          relayHints: [],
          authorPubkey: null,
        },
      ]);
    });

    it('無効な runtime payload の値だけしかない場合は null を返す', () => {
      const result = getReplyQuoteFromEmbedPayload({
        reply: 'invalid-value',
        quotes: ['also-invalid'],
      });

      expect(result).toBeNull();
    });
  });

  describe('hasReplyQuoteQueryParam', () => {
    it('replyパラメータがある場合はtrueを返す', () => {
      // @ts-ignore
      window.location = {
        search: '?reply=nevent1xxx',
      } as Location;

      expect(hasReplyQuoteQueryParam()).toBe(true);
    });

    it('quoteパラメータがある場合はtrueを返す', () => {
      // @ts-ignore
      window.location = {
        search: '?quote=note1xxx',
      } as Location;

      expect(hasReplyQuoteQueryParam()).toBe(true);
    });

    it('どちらもない場合はfalseを返す', () => {
      // @ts-ignore
      window.location = {
        search: '?content=hello',
      } as Location;

      expect(hasReplyQuoteQueryParam()).toBe(false);
    });
  });
});
