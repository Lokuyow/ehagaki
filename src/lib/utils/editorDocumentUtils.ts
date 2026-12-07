import type { Editor as TipTapEditor } from '@tiptap/core';
import type { Node as PMNode } from '@tiptap/pm/model';
import type { EditorState } from '@tiptap/pm/state';
import {
    createCustomEmojiIdentityKey,
    normalizeEmojiShortcode,
    normalizeEmojiShortcodeForLookup,
} from '../customEmoji';
import {
    PROFILE_MENTION_NODE,
    parseProfileMentionUri,
    serializeProfileMentionText,
} from '../profileMention';

export function isDocumentEmpty(doc: PMNode): boolean {
    if (doc.childCount === 1) {
        const firstChild = doc.firstChild;
        return firstChild?.type.name === 'paragraph' && firstChild.content.size === 0;
    }
    return doc.childCount === 0;
}

export function isEditorDocEmpty(state: EditorState): boolean {
    return isDocumentEmpty(state.doc);
}

export function isParagraphWithOnlyImageUrl(node: PMNode, urlLength: number): boolean {
    return node.type.name === 'paragraph'
        && node.content.size === urlLength
        && node.textContent.trim().length === urlLength;
}

export interface ExtractedPostContent {
    content: string;
    emojiTags: string[][];
}

const TEXT_SHORTCODE_REGEX = /:([A-Za-z0-9_-]{1,64}):/g;

function iterateChildNodes(node: PMNode, callback: (child: PMNode) => void): void {
    if (typeof node.forEach === 'function') {
        node.forEach((child: PMNode) => callback(child));
    }
}

function isValidEmojiImageUrl(value: unknown): value is string {
    if (typeof value !== 'string' || !value) return false;
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
        return false;
    }
}

interface CustomEmojiSerializationItem {
    identityKey: string;
    shortcode: string;
    shortcodeLower: string;
    src: string;
    setAddress: string;
}

type InlinePostFragment =
    | { type: 'text'; text: string }
    | { type: 'mention'; uri: unknown }
    | { type: 'customEmoji'; emoji: CustomEmojiSerializationItem };

type PostBlockFragment =
    | { type: 'inline'; parts: InlinePostFragment[] }
    | { type: 'media'; text: string };

function createCustomEmojiSerializationItem(
    attrs: Record<string, unknown> | undefined,
): CustomEmojiSerializationItem | null {
    const shortcode = normalizeEmojiShortcode(attrs?.shortcode);
    const src = attrs?.src;
    if (!shortcode || !isValidEmojiImageUrl(src)) return null;

    const setAddress = typeof attrs?.setAddress === 'string' ? attrs.setAddress.trim() : '';
    const identityKey = typeof attrs?.identityKey === 'string' && attrs.identityKey
        ? attrs.identityKey
        : createCustomEmojiIdentityKey({
            shortcodeLower: normalizeEmojiShortcodeForLookup(shortcode),
            src,
            setAddress: setAddress || null,
        });

    return {
        identityKey,
        shortcode,
        shortcodeLower: normalizeEmojiShortcodeForLookup(shortcode),
        src,
        setAddress,
    };
}

function createCustomEmojiFragment(attrs: Record<string, unknown> | undefined): InlinePostFragment {
    const item = createCustomEmojiSerializationItem(attrs);
    if (item) {
        return { type: 'customEmoji', emoji: item };
    }

    const shortcode = normalizeEmojiShortcode(attrs?.shortcode);
    return { type: 'text', text: shortcode ? `:${shortcode}:` : '' };
}

function extractInlineFragmentsWithEmoji(node: PMNode): InlinePostFragment[] {
    const parts: InlinePostFragment[] = [];

    iterateChildNodes(node, (child) => {
        if (child.isText) {
            parts.push({ type: 'text', text: child.text ?? '' });
            return;
        }

        if (child.type.name === 'customEmoji') {
            parts.push(createCustomEmojiFragment(child.attrs));
            return;
        }

        if (child.type.name === PROFILE_MENTION_NODE) {
            parts.push({ type: 'mention', uri: child.attrs.uri });
            return;
        }

        parts.push({ type: 'text', text: child.textContent ?? '' });
    });

    return parts;
}

