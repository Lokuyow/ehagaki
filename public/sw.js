import {
    getProfilePictureCacheKeyUrl,
    normalizeProfilePictureUrl,
} from "../src/lib/profilePictureUrlUtils";
import {
    getLegacyCachesToDelete,
} from "../src/lib/swCacheUtils";
import {
    focusAndNotifySharedClient,
    openNewSharedClientWindow,
    redirectToAvailableSharedClient,
} from "../src/lib/swClientUtils";
import {
    cacheCustomEmojiImagesBatch,
    cacheOpaqueCustomEmojiImage,
} from "../src/lib/swCustomEmojiCacheUtils";
import { resolveCustomEmojiImageRequestResponse } from "../src/lib/swCustomEmojiRequestUtils";
import { dispatchServiceWorkerFetchRoute } from "../src/lib/swFetchDispatchUtils";
import { logServiceWorkerFetchRoute } from "../src/lib/swFetchRouteLogUtils";
import {
    processServiceWorkerActivate,
    processServiceWorkerInstall,
} from "../src/lib/swLifecycleUtils";
import {
    SW_RECONCILE_CACHES_MESSAGE,
    createDeferredCacheReconciler,
} from "../src/lib/swDeferredCacheMaintenance";
import { processServiceWorkerMessageEvent } from "../src/lib/swMessageDispatchUtils";
import {
    createActivateEventListener,
    createFetchEventListener,
    createInstallEventListener,
    createMessageEventListener,
    registerServiceWorkerEventListeners,
} from "../src/lib/swListenerUtils";
import { createServiceWorkerFetchRouteResolver } from "../src/lib/swRoutingUtils";
import { UploadMediaImageCacheController } from "../src/lib/swUploadMediaImageCacheUtils";
import { ServiceWorkerBoundedImageCache } from "../src/lib/swBoundedImageCache";
import { CUSTOM_EMOJI_IMAGE_CACHE_POLICY, PROFILE_IMAGE_CACHE_POLICY } from "../src/lib/swImageCachePolicy";
import { isUploadMediaImageProxyUrl } from "../src/lib/uploadMediaImageUrl";
import { UPLOAD_MEDIA_IMAGE_CACHE_VERSION, UPLOAD_MEDIA_IMAGE_SUPPORT_MESSAGE, UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE } from "../src/lib/uploadMediaImageCachePolicy";
import {
    ChannelImageCacheController,
    isChannelImageProxyUrl,
} from "../src/lib/swChannelImageCacheUtils";
import {
    ServiceWorkerChannelImageMetaRepository,
} from "../src/lib/swChannelImageMetaRepository";
import {
    processServiceWorkerUploadRequest,
    summarizeExtractedSharedMedia,
} from "../src/lib/swUploadRequestUtils";
import {
    processServiceWorkerProfileImageRequest,
} from "../src/lib/swProfileImageRequestUtils";
import { findProfileImageCacheMatch } from "../src/lib/swProfileImageCacheUtils";
import {
    fetchAndCacheOpaqueProfileImageResponse,
    fetchAndCacheProfileImageResponse,
} from "../src/lib/swProfileImageFetchUtils";
import {
    cleanupServiceWorkerDuplicateProfileCache,
    clearServiceWorkerProfileCache,
} from "../src/lib/swProfileCacheActionUtils";
import {
    EHAGAKI_DB_NAME,
    EHAGAKI_DB_NATIVE_VERSION,
} from "../src/lib/storage/ehagakiDbConstants";
import { migrateEhagakiIndexedDb } from "../src/lib/storage/ehagakiDbMigration";
import {
    EHAGAKI_DB_CAPABILITY_REPORT,
    EHAGAKI_DB_UPGRADE_REQUEST,
    createEhagakiDbUpgradeController,
} from "../src/lib/storage/ehagakiDbUpgradeController";
import {
    createClearSharedMediaDbOperation,
    createPutSharedMediaDbOperation,
    executeServiceWorkerIndexedDbOperation,
} from "../src/lib/swIndexedDbOperationUtils";
import { postServiceWorkerSharedMediaResponse } from "../src/lib/swSharedMediaResponseUtils";
import { persistSharedMediaIndexedDbRecord } from "../src/lib/swSharedMediaPersistence";
import {
    createCorsRequest,
    createServiceWorkerRedirectResponse,
    createTransparentImageResponse,
    extractSharedMediaFromFormData,
} from "../src/lib/swUtilities";
import { installServiceWorkerPrecache } from "../src/lib/swPrecacheInstall";
import { createAppShellNavigationRoute } from "../src/lib/swNavigationUtils";
import { cleanupOutdatedCaches, PrecacheController, PrecacheRoute } from "workbox-precaching";
import { registerRoute } from "workbox-routing";
import { CacheFirst } from "workbox-strategies";

