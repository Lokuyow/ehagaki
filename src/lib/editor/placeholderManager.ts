import type { Editor as TipTapEditor } from '@tiptap/core';
import { NodeSelection } from '@tiptap/pm/state';
import { get } from 'svelte/store';
import { _ } from 'svelte-i18n';
import type { PlaceholderEntry, FileUploadResponse, ImageDimensions, MediaGalleryItem, FileUploadManagerInterface } from '../types';
import { findAndExecuteOnNode, removePlaceholderNode } from '../utils/editorNodeActions';
import { generateSimpleUUID } from '../utils/appUtils';
import { mediaGalleryStore } from '../../stores/mediaGalleryStore.svelte';
import { AVIF_MIME_TYPE } from '../utils/avifFile';
import { inferImageMimeTypeFromUrl } from '../tags/imetaTag';
import { buildUploadFailureMessage } from '../uploadResultUtils';
import { isDefaultUploadAborted, type UploadAbortChecker } from '../uploadAbortUtils';
import { calculateImageDisplaySize, parseDimString } from '../utils/mediaNodeUtils';
import { getFileMediaKind, type MediaKind } from '../utils/mediaKind';

// ============================================================
// 共通プライベートヘルパー
// ============================================================

function translateInsertFailure(mediaKind: MediaKind): string {
    const key = `postComponent.${mediaKind}_insert_failed`;
    try {
        return get(_)(key);
    } catch {
        // ロケール未初期化時はキーをそのまま返す
        return key;
    }
}

/** アップロード結果に対応するプレースホルダーを検索する */
function findMatchedPlaceholder(
    remainingPlaceholders: PlaceholderEntry[],
    result: FileUploadResponse
): { matched: PlaceholderEntry | undefined; matchedIndex: number } {
    // Explicit operation-local IDs take priority over names that may change during compression.
    if (result.placeholderId !== undefined) {
        const matchedIndex = remainingPlaceholders.findIndex(p => p.placeholderId === result.placeholderId);
        return { matched: remainingPlaceholders[matchedIndex], matchedIndex };
    }

    let matched: PlaceholderEntry | undefined;
    let matchedIndex = -1;

    if (result.sizeInfo?.originalFilename) {
        matchedIndex = remainingPlaceholders.findIndex(
            (p) => p.file.name === result.sizeInfo!.originalFilename
        );
        if (matchedIndex !== -1) matched = remainingPlaceholders[matchedIndex];
    }

    if (!matched && remainingPlaceholders.length > 0) {
        matched = remainingPlaceholders[0];
        matchedIndex = 0;
    }

    return { matched, matchedIndex };
}

/** 失敗アップロード結果のエラーメッセージを構築する */
function buildUploadErrorMessage(failedResults: FileUploadResponse[]): string {
    return buildUploadFailureMessage(failedResults, 'postComponent.upload_failed');
}

function updateImageSizeMapEntry(
    imageSizeMapStore: { update: (fn: (map: Record<string, ImageDimensions>) => Record<string, ImageDimensions>) => void },
    previousKey: string,
    nextKey?: string,
    dimensions?: ImageDimensions,
): void {
    imageSizeMapStore.update(map => {
        const newMap = { ...map };
        delete newMap[previousKey];

        if (nextKey && dimensions) {
            newMap[nextKey] = dimensions;
        }

        return newMap;
    });
}

function createReplacementResultHandlers(
    removePlaceholder: (placeholder: PlaceholderEntry) => Promise<void> | void,
    onSuccess: ReplacementResultHandlers['onSuccess'],
): ReplacementResultHandlers {
    return {
        onAborted: removePlaceholder,
        onFailure: removePlaceholder,
        onRemaining: removePlaceholder,
        onSuccess,
    };
}

/** ギャラリーからプレースホルダーアイテムを削除しサイズマップも更新する */
function removeGalleryPlaceholder(
    id: string,
    imageSizeMapStore: { update: (fn: (map: Record<string, ImageDimensions>) => Record<string, ImageDimensions>) => void }
): void {
    mediaGalleryStore.removeItem(id);
    updateImageSizeMapEntry(imageSizeMapStore, id);
}

