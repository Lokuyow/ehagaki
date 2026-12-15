/**
 * Map を挿入順の LRU として使う小さな補助。Map は挿入順に列挙されるので、
 * 使ったエントリを末尾へ移し、上限を超えたら先頭（最も古く使ったもの）から捨てる。
 */

/** エントリを最も新しく使ったものとして入れる（既にあれば値を置き換えて末尾へ移す）。上限を超えた古いものは捨てる */
export function setLruEntry<K, V>(map: Map<K, V>, key: K, value: V, limit: number): void {
    map.delete(key);
    map.set(key, value);
    while (map.size > limit) {
        const oldest = map.keys().next();
        if (oldest.done) break;
        map.delete(oldest.value);
    }
}

/** エントリを読み、あれば最も新しく使ったものとして末尾へ移す */
export function getLruEntry<K, V>(map: Map<K, V>, key: K): V | undefined {
    if (!map.has(key)) return undefined;
    const value = map.get(key) as V;
    map.delete(key);
    map.set(key, value);
    return value;
}
