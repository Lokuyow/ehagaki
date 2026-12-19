import { requestServiceWorker } from './utils/serviceWorkerRequest';
import { createFileSizeInfo } from "./utils/fileSizeUtils";
import { getImageDimensions } from "./utils/fileUtils";
import { setImageSizeInfoFromFileSize } from "../stores/uploadStore.svelte";
import { VideoCompressionService } from "./videoCompression/videoCompressionService";
import type {
  FileUploadResponse,
  UploadProgress,
  UploadInfoCallbacks,
  FileValidationResult,
  FileUploadDependencies,
  CompressionService,
  AuthService,
  MimeTypeSupportInterface,
  SharedMediaData,
  SharedMediaProcessingResult,
  FileUploadManagerInterface,
  UploadDestination,
  FileSizeInfo,
  VideoCompressionResult,
} from "./types";
import {
  DEFAULT_API_URL,
  getDefaultEndpoint,
  MAX_FILE_SIZE,
  STORAGE_KEYS
} from "./constants";
import { generateBlurhashForFile, createPlaceholderUrl } from "./tags/imetaTag";
import { MimeTypeSupport } from './mimeTypeSupport';
import { ImageCompressionService } from './imageCompressionService';
import { createAppNostrAuthService } from './appNostrAuth';
import { getFileMediaKind } from './utils/mediaKind';
import { normalizeLocale } from './utils/settingsStorage';
import { isDefaultUploadAborted } from './uploadAbortUtils';
import { getUploadAdapter } from "./upload/uploadAdapterRegistry";
import { createLegacyUploadDestination } from "./upload/uploadDestinationPresets";
import { postMediaCacheService } from "./postMediaCacheService";
import { getAppStorage } from "./appStorage";
import { getAppRuntimeEnvironment } from "./appRuntimeEnvironment";
import { AuthenticationRequiredError } from "@ehagaki/nostr-login-core/sessionLiveness";

// ファイルアップロード専用マネージャークラス
export class FileUploadManager implements FileUploadManagerInterface {
  private imageCompressionService: CompressionService;
  private videoCompressionService: CompressionService;
  private mimeSupport: MimeTypeSupportInterface;
  private authService: AuthService;

  constructor(
    private dependencies: FileUploadDependencies = {
      localStorage: getAppStorage(),
      fetch: window.fetch.bind(window),
      crypto: window.crypto.subtle,
      document: window.document,
      window: window,
      navigator: window.navigator
    },
    authService?: AuthService,
    imageCompressionService?: CompressionService,
    videoCompressionService?: CompressionService,
    mimeSupport?: MimeTypeSupportInterface
  ) {
    this.dependencies.setImageSizeInfoFromFileSize ??= setImageSizeInfoFromFileSize;
    this.mimeSupport = mimeSupport || new MimeTypeSupport(dependencies.document);
    this.imageCompressionService = imageCompressionService || new ImageCompressionService(
      this.mimeSupport,
      dependencies.localStorage,
      this.isUploadAborted.bind(this)
    );
    this.videoCompressionService = videoCompressionService || new VideoCompressionService(
      dependencies.localStorage,
      this.isUploadAborted.bind(this)
    );
    this.authService = authService || createAppNostrAuthService();
  }

  private isUploadAborted(signal?: AbortSignal): boolean {
    return signal?.aborted ?? this.dependencies.isUploadAborted?.() ?? isDefaultUploadAborted();
  }

  private updateImageSizeInfo(sizeInfo: FileUploadResponse['sizeInfo']): void {
    if (!sizeInfo) {
      return;
    }

    this.dependencies.setImageSizeInfoFromFileSize?.(sizeInfo);
  }

  private async persistUploadedPostMedia(url: string, file: File): Promise<void> {
    if (!url) {
      return;
    }

    try {
      await postMediaCacheService.persistUploadedMedia({
        url,
        file,
        mimeType: file.type || undefined,
      });
    } catch {
      console.warn('post_media_cache_persist_failed', {
        stage: 'media-cache',
        reason: 'unexpected',
      });
    }
  }

  validateImageFile(file: File): FileValidationResult {
    if (!file.type.startsWith("image/")) return { isValid: false, errorMessage: "only_images_allowed" };
    if (file.size > MAX_FILE_SIZE) return { isValid: false, errorMessage: "file_too_large" };
    return { isValid: true };
  }

  validateMediaFile(file: File): FileValidationResult {
    if (!getFileMediaKind(file)) {
      return { isValid: false, errorMessage: "unsupported_media_type" };
    }

    if (file.size > MAX_FILE_SIZE) {
      return { isValid: false, errorMessage: "file_too_large" };
    }

    return { isValid: true };
  }

