import { Extension } from '@tiptap/core';
import Suggestion from '@tiptap/suggestion';
import HashtagSuggestionList from '../../components/HashtagSuggestionList.svelte';
import { getSuggestions } from '../utils/hashtagHistory';
import { createSuggestionRenderer } from './suggestionRenderer.svelte';
import { HASHTAG_SUGGESTION_PLUGIN_KEY } from './hashtagSuggestionPluginKey';

/**
 * ハッシュタグサジェスト拡張
 *
 * '#' を入力すると IndexedDB の履歴からサジェスト候補をドロップダウン表示する。
 * 候補選択で入力中の '#<query>' を '#<selected> ' に置換する。
 */
export const HashtagSuggestion = Extension.create({
    name: 'hashtagSuggestion',

    addProseMirrorPlugins() {
        return [
            Suggestion({
                editor: this.editor,
                pluginKey: HASHTAG_SUGGESTION_PLUGIN_KEY,
                char: '#',
                allowSpaces: false,
                allowedPrefixes: [' ', '\n', '\t', '\u3000'],
                items: ({ query }: { query: string }) => getSuggestions(query),

                render: createSuggestionRenderer<string>({
                    component: HashtagSuggestionList,
                }),

                command: ({ editor, range, props }) => {
                    editor
                        .chain()
                        .focus()
                        .deleteRange(range)
                        .insertContent('#' + props + ' ')
                        .run();
                },
            }),
        ];
    },
});