// 定数定義
const SW_VERSION = '1.35.0';
const LEGACY_PRECACHE_PREFIX = 'ehagaki-cache-';
const PROFILE_CACHE_NAME = PROFILE_IMAGE_CACHE_POLICY.bodyName;
const LEGACY_PROFILE_CACHE_NAMES = ['ehagaki-profile-images'];
const CUSTOM_EMOJI_CACHE_NAME = CUSTOM_EMOJI_IMAGE_CACHE_POLICY.bodyName;
const LEGACY_CUSTOM_EMOJI_CACHE_NAMES = [
    'ehagaki-custom-emoji-images-v2',
    'ehagaki-custom-emoji-images',
];
const RUNTIME_LARGE_ASSET_CACHE_NAME = 'ehagaki-runtime-large-assets';
const INDEXEDDB_NAME = EHAGAKI_DB_NAME;
const EHAGAKI_DB_OPEN_VERSION = EHAGAKI_DB_NATIVE_VERSION;
const INDEXEDDB_VERSION = EHAGAKI_DB_OPEN_VERSION;
const SHARED_MEDIA_STORE_NAME = 'sharedMedia';
const SHARED_MEDIA_RECORD_ID = 'latest';
const SHARED_MEDIA_SCHEMA_VERSION = 1;

// IndexedDB永続化時のファイルサイズ上限（100MB）
const MAX_INDEXEDDB_FILE_SIZE = 100 * 1024 * 1024;

// ベースパスの動的計算（GitHub Pagesなどのサブディレクトリ対応）
const BASE_PATH = (() => {
    const pathname = self.location.pathname;
    // sw.jsのファイル名を除いたパスをベースパスとする
    const pathParts = pathname.split('/').filter(p => p && p !== 'sw.js');
    return pathParts.length > 0 ? '/' + pathParts.join('/') + '/' : '/';
})();

const precacheController = new PrecacheController();
precacheController.addToCacheList(self.__WB_MANIFEST);
// アプリ入口へのナビゲーションは、クエリ（?shared=true、?content= など）が
// あってもプリキャッシュ済みの index.html を返す。オフライン起動を可能にし、
// 承認前に新しい版のページが読まれる（SW とページの版ずれ）のを防ぐ。
// PrecacheRoute より先に登録し、入口ナビゲーションでは PrecacheRoute の URL 照合を
// 省く。ハンドラーはこの SW の版の index.html に起動時に 1 回だけ束縛する。
const appShellNavigationRoute = createAppShellNavigationRoute({
    precacheController,
    origin: self.location.origin,
    basePath: BASE_PATH,
});
if (appShellNavigationRoute) {
    registerRoute(appShellNavigationRoute.match, appShellNavigationRoute.handler);
}
registerRoute(new PrecacheRoute(precacheController));
cleanupOutdatedCaches();

registerRoute(
    ({ request, url }) =>
        request.method === 'GET' &&
        url.origin === self.location.origin &&
        url.pathname.endsWith('.wasm'),
    new CacheFirst({
        cacheName: RUNTIME_LARGE_ASSET_CACHE_NAME
    })
);

// グローバル状態管理
const ServiceWorkerState = {
    sharedMediaCache: null,

    getSharedMediaCache() {
        return this.sharedMediaCache;
    },

    setSharedMediaCache(data) {
        this.sharedMediaCache = data;
    },

    clearSharedMediaCache() {
        this.sharedMediaCache = null;
    }
};

// 依存性注入可能なAPI群
const ServiceWorkerDependencies = {
    // Cache API
    caches: self.caches,

    // IndexedDB API
    indexedDB: self.indexedDB,

    // Client API
    clients: self.clients,

    // Fetch API
    fetch: self.fetch.bind(self),

    // Console API
    console: self.console,

    // Location
    location: self.location,

    // Navigator
    navigator: self.navigator,

    // タイマー
    setTimeout: self.setTimeout.bind(self)
};

// =============================================================================
// ユーティリティ関数群（純粋関数）
// =============================================================================

