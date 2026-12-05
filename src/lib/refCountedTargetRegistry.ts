/**
 * Tracks the distinct targets that registered owners (for example mounted
 * cards) watch. Several owners may share one target; the target stays until
 * the last of them unregisters. `register` and `unregister` report whether the
 * set of distinct targets changed, so a caller restarts its query only then.
 */
export class RefCountedTargetRegistry<Target> {
    private readonly keyByOwnerId = new Map<string, string>();
    private readonly entriesByKey = new Map<string, { count: number; target: Target }>();

    get size(): number {
        return this.entriesByKey.size;
    }

    targets(): Target[] {
        return Array.from(this.entriesByKey.values(), (entry) => entry.target);
    }

    register(ownerId: string, targetKey: string, target: Target): boolean {
        const previousKey = this.keyByOwnerId.get(ownerId);
        if (previousKey === targetKey) {
            return false;
        }

        const removed = previousKey !== undefined && this.release(previousKey);
        this.keyByOwnerId.set(ownerId, targetKey);
        const entry = this.entriesByKey.get(targetKey);
        if (entry) {
            entry.count += 1;
            return removed;
        }

        this.entriesByKey.set(targetKey, { count: 1, target });
        return true;
    }

    unregister(ownerId: string): boolean {
        const previousKey = this.keyByOwnerId.get(ownerId);
        if (previousKey === undefined) {
            return false;
        }

        this.keyByOwnerId.delete(ownerId);
        return this.release(previousKey);
    }

    /** Drop one reference; true when the target itself was removed. */
    private release(targetKey: string): boolean {
        const entry = this.entriesByKey.get(targetKey);
        if (!entry) {
            return false;
        }

        if (entry.count > 1) {
            entry.count -= 1;
            return false;
        }

        this.entriesByKey.delete(targetKey);
        return true;
    }
}
