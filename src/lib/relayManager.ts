import { useRelayQuery, type RelayQuerySummary } from "./relay/query";
import { createRxBackwardReq } from "rx-nostr";
import type { RxNostr } from "rx-nostr";
import { BOOTSTRAP_RELAYS, FALLBACK_RELAYS } from "./relayLists";
import type { RelayConfig, RelayManagerDeps, RelayFetchOptions, RelayFetchResult, UserRelaysFetchResult } from "./types";
import { RelayConfigParser, RelayConfigUtils } from "./relayConfigUtils";
import {
    DexieRelayConfigsRepository,
    relayConfigsRepository,
    type RelayConfigCache,
    type RelayConfigsRepository,
} from "./storage/relayConfigsRepository";
import { getAppStorage } from './appStorage';

// 後方互換性のためre-export
export { RelayConfigParser, RelayConfigUtils } from "./relayConfigUtils";

// --- ストレージ操作の分離 ---
export class RelayStorage {
    constructor(
        private console: Console,
        private relayListUpdatedStore?: RelayManagerDeps['relayListUpdatedStore'],
        private pubkeyHex?: string, // pubkeyを保持してストア更新に使用
        private repository: RelayConfigsRepository = relayConfigsRepository,
        private onRelayConfigSaved?: RelayManagerDeps['onRelayConfigSaved'],
    ) { }

    setPubkey(pubkeyHex: string): void {
        this.pubkeyHex = pubkeyHex;
    }

    async save(pubkeyHex: string, relays: RelayConfig | null, options: {
        source?: string;
        updatedAtFromEvent?: number;
    } = {}): Promise<void> {
        try {
            if (relays === null) {
                await this.repository.delete(pubkeyHex);
                this.console.log(`リレーリストを削除: ${pubkeyHex}`);

                // UI側のストア更新は呼び出し元から注入された callback に委譲する
                if (this.onRelayConfigSaved) {
                    try {
                        await this.onRelayConfigSaved(pubkeyHex, null);
                    } catch (e) {
                        // ストア更新失敗は無視
                    }
                }
                return;
            }

            if (!RelayConfigParser.isValidRelayConfig(relays)) {
                this.console.warn('無効なリレー設定のため保存をスキップ:', relays);
                return;
            }

            const filteredRelays = RelayConfigUtils.filterDecommissionedRelayConfig(relays);
            await this.repository.put(pubkeyHex, filteredRelays, {
                source: options.source,
                updatedAtFromEvent: options.updatedAtFromEvent,
            });

            // UI側のストア更新は呼び出し元から注入された callback に委譲する
            if (this.onRelayConfigSaved) {
                try {
                    await this.onRelayConfigSaved(pubkeyHex, filteredRelays);
                } catch (e) {
                    // ストア更新失敗は無視（IndexedDB保存は成功）
                    this.console.warn('ストアの更新に失敗:', e);
                }
            }

            // リレーリスト更新を通知（既存の処理）
            if (this.relayListUpdatedStore) {
                this.relayListUpdatedStore.set(this.relayListUpdatedStore.value + 1);
            }

            this.console.log("リレーリストをIndexedDBに保存:", pubkeyHex);
        } catch (e) {
            this.console.error("リレーリストの保存に失敗:", e);
        }
    }

    async get(pubkeyHex: string): Promise<RelayConfig | null> {
        const cache = await this.getCache(pubkeyHex);
        return cache?.config ?? null;
    }

    async getCache(pubkeyHex: string): Promise<RelayConfigCache | null> {
        try {
            return await this.repository.get(pubkeyHex);
        } catch (e) {
            this.console.error("リレーリストの取得に失敗:", e);
            return null;
        }
    }

    async clear(pubkeyHex: string): Promise<void> {
        await this.save(pubkeyHex, null);
    }

    async reflectLoadedConfig(
        pubkeyHex: string,
        relays: RelayConfig,
    ): Promise<void> {
        if (!this.onRelayConfigSaved) {
            return;
        }

        try {
            await this.onRelayConfigSaved(pubkeyHex, relays);
        } catch (e) {
            this.console.warn('ストアの更新に失敗:', e);
        }
    }
}

// --- ネットワーク取得の分離 ---
export class RelayNetworkFetcher {
    constructor(
        private rxNostr: RxNostr,
        private console: Console,
        private setTimeoutFn: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>,
        private clearTimeoutFn: (timeoutId: ReturnType<typeof setTimeout>) => void
    ) { }