/** NIP-94メタデータから各フィールドを抽出する */
function extractNip94Metadata(nip94: Record<string, string | number | undefined>) {
    return {
        mFromServer: typeof nip94['m'] === 'string' ? nip94['m'] : undefined,
        altFromServer: typeof nip94['alt'] === 'string' ? nip94['alt'] : undefined,
        serverBlurhash: typeof nip94['blurhash'] === 'string'
            ? nip94['blurhash']
            : typeof nip94['b'] === 'string' ? nip94['b'] : undefined,
        oxFromServer: typeof nip94['ox'] === 'string'
            ? nip94['ox']
            : typeof nip94['o'] === 'string' ? nip94['o'] : undefined,
        xFromServer: typeof nip94['x'] === 'string' ? nip94['x'] : undefined,
        dimFromServer: typeof nip94['dim'] === 'string' ? nip94['dim'] : undefined,
        sizeFromServer: typeof nip94['size'] === 'number' || typeof nip94['size'] === 'string'
            ? nip94['size']
            : undefined,
    };
}

function parseImageSize(size: string | number | undefined): number | undefined {
    if (typeof size === 'number' && Number.isFinite(size) && size > 0) {
        return size;
    }

    if (typeof size === 'string') {
        const parsed = Number(size);
        if (Number.isFinite(parsed) && parsed > 0) {
            return parsed;
        }
    }

    return undefined;
}

function resolveImageDimensions(
    result: FileUploadResponse,
    dimFromServer: string | undefined,
    matched: PlaceholderEntry,
): ImageDimensions | undefined {
    if (result.dimensions) {
        return result.dimensions;
    }

    const parsed = parseDimString(dimFromServer);
    if (parsed) {
        return calculateImageDisplaySize(parsed.width, parsed.height);
    }

    return matched.dimensions;
}

function resolveImageReplacementMetadata(
    result: FileUploadResponse,
    matched: PlaceholderEntry,
    url: string,
): {
    serverBlurhash?: string;
    oxFromServer?: string;
    xFromServer?: string;
    blurhash?: string;
    ox?: string;
    dim?: string;
    dimensions?: ImageDimensions;
    size?: number;
    mimeType?: string;
    alt?: string;
    uploadProtocol?: FileUploadResponse['uploadProtocol'];
} {
    const { mFromServer, altFromServer, serverBlurhash, oxFromServer, xFromServer, dimFromServer, sizeFromServer } = extractNip94Metadata(result.nip94 || {});
    const dimensions = resolveImageDimensions(result, dimFromServer, matched);
    const isHostOwned = result.hostOwnedMedia === true;

    let mimeType: string | undefined;
    if (isHostOwned) {
        mimeType = mFromServer ?? matched.file.type;
    } else if (matched.file.type === AVIF_MIME_TYPE) {
        mimeType = mFromServer?.startsWith('image/') ? mFromServer : inferImageMimeTypeFromUrl(url) ?? AVIF_MIME_TYPE;
    }

    return {
        mimeType,
        alt: isHostOwned ? altFromServer : undefined,
        serverBlurhash,
        oxFromServer,
        xFromServer,
        blurhash: serverBlurhash ?? matched.blurhash,
        ox: result.uploadProtocol === 'blossom' ? undefined : (oxFromServer ?? matched.ox),
        dim: dimFromServer ?? (dimensions
            ? `${dimensions.width}x${dimensions.height}`
            : undefined),
        dimensions,
        size: parseImageSize(sizeFromServer) ?? result.sizeInfo?.compressedSize,
        uploadProtocol: result.uploadProtocol,
    };
}

async function finalizeImageReplacement(
    url: string,
    matched: PlaceholderEntry,
    metadata: ReturnType<typeof resolveImageReplacementMetadata>,
    imageOxMap: Record<string, string>,
    imageXMap: Record<string, string>,
    imageSizeMapStore: { update: (fn: (map: Record<string, ImageDimensions>) => Record<string, ImageDimensions>) => void },
    calculateImageHash: (url: string) => Promise<string | null>,
    devMode: boolean,
): Promise<string | undefined> {
    updateImageSizeMapEntry(
        imageSizeMapStore,
        matched.placeholderId,
        metadata.dimensions ? url : undefined,
        metadata.dimensions,
    );

    return recordOxAndXMaps(
        url,
        matched,
        metadata.uploadProtocol,
        metadata.oxFromServer,
        metadata.xFromServer,
        imageOxMap,
        imageXMap,
        calculateImageHash,
        devMode,
    );
}

