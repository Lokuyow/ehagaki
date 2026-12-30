import { Gr as e, Jr as t, Wr as n, Yr as r, _l as i } from "./App-BWe8HNPG.js";
var a = new class {
	db;
	now;
	constructor(e = i, t = Date.now) {
		this.db = e, this.now = t;
	}
	async getUsageHistory(e, n = 100) {
		return !e || n <= 0 ? [] : (await this.db.customEmojiUsage.where("pubkeyHex").equals(e).toArray()).sort(t).slice(0, n).map(r);
	}
	async recordUse(t, r) {
		if (!t) return [];
		let i = this.now(), a = String(r.shortcode ?? "").replace(/^:+|:+$/g, "").trim().toLowerCase();
		if (!a || !r.src) return this.getUsageHistory(t);
		let o = e({
			pubkeyHex: t,
			shortcodeLower: a,
			src: r.src
		}), s = await this.db.customEmojiUsage.get(o), c = n({
			pubkeyHex: t,
			emoji: r,
			existing: s,
			now: i
		});
		return c && await this.db.transaction("rw", this.db.customEmojiUsage, async () => {
			await this.db.customEmojiUsage.put(c), await this.trimToMax(t);
		}), this.getUsageHistory(t);
	}
	async trimToMax(e) {
		let n = (await this.db.customEmojiUsage.where("pubkeyHex").equals(e).toArray()).sort(t).slice(100);
		n.length !== 0 && await this.db.customEmojiUsage.bulkDelete(n.map((e) => e.id));
	}
}();
export { a as customEmojiUsageRepository };
