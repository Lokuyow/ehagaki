import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
    showUploadErrorMessage,
    uploadHelper,
} from "../../lib/uploadHelper";
import {
    performFileUpload,
    resolveCurrentUploadDestination,
} from "../../lib/normalUploadHelper";
import { generateBlurhashes, insertPlaceholdersIntoEditor } from "../../lib/editor/placeholderManager";
import { processFilesForUpload, prepareMetadataList } from "../../lib/utils/fileUtils";
import {
    setUploadProgress,
    videoCompressionProgressStore,
    imageCompressionProgressStore,
} from "../../stores/uploadStore.svelte";
import type {
    UploadHelperDependencies,
    FileUploadManagerInterface,
    FileValidationResult,
    FileUploadDependencies,
    AuthService,
    CompressionService,
    MimeTypeSupportInterface,
    PlaceholderEntry,
    UploadDestination,
} from "../../lib/types";
import { NodeSelection } from "prosemirror-state";
import { createTestFile } from "../fileTestUtils";

const uploadDestinationsRepositoryMock = vi.hoisted(() => ({
    getDefault: vi.fn(),
}));

const authStateMock = vi.hoisted(() => ({
    value: {
        isAuthenticated: false,
        pubkey: "",
        npub: "",
    },
}));

vi.mock("../../lib/storage/uploadDestinationsRepository", () => ({
    uploadDestinationsRepository: {
        getDefault: uploadDestinationsRepositoryMock.getDefault,
    },
}));

vi.mock("../../stores/authStore.svelte", () => ({
    authState: authStateMock,
}));

// imageSizeMapStoreをモック - パスを修正
vi.mock("../../stores/tagsStore.svelte", () => ({
    imageSizeMapStore: {
        update: vi.fn()
    }
}));

// その他の依存関係をモック
vi.mock("../../lib/fileUploadManager", () => ({
    FileUploadManager: vi.fn().mockImplementation(function () {
        return {
            validateImageFile: vi.fn(),
            generateBlurhashForFile: vi.fn(),
            uploadFileWithCallbacks: vi.fn(),
            uploadMultipleFilesWithCallbacks: vi.fn()
        };
    })
}));

vi.mock("../../lib/utils/editorNodeActions", () => ({
    removeAllPlaceholders: vi.fn(),
    findAndExecuteOnNode: vi.fn(),
    updateImageSizeMap: vi.fn()
}));

vi.mock("../../lib/utils/appUtils", () => ({
    getImageDimensions: vi.fn(),
    calculateSHA256Hex: vi.fn(),
    renameByMimeType: vi.fn(),
    generateSimpleUUID: vi.fn(() => "mock-uuid-123"),
    processFilesForUpload: vi.fn().mockImplementation(async (files: File[]) =>
        files.map((file: File, index: number) => ({
            file,
            index,
            ox: undefined,
            dimensions: { width: 100, height: 200, displayWidth: 100, displayHeight: 200 }
        }))
    ),
    prepareMetadataList: vi.fn((files) => files.map((f: File) => ({
        caption: f.name,
        expiration: "",
        size: f.size,
        alt: f.name,
        media_type: undefined,
        content_type: f.type || "",
        no_transform: "true"
    })))
}));

vi.mock("../../lib/tags/imetaTag", () => ({
    extractImageBlurhashMap: vi.fn(),
    getMimeTypeFromUrl: vi.fn(),
    calculateImageHash: vi.fn(),
    createImetaTag: vi.fn(async () => ["imeta-tag"])
}));

vi.mock("svelte", () => ({
    tick: vi.fn()
}));

// モックの依存関係を作成
const createMockDependencies = (): UploadHelperDependencies => {
    const defaultUploadDestination: UploadDestination = {
        id: "test-nip96",
        pubkeyHex: null,
        name: "Test NIP-96",
        protocol: "nip96",
        serverUrl: "https://endpoint",
        resolvedUploadUrl: "https://endpoint",
        presetId: "custom",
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
            authRequired: true,
            source: "manual",
        },
        auth: { type: "nip98" },
        schemaVersion: 1,
    };
    const mockFileUploadManager: FileUploadManagerInterface = {
        validateImageFile: vi.fn((file: File): FileValidationResult => {
            return file.type.startsWith('image/')
                ? { isValid: true }
                : { isValid: false, errorMessage: "only_images_allowed" };
        }),
        validateMediaFile: vi.fn((file: File): FileValidationResult => {
            const isImage = file.type.startsWith('image/');
            const isVideo = file.type.startsWith('video/');
            return (isImage || isVideo)
                ? { isValid: true }
                : { isValid: false, errorMessage: "only_images_or_videos_allowed" };
        }),
        generateBlurhashForFile: vi.fn(async () => "blurhash123"),
        uploadFileWithCallbacks: vi.fn(async (file: File) => ({
            success: true,
            url: `https://mock.com/${file.name}`,
            sizeInfo: { originalFilename: file.name, originalSize: file.size, compressedSize: file.size, wasCompressed: false, compressionRatio: 1, sizeReduction: "0%" }
        })),
        uploadMultipleFilesWithCallbacks: vi.fn(async (files: File[]) =>
            files.map((file, index) => ({
                success: true,
                url: `https://mock.com/image${index}.png`,
                sizeInfo: { originalFilename: file.name, originalSize: file.size, compressedSize: file.size, wasCompressed: false, compressionRatio: 1, sizeReduction: "0%" }
            }))
        )
    };

    return {
        localStorage: {
            getItem: vi.fn(() => "https://endpoint"),
            setItem: vi.fn(),
            removeItem: vi.fn(),
            clear: vi.fn(),
            key: vi.fn(),
            length: 0
        } as Storage,
        crypto: {
            digest: vi.fn(async () => new Uint8Array([1, 2, 3]).buffer)
        } as unknown as SubtleCrypto,
        tick: vi.fn(async () => { }),
        FileUploadManager: vi.fn(function (
            deps?: FileUploadDependencies,
            auth?: AuthService,
            imageCompression?: CompressionService,
            videoCompression?: CompressionService,
            mime?: MimeTypeSupportInterface
        ) {
            // 依存関係注入パターンに対応
            return mockFileUploadManager;
        }) as new (
            deps?: FileUploadDependencies,
            auth?: AuthService,
            imageCompression?: CompressionService,
            videoCompression?: CompressionService,
            mime?: MimeTypeSupportInterface
        ) => FileUploadManagerInterface,
        getImageDimensions: vi.fn(async () => ({ width: 100, height: 200, displayWidth: 100, displayHeight: 200 })),
        extractImageBlurhashMap: vi.fn(() => ({})),
        calculateImageHash: vi.fn(async () => "xhash"),
        getMimeTypeFromUrl: vi.fn(() => "image/png"),
        createImetaTag: vi.fn(async () => ["imeta-tag"]),
        imageSizeMapStore: {
            update: vi.fn()
        },
        resolveUploadDestination: vi.fn(async () => defaultUploadDestination),
    };
};

