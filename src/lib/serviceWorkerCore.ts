import type { PrecacheController } from 'workbox-precaching';
import {
    getProfilePictureCacheKeyUrl,
    normalizeProfilePictureUrl,
} from './profilePictureUrlUtils';
import { getLegacyCachesToDelete } from './swCacheUtils';
import {
    focusAndNotifySharedClient,
    openNewSharedClientWindow,
    redirectToAvailableSharedClient,
} from './swClientUtils';
import {
    cacheCustomEmojiImagesBatch,
    cacheOpaqueCustomEmojiImage,
} from './swCustomEmojiCacheUtils';
import { resolveCustomEmojiImageRequestResponse } from './swCustomEmojiRequestUtils';
import { dispatchServiceWorkerFetchRoute } from './swFetchDispatchUtils';
import { logServiceWorkerFetchRoute } from './swFetchRouteLogUtils';
import {
    processServiceWorkerActivate,
    processServiceWorkerInstall,
    type ServiceWorkerActivateStepTiming,
} from './swLifecycleUtils';
import {
    SW_RECONCILE_CACHES_MESSAGE,
    createDeferredCacheReconciler,
} from './swDeferredCacheMaintenance';
import { processServiceWorkerMessageEvent } from './swMessageDispatchUtils';
import {
    createServiceWorkerFetchRouteResolver,
    type ResolveServiceWorkerFetchRouteParams,
    type ServiceWorkerFetchRouteName,
} from './swRoutingUtils';
import { UploadMediaImageCacheController } from './swUploadMediaImageCacheUtils';
import {
    ServiceWorkerBoundedImageCache,
    type RegisterImageCacheWork,
} from './swBoundedImageCache';
import {
    CUSTOM_EMOJI_IMAGE_CACHE_POLICY,
    PROFILE_IMAGE_CACHE_POLICY,
} from './swImageCachePolicy';
import { isUploadMediaImageProxyUrl } from './uploadMediaImageUrl';
import {
    UPLOAD_MEDIA_IMAGE_CACHE_VERSION,
    UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE,
    UPLOAD_MEDIA_IMAGE_SUPPORT_MESSAGE,
} from './uploadMediaImageCachePolicy';
import {
    ChannelImageCacheController,
    isChannelImageProxyUrl,
    type ChannelImageFetchEventLike,
} from './swChannelImageCacheUtils';
import { ServiceWorkerChannelImageMetaRepository } from './swChannelImageMetaRepository';
import {
    processServiceWorkerUploadRequest,
    summarizeExtractedSharedMedia,
} from './swUploadRequestUtils';
import { processServiceWorkerProfileImageRequest } from './swProfileImageRequestUtils';
import { findProfileImageCacheMatch } from './swProfileImageCacheUtils';
import {
    fetchAndCacheOpaqueProfileImageResponse,
    fetchAndCacheProfileImageResponse,
    type ProfileImageResponseLike,
} from './swProfileImageFetchUtils';
import {
    cleanupServiceWorkerDuplicateProfileCache,
    clearServiceWorkerProfileCache,
} from './swProfileCacheActionUtils';
import {
    EHAGAKI_DB_NAME,
    EHAGAKI_DB_NATIVE_VERSION,
} from './storage/ehagakiDbConstants';
import { migrateEhagakiIndexedDb } from './storage/ehagakiDbMigration';
import {
    EHAGAKI_DB_CAPABILITY_REPORT,
    EHAGAKI_DB_UPGRADE_REQUEST,
    createEhagakiDbUpgradeController,
} from './storage/ehagakiDbUpgradeController';
import {
    createClearSharedMediaDbOperation,
    createPutSharedMediaDbOperation,
    executeServiceWorkerIndexedDbOperation,
    type IndexedDbOpenLike,
    type IndexedDbOperation,
    type SharedMediaStoreOperationDbLike,
} from './swIndexedDbOperationUtils';
import {
    postServiceWorkerSharedMediaResponse,
    type SharedMediaResponseEvent,
} from './swSharedMediaResponseUtils';
import {
    persistSharedMediaIndexedDbRecord,
    type SharedMediaInput,
} from './swSharedMediaPersistence';
import {
    createCorsRequest,
    createServiceWorkerRedirectResponse,
    createTransparentImageResponse,
    extractSharedMediaFromFormData,
} from './swUtilities';
import { installServiceWorkerPrecache } from './swPrecacheInstall';
import type { ServiceWorkerActionEvent } from './swMessageHandlerFactories';
import type { ServiceWorkerMessageEvent } from './swMessageDispatchUtils';

