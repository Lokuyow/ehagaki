import { bt as e, gt as t, it as n, vt as r } from "./index-client-CqCiFHFs.js";
var i = {
	type: "none",
	isAuthenticated: !1,
	pubkey: "",
	npub: "",
	nprofile: "",
	isValid: !1,
	isInitialized: !1,
	isExtensionLogin: !1
}, a = e(t({ ...i })), o = 0, s = e(null), c = { get value() {
	return n(a) || i;
} };
function l(e) {
	let t = {
		...n(a),
		...e
	};
	t.isAuthenticated = t.type !== "none" && t.isValid, t.isExtensionLogin = t.type === "nip07", t.type !== "nosskey" && delete t.nosskeySessionGeneration, r(a, t, !0), t.type !== "nsec" && r(s, null), console.log("[updateAuthState] 認証状態を更新:", {
		type: t.type,
		isAuthenticated: t.isAuthenticated,
		isValid: t.isValid
	});
}
function u(e = !0) {
	r(a, {
		...i,
		isInitialized: e ? n(a).isInitialized : !1
	}, !0), r(s, null);
}
function d(e, t, n) {
	l({
		type: "npub",
		pubkey: e,
		npub: t,
		nprofile: n,
		isValid: !0
	});
}
function f(e, t, n) {
	!e || !t || !n ? console.warn("setNsecAuth: All parameters are required") : l({
		type: "nsec",
		pubkey: e,
		npub: t,
		nprofile: n,
		isValid: !0
	});
}
function p(e, t, n) {
	l({
		type: "nosskey",
		pubkey: e,
		npub: t,
		nprofile: n,
		isValid: !0,
		nosskeySessionGeneration: ++o
	});
}
function m(e, t, n) {
	!e || !t || !n ? console.warn("setNip07Auth: All parameters are required") : l({
		type: "nip07",
		pubkey: e,
		npub: t,
		nprofile: n,
		isValid: !0
	});
}
function h(e, t, n) {
	!e || !t || !n ? console.warn("setNip46Auth: All parameters are required") : l({
		type: "nip46",
		pubkey: e,
		npub: t,
		nprofile: n,
		isValid: !0
	});
}
function g(e, t, n) {
	!e || !t || !n ? console.warn("setParentClientAuth: All parameters are required") : l({
		type: "parentClient",
		pubkey: e,
		npub: t,
		nprofile: n,
		isValid: !0
	});
}
function _() {
	l({ isInitialized: !0 });
}
var v = {
	get value() {
		return n(s);
	},
	set: (e) => {
		r(s, e, !0);
	}
}, y = e(t([])), b = e(t(/* @__PURE__ */ new Map()));
function x(e, t) {
	return e !== void 0 && e.name === t.name && e.displayName === t.displayName && e.picture === t.picture;
}
var S = {
	get value() {
		return n(y);
	},
	set: (e) => {
		r(y, e, !0);
	}
}, C = {
	get value() {
		return n(b);
	},
	set: (e) => {
		r(b, e, !0);
	},
	setProfile: (e, t) => {
		if (x(n(b).get(e), t)) return;
		let i = new Map(n(b));
		i.set(e, t), r(b, i, !0);
	},
	setProfiles: (e) => {
		if (e.length === 0) return;
		let t = null;
		for (let [r, i] of e) x((t ?? n(b)).get(r), i) || (t ??= new Map(n(b)), t.set(r, i));
		t && r(b, t, !0);
	}
};
export { v as a, h as c, g as d, d as f, u as i, p as l, C as n, _ as o, c as r, m as s, S as t, f as u };