/**
 * ox/xマップへの記録（エディタ・ギャラリー共通）
 * xハッシュが計算された場合はその値を返す
 */
async function recordOxAndXMaps(
    url: string,
    matched: PlaceholderEntry,
    uploadProtocol: FileUploadResponse['uploadProtocol'],
    oxFromServer: string | undefined,
    xFromServer: string | undefined,
    imageOxMap: Record<string, string>,
    imageXMap: Record<string, string>,
    calculateImageHash: (url: string) => Promise<string | null>,
    devMode: boolean
): Promise<string | undefined> {
    if (uploadProtocol !== 'blossom') {
        if (oxFromServer) {
            imageOxMap[url] = oxFromServer;
        } else if (matched.ox) {
            imageOxMap[url] = matched.ox;
        }
    } else {
        delete imageOxMap[url];
    }

    if (xFromServer) {
        imageXMap[url] = xFromServer;
        return xFromServer;
    }

    try {
        const x = await calculateImageHash(url);
        if (x) imageXMap[url] = x;
        return x ?? undefined;
    } catch (error) {
        if (devMode) {
            console.warn('[placeholderManager] failed to calculate x hash', { url, error });
        }
        return undefined;
    }
}

/** バリデーション済みのプレースホルダーエントリを生成する（挿入先に依存しない共通処理） */
function validateAndBuildPlaceholderEntries(
    fileArray: File[],
    fileProcessingResults: Array<{ file: File; index: number; ox?: string; dimensions?: ImageDimensions }>,
    showUploadError: (msg: string, duration?: number) => void,
    FileUploadManager: new () => FileUploadManagerInterface,
    timestamp: number
): Array<{ file: File; placeholderId: string; ox?: string; dimensions?: ImageDimensions; mediaKind: MediaKind }> {
    const fileUploadManager = new FileUploadManager();
    const entries: Array<{ file: File; placeholderId: string; ox?: string; dimensions?: ImageDimensions; mediaKind: MediaKind }> = [];

    fileArray.forEach((file, index) => {
        const mediaKind = getFileMediaKind(file);
        const validation = fileUploadManager.validateMediaFile(file);
        if (!validation.isValid || !mediaKind) {
            showUploadError(validation.errorMessage || 'postComponent.upload_failed');
            return;
        }

        const placeholderId = `placeholder-${timestamp}-${index}-${generateSimpleUUID()}`;
        const processingResult = fileProcessingResults[index];

        entries.push({
            file,
            placeholderId,
            ox: processingResult?.ox,
            dimensions: processingResult?.dimensions,
            mediaKind,
        });
    });

    return entries;
}

interface ReplacementResultHandlers {
    onAborted: (placeholder: PlaceholderEntry) => Promise<void> | void;
    onSuccess: (result: FileUploadResponse, matched: PlaceholderEntry) => Promise<void> | void;
    onFailure: (placeholder: PlaceholderEntry) => Promise<void> | void;
    onRemaining: (placeholder: PlaceholderEntry) => Promise<void> | void;
}

interface MediaReplacementSuccessStrategy {
    onBeforeReplace?: (context: {
        url: string;
        matched: PlaceholderEntry;
        mediaKind: MediaKind;
    }) => void;
    /** 動画・音声（画像固有のメタデータ処理を伴わないメディア）の置換 */
    onPlayableMediaSuccess: (context: {
        url: string;
        matched: PlaceholderEntry;
        result: FileUploadResponse;
        mediaKind: 'video' | 'audio';
    }) => Promise<void> | void;
    onImageSuccess: (context: {
        url: string;
        matched: PlaceholderEntry;
        imageMetadata: ReturnType<typeof resolveImageReplacementMetadata>;
    }) => Promise<void> | void;
}

function createMediaReplacementSuccessHandler(
    strategy: MediaReplacementSuccessStrategy,
): ReplacementResultHandlers['onSuccess'] {
    return async (result, matched) => {
        const url = result.url;

        if (!url) {
            return;
        }

        const mediaKind = getFileMediaKind(matched.file) ?? 'image';

        strategy.onBeforeReplace?.({
            url,
            matched,
            mediaKind,
        });

        if (mediaKind === 'video' || mediaKind === 'audio') {
            await strategy.onPlayableMediaSuccess({ url, matched, result, mediaKind });
            return;
        }

        await strategy.onImageSuccess({
            url,
            matched,
            imageMetadata: resolveImageReplacementMetadata(result, matched, url),
        });
    };
}

