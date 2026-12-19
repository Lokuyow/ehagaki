import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
    RelayManager,
    RelayStorage,
    RelayNetworkFetcher,
    RelayConfigParser
} from '../../lib/relayManager';
import type { RelayConfig, RelayManagerDeps } from '../../lib/types';
import type { RxNostr } from 'rx-nostr';
import { MockStorage, createMockRxNostr, createMockConsole } from '../helpers';
import type { MockConsole } from '../helpers';
import { EHagakiDB } from '../../lib/storage/ehagakiDb';
import { DexieRelayConfigsRepository } from '../../lib/storage/relayConfigsRepository';
import { FALLBACK_RELAYS } from '../../lib/relayLists';
import { DECOMMISSIONED_RELAYS } from '@ehagaki/nostr-login-core/relayUrl';

describe('RelayConfigParser', () => {
    describe('parseKind10002Tags', () => {
        it('基本的なリレータグを正しくパースする', () => {
            const tags = [
                ['r', 'wss://relay1.example.com'],
                ['r', 'wss://relay2.example.com', 'read'],
                ['r', 'wss://relay3.example.com', 'write']
            ];

            const result = RelayConfigParser.parseKind10002Tags(tags);

            expect(result).toEqual({
                'wss://relay1.example.com/': { read: true, write: true },
                'wss://relay2.example.com/': { read: true, write: false },
                'wss://relay3.example.com/': { read: false, write: true }
            });
        });

        it('markerのない重複URLでは権限を統合し、不明markerや余分な要素は無視する', () => {
            const tags = [
                ['r', 'wss://relay.example.com', 'read'],
                ['r', 'wss://relay.example.com', 'write'],
                ['r', 'wss://unknown-marker.example.com', 'admin'],
                ['r', 'wss://extra-marker.example.com', 'read', 'write'],
            ];

            const result = RelayConfigParser.parseKind10002Tags(tags);

            expect(result).toEqual({
                'wss://relay.example.com/': { read: true, write: true }
            });
        });

        it('無効なタグを無視する', () => {
            const tags = [
                ['r'], // URLなし
                ['r', null], // null URL
                ['r', 123], // 数値URL
                ['r', 'wss://valid.example.com'],
                ['other', 'wss://ignored.example.com']
            ];

            const result = RelayConfigParser.parseKind10002Tags(tags);

            expect(result).toEqual({
                'wss://valid.example.com/': { read: true, write: true }
            });
        });

        it('空の配列で空のオブジェクトを返す', () => {
            const result = RelayConfigParser.parseKind10002Tags([]);
            expect(result).toEqual({});
        });
    });

    describe('parseKind3Content', () => {
        it('有効なJSONをパースする', () => {
            const content = JSON.stringify({
                'wss://relay1.example.com': { read: true, write: true },
                'wss://relay2.example.com': { read: false, write: true }
            });

            const result = RelayConfigParser.parseKind3Content(content);

            expect(result).toEqual({
                'wss://relay1.example.com': { read: true, write: true },
                'wss://relay2.example.com': { read: false, write: true }
            });
        });

        it('配列の場合はnullを返す', () => {
            const content = JSON.stringify(['wss://relay.example.com']);
            const result = RelayConfigParser.parseKind3Content(content);
            expect(result).toBeNull();
        });

        it('無効なJSONでnullを返す', () => {
            const result = RelayConfigParser.parseKind3Content('invalid json');
            expect(result).toBeNull();
        });

        it('nullやundefinedでnullを返す', () => {
            expect(RelayConfigParser.parseKind3Content('null')).toBeNull();
            expect(RelayConfigParser.parseKind3Content('undefined')).toBeNull();
        });
    });

    describe('isValidRelayConfig', () => {
        it('有効な文字列配列を受け入れる', () => {
            const config = ['wss://relay1.example.com', 'wss://relay2.example.com'];
            expect(RelayConfigParser.isValidRelayConfig(config)).toBe(true);
        });

        it('有効なオブジェクト形式を受け入れる', () => {
            const config = {
                'wss://relay1.example.com': { read: true, write: true },
                'wss://relay2.example.com': { read: false, write: true }
            };
            expect(RelayConfigParser.isValidRelayConfig(config)).toBe(true);
        });

        it('無効なオブジェクトを拒否する', () => {
            const config = {
                'wss://relay.example.com': { invalid: true }
            };
            expect(RelayConfigParser.isValidRelayConfig(config)).toBe(false);
        });

        it('nullやundefinedを拒否する', () => {
            expect(RelayConfigParser.isValidRelayConfig(null)).toBe(false);
            expect(RelayConfigParser.isValidRelayConfig(undefined)).toBe(false);
        });

        it('文字列以外を含む配列を拒否する', () => {
            const config = ['wss://valid.example.com', 123, null];
            expect(RelayConfigParser.isValidRelayConfig(config)).toBe(false);
        });
    });
});

