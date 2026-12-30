var e, t = /* @__PURE__ */ new Map(), n = {
	get length() {
		return t.size;
	},
	clear() {
		t.clear();
	},
	getItem(e) {
		return t.get(e) ?? null;
	},
	key(e) {
		return [...t.keys()][e] ?? null;
	},
	removeItem(e) {
		t.delete(e);
	},
	setItem(e, n) {
		t.set(e, String(n));
	}
};
function r() {
	return e ?? function() {
		if (typeof globalThis < "u") {
			let e = globalThis.localStorage;
			if (e) return e;
		}
		return n;
	}();
}
function i(e, t) {
	let n = [];
	for (let r = 0; r < e.length; r += 1) {
		let i = e.key(r);
		i?.startsWith(t) && n.push(i.slice(t.length));
	}
	return n;
}
function a(e) {
	return function(e, t) {
		return {
			get length() {
				return i(e, t).length;
			},
			clear() {
				let n = i(e, t);
				for (let r of n) e.removeItem(`${t}${r}`);
			},
			getItem(n) {
				return e.getItem(`${t}${n}`);
			},
			key(n) {
				return i(e, t)[n] ?? null;
			},
			removeItem(n) {
				e.removeItem(`${t}${n}`);
			},
			setItem(n, r) {
				e.setItem(`${t}${n}`, String(r));
			}
		};
	}(e, "ehagaki.web-component.v1:");
}
var o = function() {
	let e = typeof window < "u" ? window : void 0, t = e?.document, n = t?.documentElement ?? { style: {
		setProperty: () => void 0,
		removeProperty: () => "",
		getPropertyValue: () => ""
	} }, i = t?.body ?? n;
	return {
		storage: r(),
		window: e,
		document: t,
		domRoot: t,
		styleTarget: n,
		layoutTarget: i,
		overlayTarget: i,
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
function s(t) {
	return o = {
		...o,
		...t
	}, function(t) {
		e = t;
	}(o.storage), o;
}
function c() {
	return o;
}
export { r as i, c as n, a as r, s as t };
