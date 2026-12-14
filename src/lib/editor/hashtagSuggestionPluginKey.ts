import { PluginKey } from '@tiptap/pm/state';

/**
 * ハッシュタグサジェストの Suggestion plugin key。
 * 入力中の範囲をハッシュタグ装飾側からも参照するため、副作用のない別モジュールに置く。
 */
export const HASHTAG_SUGGESTION_PLUGIN_KEY = new PluginKey('hashtagSuggestion');