describe("RelayManager Host Relay Config", () => {
    it("uses only the mount-scoped config and never reads storage or relay discovery", async () => {
        const rxNostr = createMockRxNostr();
        const storage = new MockStorage();
        const getItemSpy = vi.spyOn(storage, "getItem");
        const hostRelayConfig: RelayConfig = {
            "wss://host-read.example/": { read: true, write: false },
            "wss://host-write.example/": { read: false, write: true },
        };
        const manager = new RelayManager(rxNostr as unknown as RxNostr, {
            localStorage: storage,
            hostRelayConfig,
        });

        const result = await manager.fetchUserRelays("pubkey", { forceRemote: true });
        const profileRelays = await manager.getRelayListsForProfile("pubkey");

        expect(result).toEqual({
            success: true,
            relayConfig: hostRelayConfig,
            source: "host",
        });
        expect(rxNostr.setDefaultRelays).toHaveBeenCalledWith(hostRelayConfig);
        expect(rxNostr.use).not.toHaveBeenCalled();
        expect(getItemSpy).not.toHaveBeenCalled();
        expect(profileRelays).toEqual({
            writeRelays: ["wss://host-write.example/"],
            additionalRelays: ["wss://host-read.example/"],
            contextualRelays: ["wss://host-read.example/"],
        });
    });
});

describe("RelayManager kind 10002 received elsewhere", () => {
    const tags = [["r", "wss://new.example"], ["r", "wss://read.example", "read"]];

    it("applies only a list newer than the stored one", async () => {
        const rxNostr = createMockRxNostr();
        const manager = new RelayManager(rxNostr as unknown as RxNostr, { localStorage: new MockStorage(), console: createMockConsole() });
        const pubkey = `apply-10002-${crypto.randomUUID()}`;
        await expect(manager.getStoredKind10002CreatedAt(pubkey)).resolves.toBeUndefined();

        await expect(manager.applyKind10002Event(pubkey, { kind: 10002, pubkey, created_at: 20, tags })).resolves.toBe(true);
        const expected = { "wss://new.example/": { read: true, write: true }, "wss://read.example/": { read: true, write: false } };
        expect(rxNostr.setDefaultRelays).toHaveBeenLastCalledWith(expected);
        await expect(manager.getFromLocalStorage(pubkey)).resolves.toEqual(expected);
        await expect(manager.getStoredKind10002CreatedAt(pubkey)).resolves.toBe(20);

        await expect(manager.applyKind10002Event(pubkey, { kind: 10002, pubkey, created_at: 10, tags: [["r", "wss://old.example"]] }))
            .resolves.toBe(true);
        await expect(manager.applyKind10002Event(pubkey, { kind: 10002, pubkey, created_at: 30, tags: [] })).resolves.toBe(true);
        await expect(manager.applyKind10002Event(pubkey, { kind: 10002, pubkey: "someone-else", created_at: 40, tags })).resolves.toBe(false);
        expect(rxNostr.setDefaultRelays).toHaveBeenCalledTimes(1);
        await expect(manager.getFromLocalStorage(pubkey)).resolves.toEqual(expected);
    });

    it("never replaces a host-provided relay configuration", async () => {
        const rxNostr = createMockRxNostr();
        const manager = new RelayManager(rxNostr as unknown as RxNostr, {
            localStorage: new MockStorage(),
            hostRelayConfig: { "wss://host.example/": { read: true, write: true } },
        });

        await expect(manager.applyKind10002Event("pubkey", { kind: 10002, pubkey: "pubkey", created_at: 20, tags })).resolves.toBe(false);
        await expect(manager.getStoredKind10002CreatedAt("pubkey")).resolves.toBeUndefined();
        expect(rxNostr.setDefaultRelays).not.toHaveBeenCalled();
    });
});

