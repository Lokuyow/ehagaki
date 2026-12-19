import { describe, expect, it, vi } from 'vitest';

// Fixtures here sign with placeholder keys that derive to no account.
vi.mock('@ehagaki/nostr-login-core/sessionSecretKey', () => import('../sessionSecretKeyPlaceholder'));
import { finalizeEvent, generateSecretKey, getPublicKey, type EventTemplate } from 'nostr-tools';
import { PollPublishService } from '../../lib/pollPublishService';
import { POLL_KIND, type PollDraft } from '../../lib/tags/pollTags';
import { createDeferred } from '../deferredTestUtils';
import { MockKeyManager } from '../helpers';
import type { AuthState } from '../../lib/types';

const key = generateSecretKey();
const owner = getPublicKey(key);
const relay = 'wss://author.example/';
const auth = (type: AuthState['type'] = 'nip07'): AuthState => ({ type, isAuthenticated: true, pubkey: owner,
    npub: '', nprofile: '', isValid: true, isInitialized: true });
const draft: PollDraft = {
    question: '好きな色は？',
    options: [{ id: 'aaa', label: '赤' }, { id: 'bbb', label: '青' }],
    pollType: 'multiplechoice',
    durationSeconds: 60,
};

function fixture(overrides: ConstructorParameters<typeof PollPublishService>[0] = {}) {
    const authStateStore = { value: auth() };
    const signEvent = vi.fn(async (template: EventTemplate) => finalizeEvent(template, key));
    const publisher = {
        captureAuthorWriteRelays: vi.fn((): readonly string[] => [relay]),
        publishSignedEvent: vi.fn(async () => ({ success: true, acceptedRelays: [relay] })),
    };
    const saveEvent = vi.fn(async () => {});
    const service = new PollPublishService({ authStateStore, getNip07Signer: () => ({ signEvent }),
        keyManager: new MockKeyManager('fixture', null, true), getClientTag: () => ['client', 'eHagaki'],
        now: () => 2_000_000, saveEvent, ...overrides });
    return { service, signEvent, publisher, authStateStore, saveEvent };
}