async function processReplacementResults(
    results: FileUploadResponse[],
    placeholderMap: PlaceholderEntry[],
    handlers: ReplacementResultHandlers,
): Promise<{ failedResults: FileUploadResponse[]; errorMessage: string }> {
    const failedResults: FileUploadResponse[] = [];
    const remainingPlaceholders = [...placeholderMap];

    for (const result of results) {
        if (result.aborted) {
            const abortedIndex = result.placeholderId !== undefined
                ? findMatchedPlaceholder(remainingPlaceholders, result).matchedIndex : 0;
            const aborted = abortedIndex < 0 ? undefined : remainingPlaceholders.splice(abortedIndex, 1)[0];
            if (aborted) {
                await handlers.onAborted(aborted);
            }
            continue;
        }

        if (result.success && result.url) {
            const { matched, matchedIndex } = findMatchedPlaceholder(remainingPlaceholders, result);
            if (matched && matchedIndex !== -1) {
                remainingPlaceholders.splice(matchedIndex, 1);
                await handlers.onSuccess(result, matched);
            }
            continue;
        }

        failedResults.push(result);
        const failedIndex = result.placeholderId !== undefined
            ? findMatchedPlaceholder(remainingPlaceholders, result).matchedIndex : 0;
        const failed = failedIndex < 0 ? undefined : remainingPlaceholders.splice(failedIndex, 1)[0];
        if (failed) {
            await handlers.onFailure(failed);
        }
    }

    for (const remaining of remainingPlaceholders) {
        await handlers.onRemaining(remaining);
    }

    return {
        failedResults,
        errorMessage: buildUploadErrorMessage(failedResults),
    };
}

// ============================================================
// Blurhash生成（共通）
// ============================================================

/**
 * Blurhashを並列生成する（エディタ・ギャラリー両モード共通）
 */
export async function generateBlurhashes(
    placeholderMap: PlaceholderEntry[],
    FileUploadManager: new () => FileUploadManagerInterface,
    devMode: boolean = false,
    isUploadAborted: UploadAbortChecker = isDefaultUploadAborted,
): Promise<void> {
    if (isUploadAborted()) {
        if (devMode) console.log('[generateBlurhashes] Aborted before blurhash generation');
        return;
    }

    const fileUploadManager = new FileUploadManager();

    const promises = placeholderMap.map(async (item) => {
        if (isUploadAborted()) {
            if (devMode) console.log('[generateBlurhashes] Aborted during blurhash generation');
            return;
        }

        try {
            const blurhash = await fileUploadManager.generateBlurhashForFile(item.file);

            if (isUploadAborted()) {
                if (devMode) console.log('[generateBlurhashes] Aborted after blurhash generation');
                return;
            }

            if (blurhash) {
                item.blurhash = blurhash;
            }
        } catch (error) {
            if (devMode) {
                console.warn('[generateBlurhashes] blurhash generation failed', {
                    file: item.file.name,
                    error
                });
            }
        }
    });

    await Promise.all(promises);
}

// ============================================================
// エディタモード関数
// ============================================================

/**
 * プレースホルダーノードをエディターに挿入
 */
