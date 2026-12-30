import { t as e } from "./typeGuards-sYrWcEbK.js";
import { n as t } from "./nostrHexUtils-BhxhwxcH.js";
import { c, s, t as i } from "./esm-3UplZROY.js";
import { t as l } from "./eventPointerUtils-B_0EFZC4.js";
import { n, s as r } from "./postHistoryEventUtils-CwZ99Mmh.js";
import { n as o } from "./relayConfigUtils-2eD6VlSs.js";
import { a } from "./profilePictureUrlUtils-Cvmcb2zn.js";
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
	(typeof e != "string" || l(e, { relayValidation: "strict" }) === null) && d();
}
function m(e, t) {
	if (!Object.prototype.hasOwnProperty.call(e, t)) return;
	let c = e[t];
	c != null && (typeof c != "string" || c.trim().length === 0) && d();
}
function h(t) {
	if (e(t) || d(), t.reply !== void 0 && t.reply !== null && p(t.reply), t.quotes !== void 0 && t.quotes !== null) {
		Array.isArray(t.quotes) || d();
		for (let e of t.quotes) p(e);
	}
	return t.content !== void 0 && t.content !== null && typeof t.content != "string" && d(), function(t) {
		if (t != null) {
			if (e(t) || d(), p(t.reference), t.relays !== void 0) {
				Array.isArray(t.relays) || d();
				for (let e of t.relays) (typeof e != "string" || o.sanitizeExternalRelayUrls([e], { limit: 1 }).length !== 1) && d();
			}
			m(t, "name"), m(t, "about");
		}
	}(t.channel), t;
}
function g(t, l) {
	if (!e(t)) return {};
	let o = /* @__PURE__ */ new Map();
	for (let e of l) {
		let t = o.get(e.eventId);
		t ? t.push(e) : o.set(e.eventId, [e]);
	}
	let a = {};
	for (let [e, l] of o) try {
		if (!Object.prototype.hasOwnProperty.call(t, e)) continue;
		let o = t[e];
		if (!r(o)) continue;
		let u = n(o);
		if (!s(u) || i(u) !== u.id || !c(u) || u.id !== e || l.some((e) => e.authorPubkey !== null && u.pubkey !== e.authorPubkey)) continue;
		a[e] = n(u);
	} catch {}
	return a;
}
function _(t) {
	if (!e(t)) return {};
	let c = {};
	for (let [s, i] of Object.entries(t)) {
		if (!f(s) || !e(i)) continue;
		let t = typeof i.displayName == "string" && i.displayName.trim() || null, l = typeof i.picture == "string" ? a(i.picture) : null;
		(t || l) && (c[s] = {
			displayName: t,
			picture: l
		});
	}
	return c;
}
export { g as n, h as r, _ as t };
