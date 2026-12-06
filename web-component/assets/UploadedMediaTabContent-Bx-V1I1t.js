import { $ as e, A as t, B as n, Ct as r, D as i, Dt as a, E as o, J as s, K as c, M as l, Nt as u, Ot as d, Pt as f, Q as p, R as m, T as h, U as g, V as _, X as v, Z as y, at as b, b as x, bt as S, et as C, f as ee, ft as w, g as te, gt as T, ht as E, it as D, j as O, lt as k, mt as A, nt as ne, o as j, ot as M, pt as N, q as re, r as P, s as ie, t as F, ut as I, vt as L, w as ae, x as R, xt as oe } from "./index-client-CqCiFHFs.js";
import { n as se } from "./appRuntimeEnvironment-COhOGhyf.js";
import { a as z } from "./esm-D0lnBI_d.js";
import { n as ce, r as le, t as ue } from "./uploadOperation-Dz6z8i7n.js";
import { Y as de } from "./create-id-Cd4xXLEB.js";
import { p as fe } from "./nosskeyBridge.svelte-DL4KRWsh.js";
import { r as B } from "./authStore.svelte-DKhDLY3m.js";
import { n as pe, t as V } from "./Button-CTMIHhRx.js";
import { t as me } from "./LoadingPlaceholder-DxIhzhWq.js";
import { c as H, d as he, h as ge, i as _e, l as U, m as ve, r as ye, s as be, u as xe } from "./resolveCurrentUploadDestination-1ztEWccw.js";
import { a as Se } from "./clipboardUtils-CSBfZyZo.js";
import { t as Ce } from "./appAssetUrl-ZSflQC3N.js";
import { t as W } from "./inViewportAction.svelte-CeV_wHpD.js";
import { X as we, at as Te, ct as Ee, ot as De, q as Oe, r as ke, st as G } from "./App-DLNzR2tf.js";
import { n as Ae } from "./listEdgeObserver-CA9yoaAx.js";
function je(e, t, n) {
	try {
		let r = ge({
			rawUrl: e,
			trustedUploadUrl: ve(t),
			pageProtocol: n
		}).url;
		return new URL(r).toString();
	} catch {
		return null;
	}
}
function K(e) {
	let t = new URL(e.currentOrigin), n = je(e.url, e.serverUrl, t.protocol);
	if (!n) return null;
	let r = new URL(`${e.basePath.endsWith("/") ? e.basePath : `${e.basePath}/`}__ehagaki-image/upload-media`, t);
	return r.searchParams.set("url", n), r.searchParams.set("server", e.serverUrl), r.toString();
}
function Me(e) {
	return !e.url || e.cacheSupported === null ? null : e.cacheSupported ? K({
		url: e.url,
		serverUrl: e.serverUrl,
		basePath: e.basePath,
		currentOrigin: e.currentOrigin
	}) : e.url;
}
function q() {
	let e = se();
	return e.serviceWorkerEnabled ? e.window?.navigator.serviceWorker?.controller ?? null : null;
}
async function Ne(e, t) {
	let n = await xe(e, t, 1500);
	return n.status === "reply" ? n.data : null;
}
function Pe(e) {
	return typeof e == "object" && !!e;
}
var Fe = null, J = null;
async function Ie() {
	let e = q();
	return e ? (e === Fe && J || (Fe = e, J = Ne(e, { type: G }).then((e) => Pe(e) && e.version === 1 && e.supported === !0)), await J) : (Fe = null, J = null, !1);
}
async function Le(e) {
	if (!e.length) return !0;
	let t = q();
	if (!t) return !0;
	let n = [...new Set(e)], r = !0;
	for (let e = 0; e < n.length; e += Te.maxEntries) {
		let i = await Ne(t, {
			type: De,
			urls: n.slice(e, e + Te.maxEntries)
		});
		r = Pe(i) && i.version === 1 && i.success === !0 && r;
	}
	return r;
}
var Y = s("<!> <!>", 1), Re = s("<button type=\"button\" class=\"image-open\"><img alt=\"\" referrerpolicy=\"no-referrer\" class=\"svelte-1gq8ela\"/></button>"), ze = s("<span class=\"svg-icon\" aria-hidden=\"true\"></span>"), Be = s("<video controls=\"\" playsinline=\"\" preload=\"metadata\" class=\"svelte-1gq8ela\"><track kind=\"captions\"/></video> <!>", 3), Ve = s("<div class=\"video-placeholder svelte-1gq8ela\"><!></div>"), He = s("<div><!></div>"), Ue = {
	hash: "svelte-1gq8ela",
	code: ".preview.svelte-1gq8ela {position:relative;width:100%;min-width:0;aspect-ratio:1;}\n    /* Reserve room for close, copy, delete and native playback controls. */.preview-active.svelte-1gq8ela {min-height:204px;}.preview-empty.svelte-1gq8ela {display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;}img.svelte-1gq8ela, video.svelte-1gq8ela {display:block;width:100%;height:100%;}img.svelte-1gq8ela {object-fit:cover;}video.svelte-1gq8ela {position:absolute;inset:0;object-fit:contain;}video.svelte-1gq8ela, .video-placeholder.svelte-1gq8ela {background:#181818;}.video-placeholder.svelte-1gq8ela {width:100%;height:100%;display:grid;place-items:center;}.preview.svelte-1gq8ela button.image-open {display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:none;margin:0;padding:0;border:0;background:transparent;cursor:pointer;}.preview.svelte-1gq8ela button.media-video-button {padding:0;width:44px;height:44px;min-width:44px;color:white;}.preview.svelte-1gq8ela button.media-video-button:hover:not(:disabled) .svg-icon {background-color:white;}.preview.svelte-1gq8ela button.video-close {position:absolute;top:4px;right:4px;}.preview.svelte-1gq8ela button.video-open {width:56px;height:56px;}"
};
function We(t, n) {
	d(n, !0), l(t, Ue);
	let s = () => ie(de, "$_", p), [p, m] = j(), h = Ce("icons/play_arrow_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), v = S(!1), b = S(!1), x = S(void 0), te = r(() => Me({
		url: n.item.url,
		serverUrl: n.item.serverUrl,
		cacheSupported: n.cacheSupported,
		basePath: "./",
		currentOrigin: window.location.origin
	}));
	function T(e) {
		return { destroy() {
			e.pause(), e.removeAttribute("src"), e.load();
		} };
	}
	async function M() {
		L(b, !0), n.item.url && n.cacheSupported && await Le([n.item.url]);
	}
	F(() => {
		D(x)?.pause();
	});
	var P = He();
	let I;
	var ae = w(P), oe = (e) => {
		{
			let t = r(() => s()("uploadedMedia.previewUnavailable"));
			me(e, { get text() {
				return D(t);
			} });
		}
	}, se = (t) => {
		var i = re(), a = N(i), o = (e) => {
			var t = Y(), n = N(t);
			{
				let e = r(() => s()("uploadedMedia.previewUnavailable"));
				me(n, { get text() {
					return D(e);
				} });
			}
			var i = E(n, 2);
			V(i, {
				onClick: () => {
					L(b, !1);
				},
				children: (e, t) => {
					u();
					var n = y();
					k((e) => g(n, e), [() => s()("uploadedMedia.retry")]), c(e, n);
				},
				$$slots: { default: !0 }
			}), c(e, t);
		}, l = (t) => {
			var r = Re(), i = A(r);
			k((e) => {
				R(r, "aria-label", e), R(i, "src", D(te));
			}, [() => s()("uploadedMedia.openImage")]), e("click", r, (e) => {
				e.currentTarget instanceof HTMLElement && n.onOpenImage?.(e.currentTarget);
			}), C("error", i, M), ne(i), c(t, r);
		};
		_(a, (e) => {
			D(b) ? e(o) : D(v) && n.cacheSupported !== null && D(te) && e(l, 1);
		}), c(t, i);
	}, z = (e) => {
		var t = Be(), i = N(t);
		ee(i, (e) => L(x, e), () => D(x)), O(i, (e) => T?.(e));
		var a = E(i, 2);
		{
			let e = r(() => s()("uploadedMedia.closeVideo")), t = r(() => s()("uploadedMedia.closeVideo"));
			V(a, {
				variant: "close",
				shape: "circle",
				contentLayout: "icon",
				className: "media-video-button video-close",
				get ariaLabel() {
					return D(e);
				},
				get title() {
					return D(t);
				},
				get onClick() {
					return n.onCloseVideo;
				},
				children: (e, t) => {
					var n = ze();
					c(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		k(() => R(i, "src", n.item.url)), C("ended", i, function(...e) {
			n.onCloseVideo?.apply(this, e);
		}), c(e, t);
	}, ce = (e) => {
		var t = Ve(), i = w(t);
		{
			let e = r(() => s()("uploadedMedia.openVideo")), t = r(() => s()("uploadedMedia.openVideo"));
			V(i, {
				variant: "close",
				shape: "circle",
				contentLayout: "icon",
				className: "media-video-button video-open",
				get ariaLabel() {
					return D(e);
				},
				get title() {
					return D(t);
				},
				get onClick() {
					return n.onOpenVideo;
				},
				children: (e, t) => {
					var n = ze();
					let r;
					k(() => r = o(n, "", r, { "mask-image": `url("${h}")` })), c(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		f(t), c(e, t);
	};
	_(ae, (e) => {
		n.item.url ? n.item.kind === "image" ? e(se, 1) : n.active ? e(z, 2) : e(ce, -1) : e(oe);
	}), f(P), O(P, (e, t) => W?.(e, t), () => ({
		enabled: !0,
		rootMargin: "200px",
		onEnterView: () => {
			L(v, !0);
		}
	})), k(() => I = i(P, 1, "preview svelte-1gq8ela", null, I, {
		"preview-active": n.item.kind === "video" && n.active,
		"preview-empty": !n.item.url || n.item.kind === "image" && (D(b) || !D(v) || n.cacheSupported === null)
	})), c(t, P), a(), m();
}
p(["click"]);
var X = class extends Error {
	code;
	constructor(e) {
		super(e), this.code = e;
	}
}, Z = [{
	domain: "yabu.me",
	origin: "https://share.yabu.me",
	mediaUrls: ["https://share.yabu.me/api/v2/media", "https://yabu.me/api/v2/media"],
	discoveryUrls: ["https://share.yabu.me", "https://yabu.me"]
}, {
	domain: "nostrcheck.me",
	origin: "https://nostrcheck.me",
	mediaUrls: ["https://nostrcheck.me/api/v2/media", "https://cdn.nostrcheck.me"],
	discoveryUrls: ["https://nostrcheck.me", "https://cdn.nostrcheck.me"]
}];
function Ge(e) {
	try {
		let t = new URL(e);
		return t.username || t.password || t.search || t.hash ? null : t.toString().replace(/\/$/, "");
	} catch {
		return null;
	}
}
function Ke(e) {
	if (e.protocol !== "nip96") return null;
	let t = Z.find((t) => t.mediaUrls.includes(Ge(e.serverUrl)) && (!e.resolvedUploadUrl || t.mediaUrls.includes(Ge(e.resolvedUploadUrl))) && (!e.nip96ServerUrl || t.discoveryUrls.includes(Ge(e.nip96ServerUrl))));
	return t ? {
		domain: t.domain,
		origin: t.origin,
		registrationUrl: `${t.origin}/register`,
		termsUrl: `${t.origin}/api/v2/tos`
	} : null;
}
function Q(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function qe(e) {
	e.assertSession(), le(e.signal);
	let t = Ke(e.destination);
	if (!t) throw new X("serverError");
	return t;
}
async function Je(e, t, n) {
	let r = new AbortController(), i = () => r.abort();
	e.signal?.addEventListener("abort", i, { once: !0 }), e.signal?.aborted && r.abort();
	let a = setTimeout(i, 2e4);
	try {
		e.assertSession();
		let i = await ue(e.fetch(t, {
			...n,
			signal: r.signal,
			credentials: "omit",
			redirect: "error",
			cache: "no-store",
			referrerPolicy: "no-referrer"
		}), r.signal), a = await ue(i.json(), r.signal);
		return e.assertSession(), {
			response: i,
			data: a
		};
	} finally {
		clearTimeout(a), e.signal?.removeEventListener("abort", i);
	}
}
async function Ye(e) {
	let t = qe(e), { response: n, data: r } = await Je(e, `${t.origin}/api/v2/domains`, { method: "GET" });
	if (!n.ok || !Q(r) || !Q(r.availableDomains)) return null;
	let i = r.availableDomains[t.domain];
	if (!Q(i) || i.requireinvite !== !1 || i.requirepayment !== !1 || i.maxsatoshi !== 0) return null;
	let a = i.minUsernameLength, o = i.maxUsernameLength;
	return typeof a != "number" || typeof o != "number" || !Number.isSafeInteger(a) || !Number.isSafeInteger(o) || a < 1 || o < a ? null : {
		minLength: a,
		maxLength: o
	};
}
function Xe(e, t) {
	return /^[a-zA-Z0-9_-]+$/.test(e) && e.length >= t.minLength && e.length <= t.maxLength;
}
async function Ze(e, t, n, r) {
	let i = qe(e);
	if (!Xe(t, n)) throw new X("invalidUsername");
	let a = `${i.origin}/api/v2/register`, o = {
		pubkey: e.expectedPubkey,
		username: t,
		domain: i.domain
	}, s;
	try {
		if (s = await ue(e.authService.buildAuthHeader(a, "POST", o), e.signal), e.assertSession(), !s) throw Error();
	} catch {
		throw le(e.signal), new X("authentication");
	}
	let c;
	try {
		e.assertSession(), r(), c = await Je(e, a, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: s
			},
			body: JSON.stringify(o)
		});
	} catch {
		throw le(e.signal), new X("unknownRegistration");
	}
	let { response: l, data: u } = c;
	if ([
		400,
		401,
		422
	].includes(l.status) && Q(u) && u.status === "error" && u.message === "Invalid username format") throw new X("invalidUsername");
	if (Q(u) && u.status === "error" && l.status === 406) {
		if (u.message === "Username already registered") throw new X("usernameTaken");
		if (u.message === "Pubkey already registered") return "alreadyRegistered";
	}
	if (l.status === 429) throw new X("rateLimited");
	if (l.status === 401 || l.status === 403) return "external";
	if (!l.ok || !Q(u) || u.status !== "success") throw new X("unknownRegistration");
	if (u.otc === !0 || typeof u.payment_request == "string" && u.payment_request !== "" || typeof u.satoshi == "number" && u.satoshi > 0) return "external";
	if (u.otc !== !1 || u.payment_request !== "" || u.satoshi !== 0) throw new X("unknownRegistration");
	return "registered";
}
var Qe = s("<p class=\"svelte-1fagx79\"> </p> <div><!></div>", 1), $ = s("<!> <!>", 1), $e = s("<p role=\"status\" class=\"svelte-1fagx79\"> </p> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a> <!>", 1), et = s("<p role=\"alert\" class=\"svelte-1fagx79\"> </p> <!> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a>", 1), tt = s("<p role=\"alert\" class=\"svelte-1fagx79\"> </p>"), nt = s("<form class=\"svelte-1fagx79\"><label> </label> <input autocomplete=\"off\" autocapitalize=\"none\" required=\"\" class=\"svelte-1fagx79\"/> <p class=\"svelte-1fagx79\"> </p> <p class=\"svelte-1fagx79\"> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a></p> <!> <div class=\"actions svelte-1fagx79\"><!> <!></div></form>"), rt = s("<p class=\"target svelte-1fagx79\"> </p> <!>", 1), it = s("<section class=\"registration svelte-1fagx79\"><!></section>"), at = {
	hash: "svelte-1fagx79",
	code: ".registration.svelte-1fagx79 {margin:8px 12px;padding:12px;border:1px solid var(--border);border-radius:6px;min-width:0;overflow-wrap:anywhere;}form.svelte-1fagx79, .registration.svelte-1fagx79 {display:flex;flex-direction:column;gap:8px;}p.svelte-1fagx79 {margin:0;}.target.svelte-1fagx79 {font-weight:bold;}input.svelte-1fagx79 {box-sizing:border-box;width:100%;min-width:0;padding:8px;min-height:44px;font:inherit;color:var(--text);background:var(--dialog-bg);border:1px solid var(--border);border-radius:4px;}.actions.svelte-1fagx79 {display:flex;flex-wrap:wrap;gap:8px;}"
};
function ot(e, t) {
	let n = v();
	d(t, !0), l(e, at);
	let i = () => ie(de, "$_", o), [o, s] = j(), p = S(""), m = S(""), h = S(void 0), T = S(void 0), O = r(() => t.registration.phase === "submitting"), ne = r(() => !!t.registration.policy && Xe(D(p), t.registration.policy)), M = r(() => t.registration.error && (!["usernameTaken", "invalidUsername"].includes(t.registration.error) || D(p) === D(m)) ? t.registration.error : null);
	function re() {
		L(p, t.initialUsername.trim(), !0), L(m, ""), t.onOpen();
	}
	function P() {
		t.onCancel(), b().then(() => D(T)?.querySelector("button")?.focus({ preventScroll: !0 }));
	}
	I(() => {
		t.registration.phase === "ready" && b().then(() => D(h)?.focus({ preventScroll: !0 }));
	});
	var F = it(), ae = w(F), oe = (e) => {
		var t = Qe(), n = N(t), r = A(n, !0), a = E(n, 2), o = w(a);
		V(o, {
			onClick: re,
			children: (e, t) => {
				u();
				var n = y();
				k((e) => g(n, e), [() => i()("uploadedMedia.registration.open")]), c(e, n);
			},
			$$slots: { default: !0 }
		}), f(a), k((e) => g(r, e), [() => i()("uploadedMedia.registration.offer")]), c(e, t);
	}, se = (e) => {
		var a = rt(), o = N(a), s = A(o, !0), l = E(o, 2), d = (e) => {
			var t = $(), n = N(t);
			me(n, {
				showLoader: !0,
				text: !0
			});
			var r = E(n, 2);
			V(r, {
				onClick: P,
				children: (e, t) => {
					u();
					var n = y();
					k((e) => g(n, e), [() => i()("common.cancel")]), c(e, n);
				},
				$$slots: { default: !0 }
			}), c(e, t);
		}, v = (e) => {
			var n = $e(), r = N(n), a = A(r, !0), o = E(r, 2), s = A(o, !0), l = E(o, 2);
			V(l, {
				onClick: () => t.onRefresh(),
				children: (e, t) => {
					u();
					var n = y();
					k((e) => g(n, e), [() => i()("uploadedMedia.refresh")]), c(e, n);
				},
				$$slots: { default: !0 }
			}), k((e, n) => {
				g(a, e), R(o, "href", t.registration.target.registrationUrl), g(s, n);
			}, [() => i()("uploadedMedia.registration.external"), () => i()("uploadedMedia.registration.official")]), c(e, n);
		}, b = (e) => {
			var n = et(), r = N(n), a = A(r, !0), o = E(r, 2);
			V(o, {
				onClick: () => t.onRefresh(),
				children: (e, t) => {
					u();
					var n = y();
					k((e) => g(n, e), [() => i()("uploadedMedia.refresh")]), c(e, n);
				},
				$$slots: { default: !0 }
			});
			var s = E(o, 2), l = A(s, !0);
			k((e, n) => {
				g(a, e), R(s, "href", t.registration.target.registrationUrl), g(l, n);
			}, [() => i()("uploadedMedia.registration.errors.unknownRegistration"), () => i()("uploadedMedia.registration.official")]), c(e, n);
		}, S = (e) => {
			var a = nt(), o = w(a), s = A(o, !0), l = E(o, 2);
			x(l), R(l, "spellcheck", !1), ee(l, (e) => L(h, e), () => D(h));
			var d = E(l, 2), v = A(d, !0), b = E(d, 2), S = w(b), T = E(S), j = A(T, !0);
			f(b);
			var N = E(b, 2), re = (e) => {
				var t = tt(), r = A(t, !0);
				k((e) => {
					R(t, "id", `${n}-error`), g(r, e);
				}, [() => i()(`uploadedMedia.registration.errors.${D(M)}`)]), c(e, t);
			};
			_(N, (e) => {
				D(M) && e(re);
			});
			var ie = E(N, 2), F = w(ie);
			{
				let e = r(() => !D(ne) || D(O));
				V(F, {
					type: "submit",
					get disabled() {
						return D(e);
					},
					children: (e, t) => {
						u();
						var n = y();
						k((e) => g(n, e), [() => i()(D(O) ? "uploadedMedia.registration.submitting" : "uploadedMedia.registration.submit")]), c(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			var I = E(F, 2);
			V(I, {
				onClick: P,
				children: (e, t) => {
					u();
					var n = y();
					k((e) => g(n, e), [() => i()("common.cancel")]), c(e, n);
				},
				$$slots: { default: !0 }
			}), f(ie), f(a), k((e, r, i, c, u) => {
				R(a, "aria-busy", D(O)), R(o, "for", n), g(s, e), R(l, "id", n), l.disabled = D(O), R(l, "aria-describedby", `${n}-help${D(M) ? ` ${n}-error` : ""}`), R(l, "aria-invalid", r), R(d, "id", `${n}-help`), g(v, i), g(S, `${c ?? ""} `), R(T, "href", t.registration.target.termsUrl), g(j, u);
			}, [
				() => i()("uploadedMedia.registration.username"),
				() => !D(ne) || !!D(M) && ["invalidUsername", "usernameTaken"].includes(D(M)),
				() => i()("uploadedMedia.registration.usernameHelp", { values: {
					min: t.registration.policy.minLength,
					max: t.registration.policy.maxLength
				} }),
				() => i()("uploadedMedia.registration.agreement"),
				() => i()("uploadedMedia.registration.terms")
			]), C("submit", a, (e) => {
				e.preventDefault(), D(ne) && !D(O) && (L(m, D(p), !0), t.onRegister(D(p)));
			}), te(l, () => D(p), (e) => L(p, e)), c(e, a);
		};
		_(l, (e) => {
			t.registration.phase === "loading" ? e(d) : t.registration.phase === "external" ? e(v, 1) : t.registration.phase === "unknown" ? e(b, 2) : e(S, -1);
		}), k(() => g(s, t.registration.target.domain)), c(e, a);
	};
	_(ae, (e) => {
		t.registration.phase === "offer" ? e(oe) : e(se, -1);
	}), f(F), ee(F, (e) => L(T, e), () => D(T)), k((e) => R(F, "aria-label", e), [() => i()("uploadedMedia.registration.title")]), c(e, F), a(), s();
}
var st = () => ({
	destinations: [],
	selectedId: null,
	current: null
});
function ct(e) {
	return [
		e.protocol,
		e.serverUrl,
		e.resolvedUploadUrl,
		e.nip96ServerUrl,
		e.nip96UrlMode
	].join("\n");
}
function lt(e) {
	e.localSnapshot = null, e.nextPage = null, e.needsRefresh = !0;
}
var ut = class {
	deps;
	states = /* @__PURE__ */ new Map();
	destinations = [];
	pubkey = null;
	epoch = 0;
	selectedId = null;
	configuring = !1;
	configurationError = null;
	configurationGeneration = 0;
	savedDestinationsRead = !1;
	active = !0;
	get busy() {
		return [...this.states.values()].some((e) => !!e.deletingId || e.registration?.phase === "submitting");
	}
	activate() {
		this.active = !0;
	}
	suspend() {
		this.active = !1, this.epoch++, this.configuring = !1;
		for (let e of this.states.values()) e.abort?.abort(), e.generation++, e.deletingId && e.deleteDispatched && (e.error = new U("unknownDelete"), lt(e)), e.loading = !1, e.deletingId = null, e.deleteDispatched = !1, this.stopRegistration(e);
		this.emit();
	}
	constructor(e) {
		this.deps = e;
	}
	emit() {
		let e = this.selectedId ? this.states.get(this.selectedId) : void 0, t = e ? {
			destination: e.destination,
			items: [...e.items],
			loaded: e.loaded,
			loading: e.loading,
			error: e.error,
			support: e.support,
			excludedCount: e.excludedCount,
			invalidCount: e.invalidCount,
			nextPage: e.nextPage,
			context: e.context,
			needsRefresh: e.needsRefresh,
			hasMore: !e.needsRefresh && (!!e.nextPage || !!e.localSnapshot?.length),
			deletingId: e.deletingId,
			notice: e.notice,
			registration: e.registration ? { ...e.registration } : null
		} : null;
		this.deps.onChange({
			destinations: [...this.destinations],
			selectedId: this.selectedId,
			current: t,
			configuring: this.configuring,
			configurationError: this.configurationError
		});
	}
	invalidate() {
		this.epoch++, this.configurationGeneration++, this.configuring = !1, this.configurationError = null, this.savedDestinationsRead = !1;
		for (let e of this.states.values()) e.abort?.abort();
		this.states.clear(), this.destinations = [], this.selectedId = null, this.pubkey = null, this.emit();
	}
	get autoLoadEnabled() {
		return (this.deps.auth ?? B).value.type !== "nosskey";
	}
	async configureSaved(e) {
		if (!this.active) return;
		let t = (this.deps.auth ?? B).value;
		if (e && (!t.isAuthenticated || t.type === "npub" || t.pubkey !== e)) return;
		if (e !== this.pubkey && (this.invalidate(), this.pubkey = e), !e) {
			this.emit();
			return;
		}
		if (this.savedDestinationsRead) {
			this.autoLoadEnabled && this.selectedId && !this.states.get(this.selectedId)?.loaded && !this.states.get(this.selectedId)?.registration && this.load();
			return;
		}
		if (this.configuring) return;
		let n = this.epoch, r = ++this.configurationGeneration, i = () => this.active && n === this.epoch && r === this.configurationGeneration && this.pubkey === e && (this.deps.auth ?? B).value.isAuthenticated && (this.deps.auth ?? B).value.type !== "npub" && (this.deps.auth ?? B).value.pubkey === e;
		this.configuring = !0, this.configurationError = null, this.emit();
		try {
			let t = await this.deps.loadDestinations?.(e) ?? [];
			i() && this.configure(e, t);
		} catch {
			i() && (this.configurationError = new U("invalidDestination"));
		} finally {
			i() && (this.configuring = !1, this.emit());
		}
	}
	configure(e, t) {
		if (e !== this.pubkey && this.invalidate(), this.pubkey = e, this.configurationGeneration++, this.configuring = !1, this.configurationError = null, this.savedDestinationsRead = !0, !e) {
			this.emit();
			return;
		}
		this.destinations = t.filter((e) => e.protocol !== "custom-http").map((t) => ye(t, {
			pubkeyHex: e,
			npub: z.npubEncode(e)
		}));
		let n = new Set(this.destinations.map((e) => e.id));
		for (let [e, t] of this.states) n.has(e) || (t.abort?.abort(), this.states.delete(e));
		for (let e of this.destinations) {
			let t = this.states.get(e.id);
			t && ct(t.destination) === ct(e) ? t.destination = e : (t?.abort?.abort(), this.states.set(e.id, {
				destination: e,
				items: [],
				loaded: !1,
				loading: !1,
				error: null,
				support: "unknown",
				excludedCount: 0,
				invalidCount: 0,
				nextPage: null,
				context: null,
				needsRefresh: !1,
				deletingId: null,
				notice: null,
				generation: 0,
				abort: null,
				cursors: /* @__PURE__ */ new Set(),
				deleteDispatched: !1,
				registrationDispatched: !1,
				localSnapshot: null
			}));
		}
		this.selectedId && n.has(this.selectedId) || (this.selectedId = this.destinations.find((e) => e.isDefault)?.id ?? this.destinations[0]?.id ?? null), this.emit(), this.autoLoadEnabled && this.selectedId && !this.states.get(this.selectedId)?.loaded && !this.states.get(this.selectedId)?.loading && !this.states.get(this.selectedId)?.registration && this.load();
	}
	select(e) {
		if (!this.busy && this.states.has(e) && e !== this.selectedId) {
			if (this.selectedId) {
				let e = this.states.get(this.selectedId);
				e?.abort?.abort(), e && (e.deletingId && e.deleteDispatched && (e.error = new U("unknownDelete"), lt(e)), e.generation++, e.loading = !1, e.deletingId = null, e.deleteDispatched = !1, this.stopRegistration(e));
			}
			this.selectedId = e, this.emit(), this.autoLoadEnabled && !this.states.get(e)?.loaded && this.load();
		}
	}
	begin(e) {
		e.abort?.abort();
		let t = new AbortController();
		e.abort = t;
		let n = ++e.generation, r = this.epoch, i = this.pubkey, a = { ...e.destination }, o = () => this.active && (this.deps.auth ?? B).value.isAuthenticated && (this.deps.auth ?? B).value.type !== "npub" && (this.deps.auth ?? B).value.pubkey === i && this.epoch === r && this.pubkey === i && this.states.get(a.id) === e && e.generation === n && !t.signal.aborted, s = () => {
			if (!o()) throw ce();
			fe(this.deps.auth ?? B, i);
		};
		return {
			current: o,
			params: {
				destination: a,
				expectedPubkey: i,
				assertSession: s,
				signal: t.signal,
				fetch: this.deps.fetch ?? globalThis.fetch.bind(globalThis),
				authService: this.deps.createAuth?.({
					signal: t.signal,
					expectedPubkey: i
				}) ?? be({
					signal: t.signal,
					expectedPubkey: i
				}),
				onDeleteDispatched: () => {
					s(), e.deleteDispatched = !0;
				}
			}
		};
	}
	async load(e = !1) {
		let t = this.selectedId ? this.states.get(this.selectedId) : void 0;
		if (this.active && t && this.pubkey && !t.loading && !t.deletingId && t.registration?.phase !== "submitting" && !(t.error?.retryAt && Date.now() < t.error.retryAt)) {
			if (e && !t.needsRefresh && t.localSnapshot !== null) {
				let e = (this.deps.auth ?? B).value;
				if (!e.isAuthenticated || e.type === "npub" || e.pubkey !== this.pubkey || !t.localSnapshot.length) return;
				t.error = null, t.notice = null, t.items.push(...t.localSnapshot.splice(0, 24)), this.emit();
			} else (!e || !t.loaded || t.needsRefresh || t.nextPage) && (e = e && !t.needsRefresh && !!t.nextPage, !e && t.localSnapshot !== null && lt(t), t.notice = null, t.registration = null, await this.loadPage(t, e));
		}
	}
	async loadPage(e, t, n = this.begin(e)) {
		e.loading = !0, e.error = null, this.emit();
		try {
			let r = (this.deps.getAdapter ?? _e)(e.destination.protocol);
			if (!r.listMediaPage || !r.deleteMedia) throw new U("unavailable");
			let i = await r.listMediaPage({
				...n.params,
				page: t ? e.nextPage : null,
				context: t ? e.context : null
			});
			if (n.params.assertSession(), !n.current()) return;
			if (i.localSnapshot && (e.destination.protocol !== "blossom" || i.nextPage)) throw new U("invalidResponse");
			let a = i.nextPage?.protocol === "blossom" ? i.nextPage.cursor : null;
			if (t && a && e.cursors.has(a)) throw new U("invalidResponse");
			if (t || e.cursors.clear(), a && e.cursors.add(a), i.localSnapshot) {
				let n = new Set(t ? e.items.map((e) => e.id) : []);
				e.localSnapshot = [...new Map(i.items.map((e) => [e.id, e])).values()].filter((e) => !n.has(e.id)), e.items = [...t ? e.items : [], ...e.localSnapshot.splice(0, 24)];
			} else {
				let n = t ? [...e.items, ...i.items] : i.items;
				e.items = [...new Map(n.map((e) => [e.id, e])).values()], e.localSnapshot = null;
			}
			e.excludedCount = (t ? e.excludedCount : 0) + i.excludedCount, e.invalidCount = (t ? e.invalidCount : 0) + i.invalidCount, e.nextPage = i.nextPage, e.context = i.context, e.loaded = !0, e.support = "supported", e.needsRefresh = !1;
		} catch (t) {
			if (!n.current()) return;
			e.error = H(t);
			let r = Ke(e.destination);
			r && [401, 403].includes(e.error.status ?? 0) && (e.registration = {
				target: r,
				phase: "offer",
				policy: null,
				error: null
			}), e.error.code === "unavailable" && (e.support = "unavailable"), e.error.code === "invalidResponse" && lt(e);
		} finally {
			n.current() && (e.loading = !1, this.emit());
		}
	}
	stopRegistration(e) {
		e.registration && (e.registration.phase === "submitting" && e.registrationDispatched ? e.registration = {
			...e.registration,
			phase: "unknown",
			error: "unknownRegistration"
		} : [
			"loading",
			"ready",
			"submitting"
		].includes(e.registration.phase) && (e.registration = {
			...e.registration,
			phase: "offer",
			policy: null,
			error: null
		}), e.registrationDispatched = !1);
	}
	async openRegistration() {
		let e = this.selectedId ? this.states.get(this.selectedId) : void 0;
		if (!this.active || !e || e.loading || this.busy || !this.pubkey || e.registration?.phase !== "offer") return;
		let t = this.begin(e);
		e.registration = {
			...e.registration,
			phase: "loading",
			error: null
		}, this.emit();
		try {
			let n = await Ye(t.params);
			if (!t.current()) return;
			e.registration = {
				...e.registration,
				policy: n,
				phase: n ? "ready" : "external"
			};
		} catch {
			if (!t.current()) return;
			e.registration = {
				...e.registration,
				phase: "external"
			};
		} finally {
			t.current() && this.emit();
		}
	}
	cancelRegistration() {
		let e = this.selectedId ? this.states.get(this.selectedId) : void 0;
		e?.registration && (e.abort?.abort(), e.generation++, this.stopRegistration(e), this.emit());
	}
	async register(e) {
		let t = this.selectedId ? this.states.get(this.selectedId) : void 0;
		if (!this.active || !t || !this.pubkey || this.busy || t.loading || t.registration?.phase !== "ready" || !t.registration.policy) return;
		let n = this.begin(t), r = t.registration.policy;
		t.registration = {
			...t.registration,
			phase: "submitting",
			error: null
		}, t.registrationDispatched = !1, t.error = null, this.emit();
		try {
			let i = await Ze(n.params, e, r, () => {
				n.params.assertSession(), t.registrationDispatched = !0;
			});
			if (!n.current()) return;
			if (t.registrationDispatched = !1, i === "external") t.registration = {
				...t.registration,
				phase: "external"
			};
			else {
				let e = t.registration.target;
				t.registration = null, lt(t), this.autoLoadEnabled && await this.loadPage(t, !1, n), n.current() && t.registration && (t.registration = {
					target: e,
					phase: "external",
					policy: null,
					error: null
				});
			}
		} catch (e) {
			if (!n.current()) return;
			let r = e instanceof X ? e.code : "serverError";
			t.registration = {
				...t.registration,
				phase: r === "unknownRegistration" ? "unknown" : "ready",
				error: r
			};
		} finally {
			n.current() && (t.registrationDispatched = !1, this.emit());
		}
	}
	async delete(e) {
		let t = this.selectedId ? this.states.get(this.selectedId) : void 0, n = t?.items.find((t) => t.id === e);
		if (!this.active || !t || !n?.deleteId || !t.context || t.loading || this.busy || !this.pubkey) return !1;
		let r = this.begin(t), i = n.deleteId.sha256, a = n.kind === "image" ? [...new Set(t.items.filter((e) => e.kind === "image" && e.deleteId?.sha256 === i && e.url).map((e) => e.url))] : [];
		t.deletingId = n.id, t.deleteDispatched = !1, t.error = null, t.notice = null, t.registration = null, this.emit();
		try {
			let e = (this.deps.getAdapter ?? _e)(t.destination.protocol);
			if (!e.deleteMedia) throw new U("unavailable");
			if (await e.deleteMedia({
				...r.params,
				item: n,
				context: t.context
			}), r.current() && (t.deleteDispatched = !1, t.items = t.items.filter((e) => e.deleteId?.sha256 !== i), lt(t), t.notice = "deleted", this.emit()), a.length) {
				let e = async () => {
					try {
						return await this.deps.evictImages(a);
					} catch {
						return !1;
					}
				}, n = await e();
				!n && r.current() && (n = await e()), !n && r.current() && (t.notice = "cacheCleanupFailed");
			}
			return r.current() && this.autoLoadEnabled && await this.loadPage(t, !1, r), !0;
		} catch (e) {
			return r.current() && (t.error = H(e), t.error.code === "unknownDelete" && lt(t)), !1;
		} finally {
			r.current() && (t.deletingId = null, t.deleteDispatched = !1, this.emit());
		}
	}
};
function dt() {
	let e = S(T(st()));
	return {
		get value() {
			return D(e);
		},
		controller: new ut({
			loadDestinations: (e) => he.getAll(e),
			evictImages: Le,
			onChange: (t) => {
				L(e, t, !0);
			}
		})
	};
}
var ft = s("<p class=\"media-status svelte-hlt8mi\" role=\"status\"> </p>"), pt = s("<p class=\"media-status svelte-hlt8mi\" role=\"alert\"> </p> <!>", 1), mt = s("<option class=\"svelte-hlt8mi\"> </option>"), ht = s("<span class=\"svg-icon\" aria-hidden=\"true\"></span>"), gt = s("<div class=\"media-status nostr-build-help svelte-hlt8mi\" role=\"status\"><p class=\"svelte-hlt8mi\"> </p> <a href=\"https://account.nostr.build/\" target=\"_blank\" rel=\"noopener noreferrer\" tabindex=\"0\" class=\"svelte-hlt8mi\"> </a> <a href=\"https://nostr.build/delete/\" target=\"_blank\" rel=\"noopener noreferrer\" tabindex=\"0\" class=\"svelte-hlt8mi\"> </a></div>"), _t = s("<div class=\"nosskey-media-start svelte-hlt8mi\"><p class=\"media-status svelte-hlt8mi\"> </p> <!></div>"), vt = s("<p class=\"media-status svelte-hlt8mi\"> </p>"), yt = s("<p class=\"media-status svelte-hlt8mi\"> </p> <!>", 1), bt = s("<time> </time>"), xt = s("<span class=\"svg-icon media-delete-icon svelte-hlt8mi\" aria-hidden=\"true\"></span>"), St = s("<article><!> <!> <div class=\"media-overlay svelte-hlt8mi\"><div class=\"media-metadata svelte-hlt8mi\"><span> </span> <span><!></span></div> <!></div></article>"), Ct = s("<div class=\"media-load-sentinel svelte-hlt8mi\" aria-hidden=\"true\"></div>"), wt = s("<!> <div class=\"list-end-actions svelte-hlt8mi\"><!></div>", 1), Tt = s("<!> <!> <!> <!> <!> <div class=\"media-list svelte-hlt8mi\" tabindex=\"-1\"></div> <!>", 1), Et = s("<div class=\"media-toolbar svelte-hlt8mi\"><select class=\"media-server-select svelte-hlt8mi\"></select> <!></div> <!>", 1), Dt = s("<p class=\"svelte-hlt8mi\"> </p>"), Ot = s("<p class=\"diagnostic svelte-hlt8mi\"> </p>"), kt = s("<!> <p class=\"svelte-hlt8mi\"> </p> <!> <!>", 1), At = s("<div class=\"media-feedback svelte-hlt8mi\"><!></div>"), jt = s("<p class=\"server-url svelte-hlt8mi\"> </p>"), Mt = s("<p class=\"svelte-hlt8mi\"> </p> <p class=\"server-url svelte-hlt8mi\"> </p> <!> <p class=\"server-url svelte-hlt8mi\"> </p>", 1), Nt = s("<div class=\"uploaded-media-dialog uploaded-media-content svelte-hlt8mi\"><div class=\"media-management svelte-hlt8mi\"><!></div></div> <!> <!> <!>", 1), Pt = {
	hash: "svelte-hlt8mi",
	code: ".uploaded-media-content.svelte-hlt8mi {background:var(--dialog-bg);flex:1;min-height:0;overflow:auto;width:100%;}.media-management.svelte-hlt8mi {flex:none;width:100%;min-width:0;display:flex;flex-direction:column;}.uploaded-media-dialog button {height:auto;min-height:44px;max-width:100%;padding:8px 12px;}.uploaded-media-dialog button.image-open {display:block;width:100%;height:100%;min-height:0;max-width:none;margin:0;padding:0;border:none;background:transparent;cursor:pointer;}p.svelte-hlt8mi {margin:0;}.media-toolbar.svelte-hlt8mi {display:grid;grid-template-columns:minmax(0, 1fr) 44px;gap:4px;padding:8px;}.media-status.svelte-hlt8mi {margin:8px 12px;}.nosskey-media-start.svelte-hlt8mi {display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 12px;text-align:center;}.nosskey-media-start.svelte-hlt8mi .media-status:where(.svelte-hlt8mi) {margin:0;}.uploaded-media-dialog button.nosskey-media-load-button {min-width:160px;min-height:44px;}.nostr-build-help.svelte-hlt8mi {display:flex;flex-direction:column;gap:4px;min-width:0;padding:12px;border:1px solid var(--border);border-radius:6px;overflow-wrap:anywhere;}.nostr-build-help.svelte-hlt8mi a:where(.svelte-hlt8mi) {display:flex;align-items:center;align-self:flex-start;min-height:44px;max-width:100%;}.media-feedback.svelte-hlt8mi {overflow-wrap:anywhere;}.media-server-select.svelte-hlt8mi {width:100%;min-width:0;min-height:44px;max-width:100%;padding:8px 32px 8px 10px;border:1px solid var(--border);border-radius:6px;background:var(--dialog-bg);color:var(--text);font:inherit;}.media-server-select.svelte-hlt8mi option:where(.svelte-hlt8mi) {background:var(--dialog-bg);color:var(--text);}.list-end-actions.svelte-hlt8mi {display:flex;width:100%;padding:10px;box-sizing:border-box;}.uploaded-media-dialog button.media-load-more-button {width:100%;}.media-load-sentinel.svelte-hlt8mi {height:1px;}.uploaded-media-dialog button.media-refresh-button {width:44px;height:44px;padding:0;background:transparent;border:none;}.uploaded-media-dialog button.media-delete-button {flex:none;padding:0;background:transparent;border:none;color:white;--text: white;width:44px;min-width:44px;max-width:44px;height:44px;min-height:44px;max-height:44px;}.uploaded-media-dialog button.media-delete-button:hover:not(:disabled) {background:rgb(255 255 255 / 15%);color:white;}.uploaded-media-dialog button.media-delete-button:hover:not(:disabled) .svg-icon {background-color:white;}.uploaded-media-dialog button.media-delete-button:focus-visible {outline:2px solid white;outline-offset:-2px;}.media-delete-icon.svelte-hlt8mi {width:24px;height:24px;--svg: currentColor;}.server-url.svelte-hlt8mi, .diagnostic.svelte-hlt8mi {overflow-wrap:anywhere;font-size:.875rem;}.media-list.svelte-hlt8mi {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:2px;}article.svelte-hlt8mi {position:relative;min-width:0;align-self:start;}.uploaded-media-dialog button.media-copy-button {position:absolute;top:4px;right:4px;z-index:1;width:44px;min-width:44px;height:44px;min-height:44px;padding:0;color:white;--text: white;}.uploaded-media-dialog button.media-copy-button:hover:not(:disabled) .svg-icon {background-color:white;}.video-active.svelte-hlt8mi button.media-copy-button {top:52px;}.media-overlay.svelte-hlt8mi {position:absolute;inset:auto 0 0;display:flex;align-items:flex-end;justify-content:space-between;gap:4px;padding:16px 4px 4px 8px;color:white;background:linear-gradient(transparent, rgb(0 0 0 / 70%));pointer-events:none;}.media-metadata.svelte-hlt8mi {min-width:0;align-self:center;display:flex;flex-direction:column;font-size:.6875rem;line-height:1.5;overflow-wrap:anywhere;text-shadow:0 1px 2px rgb(0 0 0 / 70%);}.media-overlay.svelte-hlt8mi button {pointer-events:auto;}\n    /* Keep native video playback controls available beneath the overlay. */.video-active.svelte-hlt8mi .media-overlay:where(.svelte-hlt8mi) {bottom:56px;}"
};
function Ft(s, p) {
	d(p, !0), l(s, Pt);
	let v = () => ie(de, "$_", x), [x, C] = j(), te = P(p, "onBusyChange", 3, () => void 0), O = S(!1), ne = S(!1), se = S(!1), z = r(() => p.show && !D(se));
	function ce() {
		L(se, !1), H.controller.activate();
	}
	function le() {
		D(U)?.loading && L(J, null), L(se, !0), Le++, oe(Y), L(W, null), L(G, null), L(Be, !0), $(), H.controller.suspend();
	}
	function ue() {
		return H.controller.busy;
	}
	function fe() {
		return D(q);
	}
	let H = dt(), he = Ce("icons/delete_forever_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), ge = Ce("icons/refresh_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), _e = Ce("icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), U = r(() => H.value.current), ve = r(() => !!D(U) && /^https?:\/\/nostpic\.com(?::\d+)?(?:\/|$)/i.test(D(U).destination.serverUrl));
	function ye(e) {
		try {
			let t = new URL(e);
			return t.origin === "https://nostr.build" && !t.username && !t.password && !t.search && !t.hash && ["/", "/api/v2/nip96/upload"].includes(t.pathname.replace(/\/$/, "") || "/");
		} catch {
			return !1;
		}
	}
	let be = r(() => D(U)?.destination.protocol === "nip96" && ye(D(U).destination.serverUrl) && D(U).error?.code === "unavailable" && D(U).error.status === 405), xe = S(null), W = S(null), Te = S(null), De = null, G = S(null), je = S(T([])), K = S(-1), q = S(!1), Ne = S(null), Pe = S(void 0), Fe = S(null), J = S(null), Le = 0, Y = S(0), Re = null, ze = S(null), Be = S(!1), Ve = null, He = r(() => D(U)?.notice ?? null), Ue = r(() => !!D(U)?.deletingId), X = r(() => D(U)?.registration?.phase === "submitting"), Z = r(() => [
		B.value.pubkey,
		D(U)?.destination.id,
		D(U)?.destination.protocol,
		D(U)?.destination.serverUrl,
		D(U)?.destination.resolvedUploadUrl,
		D(U)?.destination.nip96ServerUrl,
		D(U)?.destination.nip96UrlMode
	].join("\n")), Ge = r(() => D(z) && !D(W) && !D(Ue) && !D(be) && !!(D(U)?.error && !D(U).registration || D(U)?.loading && D(U).loaded || D(He) && !D(Be))), Ke = r(() => D(z) && B.value.isAuthenticated && D(U)?.loaded && D(U).items.length > 0 && D(U).hasMore && !D(U).loading && !D(U).error && !D(U).needsRefresh && !D(Ue) && !D(X) && !D(W) && !D(q) && (D(J)?.owner !== D(Z) || D(J).itemCount !== D(U).items.length));
	function Q(e = !1) {
		let t = D(U);
		return !D(z) || !t?.hasMore || t.loading || t.needsRefresh || D(Ue) || D(X) || e && !D(Ke) ? !1 : (L(J, {
			owner: D(Z),
			itemCount: t.items.length
		}), H.controller.load(!0), !0);
	}
	I(() => {
		let e = D(He), t = D(Ue), n = D(Z), r = Ve !== null && Ve !== n;
		Ve = n;
		let i = r || !M(() => D(z));
		if (L(Be, i, !0), !e || t || i) return;
		let a = setTimeout(() => {
			L(Be, !0);
		}, 3500);
		return () => clearTimeout(a);
	}), I(() => {
		let e = p.show;
		M(() => e ? ce() : le());
	});
	function qe(e) {
		let t = [
			"B",
			"KB",
			"MB",
			"GB",
			"TB"
		], n = e, r = 0;
		for (; n >= 1024 && r < t.length - 1;) n /= 1024, r++;
		return `${n.toLocaleString(void 0, { maximumFractionDigits: r === 0 ? 0 : 1 })} ${t[r]}`;
	}
	function Je(e) {
		return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(void 0, {
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit"
		});
	}
	function Ye() {
		oe(Y), Re = null, L(J, null), L(W, null), L(G, null), $(), H.controller.invalidate();
	}
	I(() => {
		let e = D(z), t = B.value, n = ke.value.destinations;
		M(() => {
			if (!e) return;
			H.controller.activate();
			let r = t.isAuthenticated ? t.pubkey : null;
			n.length ? H.controller.configure(r, n) : H.controller.configureSaved(r), L(O, !0);
		});
	}), I(() => {
		D(z) && !D(ne) && p.onInitialReady && D(O) && !H.value.configuring && (!B.value.isAuthenticated || H.value.configurationError || H.value.destinations.length === 0 || B.value.type === "nosskey" || D(U)?.loaded || D(U)?.items.length || D(U)?.error) && (L(ne, !0), p.onInitialReady());
	}), I(() => {
		if (!D(z) || D(xe) !== null) return;
		let e = ++Le;
		Ie().then((t) => {
			e === Le && L(xe, t, !0);
		});
	}), I(() => {
		let e = H.value.selectedId, t = `${B.value.pubkey}\n${e}\n${D(U)?.destination.protocol}\n${D(U)?.destination.serverUrl}\n${D(U)?.context?.endpoint}`;
		M(() => {
			t !== Re && (Re = t, oe(Y), L(W, null), L(G, null), $());
		});
	}), I(() => {
		let e = D(U);
		M(() => {
			D(W) && (e?.destination.serverUrl !== D(W).serverUrl || e?.context?.endpoint !== D(Te) || !e.deletingId && !e.items.some((e) => e.id === D(W)?.id)) && L(W, null), D(G) && !e?.items.some((e) => e.id === D(G)) && L(G, null);
			let t = D(je)[D(K)]?.id;
			D(q) && t && !e?.items.some((e) => e.id === t && e.kind === "image") && $();
		});
	}), I(() => {
		te()(!!D(U)?.deletingId || D(X));
	}), F(() => {
		Le++, Ye();
	});
	function Xe() {
		let e = D(Y), t = De;
		L(W, null), b().then(() => e === D(Y) && t?.isConnected && t.focus({ preventScroll: !0 }));
	}
	async function Ze() {
		let e = D(W), t = D(Y), n = De;
		!e || D(U)?.destination.serverUrl !== e.serverUrl || D(U).context?.endpoint !== D(Te) || !D(U).items.some((t) => t.id === e.id && t.deleteId?.sha256 === e.deleteId?.sha256) ? Xe() : (await H.controller.delete(e.id), t === D(Y) && (L(W, null), await b(), t === D(Y) && (n?.isConnected ? n.focus({ preventScroll: !0 }) : D(Pe)?.focus({ preventScroll: !0 }))));
	}
	async function Qe(e) {
		let t = D(Z);
		await H.controller.register(e), await b(), D(z) && t === D(Z) && !D(U)?.registration && D(Pe)?.focus({ preventScroll: !0 });
	}
	function $() {
		L(q, !1), L(je, [], !0), L(K, -1), L(Ne, null);
	}
	function $e(e) {
		return Me({
			url: e.url,
			serverUrl: e.serverUrl,
			cacheSupported: D(xe),
			basePath: "./",
			currentOrigin: window.location.origin
		});
	}
	function et(e, t) {
		return t.stopPropagation(), e.url ? Se(e.url, "URL", navigator, window) : !1;
	}
	function tt(e, t) {
		let n = (D(U)?.items ?? []).flatMap((e) => {
			if (e.kind !== "image") return [];
			let t = $e(e);
			return t ? [{
				id: e.id,
				src: t,
				alt: v()("uploadedMedia.image"),
				type: "image"
			}] : [];
		}), r = n.findIndex((t) => t.id === e.id);
		r < 0 || (L(je, n, !0), L(K, r, !0), L(Ne, t, !0), L(q, !0));
	}
	var nt = {
		activate: ce,
		suspend: le,
		isBusy: ue,
		isFullscreen: fe,
		invalidateSession: Ye
	}, rt = re(), it = N(rt), at = (a) => {
		var s = Nt(), l = N(s), d = w(l), x = w(d), S = (e) => {
			var t = ft(), n = A(t, !0);
			k((e) => g(n, e), [() => v()("uploadedMedia.errors.authentication")]), c(e, t);
		}, C = (e) => {
			me(e, {
				showLoader: !0,
				text: !0
			});
		}, te = (e) => {
			var t = pt(), n = N(t), r = A(n, !0), i = E(n, 2);
			V(i, {
				onClick: () => H.controller.configureSaved(B.value.pubkey),
				children: (e, t) => {
					u();
					var n = y();
					k((e) => g(n, e), [() => v()("uploadedMedia.refresh")]), c(e, n);
				},
				$$slots: { default: !0 }
			}), k((e) => g(r, e), [() => v()("uploadedMedia.errors.invalidDestination")]), c(e, t);
		}, T = (e) => {
			var t = ft(), n = A(t, !0);
			k((e) => g(n, e), [() => v()("uploadedMedia.noServers")]), c(e, t);
		}, O = (a) => {
			var s = Et(), l = N(s), d = w(l);
			m(d, 21, () => H.value.destinations, (e) => e.id, (e, t) => {
				var n = mt(), r = A(n, !0), i = {};
				k(() => {
					g(r, D(t).name), i !== (i = D(t).id) && (n.value = (n.__value = i) ?? "");
				}), c(e, n);
			}), f(d);
			var x;
			ae(d);
			var S = E(d, 2), C = (e) => {
				{
					let t = r(() => v()(B.value.type === "nosskey" && !D(U).loaded ? "nosskey.load_media" : "uploadedMedia.refresh")), n = r(() => v()(B.value.type === "nosskey" && !D(U).loaded ? "nosskey.load_media" : "uploadedMedia.refresh")), i = r(() => D(U).loading || !!D(U).deletingId || D(X));
					V(e, {
						shape: "square",
						contentLayout: "icon",
						className: "media-refresh-button",
						get ariaLabel() {
							return D(t);
						},
						get title() {
							return D(n);
						},
						onClick: () => {
							L(J, null), L(G, null), $(), H.controller.load();
						},
						get disabled() {
							return D(i);
						},
						children: (e, t) => {
							var n = ht();
							let r;
							k(() => r = o(n, "", r, { "mask-image": `url("${ge}")` })), c(e, n);
						},
						$$slots: { default: !0 }
					});
				}
			};
			_(S, (e) => {
				D(U) && e(C);
			}), f(l), ee(l, (e) => L(ze, e), () => D(ze));
			var te = E(l, 2), T = (e) => {
				var a = Tt(), s = N(a), l = (e) => {
					var t = gt(), n = w(t), r = A(n, !0), i = E(n, 2), a = A(i, !0), o = E(i, 2), s = A(o, !0);
					f(t), k((e, t, n) => {
						g(r, e), g(a, t), g(s, n);
					}, [
						() => v()("uploadedMedia.nostrBuild.unavailable"),
						() => v()("uploadedMedia.nostrBuild.account"),
						() => v()("uploadedMedia.nostrBuild.deleteFree")
					]), c(e, t);
				};
				_(s, (e) => {
					D(be) && e(l);
				});
				var d = E(s, 2), h = (e) => {
					var t = re(), i = N(t);
					n(i, () => D(Z), (e) => {
						{
							let t = r(() => we.value.displayName || we.value.name || "");
							ot(e, {
								get registration() {
									return D(U).registration;
								},
								get initialUsername() {
									return D(t);
								},
								onOpen: () => H.controller.openRegistration(),
								onCancel: () => H.controller.cancelRegistration(),
								onRegister: Qe,
								onRefresh: async () => {
									let e = D(Z);
									await H.controller.load(), await b(), D(z) && e === D(Z) && D(ze)?.querySelector("button")?.focus({ preventScroll: !0 });
								}
							});
						}
					}), c(e, t);
				};
				_(d, (e) => {
					D(U).registration && e(h);
				});
				var x = E(d, 2), S = (e) => {
					me(e, {
						showLoader: !0,
						text: !0
					});
				};
				_(x, (e) => {
					D(U).loading && !D(U).loaded && (!p.onInitialReady || D(ne)) && e(S);
				});
				var C = E(x, 2), te = (e) => {
					var t = _t(), n = w(t), i = A(n, !0), a = E(n, 2);
					{
						let e = r(() => !!D(U).deletingId || D(X));
						V(a, {
							variant: "primary",
							shape: "rounded",
							className: "nosskey-media-load-button",
							onClick: () => {
								L(J, null), L(G, null), $(), H.controller.load();
							},
							get disabled() {
								return D(e);
							},
							children: (e, t) => {
								u();
								var n = y();
								k((e) => g(n, e), [() => v()("nosskey.load_media_button")]), c(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					f(t), k((e) => g(i, e), [() => v()("nosskey.load_media_hint")]), c(e, t);
				};
				_(C, (e) => {
					B.value.type !== "nosskey" || D(U).loaded || D(U).loading || D(U).error || D(U).registration || e(te);
				});
				var T = E(C, 2), O = (e) => {
					var t = yt(), n = N(t), r = A(n, !0), i = E(n, 2), a = (e) => {
						var t = vt(), n = A(t, !0);
						k((e) => g(n, e), [() => v()("uploadedMedia.moreUnseen")]), c(e, t);
					};
					_(i, (e) => {
						D(U).hasMore && e(a);
					}), k((e) => g(r, e), [() => v()("uploadedMedia.empty")]), c(e, t);
				};
				_(T, (e) => {
					D(U).loaded && D(U).items.length === 0 && e(O);
				});
				var j = E(T, 2);
				m(j, 21, () => D(U).items, (e) => e.id, (e, t) => {
					var n = St();
					let a;
					var s = w(n);
					{
						let e = r(() => D(G) === D(t).id);
						We(s, {
							get item() {
								return D(t);
							},
							get cacheSupported() {
								return D(xe);
							},
							get active() {
								return D(e);
							},
							onOpenImage: (e) => tt(D(t), e),
							onOpenVideo: () => {
								L(G, D(t).id, !0);
							},
							onCloseVideo: () => {
								L(G, null);
							}
						});
					}
					var l = E(s, 2);
					{
						let e = r(() => v()(`${D(t).kind === "video" ? "videoContextMenu" : "imageContextMenu"}.copyUrl`)), n = r(() => v()(`${D(t).kind === "video" ? "videoContextMenu" : "imageContextMenu"}.copyUrl`)), i = r(() => v()(`${D(t).kind === "video" ? "videoContextMenu" : "imageContextMenu"}.copySuccess`)), a = r(() => !D(t).url);
						V(l, {
							variant: "copy",
							shape: "circle",
							contentLayout: "icon",
							className: "media-copy-button",
							get ariaLabel() {
								return D(e);
							},
							get title() {
								return D(n);
							},
							get floatingMessage() {
								return D(i);
							},
							get disabled() {
								return D(a);
							},
							onClick: (e) => et(D(t), e),
							children: (e, t) => {
								var n = ht();
								let r;
								k(() => r = o(n, "", r, { "mask-image": `url("${_e}")` })), c(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					var u = E(l, 2), d = w(u), p = w(d), m = A(p, !0), h = E(p, 2), b = w(h), x = (e) => {
						var n = bt(), r = A(n, !0);
						k((e, t) => {
							R(n, "datetime", e), g(r, t);
						}, [() => (/* @__PURE__ */ new Date(D(t).uploadedAt * 1e3)).toISOString(), () => Je(D(t).uploadedAt)]), c(e, n);
					}, S = (e) => {
						var t = y();
						k((e) => g(t, e), [() => v()("uploadedMedia.unknown")]), c(e, t);
					};
					_(b, (e) => {
						D(t).uploadedAt === void 0 ? e(S, -1) : e(x);
					}), f(h), f(d);
					var C = E(d, 2);
					{
						let e = r(() => D(U).deletingId === D(t).id ? v()("uploadedMedia.deleting") : v()("uploadedMedia.delete")), n = r(() => D(U).deletingId === D(t).id ? v()("uploadedMedia.deleting") : v()("uploadedMedia.delete")), i = r(() => !D(t).deleteId || D(U).loading || !!D(U).deletingId || D(X));
						V(C, {
							shape: "square",
							contentLayout: "icon",
							className: "media-delete-button",
							get ariaLabel() {
								return D(e);
							},
							get title() {
								return D(n);
							},
							get disabled() {
								return D(i);
							},
							onClick: (e) => {
								De = e.currentTarget, L(Te, D(U)?.context?.endpoint ?? null, !0), L(W, D(t), !0);
							},
							children: (e, t) => {
								var n = xt();
								let r;
								k(() => r = o(n, "", r, { "mask-image": `url("${he}")` })), c(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					f(u), f(n), k((e) => {
						R(n, "data-media-kind", D(t).kind), a = i(n, 1, "svelte-hlt8mi", null, a, { "video-active": D(t).kind === "video" && D(G) === D(t).id }), g(m, e);
					}, [() => D(t).size === void 0 ? v()("uploadedMedia.unknown") : qe(D(t).size)]), c(e, n);
				}), f(j), ee(j, (e) => L(Pe, e), () => D(Pe));
				var M = E(j, 2), P = (e) => {
					var i = wt(), a = N(i), o = (e) => {
						var r = re(), i = N(r);
						n(i, () => D(U).items.length, (e) => {
							var n = Ct();
							t(n, () => (e) => {
								let t = D(Z);
								return Ae(D(Fe), e, () => D(Z) === t && Q(!0));
							}), c(e, n);
						}), c(e, r);
					};
					_(a, (e) => {
						D(Ke) && e(o);
					});
					var s = E(a, 2), l = w(s);
					{
						let e = r(() => D(U).loading || !!D(U).deletingId || D(X));
						V(l, {
							className: "media-load-more-button",
							onClick: () => Q(),
							get disabled() {
								return D(e);
							},
							children: (e, t) => {
								u();
								var n = y();
								k((e) => g(n, e), [() => v()("uploadedMedia.loadMore")]), c(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					f(s), c(e, i);
				};
				_(M, (e) => {
					D(U).hasMore && !D(U).needsRefresh && e(P);
				}), c(e, a);
			};
			_(te, (e) => {
				D(U) && e(T);
			}), k((e) => {
				R(d, "aria-label", e), d.disabled = !!D(U)?.deletingId || D(X), x !== (x = H.value.selectedId ?? "") && (d.value = (d.__value = x) ?? "", h(d, x));
			}, [() => v()("uploadedMedia.server")]), e("change", d, (e) => H.controller.select(e.currentTarget.value)), c(a, s);
		};
		_(x, (e) => {
			B.value.isAuthenticated ? H.value.configuring ? e(C, 1) : H.value.configurationError ? e(te, 2) : H.value.destinations.length === 0 ? e(T, 3) : e(O, -1) : e(S);
		}), f(d), f(l), ee(l, (e) => L(Fe, e), () => D(Fe));
		var j = E(l, 2);
		{
			let e = r(() => !D(U)?.loading || !!D(U)?.error), t = r(() => D(U)?.error ? "alert" : "status");
			pe(j, {
				get show() {
					return D(Ge);
				},
				variant: "anchor-bottom-right",
				get anchor() {
					return D(ze);
				},
				anchorRightOffset: 16,
				get showInfoIcon() {
					return D(e);
				},
				get role() {
					return D(t);
				},
				children: (e, t) => {
					var n = At(), r = w(n), i = (e) => {
						var t = kt(), n = N(t), r = (e) => {
							var t = Dt(), n = A(t, !0);
							k((e) => g(n, e), [() => v()(`uploadedMedia.${D(He)}`)]), c(e, t);
						};
						_(n, (e) => {
							D(He) && e(r);
						});
						var i = E(n, 2), a = A(i, !0), o = E(i, 2), s = (e) => {
							var t = Dt(), n = A(t, !0);
							k((e) => g(n, e), [() => v()("uploadedMedia.retryAfter", { values: { time: new Date(D(U).error.retryAt).toLocaleTimeString() } })]), c(e, t);
						};
						_(o, (e) => {
							D(U).error.retryAt && e(s);
						});
						var l = E(o, 2), u = (e) => {
							var t = Ot(), n = A(t, !0);
							k(() => g(n, D(U).error.diagnostic)), c(e, t);
						};
						_(l, (e) => {
							D(U).error.diagnostic && e(u);
						}), k((e) => g(a, e), [() => v()(`uploadedMedia.errors.${D(U).error.code === "invalidResponse" && D(ve) && !D(U).loaded ? "unavailable" : D(U).error.code}`)]), c(e, t);
					}, a = (e) => {
						me(e, {
							showLoader: !0,
							text: !0,
							loaderSize: 30
						});
					}, o = (e) => {
						var t = Dt(), n = A(t, !0);
						k((e) => g(n, e), [() => v()(`uploadedMedia.${D(He)}`)]), c(e, t);
					};
					_(r, (e) => {
						D(U)?.error ? e(i) : D(U)?.loading ? e(a, 1) : D(He) && e(o, 2);
					}), f(n), c(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		var M = E(j, 2);
		n(M, () => D(Y), (e) => {
			{
				let t = r(() => !!D(W)), n = r(() => v()("uploadedMedia.delete")), i = r(() => v()("uploadedMedia.confirmDescription")), a = r(() => v()("uploadedMedia.delete"));
				Ee(e, {
					get open() {
						return D(t);
					},
					onOpenChange: (e) => {
						e || Xe();
					},
					get title() {
						return D(n);
					},
					get description() {
						return D(i);
					},
					get confirmLabel() {
						return D(a);
					},
					onConfirm: Ze,
					onCancel: Xe,
					preventCloseWhileConfirming: !0,
					showConfirmSpinner: !0,
					closeOnConfirm: !1,
					children: (e, t) => {
						var n = re(), r = N(n), i = (e) => {
							var t = Mt(), n = N(t), r = A(n, !0), i = E(n, 2), a = A(i, !0), o = E(i, 2), s = (e) => {
								var t = jt(), n = A(t, !0);
								k(() => g(n, D(W).deleteId.sha256)), c(e, t);
							};
							_(o, (e) => {
								D(W).deleteId && e(s);
							});
							var l = E(o, 2), u = A(l, !0);
							k((e, t) => {
								g(r, e), g(a, D(Te) ?? D(W).serverUrl), g(u, t);
							}, [() => v()(`uploadedMedia.${D(W).kind}`), () => D(W).url ?? v()("uploadedMedia.previewUnavailable")]), c(e, t);
						};
						_(r, (e) => {
							D(W) && e(i);
						}), c(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		});
		var P = E(M, 2);
		{
			let e = r(() => D(je)[D(K)]?.src ?? ""), t = r(() => D(je)[D(K)]?.alt ?? "");
			Oe(P, {
				get src() {
					return D(e);
				},
				get alt() {
					return D(t);
				},
				onClose: $,
				get mediaList() {
					return D(je);
				},
				get currentIndex() {
					return D(K);
				},
				onNavigate: (e) => {
					L(K, e, !0);
				},
				get openingFocusOrigin() {
					return D(Ne);
				},
				get show() {
					return D(q);
				},
				set show(e) {
					L(q, e, !0);
				}
			});
		}
		c(a, s);
	};
	_(it, (e) => {
		D(z) && e(at);
	}), c(s, rt);
	var st = a(nt);
	return C(), st;
}
p(["change"]);
export { Ft as default };