export function insertPlaceholdersIntoEditor(
    fileArray: File[],
    fileProcessingResults: Array<{ file: File; index: number; ox?: string; dimensions?: ImageDimensions }>,
    currentEditor: TipTapEditor | null,
    showUploadError: (msg: string, duration?: number) => void,
    imageSizeMapStore: { update: (fn: (map: Record<string, ImageDimensions>) => Record<string, ImageDimensions>) => void },
    FileUploadManager: new () => FileUploadManagerInterface,
    devMode: boolean = false
): PlaceholderEntry[] {
    if (!currentEditor) return [];

    const state = currentEditor.state;
    const selection = state.selection;
    const isImageNodeSelected = selection instanceof NodeSelection && selection.node?.type?.name === 'image';
    const timestamp = Date.now();

    if (devMode) {
        console.log('[dev] insertPlaceholdersIntoEditor:', {
            fileCount: fileArray.length,
            isImageNodeSelected,
            selectionType: selection.constructor.name,
            selectionFrom: selection.from,
            selectionTo: selection.to,
            docSize: state.doc.content.size
        });
    }

    const isOnlyEmptyParagraph = state.doc.childCount === 1 &&
        state.doc.firstChild?.type.name === 'paragraph' &&
        state.doc.firstChild.content.size === 0;

    let tr = state.tr;
    let currentInsertPos = isImageNodeSelected ? (selection as NodeSelection).to : selection.from;

    const validEntries = validateAndBuildPlaceholderEntries(
        fileArray, fileProcessingResults, showUploadError, FileUploadManager, timestamp
    );
    const placeholderMap: PlaceholderEntry[] = [];

    validEntries.forEach((entry, index) => {
        const { file, placeholderId, ox, dimensions, mediaKind } = entry;

        try {
            let node;
            if (mediaKind === 'video' || mediaKind === 'audio') {
                node = state.schema.nodes[mediaKind].create({ src: placeholderId, isPlaceholder: true });
            } else {
                const imageAttrs: Record<string, string | boolean> = {
                    src: placeholderId,
                    isPlaceholder: true,
                };
                if (dimensions) {
                    imageAttrs.dim = `${dimensions.width}x${dimensions.height}`;
                    imageSizeMapStore.update(map => ({ ...map, [placeholderId]: dimensions }));
                }
                node = state.schema.nodes.image.create(imageAttrs);
            }

            if (isOnlyEmptyParagraph && index === 0) {
                tr = tr.replaceWith(0, state.doc.content.size, node);
                currentInsertPos = node.nodeSize;
            } else {
                tr = tr.insert(currentInsertPos, node);
                currentInsertPos += node.nodeSize;
            }

            placeholderMap.push({ file, placeholderId, ox, dimensions });
        } catch (error) {
            if (devMode) {
                console.error('[uploadHelper] failed to insert media node', {
                    placeholderId, file: file.name, mediaKind, error,
                    insertPos: currentInsertPos, docSize: state.doc.content.size
                });
            }
            showUploadError(translateInsertFailure(mediaKind));
        }
    });

    if (placeholderMap.length > 0) {
        currentEditor.view.dispatch(tr);
    }

    return placeholderMap;
}

/**
 * プレースホルダーを実際のURLに置換
 */