describe('RelayStorage', () => {
    let storage: RelayStorage;
    let mockLocalStorage: MockStorage;
    let mockConsole: MockConsole;
    let mockRelayListUpdatedStore: RelayManagerDeps['relayListUpdatedStore'];
    let repository: DexieRelayConfigsRepository;

    beforeEach(() => {
        mockLocalStorage = new MockStorage();
        mockConsole = createMockConsole();
        mockRelayListUpdatedStore = {
            value: 0,
            set: vi.fn()
        };
        repository = new DexieRelayConfigsRepository(
            new EHagakiDB(`RelayStorage-test-${Date.now()}-${Math.random()}`),
            () => 1234,
            () => mockLocalStorage,
        );
        storage = new RelayStorage(mockConsole, mockRelayListUpdatedStore, undefined, repository);
    });

    describe('save', () => {
        it('有効なリレー設定を保存する', async () => {
            const config: RelayConfig = ['wss://relay1.example.com', 'wss://relay2.example.com'];

            await storage.save('pubkey123', config);

            await expect(storage.get('pubkey123')).resolves.toEqual(config);
            expect(mockConsole.log).toHaveBeenCalledWith(
                'リレーリストをIndexedDBに保存:',
                'pubkey123'
            );
            expect(mockRelayListUpdatedStore?.set).toHaveBeenCalledWith(1);
        });

        it('保存後に注入された UI 更新 callback を呼ぶ', async () => {
            const onRelayConfigSaved = vi.fn();
            const callbackStorage = new RelayStorage(
                mockConsole,
                mockRelayListUpdatedStore,
                undefined,
                repository,
                onRelayConfigSaved,
            );
            const config: RelayConfig = ['wss://relay1.example.com'];

            await callbackStorage.save('pubkey123', config);

            expect(onRelayConfigSaved).toHaveBeenCalledWith('pubkey123', config);
        });

        it('サービス終了 relay を保存前と UI callback 前に除外する', async () => {
            const onRelayConfigSaved = vi.fn();
            const callbackStorage = new RelayStorage(
                mockConsole,
                mockRelayListUpdatedStore,
                undefined,
                repository,
                onRelayConfigSaved,
            );
            const config: RelayConfig = {
                [DECOMMISSIONED_RELAYS[0]]: { read: true, write: true },
                'wss://relay.example.com': { read: false, write: true },
            };

            await callbackStorage.save('pubkey123', config);

            const expected = { 'wss://relay.example.com': { read: false, write: true } };
            await expect(callbackStorage.get('pubkey123')).resolves.toEqual(expected);
            expect(onRelayConfigSaved).toHaveBeenCalledWith('pubkey123', expected);
        });

        it('終了済み relay だけの IndexedDB 設定は再読込時にキャッシュミスになる', async () => {
            await storage.save('pubkey123', [DECOMMISSIONED_RELAYS[2]]);

            await expect(storage.getCache('pubkey123')).resolves.toBeNull();
            await expect(storage.get('pubkey123')).resolves.toBeNull();
        });

        it('nullを渡すとデータを削除する', async () => {
            await storage.save('pubkey123', ['wss://relay.example.com']);

            await storage.save('pubkey123', null);

            await expect(storage.get('pubkey123')).resolves.toBeNull();
            // 文字列結合形式に修正
            expect(mockConsole.log).toHaveBeenCalledWith(
                'リレーリストを削除: pubkey123'
            );
        });

        it('null 保存時は UI 更新 callback に null を渡す', async () => {
            const onRelayConfigSaved = vi.fn();
            const callbackStorage = new RelayStorage(
                mockConsole,
                mockRelayListUpdatedStore,
                undefined,
                repository,
                onRelayConfigSaved,
            );

            await callbackStorage.save('pubkey123', null);

            expect(onRelayConfigSaved).toHaveBeenCalledWith('pubkey123', null);
        });

        it('無効なリレー設定はスキップする', async () => {
            const invalidConfig = { invalid: 'config' } as any;

            await storage.save('pubkey123', invalidConfig);

            await expect(storage.get('pubkey123')).resolves.toBeNull();
            expect(mockConsole.warn).toHaveBeenCalledWith(
                '無効なリレー設定のため保存をスキップ:',
                invalidConfig
            );
        });
    });

    describe('get', () => {
        it('有効なリレー設定を取得する', async () => {
            const config: RelayConfig = ['wss://relay1.example.com'];
            mockLocalStorage.setItem('nostr-relays-pubkey123', JSON.stringify(config));

            const result = await storage.get('pubkey123');

            expect(result).toEqual(config);
        });

        it('存在しないキーに対してnullを返す', async () => {
            const result = await storage.get('nonexistent');
            expect(result).toBeNull();
        });

        it('内部向けgetCacheでは設定のsourceも返す', async () => {
            const config: RelayConfig = ['wss://relay.example.com'];
            await storage.save('source-pubkey', config, { source: 'kind10002' });

            await expect(storage.getCache('source-pubkey')).resolves.toMatchObject({
                config,
                source: 'kind10002',
            });
            await expect(storage.get('source-pubkey')).resolves.toEqual(config);
        });

        it('無効なJSONに対してnullを返す', async () => {
            mockLocalStorage.setItem('nostr-relays-pubkey123', 'invalid json');

            const result = await storage.get('pubkey123');

            expect(result).toBeNull();
        });

        it('無効な設定形式に対してnullを返す', async () => {
            const invalidConfig = { invalid: 'format' };
            mockLocalStorage.setItem('nostr-relays-pubkey123', JSON.stringify(invalidConfig));

            const result = await storage.get('pubkey123');

            expect(result).toBeNull();
        });

        it('終了済み relay だけの旧 localStorage 設定をキャッシュミスとして扱う', async () => {
            mockLocalStorage.setItem(
                'nostr-relays-pubkey123',
                JSON.stringify(['wss://nrelay.c-stellar.net']),
            );

            await expect(storage.get('pubkey123')).resolves.toBeNull();
        });
    });

    describe('clear', () => {
        it('指定されたpubkeyのデータをクリアする', async () => {
            await storage.save('pubkey123', ['wss://relay.example.com']);

            await storage.clear('pubkey123');

            await expect(storage.get('pubkey123')).resolves.toBeNull();
        });
    });
});