export const SW_VERSION = '1.36.0';
export const LEGACY_PRECACHE_PREFIX = 'ehagaki-cache-';
export const PROFILE_CACHE_NAME = PROFILE_IMAGE_CACHE_POLICY.bodyName;
export const LEGACY_PROFILE_CACHE_NAMES = ['ehagaki-profile-images'];
export const CUSTOM_EMOJI_CACHE_NAME = CUSTOM_EMOJI_IMAGE_CACHE_POLICY.bodyName;
export const LEGACY_CUSTOM_EMOJI_CACHE_NAMES = [
    'ehagaki-custom-emoji-images-v2',
    'ehagaki-custom-emoji-images',
];
export const RUNTIME_LARGE_ASSET_CACHE_NAME = 'ehagaki-runtime-large-assets';
export const INDEXEDDB_NAME = EHAGAKI_DB_NAME;
export const EHAGAKI_DB_OPEN_VERSION = EHAGAKI_DB_NATIVE_VERSION;
export const INDEXEDDB_VERSION = EHAGAKI_DB_OPEN_VERSION;
export const SHARED_MEDIA_STORE_NAME = 'sharedMedia';
export const SHARED_MEDIA_RECORD_ID = 'latest';
export const SHARED_MEDIA_SCHEMA_VERSION = 1;
export const MAX_INDEXEDDB_FILE_SIZE = 100 * 1024 * 1024;

export interface ServiceWorkerClientLike {
    id: string;
    url?: string;
    focus?: () => Promise<void> | void;
    postMessage?: (message: unknown) => void;
}

export interface ServiceWorkerClientsLike {
    matchAll: (options: {
        type: 'window';
        includeUncontrolled: true;
    }) => Promise<ServiceWorkerClientLike[]>;
    claim: () => Promise<void>;
    openWindow: (url: string) => Promise<unknown>;
}

export interface ServiceWorkerPrecacheController {
    getURLsToCacheKeys: PrecacheController['getURLsToCacheKeys'];
    getIntegrityForCacheKey: PrecacheController['getIntegrityForCacheKey'];
    activate: (event: unknown) => Promise<unknown>;
    strategy: Pick<PrecacheController['strategy'], 'cacheName' | 'handleAll'>;
}

export interface ServiceWorkerCoreDependencies {
    caches: CacheStorage;
    indexedDB: IDBFactory;
    clients: ServiceWorkerClientsLike;
    fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
    console: Pick<Console, 'log' | 'warn' | 'error'>;
    location: Pick<Location, 'origin'> & { pathname?: string };
    navigator?: Pick<Navigator, 'onLine'>;
    skipWaiting: () => void | Promise<void>;
    precacheController: ServiceWorkerPrecacheController;
}

export interface ServiceWorkerLifecycleEvent {
    waitUntil?: (promise: Promise<unknown>) => void;
}

export type ServiceWorkerFetchEvent = ChannelImageFetchEventLike;

export type ServiceWorkerCoreActionEvent = ServiceWorkerActionEvent & SharedMediaResponseEvent;

export type ServiceWorkerCoreMessageEvent = Omit<ServiceWorkerMessageEvent, 'data'> & {
    data?: {
        type?: string;
        action?: string;
        urls?: unknown;
        shareId?: string;
        requestId?: string;
        supportedNativeVersion?: number;
    } | null;
    source?: {
        id?: string;
        url?: string;
        postMessage: (message: unknown) => void;
    } | null;
    waitUntil?: (promise: Promise<unknown>) => void;
};

