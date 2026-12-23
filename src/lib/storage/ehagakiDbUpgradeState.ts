// Side-effect-free upgrade-blocked state shared by the page gate, the Service
// Worker bootstrap, and the Dexie wrapper. Keep this module free of Dexie and
// event-store imports so the entry graph does not load the database runtime.
type EHagakiDbUpgradeStateListener = (blocked: boolean) => void;

const ehagakiDbUpgradeStateListeners = new Set<EHagakiDbUpgradeStateListener>();
let ehagakiDbUpgradeBlocked = false;
let ehagakiDbPageUpgradeFinished = false;

export function setEHagakiDbUpgradeBlocked(blocked: boolean) {
    if (ehagakiDbUpgradeBlocked === blocked) {
        return;
    }

    ehagakiDbUpgradeBlocked = blocked;
    ehagakiDbUpgradeStateListeners.forEach((listener) => listener(blocked));
}

/**
 * The worker decides that an upgrade is blocked while it waits for other
 * clients to answer, so its message can arrive after this page has already
 * finished the upgrade itself, and nothing follows to take it back.
 */
export function reportWorkerEHagakiDbUpgradeBlocked(blocked: boolean) {
    if (blocked && ehagakiDbPageUpgradeFinished) return;
    setEHagakiDbUpgradeBlocked(blocked);
}

/** This page can open the current schema, so no other tab holds it back any more. */
export function finishEHagakiDbPageUpgrade() {
    ehagakiDbPageUpgradeFinished = true;
    setEHagakiDbUpgradeBlocked(false);
}

export function resetEHagakiDbUpgradeStateForTests() {
    ehagakiDbPageUpgradeFinished = false;
    ehagakiDbUpgradeBlocked = false;
    ehagakiDbUpgradeStateListeners.clear();
}

export function subscribeEHagakiDbUpgradeState(
    listener: EHagakiDbUpgradeStateListener,
): () => void {
    listener(ehagakiDbUpgradeBlocked);
    ehagakiDbUpgradeStateListeners.add(listener);
    return () => ehagakiDbUpgradeStateListeners.delete(listener);
}