const Utilities = {
    // 透明画像レスポンスを生成
    createTransparentImageResponse(statusCode = 200) {
        return createTransparentImageResponse(statusCode);
    },

    // 共通のHTTPリクエスト作成
    createCorsRequest(url, options = {}) {
        return createCorsRequest(url, options);
    },

    // URLからベースURL（クエリパラメータなし）を取得
    getBaseUrl(url) {
        return getProfilePictureCacheKeyUrl(url, {
            currentOrigin: ServiceWorkerDependencies.location.origin
        });
    },

    // カスタム絵文字はクエリ依存URL（例: ?raw=true）を保持してキャッシュキー化する
    getCustomEmojiBaseUrl(url) {
        const normalizedUrl = normalizeProfilePictureUrl(url, {
            currentOrigin: ServiceWorkerDependencies.location.origin
        });
        if (!normalizedUrl) {
            return null;
        }

        const parsed = new URL(normalizedUrl);
        parsed.hash = '';
        return parsed.toString();
    },

    // リダイレクトレスポンス
    createRedirectResponse(path = BASE_PATH, error = null, location = ServiceWorkerDependencies.location, { shared = true } = {}) {
        return createServiceWorkerRedirectResponse({
            path,
            error,
            location,
            shared,
        });
    },

    // アップロードリクエスト判定（内部のWeb Share Targetのみ）
    isUploadRequest(request, url) {
        return request.method === 'POST' &&
            (url.pathname.endsWith('/upload') || url.pathname.includes('/upload'));
    },

    // プロフィール画像リクエスト判定
    isProfileImageRequest(request, url = null) {
        if (request.method !== 'GET') return false;
        const parsedUrl = url ?? new URL(request.url);
        // profile=true クエリパラメータがある場合のみプロフィール画像として扱う
        return parsedUrl.searchParams.get('profile') === 'true';
    },

    normalizeProfileImageUrl(url) {
        return normalizeProfilePictureUrl(url, {
            currentOrigin: ServiceWorkerDependencies.location.origin
        });
    },

    // 共有メディアデータから FormData を抽出（複数メディア対応）
    async extractMediaFromFormData(formData) {
        return extractSharedMediaFromFormData(formData);
    }
};

// =============================================================================
// IndexedDB操作クラス
// =============================================================================

class IndexedDBManager {
    constructor(dependencies = ServiceWorkerDependencies) {
        this.indexedDB = dependencies.indexedDB;
        this.console = dependencies.console;
        this.clients = dependencies.clients;
    }

    notifyUpgradeBlocked() {
        this.console.warn(
            'IndexedDB upgrade blocked; close or reload other eHagaki tabs',
        );
        void this.clients?.matchAll?.({
            type: 'window',
            includeUncontrolled: true,
        }).then((clients) => {
            clients.forEach((client) => client.postMessage?.({
                type: 'EHAGAKI_DB_UPGRADE_BLOCKED',
            }));
        }).catch((error) => {
            this.console.warn('Failed to notify clients about blocked IndexedDB upgrade', error);
        });
    }

    notifyUpgradeUnblocked() {
        void this.clients?.matchAll?.({
            type: 'window',
            includeUncontrolled: true,
        }).then((clients) => {
            clients.forEach((client) => client.postMessage?.({
                type: 'EHAGAKI_DB_UPGRADE_UNBLOCKED',
            }));
        }).catch((error) => {
            this.console.warn('Failed to notify clients about unblocked IndexedDB upgrade', error);
        });
    }

    // IndexedDB操作の共通処理
    async executeOperation(operation) {
        return await executeServiceWorkerIndexedDbOperation({
            indexedDb: this.indexedDB,
            dbName: INDEXEDDB_NAME,
            dbVersion: null,
            onUpgradeNeeded: (db, transaction, oldVersion) => {
                migrateEhagakiIndexedDb(db, transaction, oldVersion ?? 0);
            },
            onBlocked: () => this.notifyUpgradeBlocked(),
            onBlockedResolved: () => this.notifyUpgradeUnblocked(),
            operation,
        });
    }

    async putSharedMedia(record) {
        return await this.executeOperation(
            createPutSharedMediaDbOperation({
                storeName: SHARED_MEDIA_STORE_NAME,
                record,
            }),
        );
    }

