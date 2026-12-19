import { a as e, f as t, n } from "./esm-D0lnBI_d.js";
import { b as r, x as i } from "./constants-81dMk1ua.js";
function a(e, t, n) {
	let r = t + n + 3;
	return e.length <= r ? e : `${e.slice(0, t)}...${e.slice(-n)}`;
}
function o(e) {
	return i.test(e);
}
function s(e) {
	return /^(npub|nprofile)1/i.test(e.trim());
}
function c(n) {
	if (!s(n)) return null;
	try {
		let r = e.decode(n.trim());
		if (r.type === "npub" && t(r.data)) return {
			pubkeyHex: r.data,
			relayHints: []
		};
		if (r.type === "nprofile" && t(r.data.pubkey)) return {
			pubkeyHex: r.data.pubkey,
			relayHints: r.data.relays ?? []
		};
	} catch {}
	return null;
}
function l(e) {
	return r.test(e);
}
function u(e) {
	return n(e);
}
function d(t) {
	return {
		npub: e.npubEncode(t),
		nprofile: e.nprofileEncode({
			pubkey: t,
			relays: []
		})
	};
}
function f(t) {
	try {
		let { type: n, data: r } = e.decode(t);
		if (n !== "nsec") return console.warn("無効なnsec形式です"), {
			hex: "",
			npub: "",
			nprofile: ""
		};
		let i = u(r), { npub: a, nprofile: o } = d(i);
		return {
			hex: i,
			npub: a,
			nprofile: o
		};
	} catch {
		return {
			hex: "",
			npub: "",
			nprofile: ""
		};
	}
}
function p(t) {
	try {
		return e.npubEncode(t);
	} catch {
		return `npub1${t.slice(0, 10)}...`;
	}
}
function m(e, t, n) {
	for (let r of t) if (r && !e.includes(r) && (e.push(r), e.length >= n)) return;
}
function h(e, t = 3) {
	let n = [];
	for (let r of e) if (m(n, r, t), n.length >= t) break;
	return n;
}
function g(t, n = [], r = []) {
	try {
		let i = h([n.slice(0, 1), r], 3);
		return e.nprofileEncode({
			pubkey: t,
			relays: i
		});
	} catch {
		return "";
	}
}
function _(t) {
	try {
		let n = h([
			t.acceptedRelays ?? [],
			t.relayHints ?? [],
			t.writeRelays ?? []
		], 3);
		return e.neventEncode({
			id: t.eventId,
			author: t.authorPubkey,
			kind: t.kind,
			relays: n
		});
	} catch {
		return "";
	}
}
function v(t) {
	try {
		return a(e.npubEncode(t), 12, 4);
	} catch {
		return a(t, 10, 4);
	}
}
function y(e, t) {
	return e?.displayName?.trim() || e?.name?.trim() || v(t);
}
export { v as a, c, p as d, a as f, y as i, _ as l, d as n, s as o, f as r, l as s, o as t, g as u };