export interface ServiceWorkerFetchRouteMatchers {
    isUploadRequest: ResolveServiceWorkerFetchRouteParams['isUploadRequest'];
    isProfileImageRequest: ResolveServiceWorkerFetchRouteParams['isProfileImageRequest'];
    isUploadMediaImageRequest: NonNullable<ResolveServiceWorkerFetchRouteParams['isUploadMediaImageRequest']>;
    isChannelImageRequest: NonNullable<ResolveServiceWorkerFetchRouteParams['isChannelImageRequest']>;
}

export function calculateServiceWorkerBasePath(pathname = '/'): string {
    const pathParts = pathname.split('/').filter((part) => part && part !== 'sw.js');
    return pathParts.length > 0 ? '/' + pathParts.join('/') + '/' : '/';
}

export function isServiceWorkerUploadRequest(request: Request, url: URL): boolean {
    return request.method === 'POST'
        && (url.pathname.endsWith('/upload') || url.pathname.includes('/upload'));
}

export function isServiceWorkerProfileImageRequest(request: Request, url?: URL): boolean {
    if (request.method !== 'GET') return false;
    const parsedUrl = url ?? new URL(request.url);
    return parsedUrl.searchParams.get('profile') === 'true';
}

export function createServiceWorkerFetchRouteMatchers(
    currentOrigin: string,
    basePath: string,
): ServiceWorkerFetchRouteMatchers {
    return {
        isUploadRequest: isServiceWorkerUploadRequest,
        isProfileImageRequest: isServiceWorkerProfileImageRequest,
        isUploadMediaImageRequest: (request, requestUrl) =>
            request.method === 'GET'
            && request.destination === 'image'
            && isUploadMediaImageProxyUrl(requestUrl, currentOrigin, basePath),
        isChannelImageRequest: (request, requestUrl) =>
            request.method === 'GET'
            && isChannelImageProxyUrl(requestUrl, currentOrigin, basePath),
    };
}

function asCacheStorageWithPut(cache: ServiceWorkerBoundedImageCache) {
    return {
        open: async () => ({
            match: (request: Request) => cache.match(request),
            put: (request: Request, response: unknown) =>
                cache.put(request, response as Response),
        }),
    };
}

