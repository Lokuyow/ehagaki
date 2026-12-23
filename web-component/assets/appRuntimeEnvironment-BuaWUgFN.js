var e, t = "ehagaki.web-component.v1:", n = /* @__PURE__ */ new Map(), r = {
	get length() {
		return n.size;
	},
	clear() {
		n.clear();
	},
	getItem(e) {
		return n.get(e) ?? null;
	},
	key(e) {
		return [...n.keys()][e] ?? null;
	},
	removeItem(e) {
		n.delete(e);
	},
	setItem(e, t) {
		n.set(e, String(t));
	}
};
function i() {
	if (typeof globalThis < "u") {
		let e = globalThis.localStorage;
		if (e) return e;
	}
	return r;
}
function a() {
	return e ?? i();
}
function o(e, t) {
	let n = [];
	for (let r = 0; r < e.length; r += 1) {
		let i = e.key(r);
		i?.startsWith(t) && n.push(i.slice(t.length));
	}
	return n;
}
function s(e, t) {
	return {
		get length() {
			return o(e, t).length;
		},
		clear() {
			let n = o(e, t);
			for (let r of n) e.removeItem(`${t}${r}`);
		},
		getItem(n) {
			return e.getItem(`${t}${n}`);
		},
		key(n) {
			return o(e, t)[n] ?? null;
		},
		removeItem(n) {
			e.removeItem(`${t}${n}`);
		},
		setItem(n, r) {
			e.setItem(`${t}${n}`, String(r));
		}
	};
}
function c(e) {
	return s(e, t);
}
var l = function() {
	let e = typeof window < "u" ? window : void 0, t = e?.document, n = t?.documentElement ?? { style: {
		setProperty: () => void 0,
		removeProperty: () => "",
		getPropertyValue: () => ""
	} }, r = t?.body ?? n;
	return {
		storage: a(),
		window: e,
		document: t,
		domRoot: t,
		styleTarget: n,
		layoutTarget: r,
		overlayTarget: r,
		themeTarget: n,
		layoutMode: "viewport",
		runtimeKind: "standalone",
		appHomeHref: "./",
		assetBase: e?.location?.href ? new URL(".", e.location.href) : void 0,
		serviceWorkerEnabled: !0,
		externalInputEnabled: !0,
		historyEnabled: !0,
		localNsecAuthEnabled: !0,
		publicKeyAuthEnabled: !0,
		autoLoginNip07Enabled: !1
	};
}();
function u(t) {
	return l = {
		...l,
		...t
	}, function(t) {
		e = t;
	}(l.storage), l;
}
function d() {
	return l;
}
export { a, c as i, d as n, t as r, u as t };
