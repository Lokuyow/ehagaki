import { afterEach, describe, expect, it } from "vitest";
import {
    finishEHagakiDbPageUpgrade,
    reportWorkerEHagakiDbUpgradeBlocked,
    resetEHagakiDbUpgradeStateForTests,
    setEHagakiDbUpgradeBlocked,
    subscribeEHagakiDbUpgradeState,
} from "../../lib/storage/ehagakiDbUpgradeState";

function observe(): boolean[] {
    const states: boolean[] = [];
    subscribeEHagakiDbUpgradeState((blocked) => states.push(blocked));
    return states;
}

describe("DB更新のほかのタブ待ち", () => {
    afterEach(resetEHagakiDbUpgradeStateForTests);

    it("workerが待ちを知らせたあと、このページの更新が終われば解除する", () => {
        const states = observe();
        reportWorkerEHagakiDbUpgradeBlocked(true);
        finishEHagakiDbPageUpgrade();
        expect(states).toEqual([false, true, false]);
    });

    it("このページの更新が終わったあとに届いた、workerの遅い知らせでは待ちに戻さない", () => {
        const states = observe();
        finishEHagakiDbPageUpgrade();
        reportWorkerEHagakiDbUpgradeBlocked(true);
        expect(states).toEqual([false]);
    });

    it("このページ自身の接続が待たされたときは、終わったあとでも知らせる", () => {
        const states = observe();
        finishEHagakiDbPageUpgrade();
        setEHagakiDbUpgradeBlocked(true);
        reportWorkerEHagakiDbUpgradeBlocked(false);
        expect(states).toEqual([false, true, false]);
    });
});