  async generateBlurhashForFile(file: File): Promise<string | null> {
    return await generateBlurhashForFile(file, this.isUploadAborted.bind(this));
  }

  async createPlaceholderUrl(file: File): Promise<string | null> {
    return await createPlaceholderUrl(file);
  }

  private getUploadEndpoint(apiUrl: string): string {
    const normalizedApiUrl = apiUrl?.trim();
    if (normalizedApiUrl && normalizedApiUrl !== DEFAULT_API_URL) {
      return normalizedApiUrl;
    }

    const fallbackEndpoint = getDefaultEndpoint(
      normalizeLocale(
        this.dependencies.localStorage.getItem(STORAGE_KEYS.LOCALE) ??
        this.dependencies.navigator?.language,
      ),
    );

    return fallbackEndpoint;
  }

  async uploadFile(
    file: File,
    apiUrl: string = DEFAULT_API_URL,
    devMode: boolean = false,
    metadata?: Record<string, string | number | undefined>,
    callbacks?: UploadInfoCallbacks,
    destination?: UploadDestination,
    operation?: { signal?: AbortSignal; headless?: boolean },
  ): Promise<FileUploadResponse> {
    let sizeInfo: FileSizeInfo | undefined;

    try {
      if (!file) return { success: false, error: "No file selected" };
      if (this.isUploadAborted(operation?.signal)) {
        return { success: false, error: 'Upload aborted by user', aborted: true };
      }

      const originalSize = file.size;

      // 圧縮開始前に中止チェック
      if (this.isUploadAborted(operation?.signal)) {
        if (devMode) console.log('[FileUploadManager] Upload aborted before compression');
        return { success: false, error: 'Upload aborted by user', aborted: true };
      }

      // ファイルタイプに応じて適切な圧縮サービスを選択
      const mediaKind = getFileMediaKind(file);
      const isVideo = mediaKind === 'video';
      // 音声は圧縮・再エンコードせず原本をアップロードする
      const isAudio = mediaKind === 'audio';
      const compressionService = isVideo ? this.videoCompressionService : this.imageCompressionService;

      // 動画圧縮の進捗コールバックを設定
      if (isVideo && callbacks?.onVideoCompressionProgress) {
        (this.videoCompressionService as VideoCompressionService).setProgressCallback(callbacks.onVideoCompressionProgress);
      }

      // 画像圧縮の進捗コールバックを設定
      if (!isVideo && !isAudio && callbacks?.onImageCompressionProgress) {
        (this.imageCompressionService as ImageCompressionService).setProgressCallback(callbacks.onImageCompressionProgress);
      }

      let compressionResult: VideoCompressionResult;
      try {
        if (isAudio) {
          compressionResult = { file, wasCompressed: false };
        } else {
          compressionResult = operation?.signal
            ? await compressionService.compress(file, { signal: operation.signal })
            : await compressionService.compress(file);
        }
      } finally {
        if (isVideo) (this.videoCompressionService as VideoCompressionService).setProgressCallback(undefined);
        else (this.imageCompressionService as ImageCompressionService).setProgressCallback(undefined);
      }
      const { file: uploadFile, wasCompressed, wasSkipped, aborted } = compressionResult;

      // 中止された場合はアップロードを中止
      if (aborted) {
        if (devMode) console.log('[FileUploadManager] Upload aborted by user');
        return { success: false, error: 'Upload aborted by user', aborted: true };
      }

      if (this.isUploadAborted(operation?.signal)) {
        return { success: false, error: 'Upload aborted by user', aborted: true };
      }

      const uploadDimensions = !isVideo && !isAudio && (!operation?.headless || destination?.protocol === "blossom")
        ? await getImageDimensions(uploadFile)
        : null;
      if (this.isUploadAborted(operation?.signal)) {
        return { success: false, error: 'Upload aborted by user', aborted: true };
      }

      const compressedSize = uploadFile.size;

      // 型安全にアクセス
      const hasCompressionSettings = isAudio
        ? false
        : isVideo
          ? (this.videoCompressionService as VideoCompressionService).hasCompressionSettings()
          : (this.imageCompressionService as ImageCompressionService).hasCompressionSettings();
      sizeInfo = createFileSizeInfo(
        originalSize,
        compressedSize,
        hasCompressionSettings || wasCompressed,
        file.name,
        uploadFile.name,
        wasSkipped
      );

      const finalUrl = destination ? "" : this.getUploadEndpoint(apiUrl);
      const uploadDestination = destination ?? createLegacyUploadDestination({
        endpoint: finalUrl,
        locale: this.dependencies.localStorage.getItem(STORAGE_KEYS.LOCALE),
      });
      const adapter = getUploadAdapter(uploadDestination.protocol);
      const uploadResult = await adapter.upload({
        file: uploadFile,
        destination: uploadDestination,
        authService: this.authService,
        fetch: this.dependencies.fetch,
        metadata,
        devMode,
        ...(operation?.signal ? { signal: operation.signal } : {}),
      });

      // 重要な処理前後のみ中止チェック
      if (this.isUploadAborted(operation?.signal)) {
        return {
          success: false,
          error: 'Upload aborted by user',
          sizeInfo,
          aborted: true
        };
      }

      if (uploadResult.success && uploadResult.url && !operation?.headless) {
        await this.persistUploadedPostMedia(uploadResult.url, uploadFile);
      }

      const normalizedNip94 = uploadResult.success && !operation?.headless
        ? {
          ...(uploadResult.nip94 ?? {}),
          size: String(uploadFile.size),
          ...(uploadDimensions ? { dim: `${uploadDimensions.width}x${uploadDimensions.height}` } : {}),
        }
        : uploadResult.nip94;

      const headlessBlossomDimensions =
        operation?.headless && uploadResult.success && uploadDestination.protocol === "blossom"
          ? uploadDimensions
          : null;
      const headlessBlossomBlurhash =
        headlessBlossomDimensions && uploadFile.type.startsWith("image/")
          ? await this.generateBlurhashForFile(uploadFile)
          : null;
      if (this.isUploadAborted(operation?.signal)) {
        return { success: false, error: 'Upload aborted by user', sizeInfo, aborted: true };
      }
      const resultNip94 = {
        ...(normalizedNip94 ?? {}),
        ...(headlessBlossomDimensions
          ? { dim: `${headlessBlossomDimensions.width}x${headlessBlossomDimensions.height}` }
          : {}),
        ...(headlessBlossomBlurhash ? { blurhash: headlessBlossomBlurhash } : {}),
      };

      return {
        ...uploadResult,
        ...(Object.keys(resultNip94).length ? { nip94: resultNip94 } : {}),
        ...(uploadDimensions && (!operation?.headless || headlessBlossomDimensions)
          ? { dimensions: uploadDimensions }
          : {}),
        uploadProtocol: uploadDestination.protocol,
        sizeInfo
      };
    } catch (error) {
      // エラーハンドリング時の中止チェック
      if (operation?.headless && error instanceof AuthenticationRequiredError) {
        throw error;
      }

      if (this.isUploadAborted(operation?.signal)) {
        return {
          success: false,
          error: 'Upload aborted by user',
          sizeInfo,
          aborted: true
        };
      }

      if (devMode) {
        console.error("[dev] Upload error", {
          stage: 'upload',
          reason: 'unexpected',
        });
      }
      const errorMessage = error instanceof Error ? error.message : String(error);

      // ユーザーによる中止の場合
      if (errorMessage.includes('aborted by user')) {
        return {
          success: false,
          error: errorMessage,
          sizeInfo,
          aborted: true
        };
      }

      // Service Workerが原因の可能性がある場合のヒントを追加
      const enhancedError = errorMessage.includes('Failed to fetch')
        ? `${errorMessage} (Service Workerが画像アップロードをブロックしている可能性があります)`
        : errorMessage;
      return { success: false, error: enhancedError,
        ...(['reactionUnsupportedImage', 'reactionImageTransformFailed'].includes(errorMessage)
          ? { errorCode: errorMessage as 'reactionUnsupportedImage' | 'reactionImageTransformFailed' } : {}) };
    }
  }