    async clearSharedMedia() {
        try {
            await this.executeOperation(
                createClearSharedMediaDbOperation({
                    storeName: SHARED_MEDIA_STORE_NAME,
                    recordId: SHARED_MEDIA_RECORD_ID,
                }),
            );
        } catch (error) {
            // エラーは無視
            this.console.error('IndexedDB error:', error);
        }
    }
}

// =============================================================================
// キャッシュ管理クラス
// =============================================================================

class CacheManager {
    constructor(dependencies = ServiceWorkerDependencies) {
        this.caches = dependencies.caches;
        this.fetch = dependencies.fetch;
        this.console = dependencies.console;
        this.profileImages = new ServiceWorkerBoundedImageCache(
            this.caches, PROFILE_IMAGE_CACHE_POLICY, (url) => Boolean(Utilities.getBaseUrl(url)),
        );
        this.customEmojiImages = new ServiceWorkerBoundedImageCache(
            this.caches, CUSTOM_EMOJI_IMAGE_CACHE_POLICY, (url) => Boolean(Utilities.getCustomEmojiBaseUrl(url)),
        );
    }

    // Workbox移行前のプリキャッシュだけを削除
    async cleanupOldCaches() {
        try {
            const cacheNames = await this.caches.keys();
            const cachesToDelete = getLegacyCachesToDelete(cacheNames, {
                legacyPrecachePrefix: LEGACY_PRECACHE_PREFIX,
                legacyProfileCacheNames: LEGACY_PROFILE_CACHE_NAMES,
                legacyCustomEmojiCacheNames: LEGACY_CUSTOM_EMOJI_CACHE_NAMES,
            });
            await Promise.all(
                cachesToDelete.map((name) => this.caches.delete(name))
            );
        } catch (error) {
            this.console.error('キャッシュクリーンアップエラー:', error);
        }
    }

    // プロフィール画像キャッシュの処理
    async handleProfileImageCache(request, registerWork) {
        try {
            const baseUrl = Utilities.getBaseUrl(request.url);
            if (!baseUrl) {
                return null;
            }

            const cachedMatch = await findProfileImageCacheMatch({
                request,
                cache: { match: (key) => this.profileImages.match(key, registerWork) },
                getBaseUrl: Utilities.getBaseUrl,
                createRequest: Utilities.createCorsRequest,
            });

            if (cachedMatch?.source === 'base-cors') {
                this.console.log('プロフィール画像をキャッシュから返却（ベースURL）:', baseUrl);
                return cachedMatch.response;
            }

            if (cachedMatch?.source === 'base-no-cors') {
                this.console.log('プロフィール画像をopaqueキャッシュから返却（ベースURL）:', baseUrl);
                return cachedMatch.response;
            }

            if (cachedMatch?.source === 'original') {
                this.console.log('プロフィール画像をキャッシュから返却（元URL）:', request.url);
                return cachedMatch.response;
            }

            return null; // キャッシュにない場合はnullを返す
        } catch (error) {
            this.console.error('プロフィールキャッシュエラー:', error);
            return null;
        }
    }

    async fetchAndCacheOpaqueProfileImage(baseUrl, registerWork) {
        return await fetchAndCacheOpaqueProfileImageResponse({
            baseUrl,
            cacheStorage: { open: async () => this.profileImages },
            cacheName: PROFILE_CACHE_NAME,
            fetchRequest: (request) => this.fetch(request),
            createRequest: Utilities.createCorsRequest,
            logger: this.console,
            registerWork,
        });
    }

    // プロフィール画像をネットワークから取得してキャッシュ
    async fetchAndCacheProfileImage(request, registerWork) {
        return await fetchAndCacheProfileImageResponse({
            request,
            isOnline: ServiceWorkerDependencies.navigator?.onLine,
            normalizeProfileImageUrl: Utilities.normalizeProfileImageUrl,
            getBaseUrl: Utilities.getBaseUrl,
            createRequest: Utilities.createCorsRequest,
            fetchRequest: (targetRequest) => this.fetch(targetRequest),
            cacheStorage: { open: async () => this.profileImages },
            cacheName: PROFILE_CACHE_NAME,
            fetchOpaqueProfileImage: (baseUrl) => this.fetchAndCacheOpaqueProfileImage(baseUrl, registerWork),
            logger: this.console,
            registerWork,
        });
    }

