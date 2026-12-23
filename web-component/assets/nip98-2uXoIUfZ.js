import { c as e, i as t, p as n, t as r } from "./base-Bu2yXOfA.js";
import { t as i } from "./secp256k1-Gp97csZ5.js";
new TextDecoder("utf-8");
var a = new TextEncoder();
function o(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var s = Symbol("verified"), c = (e) => e instanceof Object;
function l(e) {
	if (!c(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !o(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
function u(n) {
	let r = t(a.encode(function(e) {
		if (!l(e)) throw Error("can't serialize event with wrong or missing properties");
		return JSON.stringify([
			0,
			e.pubkey,
			e.created_at,
			e.kind,
			e.tags,
			e.content
		]);
	}(n)));
	return e(r);
}
var d = new class {
	generateSecretKey() {
		return i.utils.randomSecretKey();
	}
	getPublicKey(t) {
		return e(i.getPublicKey(t));
	}
	finalizeEvent(t, r) {
		let a = t;
		return a.pubkey = e(i.getPublicKey(r)), a.id = u(a), a.sig = e(i.sign(n(u(a)), r)), a[s] = !0, a;
	}
	verifyEvent(e) {
		if (typeof e[s] == "boolean") return e[s];
		try {
			let t = u(e);
			if (t !== e.id) return e[s] = !1, !1;
			let r = i.verify(n(e.sig), n(t), n(e.pubkey));
			return e[s] = r, r;
		} catch {
			return e[s] = !1, !1;
		}
	}
}();
d.generateSecretKey, d.getPublicKey, d.finalizeEvent, d.verifyEvent;
var f = 27235, p = "Nostr ";
async function m(n, i, o, s = !1, c) {
	let l = {
		kind: f,
		tags: [["u", n], ["method", i]],
		created_at: Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3),
		content: ""
	};
	c && l.tags.push(["payload", function(n) {
		let r = t(a.encode(JSON.stringify(n)));
		return e(r);
	}(c)]);
	let u = await o(l);
	return (s ? p : "") + r.encode(a.encode(JSON.stringify(u)));
}
export { m as getToken };