function reserveTextShortcodes(text: string, reservedShortcodes: Set<string>): void {
    for (const match of text.matchAll(TEXT_SHORTCODE_REGEX)) {
        const shortcode = normalizeEmojiShortcodeForLookup(match[1]);
        if (shortcode) {
            reservedShortcodes.add(shortcode);
        }
    }
}

function collectSerializationContext(blocks: PostBlockFragment[]): {
    reservedTextShortcodes: Set<string>;
    emojiOrder: CustomEmojiSerializationItem[];
    originalOwners: Map<string, Set<string>>;
} {
    const reservedTextShortcodes = new Set<string>();
    const emojiOrder: CustomEmojiSerializationItem[] = [];
    const seenEmojiIdentities = new Set<string>();
    const originalOwners = new Map<string, Set<string>>();

    for (const block of blocks) {
        if (block.type === 'media') {
            reserveTextShortcodes(block.text, reservedTextShortcodes);
            continue;
        }

        for (const part of block.parts) {
            if (part.type === 'mention') continue;
            if (part.type === 'text') {
                reserveTextShortcodes(part.text, reservedTextShortcodes);
                continue;
            }

            const owners = originalOwners.get(part.emoji.shortcodeLower) ?? new Set<string>();
            owners.add(part.emoji.identityKey);
            originalOwners.set(part.emoji.shortcodeLower, owners);

            if (!seenEmojiIdentities.has(part.emoji.identityKey)) {
                seenEmojiIdentities.add(part.emoji.identityKey);
                emojiOrder.push(part.emoji);
            }
        }
    }

    return { reservedTextShortcodes, emojiOrder, originalOwners };
}

function isAliasAvailable(params: {
    alias: string;
    emoji: CustomEmojiSerializationItem;
    isOriginalShortcode: boolean;
    usedAliasShortcodes: Set<string>;
    reservedTextShortcodes: Set<string>;
    originalOwners: Map<string, Set<string>>;
}): boolean {
    const aliasLower = normalizeEmojiShortcodeForLookup(params.alias);
    if (!aliasLower || params.usedAliasShortcodes.has(aliasLower)) return false;
    if (params.reservedTextShortcodes.has(aliasLower)) return false;

    if (!params.isOriginalShortcode) {
        const owners = params.originalOwners.get(aliasLower);
        if (owners && !(owners.size === 1 && owners.has(params.emoji.identityKey))) {
            return false;
        }
    }

    return true;
}

function createCustomEmojiAliasMap(blocks: PostBlockFragment[]): Map<string, string> {
    const {
        reservedTextShortcodes,
        emojiOrder,
        originalOwners,
    } = collectSerializationContext(blocks);
    const aliasByIdentity = new Map<string, string>();
    const usedAliasShortcodes = new Set<string>();

    for (const emoji of emojiOrder) {
        if (isAliasAvailable({
            alias: emoji.shortcode,
            emoji,
            isOriginalShortcode: true,
            usedAliasShortcodes,
            reservedTextShortcodes,
            originalOwners,
        })) {
            aliasByIdentity.set(emoji.identityKey, emoji.shortcode);
            usedAliasShortcodes.add(emoji.shortcodeLower);
            continue;
        }

        let suffix = 2;
        while (true) {
            const alias = `${emoji.shortcode}_${suffix}`;
            const aliasLower = normalizeEmojiShortcodeForLookup(alias);
            if (isAliasAvailable({
                alias,
                emoji,
                isOriginalShortcode: false,
                usedAliasShortcodes,
                reservedTextShortcodes,
                originalOwners,
            })) {
                aliasByIdentity.set(emoji.identityKey, alias);
                usedAliasShortcodes.add(aliasLower);
                break;
            }
            suffix++;
        }
    }

    return aliasByIdentity;
}