    async handleCustomEmojiImageRequest(request, registerWork) {
        try {
            return await resolveCustomEmojiImageRequestResponse({
                request,
                cache: { match: (key) => this.customEmojiImages.match(key, registerWork) },
                getBaseUrl: Utilities.getCustomEmojiBaseUrl,
                createRequest: Utilities.createCorsRequest,
                fetchRequest: (targetRequest) => this.fetch(targetRequest),
            });
        } catch (error) {
            this.console.warn('カスタム絵文字キャッシュ取得に失敗:', error);
        }

        return this.fetch(request);
    }

    async cacheOpaqueCustomEmojiImage(cache, baseUrl) {
        return await cacheOpaqueCustomEmojiImage({
            cache,
            baseUrl,
            fetchRequest: (request) => this.fetch(request),
            createRequest: Utilities.createCorsRequest,
        });
    }

    async cacheCustomEmojiImages(urls) {
        return await cacheCustomEmojiImagesBatch({
            urls,
            cacheStorage: { open: async () => this.customEmojiImages },
            cacheName: CUSTOM_EMOJI_CACHE_NAME,
            fetchRequest: (request) => this.fetch(request),
            createRequest: Utilities.createCorsRequest,
            getBaseUrl: Utilities.getCustomEmojiBaseUrl,
            maxImageBytes: CUSTOM_EMOJI_IMAGE_CACHE_POLICY.maxImageBytes,
            cacheOpaqueImage: (cache, baseUrl) => this.cacheOpaqueCustomEmojiImage(cache, baseUrl),
            logger: this.console,
        });
    }

    // プロフィール画像キャッシュをクリア
    async clearProfileCache() {
        return await clearServiceWorkerProfileCache({
            cacheStorage: { delete: () => this.profileImages.clear() },
            cacheName: PROFILE_CACHE_NAME,
            logger: this.console,
        });
    }

    // 重複プロフィール画像キャッシュのクリーンアップ
    async cleanupDuplicateProfileCache() {
        return await cleanupServiceWorkerDuplicateProfileCache({
            cacheStorage: { open: async () => this.profileImages },
            cacheName: PROFILE_CACHE_NAME,
            logger: this.console,
            getBaseUrl: Utilities.getBaseUrl,
        });
    }
}

// =============================================================================
// クライアント管理クラス
// =============================================================================

class ClientManager {
    constructor(dependencies = ServiceWorkerDependencies) {
        this.clients = dependencies.clients;
        this.console = dependencies.console;
        this.location = dependencies.location;
        this.setTimeout = dependencies.setTimeout;
    }

    // クライアントリダイレクト
    async redirectClient() {
        return await redirectToAvailableSharedClient({
            clientSet: this.clients,
            focusAndNotifyClient: (client) => this.focusAndNotifyClient(client),
            openNewClient: () => this.openNewClient(),
            logger: this.console,
            createErrorRedirectResponse: () =>
                Utilities.createRedirectResponse(undefined, 'client-error', this.location),
        });
    }

    // 新しいクライアントウィンドウを開いて共有データを渡す
    async openNewClient() {
        const sharedCache = ServiceWorkerState.getSharedMediaCache();

        return await openNewSharedClientWindow({
            sharedCache,
            persistSharedMedia: async (cache) => {
                const indexedDBManager = new IndexedDBManager();
                await this.persistSharedMediaToIndexedDB(cache, indexedDBManager);
            },
            logger: this.console,
            basePath: BASE_PATH,
            origin: this.location.origin,
            openWindow: (url) => this.clients.openWindow(url),
            createRedirectResponse: () => Utilities.createRedirectResponse(),
        });
    }

    // 既存クライアント通知の改善
    async focusAndNotifyClient(client) {
        const sharedCache = ServiceWorkerState.getSharedMediaCache();

        return await focusAndNotifySharedClient({
            client,
            sharedCache,
            persistSharedMedia: async (cache) => {
                const indexedDBManager = new IndexedDBManager();
                await this.persistSharedMediaToIndexedDB(cache, indexedDBManager);
            },
            logger: this.console,
            createRedirectResponse: () => Utilities.createRedirectResponse(),
        });
    }

    // IndexedDBに共有メディアデータを永続化（複数メディア対応、サイズ上限付き）
    async persistSharedMediaToIndexedDB(sharedData, indexedDBManager) {
        await persistSharedMediaIndexedDbRecord({
            sharedData,
            indexedDBManager,
            maxFileSize: MAX_INDEXEDDB_FILE_SIZE,
            recordId: SHARED_MEDIA_RECORD_ID,
            schemaVersion: SHARED_MEDIA_SCHEMA_VERSION,
        });
    }
}

