import { isDecommissionedRelayUrl, normalizeExternalRelayUrl } from '@ehagaki/nostr-login-core/relayUrl';
import type { RelayConfig } from "./types";

// --- 純粋関数（依存性なし） ---
export class RelayConfigParser {
    static parseKind10002Tags(tags: readonly unknown[]): RelayConfig {
        const relayConfigs: { [url: string]: { read: boolean; write: boolean } } = {};

        tags
            .filter((tag): tag is string[] =>
                Array.isArray(tag)
                && tag.every((value): value is string => typeof value === 'string')
                && (tag.length === 2 || tag.length === 3)
                && tag[0] === "r",
            )
            .forEach((tag) => {
                const url = typeof tag[1] === "string"
                    ? RelayConfigUtils.normalizeExternalRelayUrl(tag[1])
                    : null;
                if (!url) return;

                let read = true;
                let write = true;

                if (tag.length === 3) {
                    if (tag[2] === "read") write = false;
                    else if (tag[2] === "write") read = false;
                    else return;
                }

                const existing = relayConfigs[url];
                relayConfigs[url] = {
                    read: (existing?.read ?? false) || read,
                    write: (existing?.write ?? false) || write,
                };
            });

        return relayConfigs;
    }

    static parseKind3Content(content: string): RelayConfig | null {
        try {
            const relayObj = JSON.parse(content);
            if (relayObj && typeof relayObj === "object" && !Array.isArray(relayObj)) {
                return relayObj;
            }
            return null;
        } catch (e) {
            return null;
        }
    }

    static isValidRelayConfig(config: unknown): config is RelayConfig {
        if (!config) return false;

        if (Array.isArray(config)) {
            return config.every(item => typeof item === 'string');
        }

        if (typeof config === 'object' && config !== null) {
            return Object.entries(config).every(([, conf]) =>
                typeof conf === 'object'
                && conf !== null
                && 'read' in conf
                && 'write' in conf
                && typeof conf.read === 'boolean'
                && typeof conf.write === 'boolean',
            );
        }

        return false;
    }
}

// --- リレー設定操作ユーティリティ（純粋関数） ---
export class RelayConfigUtils {
    static readonly EXTERNAL_INPUT_RELAY_LIMIT = 3;

    /**
     * リレーURLに末尾スラッシュを追加
     */
    static normalizeRelayUrl(url: string): string {
        return url.endsWith('/') ? url : url + '/';
    }

    static normalizeExternalRelayUrl(url: string): string | null {
        return normalizeExternalRelayUrl(url);
    }

    static filterDecommissionedRelayConfig(config: RelayConfig): RelayConfig {
        if (Array.isArray(config)) {
            return config.filter((url) => !this.isDecommissionedRelayUrl(url));
        }

        return Object.fromEntries(
            Object.entries(config).filter(([url]) => !this.isDecommissionedRelayUrl(url)),
        );
    }

    static hasRelayEntries(config: RelayConfig): boolean {
        return Array.isArray(config) ? config.length > 0 : Object.keys(config).length > 0;
    }

    private static isDecommissionedRelayUrl(url: string): boolean {
        return isDecommissionedRelayUrl(url);
    }

    static sanitizeExternalRelayUrls(
        urls: string[] | undefined,
        options: { limit?: number } = {},
    ): string[] {
        if (!urls?.length) {
            return [];
        }

        const sanitized: string[] = [];
        const seen = new Set<string>();

        for (const url of urls) {
            const normalized = this.normalizeExternalRelayUrl(url);
            if (!normalized || seen.has(normalized)) {
                continue;
            }

            seen.add(normalized);
            sanitized.push(normalized);

            if (
                typeof options.limit === 'number'
                && sanitized.length >= options.limit
            ) {
                break;
            }
        }

        return sanitized;
    }

    /**
     * 複数のリレー設定をマージして正規化されたURL配列を返す
     */
    static mergeRelayConfigs(...configs: (RelayConfig | string[])[]): string[] {
        const relaySet = new Set<string>();

        configs.forEach(config => {
            const filteredConfig = this.filterDecommissionedRelayConfig(config);
            if (Array.isArray(filteredConfig)) {
                filteredConfig.forEach(url => relaySet.add(this.normalizeRelayUrl(url)));
            } else if (typeof filteredConfig === 'object') {
                Object.keys(filteredConfig).forEach(url => {
                    relaySet.add(this.normalizeRelayUrl(url));
                });
            }
        });

        return Array.from(relaySet);
    }

    /**
     * リレー設定からreadリレーのみを抽出
     */
    static extractReadRelays(config: RelayConfig): string[] {
        const filteredConfig = this.filterDecommissionedRelayConfig(config);
        if (Array.isArray(filteredConfig)) {
            return filteredConfig.map(url => this.normalizeRelayUrl(url));
        } else if (typeof filteredConfig === 'object') {
            return Object.keys(filteredConfig)
                .filter(url => filteredConfig[url]?.read !== false)
                .map(url => this.normalizeRelayUrl(url));
        }
        return [];
    }

    /**
     * リレー設定からwriteリレーのみを抽出
     */
    static extractWriteRelays(config: RelayConfig): string[] {
        const filteredConfig = this.filterDecommissionedRelayConfig(config);
        if (Array.isArray(filteredConfig)) {
            return filteredConfig.map(url => this.normalizeRelayUrl(url));
        } else if (typeof filteredConfig === 'object') {
            return Object.keys(filteredConfig)
                .filter(url => filteredConfig[url]?.write !== false)
                .map(url => this.normalizeRelayUrl(url));
        }
        return [];
    }

    /**
     * リレー設定から全リレーを抽出
     */
    static extractAllRelays(config: RelayConfig): string[] {
        const filteredConfig = this.filterDecommissionedRelayConfig(config);
        if (Array.isArray(filteredConfig)) {
            return filteredConfig.map(url => this.normalizeRelayUrl(url));
        } else if (typeof filteredConfig === 'object') {
            return Object.keys(filteredConfig).map(url => this.normalizeRelayUrl(url));
        }
        return [];
    }
}