export function createServiceWorkerCore(deps: ServiceWorkerCoreDependencies) {
    const basePath = calculateServiceWorkerBasePath(deps.location.pathname ?? '/');
    const fetchRouteMatchers = createServiceWorkerFetchRouteMatchers(
        deps.location.origin,
        basePath,
    );
    // The fetch listener resolves the route once with this and passes it to handleFetch.
    const resolveFetchRoute = createServiceWorkerFetchRouteResolver({
        currentOrigin: deps.location.origin,
        ...fetchRouteMatchers,
    });

    const state = {
        sharedMediaCache: null as SharedMediaInput | null,

        getSharedMediaCache() {
            return this.sharedMediaCache;
        },

        setSharedMediaCache(data: SharedMediaInput) {
            this.sharedMediaCache = data;
        },

        clearSharedMediaCache() {
            this.sharedMediaCache = null;
        },
    };

    const utilities = {
        createTransparentImageResponse(statusCode = 200) {
            return createTransparentImageResponse(statusCode);
        },

        createCorsRequest(url: string, options: RequestInit = {}) {
            return createCorsRequest(url, options);
        },

        getBaseUrl(url: string) {
            return getProfilePictureCacheKeyUrl(url, {
                currentOrigin: deps.location.origin,
            });
        },

        getCustomEmojiBaseUrl(url: string) {
            const normalizedUrl = normalizeProfilePictureUrl(url, {
                currentOrigin: deps.location.origin,
            });
            if (!normalizedUrl) {
                return null;
            }

            const parsed = new URL(normalizedUrl);
            parsed.hash = '';
            return parsed.toString();
        },

        createRedirectResponse(
            path = basePath,
            error: string | null = null,
            location: Pick<Location, 'origin'> = deps.location,
            { shared = true }: { shared?: boolean } = {},
        ) {
            return createServiceWorkerRedirectResponse({
                path,
                error,
                location,
                shared,
            });
        },

        normalizeProfileImageUrl(url: string) {
            return normalizeProfilePictureUrl(url, {
                currentOrigin: deps.location.origin,
            });
        },

        async extractMediaFromFormData(formData: FormData) {
            return extractSharedMediaFromFormData(formData);
        },
    };

    class IndexedDBManager {
        readonly indexedDB = deps.indexedDB;
        readonly console = deps.console;
        readonly clients = deps.clients;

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

        async executeOperation(operation: IndexedDbOperation<SharedMediaStoreOperationDbLike>) {
            return await executeServiceWorkerIndexedDbOperation({
                indexedDb: this.indexedDB as unknown as IndexedDbOpenLike<SharedMediaStoreOperationDbLike>,
                dbName: INDEXEDDB_NAME,
                dbVersion: null,
                onUpgradeNeeded: (db, transaction, oldVersion) => {
                    migrateEhagakiIndexedDb(
                        db as unknown as IDBDatabase,
                        transaction as IDBTransaction | null | undefined,
                        oldVersion ?? 0,
                    );
                },
                onBlocked: () => this.notifyUpgradeBlocked(),
                onBlockedResolved: () => this.notifyUpgradeUnblocked(),
                operation,
            });
        }

        async putSharedMedia(record: unknown) {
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
                this.console.error('IndexedDB error:', error);
            }
        }
    }

    class CacheManager {
        readonly caches = deps.caches;
        readonly fetch = deps.fetch;
        readonly console = deps.console;
        readonly profileImages = new ServiceWorkerBoundedImageCache(
            this.caches,
            PROFILE_IMAGE_CACHE_POLICY,
            (url) => Boolean(utilities.getBaseUrl(url)),
        );
        readonly customEmojiImages = new ServiceWorkerBoundedImageCache(
            this.caches,
            CUSTOM_EMOJI_IMAGE_CACHE_POLICY,
            (url) => Boolean(utilities.getCustomEmojiBaseUrl(url)),
        );

        async cleanupOldCaches() {
            try {
                const cacheNames = await this.caches.keys();
                const cachesToDelete = getLegacyCachesToDelete(cacheNames, {
                    legacyPrecachePrefix: LEGACY_PRECACHE_PREFIX,
                    legacyProfileCacheNames: LEGACY_PROFILE_CACHE_NAMES,
                    legacyCustomEmojiCacheNames: LEGACY_CUSTOM_EMOJI_CACHE_NAMES,
                });
                await Promise.all(
                    cachesToDelete.map((name) => this.caches.delete(name)),
                );
            } catch (error) {
                this.console.error('キャッシュクリーンアップエラー:', error);
            }
        }

        async handleProfileImageCache(request: Request, registerWork?: RegisterImageCacheWork) {
            try {
                const baseUrl = utilities.getBaseUrl(request.url);
                if (!baseUrl) {
                    return null;
                }

                const cachedMatch = await findProfileImageCacheMatch({
                    request,
                    cache: { match: (key) => this.profileImages.match(key, registerWork) },
                    getBaseUrl: utilities.getBaseUrl,
                    createRequest: utilities.createCorsRequest,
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

                return null;
            } catch (error) {
                this.console.error('プロフィールキャッシュエラー:', error);
                return null;
            }
        }

        async fetchAndCacheOpaqueProfileImage(baseUrl: string, registerWork?: RegisterImageCacheWork) {
            return await fetchAndCacheOpaqueProfileImageResponse({
                baseUrl,
                cacheStorage: asCacheStorageWithPut(this.profileImages),
                cacheName: PROFILE_CACHE_NAME,
                fetchRequest: (request) => this.fetch(request),
                createRequest: utilities.createCorsRequest,
                logger: this.console,
                registerWork,
            });
        }

        async fetchAndCacheProfileImage(request: Request, registerWork?: RegisterImageCacheWork) {
            return await fetchAndCacheProfileImageResponse({
                request,
                isOnline: deps.navigator?.onLine,
                normalizeProfileImageUrl: utilities.normalizeProfileImageUrl,
                getBaseUrl: utilities.getBaseUrl,
                createRequest: utilities.createCorsRequest,
                fetchRequest: (targetRequest) => this.fetch(targetRequest),
                cacheStorage: asCacheStorageWithPut(this.profileImages),
                cacheName: PROFILE_CACHE_NAME,
                fetchOpaqueProfileImage: (baseUrl) =>
                    this.fetchAndCacheOpaqueProfileImage(baseUrl, registerWork),
                logger: this.console,
                registerWork,
            });
        }

        async handleCustomEmojiImageRequest(request: Request, registerWork?: RegisterImageCacheWork) {
            try {
                return await resolveCustomEmojiImageRequestResponse({
                    request,
                    cache: { match: (key) => this.customEmojiImages.match(key, registerWork) },
                    getBaseUrl: utilities.getCustomEmojiBaseUrl,
                    createRequest: utilities.createCorsRequest,
                    fetchRequest: (targetRequest) => this.fetch(targetRequest),
                });
            } catch (error) {
                this.console.warn('カスタム絵文字キャッシュ取得に失敗:', error);
            }

            return this.fetch(request);
        }

        async cacheOpaqueCustomEmojiImage(
            cache: { put: (request: Request, response: unknown) => Promise<void> },
            baseUrl: string,
        ) {
            return await cacheOpaqueCustomEmojiImage({
                cache,
                baseUrl,
                fetchRequest: (request) => this.fetch(request),
                createRequest: utilities.createCorsRequest,
            });
        }

        async cacheCustomEmojiImages(urls: string[] | undefined) {
            return await cacheCustomEmojiImagesBatch({
                urls,
                cacheStorage: asCacheStorageWithPut(this.customEmojiImages),
                cacheName: CUSTOM_EMOJI_CACHE_NAME,
                fetchRequest: (request) => this.fetch(request),
                createRequest: utilities.createCorsRequest,
                getBaseUrl: utilities.getCustomEmojiBaseUrl,
                maxImageBytes: CUSTOM_EMOJI_IMAGE_CACHE_POLICY.maxImageBytes,
                cacheOpaqueImage: (cache, baseUrl) => this.cacheOpaqueCustomEmojiImage(cache, baseUrl),
                logger: this.console,
            });
        }

        async clearProfileCache() {
            return await clearServiceWorkerProfileCache({
                cacheStorage: { delete: () => this.profileImages.clear() },
                cacheName: PROFILE_CACHE_NAME,
                logger: this.console,
            });
        }

        async cleanupDuplicateProfileCache() {
            return await cleanupServiceWorkerDuplicateProfileCache({
                cacheStorage: { open: async () => this.profileImages },
                cacheName: PROFILE_CACHE_NAME,
                logger: this.console,
                getBaseUrl: utilities.getBaseUrl,
            });
        }
    }

    class ClientManager {
        readonly clients = deps.clients;
        readonly console = deps.console;
        readonly location = deps.location;

        constructor(private readonly dbManager: IndexedDBManager) {}

        async redirectClient() {
            return await redirectToAvailableSharedClient({
                clientSet: this.clients,
                focusAndNotifyClient: (client) => this.focusAndNotifyClient(client),
                openNewClient: () => this.openNewClient(),
                logger: this.console,
                createErrorRedirectResponse: () =>
                    utilities.createRedirectResponse(undefined, 'client-error', this.location),
            });
        }

        async openNewClient() {
            const sharedCache = state.getSharedMediaCache();

            return await openNewSharedClientWindow({
                sharedCache,
                persistSharedMedia: async (cache) => {
                    await this.persistSharedMediaToIndexedDB(cache, this.dbManager);
                },
                logger: this.console,
                basePath,
                origin: this.location.origin,
                openWindow: (url) => this.clients.openWindow(url),
                createRedirectResponse: () => utilities.createRedirectResponse(),
            });
        }

        async focusAndNotifyClient(client: ServiceWorkerClientLike) {
            const sharedCache = state.getSharedMediaCache();

            return await focusAndNotifySharedClient({
                client,
                sharedCache,
                persistSharedMedia: async (cache) => {
                    await this.persistSharedMediaToIndexedDB(cache, this.dbManager);
                },
                logger: this.console,
                createRedirectResponse: () => utilities.createRedirectResponse(),
            });
        }

        async persistSharedMediaToIndexedDB(
            sharedData: SharedMediaInput,
            dbManager: IndexedDBManager,
        ) {
            await persistSharedMediaIndexedDbRecord({
                sharedData,
                indexedDBManager: dbManager,
                maxFileSize: MAX_INDEXEDDB_FILE_SIZE,
                recordId: SHARED_MEDIA_RECORD_ID,
                schemaVersion: SHARED_MEDIA_SCHEMA_VERSION,
            });
        }
    }

    class MessageHandler {
        readonly console = deps.console;

        constructor(readonly indexedDBManager: IndexedDBManager) {}

        postSharedMediaResponse(
            event: ServiceWorkerCoreActionEvent,
            { fallbackRequired = false, clearAfterSend = false } = {},
        ) {
            const sharedCache = state.getSharedMediaCache();

            return postServiceWorkerSharedMediaResponse({
                event,
                sharedMedia: sharedCache,
                fallbackRequired,
                clearAfterSend,
                clearSharedMediaCache: () => state.clearSharedMediaCache(),
                clearPersistedSharedMedia: () => this.indexedDBManager.clearSharedMedia(),
            });
        }

        respondSharedMedia(event: ServiceWorkerCoreActionEvent) {
            this.postSharedMediaResponse(event);
        }

        respondSharedMediaForce(event: ServiceWorkerCoreActionEvent) {
            const sharedCache = state.getSharedMediaCache();

            if (!sharedCache) {
                this.console.log('SW: No shared cache, client should try IndexedDB fallback');
            }

            this.postSharedMediaResponse(event, {
                fallbackRequired: !sharedCache,
            });
        }

        acknowledgeSharedMedia(event: ServiceWorkerCoreActionEvent) {
            const shareId = event.data?.shareId;
            const sharedCache = state.getSharedMediaCache();
            const cleared = !!shareId && (!sharedCache || sharedCache.shareId === shareId);

            if (cleared) {
                state.clearSharedMediaCache();
            }

            event.ports?.[0]?.postMessage({ data: { cleared } });
        }
    }

    class RequestHandler {
        readonly console = deps.console;
        readonly location = deps.location;

        constructor(
            readonly cacheManager: CacheManager,
            readonly clientManager: ClientManager,
            readonly indexedDBManager: IndexedDBManager,
        ) {}

        async handleUploadRequest(request: Request) {
            return await processServiceWorkerUploadRequest({
                request,
                location: this.location,
                logger: this.console,
                extractMediaFromFormData: (formData) => utilities.extractMediaFromFormData(formData),
                redirectClient: () => this.clientManager.redirectClient(),
                createRedirectResponse: utilities.createRedirectResponse,
                setSharedMediaCache: (sharedMedia) => state.setSharedMediaCache(sharedMedia),
                summarizeExtractedData: summarizeExtractedSharedMedia,
            });
        }

        async handleProfileImageRequest(request: Request, registerWork?: RegisterImageCacheWork) {
            return await processServiceWorkerProfileImageRequest({
                request,
                logger: this.console,
                normalizeProfileImageUrl: utilities.normalizeProfileImageUrl,
                handleProfileImageCache: (profileRequest) =>
                    this.cacheManager.handleProfileImageCache(profileRequest, registerWork),
                fetchAndCacheProfileImage: async (profileRequest) =>
                    await this.cacheManager.fetchAndCacheProfileImage(
                        profileRequest,
                        registerWork,
                    ) as Response | null,
                createTransparentImageResponse: utilities.createTransparentImageResponse,
            });
        }
    }

    const cacheManager = new CacheManager();
    const indexedDBManager = new IndexedDBManager();
    const databaseUpgradeController = createEhagakiDbUpgradeController({
        indexedDb: deps.indexedDB,
        clients: deps.clients,
        onBlocked: () => indexedDBManager.notifyUpgradeBlocked(),
        onBlockedResolved: () => indexedDBManager.notifyUpgradeUnblocked(),
    });
    const clientManager = new ClientManager(indexedDBManager);
    const messageHandler = new MessageHandler(indexedDBManager);
    const requestHandler = new RequestHandler(cacheManager, clientManager, indexedDBManager);
    const channelImageMetaRepository = new ServiceWorkerChannelImageMetaRepository(
        deps.indexedDB,
        INDEXEDDB_NAME,
        null,
        (db, transaction, oldVersion) => migrateEhagakiIndexedDb(
            db,
            transaction,
            oldVersion ?? 0,
        ),
        () => indexedDBManager.notifyUpgradeBlocked(),
        () => indexedDBManager.notifyUpgradeUnblocked(),
    );
    const channelImageCacheController = new ChannelImageCacheController({
        cacheStorage: deps.caches,
        fetchRequest: (request) => deps.fetch(request),
        repository: channelImageMetaRepository,
        currentOrigin: deps.location.origin,
        basePath,
        logger: deps.console,
        lazyReconcileOnFetch: true,
    });
    const uploadMediaImageCacheController = new UploadMediaImageCacheController({
        cacheStorage: deps.caches,
        fetchRequest: (request) => deps.fetch(request),
        currentOrigin: deps.location.origin,
        basePath,
    });
    // Cache content maintenance runs outside activate (see swDeferredCacheMaintenance).
    const reconcileDeferredCaches = createDeferredCacheReconciler({
        reconcilers: [
            { name: 'profileImages', reconcile: () => cacheManager.profileImages.reconcile() },
            { name: 'customEmojiImages', reconcile: () => cacheManager.customEmojiImages.reconcile() },
            { name: 'uploadMediaImages', reconcile: () => uploadMediaImageCacheController.ensureReconciled() },
            { name: 'channelImages', reconcile: () => channelImageCacheController.ensureReconciled() },
        ],
        logger: deps.console,
    });

    async function handleInstall(event: ServiceWorkerLifecycleEvent): Promise<void> {
        await processServiceWorkerInstall({
            logger: deps.console,
            version: SW_VERSION,
            installPrecache: () => installServiceWorkerPrecache({
                controller: deps.precacheController,
                cacheStorage: deps.caches,
                event: event as Parameters<PrecacheController['install']>[0],
            }),
        });
    }

    async function handleActivate(event: ServiceWorkerLifecycleEvent): Promise<void> {
        const timings: ServiceWorkerActivateStepTiming[] = [];
        const startedAt = Date.now();
        // Cache reconciliation and the DB schema upgrade run outside activate so
        // the reload after an accepted update is not held. Pages request both
        // after load; each runs inside that message event's waitUntil.
        // Failures must not prevent the version switch or claim.
        await processServiceWorkerActivate({
            logger: deps.console,
            version: SW_VERSION,
            cleanupOldCaches: async () => {
                try {
                    await deps.precacheController.activate(event);
                } finally {
                    await cacheManager.cleanupOldCaches();
                }
            },
            claimClients: () => deps.clients.claim(),
            onStepSettled: (timing) => timings.push(timing),
        });
        deps.console.log('SW activate steps', { startedAt, endedAt: Date.now(), timings });
    }

    // route and url come from resolveFetchRoute in the fetch listener; never re-resolve here.
    async function handleFetch(
        event: ServiceWorkerFetchEvent,
        route: ServiceWorkerFetchRouteName,
        url: URL,
    ): Promise<Response | undefined> {
        const registerWork: RegisterImageCacheWork = (work) => event.waitUntil(work);

        logServiceWorkerFetchRoute({
            route,
            url,
            requestUrl: event.request.url,
            currentOrigin: deps.location.origin,
            logger: deps.console,
        });

        return await dispatchServiceWorkerFetchRoute({
            route,
            uploadHandler: () => requestHandler.handleUploadRequest(event.request),
            uploadMediaImageHandler: () => uploadMediaImageCacheController.handle(event),
            profileImageHandler: () => requestHandler.handleProfileImageRequest(event.request, registerWork),
            channelImageHandler: () => channelImageCacheController.handle(event),
            customEmojiImageHandler: () =>
                cacheManager.handleCustomEmojiImageRequest(event.request, registerWork),
        });
    }

    function isSameOriginSource(event: ServiceWorkerCoreMessageEvent): boolean {
        const sourceUrl = event.source?.url;
        if (typeof sourceUrl !== 'string') return false;
        try {
            return new URL(sourceUrl).origin === deps.location.origin;
        } catch {
            return false;
        }
    }

    async function handleMessage(event: ServiceWorkerCoreMessageEvent): Promise<void> {
        const messageType = event.data?.type;
        if (messageType === EHAGAKI_DB_CAPABILITY_REPORT || messageType === EHAGAKI_DB_UPGRADE_REQUEST) {
            // The message listener passes this to event.waitUntil, so the worker
            // stays alive until a requested upgrade settles.
            try {
                await databaseUpgradeController.handleClientMessage({
                    source: event.source,
                    data: event.data ?? undefined,
                });
            } catch (error) {
                deps.console.error('IndexedDB upgrade failed:', error);
            }
            return;
        }
        if (
            messageType === UPLOAD_MEDIA_IMAGE_SUPPORT_MESSAGE
            || messageType === UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE
        ) {
            // These messages are available only to controlled, same-origin page clients.
            if (!isSameOriginSource(event) || !event.ports?.[0]) return;
            const urls = event.data?.urls;
            const success = messageType === UPLOAD_MEDIA_IMAGE_SUPPORT_MESSAGE
                ? true
                : Array.isArray(urls)
                    && urls.every((url): url is string => typeof url === 'string')
                    && await uploadMediaImageCacheController.evict(urls);
            event.ports[0].postMessage({
                version: UPLOAD_MEDIA_IMAGE_CACHE_VERSION,
                supported: true,
                success,
            });
            return;
        }
        if (messageType === SW_RECONCILE_CACHES_MESSAGE) {
            // Same trust rule as the upload media messages above. The message
            // listener runs this inside event.waitUntil, so the worker stays
            // alive until the reconciliation settles.
            if (!isSameOriginSource(event)) return;
            const ok = await reconcileDeferredCaches();
            event.ports?.[0]?.postMessage?.({ ok });
            return;
        }
        await processServiceWorkerMessageEvent({
            event: event as ServiceWorkerMessageEvent,
            version: SW_VERSION,
            skipWaiting: () => {
                void deps.skipWaiting();
            },
            logger: deps.console,
            messageHandler,
            cacheManager,
        });
    }

    return {
        version: SW_VERSION,
        basePath,
        fetchRouteMatchers,
        resolveFetchRoute,
        state,
        utilities,
        indexedDBManager,
        cacheManager,
        clientManager,
        messageHandler,
        requestHandler,
        databaseUpgradeController,
        channelImageCacheController,
        uploadMediaImageCacheController,
        reconcileDeferredCaches,
        handleInstall,
        handleActivate,
        handleFetch,
        handleMessage,
    };
}
