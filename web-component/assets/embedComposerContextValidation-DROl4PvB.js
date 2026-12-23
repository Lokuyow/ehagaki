import { t as e } from "./typeGuards-sYrWcEbK.js";
import { n as t } from "./nostrHexUtils-BhxhwxcH.js";
import { c as n, s as r, t as i } from "./esm-BEXCbRCR.js";
import { t as a } from "./eventPointerUtils-CWVgpHUK.js";
import { n as o, s } from "./postHistoryEventUtils-DDKfW0Mw.js";
import { n as c } from "./relayConfigUtils-BsaTexZJ.js";
import { a as l } from "./profilePictureUrlUtils-gntyUpMK.js";
var u = class extends Error {
	constructor() {
		super("invalid_composer_context"), this.name = "EmbedComposerContextValidationError";
	}
};
function d() {
	throw new u();
}
function f(e) {
	return t(e);
}
function p(e) {
	(typeof e != "string" || a(e, { relayValidation: "strict" }) === null) && d();
}
function m(e, t) {
	if (!Object.prototype.hasOwnProperty.call(e, t)) return;
	let n = e[t];
	n != null && (typeof n != "string" || n.trim().length === 0) && d();
}
function h(t) {
	if (t != null) {
		if (e(t) || d(), p(t.reference), t.relays !== void 0) {
			Array.isArray(t.relays) || d();
			for (let e of t.relays) (typeof e != "string" || c.sanitizeExternalRelayUrls([e], { limit: 1 }).length !== 1) && d();
		}
		m(t, "name"), m(t, "about");
	}
}
function g(t) {
	if (e(t) || d(), t.reply !== void 0 && t.reply !== null && p(t.reply), t.quotes !== void 0 && t.quotes !== null) {
		Array.isArray(t.quotes) || d();
		for (let e of t.quotes) p(e);
	}
	return t.content !== void 0 && t.content !== null && typeof t.content != "string" && d(), h(t.channel), t;
}
function _(t, a) {
	if (!e(t)) return {};
	let c = /* @__PURE__ */ new Map();
	for (let e of a) {
		let t = c.get(e.eventId);
		t ? t.push(e) : c.set(e.eventId, [e]);
	}
	let l = {};
	for (let [e, a] of c) try {
		if (!Object.prototype.hasOwnProperty.call(t, e)) continue;
		let c = t[e];
		if (!s(c)) continue;
		let u = o(c);
		if (!r(u) || i(u) !== u.id || !n(u) || u.id !== e || a.some((e) => e.authorPubkey !== null && u.pubkey !== e.authorPubkey)) continue;
		l[e] = o(u);
	} catch {}
	return l;
}
function v(t) {
	if (!e(t)) return {};
	let n = {};
	for (let [r, i] of Object.entries(t)) {
		if (!f(r) || !e(i)) continue;
		let t = typeof i.displayName == "string" && i.displayName.trim() || null, a = typeof i.picture == "string" ? l(i.picture) : null;
		(t || a) && (n[r] = {
			displayName: t,
			picture: a
		});
	}
	return n;
}
export { _ as n, g as r, v as t };