// =============================================================================
// メッセージ処理クラス
// =============================================================================

class MessageHandler {
    constructor(indexedDBManager = new IndexedDBManager(), dependencies = ServiceWorkerDependencies) {
        this.indexedDBManager = indexedDBManager;
        this.console = dependencies.console;
    }

    postSharedMediaResponse(event, { fallbackRequired = false, clearAfterSend = false } = {}) {
        const sharedCache = ServiceWorkerState.getSharedMediaCache();

        return postServiceWorkerSharedMediaResponse({
            event,
            sharedMedia: sharedCache,
            fallbackRequired,
            clearAfterSend,
            clearSharedMediaCache: () => ServiceWorkerState.clearSharedMediaCache(),
            clearPersistedSharedMedia: () => this.indexedDBManager.clearSharedMedia(),
        });
    }

    // 共有メディアリクエスト応答
    respondSharedMedia(event) {
        this.postSharedMediaResponse(event);
    }

    // 強制的な共有メディア取得リクエスト（フォールバック用）
    respondSharedMediaForce(event) {
        const sharedCache = ServiceWorkerState.getSharedMediaCache();

        // キャッシュがない場合でもIndexedDBから取得を試みる
        if (!sharedCache) {
            this.console.log('SW: No shared cache, client should try IndexedDB fallback');
        }

        this.postSharedMediaResponse(event, {
            fallbackRequired: !sharedCache,
        });

        // 強制取得ではメディア送信後もキャッシュをクリアしない
        // （複数回の取得試行に対応）
    }

    acknowledgeSharedMedia(event) {
        const shareId = event.data?.shareId;
        const sharedCache = ServiceWorkerState.getSharedMediaCache();
        const cleared = !!shareId && (!sharedCache || sharedCache.shareId === shareId);

        if (cleared) {
            ServiceWorkerState.clearSharedMediaCache();
        }

        event.ports?.[0]?.postMessage({ data: { cleared } });
    }
}

// =============================================================================
// リクエストハンドラークラス
// =============================================================================

class RequestHandler {
    constructor(
        cacheManager = new CacheManager(),
        clientManager = new ClientManager(),
        indexedDBManager = new IndexedDBManager(),
        dependencies = ServiceWorkerDependencies
    ) {
        this.cacheManager = cacheManager;
        this.clientManager = clientManager;
        this.indexedDBManager = indexedDBManager;
        this.console = dependencies.console;
        this.location = dependencies.location;
    }

    // アップロードリクエスト処理
    async handleUploadRequest(request) {
        return await processServiceWorkerUploadRequest({
            request,
            location: this.location,
            logger: this.console,
            extractMediaFromFormData: (formData) => Utilities.extractMediaFromFormData(formData),
            redirectClient: () => this.clientManager.redirectClient(),
            createRedirectResponse: Utilities.createRedirectResponse,
            setSharedMediaCache: (sharedMedia) =>
                ServiceWorkerState.setSharedMediaCache(sharedMedia),
            summarizeExtractedData: summarizeExtractedSharedMedia,
        });
    }

    // プロフィール画像リクエスト処理
    async handleProfileImageRequest(request, registerWork) {
        return await processServiceWorkerProfileImageRequest({
            request,
            logger: this.console,
            normalizeProfileImageUrl: Utilities.normalizeProfileImageUrl,
            handleProfileImageCache: (profileRequest) =>
                this.cacheManager.handleProfileImageCache(profileRequest, registerWork),
            fetchAndCacheProfileImage: (profileRequest) =>
                this.cacheManager.fetchAndCacheProfileImage(profileRequest, registerWork),
            createTransparentImageResponse: Utilities.createTransparentImageResponse,
        });
    }
}

// =============================================================================
// メインのサービスワーカークラス
// =============================================================================

// fetch のルート判定はここで 1 回だけ組み立て、リスナーで解決したルートを handleFetch に渡す。
const resolveFetchRoute = createServiceWorkerFetchRouteResolver({
    currentOrigin: ServiceWorkerDependencies.location.origin,
    isUploadRequest: Utilities.isUploadRequest,
    isProfileImageRequest: Utilities.isProfileImageRequest,
    isUploadMediaImageRequest: (request, url) =>
        request.method === 'GET' && request.destination === 'image'
        && isUploadMediaImageProxyUrl(url, ServiceWorkerDependencies.location.origin, BASE_PATH),
    isChannelImageRequest: (request, url) =>
        request.method === 'GET'
        && isChannelImageProxyUrl(
            url,
            ServiceWorkerDependencies.location.origin,
            BASE_PATH,
        ),
});

