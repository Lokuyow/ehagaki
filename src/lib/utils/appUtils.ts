import type {
  StorageAdapter,
  NavigatorAdapter,
  TimeoutAdapter,
} from "../types";
import {
  getClientTagEnabledPreference,
  getImageCompressionLevelPreference,
} from './settingsStorage';
import { getAppStorage } from '../appStorage';
import type { SwUpdateApplyOptions } from '../swUpdateDetectionUtils';

// =============================================================================
// External Dependencies (Injectable for Testing)
// =============================================================================

// Default implementations
export const defaultStorageAdapter: StorageAdapter = {
  getItem: (key: string) => getAppStorage().getItem(key),
  setItem: (key: string, value: string) => getAppStorage().setItem(key, value)
};

export const defaultTimeoutAdapter: TimeoutAdapter = {
  setTimeout: (callback: () => void, delay: number) => setTimeout(callback, delay)
};

// =============================================================================
// ID Generation Utilities
// =============================================================================

/**
 * メディアギャラリーアイテム用のユニークIDを生成
 * Secure Contextでのみcrypto.randomUUID()を使用、それ以外はフォールバック
 * @returns ユニークなID文字列
 */
export function generateMediaItemId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    // Secure Contextでない環境（HTTP接続など）ではフォールバック
    return generateSimpleUUID();
  }
}

/**
 * 簡易UUID生成関数
 */
export function generateSimpleUUID(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 11);
}

// =============================================================================
// Settings Utilities (Refactored for Testability)
// =============================================================================

/**
 * 設定の初期化処理
 */
export function initializeSettingsValues(
  options: {
    selectedCompression?: string;
    storage?: StorageAdapter;
    navigator?: NavigatorAdapter;
  } = {}
) {
  const {
    selectedCompression,
    storage = defaultStorageAdapter,
  } = options;

  const clientTagEnabled = getClientTagEnabledPreference(storage);
  const compression = getImageCompressionLevelPreference(storage, selectedCompression);

  return {
    clientTagEnabled,
    compression
  };
}

/**
 * Service Worker更新処理
 */
export async function handleServiceWorkerRefresh(
  handleSwUpdate: (
    options?: SwUpdateApplyOptions,
  ) => boolean | void | Promise<boolean | void>,
  setUpdating: (value: boolean) => void,
  options: SwUpdateApplyOptions = {},
): Promise<void> {
  setUpdating(true);
  try {
    const result = await handleSwUpdate({
      timeoutMs: options.timeoutMs,
      onTimeout: () => {
        setUpdating(false);
        options.onTimeout?.();
      },
    });
    // false: 適用待ちにならなかった（待機中の SW がないなど）。reload は来ない。
    if (result === false) {
      setUpdating(false);
    }
  } catch (error) {
    console.warn("Service Worker update failed", error);
    setUpdating(false);
  }
}

/**
 * イベントから位置座標を取得（クリックまたはタップ）
 */
export function getEventPosition(event: MouseEvent | TouchEvent): { x: number; y: number } {
  if (event.type.startsWith('touch')) {
    const touchEvent = event as TouchEvent;
    const touch = touchEvent.touches[0] || touchEvent.changedTouches[0];
    return { x: touch.clientX, y: touch.clientY };
  } else {
    const mouseEvent = event as MouseEvent;
    return { x: mouseEvent.clientX, y: mouseEvent.clientY };
  }
}

/**
 * コンテキストメニューの位置をビューポート内に収める
 */
export function calculateContextMenuPosition(
  x: number,
  y: number,
  margin?: number,
  popupWidth?: number,
  popupHeight?: number
): { x: number; y: number } {
  const viewportWidth =
    window.innerWidth || document.documentElement.clientWidth || 0;
  const viewportHeight =
    window.innerHeight || document.documentElement.clientHeight || 0;

  // marginが未指定なら0
  const safeMargin = typeof margin === "number" ? margin : 0;

  // ポップアップサイズが指定されていればその分だけ余白を取る
  const maxX = popupWidth
    ? viewportWidth - popupWidth - safeMargin
    : viewportWidth - safeMargin;
  const maxY = popupHeight
    ? viewportHeight - popupHeight - safeMargin
    : viewportHeight - safeMargin;

  return {
    x: Math.max(safeMargin, Math.min(maxX, x)),
    y: Math.max(safeMargin, Math.min(maxY, y)),
  };
}

// =============================================================================
// Array Utilities
// =============================================================================