    async fetchKind10002(
        pubkeyHex: string,
        relays: string[],
        timeoutMs: number = 3000,
        signal?: AbortSignal,
    ): Promise<RelayFetchResult> {
        if (signal?.aborted) return { success: false, error: 'aborted' };
        this.console.log(`Kind 10002取得試行: ${pubkeyHex}`);

        return new Promise((resolve) => {
            const rxReq = createRxBackwardReq();
            let found = false;
            let resolved = false;
            let subscription: { unsubscribe(): void } | undefined;
            let querySummary: RelayQuerySummary | undefined;

            const cleanup = () => {
                signal?.removeEventListener('abort', cancel);
                if (subscription && typeof subscription.unsubscribe === "function") {
                    subscription.unsubscribe();
                    subscription = undefined;
                }
            };

            const safeResolve = (result: RelayFetchResult) => {
                if (!resolved) {
                    resolved = true;
                    cleanup();
                    resolve(result);
                }
            };
            const cancel = () => safeResolve({ success: false, error: 'aborted' });
            signal?.addEventListener('abort', cancel, { once: true });

            try {

                subscription = useRelayQuery(this.rxNostr, rxReq, { on: { relays } }, { timeoutMs: Math.min(6_000, timeoutMs), signal, setTimeoutFn: this.setTimeoutFn, clearTimeoutFn: this.clearTimeoutFn, onEnd: result => { querySummary = result; } }).subscribe({
                    next: (packet) => {
                        if (resolved) return;

                        if (packet.event?.kind === 10002 && packet.event.pubkey === pubkeyHex) {
                            try {
                                const relayConfigs = RelayConfigUtils.filterDecommissionedRelayConfig(
                                    RelayConfigParser.parseKind10002Tags(packet.event.tags),
                                );
                                if (RelayConfigUtils.hasRelayEntries(relayConfigs)) {
                                    found = true;
                                    this.console.log("Kind 10002からリレーを取得:", relayConfigs);
                                    safeResolve({
                                        success: true,
                                        relayConfig: relayConfigs,
                                        source: 'kind10002',
                                        updatedAtFromEvent: typeof packet.event.created_at === 'number'
                                            ? packet.event.created_at
                                            : undefined
                                    });
                                }
                            } catch (e) {
                                this.console.error("Kind 10002のパースエラー:", e);
                            }
                        }
                    },
                    complete: () => {
                        if (resolved) return;
                        if (!found) {
                            this.console.log("Kind 10002: EOSE受信、イベントなし");
                        }
                        safeResolve({ success: found, error: found ? undefined : querySummary && !querySummary.complete ? 'timeout' : 'not_found' });
                    },
                    error: (error) => {
                        if (resolved) return;
                        this.console.error("Kind 10002取得エラー:", error);
                        safeResolve({ success: false, error: 'network_error' });
                    }
                });

                if (resolved) {
                    cleanup();
                    return;
                }

                // リクエスト送信（untilパラメータで未来のイベントをキャプチャしない）
                if (resolved) return;
                rxReq.emit({
                    authors: [pubkeyHex],
                    kinds: [10002],
                    until: Math.floor(Date.now() / 1000),
                    limit: 1
                });
                rxReq.over();

            } catch (error) {
                this.console.error("Kind 10002リクエスト作成エラー:", error);
                safeResolve({ success: false, error: 'request_error' });
            }
        });
    }