  /** Full Web Component path: share the normal processing and transport, without post UI side effects. */
  async uploadFileForHost(
    file: File,
    destination: UploadDestination,
    signal: AbortSignal,
  ): Promise<FileUploadResponse> {
    return await this.uploadFile(
      file,
      DEFAULT_API_URL,
      false,
      undefined,
      undefined,
      destination,
      { signal, headless: true },
    );
  }

  async uploadMultipleFiles(
    files: File[],
    apiUrl: string = DEFAULT_API_URL,
    onProgress?: (progress: UploadProgress) => void,
    devMode: boolean = false,
    metadataList?: Array<Record<string, string | number | undefined> | undefined>,
    callbacks?: UploadInfoCallbacks,
    destination?: UploadDestination
  ): Promise<FileUploadResponse[]> {
    if (!files?.length) return [];
    const results: FileUploadResponse[] = new Array(files.length);
    let completed = 0, failed = 0, aborted = 0;
    const updateProgress = () => onProgress?.({
      completed, failed, aborted, total: files.length, inProgress: completed + failed + aborted < files.length
    });
    updateProgress();

    // 順次実行に変更し、中止時は即座に終了
    for (let index = 0; index < files.length; index++) {
      // 中止フラグチェック
      if (this.isUploadAborted()) {
        // 残りのファイルをabortedとしてマーク
        for (let i = index; i < files.length; i++) {
          results[i] = { success: false, aborted: true };
          aborted++;
        }
        updateProgress();
        break;
      }

      const file = files[index];
      try {
        const meta = metadataList ? metadataList[index] : undefined;
        const result = await this.uploadFile(file, apiUrl, devMode, meta, callbacks, destination);
        results[index] = result;
        if (result.success) {
          completed++;
        } else if (result.aborted) {
          aborted++;
        } else {
          failed++;
        }
        updateProgress();
      } catch (error) {
        results[index] = { success: false, error: error instanceof Error ? error.message : String(error) };
        failed++;
        updateProgress();
      }
    }

    return results;
  }