describe('PollPublishService', () => {
    it('kind 1068 を署名し、書き込みリレーへ発行する', async () => {
        const f = fixture();
        const result = await f.service.publish({ draft, publisher: f.publisher, isCurrent: () => true });
        expect(result).toMatchObject({ success: true, acceptedRelays: [relay], event: { kind: POLL_KIND, pubkey: owner, content: '好きな色は？' } });
        expect(result.event!.tags).toEqual([
            ['option', 'aaa', '赤'], ['option', 'bbb', '青'], ['relay', relay],
            ['polltype', 'multiplechoice'], ['endsAt', '2060'], ['client', 'eHagaki'],
        ]);
        expect(f.publisher.publishSignedEvent).toHaveBeenCalledWith(expect.objectContaining({
            event: result.event, sessionPubkey: owner, authorWriteRelaySnapshot: [relay] }));
    });

    it('書き込みリレーが無ければ署名しない', async () => {
        const f = fixture();
        f.publisher.captureAuthorWriteRelays.mockReturnValue([]);
        expect(await f.service.publish({ draft, publisher: f.publisher, isCurrent: () => true }))
            .toEqual({ success: false, error: 'no_write_relays' });
        expect(f.signEvent).not.toHaveBeenCalled();
    });

    it('不正な入力や公開鍵ログインでは署名しない', async () => {
        const f = fixture();
        expect((await f.service.publish({ draft: { ...draft, question: ' ' }, publisher: f.publisher, isCurrent: () => true })).error)
            .toBe('poll_invalid');
        f.authStateStore.value = auth('npub');
        expect((await f.service.publish({ draft, publisher: f.publisher, isCurrent: () => true })).error).toBe('nostr_not_ready');
        expect(f.signEvent).not.toHaveBeenCalled();
    });

    it('署名中にセッションが変わったら発行しない', async () => {
        const f = fixture();
        let current = true;
        f.signEvent.mockImplementationOnce(async (template) => { current = false; return finalizeEvent(template, key); });
        expect((await f.service.publish({ draft, publisher: f.publisher, isCurrent: () => current })).error).toBe('poll_stale');
        expect(f.publisher.publishSignedEvent).not.toHaveBeenCalled();
    });

    it('発行中の二重送信を拒否し、完了後は再び送れる', async () => {
        const f = fixture();
        const signing = createDeferred<void>();
        f.signEvent.mockImplementationOnce(async (template) => { await signing.promise; return finalizeEvent(template, key); });
        const first = f.service.publish({ draft, publisher: f.publisher, isCurrent: () => true });
        expect((await f.service.publish({ draft, publisher: f.publisher, isCurrent: () => true })).error).toBe('poll_busy');
        signing.resolve();
        expect((await first).success).toBe(true);
        expect((await f.service.publish({ draft, publisher: f.publisher, isCurrent: () => true })).success).toBe(true);
    });

    it('発行できたアンケートを、受理したリレーとともに端末 DB へ保存する', async () => {
        const f = fixture();
        const result = await f.service.publish({ draft, publisher: f.publisher, isCurrent: () => true });
        expect(f.saveEvent).toHaveBeenCalledTimes(1);
        expect(f.saveEvent).toHaveBeenCalledWith(result.event, [relay], expect.any(Function));
    });

    it('受理したリレーが分からなければ書き込みリレーで保存する', async () => {
        const f = fixture();
        f.publisher.publishSignedEvent.mockResolvedValueOnce({ success: true, acceptedRelays: [] });
        await f.service.publish({ draft, publisher: f.publisher, isCurrent: () => true });
        expect((f.saveEvent.mock.calls[0] as unknown[])[1]).toEqual([relay]);
    });

    it('発行に失敗したら保存しない', async () => {
        const f = fixture();
        f.publisher.publishSignedEvent.mockResolvedValueOnce({ success: false, acceptedRelays: [] });
        await f.service.publish({ draft, publisher: f.publisher, isCurrent: () => true });
        expect(f.saveEvent).not.toHaveBeenCalled();
    });

    it('発行後にセッションが変わっていたら保存しない', async () => {
        const f = fixture();
        let current = true;
        f.publisher.publishSignedEvent.mockImplementationOnce(async () => { current = false; return { success: true, acceptedRelays: [relay] }; });
        await f.service.publish({ draft, publisher: f.publisher, isCurrent: () => current });
        expect(f.saveEvent).not.toHaveBeenCalled();
    });

    it('保存に失敗しても発行結果は成功のまま', async () => {
        const f = fixture({ saveEvent: vi.fn(async () => { throw new Error('db'); }) });
        expect((await f.service.publish({ draft, publisher: f.publisher, isCurrent: () => true })).success).toBe(true);
        const sync = fixture({ saveEvent: vi.fn(() => { throw new Error('db'); }) });
        expect((await sync.service.publish({ draft, publisher: sync.publisher, isCurrent: () => true })).success).toBe(true);
    });

    describe('vote', () => {
        const pollId = 'c'.repeat(64);
        const vote = { pollId, pollType: 'singlechoice' as const, optionIds: ['aaa', 'bbb'], responses: ['bbb'], endsAt: null };

        it('signs a kind 1018 and also sends it to the poll relays', async () => {
            const f = fixture();
            const result = await f.service.vote({ vote, pollRelays: ['wss://poll.example', 'javascript:alert(1)'],
                publisher: f.publisher, isCurrent: () => true });
            expect(result).toMatchObject({ success: true, event: { kind: 1018, pubkey: owner, content: '' } });
            expect(result.event!.tags).toEqual([['e', pollId], ['response', 'bbb'], ['client', 'eHagaki']]);
            expect(f.publisher.publishSignedEvent).toHaveBeenCalledWith(expect.objectContaining({
                event: result.event, authorWriteRelaySnapshot: [relay], additionalWriteRelays: ['wss://poll.example/'] }));
            // 投票は端末 DB に保存しない
            expect(f.saveEvent).not.toHaveBeenCalled();
        });

        it('does not sign an invalid vote or for a public-key login', async () => {
            const f = fixture();
            expect((await f.service.vote({ vote: { ...vote, responses: ['zzz'] }, pollRelays: [],
                publisher: f.publisher, isCurrent: () => true })).error).toBe('poll_vote_invalid');
            f.authStateStore.value = auth('npub');
            expect((await f.service.vote({ vote, pollRelays: [], publisher: f.publisher, isCurrent: () => true })).error)
                .toBe('nostr_not_ready');
            expect(f.signEvent).not.toHaveBeenCalled();
        });

        it('rejects a second vote while one is being sent', async () => {
            const f = fixture();
            const signing = createDeferred<void>();
            f.signEvent.mockImplementationOnce(async (template) => { await signing.promise; return finalizeEvent(template, key); });
            const first = f.service.vote({ vote, pollRelays: [], publisher: f.publisher, isCurrent: () => true });
            expect((await f.service.vote({ vote, pollRelays: [], publisher: f.publisher, isCurrent: () => true })).error)
                .toBe('poll_vote_busy');
            signing.resolve();
            expect((await first).success).toBe(true);
        });
    });
});