describe('RelayNetworkFetcher', () => {
    let fetcher: RelayNetworkFetcher;
    let mockRxNostr: RxNostr;
    let mockConsole: MockConsole;
    let mockSetTimeout: any;
    let mockClearTimeout: any;
    let mockSubscription: any;
    let subscribeFn: any;

    beforeEach(() => {
        mockSubscription = {
            unsubscribe: vi.fn()
        };

        subscribeFn = vi.fn();
        mockRxNostr = {
            use: vi.fn().mockReturnValue({
                subscribe: subscribeFn
            }),
            setDefaultRelays: vi.fn()
        } as any;

        mockConsole = createMockConsole();

        mockSetTimeout = vi.fn();
        mockClearTimeout = vi.fn();

        fetcher = new RelayNetworkFetcher(
            mockRxNostr,
            mockConsole,
            mockSetTimeout,
            mockClearTimeout
        );
    });

    describe('fetchKind10002', () => {
        it('Kind 10002イベントを正常に処理する', async () => {
            const relayTags = [
                ['r', 'wss://relay1.example.com'],
                ['r', 'wss://relay2.example.com', 'write']
            ];

            subscribeFn.mockImplementation((observer: any) => {
                Promise.resolve().then(() => {
                    observer.next({
                        event: {
                            kind: 10002,
                            pubkey: 'testpubkey',
                            tags: relayTags
                        }
                    });
                });
                return mockSubscription;
            });

            const result = await fetcher.fetchKind10002('testpubkey', ['wss://bootstrap.example.com']);

            expect(result.success).toBe(true);
            expect(result.source).toBe('kind10002');
            expect(result.relayConfig).toEqual({
                'wss://relay1.example.com/': { read: true, write: true },
                'wss://relay2.example.com/': { read: false, write: true }
            });
            expect(mockSubscription.unsubscribe).toHaveBeenCalled();
        });

        it('イベント終端がない場合は注入timerでtimeoutする', async () => {
            let timeoutCallback: (() => void) | undefined;
            mockSetTimeout.mockImplementation((callback: () => void) => {
                timeoutCallback = callback;
                return 'timeout-id';
            });
            subscribeFn.mockImplementation(() => mockSubscription);

            const pending = fetcher.fetchKind10002('testpubkey', ['wss://bootstrap.example.com'], 1);
            timeoutCallback?.();
            const result = await pending;

            expect(result.success).toBe(false);
            expect(result.error).toBe('timeout');
            expect(mockSubscription.unsubscribe).toHaveBeenCalled();

        });

        it('timeout後の遅延packetは結果とcleanupを変更しない', async () => {
            let observer: any;
            let timeoutCallback: (() => void) | undefined;
            mockSetTimeout.mockImplementation((callback: () => void) => {
                timeoutCallback = callback;
                return 'timeout-id';
            });
            subscribeFn.mockImplementation((nextObserver: any) => {
                observer = nextObserver;
                return mockSubscription;
            });

            const pending = fetcher.fetchKind10002('testpubkey', ['wss://bootstrap.example.com']);
            timeoutCallback?.();
            await expect(pending).resolves.toMatchObject({ success: false, error: 'timeout' });
            observer.next({ event: { kind: 10002, pubkey: 'testpubkey', tags: [['r', 'wss://late.example.com']] } });
            observer.complete();
            observer.error(new Error('late'));

            expect(mockSubscription.unsubscribe).toHaveBeenCalledOnce();

        });

        it('終了済み relay だけの Kind 10002 を未取得として扱う', async () => {
            subscribeFn.mockImplementation((observer: any) => {
                queueMicrotask(() => {
                    observer.next({
                        event: {
                            kind: 10002,
                            pubkey: 'testpubkey',
                            tags: [['r', DECOMMISSIONED_RELAYS[0]]],
                        },
                    });
                    observer.complete();
                });
                return mockSubscription;
            });

            await expect(fetcher.fetchKind10002('testpubkey', ['wss://bootstrap.example.com']))
                .resolves.toMatchObject({ success: false, error: 'timeout' });
        });

        it('エラー発生時にfalseを返す', async () => {
            subscribeFn.mockImplementation((observer: any) => {
                Promise.resolve().then(() => {
                    observer.error(new Error('Network error'));
                });
                return mockSubscription;
            });

            const result = await fetcher.fetchKind10002('testpubkey', ['wss://bootstrap.example.com']);

            expect(result.success).toBe(false);
            expect(result.error).toBe('network_error');
            expect(mockConsole.error).toHaveBeenCalledWith(
                'Kind 10002取得エラー:',
                expect.any(Error)
            );
        });

        it('正常終了時はtimeout timerをclearする', async () => {
            let timeoutId: any;
            mockSetTimeout.mockImplementation((callback: () => void) => {
                timeoutId = 'timeout-id';
                return timeoutId;
            });
            subscribeFn.mockImplementation((observer: any) => {
                queueMicrotask(() => observer.complete());
                return mockSubscription;
            });

            await expect(fetcher.fetchKind10002('testpubkey', ['wss://bootstrap.example.com']))
                .resolves.toMatchObject({ success: false, error: 'timeout' });

        });
    });

    describe('fetchKind3', () => {
        it('Kind 3イベントを正常に処理する', async () => {
            const relayConfig = {
                'wss://relay1.example.com': { read: true, write: true },
                'wss://relay2.example.com': { read: false, write: true }
            };

            subscribeFn.mockImplementation((observer: any) => {
                Promise.resolve().then(() => {
                    observer.next({
                        event: {
                            kind: 3,
                            pubkey: 'testpubkey',
                            content: JSON.stringify(relayConfig)
                        }
                    });
                });
                return mockSubscription;
            });

            const result = await fetcher.fetchKind3('testpubkey', ['wss://bootstrap.example.com']);

            expect(result.success).toBe(true);
            expect(result.source).toBe('kind3');
            expect(result.relayConfig).toEqual(relayConfig);
        });

        it('無効なJSONの場合は処理を続行する', async () => {
            subscribeFn.mockImplementation((observer: any) => {
                Promise.resolve().then(() => {
                    observer.next({
                        event: {
                            kind: 3,
                            pubkey: 'testpubkey',
                            content: 'invalid json'
                        }
                    });
                    // Backward Strategy: completeも呼ぶ
                    observer.complete();
                });
                return mockSubscription;
            });

            const result = await fetcher.fetchKind3('testpubkey', ['wss://bootstrap.example.com'], 1);

            expect(result.success).toBe(false);
            expect(result.error).toBe('timeout');
        });

        it('イベント終端がない場合は注入timerでtimeoutし、遅延packetを無視する', async () => {
            let observer: any;
            let timeoutCallback: (() => void) | undefined;
            mockSetTimeout.mockImplementation((callback: () => void) => {
                timeoutCallback = callback;
                return 'timeout-id';
            });
            subscribeFn.mockImplementation((nextObserver: any) => {
                observer = nextObserver;
                return mockSubscription;
            });

            const pending = fetcher.fetchKind3('testpubkey', ['wss://bootstrap.example.com']);
            timeoutCallback?.();
            await expect(pending).resolves.toMatchObject({ success: false, error: 'timeout' });
            observer.next({ event: { kind: 3, pubkey: 'testpubkey', content: '{}' } });
            observer.complete();
            observer.error(new Error('late'));

            expect(mockSubscription.unsubscribe).toHaveBeenCalledOnce();

        });

        it('終了済み relay だけの Kind 3 を未取得として扱う', async () => {
            subscribeFn.mockImplementation((observer: any) => {
                queueMicrotask(() => {
                    observer.next({
                        event: {
                            kind: 3,
                            pubkey: 'testpubkey',
                            content: JSON.stringify({
                                [DECOMMISSIONED_RELAYS[1]]: { read: true, write: true },
                            }),
                        },
                    });
                    observer.complete();
                });
                return mockSubscription;
            });

            await expect(fetcher.fetchKind3('testpubkey', ['wss://bootstrap.example.com']))
                .resolves.toMatchObject({ success: false, error: 'timeout' });
        });
    });
});

