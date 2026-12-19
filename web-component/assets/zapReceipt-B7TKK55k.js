import { c as e, i as t, p as n } from "./base-C4OMcPUH.js";
import { t as r } from "./secp256k1-BxKe8juM.js";
import { n as i } from "./relayConfigUtils-DCjtcA7g.js";
import { i as a, r as o } from "./pure-DuUSebhn.js";
function s(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
function c(e, t) {
	return Array.isArray(t) ? t.length === 0 ? !0 : e ? t.every((e) => typeof e == "string") : t.every((e) => Number.isSafeInteger(e)) : !1;
}
function l(e) {
	if (typeof e != "function") throw TypeError("function expected");
	return !0;
}
function u(e, t) {
	if (typeof t != "string") throw TypeError(`${e}: string expected`);
	return !0;
}
function d(e) {
	if (typeof e != "number") throw TypeError(`number expected, got ${typeof e}`);
	if (!Number.isSafeInteger(e)) throw RangeError(`invalid integer: ${e}`);
}
function f(e) {
	if (!Array.isArray(e)) throw TypeError("array expected");
}
function p(e, t) {
	if (!c(!0, t)) throw TypeError(`${e}: array of strings expected`);
}
function m(e, t) {
	if (!c(!1, t)) throw TypeError(`${e}: array of numbers expected`);
}
function h(...e) {
	let t = (e) => e, n = (e, t) => (n) => e(t(n));
	return {
		encode: e.map((e) => e.encode).reduceRight(n, t),
		decode: e.map((e) => e.decode).reduce(n, t)
	};
}
function g(e) {
	let t = typeof e == "string" ? e.split("") : e, n = t.length;
	p("alphabet", t);
	let r = new Map(t.map((e, t) => [e, t]));
	return {
		encode: (r) => (f(r), r.map((r) => {
			if (!Number.isSafeInteger(r) || r < 0 || r >= n) throw Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${e}`);
			return t[r];
		})),
		decode: (t) => (f(t), t.map((t) => {
			u("alphabet.decode", t);
			let n = r.get(t);
			if (n === void 0) throw Error(`Unknown letter: "${t}". Allowed: ${e}`);
			return n;
		}))
	};
}
function _(e = "") {
	return u("join", e), {
		encode: (t) => (p("join.decode", t), t.join(e)),
		decode: (t) => (u("join.decode", t), t.split(e))
	};
}
function v(e, t = "=") {
	return d(e), u("padding", t), {
		encode(n) {
			for (p("padding.encode", n); n.length * e % 8;) n.push(t);
			return n;
		},
		decode(n) {
			p("padding.decode", n);
			let r = n.length;
			if (r * e % 8) throw Error("padding: invalid, string should have whole number of bytes");
			for (; r > 0 && n[r - 1] === t; r--) if ((r - 1) * e % 8 == 0) throw Error("padding: invalid, string has too much padding");
			return n.slice(0, r);
		}
	};
}
function y(e) {
	return l(e), {
		encode: (e) => e,
		decode: (t) => e(t)
	};
}
var b = (e, t) => t === 0 ? e : b(t, e % t), x = /* @__NO_SIDE_EFFECTS__ */ (e, t) => e + (t - b(e, t)), S = /* @__PURE__ */ (() => {
	let e = [];
	for (let t = 0; t < 40; t++) e.push(2 ** t);
	return e;
})();
function C(e, t, n, r) {
	if (f(e), t <= 0 || t > 32) throw RangeError(`convertRadix2: wrong from=${t}`);
	if (n <= 0 || n > 32) throw RangeError(`convertRadix2: wrong to=${n}`);
	if (/* @__PURE__ */ x(t, n) > 32) throw Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${/* @__PURE__ */ x(t, n)}`);
	let i = 0, a = 0, o = S[t], s = S[n] - 1, c = [];
	for (let r of e) {
		if (d(r), r >= o) throw Error(`convertRadix2: invalid data word=${r} from=${t}`);
		if (i = i << t | r, a + t > 32) throw Error(`convertRadix2: carry overflow pos=${a} from=${t}`);
		for (a += t; a >= n; a -= n) c.push((i >> a - n & s) >>> 0);
		let e = S[a];
		if (e === void 0) throw Error("invalid carry");
		i &= e - 1;
	}
	if (i = i << n - a & s, !r && a >= t) throw Error("Excess padding");
	if (!r && i > 0) throw Error(`Non-zero padding: ${i}`);
	return r && a > 0 && c.push(i >>> 0), c;
}
function w(e, t = !1) {
	if (d(e), e <= 0 || e > 32) throw RangeError("radix2: bits should be in (0..32]");
	if (/* @__PURE__ */ x(8, e) > 32 || /* @__PURE__ */ x(e, 8) > 32) throw RangeError("radix2: carry overflow");
	return {
		encode: (n) => {
			if (!s(n)) throw TypeError("radix2.encode input should be Uint8Array");
			return C(Array.from(n), 8, e, !t);
		},
		decode: (n) => (m("radix2.decode", n), Uint8Array.from(C(n, e, 8, t)))
	};
}
function T(e) {
	return l(e), function(...t) {
		try {
			return e.apply(null, t);
		} catch {}
	};
}
h(w(4), g("0123456789ABCDEF"), _("")), h(w(5), g("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), v(5), _("")), h(w(5), g("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), _("")), h(w(5), g("0123456789ABCDEFGHIJKLMNOPQRSTUV"), v(5), _("")), h(w(5), g("0123456789ABCDEFGHIJKLMNOPQRSTUV"), _("")), h(w(5), g("0123456789ABCDEFGHJKMNPQRSTVWXYZ"), _(""), y((e) => e.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1")));
var E = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function";
E || h(w(6), g("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), v(6), _("")), h(w(6), g("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), _("")), E || h(w(6), g("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"), v(6), _("")), h(w(6), g("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"), _(""));
var D = h(g("qpzry9x8gf2tvdw0s3jn54khce6mua7l"), _("")), O = [
	996825010,
	642813549,
	513874426,
	1027748829,
	705979059
];
function k(e) {
	let t = e >> 25, n = (e & 33554431) << 5;
	for (let e = 0; e < O.length; e++) (t >> e & 1) == 1 && (n ^= O[e]);
	return n;
}
function A(e, t, n = 1) {
	let r = e.length, i = 1;
	for (let t = 0; t < r; t++) {
		let n = e.charCodeAt(t);
		if (n < 33 || n > 126) throw Error(`Invalid prefix (${e})`);
		i = k(i) ^ n >> 5;
	}
	i = k(i);
	for (let t = 0; t < r; t++) i = k(i) ^ e.charCodeAt(t) & 31;
	for (let e of t) i = k(i) ^ e;
	for (let e = 0; e < 6; e++) i = k(i);
	return i ^= n, D.encode(C([i % S[30]], 30, 5, !1));
}
function j(e) {
	let t = e === "bech32" ? 1 : 734539939, n = w(5), r = n.decode, i = n.encode, a = T(r);
	function o(e, n, r = 90) {
		u("bech32.encode prefix", e), s(n) && (n = Array.from(n)), m("bech32.encode", n);
		let i = e.length;
		if (i === 0) throw TypeError(`Invalid prefix length ${i}`);
		let a = i + 7 + n.length;
		if (r !== !1 && a > r) throw TypeError(`Length ${a} exceeds limit ${r}`);
		let o = e.toLowerCase(), c = A(o, n, t);
		return `${o}1${D.encode(n)}${c}`;
	}
	function c(e, n = 90) {
		u("bech32.decode input", e);
		let r = e.length;
		if (r < 8 || n !== !1 && r > n) throw TypeError(`invalid string length: ${r} (${e}). Expected (8..${n})`);
		let i = e.toLowerCase();
		if (e !== i && e !== e.toUpperCase()) throw Error("String must be lowercase or uppercase");
		let a = i.lastIndexOf("1");
		if (a === 0 || a === -1) throw Error("Letter \"1\" must be present between prefix and data only");
		let o = i.slice(0, a), s = i.slice(a + 1);
		if (s.length < 6) throw Error("Data must be at least 6 characters long");
		let c = D.decode(s).slice(0, -6), l = A(o, c, t);
		if (!s.endsWith(l)) throw Error(`Invalid checksum in ${e}: expected "${l}"`);
		return {
			prefix: o,
			words: c
		};
	}
	let l = T(c);
	function d(e) {
		let { prefix: t, words: n } = c(e, !1);
		return {
			prefix: t,
			words: n,
			bytes: r(n)
		};
	}
	function f(e, t) {
		return o(e, i(t));
	}
	return {
		encode: o,
		decode: c,
		encodeFromBytes: f,
		decodeToBytes: d,
		decodeUnsafe: l,
		fromWords: r,
		fromWordsUnsafe: a,
		toWords: i
	};
}
var M = /* @__PURE__ */ Object.freeze(j("bech32"));
j("bech32m"), typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function" || h(w(4), g("0123456789abcdef"), _(""), y((e) => {
	if (typeof e != "string" || e.length % 2 != 0) throw TypeError(`hex.decode: expected string, got ${typeof e} with length ${e.length}`);
	return e.toLowerCase();
})), new TextDecoder("utf-8");
var ee = new TextEncoder();
function te(e) {
	if (e.length !== 64) return !1;
	for (let t = 0; t < 64; t++) {
		let n = e.charCodeAt(t);
		if (isNaN(n) || n < 48 || n > 102 || n > 57 && n < 97) return !1;
	}
	return !0;
}
var N = Symbol("verified"), P = (e) => e instanceof Object;
function ne(e) {
	if (!P(e) || typeof e.kind != "number" || typeof e.content != "string" || typeof e.created_at != "number" || typeof e.pubkey != "string" || !te(e.pubkey) || !Array.isArray(e.tags)) return !1;
	for (let t = 0; t < e.tags.length; t++) {
		let n = e.tags[t];
		if (!Array.isArray(n)) return !1;
		for (let e = 0; e < n.length; e++) if (typeof n[e] != "string") return !1;
	}
	return !0;
}
var re = class {
	generateSecretKey() {
		return r.utils.randomSecretKey();
	}
	getPublicKey(t) {
		return e(r.getPublicKey(t));
	}
	finalizeEvent(t, i) {
		let a = t;
		return a.pubkey = e(r.getPublicKey(i)), a.id = F(a), a.sig = e(r.sign(n(F(a)), i)), a[N] = !0, a;
	}
	verifyEvent(e) {
		if (typeof e[N] == "boolean") return e[N];
		try {
			let t = F(e);
			if (t !== e.id) return e[N] = !1, !1;
			let i = r.verify(n(e.sig), n(t), n(e.pubkey));
			return e[N] = i, i;
		} catch {
			return e[N] = !1, !1;
		}
	}
};
function ie(e) {
	if (!ne(e)) throw Error("can't serialize event with wrong or missing properties");
	return JSON.stringify([
		0,
		e.pubkey,
		e.created_at,
		e.kind,
		e.tags,
		e.content
	]);
}
function F(n) {
	let r = t(ee.encode(ie(n)));
	return e(r);
}
var I = new re();
I.generateSecretKey, I.getPublicKey, I.finalizeEvent, I.verifyEvent;
function ae(e) {
	return e === 0 || e === 3 || 1e4 <= e && e < 2e4;
}
function oe(e) {
	return 3e4 <= e && e < 4e4;
}
function se(e) {
	let t = {
		kind: 9734,
		created_at: Math.round(Date.now() / 1e3),
		content: e.comment || "",
		tags: [
			["p", "pubkey" in e ? e.pubkey : e.event.pubkey],
			["amount", e.amount.toString()],
			["relays", ...e.relays]
		]
	};
	if ("event" in e) {
		if (t.tags.push(["e", e.event.id]), ae(e.event.kind)) {
			let n = ["a", `${e.event.kind}:${e.event.pubkey}:`];
			t.tags.push(n);
		} else if (oe(e.event.kind)) {
			let n = e.event.tags.find(([e, t]) => e === "d" && t);
			if (!n) throw Error("d tag not found or is empty");
			let r = ["a", `${e.event.kind}:${e.event.pubkey}:${n[1]}`];
			t.tags.push(r);
		}
		t.tags.push(["k", e.event.kind.toString()]);
	}
	return t;
}
function ce(e) {
	if (e.length < 50) return 0;
	e = e.substring(0, 50);
	let t = e.lastIndexOf("1");
	if (t === -1) return 0;
	let n = e.substring(0, t);
	if (!n.startsWith("lnbc")) return 0;
	let r = n.substring(4);
	if (r.length < 1) return 0;
	let i = r[r.length - 1], a = i.charCodeAt(0) - 48, o = a >= 0 && a <= 9, s = r.length - 1;
	if (o && s++, s < 1) return 0;
	let c = parseInt(r.substring(0, s));
	switch (i) {
		case "m": return c * 1e5;
		case "u": return c * 100;
		case "n": return c / 10;
		case "p": return c / 1e4;
		default: return c * 1e8;
	}
}
var L = class extends Error {
	code;
	reason;
	messageKey;
	constructor(e, t = {}) {
		super(e), this.name = "ZapError", this.code = e, t.reason && (this.reason = t.reason), t.messageKey && (this.messageKey = t.messageKey);
	}
}, le = 2e3, ue = 200, de = /^([a-z0-9._+-]+)@((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63})$/, fe = /^[0-9a-f]{64}$/;
function R(e) {
	let t;
	try {
		t = new URL(e);
	} catch {
		return null;
	}
	return t.protocol !== "https:" || t.username || t.password || !t.hostname ? null : t;
}
function z(e) {
	if (e.type === "lud16") {
		let t = de.exec(e.value.toLowerCase());
		if (!t) throw new L("invalid_lightning_address");
		let [, n, r] = t, i = R(`https://${r}/.well-known/lnurlp/${encodeURIComponent(n)}`);
		if (!i) throw new L("invalid_lightning_address");
		return i.toString();
	}
	let t = e.value.toLowerCase().replace(/^lightning:/, ""), n;
	try {
		let { prefix: e, words: r } = M.decode(t, le);
		if (e !== "lnurl") throw Error("unexpected prefix");
		n = new TextDecoder("utf-8", { fatal: !0 }).decode(M.fromWords(r));
	} catch {
		throw new L("invalid_lightning_address");
	}
	let r = R(n);
	if (!r) throw new L("invalid_lightning_address");
	return r.toString();
}
function B(e, t) {
	let n = new AbortController(), r = () => n.abort();
	e?.aborted ? n.abort() : e?.addEventListener("abort", r, { once: !0 });
	let i = setTimeout(r, t);
	return {
		signal: n.signal,
		dispose: () => {
			clearTimeout(i), e?.removeEventListener("abort", r);
		}
	};
}
async function V(e, t, n) {
	let r = t.fetch ?? ((e, t) => fetch(e, t)), i = B(t.signal, t.timeoutMs ?? 15e3);
	try {
		let a;
		try {
			a = await r(e, {
				method: "GET",
				credentials: "omit",
				referrerPolicy: "no-referrer",
				headers: { Accept: "application/json" },
				signal: i.signal
			});
		} catch {
			throw t.signal?.aborted ? new L("zap_aborted") : new L(n);
		}
		let o;
		try {
			o = await a.json();
		} catch {
			throw t.signal?.aborted ? new L("zap_aborted") : new L(a.ok ? "lnurl_invalid_response" : n);
		}
		if (!o || typeof o != "object" || Array.isArray(o)) throw new L("lnurl_invalid_response");
		let s = o;
		if (typeof s.status == "string" && s.status.toUpperCase() === "ERROR") throw new L(n, { reason: pe(s.reason) });
		if (!a.ok) throw new L(n);
		return s;
	} finally {
		i.dispose();
	}
}
function pe(e) {
	if (typeof e != "string") return;
	let t = e.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
	return t ? t.slice(0, ue) : void 0;
}
function H(e) {
	return typeof e == "number" && Number.isSafeInteger(e) && e > 0;
}
function me(e) {
	if (e.tag !== "payRequest" || typeof e.callback != "string") throw new L("lnurl_invalid_response");
	let t = R(e.callback);
	if (!t) throw new L("lnurl_invalid_response");
	let { minSendable: n, maxSendable: r } = e;
	if (!H(n) || !H(r) || n > r) throw new L("lnurl_invalid_response");
	if (e.allowsNostr !== !0 || typeof e.nostrPubkey != "string" || !fe.test(e.nostrPubkey.toLowerCase())) throw new L("nostr_not_supported");
	let i = typeof e.commentAllowed == "number" && Number.isSafeInteger(e.commentAllowed) && e.commentAllowed > 0 ? e.commentAllowed : 0;
	return {
		callback: t.toString(),
		minSendableMsat: n,
		maxSendableMsat: r,
		commentAllowed: i,
		nostrPubkey: e.nostrPubkey.toLowerCase()
	};
}
async function he(e, t = {}) {
	return me(await V(e, t, "lnurl_fetch_failed"));
}
function ge(e) {
	return {
		minSats: Math.ceil(e.minSendableMsat / 1e3),
		maxSats: Math.floor(e.maxSendableMsat / 1e3)
	};
}
function _e(e, t) {
	return Number.isSafeInteger(e) && e >= t.minSendableMsat && e <= t.maxSendableMsat;
}
function ve(e, t, n) {
	let r = R(e);
	if (!r) throw new L("lnurl_invalid_response");
	return r.searchParams.set("amount", String(t)), r.searchParams.set("nostr", n), r.toString();
}
function U(e) {
	return Math.round(ce(e) * 1e3);
}
async function ye(e, t) {
	let n = await V(ve(e, t.amountMsat, t.zapRequestJson), t, "invoice_failed");
	if (typeof n.pr != "string") throw new L("invoice_failed");
	let r = n.pr.trim().toLowerCase();
	if (!/^lnbc[0-9a-z]+$/.test(r)) throw new L("invoice_failed");
	if (U(r) !== t.amountMsat) throw new L("invoice_mismatch");
	let i = typeof n.verify == "string" ? R(n.verify.trim()) : null;
	return {
		invoice: r,
		verifyUrl: i ? i.toString() : null
	};
}
async function be(e, t, n = {}) {
	let r = R(e);
	if (!r) return !1;
	try {
		let e = await V(r.toString(), n, "lnurl_fetch_failed");
		return e.settled === !0 ? typeof e.pr != "string" || e.pr.trim().toLowerCase() === t : !1;
	} catch {
		return !1;
	}
}
var W = 9735, G = /^[0-9a-f]{64}$/, xe = /^lnbc[0-9a-z]+$/;
function K(e, t) {
	let n = e.tags.find((e) => Array.isArray(e) && e[0] === t);
	return typeof n?.[1] == "string" ? n[1] : void 0;
}
function q(e) {
	return e === W;
}
var J = /* @__PURE__ */ new WeakMap(), Y = /* @__PURE__ */ new Map();
function Se(e) {
	let t = Y.get(e);
	if (t !== void 0) return Y.delete(e), Y.set(e, t), t;
	let n = Ce(e);
	return Y.set(e, n), Y.size > 500 && Y.delete(Y.keys().next().value), n;
}
function Ce(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return null;
	}
	if (!o(t) || t.kind !== 9734) return null;
	let n = (e) => t.tags.find(([t, n]) => t === e && n), r = n("p"), i = n("e"), s = n("relays");
	return !r || !G.test(r[1]) || i && !G.test(i[1]) || !s || !a(t) ? null : {
		zapRequest: t,
		recipientPubkey: K(t, "p"),
		targetEventId: K(t, "e"),
		requestedAmount: K(t, "amount"),
		kindTagValue: K(t, "k"),
		relayHints: Object.freeze(t.tags.find((e) => e[0] === "relays")?.slice(1) ?? [])
	};
}
function X(e) {
	if (!e || e.kind !== 9735 || !Array.isArray(e.tags)) return null;
	let t = J.get(e);
	if (t !== void 0) return t;
	let n = we(e);
	return J.set(e, n), n;
}
function we(e) {
	let t = K(e, "p"), n = K(e, "bolt11")?.trim().toLowerCase(), r = K(e, "description");
	if (!t || !G.test(t) || !n || !xe.test(n) || !r) return null;
	let i = K(e, "e");
	if (i !== void 0 && !G.test(i)) return null;
	let a;
	try {
		a = U(n);
	} catch {
		return null;
	}
	if (!Number.isSafeInteger(a) || a <= 0) return null;
	let o = Se(r);
	if (!o) return null;
	let { zapRequest: s } = o;
	if (o.recipientPubkey !== t || o.targetEventId !== i) return null;
	let c = K(e, "P");
	if (c !== void 0 && c !== s.pubkey || o.requestedAmount !== void 0 && Number(o.requestedAmount) !== a) return null;
	let l = K(e, "k") ?? o.kindTagValue, u = l !== void 0 && /^\d+$/.test(l) ? Number(l) : void 0, d = K(e, "a");
	return {
		senderPubkey: s.pubkey,
		recipientPubkey: t,
		signerPubkey: e.pubkey,
		...i ? { targetEventId: i } : {},
		...u === void 0 ? {} : { targetKind: u },
		...d ? { targetAddress: d } : {},
		amountMsat: a,
		comment: s.content,
		relayHints: [...o.relayHints],
		zapRequest: s
	};
}
function Te(e) {
	let t = X(e);
	if (!t) return {
		status: "invalid-reference",
		reference: null
	};
	if (!t.targetEventId) return {
		status: "unsupported-reference",
		reference: null
	};
	let n = e.tags.find((e) => e[0] === "e");
	return {
		status: "valid",
		reference: {
			eventId: t.targetEventId,
			authorHint: t.recipientPubkey,
			targetKindHint: t.targetKind ?? null,
			relayHints: i.sanitizeExternalRelayUrls([n?.[2] ?? "", ...t.relayHints], { limit: i.EXTERNAL_INPUT_RELAY_LIMIT })
		}
	};
}
function Z(e) {
	return Math.floor(e / 1e3);
}
function Ee(e) {
	if (e < 1e3) return String(e);
	for (let [t, n] of [
		[1e9, "B"],
		[1e6, "M"],
		[1e3, "k"]
	]) if (e >= t) {
		let r = e / t;
		return `${r >= 10 ? Math.floor(r) : Math.floor(r * 10) / 10}${n}`;
	}
	return String(e);
}
function Q(e) {
	return e ? e.kind === 9735 ? X(e)?.senderPubkey ?? null : e.pubkey || null : null;
}
function De(e, t = []) {
	if (e?.kind === 9735) {
		let n = X(e);
		return n ? i.sanitizeExternalRelayUrls([...t, ...n.relayHints], { limit: i.EXTERNAL_INPUT_RELAY_LIMIT }) : [];
	}
	return i.sanitizeExternalRelayUrls([...t], { limit: i.EXTERNAL_INPUT_RELAY_LIMIT });
}
function Oe(e) {
	let t = q(e.referencedEvent?.kind), n = $(e);
	return t && !n ? !1 : e.authorPresentationPubkey === void 0 ? !t : e.authorPresentationPubkey === n;
}
function $(e) {
	return e.referencedEvent ? Q(e.referencedEvent) : e.authorPubkey;
}
export { ye as _, q as a, Te as c, $ as d, L as f, be as g, _e as h, Oe as i, Q as l, ge as m, K as n, Z as o, he as p, Ee as r, X as s, W as t, De as u, z as v, se as y };
