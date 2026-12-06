import { c as e, s as t, t as n } from "./esm-D0lnBI_d.js";
function r(e) {
	if (!Array.isArray(e)) throw Error("Invalid signed event result");
	return e.map((e) => {
		if (!Array.isArray(e) || !e.every((e) => typeof e == "string")) throw Error("Invalid signed event result");
		return [...e];
	});
}
function i(e, t) {
	return e.length === t.length && e.every((e, n) => e.length === t[n]?.length && e.every((e, r) => e === t[n][r]));
}
function a(e) {
	if (!e || typeof e != "object") throw Error("Invalid signed event result");
	let t = e;
	if (typeof t.kind != "number" || typeof t.content != "string" || typeof t.created_at != "number") throw Error("Invalid signed event result");
	return {
		kind: t.kind,
		content: t.content,
		created_at: t.created_at,
		tags: r(t.tags)
	};
}
function o(e) {
	let t = a(e);
	return {
		...e,
		...t
	};
}
function s(e) {
	return {
		expectedTemplate: a(e),
		signerTemplate: o(e)
	};
}
function c(o, s, c) {
	if (!o || typeof o != "object" || !s || typeof s != "object" || typeof c != "string" || !c) throw Error("Invalid signed event result");
	let l = a(o), u = s, d = r(u.tags), f = {
		id: u.id,
		pubkey: u.pubkey,
		created_at: u.created_at,
		kind: u.kind,
		tags: d,
		content: u.content,
		sig: u.sig
	};
	try {
		if (!t(f) || f.id !== n(f) || !e(f) || f.pubkey !== c || f.kind !== l.kind || f.content !== l.content || f.created_at !== l.created_at || !i(d, l.tags)) throw Error("Invalid signed event result");
	} catch {
		throw Error("Invalid signed event result");
	}
	return f;
}
export { c as n, s as t };