export async function replacePlaceholdersWithResults(
    results: FileUploadResponse[],
    placeholderMap: PlaceholderEntry[],
    currentEditor: TipTapEditor | null,
    imageOxMap: Record<string, string>,
    imageXMap: Record<string, string>,
    imageSizeMapStore: { update: (fn: (map: Record<string, ImageDimensions>) => Record<string, ImageDimensions>) => void },
    calculateImageHash: (url: string) => Promise<string | null>,
    devMode: boolean = false
): Promise<{ failedResults: FileUploadResponse[]; errorMessage: string; imageServerBlurhashMap: Record<string, string> }> {
    const imageServerBlurhashMap: Record<string, string> = {};
    const removeEditorPlaceholder = async (entry: PlaceholderEntry) => {
        removePlaceholderNode(
            entry.placeholderId,
            getFileMediaKind(entry.file) ?? 'image',
            currentEditor,
            imageSizeMapStore,
            devMode,
        );
    };

    const { failedResults, errorMessage } = await processReplacementResults(
        results,
        placeholderMap,
        createReplacementResultHandlers(
            removeEditorPlaceholder,
            createMediaReplacementSuccessHandler({
                onBeforeReplace: ({ url, matched, mediaKind }) => {
                    if (devMode) {
                        console.log('[uploadHelper] Replacing placeholder', {
                            placeholderId: matched.placeholderId,
                            url,
                            mediaKind,
                        });
                    }
                },
                onPlayableMediaSuccess: ({ url, matched, result, mediaKind }) => {
                    findAndExecuteOnNode(
                        currentEditor,
                        (node) => node.type.name === mediaKind && node.attrs.src === matched.placeholderId,
                        (node, pos) => {
                            const hostMetadata = result.hostOwnedMedia === true
                                ? extractNip94Metadata(result.nip94 || {})
                                : null;
                            const tr = currentEditor!.state.tr.setNodeMarkup(pos, undefined, {
                                ...node.attrs,
                                src: url,
                                isPlaceholder: false,
                                ...(hostMetadata?.mFromServer ? { m: hostMetadata.mFromServer } : {}),
                                ...(hostMetadata?.altFromServer ? { alt: hostMetadata.altFromServer } : {}),
                                ...(hostMetadata?.serverBlurhash ? { blurhash: hostMetadata.serverBlurhash } : {}),
                                ...(hostMetadata?.dimFromServer ? { dim: hostMetadata.dimFromServer } : {}),
                                ...(hostMetadata?.sizeFromServer ? { size: hostMetadata.sizeFromServer } : {}),
                                ...(hostMetadata?.oxFromServer ? { ox: hostMetadata.oxFromServer } : {}),
                                ...(hostMetadata?.xFromServer ? { x: hostMetadata.xFromServer } : {}),
                                ...(result.hostOwnedMedia === true ? { uploadProtocol: result.uploadProtocol } : {}),
                            });
                            currentEditor!.view.dispatch(tr);
                        },
                    );
                },
                onImageSuccess: async ({ url, matched, imageMetadata }) => {
                    findAndExecuteOnNode(
                        currentEditor,
                        (node) => node.type.name === 'image' && node.attrs.src === matched.placeholderId,
                        (node, pos) => {
                            const newAttrs: Record<string, string | number | boolean | null | undefined> = {
                                ...node.attrs,
                                src: url,
                                isPlaceholder: false,
                                blurhash: imageMetadata.blurhash,
                            };
                            if (imageMetadata.dim) {
                                newAttrs.dim = imageMetadata.dim;
                            }
                            if (imageMetadata.mimeType) {
                                newAttrs.m = imageMetadata.mimeType;
                            }
                            if (imageMetadata.alt !== undefined) {
                                newAttrs.alt = imageMetadata.alt;
                            }
                            if (imageMetadata.oxFromServer) {
                                newAttrs.ox = imageMetadata.oxFromServer;
                            }
                            if (imageMetadata.xFromServer) {
                                newAttrs.x = imageMetadata.xFromServer;
                            }
                            newAttrs.size = imageMetadata.size ?? null;
                            newAttrs.uploadProtocol = imageMetadata.uploadProtocol ?? null;
                            const tr = currentEditor!.state.tr.setNodeMarkup(pos, undefined, newAttrs);
                            currentEditor!.view.dispatch(tr);
                        },
                    );

                    if (imageMetadata.serverBlurhash) {
                        imageServerBlurhashMap[url] = imageMetadata.serverBlurhash;
                    }

                    await finalizeImageReplacement(
                        url,
                        matched,
                        imageMetadata,
                        imageOxMap,
                        imageXMap,
                        imageSizeMapStore,
                        calculateImageHash,
                        devMode,
                    );
                },
            }),
        ),
    );

    return { failedResults, errorMessage, imageServerBlurhashMap };
}

// ============================================================
// ギャラリーモード関数
// ============================================================

/**
 * ギャラリーにプレースホルダーアイテムを追加
 */
export function insertPlaceholdersIntoGallery(
    fileArray: File[],
    fileProcessingResults: Array<{ file: File; index: number; ox?: string; dimensions?: ImageDimensions }>,
    showUploadError: (msg: string, duration?: number) => void,
    imageSizeMapStore: { update: (fn: (map: Record<string, ImageDimensions>) => Record<string, ImageDimensions>) => void },
    FileUploadManager: new () => FileUploadManagerInterface,
    devMode: boolean = false
): PlaceholderEntry[] {
    const timestamp = Date.now();
    const validEntries = validateAndBuildPlaceholderEntries(
        fileArray, fileProcessingResults, showUploadError, FileUploadManager, timestamp
    );
    const placeholderMap: PlaceholderEntry[] = [];

    for (const entry of validEntries) {
        const { file, placeholderId, ox, dimensions, mediaKind } = entry;

        const item: MediaGalleryItem = {
            id: placeholderId,
            type: mediaKind,
            src: placeholderId,
            isPlaceholder: true,
            dimensions,
            dim: dimensions ? `${dimensions.width}x${dimensions.height}` : undefined,
        };

        mediaGalleryStore.addItem(item);

        if (mediaKind === 'image' && dimensions) {
            imageSizeMapStore.update(map => ({ ...map, [placeholderId]: dimensions }));
        }

        placeholderMap.push({ file, placeholderId, ox, dimensions });

        if (devMode) {
            console.log('[gallery] inserted placeholder:', placeholderId, mediaKind);
        }
    }

    return placeholderMap;
}

/**
 * ギャラリーのプレースホルダーを実際のURLに置換
 */
