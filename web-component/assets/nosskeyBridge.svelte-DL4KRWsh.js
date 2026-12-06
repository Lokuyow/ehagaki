import { gt as e } from "./index-client-CqCiFHFs.js";
import { n as t } from "./appRuntimeEnvironment-COhOGhyf.js";
function n(e, t) {
	return t.type === "nosskey" && t.nosskeySessionGeneration !== void 0 ? e.isAuthenticated && e.pubkey === t.pubkey && e.type === t.type && e.nosskeySessionGeneration === t.nosskeySessionGeneration : e === t;
}
var r = class extends Error {
	constructor() {
		super("Authentication required"), this.name = "Error";
	}
};
function i(e, t) {
	let n = e.value;
	if (!n.isAuthenticated || n.type === "npub" || n.pubkey !== t) throw new r();
}
function a(e) {
	let t = e.value.pubkey;
	if (!t) throw new r();
	return i(e, t), t;
}
var o = class extends Error {
	code;
	constructor(e) {
		super(`nosskey.${e}`), this.code = e;
	}
};
function s(e) {
	return e?.startsWith("nosskey.") === !0;
}
function c(e) {
	return e instanceof o ? e.message : void 0;
}
function l() {
	return t().runtimeKind === "standalone";
}
var u = e({
	visible: !1,
	notice: null
}), d = null, f = null, p = null;
function m(e) {
	e.visible !== void 0 && (u.visible = e.visible), e.notice !== void 0 && (u.notice = e.notice);
}
function h() {
	u.notice = null, d?.clearNotice();
}
function g(e) {
	return p = e, () => {
		p === e && (p = null);
	};
}
async function _() {
	return d || (f ||= import("./nosskeyService.svelte-NEKE74vF.js").then((e) => (d = e.nosskey, e.nosskey)).catch((e) => {
		throw f = null, e;
	}), await f);
}
async function v() {
	let e = p;
	if (!e) return await _();
	let [t] = await Promise.all([_(), e()]);
	return await t.waitForAttach(), t;
}
async function y(e) {
	if (!e()) throw new o("cancelled");
	let t;
	try {
		t = await v();
	} catch (t) {
		if (!e()) throw new o("cancelled");
		let n = t instanceof o ? t : new o("connection");
		throw x(n), n;
	}
	if (!e()) throw new o("cancelled");
	return t;
}
async function b(e, t) {
	return await (await y(e)).readPublicKey(e, t);
}
function x(e, t) {
	if (d) {
		d.report(e, t);
		return;
	}
	let n = e instanceof o ? e.code : "connection";
	n !== "cancelled" && (u.notice = n);
}
function S(e, t = e.value, r = () => !0) {
	if (!l() || t.type !== "nosskey" || !t.isAuthenticated) return null;
	let i = () => n(e.value, t) && r();
	return {
		getPublicKey: async () => t.pubkey,
		signEvent: async (e) => await (await y(i)).signer(t.pubkey, i).signEvent(e)
	};
}
export { b as a, m as c, c as d, r as f, n as h, u as i, o as l, a as m, h as n, g as o, i as p, S as r, x as s, l as t, s as u };