class ServiceWorkerCore {
    constructor() {
        this.cacheManager = new CacheManager();
        this.indexedDBManager = new IndexedDBManager();
        this.databaseUpgradeController = createEhagakiDbUpgradeController({
            indexedDb: ServiceWorkerDependencies.indexedDB,
            clients: ServiceWorkerDependencies.clients,
            onBlocked: () => this.indexedDBManager.notifyUpgradeBlocked(),
            onBlockedResolved: () => this.indexedDBManager.notifyUpgradeUnblocked(),
        });
        this.clientManager = new ClientManager();
        this.messageHandler = new MessageHandler(this.indexedDBManager);
        this.requestHandler = new RequestHandler(
            this.cacheManager,
            this.clientManager,
            this.indexedDBManager
        );
        this.channelImageMetaRepository = new ServiceWorkerChannelImageMetaRepository(
            ServiceWorkerDependencies.indexedDB,
            INDEXEDDB_NAME,
            null,
            (db, transaction, oldVersion) => migrateEhagakiIndexedDb(
                db,
                transaction,
                oldVersion ?? 0,
            ),
            () => this.indexedDBManager.notifyUpgradeBlocked(),
            () => this.indexedDBManager.notifyUpgradeUnblocked(),
        );
        this.channelImageCacheController = new ChannelImageCacheController({
            cacheStorage: ServiceWorkerDependencies.caches,
            fetchRequest: (request) => ServiceWorkerDependencies.fetch(request),
            repository: this.channelImageMetaRepository,
            currentOrigin: ServiceWorkerDependencies.location.origin,
            basePath: BASE_PATH,
            logger: ServiceWorkerDependencies.console,
            lazyReconcileOnFetch: true,
        });
        this.uploadMediaImageCacheController = new UploadMediaImageCacheController({
            cacheStorage: ServiceWorkerDependencies.caches,
            fetchRequest: (request) => ServiceWorkerDependencies.fetch(request),
            currentOrigin: ServiceWorkerDependencies.location.origin,
            basePath: BASE_PATH,
        });
        this.reconcileDeferredCaches = createDeferredCacheReconciler({
            reconcilers: [
                { name: 'profileImages', reconcile: () => this.cacheManager.profileImages.reconcile() },
                { name: 'customEmojiImages', reconcile: () => this.cacheManager.customEmojiImages.reconcile() },
                { name: 'uploadMediaImages', reconcile: () => this.uploadMediaImageCacheController.ensureReconciled() },
                { name: 'channelImages', reconcile: () => this.channelImageCacheController.ensureReconciled() },
            ],
            logger: ServiceWorkerDependencies.console,
        });
    }

    // インストールイベント処理
    async handleInstall(event) {
        await processServiceWorkerInstall({
            logger: ServiceWorkerDependencies.console,
            version: SW_VERSION,
            installPrecache: () => installServiceWorkerPrecache({
                controller: precacheController,
                cacheStorage: ServiceWorkerDependencies.caches,
                event,
            }),
        });
    }

    // アクティベートイベント処理
    async handleActivate(event) {
        const timings = [];
        const startedAt = Date.now();
        // Cache reconciliation and the DB schema upgrade run outside activate so
        // the reload after an accepted update is not held. Pages request both
        // after load; each runs inside that message event's waitUntil.
        // Failures must not prevent the version switch or claim.
        await processServiceWorkerActivate({
            logger: ServiceWorkerDependencies.console,
            version: SW_VERSION,
            cleanupOldCaches: async () => {
                try {
                    await precacheController.activate(event);
                } finally {
                    await this.cacheManager.cleanupOldCaches();
                }
            },
            claimClients: () => ServiceWorkerDependencies.clients.claim(),
            onStepSettled: (timing) => timings.push(timing),
        });
        ServiceWorkerDependencies.console.log('SW activate steps', { startedAt, endedAt: Date.now(), timings });
    }