  async uploadFileWithCallbacks(
    file: File,
    apiUrl: string = DEFAULT_API_URL,
    callbacks?: UploadInfoCallbacks,
    devMode: boolean = false,
    metadata?: Record<string, string | number | undefined>,
    destination?: UploadDestination,
    operation?: { signal?: AbortSignal }
  ): Promise<FileUploadResponse> {
    callbacks?.onProgress?.({ completed: 0, failed: 0, aborted: 0, total: 1, inProgress: true });
    try {
      const result = await this.uploadFile(file, apiUrl, devMode, metadata, callbacks, destination, operation);
      callbacks?.onProgress?.({
        completed: result.success ? 1 : 0,
        failed: (!result.success && !result.aborted) ? 1 : 0,
        aborted: result.aborted ? 1 : 0,
        total: 1,
        inProgress: false
      });

      // 中止された場合はサイズ情報表示をスキップ
      if (result.success && result.sizeInfo && !result.aborted) {
        this.updateImageSizeInfo(result.sizeInfo);
      }
      return result;
    } catch (error) {
      callbacks?.onProgress?.({ completed: 0, failed: 1, aborted: 0, total: 1, inProgress: false });
      return { success: false, error: error instanceof Error ? error.message : String(error) };
    }
  }

  async uploadMultipleFilesWithCallbacks(
    files: File[],
    apiUrl: string = DEFAULT_API_URL,
    callbacks?: UploadInfoCallbacks,
    metadataList?: Array<Record<string, string | number | undefined> | undefined>,
    destination?: UploadDestination
  ): Promise<FileUploadResponse[]> {
    if (!files?.length) return [];

    // 処理開始を即座に通知（圧縮開始前）
    callbacks?.onProgress?.({
      completed: 0,
      failed: 0,
      aborted: 0,
      total: files.length,
      inProgress: true
    });

    const results = await this.uploadMultipleFiles(
      files,
      apiUrl,
      callbacks?.onProgress,
      import.meta.env.MODE === "development",
      metadataList,
      callbacks,
      destination
    );

    // 中止された場合はサイズ情報表示をスキップ
    if (!this.isUploadAborted()) {
      const firstSuccess = results.find(r => r.success && r.sizeInfo);
      if (firstSuccess?.sizeInfo) {
        this.updateImageSizeInfo(firstSuccess.sizeInfo);
      }
    }

    return results;
  }


  // --- 共有メディア処理の統一メソッド ---
  async getSharedMediaFromServiceWorker(): Promise<SharedMediaData | null> {
    if (
      !getAppRuntimeEnvironment().serviceWorkerEnabled
      || !this.dependencies.navigator?.serviceWorker?.controller
    ) return null;

    try {
      const reply = await requestServiceWorker(
        this.dependencies.navigator.serviceWorker.controller,
        { action: 'getSharedMedia' },
        3000,
      );
      if (reply.status === 'error') throw reply.error;
      if (reply.status !== 'reply') return null;
      const data = reply.data as { type?: unknown; data?: SharedMediaData } | null | undefined;
      return data?.type === 'SHARED_MEDIA' ? data.data ?? null : null;
    } catch {
      console.error('Service Workerからの共有メディア取得に失敗', {
        stage: 'shared-media',
        reason: 'unexpected',
      });
      return null;
    }
  }

  checkIfOpenedFromShare(): boolean {
    if (!this.dependencies.window?.location) return false;
    return new URLSearchParams(this.dependencies.window.location.search).get('shared') === 'true';
  }

  // 共有メディアの包括的な処理メソッド
  async processSharedMediaOnLaunch(): Promise<SharedMediaProcessingResult> {
    try {
      // Service Workerから取得を試行
      const sharedData = await this.getSharedMediaFromServiceWorker();
      if (sharedData?.images?.length) {
        return {
          success: true,
          data: sharedData,
          fromServiceWorker: true
        };
      }

      // IndexedDBフォールバック（必要に応じて実装）
      // この部分はshareHandler.tsから移行

      return {
        success: false,
        error: '共有メディアが見つかりません'
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }
}
