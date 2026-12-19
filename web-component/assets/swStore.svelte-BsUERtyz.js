import "./typeGuards-sYrWcEbK.js";
import { it as e, xt as t, yt as n } from "./index-client-BT0G1IZp.js";
import "./resolveCurrentUploadDestination-DI4d_X1Z.js";
function r(e) {
	return !("skip" in e);
}
var i = 204800, a = {
	none: { skip: !0 },
	high: {
		maxSize: 1280,
		qualityPreset: "high"
	},
	medium: {
		maxSize: 640,
		audioSampleRate: 44100,
		qualityPreset: "medium"
	},
	low: {
		maxSize: 320,
		audioSampleRate: 44100,
		audioChannels: 1,
		qualityPreset: "low"
	}
};
function o(e, t = () => {}) {
	let n = !1, r = !1;
	return {
		markAccepted() {
			n = !0;
		},
		cancelAccepted() {
			return r || !n ? !1 : (n = !1, !0);
		},
		handleControlChange() {
			return r ? "ignored" : (r = !0, n ? (n = !1, e(), "reloaded") : (t(), "stale"));
		}
	};
}
function s(e) {
	let t = e.waiting;
	return !!(t && t.state !== "redundant");
}
function c(e) {
	let t = e.installing;
	return !!(t && t.state !== "redundant");
}
function l(e) {
	return s(e) ? "ready" : c(e) ? "installing" : "idle";
}
var u = t(!1), d = t(0), f = {
	get required() {
		return e(u);
	},
	get promptRevision() {
		return e(d);
	}
};
function p() {
	return !e(u) && (n(u, !0), !0);
}
function m() {
	return n(d, e(d) + 1), e(d);
}
var h = /* @__PURE__ */ new Set(), g = "idle", _ = /* @__PURE__ */ new Set(), v = !1, y = /* @__PURE__ */ new Set(), b = o(() => window.location.reload(), () => {
	p() && m();
}), x = !1, S = null;
function C() {
	S !== null && (clearTimeout(S), S = null);
}
function w(e) {
	(g !== "ready" || e !== "installing") && T(e);
}
function T(e) {
	g !== e && (g = e, h.forEach((t) => t(e)), O());
}
function E(e) {
	v !== e && (v = e, _.forEach((t) => t(e)), O());
}
function D() {
	return g !== "idle" || v;
}
function O() {
	let e = D();
	y.forEach((t) => t(e));
}
var k = {
	subscribe(e) {
		return e(g), h.add(e), () => h.delete(e);
	},
	set: w
}, A = {
	subscribe(e) {
		return e(D()), y.add(e), () => y.delete(e);
	},
	set(e) {
		w(e ? "ready" : "idle");
	}
}, j = {
	subscribe(e) {
		return e(v), _.add(e), () => _.delete(e);
	},
	set: E
}, M = null, N = () => void 0;
function P(e) {
	return N(e);
}
var F = t(null), I = {
	get value() {
		return e(F);
	},
	set: (e) => {
		n(F, e, !0);
	}
};
async function L(e = {}) {
	if (f.required) return m(), !1;
	let t = M;
	if (t && !s(t)) return T(l(t)), !1;
	C(), b.markAccepted(), x = !0;
	try {
		await P(!0);
	} catch (e) {
		throw x = !1, b.cancelAccepted(), e;
	}
	if (x) {
		let t = e.timeoutMs ?? 15e3;
		S = setTimeout(() => {
			S = null, x && (x = !1, b.cancelAccepted(), e.onTimeout?.());
		}, t);
	}
	return !0;
}
function R() {
	return Promise.resolve(null);
}
export { k as a, f as c, r as d, A as i, i as l, R as n, I as o, L as r, m as s, j as t, a as u };
