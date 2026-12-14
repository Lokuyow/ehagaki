import { describe, expect, it } from 'vitest';
import {
    buildPollTags,
    generatePollOptionId,
    normalizePollOptions,
    POLL_MAX_OPTIONS,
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
