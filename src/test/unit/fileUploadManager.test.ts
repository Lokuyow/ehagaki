import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { FileUploadManager } from '../../lib/fileUploadManager';
import { MimeTypeSupport } from '../../lib/mimeTypeSupport';
import { setImageSizeInfoFromFileSize } from '../../stores/uploadStore.svelte';
import { createTestFile } from '../fileTestUtils';
import type {
    FileUploadDependencies,
    CompressionService,
    AuthService,
    SharedMediaData,
    UploadDestination
} from '../../lib/types';

const postMediaCacheServiceMock = vi.hoisted(() => ({
    persistUploadedMedia: vi.fn(),
}));

vi.mock('@ehagaki/nostr-login-core/signedEventResult', async (importOriginal) => ({
    ...await importOriginal<typeof import('@ehagaki/nostr-login-core/signedEventResult')>(),
    validateSignedEventResult: (_template: unknown, signedEvent: unknown) => signedEvent,
}));

vi.mock('../../lib/postMediaCacheService', () => ({
    postMediaCacheService: postMediaCacheServiceMock,
}));

vi.mock("../../lib/utils/fileSizeUtils", () => ({
    createFileSizeInfo: vi.fn((original, compressed, wasCompressed, originalName, compressedName, wasSkipped) => ({
        originalSize: original,
        compressedSize: compressed,
        wasCompressed,
        compressionRatio: Math.round((1 - compressed / original) * 100),
        sizeReduction: `${Math.ceil(original / 1024)}KB → ${Math.ceil(compressed / 1024)}KB`,
        originalFilename: originalName,
        compressedFilename: compressedName,
        wasSkipped
    })),
}));

vi.mock("../../lib/utils/fileUtils", () => ({
    calculateSHA256Hex: vi.fn(async () => "a".repeat(64)),
    getImageDimensions: vi.fn(async () => ({ width: 100, height: 200 })),
    renameByMimeType: vi.fn((name, type) => name)
}));

vi.mock("../../lib/debug", () => ({
    showCompressedImagePreview: vi.fn()
}));

vi.mock("../../stores/uploadStore.svelte", async () => {
    const { createUploadStoreLocalMock } = await import('../mocks/storeModules');
    return createUploadStoreLocalMock({
        setImageSizeInfoFromFileSize: vi.fn(),
    });
});

vi.mock("../../lib/tags/imetaTag", () => ({
    generateBlurhashForFile: vi.fn(async () => "blurhash123"),
    createPlaceholderUrl: vi.fn(async () => "placeholder-url")
}));



vi.mock("nostr-tools/nip98", () => ({
    getToken: vi.fn(async () => "Bearer mock-token")
}));

vi.mock("@rx-nostr/crypto", () => ({
    seckeySigner: vi.fn(() => ({
        signEvent: vi.fn(async (event) => ({ ...event, sig: "mock-signature" }))
    }))
}));

// --- モッククラス定義 ---
class MockStorage implements Storage {
    private store: Record<string, string> = {};

    get length() { return Object.keys(this.store).length; }

    getItem(key: string): string | null {
        return this.store[key] || null;
    }

    setItem(key: string, value: string): void {
        this.store[key] = value;
    }

    removeItem(key: string): void {
        delete this.store[key];
    }

    clear(): void {
        this.store = {};
    }

    key(index: number): string | null {
        const keys = Object.keys(this.store);
        return keys[index] || null;
    }
}

class MockCrypto implements SubtleCrypto {
    async digest(algorithm: string, data: BufferSource): Promise<ArrayBuffer> {
        // モック実装：固定のハッシュ値を返す
        const hash = new Uint8Array(32);
        hash.fill(0x12); // 固定値で埋める
        return hash.buffer;
    }

    // 他のメソッドは未実装（テストで使用しない）
    decrypt = vi.fn();
    deriveBits = vi.fn();
    deriveKey = vi.fn();
    encrypt = vi.fn();
    exportKey = vi.fn();
    generateKey = vi.fn();
    importKey = vi.fn();
    sign = vi.fn();
    unwrapKey = vi.fn();
    verify = vi.fn();
    wrapKey = vi.fn();
}