    async fetchKind3(
        pubkeyHex: string,
        relays: string[],
        timeoutMs: number = 3000,
        signal?: AbortSignal,
    ): Promise<RelayFetchResult> {
        if (signal?.aborted) return { success: false, error: 'aborted' };
        this.console.log(`Kind 3取得試行: ${pubkeyHex}`);

        return new Promise((resolve) => {
            const rxReq = createRxBackwardReq();
            let found = false;
            let resolved = false;
            let subscription: { unsubscribe(): void } | undefined;
            let querySummary: RelayQuerySummary | undefined;

            const cleanup = () => {
                signal?.removeEventListener('abort', cancel);
                if (subscription && typeof subscription.unsubscribe === "function") {
                    subscription.unsubscribe();
                    subscription = undefined;
                }
            };

            const safeResolve = (result: RelayFetchResult) => {
                if (!resolved) {
                    resolved = true;
                    cleanup();
                    resolve(result);
                }
            };
            const cancel = () => safeResolve({ success: false, error: 'aborted' });
            signal?.addEventListener('abort', cancel, { once: true });

            try {

                subscription = useRelayQuery(this.rxNostr, rxReq, { on: { relays } }, { timeoutMs: Math.min(6_000, timeoutMs), signal, setTimeoutFn: this.setTimeoutFn, clearTimeoutFn: this.clearTimeoutFn, onEnd: result => { querySummary = result; } }).subscribe({
                    next: (packet) => {
                        if (resolved) return;

                        if (packet.event?.kind === 3 && packet.event.pubkey === pubkeyHex) {
                            const parsedRelayConfig = RelayConfigParser.parseKind3Content(packet.event.content);
                            const relayObj = parsedRelayConfig
                                ? RelayConfigUtils.filterDecommissionedRelayConfig(parsedRelayConfig)
                                : null;
                            if (relayObj && RelayConfigUtils.hasRelayEntries(relayObj)) {
                                found = true;
                                this.console.log("Kind 3からリレーを取得:", relayObj);
                                safeResolve({
                                    success: true,
                                    relayConfig: relayObj,
                                    source: 'kind3',
                                    updatedAtFromEvent: typeof packet.event.created_at === 'number'
                                        ? packet.event.created_at
                                        : undefined
                                });
                            }
                        }
                    },
                    complete: () => {
                        if (resolved) return;
                        if (!found) {
                            this.console.log("Kind 3: EOSE受信、イベントなし");
                        }
                        safeResolve({ success: found, error: found ? undefined : querySummary && !querySummary.complete ? 'timeout' : 'not_found' });
                    },
                    error: (error) => {
                        if (resolved) return;
                        this.console.error("Kind 3取得エラー:", error);
                        safeResolve({ success: false, error: 'network_error' });
                    }
                });

                if (resolved) {
                    cleanup();
                    return;
                }

                // リクエスト送信（untilパラメータで未来のイベントをキャプチャしない）
                if (resolved) return;
                rxReq.emit({
                    authors: [pubkeyHex],
                    kinds: [3],
                    until: Math.floor(Date.now() / 1000),
                    limit: 1
                });
                rxReq.over();

            } catch (error) {
                this.console.error("Kind 3リクエスト作成エラー:", error);
                safeResolve({ success: false, error: 'request_error' });
            }
        });
    }
}

// --- メインのRelayManager（依存性を組み合わせ） ---
export class RelayManager {
    private storage: RelayStorage;
    private networkFetcher: RelayNetworkFetcher;
    private readonly console: Console;
    private readonly hostRelayConfig: RelayConfig | null;

    constructor(
        private rxNostr: RxNostr,
        deps: RelayManagerDeps = {}
    ) {
        // デフォルト依存性の設定
        const localStorage = deps.localStorage || getAppStorage();
        const consoleImpl = deps.console || (typeof window !== 'undefined' ? window.console : {} as Console);
        const setTimeoutFn = deps.setTimeoutFn || ((fn, ms) => setTimeout(fn, ms));
        const clearTimeoutFn = deps.clearTimeoutFn || ((id) => clearTimeout(id));
        const onRelayConfigSaved = deps.onRelayConfigSaved;
        const relayListUpdatedStore = deps.relayListUpdatedStore ||
            (typeof window !== 'undefined' ? { value: 0, set: (v: number) => { } } : undefined);

        // 依存関係の構築
        this.console = consoleImpl;
        this.hostRelayConfig = deps.hostRelayConfig ?? null;
        const repository = localStorage
            ? new DexieRelayConfigsRepository(undefined, Date.now, () => localStorage)
            : relayConfigsRepository;
        this.storage = new RelayStorage(
            consoleImpl,
            relayListUpdatedStore,
            undefined,
            repository,
            onRelayConfigSaved,
        );
        this.networkFetcher = new RelayNetworkFetcher(rxNostr, consoleImpl, setTimeoutFn, clearTimeoutFn);
    }

    hasHostRelayConfig(): boolean {
        return this.hostRelayConfig !== null;
    }

    getHostRelayConfig(): RelayConfig | null {
        return this.hostRelayConfig;
    }

