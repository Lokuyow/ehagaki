import { n as e, t } from "./relayUrl-cyjwzpQK.js";
var n = class {
	static parseKind10002Tags(e) {
		let t = {};
		return e.filter((e) => Array.isArray(e) && e.every((e) => typeof e == "string") && (e.length === 2 || e.length === 3) && e[0] === "r").forEach((e) => {
			let n = typeof e[1] == "string" ? r.normalizeExternalRelayUrl(e[1]) : null;
			if (!n) return;
			let i = !0, a = !0;
			if (e.length === 3) {
				if (e[2] === "read") a = !1;
				else if (e[2] === "write") i = !1;
				else return;
			}
			let o = t[n];
			t[n] = {
				read: (o?.read ?? !1) || i,
				write: (o?.write ?? !1) || a
			};
		}), t;
	}
	static parseKind3Content(e) {
		try {
			let t = JSON.parse(e);
			return t && typeof t == "object" && !Array.isArray(t) ? t : null;
		} catch {
			return null;
		}
	}
	static isValidRelayConfig(e) {
		return e ? Array.isArray(e) ? e.every((e) => typeof e == "string") : typeof e == "object" && e ? Object.entries(e).every(([, e]) => typeof e == "object" && !!e && "read" in e && "write" in e && typeof e.read == "boolean" && typeof e.write == "boolean") : !1 : !1;
	}
}, r = class {
	static EXTERNAL_INPUT_RELAY_LIMIT = 3;
	static normalizeRelayUrl(e) {
		return e.endsWith("/") ? e : e + "/";
	}
	static normalizeExternalRelayUrl(t) {
		return e(t);
	}
	static filterDecommissionedRelayConfig(e) {
		return Array.isArray(e) ? e.filter((e) => !this.isDecommissionedRelayUrl(e)) : Object.fromEntries(Object.entries(e).filter(([e]) => !this.isDecommissionedRelayUrl(e)));
	}
	static hasRelayEntries(e) {
		return Array.isArray(e) ? e.length > 0 : Object.keys(e).length > 0;
	}
	static isDecommissionedRelayUrl(e) {
		return t(e);
	}
	static sanitizeExternalRelayUrls(e, t = {}) {
		if (!e?.length) return [];
		let n = [], r = /* @__PURE__ */ new Set();
		for (let i of e) {
			let e = this.normalizeExternalRelayUrl(i);
			if (e && !r.has(e) && (r.add(e), n.push(e), typeof t.limit == "number" && n.length >= t.limit)) break;
		}
		return n;
	}
	static mergeRelayConfigs(...e) {
		let t = /* @__PURE__ */ new Set();
		return e.forEach((e) => {
			let n = this.filterDecommissionedRelayConfig(e);
			Array.isArray(n) ? n.forEach((e) => t.add(this.normalizeRelayUrl(e))) : typeof n == "object" && Object.keys(n).forEach((e) => {
				t.add(this.normalizeRelayUrl(e));
			});
		}), Array.from(t);
	}
	static extractReadRelays(e) {
		let t = this.filterDecommissionedRelayConfig(e);
		return Array.isArray(t) ? t.map((e) => this.normalizeRelayUrl(e)) : typeof t == "object" ? Object.keys(t).filter((e) => t[e]?.read !== !1).map((e) => this.normalizeRelayUrl(e)) : [];
	}
	static extractWriteRelays(e) {
		let t = this.filterDecommissionedRelayConfig(e);
		return Array.isArray(t) ? t.map((e) => this.normalizeRelayUrl(e)) : typeof t == "object" ? Object.keys(t).filter((e) => t[e]?.write !== !1).map((e) => this.normalizeRelayUrl(e)) : [];
	}
	static extractAllRelays(e) {
		let t = this.filterDecommissionedRelayConfig(e);
		return Array.isArray(t) ? t.map((e) => this.normalizeRelayUrl(e)) : typeof t == "object" ? Object.keys(t).map((e) => this.normalizeRelayUrl(e)) : [];
	}
};
export { r as n, n as t };