class MockDocument {
    createElement(tagName: string): any {
        if (tagName === 'canvas') {
            return {
                width: 0,
                height: 0,
                getContext: (contextType: string) => {
                    if (contextType === '2d') {
                        return {
                            fillStyle: '',
                            fillRect: vi.fn(),
                        };
                    }
                    return null;
                },
                toDataURL: (type?: string, quality?: number) => {
                    if (type === 'image/webp') {
                        // WebP品質テストのために異なる長さを返す
                        return quality && quality < 0.5
                            ? 'data:image/webp;base64,shortdata'
                            : 'data:image/webp;base64,longerdata';
                    }
                    return `data:${type || 'image/png'};base64,mockdata`;
                }
            };
        }
        return {};
    }
}

// --- MockResponse クラスの実装 ---
class MockResponse {
    public readonly body: ReadableStream<Uint8Array> | null = null;
    public readonly bodyUsed: boolean = false;
    public readonly headers: Headers = new Headers();
    public readonly redirected: boolean = false;
    public readonly statusText: string = 'OK';
    public readonly type: ResponseType = 'basic';
    public readonly url: string = '';

    constructor(
        public readonly ok: boolean,
        public readonly status: number,
        private jsonData: any
    ) { }

    async arrayBuffer(): Promise<ArrayBuffer> {
        return new ArrayBuffer(0);
    }

    async blob(): Promise<Blob> {
        return new Blob();
    }

    async formData(): Promise<FormData> {
        return new FormData();
    }

    async json(): Promise<any> {
        return this.jsonData;
    }

    async text(): Promise<string> {
        return JSON.stringify(this.jsonData);
    }

    async bytes(): Promise<Uint8Array> {
        // Return an empty Uint8Array for mock
        return new Uint8Array(0);
    }

    clone(): MockResponse {
        return new MockResponse(this.ok, this.status, this.jsonData);
    }
}

function createMockResponse(ok: boolean, status: number, jsonData: any): Response {
    return new MockResponse(ok, status, jsonData) as Response;
}

function createMockFile(name: string, type: string, size: number): File {
    if (size > 10 * 1024 * 1024) {
        const buffer = new ArrayBuffer(Math.min(size, 1024));
        return createTestFile({ name, type, content: buffer });
    }

    const bytes = new Uint8Array(Math.min(size, 1024));
    for (let index = 0; index < bytes.length; index += 1) {
        bytes[index] = index % 256;
    }

    return createTestFile({ name, type, content: bytes });
}

function createMockDependencies(): FileUploadDependencies {
    return {
        localStorage: new MockStorage(),
        fetch: vi.fn(),
        crypto: new MockCrypto(),
        document: new MockDocument() as any,
        window: {
            location: { search: '' }
        } as any,
        navigator: {
            serviceWorker: {
                controller: null
            }
        } as any,
        setImageSizeInfoFromFileSize: vi.fn(),
    };
}

// --- MimeTypeSupport テスト ---
describe('MimeTypeSupport', () => {
    let mimeSupport: MimeTypeSupport;
    let mockDocument: MockDocument;

    beforeEach(() => {
        mockDocument = new MockDocument();
        mimeSupport = new MimeTypeSupport(mockDocument as any);
    });

    it('WebP品質サポートを正しく検出する', async () => {
        const result = await mimeSupport.canEncodeWebpWithQuality();
        expect(result).toBe(true);
    });

    it('MIMEタイプのサポートを正しく検出する', () => {
        expect(mimeSupport.canEncodeMimeType('image/webp')).toBe(true);
        expect(mimeSupport.canEncodeMimeType('image/jpeg')).toBe(true);
        expect(mimeSupport.canEncodeMimeType('')).toBe(false);
    });

    it('documentが未定義の場合はfalseを返す', () => {
        const mimeSupport2 = new MimeTypeSupport(undefined);
        expect(mimeSupport2.canEncodeMimeType('image/jpeg')).toBe(false);
    });
});