    useHostRelayConfig(): boolean {
        if (!this.hostRelayConfig) return false;
        this.rxNostr.setDefaultRelays(this.hostRelayConfig);
        return true;
    }

    // 外部APIは変更なし（後方互換性のため）
    async saveToLocalStorage(pubkeyHex: string, relays: RelayConfig): Promise<void> {
        await this.storage.save(pubkeyHex, relays);
    }

    async getFromLocalStorage(pubkeyHex: string): Promise<RelayConfig | null> {
        return this.storage.get(pubkeyHex);
    }

    async useRelaysFromLocalStorageIfExists(pubkeyHex: string, signal?: AbortSignal): Promise<boolean> {
        const savedRelays = await this.storage.get(pubkeyHex);
        if (signal?.aborted) return false;
        if (savedRelays) {
            try {
                this.rxNostr.setDefaultRelays(savedRelays);
                await this.storage.reflectLoadedConfig(pubkeyHex, savedRelays);
                this.console.log("保存済みリレーリストを使用:", savedRelays);
                return true;
            } catch (error) {
                this.console.error("保存済みリレー設定エラー:", error);
                await this.storage.clear(pubkeyHex); // 破損したデータを削除
                return false;
            }
        }
        return false;
    }

    async fetchUserRelays(
        pubkeyHex: string,
        opts: RelayFetchOptions = {}
    ): Promise<UserRelaysFetchResult> {
        if (opts.signal?.aborted) throw new DOMException('Relay lookup aborted', 'AbortError');
        if (this.hostRelayConfig) {
            this.rxNostr.setDefaultRelays(this.hostRelayConfig);
            return {
                success: true,
                relayConfig: this.hostRelayConfig,
                source: 'host',
            };
        }
        const timeoutMs = opts.timeoutMs || 3000;
        const assertCurrent = () => {
            if (opts.signal?.aborted) throw new DOMException('Relay lookup aborted', 'AbortError');
        };
        assertCurrent();

        if (!opts.forceRemote) {
            const cachedRelays = await this.storage.get(pubkeyHex);
            assertCurrent();
            if (cachedRelays) {
                this.rxNostr.setDefaultRelays(cachedRelays);
                return { success: true, relayConfig: cachedRelays, source: 'localStorage' };
            }
        }

        // Start both bounded requests together, but always prefer NIP-65.
        // The losing request must not keep a subscription or timer alive.
        const lookup = new AbortController();
        const cancel = () => lookup.abort();
        opts.signal?.addEventListener('abort', cancel, { once: true });
        try {
            const preferred = this.networkFetcher.fetchKind10002(pubkeyHex, BOOTSTRAP_RELAYS, timeoutMs, lookup.signal);
            const legacy = this.networkFetcher.fetchKind3(pubkeyHex, BOOTSTRAP_RELAYS, timeoutMs, lookup.signal);
            let result = await preferred;
            assertCurrent();
            if (!result.success || !result.relayConfig) {
                result = await legacy;
                assertCurrent();
            }
            const success = !!(result.success && result.relayConfig);
            const relayConfig = success ? result.relayConfig! : FALLBACK_RELAYS;
            const source = success ? result.source as 'kind10002' | 'kind3' : 'fallback';
            lookup.abort();
            this.rxNostr.setDefaultRelays(relayConfig);
            await this.storage.save(pubkeyHex, relayConfig, {
                source,
                updatedAtFromEvent: success ? result.updatedAtFromEvent : undefined,
            });
            assertCurrent();
            if (!success) this.console.log("リモート取得失敗、フォールバックリレーを使用");
            return { success, relayConfig, source };
        } finally {
            opts.signal?.removeEventListener('abort', cancel);
            lookup.abort();
        }
    }

