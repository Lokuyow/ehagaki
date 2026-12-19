import { c as e, i as t, p as n } from "./base-C4OMcPUH.js";
import { t as r } from "./secp256k1-BxKe8juM.js";
new TextDecoder("utf-8");
var i = new TextEncoder();
function a(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var o = Symbol("verified"), s = (e) => e instanceof Object;
function c(e) {
	if (!s(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !a(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
var l = class {
	generateSecretKey() {
		return r.utils.randomSecretKey();
	}
	getPublicKey(t) {
		return e(r.getPublicKey(t));
	}
	finalizeEvent(t, i) {
		let a = t;
		return a.pubkey = e(r.getPublicKey(i)), a.id = d(a), a.sig = e(r.sign(n(d(a)), i)), a[o] = !0, a;
	}
	verifyEvent(e) {
		if (typeof e[o] == "boolean") return e[o];
		try {
			let t = d(e);
			if (t !== e.id) return e[o] = !1, !1;
			let i = r.verify(n(e.sig), n(t), n(e.pubkey));
			return e[o] = i, i;
		} catch {
			return e[o] = !1, !1;
		}
	}
};
function u(e) {
	if (!c(e)) throw Error("can't serialize event with wrong or missing properties");
	return JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]);
}
function d(n) {
	let r = t(i.encode(u(n)));
	return e(r);
}
var f = new l(), p = f.generateSecretKey, m = f.getPublicKey;
f.finalizeEvent;
var h = f.verifyEvent;
export { h as i, m as n, c as r, p as t };