// --- FileUploadManager メインテスト ---
describe('FileUploadManager', () => {
    let uploadManager: FileUploadManager;
    let mockDependencies: FileUploadDependencies;
    let mockFetch: ReturnType<typeof vi.fn<typeof fetch>>;

    beforeEach(() => {
        mockDependencies = createMockDependencies();
        mockFetch = vi.fn<typeof fetch>();
        mockDependencies.fetch = mockFetch;
        vi.spyOn(window, 'Image').mockImplementation(function () {
            const image = {
                onload: null as (() => void) | null,
                onerror: null as (() => void) | null,
                src: '',
            };

            setTimeout(() => {
                image.onload?.();
            }, 0);

            return image as unknown as HTMLImageElement;
        });
        uploadManager = new FileUploadManager(mockDependencies);
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    describe('ファイルバリデーション', () => {
        it('有効な画像ファイルを受け入れる', () => {
            const file = createMockFile('test.jpg', 'image/jpeg', 1000000); // 1MB
            const result = uploadManager.validateImageFile(file);
            expect(result.isValid).toBe(true);
        });

        it('画像以外のファイルを拒否する', () => {
            const file = createMockFile('test.txt', 'text/plain', 1000);
            const result = uploadManager.validateImageFile(file);
            expect(result.isValid).toBe(false);
            expect(result.errorMessage).toBe('only_images_allowed');
        });

        it('大きすぎるファイルを拒否する', () => {
            // メモリを消費しない方法でファイルサイズをテスト
            const file = new File([], 'large.jpg', { type: 'image/jpeg' });

            // ファイルサイズを直接設定（テスト用のモック）
            Object.defineProperty(file, 'size', {
                value: 1024 * 1024 * 1024 + 1, // 1GB + 1 (MAX_FILE_SIZE は 1GB)
                writable: false
            });

            const result = uploadManager.validateImageFile(file);
            expect(result.isValid).toBe(false);
            expect(result.errorMessage).toBe('file_too_large');
        });
    });

    describe('メディアファイルバリデーション', () => {
        it.each([
            ['photo.jpg', 'image/jpeg'],
            ['movie.mp4', 'video/mp4'],
            ['voice.mp3', 'audio/mpeg'],
            ['voice.m4a', 'audio/mp4'],
            ['voice.opus', 'audio/ogg'],
            ['voice.wav', 'audio/wav'],
        ])('%s (%s) を受け入れる', (name, type) => {
            const result = uploadManager.validateMediaFile(createMockFile(name, type, 1000));
            expect(result.isValid).toBe(true);
        });

        it('画像・動画・音声以外を拒否する', () => {
            const result = uploadManager.validateMediaFile(createMockFile('doc.pdf', 'application/pdf', 1000));
            expect(result).toEqual({ isValid: false, errorMessage: 'unsupported_media_type' });
        });
    });

    describe('ファイルアップロード', () => {
        it('音声ファイルは圧縮サービスを通さず原本をアップロードする', async () => {
            const file = new File([new Uint8Array([1, 2, 3])], 'voice.mp3', { type: 'audio/mpeg' });
            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };
            const mockImageCompression = {
                compress: vi.fn(),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn(),
            } as CompressionService & { hasCompressionSettings: () => boolean };
            const mockVideoCompression = {
                compress: vi.fn(),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn(),
            } as CompressionService & { hasCompressionSettings: () => boolean };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockImageCompression,
                mockVideoCompression,
            );

            mockFetch.mockResolvedValue(createMockResponse(true, 200, {
                status: 'success',
                nip94_event: {
                    tags: [['url', 'https://example.com/voice.mp3']]
                }
            }));

            const result = await uploadManager.uploadFile(file);

            expect(result.success).toBe(true);
            expect(result.url).toBe('https://example.com/voice.mp3');
            expect(result.dimensions).toBeUndefined();
            expect(result.nip94?.dim).toBeUndefined();
            expect(result.sizeInfo).toMatchObject({
                originalSize: file.size,
                compressedSize: file.size,
                wasCompressed: false,
            });
            expect(mockImageCompression.compress).not.toHaveBeenCalled();
            expect(mockVideoCompression.compress).not.toHaveBeenCalled();
            const body = mockFetch.mock.calls[0][1]?.body as FormData;
            expect(body.get('file')).toBe(file);
        });

        it('注入された中止判定で圧縮と送信に進まずabortedを返す', async () => {
            const file = createMockFile('test.jpg', 'image/jpeg', 1000);
            const isUploadAborted = vi.fn(() => true);
            mockDependencies.isUploadAborted = isUploadAborted;

            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };
            const mockCompressionService = {
                compress: vi.fn(),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn()
            } as CompressionService & { hasCompressionSettings: () => boolean };
            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockCompressionService
            );

            const result = await uploadManager.uploadFile(file);

            expect(result).toEqual({
                success: false,
                error: 'Upload aborted by user',
                aborted: true
            });
            expect(isUploadAborted).toHaveBeenCalled();
            expect(mockCompressionService.compress).not.toHaveBeenCalled();
            expect(mockAuthService.buildAuthHeader).not.toHaveBeenCalled();
            expect(mockFetch).not.toHaveBeenCalled();
        });

        it('画像圧縮サービスが中止を返した場合はremote uploadへ進まない', async () => {
            const file = createMockFile('aborted-during-compression.jpg', 'image/jpeg', 1000);
            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };
            const mockCompressionService = {
                compress: vi.fn().mockResolvedValue({
                    file,
                    wasCompressed: false,
                    wasSkipped: false,
                    aborted: true,
                }),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn(),
            } as CompressionService & { hasCompressionSettings: () => boolean };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockCompressionService,
            );

            const result = await uploadManager.uploadFileWithCallbacks(file);

            expect(result).toEqual({
                success: false,
                error: 'Upload aborted by user',
                aborted: true,
            });
            expect(mockCompressionService.compress).toHaveBeenCalledWith(file);
            expect(mockAuthService.buildAuthHeader).not.toHaveBeenCalled();
            expect(mockFetch).not.toHaveBeenCalled();
        });

        it('成功時に正しいレスポンスを返す', async () => {
            const file = createMockFile('test.jpg', 'image/jpeg', 1000); // 1KB

            // 認証モック
            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };

            // 圧縮サービスモック
            const mockCompressionService = {
                compress: vi.fn().mockResolvedValue({
                    file,
                    wasCompressed: false,
                    wasSkipped: false
                }),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn()
            } as CompressionService & { hasCompressionSettings: () => boolean };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockCompressionService
            );

            // 成功レスポンスをモック
            mockFetch.mockResolvedValue(createMockResponse(true, 200, {
                status: 'success',
                nip94_event: {
                    tags: [['url', 'https://example.com/image.jpg']]
                }
            }));

            const result = await uploadManager.uploadFile(file);

            expect(result.success).toBe(true);
            expect(result.url).toBe('https://example.com/image.jpg');
            expect(mockAuthService.buildAuthHeader).toHaveBeenCalledWith(
                expect.any(String),
                'POST'
            );
        });

        it('成功時に圧縮後ファイルを投稿履歴メディアキャッシュへ保存する', async () => {
            const file = createMockFile('cached.webp', 'image/webp', 1000);
            const compressedFile = new File([new Uint8Array([1, 2, 3, 4])], 'cached.webp', {
                type: 'image/webp',
            });

            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };

            const mockCompressionService = {
                compress: vi.fn().mockResolvedValue({
                    file: compressedFile,
                    wasCompressed: true,
                    wasSkipped: false
                }),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn()
            } as CompressionService & { hasCompressionSettings: () => boolean };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockCompressionService
            );
            vi.mocked(postMediaCacheServiceMock.persistUploadedMedia).mockResolvedValue(null);

            mockFetch.mockResolvedValue(createMockResponse(true, 200, {
                status: 'success',
                nip94_event: {
                    tags: [['url', 'https://example.com/cached.webp']]
                }
            }));

            const result = await uploadManager.uploadFile(file);

            expect(result.success).toBe(true);
            expect(postMediaCacheServiceMock.persistUploadedMedia).toHaveBeenCalledWith({
                url: 'https://example.com/cached.webp',
                file: compressedFile,
                mimeType: 'image/webp',
            });
        });

        it('headless upload passes its local signal and skips post-media persistence', async () => {
            const file = createMockFile('host.png', 'image/png', 1000);
            const signalController = new AbortController();
            const mockCompressionService = {
                compress: vi.fn().mockResolvedValue({ file, wasCompressed: false, wasSkipped: true }),
                hasCompressionSettings: vi.fn().mockReturnValue(false),
                setProgressCallback: vi.fn(),
                abort: vi.fn(),
            } as unknown as CompressionService;
            uploadManager = new FileUploadManager(
                mockDependencies,
                { buildAuthHeader: vi.fn() },
                mockCompressionService,
            );
            vi.mocked(postMediaCacheServiceMock.persistUploadedMedia).mockClear();
            mockFetch.mockResolvedValue(createMockResponse(true, 200, {
                url: 'https://example.com/host.png',
            }));
            const destination: UploadDestination = {
                id: 'headless-custom',
                pubkeyHex: null,
                name: 'Custom HTTP',
                protocol: 'custom-http',
                serverUrl: 'https://upload.example.com',
                isDefault: true,
                enabled: true,
                createdAt: 1,
                updatedAt: 1,
                capabilities: {
                    maxUploadSize: null,
                    supportedMimeTypes: [],
                    supportsDelete: false,
                    supportsList: false,
                    supportsMirror: false,
                    supportsMediaOptimization: false,
                    authRequired: false,
                    source: 'test',
                },
                auth: { type: 'none' },
                schemaVersion: 1,
            };

            const result = await uploadManager.uploadFileForHost(file, destination, signalController.signal);

            expect(result).toMatchObject({ success: true, url: 'https://example.com/host.png', uploadProtocol: 'custom-http' });
            expect(result.nip94).toBeUndefined();
            expect(result.dimensions).toBeUndefined();
            expect(mockCompressionService.compress).toHaveBeenCalledWith(file, { signal: signalController.signal });
            expect(mockFetch).toHaveBeenCalledWith('https://upload.example.com', expect.objectContaining({ signal: signalController.signal }));
            expect(postMediaCacheServiceMock.persistUploadedMedia).not.toHaveBeenCalled();
            expect(mockDependencies.setImageSizeInfoFromFileSize).not.toHaveBeenCalled();
        });

        it('保存済みアップロード先がない場合はロケール既定の送信先を使うが localStorage へは書き戻さない', async () => {
            const file = createMockFile('test.jpg', 'image/jpeg', 1000);

            mockDependencies.navigator = {
                language: 'ja-JP',
                serviceWorker: {
                    controller: null,
                },
            } as any;

            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };

            const mockCompressionService = {
                compress: vi.fn().mockResolvedValue({
                    file,
                    wasCompressed: false,
                    wasSkipped: false
                }),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn()
            } as CompressionService & { hasCompressionSettings: () => boolean };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockCompressionService
            );

            mockFetch.mockResolvedValue(createMockResponse(true, 200, {
                status: 'success',
                nip94_event: {
                    tags: [['url', 'https://example.com/image.jpg']]
                }
            }));

            await uploadManager.uploadFile(file);

            expect(mockAuthService.buildAuthHeader).toHaveBeenCalledWith(
                'https://yabu.me/api/v2/media',
                'POST'
            );
            expect(mockFetch).toHaveBeenCalledWith(
                'https://yabu.me/api/v2/media',
                expect.objectContaining({ method: 'POST', redirect: 'error' })
            );
            expect(mockDependencies.localStorage.getItem('uploadEndpoint')).toBeNull();
        });

        it('destination が指定された場合は legacy uploadEndpoint を読まず Blossom adapter で送信する', async () => {
            const file = createMockFile('test.jpg', 'image/jpeg', 1000);
            mockDependencies.localStorage.setItem('uploadEndpoint', 'https://nostr.build/api/v2/nip96/upload');
            const signer = {
                getPublicKey: vi.fn().mockResolvedValue('f'.repeat(64)),
                signEvent: vi.fn().mockImplementation(async (event) => ({
                    ...event,
                    id: 'signed-event',
                    pubkey: 'f'.repeat(64),
                    sig: 'signature',
                })),
            };

            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token'),
                getBlossomSigner: vi.fn().mockResolvedValue(signer),
            };
            const mockCompressionService = {
                compress: vi.fn().mockResolvedValue({
                    file,
                    wasCompressed: false,
                    wasSkipped: false
                }),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn()
            } as CompressionService & { hasCompressionSettings: () => boolean };
            const destination: UploadDestination = {
                id: 'blossom-band',
                pubkeyHex: null,
                name: 'blossom.band',
                protocol: 'blossom',
                serverUrl: 'https://npub1example.blossom.band',
                presetId: 'blossom-band',
                isDefault: true,
                enabled: true,
                createdAt: 1,
                updatedAt: 1,
                capabilities: {
                    maxUploadSize: null,
                    supportedMimeTypes: [],
                    supportsDelete: true,
                    supportsList: true,
                    supportsMirror: false,
                    supportsMediaOptimization: false,
                    authRequired: true,
                    source: 'preset',
                },
                auth: { type: 'blossom-bud11' },
                schemaVersion: 1,
            };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockCompressionService
            );
            mockFetch
                .mockResolvedValueOnce(new Response(JSON.stringify({
                    url: `https://blossom.band/${"a".repeat(64)}.jpg`,
                    sha256: "a".repeat(64),
                    size: file.size,
                    type: file.type,
                    uploaded: 1_700_000_000,
                }), {
                    status: 200,
                    headers: { 'content-type': 'application/json' },
                }))
                .mockResolvedValueOnce(new Response(null, {
                    status: 200,
                    headers: { 'content-type': file.type },
                }));

            const result = await uploadManager.uploadFile(
                file,
                'https://nostr.build/api/v2/nip96/upload',
                false,
                undefined,
                undefined,
                destination,
            );

            expect(result.success).toBe(true);
            expect(result.uploadProtocol).toBe('blossom');
            expect(result.nip94).toEqual(expect.objectContaining({
                size: String(file.size),
                dim: '100x200',
            }));
            expect(result.dimensions).toEqual(expect.objectContaining({ width: 100, height: 200 }));
            expect(mockAuthService.buildAuthHeader).not.toHaveBeenCalled();
            expect(mockAuthService.getBlossomSigner).toHaveBeenCalledTimes(1);
            expect(mockFetch).toHaveBeenCalledWith(
                'https://npub1example.blossom.band/upload',
                expect.objectContaining({
                    method: 'PUT',
                }),
            );
        });

        it('圧縮後画像サイズを nip94 metadata に反映する', async () => {
            const originalFile = createMockFile('test.jpg', 'image/jpeg', 5000);
            const compressedFile = createMockFile('test.webp', 'image/webp', 2000);

            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };

            const mockCompressionService = {
                compress: vi.fn().mockResolvedValue({
                    file: compressedFile,
                    wasCompressed: true,
                    wasSkipped: false
                }),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn()
            } as CompressionService & { hasCompressionSettings: () => boolean };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockCompressionService
            );

            mockFetch.mockResolvedValue(createMockResponse(true, 200, {
                status: 'success',
                nip94_event: {
                    tags: [['url', 'https://example.com/image.webp']]
                }
            }));

            const result = await uploadManager.uploadFile(originalFile);

            expect(result.success).toBe(true);
            expect(result.nip94).toEqual(expect.objectContaining({
                size: String(compressedFile.size),
                dim: '100x200',
            }));
            expect(result.dimensions).toEqual(expect.objectContaining({ width: 100, height: 200 }));
        });

        it('uploadFileWithCallbacks 成功時にサイズ情報表示 action を呼び出す', async () => {
            const file = createMockFile('test.jpg', 'image/jpeg', 1000);

            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };

            const mockCompressionService = {
                compress: vi.fn().mockResolvedValue({
                    file,
                    wasCompressed: false,
                    wasSkipped: false
                }),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn()
            } as CompressionService & { hasCompressionSettings: () => boolean };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockCompressionService
            );

            mockFetch.mockResolvedValue(createMockResponse(true, 200, {
                status: 'success',
                nip94_event: {
                    tags: [['url', 'https://example.com/image.jpg']]
                }
            }));

            await uploadManager.uploadFileWithCallbacks(file);

            expect(mockDependencies.setImageSizeInfoFromFileSize).toHaveBeenCalledWith(
                expect.objectContaining({
                    originalSize: file.size,
                    compressedSize: file.size,
                    originalFilename: file.name,
                    compressedFilename: file.name,
                })
            );
        });

        it('注入されたサイズ情報 callback を優先して呼ぶ', async () => {
            const file = createMockFile('test.jpg', 'image/jpeg', 1000);
            const injectedSetImageSizeInfo = vi.fn();
            mockDependencies.setImageSizeInfoFromFileSize = injectedSetImageSizeInfo;

            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };

            const mockCompressionService = {
                compress: vi.fn().mockResolvedValue({
                    file,
                    wasCompressed: false,
                    wasSkipped: false
                }),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn()
            } as CompressionService & { hasCompressionSettings: () => boolean };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockCompressionService
            );

            mockFetch.mockResolvedValue(createMockResponse(true, 200, {
                status: 'success',
                nip94_event: {
                    tags: [['url', 'https://example.com/image.jpg']]
                }
            }));

            await uploadManager.uploadFileWithCallbacks(file);

            expect(injectedSetImageSizeInfo).toHaveBeenCalledTimes(1);
            expect(setImageSizeInfoFromFileSize).not.toHaveBeenCalled();
        });

        it('初回NIP-96 requestのnetwork errorを安全停止として処理する', async () => {
            const file = createMockFile('test.jpg', 'image/jpeg', 1000); // 1KB

            // 認証サービスをモックして認証エラーを回避
            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };

            // 圧縮サービスもモック
            const mockCompressionService = {
                compress: vi.fn().mockResolvedValue({
                    file,
                    wasCompressed: false,
                    wasSkipped: false
                }),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn()
            } as CompressionService & { hasCompressionSettings: () => boolean };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockCompressionService
            );

            mockFetch.mockRejectedValue(new Error('Network error'));

            const result = await uploadManager.uploadFile(file);

            expect(result.success).toBe(false);
            expect(result).toEqual(expect.objectContaining({
                errorCode: 'nip96UploadRequestBlocked',
                error: 'The upload request could not be completed safely',
            }));
        });

        it('処理URLによる非同期処理を正しく扱う', async () => {
            const file = createMockFile('test.jpg', 'image/jpeg', 1000); // 1KB

            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService
            );

            // 最初のレスポンス（処理URL返却）
            mockFetch.mockResolvedValueOnce(createMockResponse(true, 202, {
                processing_url: 'https://example.com/process/123'
            }));

            // 処理状況確認レスポンス（完了）
            mockFetch.mockResolvedValueOnce(createMockResponse(true, 201, {
                status: 'success',
                nip94_event: {
                    tags: [['url', 'https://example.com/final.jpg']]
                }
            }));

            const result = await uploadManager.uploadFile(file);

            expect(result.success).toBe(true);
            expect(result.url).toBe('https://example.com/final.jpg');
            expect(mockFetch).toHaveBeenCalledTimes(3);
        });
    });

    describe('複数ファイルアップロード', () => {
        it('複数ファイルを並列アップロードする', async () => {
            const files = [
                createMockFile('test1.jpg', 'image/jpeg', 1000), // 1KB
                createMockFile('test2.jpg', 'image/jpeg', 1000)  // 1KB
            ];

            // 認証サービスをモックして認証エラーを回避
            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };

            // 圧縮サービスもモック
            const mockCompressionService = {
                compress: vi.fn().mockImplementation(async (file: File) => ({
                    file,
                    wasCompressed: false,
                    wasSkipped: false
                })),
                hasCompressionSettings: vi.fn().mockReturnValue(true),
                setProgressCallback: vi.fn(),
                abort: vi.fn()
            } as CompressionService & { hasCompressionSettings: () => boolean };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService,
                mockCompressionService
            );

            mockFetch.mockResolvedValue(createMockResponse(true, 200, {
                status: 'success',
                nip94_event: {
                    tags: [['url', 'https://example.com/uploaded.jpg']]
                }
            }));

            const progressCallback = vi.fn();
            const results = await uploadManager.uploadMultipleFiles(
                files,
                'https://api.example.com',
                progressCallback
            );

            expect(results).toHaveLength(2);
            expect(results.every(r => r.success)).toBe(true);
            expect(progressCallback).toHaveBeenCalledWith({
                completed: 2,
                failed: 0,
                aborted: 0,
                total: 2,
                inProgress: false
            });
        });
    });

    describe('共有画像処理', () => {
        it('共有フラグを正しく検出する', () => {
            mockDependencies.window = {
                location: { search: '?shared=true' }
            } as any;

            uploadManager = new FileUploadManager(mockDependencies);

            expect(uploadManager.checkIfOpenedFromShare()).toBe(true);
        });

        it('Service Workerから共有画像を取得する', async () => {
            const mockController = {
                postMessage: vi.fn()
            };

            mockDependencies.navigator = {
                serviceWorker: {
                    controller: mockController
                }
            } as any;

            uploadManager = new FileUploadManager(mockDependencies);

            // MessageChannelのモック
            const mockMessageChannel = {
                port1: { onmessage: null as any },
                port2: {}
            };

            Object.defineProperty(window, 'MessageChannel', {
                value: vi.fn().mockImplementation(function () {
                    return mockMessageChannel;
                }),
                writable: true
            });

            const getSharedPromise = uploadManager.getSharedMediaFromServiceWorker();

            // 非同期でメッセージを送信
            setTimeout(() => {
                const mockSharedData: SharedMediaData = {
                    images: [createMockFile('shared.jpg', 'image/jpeg', 1000000)],
                    metadata: [{ name: 'shared.jpg' }]
                };

                if (mockMessageChannel.port1.onmessage) {
                    mockMessageChannel.port1.onmessage({
                        data: {
                            type: 'SHARED_MEDIA',
                            data: mockSharedData
                        }
                    } as any);
                }
            }, 10);

            const result = await getSharedPromise;

            expect(mockController.postMessage).toHaveBeenCalledWith(
                { action: 'getSharedMedia' },
                [mockMessageChannel.port2]
            );
            expect(result).toBeTruthy();
            expect(result?.images[0].name).toBe('shared.jpg');
        });

        it('共有メディアの包括的な処理', async () => {
            // Service Workerコントローラーがある場合
            mockDependencies.navigator = {
                serviceWorker: {
                    controller: { postMessage: vi.fn() }
                }
            } as any;

            uploadManager = new FileUploadManager(mockDependencies);

            const result = await uploadManager.processSharedMediaOnLaunch();

            // Service Workerから取得を試行することを確認
            expect(result.success).toBeDefined();
        });
    });

    describe('エラーハンドリング', () => {
        it('ファイルが選択されていない場合のエラー', async () => {
            const result = await uploadManager.uploadFile(null as any);
            expect(result.success).toBe(false);
            expect(result.error).toBe('No file selected');
        });

        it('JSONパースエラーを適切に処理する', async () => {
            const file = createMockFile('test.jpg', 'image/jpeg', 1000); // 1KB

            // 認証サービスをモックして認証エラーを回避
            const mockAuthService: AuthService = {
                buildAuthHeader: vi.fn().mockResolvedValue('Bearer mock-token')
            };

            uploadManager = new FileUploadManager(
                mockDependencies,
                mockAuthService
            );

            // jsonメソッドが例外を投げるモックレスポンス
            const mockResponse = createMockResponse(true, 200, null);
            mockResponse.json = vi.fn().mockRejectedValue(new Error('Invalid JSON'));
            mockFetch.mockResolvedValue(mockResponse);

            const result = await uploadManager.uploadFile(file);

            expect(result.success).toBe(false);
            expect(result.error).toBe('Could not parse upload response');
        });
    });
});
