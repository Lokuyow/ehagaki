import { describe, expect, it } from 'vitest';
import {
    buildPollEventTemplate,
    buildPollVoteEventTemplate,
    POLL_RESPONSE_KIND,
    type PollVoteDraft,
    buildPollTags,
    generatePollOptionId,
    normalizePollOptions,
    POLL_KIND,
    POLL_MAX_OPTIONS,
    POLL_MAX_RELAYS,
    POLL_OPTION_ID_LENGTH,
} from '../../lib/tags/pollTags';

describe('generatePollOptionId', () => {
    it('NIP-88 の英数字 OptionId を生成する', () => {
        const ids = new Set(Array.from({ length: 50 }, () => generatePollOptionId()));
        for (const id of ids) {
            expect(id).toMatch(new RegExp(`^[a-z0-9]{${POLL_OPTION_ID_LENGTH}}$`));
        }
        expect(ids.size).toBe(50);
    });
});

describe('normalizePollOptions', () => {
    it('空白をトリムし、空・不正 ID・重複 ID を除外して上限で切る', () => {
        const options = [
            { id: 'aaa', label: '  A ' },
            { id: 'bbb', label: '   ' },
            { id: 'aaa', label: 'dup' },
            { id: 'bad-id', label: 'X' },
            ...Array.from({ length: 12 }, (_, i) => ({ id: `id${i}`, label: `L${i}` })),
        ];
        const normalized = normalizePollOptions(options);
        expect(normalized[0]).toEqual({ id: 'aaa', label: 'A' });
        expect(normalized).toHaveLength(POLL_MAX_OPTIONS);
        expect(normalized.some((option) => option.id === 'bad-id' || option.id === 'bbb')).toBe(false);
    });
});

describe('buildPollTags', () => {
    const options = [
        { id: 'qj518h583', label: 'Yay' },
        { id: 'gga6cdnqj', label: 'Nay' },
    ];

    it('option → relay → polltype → endsAt の順でタグを作る', () => {
        expect(buildPollTags({
            options,
            pollType: 'singlechoice',
            relays: ['wss://a.example/', 'wss://b.example/', 'wss://a.example/'],
            endsAt: 1_700_000_000.9,
        })).toEqual([
            ['option', 'qj518h583', 'Yay'],
            ['option', 'gga6cdnqj', 'Nay'],
            ['relay', 'wss://a.example/'],
            ['relay', 'wss://b.example/'],
            ['polltype', 'singlechoice'],
            ['endsAt', '1700000000'],
        ]);
    });

    it('endsAt が無ければ付けない', () => {
        const tags = buildPollTags({ options, pollType: 'multiplechoice', relays: ['wss://a.example/'], endsAt: null });
        expect(tags?.some((tag) => tag[0] === 'endsAt')).toBe(false);
        expect(tags).toContainEqual(['polltype', 'multiplechoice']);
    });

    it('有効な選択肢が2つ未満、またはリレーが無ければ null', () => {
        expect(buildPollTags({ options: [options[0]], pollType: 'singlechoice', relays: ['wss://a.example/'] })).toBeNull();
        expect(buildPollTags({ options, pollType: 'singlechoice', relays: [] })).toBeNull();
    });
});

describe('buildPollEventTemplate', () => {
    const draft = {
        question: '  好きな色は？ ',
        options: [{ id: 'aaa', label: '赤' }, { id: 'bbb', label: '青' }],
        pollType: 'singlechoice' as const,
        durationSeconds: 3600,
    };

    it('質問を content に、期限を作成時刻からの絶対時刻にし、client タグを最後に付ける', () => {
        const relays = Array.from({ length: 12 }, (_, i) => `wss://r${i}.example/`);
        const template = buildPollEventTemplate({
            draft, pubkey: 'f'.repeat(64), relays, createdAt: 1_000, clientTag: ['client', 'eHagaki'],
        });
        expect(template).toMatchObject({ kind: POLL_KIND, pubkey: 'f'.repeat(64), content: '好きな色は？', created_at: 1_000 });
        expect(template!.tags.filter((tag) => tag[0] === 'relay')).toHaveLength(POLL_MAX_RELAYS);
        expect(template!.tags).toContainEqual(['endsAt', '4600']);
        expect(template!.tags.at(-1)).toEqual(['client', 'eHagaki']);
    });

    it('質問が空、または期限なしなら endsAt を付けない', () => {
        expect(buildPollEventTemplate({ draft: { ...draft, question: '  ' }, pubkey: 'f'.repeat(64), relays: ['wss://a.example/'], createdAt: 1 })).toBeNull();
        const template = buildPollEventTemplate({ draft: { ...draft, durationSeconds: null }, pubkey: 'f'.repeat(64), relays: ['wss://a.example/'], createdAt: 1 });
        expect(template!.tags.some((tag) => tag[0] === 'endsAt')).toBe(false);
    });
});

describe('buildPollVoteEventTemplate', () => {
    const pollId = 'a'.repeat(64);
    const base: PollVoteDraft = { pollId, pollType: 'multiplechoice', optionIds: ['x', 'y', 'z'], responses: ['z', 'x'], endsAt: 2_000 };

    it('builds a kind 1018 with the poll e tag and responses in option order', () => {
        expect(buildPollVoteEventTemplate({ vote: base, pubkey: 'b'.repeat(64), createdAt: 1_000, clientTag: ['client', 'eHagaki'] }))
            .toEqual({ kind: POLL_RESPONSE_KIND, pubkey: 'b'.repeat(64), content: '', created_at: 1_000,
                tags: [['e', pollId], ['response', 'x'], ['response', 'z'], ['client', 'eHagaki']] });
    });

    it('rejects unknown options, multiple answers to a single choice poll, empty votes, bad ids and late votes', () => {
        const build = (vote: Partial<PollVoteDraft>, createdAt = 1_000) =>
            buildPollVoteEventTemplate({ vote: { ...base, ...vote }, pubkey: 'b'.repeat(64), createdAt });
        expect(build({ responses: ['x', 'nope'] })).toBeNull();
        expect(build({ pollType: 'singlechoice', responses: ['x', 'y'] })).toBeNull();
        expect(build({ pollType: 'singlechoice', responses: ['y'] })?.tags).toEqual([['e', pollId], ['response', 'y']]);
        expect(build({ responses: [] })).toBeNull();
        expect(build({ pollId: 'zz' })).toBeNull();
        expect(build({}, 2_001)).toBeNull();
        expect(build({ endsAt: null }, 9_999)).not.toBeNull();
    });
});