describe("uploadHelper", () => {
    let mockDependencies: UploadHelperDependencies;
    let currentEditor: any;

    beforeEach(() => {
        mockDependencies = createMockDependencies();
        // エディタモック - 必要なメソッドをすべて追加
        currentEditor = {
            chain: vi.fn(() => ({
                focus: vi.fn(() => ({
                    setImage: vi.fn(({ src }: { src: string }) => ({
                        run: vi.fn(() => true) // 成功を示すtrueを返す
                    })),
                    setTextSelection: vi.fn((_pos: number) => ({
                        insertContent: vi.fn((_content: string) => ({
                            setImage: vi.fn((_attrs: any) => ({
                                run: vi.fn(() => true)
                            }))
                        }))
                    }))
                }))
            })),
            state: {
                doc: {
                    descendants: vi.fn((_callback) => {
                        // descendants関数のモック実装
                        return;
                    }),
                    content: { size: 2 } // 初期サイズ
                },
                tr: {
                    setNodeMarkup: vi.fn().mockReturnThis(),
                    delete: vi.fn().mockReturnThis(),
                    insert: vi.fn().mockReturnThis(), // チェーンをサポートするために自分自身を返す
                    replaceWith: vi.fn().mockReturnThis()
                },
                selection: {
                    empty: true,
                    from: 1
                },
                schema: {
                    nodes: {
                        image: {
                            create: vi.fn((attrs) => ({ type: "image", attrs, nodeSize: 1 }))
                        }
                    }
                }
            },
            view: {
                dispatch: vi.fn()
            }
        };
    });

    afterEach(() => {
        vi.clearAllMocks();
    });

    describe("processFilesForUpload", () => {
        it("processes files and calculates ox and dimensions", async () => {
            const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
            const results = await processFilesForUpload([file], mockDependencies);

            expect(results).toHaveLength(1);
            expect(results[0]).toEqual({
                file,
                index: 0,
                ox: "010203",
                dimensions: { width: 100, height: 200, displayWidth: 100, displayHeight: 200 }
            });
        });

        it("retains dimensions when reading the file for hashing fails", async () => {
            const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
            vi.spyOn(file, "arrayBuffer").mockRejectedValueOnce(new Error("Fixture read failure"));

            const results = await processFilesForUpload([file], mockDependencies);

            expect(results).toEqual([{
                file,
                index: 0,
                ox: undefined,
                dimensions: { width: 100, height: 200, displayWidth: 100, displayHeight: 200 }
            }]);
            expect(mockDependencies.crypto.digest).not.toHaveBeenCalled();
        });
    });

    describe("insertPlaceholdersIntoEditor", () => {
        it("inserts placeholders for valid files", () => {
            const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
            const processingResults = [{
                file,
                index: 0,
                ox: "010203",
                dimensions: { width: 100, height: 200, displayWidth: 100, displayHeight: 200 }
            }];
            const showUploadError = vi.fn();

            const placeholderMap = insertPlaceholdersIntoEditor(
                [file],
                processingResults,
                currentEditor,
                showUploadError,
                mockDependencies.imageSizeMapStore,
                mockDependencies.FileUploadManager,
                false
            );

            expect(placeholderMap).toHaveLength(1);
            expect(placeholderMap[0].file).toBe(file);
            expect(placeholderMap[0].ox).toBe("010203");
            expect(placeholderMap[0].dimensions).toEqual({ width: 100, height: 200, displayWidth: 100, displayHeight: 200 });
            expect(showUploadError).not.toHaveBeenCalled();

            // フォーカス関連のチェックを削除し、直接的なview.dispatchの呼び出しを確認
            expect(currentEditor.view.dispatch).toHaveBeenCalled();
        });

        it("shows error for invalid files", () => {
            const invalidFile = createTestFile({ name: "test.txt", type: "text/plain", content: "content" });
            const processingResults = [{ file: invalidFile, index: 0 }];
            const showUploadError = vi.fn();

            // 依存関係を直接作成してモック設定
            const customDependencies = {
                ...mockDependencies,
                FileUploadManager: vi.fn(function () {
                    return {
                        validateImageFile: vi.fn(() => ({
                            isValid: false,
                            errorMessage: "only_images_allowed"
                        })),
                        validateMediaFile: vi.fn(() => ({
                            isValid: false,
                            errorMessage: "only_images_or_videos_allowed"
                        })),
                        generateBlurhashForFile: vi.fn(async () => "blurhash123"),
                        uploadFileWithCallbacks: vi.fn(),
                        uploadMultipleFilesWithCallbacks: vi.fn()
                    };
                }) as unknown as new () => FileUploadManagerInterface
            };

            const placeholderMap = insertPlaceholdersIntoEditor(
                [invalidFile],
                processingResults,
                currentEditor,
                showUploadError,
                customDependencies.imageSizeMapStore,
                customDependencies.FileUploadManager,
                false
            );

            expect(placeholderMap).toHaveLength(0);
            expect(showUploadError).toHaveBeenCalledWith("only_images_or_videos_allowed");
        });

        it("inserts after selected image node when image is selected", () => {
            const file1 = createTestFile({ name: "test1.png", type: "image/png", content: "content1" });
            const file2 = createTestFile({ name: "test2.png", type: "image/png", content: "content2" });
            const processingResults = [
                { file: file1, index: 0, ox: "hash1", dimensions: { width: 100, height: 200, displayWidth: 100, displayHeight: 200 } },
                { file: file2, index: 1, ox: "hash2", dimensions: { width: 150, height: 300, displayWidth: 150, displayHeight: 300 } }
            ];
            const showUploadError = vi.fn();

            // NodeSelectionで画像ノードが選択されている状態をモック
            const mockNodeSelection = {
                constructor: { name: 'NodeSelection' },
                node: { type: { name: 'image' }, attrs: { src: 'existing-image.png' } },
                to: 2, // 選択されたノードの直後の位置
                from: 1
            };

            const mockCurrentEditor: any = {
                state: {
                    doc: {
                        content: { size: 4 }, // 画像1つ分のサイズ
                        descendants: vi.fn((_callback) => {
                            return;
                        }),
                    },
                    tr: {
                        insert: vi.fn().mockReturnThis(), // チェーンをサポート
                        replaceWith: vi.fn().mockReturnThis()
                    },
                    selection: mockNodeSelection,
                    schema: {
                        nodes: {
                            image: {
                                create: vi.fn((attrs) => ({ type: "image", attrs, nodeSize: 1 }))
                            }
                        }
                    }
                },
                view: {
                    dispatch: vi.fn()
                }
            };

            // NodeSelectionのinstanceofをモック
            Object.setPrototypeOf(mockNodeSelection, NodeSelection.prototype);

            const placeholderMap = insertPlaceholdersIntoEditor(
                [file1, file2],
                processingResults,
                mockCurrentEditor,
                showUploadError,
                mockDependencies.imageSizeMapStore,
                mockDependencies.FileUploadManager,
                true
            );

            expect(placeholderMap).toHaveLength(2);
            expect(showUploadError).not.toHaveBeenCalled();

            // 画像ノードが選択されている場合、選択ノードの直後に挿入される（上書きしない）
            expect(mockCurrentEditor.view.dispatch).toHaveBeenCalledTimes(1); // 1回のdispatch
            expect(mockCurrentEditor.state.tr.insert).toHaveBeenCalledTimes(2); // 2回のinsert

            // 1番目の画像は位置2（選択ノードの直後）に挿入
            expect(mockCurrentEditor.state.tr.insert).toHaveBeenNthCalledWith(1, 2, expect.any(Object));
            // 2番目の画像は位置3（1番目の画像の直後）に挿入
            expect(mockCurrentEditor.state.tr.insert).toHaveBeenNthCalledWith(2, 3, expect.any(Object));

            // replaceWith は呼ばれない（上書きしない）
            expect(mockCurrentEditor.state.tr.replaceWith).not.toHaveBeenCalled();
        });
    });

    describe("prepareMetadataList", () => {
        it("prepares metadata for files", () => {
            const fileContent = new Uint8Array(1024);
            const file = createTestFile({ name: "test.png", type: "image/png", content: fileContent });

            const metadata = prepareMetadataList([file]);

            expect(metadata).toHaveLength(1);
            expect(metadata[0]).toEqual({
                caption: "test.png",
                expiration: "",
                size: 1024,
                alt: "test.png",
                media_type: undefined,
                content_type: "image/png",
                no_transform: "true"
            });
        });
    });

    describe("generateBlurhashes", () => {
        it("uses injected abort checker before creating a file upload manager", async () => {
            const FileUploadManager = vi.fn(() => ({
                validateImageFile: vi.fn(),
                validateMediaFile: vi.fn(),
                generateBlurhashForFile: vi.fn(async () => "blurhash123"),
                uploadFileWithCallbacks: vi.fn(),
                uploadMultipleFilesWithCallbacks: vi.fn(),
            })) as unknown as new () => FileUploadManagerInterface;
            const placeholderMap: PlaceholderEntry[] = [
                {
                    file: createTestFile({ name: "test.png", type: "image/png", content: "content" }),
                    placeholderId: "placeholder-1",
                },
            ];

            await generateBlurhashes(placeholderMap, FileUploadManager, false, () => true);

            expect(FileUploadManager).not.toHaveBeenCalled();
            expect(placeholderMap[0].blurhash).toBeUndefined();
        });
    });

    describe("resolveCurrentUploadDestination", () => {
        it("uses the authenticated user's scope for the default destination", async () => {
            const pubkeyHex = "f".repeat(64);
            const destination: UploadDestination = {
                id: "scoped-default",
                pubkeyHex,
                name: "Scoped NIP-96",
                protocol: "nip96",
                serverUrl: "https://files.example.com",
                resolvedUploadUrl: "https://files.example.com/api/upload",
                presetId: "custom",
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
                    authRequired: true,
                    source: "manual",
                },
                auth: { type: "nip98" },
                schemaVersion: 1,
            };

            authStateMock.value = {
                isAuthenticated: true,
                pubkey: pubkeyHex,
                npub: "npub1example",
            };
            uploadDestinationsRepositoryMock.getDefault.mockResolvedValue(destination);

            const result = await resolveCurrentUploadDestination();

            expect(uploadDestinationsRepositoryMock.getDefault).toHaveBeenCalledWith(pubkeyHex);
            expect(result).toEqual(destination);
        });
    });

describe("uploadHelper integration", () => {
        it("clears an upload error without changing a later operation's pending state", () => {
            vi.useFakeTimers();
            let isUploading = true;
            let errorMessage = "";
            const updateUploadState = vi.fn((nextIsUploading: boolean, nextMessage?: string) => {
                isUploading = nextIsUploading;
                errorMessage = nextMessage ?? "";
            });
            const setUploadErrorMessage = vi.fn((nextMessage: string) => {
                errorMessage = nextMessage;
            });

            showUploadErrorMessage("upload failed", 1000, {
                updateUploadState,
                setUploadErrorMessage,
                keepUploading: true,
            });
            expect(isUploading).toBe(true);
            expect(errorMessage).toBe("upload failed");

            // The operation finishes before the error timer expires.
            isUploading = false;
            vi.advanceTimersByTime(1000);

            expect(isUploading).toBe(false);
            expect(errorMessage).toBe("");
            expect(setUploadErrorMessage).toHaveBeenCalledWith("");
            vi.useRealTimers();
        });

        it("leaves self-publish upload pending false after an error timer expires", async () => {
            vi.useFakeTimers();
            const file = createTestFile({ name: "error.png", type: "image/png", content: "content" });
            const state = { isUploading: false, errorMessage: "" };
            const updateUploadState = vi.fn((isUploading: boolean, message?: string) => {
                state.isUploading = isUploading;
                state.errorMessage = message ?? "";
            });
            const setUploadErrorMessage = vi.fn((message: string) => {
                state.errorMessage = message;
            });
            const failingManager: FileUploadManagerInterface = {
                validateImageFile: vi.fn(() => ({ isValid: true })),
                validateMediaFile: vi.fn(() => ({ isValid: true })),
                generateBlurhashForFile: vi.fn(async () => "blurhash123"),
                uploadFileWithCallbacks: vi.fn(async () => {
                    throw new Error("upload failed");
                }),
                uploadMultipleFilesWithCallbacks: vi.fn(),
            };

            await performFileUpload({
                files: [file],
                currentEditor,
                updateUploadState,
                setUploadErrorMessage,
                devMode: false,
                imageOxMap: {},
                imageXMap: {},
                dependencies: {
                    ...mockDependencies,
                    FileUploadManager: vi.fn(function () { return failingManager; }) as new () => FileUploadManagerInterface,
                },
                getUploadFailedText: (key: string) => key,
            });

            expect(state.isUploading).toBe(false);
            vi.advanceTimersByTime(5000);
            expect(state.isUploading).toBe(false);
            expect(state.errorMessage).toBe("");
            vi.useRealTimers();
        });

        it("merges store updates with external progress callbacks", async () => {
            const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
            const updateUploadState = vi.fn();
            const externalOnProgress = vi.fn();
            const externalOnVideoCompressionProgress = vi.fn();
            const externalOnImageCompressionProgress = vi.fn();

            const mockFileUploadManager: FileUploadManagerInterface = {
                validateImageFile: vi.fn(() => ({ isValid: true })),
                validateMediaFile: vi.fn(() => ({ isValid: true })),
                generateBlurhashForFile: vi.fn(async () => "blurhash123"),
                uploadFileWithCallbacks: vi.fn(async (_file: File, _endpoint: string, callbacks) => {
                    callbacks?.onVideoCompressionProgress?.(12);
                    callbacks?.onImageCompressionProgress?.(34);
                    callbacks?.onProgress?.({
                        total: 1,
                        completed: 1,
                        failed: 0,
                        aborted: 0,
                        inProgress: false,
                    });

                    return {
                        success: true,
                        url: "https://mock.com/test.png",
                        sizeInfo: {
                            originalFilename: file.name,
                            originalSize: file.size,
                            compressedSize: file.size,
                            wasCompressed: false,
                            compressionRatio: 1,
                            sizeReduction: "0%",
                        },
                    };
                }),
                uploadMultipleFilesWithCallbacks: vi.fn(),
            };

            const customDependencies = {
                ...mockDependencies,
                FileUploadManager: vi.fn(function () { return mockFileUploadManager; }) as new () => FileUploadManagerInterface,
            };

            await performFileUpload({
                files: [file],
                currentEditor,
                uploadCallbacks: {
                    onProgress: externalOnProgress,
                    onVideoCompressionProgress: externalOnVideoCompressionProgress,
                    onImageCompressionProgress: externalOnImageCompressionProgress,
                },
                updateUploadState,
                setUploadErrorMessage: vi.fn(),
                devMode: false,
                imageOxMap: {},
                imageXMap: {},
                dependencies: customDependencies,
                getUploadFailedText: (key: string) => key,
            });

            expect(setUploadProgress).toHaveBeenCalledWith(
                expect.objectContaining({ total: 1, inProgress: true }),
            );
            expect(setUploadProgress).toHaveBeenCalledWith(
                expect.objectContaining({ total: 1, completed: 1, inProgress: false }),
            );
            expect(videoCompressionProgressStore.set).toHaveBeenCalledWith(12);
            expect(imageCompressionProgressStore.set).toHaveBeenCalledWith(34);
            expect(externalOnProgress).toHaveBeenCalledWith(
                expect.objectContaining({ total: 1, inProgress: true }),
            );
            expect(externalOnProgress).toHaveBeenCalledWith(
                expect.objectContaining({ total: 1, completed: 1, inProgress: false }),
            );
            expect(externalOnVideoCompressionProgress).toHaveBeenCalledWith(12);
            expect(externalOnImageCompressionProgress).toHaveBeenCalledWith(34);
        });

        it("uploads a single valid file successfully", async () => {
            const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
            const showUploadError = vi.fn();
            const updateUploadState = vi.fn();

            const result = await uploadHelper({
                files: [file],
                currentEditor,
                showUploadError,
                updateUploadState,
                devMode: false,
                dependencies: mockDependencies
            });

            expect(result.results).toHaveLength(1);
            expect(result.results![0].success).toBe(true);
            expect(result.results![0].url).toBe("https://mock.com/test.png");
            expect(result.errorMessage).toBe("");
            expect(updateUploadState).toHaveBeenCalledWith(true, "");
            expect(updateUploadState).toHaveBeenCalledWith(false);
        });

        it("uses a Host-provided prepared transport without resolving an eHagaki upload destination", async () => {
            const file = createTestFile({ name: "host.png", type: "image/png", content: "content" });
            const resolveUploadDestination = vi.fn(async () => {
                throw new Error("must not resolve a Host-owned destination");
            });
            const prepareFiles = vi.fn(async (files: File[]) =>
                files.map((preparedFile, index) => ({ file: preparedFile, index })),
            );
            const uploadPreparedFiles = vi.fn(async (files: File[]) =>
                files.map((preparedFile) => ({
                    success: true,
                    url: `https://host.example/${preparedFile.name}`,
                })),
            );

            const result = await uploadHelper({
                files: [file],
                currentEditor,
                showUploadError: vi.fn(),
                updateUploadState: vi.fn(),
                devMode: false,
                dependencies: { ...mockDependencies, resolveUploadDestination },
                prepareFiles,
                uploadPreparedFiles,
            });

            expect(result.results).toEqual([
                expect.objectContaining({ success: true, url: "https://host.example/host.png" }),
            ]);
            expect(prepareFiles).toHaveBeenCalledWith([file], expect.any(Object));
            expect(uploadPreparedFiles).toHaveBeenCalledWith([file], expect.any(Array));
            expect(resolveUploadDestination).not.toHaveBeenCalled();
        });

        it("forwards a resolved blossom destination instead of falling back to the legacy upload endpoint", async () => {
            const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
            const showUploadError = vi.fn();
            const updateUploadState = vi.fn();
            const destination: UploadDestination = {
                id: "blossom-band",
                pubkeyHex: null,
                name: "blossom.band",
                protocol: "blossom",
                serverUrl: "https://npub1example.blossom.band",
                presetId: "blossom-band",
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
                    source: "preset",
                },
                auth: { type: "blossom-bud11" },
                schemaVersion: 1,
            };
            const mockFileUploadManager: FileUploadManagerInterface = {
                validateImageFile: vi.fn(() => ({ isValid: true })),
                validateMediaFile: vi.fn(() => ({ isValid: true })),
                generateBlurhashForFile: vi.fn(async () => "blurhash123"),
                uploadFileWithCallbacks: vi.fn(async () => ({
                    success: true,
                    url: "https://npub1example.blossom.band/mockhash.png",
                })),
                uploadMultipleFilesWithCallbacks: vi.fn(),
            };
            const customDependencies: UploadHelperDependencies = {
                ...mockDependencies,
                localStorage: {
                    ...mockDependencies.localStorage,
                    getItem: vi.fn(() => "https://nostr.build/api/v2/nip96/upload"),
                } as Storage,
                FileUploadManager: vi.fn(function () { return mockFileUploadManager; }) as new () => FileUploadManagerInterface,
                resolveUploadDestination: vi.fn(async () => destination),
            };

            const result = await uploadHelper({
                files: [file],
                currentEditor,
                showUploadError,
                updateUploadState,
                devMode: false,
                dependencies: customDependencies,
            });

            expect(result.results).toHaveLength(1);
            expect(mockFileUploadManager.uploadFileWithCallbacks).toHaveBeenCalledWith(
                file,
                "https://npub1example.blossom.band",
                expect.objectContaining({
                    onProgress: expect.any(Function),
                    onVideoCompressionProgress: expect.any(Function),
                    onImageCompressionProgress: expect.any(Function),
                }),
                false,
                expect.objectContaining({
                    content_type: "image/png",
                    no_transform: "true",
                }),
                destination,
            );
            expect(mockFileUploadManager.uploadMultipleFilesWithCallbacks).not.toHaveBeenCalled();
            expect(showUploadError).not.toHaveBeenCalled();
        });

        it("uses injected abort checker for upload checkpoints", async () => {
            const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
            const showUploadError = vi.fn();
            const updateUploadState = vi.fn();
            const isUploadAborted = vi.fn()
                .mockReturnValueOnce(false)
                .mockReturnValueOnce(false)
                .mockReturnValueOnce(true);

            const result = await uploadHelper({
                files: [file],
                currentEditor,
                showUploadError,
                updateUploadState,
                devMode: false,
                dependencies: {
                    ...mockDependencies,
                    isUploadAborted,
                },
            });

            expect(result.results).toBeNull();
            expect(result.errorMessage).toBe("Upload aborted by user");
            expect(isUploadAborted).toHaveBeenCalled();
            expect(updateUploadState).toHaveBeenCalledWith(false);
            expect(updateUploadState).not.toHaveBeenCalledWith(true, "");
        });

        it("handles validation errors", async () => {
            const invalidFile = createTestFile({ name: "test.txt", type: "text/plain", content: "content" });
            const showUploadError = vi.fn();
            const updateUploadState = vi.fn();

            // validateImageFileが無効ファイルを返すようにモック設定
            const mockFileUploadManager: FileUploadManagerInterface = {
                validateImageFile: vi.fn(() => ({
                    isValid: false,
                    errorMessage: "only_images_allowed"
                })),
                validateMediaFile: vi.fn(() => ({
                    isValid: false,
                    errorMessage: "only_images_or_videos_allowed"
                })),
                generateBlurhashForFile: vi.fn(async () => "blurhash123"),
                uploadFileWithCallbacks: vi.fn(),
                uploadMultipleFilesWithCallbacks: vi.fn()
            };

            const customDependencies = {
                ...mockDependencies,
                FileUploadManager: vi.fn(function () { return mockFileUploadManager; }) as new () => FileUploadManagerInterface
            };

            const result = await uploadHelper({
                files: [invalidFile],
                currentEditor,
                showUploadError,
                updateUploadState,
                devMode: false,
                dependencies: customDependencies
            });

            expect(showUploadError).toHaveBeenCalledWith("only_images_or_videos_allowed");
            expect(result.placeholderMap).toHaveLength(0);
            // 無効なファイルの場合、アップロード処理自体が実行されない
            expect(updateUploadState).not.toHaveBeenCalled();
        });

        it("handles multiple files with mixed results", async () => {
            const validFile = createTestFile({ name: "valid.png", type: "image/png", content: "content" });
            const invalidFile = createTestFile({ name: "invalid.txt", type: "text/plain", content: "content" });
            const showUploadError = vi.fn();
            const updateUploadState = vi.fn();

            // カスタムFileUploadManagerでファイルごとに異なる結果を返す
            const mockFileUploadManager: FileUploadManagerInterface = {
                validateImageFile: vi.fn((file: File) => {
                    return file.type.startsWith('image/')
                        ? { isValid: true }
                        : { isValid: false, errorMessage: "only_images_allowed" };
                }),
                validateMediaFile: vi.fn((file: File) => {
                    const isImage = file.type.startsWith('image/');
                    const isVideo = file.type.startsWith('video/');
                    return (isImage || isVideo)
                        ? { isValid: true }
                        : { isValid: false, errorMessage: "only_images_or_videos_allowed" };
                }),
                generateBlurhashForFile: vi.fn(async () => "blurhash123"),
                uploadFileWithCallbacks: vi.fn(async (file: File) => ({
                    success: true,
                    url: `https://mock.com/${file.name}`,
                    sizeInfo: { originalFilename: file.name, originalSize: file.size, compressedSize: file.size, wasCompressed: false, compressionRatio: 1, sizeReduction: "0%" }
                })),
                // 有効ファイルのみがアップロード対象になる
                uploadMultipleFilesWithCallbacks: vi.fn(async (files: File[]) =>
                    files.map((file) => ({
                        success: true,
                        url: `https://mock.com/${file.name}`,
                        sizeInfo: { originalFilename: file.name, originalSize: file.size, compressedSize: file.size, wasCompressed: false, compressionRatio: 1, sizeReduction: "0%" }
                    }))
                )
            };

            const customDependencies = {
                ...mockDependencies,
                FileUploadManager: vi.fn(function () { return mockFileUploadManager; }) as new () => FileUploadManagerInterface
            };

            const result = await uploadHelper({
                files: [validFile, invalidFile],
                currentEditor,
                showUploadError,
                updateUploadState,
                devMode: false,
                dependencies: customDependencies
            });

            // 無効ファイルに対してエラーが表示される
            expect(showUploadError).toHaveBeenCalledWith("only_images_or_videos_allowed");

            // プレースホルダーマップは置換処理後にクリアされる
            expect(result.placeholderMap).toHaveLength(0);

            // アップロード処理は有効ファイルのみに対して実行される（1ファイル）
            expect(result.results).toHaveLength(1);
            expect(result.results![0].success).toBe(true);
            expect(result.results![0].url).toBe("https://mock.com/valid.png");

            // uploadMultipleFilesWithCallbacksは呼ばれず、uploadFileWithCallbacksが呼ばれる
            // 実際の呼び出し引数に合わせて期待値を修正
            expect(mockFileUploadManager.uploadFileWithCallbacks).toHaveBeenCalledWith(
                validFile,
                "https://endpoint", // localStorageから取得される実際の値
                expect.objectContaining({
                    onProgress: expect.any(Function),
                    onVideoCompressionProgress: expect.any(Function),
                    onImageCompressionProgress: expect.any(Function),
                }),
                false,
                {
                    caption: "valid.png",
                    expiration: "",
                    size: validFile.size, // 実際のファイルサイズ
                    alt: "valid.png",
                    media_type: undefined,
                    content_type: "image/png",
                    no_transform: "true"
                },
                expect.objectContaining({ id: "test-nip96" }),
            );
            expect(mockFileUploadManager.uploadMultipleFilesWithCallbacks).not.toHaveBeenCalled();

            // エラーメッセージは空
            expect(result.errorMessage).toBe("");
        });

        // 複数有効ファイルのテストケースを修正
        it("handles multiple valid files successfully", async () => {
            const validFile1 = createTestFile({ name: "valid1.png", type: "image/png", content: "content1" });
            const validFile2 = createTestFile({ name: "valid2.png", type: "image/png", content: "content2" });
            const showUploadError = vi.fn();
            const updateUploadState = vi.fn();

            const mockFileUploadManager: FileUploadManagerInterface = {
                validateImageFile: vi.fn(() => ({ isValid: true })),
                validateMediaFile: vi.fn(() => ({ isValid: true })),
                generateBlurhashForFile: vi.fn(async () => "blurhash123"),
                uploadFileWithCallbacks: vi.fn(),
                uploadMultipleFilesWithCallbacks: vi.fn(async (files: File[]) =>
                    files.map((file) => ({
                        success: true,
                        url: `https://mock.com/${file.name}`,
                        sizeInfo: { originalFilename: file.name, originalSize: file.size, compressedSize: file.size, wasCompressed: false, compressionRatio: 1, sizeReduction: "0%" }
                    }))
                )
            };

            const customDependencies = {
                ...mockDependencies,
                FileUploadManager: vi.fn(function () { return mockFileUploadManager; }) as new () => FileUploadManagerInterface
            };

            const result = await uploadHelper({
                files: [validFile1, validFile2],
                currentEditor,
                showUploadError,
                updateUploadState,
                devMode: false,
                dependencies: customDependencies
            });

            // プレースホルダーマップは置換処理後にクリアされる
            expect(result.placeholderMap).toHaveLength(0);

            // 両方のファイルがアップロード成功
            expect(result.results).toHaveLength(2);
            expect(result.results![0]).toBeDefined();
            expect(result.results![0].success).toBe(true);
            expect(result.results![0].url).toBe("https://mock.com/valid1.png");
            expect(result.results![1]).toBeDefined();
            expect(result.results![1].success).toBe(true);
            expect(result.results![1].url).toBe("https://mock.com/valid2.png");

            // uploadMultipleFilesWithCallbacksが呼ばれる
            expect(mockFileUploadManager.uploadMultipleFilesWithCallbacks).toHaveBeenCalledWith(
                [validFile1, validFile2],
                "https://endpoint",
                expect.objectContaining({
                    onProgress: expect.any(Function),
                    onVideoCompressionProgress: expect.any(Function),
                    onImageCompressionProgress: expect.any(Function),
                }),
                [
                    {
                        caption: "valid1.png",
                        expiration: "",
                        size: validFile1.size,
                        alt: "valid1.png",
                        media_type: undefined,
                        content_type: "image/png",
                        no_transform: "true"
                    },
                    {
                        caption: "valid2.png",
                        expiration: "",
                        size: validFile2.size,
                        alt: "valid2.png",
                        media_type: undefined,
                        content_type: "image/png",
                        no_transform: "true"
                    }
                ],
                expect.objectContaining({ id: "test-nip96" }),
            );
            expect(mockFileUploadManager.uploadFileWithCallbacks).not.toHaveBeenCalled();

            // エラーメッセージは空
            expect(result.errorMessage).toBe("");
        });

        // 実際の複数プレースホルダーテストを修正
        it("creates unique placeholder IDs for multiple files", () => {
            const file1 = createTestFile({ name: "test1.png", type: "image/png", content: "content1" });
            const file2 = createTestFile({ name: "test2.png", type: "image/png", content: "content2" });
            const processingResults = [
                { file: file1, index: 0, ox: "hash1", dimensions: { width: 100, height: 200, displayWidth: 100, displayHeight: 200 } },
                { file: file2, index: 1, ox: "hash2", dimensions: { width: 150, height: 300, displayWidth: 150, displayHeight: 300 } }
            ];
            const showUploadError = vi.fn();

            // エディタモックを動的に更新するように改善 - 必要なメソッドをすべて追加
            const mockCurrentEditor: any = {
                state: {
                    doc: {
                        content: { size: 2 }, // 空のparagraph
                        descendants: vi.fn((_callback) => {
                            // descendants関数のモック実装
                            return;
                        }),
                    },
                    tr: {
                        insert: vi.fn().mockReturnThis(), // チェーンをサポート
                        replaceWith: vi.fn().mockReturnThis()
                    },
                    selection: {
                        from: 1
                    },
                    schema: {
                        nodes: {
                            image: {
                                create: vi.fn((attrs) => ({ type: "image", attrs, nodeSize: 1 }))
                            }
                        }
                    }
                },
                view: {
                    dispatch: vi.fn()
                }
            };

            const placeholderMap = insertPlaceholdersIntoEditor(
                [file1, file2],
                processingResults,
                mockCurrentEditor,
                showUploadError,
                mockDependencies.imageSizeMapStore,
                mockDependencies.FileUploadManager,
                true
            );

            expect(placeholderMap).toHaveLength(2);
            expect(placeholderMap[0].placeholderId).not.toBe(placeholderMap[1].placeholderId);
            expect(placeholderMap[0].file).toBe(file1);
            expect(placeholderMap[1].file).toBe(file2);
            expect(showUploadError).not.toHaveBeenCalled();

            // 修正: 実装の実際の動作に合わせた検証
            // - 両方のファイル: tr.insert を使用（isImageNodeSelected: false の場合）
            expect(mockCurrentEditor.view.dispatch).toHaveBeenCalledTimes(1); // 1回のdispatch
            expect(mockCurrentEditor.state.tr.replaceWith).toHaveBeenCalledTimes(0); // replaceWith は呼ばれない
            expect(mockCurrentEditor.state.tr.insert).toHaveBeenCalledTimes(2); // 両方のファイル用
            expect(mockCurrentEditor.state.schema.nodes.image.create).toHaveBeenCalledTimes(2); // 両方のファイル用
        });

        describe("insertPlaceholdersIntoEditor edge cases", () => {
            it("returns empty array if currentEditor is null", () => {
                const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
                const processingResults = [{
                    file,
                    index: 0,
                    ox: "010203",
                    dimensions: { width: 100, height: 200, displayWidth: 100, displayHeight: 200 }
                }];
                const showUploadError = vi.fn();

                const result = insertPlaceholdersIntoEditor(
                    [file],
                    processingResults,
                    null,
                    showUploadError,
                    mockDependencies.imageSizeMapStore,
                    mockDependencies.FileUploadManager,
                    false
                );
                expect(result).toEqual([]);
                expect(showUploadError).not.toHaveBeenCalled();
            });

            it("handles error thrown by image node creation", () => {
                const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
                const processingResults = [{
                    file,
                    index: 0,
                    ox: "010203",
                    dimensions: { width: 100, height: 200, displayWidth: 100, displayHeight: 200 }
                }];
                const showUploadError = vi.fn();

                // Mock image.create to throw
                const erroringEditor: any = {
                    state: {
                        doc: {
                            content: { size: 2 },
                            descendants: vi.fn(),
                        },
                        tr: {
                            insert: vi.fn().mockReturnThis(),
                            replaceWith: vi.fn().mockReturnThis()
                        },
                        selection: { from: 1 },
                        schema: {
                            nodes: {
                                image: {
                                    create: vi.fn(() => { throw new Error("fail create"); })
                                }
                            }
                        }
                    },
                    view: {
                        dispatch: vi.fn()
                    }
                };

                const result = insertPlaceholdersIntoEditor(
                    [file],
                    processingResults,
                    erroringEditor,
                    showUploadError,
                    mockDependencies.imageSizeMapStore,
                    mockDependencies.FileUploadManager,
                    true
                );
                expect(result).toEqual([]);
                expect(showUploadError).toHaveBeenCalledWith("postComponent.image_insert_failed");
            });

            it("replaces empty paragraph with image if doc is only empty paragraph", () => {
                const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
                const processingResults = [{
                    file,
                    index: 0,
                    ox: "oxval",
                    dimensions: { width: 100, height: 200, displayWidth: 100, displayHeight: 200 }
                }];
                const showUploadError = vi.fn();

                const mockCurrentEditor: any = {
                    state: {
                        doc: {
                            childCount: 1,
                            firstChild: {
                                type: { name: "paragraph" },
                                content: { size: 0 }
                            },
                            content: { size: 2 },
                            descendants: vi.fn(),
                        },
                        tr: {
                            insert: vi.fn().mockReturnThis(),
                            replaceWith: vi.fn().mockReturnThis()
                        },
                        selection: { from: 1 },
                        schema: {
                            nodes: {
                                image: {
                                    create: vi.fn((attrs) => ({ type: "image", attrs, nodeSize: 1 }))
                                }
                            }
                        }
                    },
                    view: {
                        dispatch: vi.fn()
                    }
                };

                const result = insertPlaceholdersIntoEditor(
                    [file],
                    processingResults,
                    mockCurrentEditor,
                    showUploadError,
                    mockDependencies.imageSizeMapStore,
                    mockDependencies.FileUploadManager,
                    false
                );
                expect(result).toHaveLength(1);
                expect(mockCurrentEditor.state.tr.replaceWith).toHaveBeenCalledTimes(1);
                expect(mockCurrentEditor.state.tr.insert).not.toHaveBeenCalled();
                expect(mockCurrentEditor.view.dispatch).toHaveBeenCalledTimes(1);
            });

            it("updates imageSizeMapStore when dimensions are present", () => {
                const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
                const processingResults = [{
                    file,
                    index: 0,
                    ox: "oxval",
                    dimensions: { width: 123, height: 456, displayWidth: 123, displayHeight: 456 }
                }];
                const showUploadError = vi.fn();
                const imageSizeMapStoreUpdate = vi.fn();

                const customDependencies = {
                    ...mockDependencies,
                    imageSizeMapStore: {
                        update: imageSizeMapStoreUpdate
                    }
                };

                const result = insertPlaceholdersIntoEditor(
                    [file],
                    processingResults,
                    currentEditor,
                    showUploadError,
                    customDependencies.imageSizeMapStore,
                    customDependencies.FileUploadManager,
                    false
                );
                expect(result).toHaveLength(1);
                expect(imageSizeMapStoreUpdate).toHaveBeenCalled();
            });

            it("does not update imageSizeMapStore if dimensions are missing", () => {
                const file = createTestFile({ name: "test.png", type: "image/png", content: "content" });
                const processingResults = [{
                    file,
                    index: 0,
                    ox: "oxval"
                    // no dimensions
                }];
                const showUploadError = vi.fn();
                const imageSizeMapStoreUpdate = vi.fn();

                const customDependencies = {
                    ...mockDependencies,
                    imageSizeMapStore: {
                        update: imageSizeMapStoreUpdate
                    }
                };

                const result = insertPlaceholdersIntoEditor(
                    [file],
                    processingResults,
                    currentEditor,
                    showUploadError,
                    customDependencies.imageSizeMapStore,
                    customDependencies.FileUploadManager,
                    false
                );
                expect(result).toHaveLength(1);
                expect(imageSizeMapStoreUpdate).not.toHaveBeenCalled();
            });
        });
    });
});