    // route と url は fetch リスナーが resolveFetchRoute で解決したもの（判定し直さない）
    async handleFetch(event, route, url) {
        const registerWork = (work) => event.waitUntil(work);

        logServiceWorkerFetchRoute({
            route,
            url,
            requestUrl: event.request.url,
            currentOrigin: ServiceWorkerDependencies.location.origin,
            logger: ServiceWorkerDependencies.console,
        });

        return await dispatchServiceWorkerFetchRoute({
            route,
            uploadHandler: () => this.requestHandler.handleUploadRequest(event.request),
            uploadMediaImageHandler: () => this.uploadMediaImageCacheController.handle(event),
            profileImageHandler: () => this.requestHandler.handleProfileImageRequest(event.request, registerWork),
            channelImageHandler: () => this.channelImageCacheController.handle(event),
            customEmojiImageHandler: () => this.cacheManager.handleCustomEmojiImageRequest(event.request, registerWork),
        });
    }

    // メッセージイベント処理
    async handleMessage(event) {
        if (event.data?.type === EHAGAKI_DB_CAPABILITY_REPORT || event.data?.type === EHAGAKI_DB_UPGRADE_REQUEST) {
            // The message listener passes this to event.waitUntil, so the worker
            // stays alive until a requested upgrade settles.
            try {
                await this.databaseUpgradeController.handleClientMessage(event);
            } catch (error) {
                ServiceWorkerDependencies.console.error('IndexedDB upgrade failed:', error);
            }
            return;
        }
        if ([UPLOAD_MEDIA_IMAGE_SUPPORT_MESSAGE, UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE].includes(event.data?.type)) {
            // These messages are available only to controlled, same-origin page clients.
            let trusted = false;
            try { trusted = new URL(event.source?.url).origin === ServiceWorkerDependencies.location.origin; } catch {}
            if (!trusted || !event.ports?.[0]) return;
            const success = event.data.type === UPLOAD_MEDIA_IMAGE_SUPPORT_MESSAGE
                ? true
                : Array.isArray(event.data.urls)
                    && event.data.urls.every((url) => typeof url === 'string')
                    && await this.uploadMediaImageCacheController.evict(event.data.urls);
            event.ports[0].postMessage({ version: UPLOAD_MEDIA_IMAGE_CACHE_VERSION, supported: true, success });
            return;
        }
        if (event.data?.type === SW_RECONCILE_CACHES_MESSAGE) {
            // Same trust rule as the upload media messages above. The message
            // listener runs this inside event.waitUntil, so the worker stays
            // alive until the reconciliation settles.
            let trusted = false;
            try { trusted = new URL(event.source?.url).origin === ServiceWorkerDependencies.location.origin; } catch {}
            if (!trusted) return;
            const ok = await this.reconcileDeferredCaches();
            event.ports?.[0]?.postMessage?.({ ok });
            return;
        }
        await processServiceWorkerMessageEvent({
            event,
            version: SW_VERSION,
            skipWaiting: () => self.skipWaiting(),
            logger: ServiceWorkerDependencies.console,
            messageHandler: this.messageHandler,
            cacheManager: this.cacheManager,
        });
    }
}

// =============================================================================
// サービスワーカーのセットアップとイベントリスナー
// =============================================================================

const serviceWorkerCore = new ServiceWorkerCore();

registerServiceWorkerEventListeners({
    serviceWorkerGlobal: self,
    installListener: createInstallEventListener((event) =>
        serviceWorkerCore.handleInstall(event),
    ),
    activateListener: createActivateEventListener((event) =>
        serviceWorkerCore.handleActivate(event),
    ),
    fetchListener: createFetchEventListener({
        handleFetch: (event, route, url) => serviceWorkerCore.handleFetch(event, route, url),
        resolveRoute: resolveFetchRoute,
    }),
    messageListener: createMessageEventListener((event) =>
        serviceWorkerCore.handleMessage(event),
    ),
});

// テスト用エクスポート（実際のService Workerでは使用されない）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ServiceWorkerCore,
        ServiceWorkerState,
        ServiceWorkerDependencies,
        Utilities,
        IndexedDBManager,
        CacheManager,
        ClientManager,
        MessageHandler,
        RequestHandler,
        SW_VERSION,
        RUNTIME_LARGE_ASSET_CACHE_NAME,
        CUSTOM_EMOJI_CACHE_NAME,
        PROFILE_CACHE_NAME,
        INDEXEDDB_NAME,
        INDEXEDDB_VERSION,
        SHARED_MEDIA_STORE_NAME,
        SHARED_MEDIA_RECORD_ID
    };
}
