import { _t as e, it as t, xt as n, yt as r } from "./index-client-BT0G1IZp.js";
var i = {
	type: "none",
	isAuthenticated: !1,
	pubkey: "",
	npub: "",
	nprofile: "",
	isValid: !1,
	isInitialized: !1,
	isExtensionLogin: !1
}, a = n(e({ ...i })), o = 0, s = n(null), c = { get value() {
	return t(a) || i;
} };
function l(e) {
	let n = {
		...t(a),
		...e
	};
	n.isAuthenticated = n.type !== "none" && n.isValid, n.isExtensionLogin = n.type === "nip07", n.type !== "nosskey" && delete n.nosskeySessionGeneration, r(a, n, !0), n.type !== "nsec" && r(s, null), console.log("[updateAuthState] 認証状態を更新:", {
		type: n.type,
		isAuthenticated: n.isAuthenticated,
		isValid: n.isValid
	});
}
function u(e = !0) {
	r(a, {
		...i,
		isInitialized: e ? t(a).isInitialized : !1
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
		return t(s);
	},
	set: (e) => {
		r(s, e, !0);
	}
}, y = n(e([])), b = n(e(/* @__PURE__ */ new Map()));
function x(e, t) {
	return e !== void 0 && e.name === t.name && e.displayName === t.displayName && e.picture === t.picture;
}
var S = {
	get value() {
		return t(y);
	},
	set: (e) => {
		r(y, e, !0);
	}
}, C = {
	get value() {
		return t(b);
	},
	set: (e) => {
		r(b, e, !0);
	},
	setProfile: (e, n) => {
		if (x(t(b).get(e), n)) return;
		let i = new Map(t(b));
		i.set(e, n), r(b, i, !0);
	},
	setProfiles: (e) => {
		if (e.length === 0) return;
		let n = null;
		for (let [r, i] of e) x((n ?? t(b)).get(r), i) || (n ??= new Map(t(b)), n.set(r, i));
		n && r(b, n, !0);
	}
};
export { v as a, h as c, g as d, d as f, u as i, p as l, C as n, _ as o, c as r, m as s, S as t, f as u };