function renderPostBlocks(blocks: PostBlockFragment[]): ExtractedPostContent {
    const aliasByIdentity = createCustomEmojiAliasMap(blocks);
    const emojiTags: string[][] = [];
    const seenTaggedIdentities = new Set<string>();

    const fragments = blocks.map((block) => {
        if (block.type === 'media') {
            return block.text;
        }

        let text = '';
        for (const [index, part] of block.parts.entries()) {
            if (part.type === 'text') {
                text += part.text;
                continue;
            }
            if (part.type === 'mention') {
                const next = block.parts[index + 1];
                text += serializeProfileMentionText(part.uri, text, next?.type === 'text' ? next.text : '');
                continue;
            }

            const alias = aliasByIdentity.get(part.emoji.identityKey) ?? part.emoji.shortcode;
            text += `:${alias}:`;
            if (!seenTaggedIdentities.has(part.emoji.identityKey)) {
                seenTaggedIdentities.add(part.emoji.identityKey);
                const tag = ['emoji', alias, part.emoji.src];
                if (part.emoji.setAddress) {
                    tag.push(part.emoji.setAddress);
                }
                emojiTags.push(tag);
            }
        }
        return text;
    });

    return {
        content: fragments.join('\n'),
        emojiTags,
    };
}

export function extractPostContentFromDoc(doc: PMNode): ExtractedPostContent {
    const blocks: PostBlockFragment[] = [];

    if (typeof doc.forEach !== 'function' && typeof doc.descendants === 'function') {
        doc.descendants((node: PMNode) => {
            if (node.type.name === 'paragraph') {
                blocks.push({
                    type: 'inline',
                    parts: [{ type: 'text', text: node.textContent }],
                });
            } else if (node.type.name === 'image' || node.type.name === 'video') {
                const src = node.attrs?.src;
                if (src) {
                    blocks.push({ type: 'media', text: src });
                }
            } else if (node.type.name === 'customEmoji') {
                blocks.push({
                    type: 'inline',
                    parts: [createCustomEmojiFragment(node.attrs)],
                });
            }
        });
        return renderPostBlocks(blocks);
    }

    iterateChildNodes(doc, (node) => {
        if (node.type.name === 'paragraph') {
            blocks.push({
                type: 'inline',
                parts: extractInlineFragmentsWithEmoji(node),
            });
            return;
        }

        if (node.type.name === 'image' || node.type.name === 'video') {
            const src = node.attrs?.src;
            if (src) {
                blocks.push({ type: 'media', text: src });
            }
            return;
        }

        if (node.type.name === 'customEmoji') {
            blocks.push({
                type: 'inline',
                parts: [createCustomEmojiFragment(node.attrs)],
            });
        }
    });

    return renderPostBlocks(blocks);
}

export function extractFragmentsFromDoc(doc: PMNode): string[] {
    return extractPostContentFromDoc(doc).content.split('\n');
}

export function getDocumentFromEditor(editor: TipTapEditor | null): PMNode | null {
    if (!editor) return null;
    try {
        return editor.state?.doc ?? editor.view?.state?.doc ?? null;
    } catch {
        return null;
    }
}

export function extractContentWithImages(editor: TipTapEditor | null): string {
    const doc = getDocumentFromEditor(editor);
    if (!doc) return '';

    return extractPostContentFromDoc(doc).content;
}

export function extractPostContentWithEmojiTags(editor: TipTapEditor | null): ExtractedPostContent {
    const doc = getDocumentFromEditor(editor);
    if (!doc) {
        return { content: '', emojiTags: [] };
    }

    return extractPostContentFromDoc(doc);
}