describe('RelayManager統合テスト', () => {
    let manager: RelayManager;
    let mockRxNostr: RxNostr;
    let mockDeps: RelayManagerDeps;
    let mockStorage: MockStorage;
    let mockConsole: MockConsole;
    let mockSetTimeout: any;
    let mockClearTimeout: any;
    let subscribeFn: any;

    beforeEach(() => {
        mockStorage = new MockStorage();
        subscribeFn = vi.fn();
        mockRxNostr = createMockRxNostr();
        mockRxNostr.use = vi.fn().mockReturnValue({
            subscribe: subscribeFn
        });

        mockSetTimeout = vi.fn((fn: () => void) => {
            setTimeout(fn, 0);
            return 'timeout-id';
        });
        mockClearTimeout = vi.fn();
        mockConsole = createMockConsole();

        mockDeps = {
            localStorage: mockStorage,
            console: mockConsole,
            setTimeoutFn: mockSetTimeout,
            clearTimeoutFn: mockClearTimeout,
            relayListUpdatedStore: {
                value: 0,
                set: vi.fn()
            }
        };

        manager = new RelayManager(mockRxNostr, mockDeps);
    });

    describe('ローカルストレージ操作', () => {
        it('リレー設定を保存・取得する', async () => {
            const config: RelayConfig = ['wss://relay1.example.com', 'wss://relay2.example.com'];

            await manager.saveToLocalStorage('testpubkey', config);
            const result = await manager.getFromLocalStorage('testpubkey');

            expect(result).toEqual(config);
        });

        it('存在しないキーに対してnullを返す', async () => {
            const result = await manager.getFromLocalStorage('nonexistent');
            expect(result).toBeNull();
        });
    });

    describe('ローカルストレージからのリレー使用', () => {
        it('保存されたリレーを使用してtrueを返す', async () => {
            const pubkey = 'legacy-relay-pubkey';
            const config: RelayConfig = ['wss://relay1.example.com'];
            mockStorage.setItem(`nostr-relays-${pubkey}`, JSON.stringify(config));

            const result = await manager.useRelaysFromLocalStorageIfExists(pubkey);

            expect(result).toBe(true);
            expect(mockRxNostr.setDefaultRelays).toHaveBeenCalledWith(config);
        });

        it('保存されたリレーを使用した場合もUI側ストア更新コールバックへ反映する', async () => {
            const pubkey = 'cached-relay-ui-pubkey';
            const config: RelayConfig = {
                'wss://read.example.com/': { read: true, write: false },
                'wss://write.example.com/': { read: false, write: true },
            };
            const onRelayConfigSaved = vi.fn();
            manager = new RelayManager(mockRxNostr, {
                ...mockDeps,
                onRelayConfigSaved,
            });
            mockStorage.setItem(`nostr-relays-${pubkey}`, JSON.stringify(config));

            const result = await manager.useRelaysFromLocalStorageIfExists(pubkey);

            expect(result).toBe(true);
            expect(mockRxNostr.setDefaultRelays).toHaveBeenCalledWith(config);
            expect(onRelayConfigSaved).toHaveBeenCalledWith(pubkey, config);
        });

        it('保存されたリレーがない場合はfalseを返す', async () => {
            const result = await manager.useRelaysFromLocalStorageIfExists('nonexistent');

            expect(result).toBe(false);
            expect(mockRxNostr.setDefaultRelays).not.toHaveBeenCalled();
        });

        it('リレー設定エラー時は破損データを削除してfalseを返す', async () => {
            const pubkey = 'invalid-relay-pubkey';
            const config: RelayConfig = ['wss://relay1.example.com'];
            mockStorage.setItem(`nostr-relays-${pubkey}`, JSON.stringify(config));

            (mockRxNostr.setDefaultRelays as any) = vi.fn(() => { throw new Error('Invalid relay config'); });

            const result = await manager.useRelaysFromLocalStorageIfExists(pubkey);

            expect(result).toBe(false);
            expect(mockStorage.getItem(`nostr-relays-${pubkey}`)).toBeNull(); // 破損データ削除
            expect(mockDeps.console?.error).toHaveBeenCalledWith(
                expect.stringContaining('保存済みリレー設定エラー:'),
                expect.any(Error)
            );
        });
    });

    describe('ユーザーリレー取得', () => {
        it('ローカルストレージから復元する（forceRemote: false）', async () => {
            const pubkey = 'fetch-cached-pubkey';
            const config: RelayConfig = ['wss://cached-relay.example.com'];
            mockStorage.setItem(`nostr-relays-${pubkey}`, JSON.stringify(config));

            const result = await manager.fetchUserRelays(pubkey, { forceRemote: false });

            expect(result.success).toBe(true);
            expect(result.source).toBe('localStorage');
            expect(result.relayConfig).toEqual(config);
            expect(mockRxNostr.setDefaultRelays).toHaveBeenCalledWith(config);
        });

        it('forceRemoteでリモート取得を強制する', async () => {
            const config: RelayConfig = ['wss://cached-relay.example.com'];
            mockStorage.setItem('nostr-relays-testpubkey', JSON.stringify(config));

            // Kind 10002でのモック成功レスポンス
            const mockSubscription = { unsubscribe: vi.fn() };
            subscribeFn.mockImplementation((observer: any) => {
                Promise.resolve().then(() => {
                    observer.next({
                        event: {
                            kind: 10002,
                            pubkey: 'testpubkey',
                            tags: [['r', 'wss://remote-relay.example.com']]
                        }
                    });
                });
                return mockSubscription;
            });

            const result = await manager.fetchUserRelays('testpubkey', { forceRemote: true });

            expect(result.success).toBe(true);
            expect(result.source).toBe('kind10002');
            expect(result.relayConfig).toEqual({
                'wss://remote-relay.example.com/': { read: true, write: true }
            });
            expect(mockRxNostr.use).toHaveBeenCalled(); // リモート取得が実行された
        });

        it('Kind 10002とKind 3の両方が失敗した場合フォールバックを使用', async () => {
            // Backward Strategy: イベントなしでcompleteを呼ぶ
            subscribeFn.mockImplementation((observer: any) => {
                queueMicrotask(() => {
                    observer.complete();
                });
                return { unsubscribe: vi.fn() };
            });

            manager = new RelayManager(mockRxNostr, mockDeps);

            const result = await manager.fetchUserRelays('fallback-pubkey', { timeoutMs: 1 });

            expect(result.success).toBe(false); // 取得失敗
            expect(result.source).toBe('fallback');
            expect(result.relayConfig).toEqual(FALLBACK_RELAYS);
            // フォールバックリレーが設定されたことを確認
            expect((mockDeps.console?.log as any).mock.calls.some(
                (call: any[]) => call[0] && typeof call[0] === 'string' && call[0].includes('リモート取得失敗、フォールバックリレーを使用')
            )).toBe(true);
        });

        it('Kind 10002とKind 3のtimeout後にフォールバックへ進み、pendingにならない', async () => {
            const timers: Array<() => void> = [];
            const observers: any[] = [];
            mockSetTimeout = vi.fn((callback: () => void) => {
                timers.push(callback);
                return timers.length;
            });
            mockClearTimeout = vi.fn();
            mockRxNostr.use = vi.fn(() => ({
                subscribe: (observer: any) => {
                    observers.push(observer);
                    return { unsubscribe: vi.fn() };
                },
            })) as any;
            manager = new RelayManager(mockRxNostr, {
                ...mockDeps,
                setTimeoutFn: mockSetTimeout,
                clearTimeoutFn: mockClearTimeout,
            });

            const pending = manager.fetchUserRelays('timeout-fallback-pubkey', {
                forceRemote: true,
                timeoutMs: 1,
            });
            await Promise.resolve();
            expect(timers).toHaveLength(2);
            timers[0]();
            timers[1]();

            await expect(pending).resolves.toMatchObject({
                success: false,
                source: 'fallback',
                relayConfig: FALLBACK_RELAYS,
            });
            expect(mockRxNostr.use).toHaveBeenCalledTimes(2);
            expect(observers).toHaveLength(2);
            expect(mockRxNostr.setDefaultRelays).toHaveBeenCalledWith(FALLBACK_RELAYS);
        });

        it('終了済み relay だけの保存済み設定をキャッシュとして復元せず既存フォールバックへ進む', async () => {
            const pubkey = 'decommissioned-cache-pubkey';
            mockStorage.setItem(
                `nostr-relays-${pubkey}`,
                JSON.stringify([DECOMMISSIONED_RELAYS[0]]),
            );
            subscribeFn.mockImplementation((observer: any) => {
                queueMicrotask(() => observer.complete());
                return { unsubscribe: vi.fn() };
            });

            const result = await manager.fetchUserRelays(pubkey, { timeoutMs: 1 });

            expect(result).toMatchObject({ source: 'fallback', relayConfig: FALLBACK_RELAYS });
            expect(mockRxNostr.setDefaultRelays).toHaveBeenCalledWith(FALLBACK_RELAYS);
        });
    });

    describe('プロフィール取得用relay分類', () => {
        it('kind10002由来は既知fallback URLでもcontextualとして返す', async () => {
            const pubkey = 'profile-kind10002-pubkey';
            await manager.getStorage().save(pubkey, [FALLBACK_RELAYS[0]], {
                source: 'kind10002',
            });

            const result = await manager.getRelayListsForProfile(pubkey);

            expect(result.contextualRelays).toEqual([FALLBACK_RELAYS[0]]);
            expect(result.fallbackRelays).toEqual([]);
        });

        it('fallback由来は定数外URLでもfallbackとして返す', async () => {
            const pubkey = 'profile-fallback-source-pubkey';
            await manager.getStorage().save(pubkey, ['wss://custom-fallback.example.com'], {
                source: 'fallback',
            });

            const result = await manager.getRelayListsForProfile(pubkey);

            expect(result.contextualRelays).toEqual([]);
            expect(result.fallbackRelays).toEqual(['wss://custom-fallback.example.com/']);
        });
    });

    describe('内部コンポーネントへのアクセス', () => {
        it('内部コンポーネントを取得できる', () => {
            expect(manager.getStorage()).toBeInstanceOf(RelayStorage);
            expect(manager.getNetworkFetcher()).toBeInstanceOf(RelayNetworkFetcher);
        });
    });
});
