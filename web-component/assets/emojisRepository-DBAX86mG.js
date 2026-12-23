import { bi as e, ol as t } from "./App-UDTR5mux.js";
var n = new class {
	db;
	now;
	constructor(e = t, n = Date.now) {
		this.db = e, this.now = n;
	}
	async get(e) {
		if (!e) return null;
		try {
			let t = await this.db.emojiCacheMeta.get(e) ?? null;
			return !t || t.schemaVersion !== 2 ? {
				meta: t,
				items: []
			} : {
				meta: t,
				items: (await this.db.emojiItems.where("pubkeyHex").equals(e).sortBy("sortIndex")).map((e) => ({
					identityKey: e.identityKey,
					shortcode: e.shortcode,
					shortcodeLower: e.shortcodeLower,
					src: e.src,
					setAddress: e.setAddress,
					sortIndex: e.sortIndex,
					sourceType: e.sourceType,
					sourceAddress: e.sourceAddress
				}))
			};
		} catch {
			return null;
		}
	}
	async put(t, n) {
		if (!t) return;
		let r = this.now();
		try {
			await this.db.transaction("rw", this.db.emojiItems, this.db.emojiCacheMeta, async () => {
				await this.db.emojiItems.where("pubkeyHex").equals(t).delete(), await this.db.emojiItems.bulkPut(n.map((n, i) => ({
					id: e(t, n.identityKey),
					pubkeyHex: t,
					identityKey: n.identityKey,
					shortcode: n.shortcode,
					shortcodeLower: n.shortcodeLower,
					src: n.src,
					setAddress: n.setAddress,
					sortIndex: i,
					sourceType: n.sourceType,
					sourceAddress: n.sourceAddress,
					fetchedAt: r,
					updatedAt: r
				}))), await this.db.emojiCacheMeta.put({
					pubkeyHex: t,
					fetchedAt: r,
					updatedAt: r,
					schemaVersion: 2
				});
			});
		} catch {}
	}
	async delete(e) {
		if (e) try {
			await this.db.transaction("rw", this.db.emojiItems, this.db.emojiCacheMeta, async () => {
				await this.db.emojiItems.where("pubkeyHex").equals(e).delete(), await this.db.emojiCacheMeta.delete(e);
			});
		} catch {}
	}
}();
export { n as emojisRepository };