// ProseMirror documents are immutable, so a document's own eligibility never
// changes. Selection-only and repeated notifications reuse the same document.
const documentEligibilityCache = new WeakMap<PMNode, boolean>();

function hasNonWhitespaceText(value: unknown): boolean {
    return typeof value === 'string' && /\S/.test(value);
}

function someChildNode(node: PMNode, predicate: (child: PMNode) => boolean): boolean {
    if (typeof node.childCount === 'number' && typeof node.child === 'function') {
        for (let i = 0; i < node.childCount; i += 1) {
            if (predicate(node.child(i))) {
                return true;
            }
        }
        return false;
    }

    let matched = false;
    if (typeof node.forEach === 'function') {
        node.forEach((child: PMNode) => {
            if (!matched && predicate(child)) {
                matched = true;
            }
        });
    }
    return matched;
}

function isPostableInlineNode(child: PMNode): boolean {
    if (child.isText) {
        return hasNonWhitespaceText(child.text);
    }

    if (child.type.name === 'customEmoji') {
        return normalizeEmojiShortcode(child.attrs?.shortcode).length > 0;
    }

    if (child.type.name === PROFILE_MENTION_NODE) {
        return parseProfileMentionUri(child.attrs?.uri) !== null;
    }

    if (child.type.name === 'image' || child.type.name === 'video') {
        return true;
    }

    return hasNonWhitespaceText(child.textContent);
}

function isPostableTopLevelNode(node: PMNode): boolean {
    if (node.type.name === 'image' || node.type.name === 'video') {
        return true;
    }

    if (node.type.name === 'paragraph') {
        if (typeof node.childCount === 'number' || typeof node.forEach === 'function') {
            return someChildNode(node, isPostableInlineNode);
        }
        return hasNonWhitespaceText(node.textContent);
    }

    if (node.type.name === 'customEmoji') {
        return normalizeEmojiShortcode(node.attrs?.shortcode).length > 0;
    }

    return false;
}

function documentHasMedia(doc: PMNode): boolean {
    if (typeof doc.descendants !== 'function') {
        return false;
    }

    let hasEditorMedia = false;
    doc.descendants((node: PMNode) => {
        if (hasEditorMedia) return false;
        if (node.type.name === 'image' || node.type.name === 'video') {
            hasEditorMedia = true;
            return false;
        }
        return undefined;
    });
    return hasEditorMedia;
}

function resolveEligibilityFromDescendants(doc: PMNode): boolean {
    let eligible = false;
    doc.descendants((node: PMNode) => {
        if (eligible) return false;
        if (node.type.name === 'image' || node.type.name === 'video') {
            eligible = true;
            return false;
        }
        if (node.type.name === 'paragraph' && hasNonWhitespaceText(node.textContent)) {
            eligible = true;
            return false;
        }
        if (node.type.name === 'customEmoji' && normalizeEmojiShortcode(node.attrs?.shortcode).length > 0) {
            eligible = true;
            return false;
        }
        return undefined;
    });
    return eligible;
}

function resolveDocumentPostEligibility(doc: PMNode): boolean {
    const cached = documentEligibilityCache.get(doc);
    if (cached !== undefined) return cached;

    const eligible = (typeof doc.childCount !== 'number' && typeof doc.forEach !== 'function' && typeof doc.descendants === 'function')
        ? resolveEligibilityFromDescendants(doc)
        : (someChildNode(doc, isPostableTopLevelNode) || documentHasMedia(doc));
    documentEligibilityCache.set(doc, eligible);
    return eligible;
}

/** Canonical live post eligibility shared by standalone and Host-owned Lite. */
export function resolveLivePostEligibility(
    editor: TipTapEditor | null,
    hasGalleryMedia: boolean,
): boolean {
    if (!editor || editor.isDestroyed) return hasGalleryMedia;
    if (hasGalleryMedia) return true;

    return resolveDocumentPostEligibility(editor.state.doc);
}