    /**
     * 別経路で受け取った本人の kind 10002 を、保存済みより新しい場合だけ反映する。
     * 署名検証は呼び出し側で済ませておく。fetchUserRelays と違い、失敗してもフォールバックで上書きしない。
     * @returns 反映した、保存済みが同じか新しい、または使えるリレーがなく反映しない場合 true
     */
    async applyKind10002Event(
        pubkeyHex: string,
        event: { kind: number; pubkey: string; created_at: number; tags: string[][] },
    ): Promise<boolean> {
        if (this.hostRelayConfig || event.kind !== 10002 || event.pubkey !== pubkeyHex) return false;
        const cache = await this.storage.getCache(pubkeyHex);
        if (cache?.source === 'kind10002' && typeof cache.updatedAtFromEvent === 'number'
            && cache.updatedAtFromEvent >= event.created_at) {
            return true;
        }
        const relayConfig = RelayConfigUtils.filterDecommissionedRelayConfig(
            RelayConfigParser.parseKind10002Tags(event.tags),
        );
        // An empty list cannot replace working relays; it is handled without applying.
        if (!RelayConfigUtils.hasRelayEntries(relayConfig)) return true;
        this.rxNostr.setDefaultRelays(relayConfig);
        await this.storage.save(pubkeyHex, relayConfig, {
            source: 'kind10002',
            updatedAtFromEvent: event.created_at,
        });
        return true;
    }

    /** 保存済みの本人 kind 10002 の created_at。kind 10002 以外から得たリレーなら undefined */
    async getStoredKind10002CreatedAt(pubkeyHex: string): Promise<number | undefined> {
        if (this.hostRelayConfig) return undefined;
        const cache = await this.storage.getCache(pubkeyHex);
        return cache?.source === 'kind10002' && typeof cache.updatedAtFromEvent === 'number'
            ? cache.updatedAtFromEvent
            : undefined;
    }

    /**
     * 保存済みリレー情報を取得し、プロフィール取得用のリレーリストを構築
     * @param pubkeyHex 公開鍵
     * @param bootstrapRelays マージするブートストラップリレー（デフォルト: BOOTSTRAP_RELAYS）
     * @returns writeリレーとマージされた全リレーのリスト
     */
    async getRelayListsForProfile(
        pubkeyHex: string,
        bootstrapRelays: string[] = BOOTSTRAP_RELAYS
    ): Promise<{
        writeRelays: string[];
        additionalRelays: string[];
        contextualRelays?: string[];
        fallbackRelays?: string[];
    }> {
        if (this.hostRelayConfig) {
            return {
                writeRelays: RelayConfigUtils.extractWriteRelays(this.hostRelayConfig),
                additionalRelays: RelayConfigUtils.extractReadRelays(this.hostRelayConfig),
                contextualRelays: RelayConfigUtils.extractReadRelays(this.hostRelayConfig),
            };
        }
        const relayCache = await this.storage.getCache(pubkeyHex);
        const relayConfig = relayCache?.config ?? null;
        let writeRelays: string[] = [];
        let additionalRelays: string[] = [];
        let contextualRelays: string[] = [];
        let fallbackRelays: string[] = [];

        if (relayConfig) {
            // writeリレーのみ抽出
            writeRelays = RelayConfigUtils.extractWriteRelays(relayConfig);

            // リレーリストとBOOTSTRAP_RELAYSをマージしてkind:0取得用リレーリストを作成
            additionalRelays = RelayConfigUtils.mergeRelayConfigs(relayConfig, bootstrapRelays);
            const storedRelays = RelayConfigUtils.mergeRelayConfigs(relayConfig);
            if (relayCache?.source === 'fallback') {
                fallbackRelays = storedRelays;
            } else {
                contextualRelays = storedRelays;
            }
        } else {
            // リレーデータがない場合はBOOTSTRAP_RELAYSのみ使用
            additionalRelays = bootstrapRelays.map(url => RelayConfigUtils.normalizeRelayUrl(url));
        }

        return {
            writeRelays,
            additionalRelays,
            contextualRelays,
            fallbackRelays,
        };
    }

    // テスト用の内部コンポーネントへのアクセス
    getStorage(): RelayStorage {
        return this.storage;
    }

    getNetworkFetcher(): RelayNetworkFetcher {
        return this.networkFetcher;
    }

    /**
     * UI用のリレー設定読み込みメソッド
     * 保存済みリレー設定を読み込み、writeリレーリストも返す
     * @param pubkeyHex 公開鍵
     * @returns リレー設定とwriteリレーのタプル、存在しない場合はnull
     */
    async loadRelayConfigForUI(pubkeyHex: string): Promise<{ relayConfig: RelayConfig; writeRelays: string[] } | null> {
        const relayConfig = await this.storage.get(pubkeyHex);
        if (!relayConfig) {
            return null;
        }

        const writeRelays = RelayConfigUtils.extractWriteRelays(relayConfig);
        return { relayConfig, writeRelays };
    }
}