export async function replacePlaceholdersInGallery(
    results: FileUploadResponse[],
    placeholderMap: PlaceholderEntry[],
    imageOxMap: Record<string, string>,
    imageXMap: Record<string, string>,
    imageSizeMapStore: { update: (fn: (map: Record<string, ImageDimensions>) => Record<string, ImageDimensions>) => void },
    calculateImageHash: (url: string) => Promise<string | null>,
    getMimeTypeFromUrl: (url: string) => string,
    devMode: boolean = false,
    operation?: { isCurrent?: () => boolean; useFileMimeType?: boolean },
): Promise<{ failedResults: FileUploadResponse[]; errorMessage: string }> {
    return processReplacementResults(
        results,
        placeholderMap,
        createReplacementResultHandlers(
            async (entry) => {
                removeGalleryPlaceholder(entry.placeholderId, imageSizeMapStore);
            },
            createMediaReplacementSuccessHandler({
                onPlayableMediaSuccess: ({ url, matched, result, mediaKind }) => {
                    if (operation?.isCurrent && !operation.isCurrent()) return;
                    const hostMetadata = result.hostOwnedMedia === true
                        ? extractNip94Metadata(result.nip94 || {})
                        : null;
                    // getMimeTypeFromUrl は画像拡張子のみを扱うため、音声は元ファイルの MIME type を使う
                    const fallbackMimeType = mediaKind === 'audio' && matched.file.type
                        ? matched.file.type
                        : getMimeTypeFromUrl(url);
                    mediaGalleryStore.updateItem(matched.placeholderId, {
                        src: url,
                        isPlaceholder: false,
                        mimeType: hostMetadata?.mFromServer ?? fallbackMimeType,
                        ...(hostMetadata?.altFromServer ? { alt: hostMetadata.altFromServer } : {}),
                        ...(hostMetadata?.serverBlurhash ? { blurhash: hostMetadata.serverBlurhash } : {}),
                        ...(hostMetadata?.dimFromServer ? { dim: hostMetadata.dimFromServer } : {}),
                        ...(hostMetadata?.sizeFromServer ? { size: parseImageSize(hostMetadata.sizeFromServer) } : {}),
                        ...(hostMetadata?.oxFromServer ? { ox: hostMetadata.oxFromServer } : {}),
                        ...(hostMetadata?.xFromServer ? { x: hostMetadata.xFromServer } : {}),
                        ...(result.hostOwnedMedia === true ? { uploadProtocol: result.uploadProtocol } : {}),
                    });
                },
                onImageSuccess: async ({ url, matched, imageMetadata }) => {
                    if (operation?.isCurrent && !operation.isCurrent()) return;
                    const mimeType = imageMetadata.mimeType ?? (operation?.useFileMimeType ? matched.file.type : getMimeTypeFromUrl(url));

                    mediaGalleryStore.updateItem(matched.placeholderId, {
                        src: url,
                        isPlaceholder: false,
                        blurhash: imageMetadata.blurhash,
                        mimeType,
                        ...(imageMetadata.alt !== undefined ? { alt: imageMetadata.alt } : {}),
                        ox: imageMetadata.ox,
                        dim: imageMetadata.dim,
                        dimensions: imageMetadata.dimensions,
                        size: imageMetadata.size,
                        uploadProtocol: imageMetadata.uploadProtocol,
                    });

                    const x = await finalizeImageReplacement(
                        url,
                        matched,
                        imageMetadata,
                        imageOxMap,
                        imageXMap,
                        imageSizeMapStore,
                        calculateImageHash,
                        devMode,
                    );
                    if (x && (!operation?.isCurrent || operation.isCurrent())) {
                        mediaGalleryStore.updateItem(matched.placeholderId, { x });
                    }

                    if (devMode) {
                        console.log('[gallery] replaced placeholder:', matched.placeholderId, '->', url);
                    }
                },
            }),
        ),
    );
}

/**
 * ギャラリーのすべてのプレースホルダーを削除（中止時）
 */
export function removeAllGalleryPlaceholders(
    placeholderMap: PlaceholderEntry[],
    imageSizeMapStore: { update: (fn: (map: Record<string, ImageDimensions>) => Record<string, ImageDimensions>) => void }
): void {
    for (const entry of placeholderMap) {
        removeGalleryPlaceholder(entry.placeholderId, imageSizeMapStore);
    }
}
