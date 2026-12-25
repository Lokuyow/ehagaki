import { Hr as e, Lr as t, Rr as n, Vr as r, ul as i } from "./App-B3jIg9zH.js";
var a = new class {
	db;
	now;
	constructor(e = i, t = Date.now) {
		this.db = e, this.now = t;
	}
	async getUsageHistory(t, n = 100) {
		return !t || n <= 0 ? [] : (await this.db.customEmojiUsage.where("pubkeyHex").equals(t).toArray()).sort(r).slice(0, n).map(e);
	}
	async recordUse(e, r) {
		if (!e) return [];
		let i = this.now(), a = String(r.shortcode ?? "").replace(/^:+|:+$/g, "").trim().toLowerCase();
		if (!a || !r.src) return this.getUsageHistory(e);
		let o = n({
			pubkeyHex: e,
			shortcodeLower: a,
			src: r.src
		}), s = await this.db.customEmojiUsage.get(o), c = t({
			pubkeyHex: e,
			emoji: r,
			existing: s,
			now: i
		});
		return c && await this.db.transaction("rw", this.db.customEmojiUsage, async () => {
			await this.db.customEmojiUsage.put(c), await this.trimToMax(e);
		}), this.getUsageHistory(e);
	}
	async trimToMax(e) {
		let t = (await this.db.customEmojiUsage.where("pubkeyHex").equals(e).toArray()).sort(r).slice(100);
		t.length !== 0 && await this.db.customEmojiUsage.bulkDelete(t.map((e) => e.id));
	}
}();
export { a as customEmojiUsageRepository };
