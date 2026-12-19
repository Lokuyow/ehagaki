import { $ as e, A as t, At as n, B as r, D as i, E as a, Ft as o, It as s, J as c, K as l, M as u, Q as d, R as f, St as p, T as m, U as h, V as g, X as _, Z as v, _t as y, at as b, b as ee, et as x, f as te, g as ne, gt as S, ht as C, it as w, j as T, kt as E, lt as D, mt as O, nt as k, o as A, ot as j, pt as M, q as re, r as N, s as ie, t as ae, ut as P, w as oe, wt as F, x as I, xt as L, yt as R } from "./index-client-BT0G1IZp.js";
import { n as se } from "./appRuntimeEnvironment-COhOGhyf.js";
import { a as z } from "./esm-D0lnBI_d.js";
import { n as ce, r as le, t as ue } from "./uploadOperation-Dz6z8i7n.js";
import { Y as de } from "./create-id-CKC7oW-9.js";
import { p as fe } from "./nosskeyBridge.svelte-CbDnbRd_.js";
import { r as B } from "./authStore.svelte-mgRwc_mX.js";
import { n as pe, t as V } from "./Button-9_UETx-2.js";
import { t as me } from "./LoadingPlaceholder-B958_92K.js";
import { c as H, d as he, h as ge, i as _e, l as U, m as ve, r as ye, s as be, u as xe } from "./resolveCurrentUploadDestination-DI4d_X1Z.js";
import { a as Se } from "./clipboardUtils-kYAPKACk.js";
import { t as W } from "./audioDisplayName-BAvVOb9p.js";
import { t as Ce } from "./inViewportAction.svelte-DIDFjcOl.js";
import { t as we } from "./appAssetUrl-ZSflQC3N.js";
import { Q as Te, dt as Ee, ft as G, mt as De, pt as Oe, r as ke, tt as Ae } from "./App-CJLvP9Ut.js";
import { n as je } from "./listEdgeObserver-CA9yoaAx.js";
function K(e, t, n) {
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
function q(e) {
	let t = new URL(e.currentOrigin), n = K(e.url, e.serverUrl, t.protocol);
	if (!n) return null;
	let r = new URL(`${e.basePath.endsWith("/") ? e.basePath : `${e.basePath}/`}__ehagaki-image/upload-media`, t);
	return r.searchParams.set("url", n), r.searchParams.set("server", e.serverUrl), r.toString();
}
function Me(e) {
	return !e.url || e.cacheSupported === null ? null : e.cacheSupported ? q({
		url: e.url,
		serverUrl: e.serverUrl,
		basePath: e.basePath,
		currentOrigin: e.currentOrigin
	}) : e.url;
}
function Ne() {
	let e = se();
	return e.serviceWorkerEnabled ? e.window?.navigator.serviceWorker?.controller ?? null : null;
}
async function Pe(e, t) {
	let n = await xe(e, t, 1500);
	return n.status === "reply" ? n.data : null;
}
function Fe(e) {
	return typeof e == "object" && !!e;
}
var J = null, Y = null;
async function Ie() {
	let e = Ne();
	return e ? (e === J && Y || (J = e, Y = Pe(e, { type: Oe }).then((e) => Fe(e) && e.version === 1 && e.supported === !0)), await Y) : (J = null, Y = null, !1);
}
async function X(e) {
	if (!e.length) return !0;
	let t = Ne();
	if (!t) return !0;
	let n = [...new Set(e)], r = !0;
	for (let e = 0; e < n.length; e += Ee.maxEntries) {
		let i = await Pe(t, {
			type: G,
			urls: n.slice(e, e + Ee.maxEntries)
		});
		r = Fe(i) && i.version === 1 && i.success === !0 && r;
	}
	return r;
}
var Le = c("<!> <!>", 1), Re = c("<button type=\"button\" class=\"image-open\"><img alt=\"\" referrerpolicy=\"no-referrer\" class=\"svelte-1gq8ela\"/></button>"), ze = c("<div class=\"audio-preview svelte-1gq8ela\"><span class=\"audio-name svelte-1gq8ela\"> </span> <audio controls=\"\" preload=\"none\" class=\"svelte-1gq8ela\"></audio></div>"), Be = c("<span class=\"svg-icon\" aria-hidden=\"true\"></span>"), Ve = c("<video controls=\"\" playsinline=\"\" preload=\"metadata\" class=\"svelte-1gq8ela\"><track kind=\"captions\"/></video> <!>", 3), He = c("<div class=\"video-placeholder svelte-1gq8ela\"><!></div>"), Z = c("<div><!></div>"), Q = {
	hash: "svelte-1gq8ela",
	code: ".preview.svelte-1gq8ela {position:relative;width:100%;min-width:0;aspect-ratio:1;}\n    /* Reserve room for close, copy, delete and native playback controls. */.preview-active.svelte-1gq8ela {min-height:204px;}\n    /* Audio spans the full row, so a short fixed height fits the name, player and overlay. */.preview-audio.svelte-1gq8ela {aspect-ratio:auto;height:172px;}.preview-empty.svelte-1gq8ela {display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;}img.svelte-1gq8ela, video.svelte-1gq8ela {display:block;width:100%;height:100%;}img.svelte-1gq8ela {object-fit:cover;}video.svelte-1gq8ela {position:absolute;inset:0;object-fit:contain;}video.svelte-1gq8ela, .video-placeholder.svelte-1gq8ela {background:#181818;}.video-placeholder.svelte-1gq8ela {width:100%;height:100%;display:grid;place-items:center;}.preview.svelte-1gq8ela button.image-open {display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:none;margin:0;padding:0;border:0;background:transparent;cursor:pointer;}.preview.svelte-1gq8ela button.media-video-button {padding:0;width:44px;height:44px;min-width:44px;color:white;}.preview.svelte-1gq8ela button.media-video-button:hover:not(:disabled) .svg-icon {background-color:white;}.preview.svelte-1gq8ela button.video-close {position:absolute;top:4px;right:4px;}.preview.svelte-1gq8ela button.video-open {width:56px;height:56px;}\n    /* Keep the name clear of the copy button and the player clear of the metadata overlay. */.audio-preview.svelte-1gq8ela {position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:52px 8px 64px;box-sizing:border-box;background:#181818;color:white;}.audio-name.svelte-1gq8ela {position:absolute;top:8px;left:8px;right:52px;font-size:.75rem;line-height:1.4;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}audio.svelte-1gq8ela {display:block;width:100%;min-width:0;}"
};
function Ue(t, r) {
	n(r, !0), u(t, Q);
	let c = () => ie(de, "$_", d), [d, f] = A(), p = we("icons/play_arrow_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), m = L(!1), _ = L(!1), y = L(void 0), b = F(() => Me({
		url: r.item.url,
		serverUrl: r.item.serverUrl,
		cacheSupported: r.cacheSupported,
		basePath: "./",
		currentOrigin: window.location.origin
	}));
	function ee(e) {
		return { destroy() {
			e.pause(), e.removeAttribute("src"), e.load();
		} };
	}
	async function ne() {
		R(_, !0), r.item.url && r.cacheSupported && await X([r.item.url]);
	}
	ae(() => {
		w(y)?.pause();
	});
	var j = Z();
	let N;
	var P = M(j), oe = (e) => {
		{
			let t = F(() => c()("uploadedMedia.previewUnavailable"));
			me(e, { get text() {
				return w(t);
			} });
		}
	}, se = (t) => {
		var n = re(), i = O(n), a = (e) => {
			var t = Le(), n = O(t);
			{
				let e = F(() => c()("uploadedMedia.previewUnavailable"));
				me(n, { get text() {
					return w(e);
				} });
			}
			var r = S(n, 2);
			V(r, {
				onClick: () => {
					R(_, !1);
				},
				children: (e, t) => {
					o();
					var n = v();
					D((e) => h(n, e), [() => c()("uploadedMedia.retry")]), l(e, n);
				},
				$$slots: { default: !0 }
			}), l(e, t);
		}, s = (t) => {
			var n = Re(), i = C(n);
			D((e) => {
				I(n, "aria-label", e), I(i, "src", w(b));
			}, [() => c()("uploadedMedia.openImage")]), e("click", n, (e) => {
				e.currentTarget instanceof HTMLElement && r.onOpenImage?.(e.currentTarget);
			}), x("error", i, ne), k(i), l(t, n);
		};
		g(i, (e) => {
			w(_) ? e(a) : w(m) && r.cacheSupported !== null && w(b) && e(s, 1);
		}), l(t, n);
	}, z = (e) => {
		var t = ze(), n = M(t), i = C(n, !0), a = S(n, 2);
		s(t), D((e, t) => {
			h(i, e), I(a, "src", r.item.url), I(a, "aria-label", t);
		}, [() => W(r.item.url), () => W(r.item.url)]), l(e, t);
	}, ce = (e) => {
		var t = Ve(), n = O(t);
		te(n, (e) => R(y, e), () => w(y)), T(n, (e) => ee?.(e));
		var i = S(n, 2);
		{
			let e = F(() => c()("uploadedMedia.closeVideo")), t = F(() => c()("uploadedMedia.closeVideo"));
			V(i, {
				variant: "close",
				shape: "circle",
				contentLayout: "icon",
				className: "media-video-button video-close",
				get ariaLabel() {
					return w(e);
				},
				get title() {
					return w(t);
				},
				get onClick() {
					return r.onCloseVideo;
				},
				children: (e, t) => {
					var n = Be();
					l(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		D(() => I(n, "src", r.item.url)), x("ended", n, function(...e) {
			r.onCloseVideo?.apply(this, e);
		}), l(e, t);
	}, le = (e) => {
		var t = He(), n = M(t);
		{
			let e = F(() => c()("uploadedMedia.openVideo")), t = F(() => c()("uploadedMedia.openVideo"));
			V(n, {
				variant: "close",
				shape: "circle",
				contentLayout: "icon",
				className: "media-video-button video-open",
				get ariaLabel() {
					return w(e);
				},
				get title() {
					return w(t);
				},
				get onClick() {
					return r.onOpenVideo;
				},
				children: (e, t) => {
					var n = Be();
					let r;
					D(() => r = a(n, "", r, { "mask-image": `url("${p}")` })), l(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		s(t), l(e, t);
	};
	g(P, (e) => {
		r.item.url ? r.item.kind === "image" ? e(se, 1) : r.item.kind === "audio" ? e(z, 2) : r.active ? e(ce, 3) : e(le, -1) : e(oe);
	}), s(j), T(j, (e, t) => Ce?.(e, t), () => ({
		enabled: !0,
		rootMargin: "200px",
		onEnterView: () => {
			R(m, !0);
		}
	})), D(() => N = i(j, 1, "preview svelte-1gq8ela", null, N, {
		"preview-active": r.item.kind === "video" && r.active,
		"preview-audio": r.item.kind === "audio",
		"preview-empty": !r.item.url || r.item.kind === "image" && (w(_) || !w(m) || r.cacheSupported === null)
	})), l(t, j), E(), f();
}
d(["click"]);
var $ = class extends Error {
	code;
	constructor(e) {
		super(e), this.code = e;
	}
}, We = [{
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
	let t = We.find((t) => t.mediaUrls.includes(Ge(e.serverUrl)) && (!e.resolvedUploadUrl || t.mediaUrls.includes(Ge(e.resolvedUploadUrl))) && (!e.nip96ServerUrl || t.discoveryUrls.includes(Ge(e.nip96ServerUrl))));
	return t ? {
		domain: t.domain,
		origin: t.origin,
		registrationUrl: `${t.origin}/register`,
		termsUrl: `${t.origin}/api/v2/tos`
	} : null;
}
function qe(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Je(e) {
	e.assertSession(), le(e.signal);
	let t = Ke(e.destination);
	if (!t) throw new $("serverError");
	return t;
}
async function Ye(e, t, n) {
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
async function Xe(e) {
	let t = Je(e), { response: n, data: r } = await Ye(e, `${t.origin}/api/v2/domains`, { method: "GET" });
	if (!n.ok || !qe(r) || !qe(r.availableDomains)) return null;
	let i = r.availableDomains[t.domain];
	if (!qe(i) || i.requireinvite !== !1 || i.requirepayment !== !1 || i.maxsatoshi !== 0) return null;
	let a = i.minUsernameLength, o = i.maxUsernameLength;
	return typeof a != "number" || typeof o != "number" || !Number.isSafeInteger(a) || !Number.isSafeInteger(o) || a < 1 || o < a ? null : {
		minLength: a,
		maxLength: o
	};
}
function Ze(e, t) {
	return /^[a-zA-Z0-9_-]+$/.test(e) && e.length >= t.minLength && e.length <= t.maxLength;
}
async function Qe(e, t, n, r) {
	let i = Je(e);
	if (!Ze(t, n)) throw new $("invalidUsername");
	let a = `${i.origin}/api/v2/register`, o = {
		pubkey: e.expectedPubkey,
		username: t,
		domain: i.domain
	}, s;
	try {
		if (s = await ue(e.authService.buildAuthHeader(a, "POST", o), e.signal), e.assertSession(), !s) throw Error();
	} catch {
		throw le(e.signal), new $("authentication");
	}
	let c;
	try {
		e.assertSession(), r(), c = await Ye(e, a, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: s
			},
			body: JSON.stringify(o)
		});
	} catch {
		throw le(e.signal), new $("unknownRegistration");
	}
	let { response: l, data: u } = c;
	if ([
		400,
		401,
		422
	].includes(l.status) && qe(u) && u.status === "error" && u.message === "Invalid username format") throw new $("invalidUsername");
	if (qe(u) && u.status === "error" && l.status === 406) {
		if (u.message === "Username already registered") throw new $("usernameTaken");
		if (u.message === "Pubkey already registered") return "alreadyRegistered";
	}
	if (l.status === 429) throw new $("rateLimited");
	if (l.status === 401 || l.status === 403) return "external";
	if (!l.ok || !qe(u) || u.status !== "success") throw new $("unknownRegistration");
	if (u.otc === !0 || typeof u.payment_request == "string" && u.payment_request !== "" || typeof u.satoshi == "number" && u.satoshi > 0) return "external";
	if (u.otc !== !1 || u.payment_request !== "" || u.satoshi !== 0) throw new $("unknownRegistration");
	return "registered";
}
var $e = c("<p class=\"svelte-1fagx79\"> </p> <div><!></div>", 1), et = c("<!> <!>", 1), tt = c("<p role=\"status\" class=\"svelte-1fagx79\"> </p> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a> <!>", 1), nt = c("<p role=\"alert\" class=\"svelte-1fagx79\"> </p> <!> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a>", 1), rt = c("<p role=\"alert\" class=\"svelte-1fagx79\"> </p>"), it = c("<form class=\"svelte-1fagx79\"><label> </label> <input autocomplete=\"off\" autocapitalize=\"none\" required=\"\" class=\"svelte-1fagx79\"/> <p class=\"svelte-1fagx79\"> </p> <p class=\"svelte-1fagx79\"> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a></p> <!> <div class=\"actions svelte-1fagx79\"><!> <!></div></form>"), at = c("<p class=\"target svelte-1fagx79\"> </p> <!>", 1), ot = c("<section class=\"registration svelte-1fagx79\"><!></section>"), st = {
	hash: "svelte-1fagx79",
	code: ".registration.svelte-1fagx79 {margin:8px 12px;padding:12px;border:1px solid var(--border);border-radius:6px;min-width:0;overflow-wrap:anywhere;}form.svelte-1fagx79, .registration.svelte-1fagx79 {display:flex;flex-direction:column;gap:8px;}p.svelte-1fagx79 {margin:0;}.target.svelte-1fagx79 {font-weight:bold;}input.svelte-1fagx79 {box-sizing:border-box;width:100%;min-width:0;padding:8px;min-height:44px;font:inherit;color:var(--text);background:var(--dialog-bg);border:1px solid var(--border);border-radius:4px;}.actions.svelte-1fagx79 {display:flex;flex-wrap:wrap;gap:8px;}"
};
function ct(e, t) {
	let r = _();
	n(t, !0), u(e, st);
	let i = () => ie(de, "$_", a), [a, c] = A(), d = L(""), f = L(""), p = L(void 0), m = L(void 0), y = F(() => t.registration.phase === "submitting"), T = F(() => !!t.registration.policy && Ze(w(d), t.registration.policy)), k = F(() => t.registration.error && (!["usernameTaken", "invalidUsername"].includes(t.registration.error) || w(d) === w(f)) ? t.registration.error : null);
	function j() {
		R(d, t.initialUsername.trim(), !0), R(f, ""), t.onOpen();
	}
	function re() {
		t.onCancel(), b().then(() => w(m)?.querySelector("button")?.focus({ preventScroll: !0 }));
	}
	P(() => {
		t.registration.phase === "ready" && b().then(() => w(p)?.focus({ preventScroll: !0 }));
	});
	var N = ot(), ae = M(N), oe = (e) => {
		var t = $e(), n = O(t), r = C(n, !0), a = S(n, 2), c = M(a);
		V(c, {
			onClick: j,
			children: (e, t) => {
				o();
				var n = v();
				D((e) => h(n, e), [() => i()("uploadedMedia.registration.open")]), l(e, n);
			},
			$$slots: { default: !0 }
		}), s(a), D((e) => h(r, e), [() => i()("uploadedMedia.registration.offer")]), l(e, t);
	}, se = (e) => {
		var n = at(), a = O(n), c = C(a, !0), u = S(a, 2), m = (e) => {
			var t = et(), n = O(t);
			me(n, {
				showLoader: !0,
				text: !0
			});
			var r = S(n, 2);
			V(r, {
				onClick: re,
				children: (e, t) => {
					o();
					var n = v();
					D((e) => h(n, e), [() => i()("common.cancel")]), l(e, n);
				},
				$$slots: { default: !0 }
			}), l(e, t);
		}, _ = (e) => {
			var n = tt(), r = O(n), a = C(r, !0), s = S(r, 2), c = C(s, !0), u = S(s, 2);
			V(u, {
				onClick: () => t.onRefresh(),
				children: (e, t) => {
					o();
					var n = v();
					D((e) => h(n, e), [() => i()("uploadedMedia.refresh")]), l(e, n);
				},
				$$slots: { default: !0 }
			}), D((e, n) => {
				h(a, e), I(s, "href", t.registration.target.registrationUrl), h(c, n);
			}, [() => i()("uploadedMedia.registration.external"), () => i()("uploadedMedia.registration.official")]), l(e, n);
		}, b = (e) => {
			var n = nt(), r = O(n), a = C(r, !0), s = S(r, 2);
			V(s, {
				onClick: () => t.onRefresh(),
				children: (e, t) => {
					o();
					var n = v();
					D((e) => h(n, e), [() => i()("uploadedMedia.refresh")]), l(e, n);
				},
				$$slots: { default: !0 }
			});
			var c = S(s, 2), u = C(c, !0);
			D((e, n) => {
				h(a, e), I(c, "href", t.registration.target.registrationUrl), h(u, n);
			}, [() => i()("uploadedMedia.registration.errors.unknownRegistration"), () => i()("uploadedMedia.registration.official")]), l(e, n);
		}, E = (e) => {
			var n = it(), a = M(n), c = C(a, !0), u = S(a, 2);
			ee(u), I(u, "spellcheck", !1), te(u, (e) => R(p, e), () => w(p));
			var m = S(u, 2), _ = C(m, !0), b = S(m, 2), E = M(b), O = S(E), A = C(O, !0);
			s(b);
			var j = S(b, 2), N = (e) => {
				var t = rt(), n = C(t, !0);
				D((e) => {
					I(t, "id", `${r}-error`), h(n, e);
				}, [() => i()(`uploadedMedia.registration.errors.${w(k)}`)]), l(e, t);
			};
			g(j, (e) => {
				w(k) && e(N);
			});
			var ie = S(j, 2), ae = M(ie);
			{
				let e = F(() => !w(T) || w(y));
				V(ae, {
					type: "submit",
					get disabled() {
						return w(e);
					},
					children: (e, t) => {
						o();
						var n = v();
						D((e) => h(n, e), [() => i()(w(y) ? "uploadedMedia.registration.submitting" : "uploadedMedia.registration.submit")]), l(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			var P = S(ae, 2);
			V(P, {
				onClick: re,
				children: (e, t) => {
					o();
					var n = v();
					D((e) => h(n, e), [() => i()("common.cancel")]), l(e, n);
				},
				$$slots: { default: !0 }
			}), s(ie), s(n), D((e, i, o, s, l) => {
				I(n, "aria-busy", w(y)), I(a, "for", r), h(c, e), I(u, "id", r), u.disabled = w(y), I(u, "aria-describedby", `${r}-help${w(k) ? ` ${r}-error` : ""}`), I(u, "aria-invalid", i), I(m, "id", `${r}-help`), h(_, o), h(E, `${s ?? ""} `), I(O, "href", t.registration.target.termsUrl), h(A, l);
			}, [
				() => i()("uploadedMedia.registration.username"),
				() => !w(T) || !!w(k) && ["invalidUsername", "usernameTaken"].includes(w(k)),
				() => i()("uploadedMedia.registration.usernameHelp", { values: {
					min: t.registration.policy.minLength,
					max: t.registration.policy.maxLength
				} }),
				() => i()("uploadedMedia.registration.agreement"),
				() => i()("uploadedMedia.registration.terms")
			]), x("submit", n, (e) => {
				e.preventDefault(), w(T) && !w(y) && (R(f, w(d), !0), t.onRegister(w(d)));
			}), ne(u, () => w(d), (e) => R(d, e)), l(e, n);
		};
		g(u, (e) => {
			t.registration.phase === "loading" ? e(m) : t.registration.phase === "external" ? e(_, 1) : t.registration.phase === "unknown" ? e(b, 2) : e(E, -1);
		}), D(() => h(c, t.registration.target.domain)), l(e, n);
	};
	g(ae, (e) => {
		t.registration.phase === "offer" ? e(oe) : e(se, -1);
	}), s(N), te(N, (e) => R(m, e), () => w(m)), D((e) => I(N, "aria-label", e), [() => i()("uploadedMedia.registration.title")]), l(e, N), E(), c();
}
var lt = () => ({
	destinations: [],
	selectedId: null,
	current: null
});
function ut(e) {
	return [
		e.protocol,
		e.serverUrl,
		e.resolvedUploadUrl,
		e.nip96ServerUrl,
		e.nip96UrlMode
	].join("\n");
}
function dt(e) {
	e.localSnapshot = null, e.nextPage = null, e.needsRefresh = !0;
}
var ft = class {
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
		for (let e of this.states.values()) e.abort?.abort(), e.generation++, e.deletingId && e.deleteDispatched && (e.error = new U("unknownDelete"), dt(e)), e.loading = !1, e.deletingId = null, e.deleteDispatched = !1, this.stopRegistration(e);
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
			t && ut(t.destination) === ut(e) ? t.destination = e : (t?.abort?.abort(), this.states.set(e.id, {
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
				e?.abort?.abort(), e && (e.deletingId && e.deleteDispatched && (e.error = new U("unknownDelete"), dt(e)), e.generation++, e.loading = !1, e.deletingId = null, e.deleteDispatched = !1, this.stopRegistration(e));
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
				t.error = null, t.items.push(...t.localSnapshot.splice(0, 24)), this.emit();
			} else (!e || !t.loaded || t.needsRefresh || t.nextPage) && (e = e && !t.needsRefresh && !!t.nextPage, !e && t.localSnapshot !== null && dt(t), e || (t.notice = null), t.registration = null, await this.loadPage(t, e));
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
			}), e.error.code === "unavailable" && (e.support = "unavailable"), e.error.code === "invalidResponse" && dt(e);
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
			let n = await Xe(t.params);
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
			let i = await Qe(n.params, e, r, () => {
				n.params.assertSession(), t.registrationDispatched = !0;
			});
			if (!n.current()) return;
			if (t.registrationDispatched = !1, i === "external") t.registration = {
				...t.registration,
				phase: "external"
			};
			else {
				let e = t.registration.target;
				t.registration = null, dt(t), this.autoLoadEnabled && await this.loadPage(t, !1, n), n.current() && t.registration && (t.registration = {
					target: e,
					phase: "external",
					policy: null,
					error: null
				});
			}
		} catch (e) {
			if (!n.current()) return;
			let r = e instanceof $ ? e.code : "serverError";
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
			}), r.current() && (t.deleteDispatched = !1, t.items = t.items.filter((e) => e.deleteId?.sha256 !== i), dt(t), t.notice = "deleted", this.emit()), a.length) {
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
			return r.current() && (t.error = H(e), t.error.code === "unknownDelete" && dt(t)), !1;
		} finally {
			r.current() && (t.deletingId = null, t.deleteDispatched = !1, this.emit());
		}
	}
};
function pt() {
	let e = L(y(lt()));
	return {
		get value() {
			return w(e);
		},
		controller: new ft({
			loadDestinations: (e) => he.getAll(e),
			evictImages: X,
			onChange: (t) => {
				R(e, t, !0);
			}
		})
	};
}
var mt = c("<p class=\"media-status svelte-hlt8mi\" role=\"status\"> </p>"), ht = c("<p class=\"media-status svelte-hlt8mi\" role=\"alert\"> </p> <!>", 1), gt = c("<option class=\"svelte-hlt8mi\"> </option>"), _t = c("<span class=\"svg-icon\" aria-hidden=\"true\"></span>"), vt = c("<div class=\"media-status nostr-build-help svelte-hlt8mi\" role=\"status\"><p class=\"svelte-hlt8mi\"> </p> <a href=\"https://account.nostr.build/\" target=\"_blank\" rel=\"noopener noreferrer\" tabindex=\"0\" class=\"svelte-hlt8mi\"> </a> <a href=\"https://nostr.build/delete/\" target=\"_blank\" rel=\"noopener noreferrer\" tabindex=\"0\" class=\"svelte-hlt8mi\"> </a></div>"), yt = c("<div class=\"nosskey-media-start svelte-hlt8mi\"><p class=\"media-status svelte-hlt8mi\"> </p> <!></div>"), bt = c("<p class=\"media-status svelte-hlt8mi\"> </p>"), xt = c("<p class=\"media-status svelte-hlt8mi\"> </p> <!>", 1), St = c("<time> </time>"), Ct = c("<span class=\"svg-icon media-delete-icon svelte-hlt8mi\" aria-hidden=\"true\"></span>"), wt = c("<article><!> <!> <div class=\"media-overlay svelte-hlt8mi\"><div class=\"media-metadata svelte-hlt8mi\"><span> </span> <span><!></span></div> <!></div></article>"), Tt = c("<div class=\"media-load-sentinel svelte-hlt8mi\" aria-hidden=\"true\"></div>"), Et = c("<!> <div class=\"list-end-actions svelte-hlt8mi\"><!></div>", 1), Dt = c("<!> <!> <!> <!> <!> <div class=\"media-list svelte-hlt8mi\" tabindex=\"-1\"></div> <!>", 1), Ot = c("<div class=\"media-toolbar svelte-hlt8mi\"><select class=\"media-server-select svelte-hlt8mi\"></select> <!></div> <!>", 1), kt = c("<p class=\"svelte-hlt8mi\"> </p>"), At = c("<p class=\"diagnostic svelte-hlt8mi\"> </p>"), jt = c("<!> <p class=\"svelte-hlt8mi\"> </p> <!> <!>", 1), Mt = c("<div class=\"media-feedback svelte-hlt8mi\"><!></div>"), Nt = c("<p class=\"server-url svelte-hlt8mi\"> </p>"), Pt = c("<p class=\"svelte-hlt8mi\"> </p> <p class=\"server-url svelte-hlt8mi\"> </p> <!> <p class=\"server-url svelte-hlt8mi\"> </p>", 1), Ft = c("<div class=\"uploaded-media-dialog uploaded-media-content svelte-hlt8mi\"><div class=\"media-management svelte-hlt8mi\"><!></div></div> <!> <!> <!>", 1), It = {
	hash: "svelte-hlt8mi",
	code: ".uploaded-media-content.svelte-hlt8mi {background:var(--dialog-bg);flex:1;min-height:0;overflow:auto;width:100%;}.media-management.svelte-hlt8mi {flex:none;width:100%;min-width:0;display:flex;flex-direction:column;}.uploaded-media-dialog button {height:auto;min-height:44px;max-width:100%;padding:8px 12px;}.uploaded-media-dialog button.image-open {display:block;width:100%;height:100%;min-height:0;max-width:none;margin:0;padding:0;border:none;background:transparent;cursor:pointer;}p.svelte-hlt8mi {margin:0;}.media-toolbar.svelte-hlt8mi {display:grid;grid-template-columns:minmax(0, 1fr) 44px;gap:4px;padding:8px;}.media-status.svelte-hlt8mi {margin:8px 12px;}.nosskey-media-start.svelte-hlt8mi {display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 12px;text-align:center;}.nosskey-media-start.svelte-hlt8mi .media-status:where(.svelte-hlt8mi) {margin:0;}.uploaded-media-dialog button.nosskey-media-load-button {min-width:160px;min-height:44px;}.nostr-build-help.svelte-hlt8mi {display:flex;flex-direction:column;gap:4px;min-width:0;padding:12px;border:1px solid var(--border);border-radius:6px;overflow-wrap:anywhere;}.nostr-build-help.svelte-hlt8mi a:where(.svelte-hlt8mi) {display:flex;align-items:center;align-self:flex-start;min-height:44px;max-width:100%;}.media-feedback.svelte-hlt8mi {overflow-wrap:anywhere;}.media-server-select.svelte-hlt8mi {width:100%;min-width:0;min-height:44px;max-width:100%;padding:8px 32px 8px 10px;border:1px solid var(--border);border-radius:6px;background:var(--dialog-bg);color:var(--text);font:inherit;}.media-server-select.svelte-hlt8mi option:where(.svelte-hlt8mi) {background:var(--dialog-bg);color:var(--text);}.list-end-actions.svelte-hlt8mi {display:flex;width:100%;padding:10px;box-sizing:border-box;}.uploaded-media-dialog button.media-load-more-button {width:100%;}.media-load-sentinel.svelte-hlt8mi {height:1px;}.uploaded-media-dialog button.media-refresh-button {width:44px;height:44px;padding:0;background:transparent;border:none;}.uploaded-media-dialog button.media-delete-button {flex:none;padding:0;background:transparent;border:none;color:white;--text: white;width:44px;min-width:44px;max-width:44px;height:44px;min-height:44px;max-height:44px;}.uploaded-media-dialog button.media-delete-button:hover:not(:disabled) {background:rgb(255 255 255 / 15%);color:white;}.uploaded-media-dialog button.media-delete-button:hover:not(:disabled) .svg-icon {background-color:white;}.uploaded-media-dialog button.media-delete-button:focus-visible {outline:2px solid white;outline-offset:-2px;}.media-delete-icon.svelte-hlt8mi {width:24px;height:24px;--svg: currentColor;}.server-url.svelte-hlt8mi, .diagnostic.svelte-hlt8mi {overflow-wrap:anywhere;font-size:.875rem;}\n    /* Full-row audio cards would otherwise leave a one-cell hole; let later tiles backfill it. */.media-list.svelte-hlt8mi {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));grid-auto-flow:row dense;gap:2px;}article.svelte-hlt8mi {position:relative;min-width:0;align-self:start;}article[data-media-kind=\"audio\"].svelte-hlt8mi {grid-column:1 / -1;}.uploaded-media-dialog button.media-copy-button {position:absolute;top:4px;right:4px;z-index:1;width:44px;min-width:44px;height:44px;min-height:44px;padding:0;color:white;--text: white;}.uploaded-media-dialog button.media-copy-button:hover:not(:disabled) .svg-icon {background-color:white;}.video-active.svelte-hlt8mi button.media-copy-button {top:52px;}.media-overlay.svelte-hlt8mi {position:absolute;inset:auto 0 0;display:flex;align-items:flex-end;justify-content:space-between;gap:4px;padding:16px 4px 4px 8px;color:white;background:linear-gradient(transparent, rgb(0 0 0 / 70%));pointer-events:none;}.media-metadata.svelte-hlt8mi {min-width:0;align-self:center;display:flex;flex-direction:column;font-size:.6875rem;line-height:1.5;overflow-wrap:anywhere;text-shadow:0 1px 2px rgb(0 0 0 / 70%);}.media-overlay.svelte-hlt8mi button {pointer-events:auto;}\n    /* Keep native video playback controls available beneath the overlay. */.video-active.svelte-hlt8mi .media-overlay:where(.svelte-hlt8mi) {bottom:56px;}"
};
function Lt(c, d) {
	n(d, !0), u(c, It);
	let _ = () => ie(de, "$_", ee), [ee, x] = A(), ne = N(d, "onBusyChange", 3, () => void 0), T = L(!1), k = L(!1), se = L(!1), z = F(() => d.show && !w(se));
	function ce() {
		R(se, !1), H.controller.activate();
	}
	function le() {
		w(U)?.loading && R(J, null), R(se, !0), Y++, p(X), R(W, null), R(G, null), w(Fe)?.querySelectorAll("audio").forEach((e) => e.pause()), R(ze, !0), Qe(), H.controller.suspend();
	}
	function ue() {
		return H.controller.busy;
	}
	function fe() {
		return w(q);
	}
	let H = pt(), he = we("icons/delete_forever_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), ge = we("icons/refresh_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), _e = we("icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), U = F(() => H.value.current), ve = F(() => !!w(U) && /^https?:\/\/nostpic\.com(?::\d+)?(?:\/|$)/i.test(w(U).destination.serverUrl));
	function ye(e) {
		try {
			let t = new URL(e);
			return t.origin === "https://nostr.build" && !t.username && !t.password && !t.search && !t.hash && ["/", "/api/v2/nip96/upload"].includes(t.pathname.replace(/\/$/, "") || "/");
		} catch {
			return !1;
		}
	}
	let be = F(() => w(U)?.destination.protocol === "nip96" && ye(w(U).destination.serverUrl) && w(U).error?.code === "unavailable" && w(U).error.status === 405), xe = L(null), W = L(null), Ce = L(null), Ee = null, G = L(null), Oe = L(y([])), K = L(-1), q = L(!1), Ne = L(null), Pe = L(void 0), Fe = L(null), J = L(null), Y = 0, X = L(0), Le = null, Re = L(null), ze = L(!1), Be = null, Ve = F(() => w(U)?.notice ?? null), He = F(() => !!w(U)?.deletingId), Z = F(() => w(U)?.registration?.phase === "submitting"), Q = F(() => [
		B.value.pubkey,
		w(U)?.destination.id,
		w(U)?.destination.protocol,
		w(U)?.destination.serverUrl,
		w(U)?.destination.resolvedUploadUrl,
		w(U)?.destination.nip96ServerUrl,
		w(U)?.destination.nip96UrlMode
	].join("\n")), $ = F(() => w(z) && !w(W) && !w(He) && !w(be) && !!(w(U)?.error && !w(U).registration || w(U)?.loading && w(U).loaded || w(Ve) && !w(ze))), We = F(() => w(z) && B.value.isAuthenticated && w(U)?.loaded && w(U).items.length > 0 && w(U).hasMore && !w(U).loading && !w(U).error && !w(U).needsRefresh && !w(He) && !w(Z) && !w(W) && !w(q) && (w(J)?.owner !== w(Q) || w(J).itemCount !== w(U).items.length));
	function Ge(e = !1) {
		let t = w(U);
		return !w(z) || !t?.hasMore || t.loading || t.needsRefresh || w(He) || w(Z) || e && !w(We) ? !1 : (R(J, {
			owner: w(Q),
			itemCount: t.items.length
		}), H.controller.load(!0), !0);
	}
	P(() => {
		let e = w(Ve), t = w(He), n = w(Q), r = Be !== null && Be !== n;
		Be = n;
		let i = r || !j(() => w(z));
		if (R(ze, i, !0), !e || t || i) return;
		let a = setTimeout(() => {
			R(ze, !0);
		}, 3500);
		return () => clearTimeout(a);
	}), P(() => {
		let e = d.show;
		j(() => e ? ce() : le());
	});
	function Ke(e) {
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
	function qe(e) {
		return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(void 0, {
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit"
		});
	}
	function Je() {
		p(X), Le = null, R(J, null), R(W, null), R(G, null), Qe(), H.controller.invalidate();
	}
	P(() => {
		let e = w(z), t = B.value, n = ke.value.destinations;
		j(() => {
			if (!e) return;
			H.controller.activate();
			let r = t.isAuthenticated ? t.pubkey : null;
			n.length ? H.controller.configure(r, n) : H.controller.configureSaved(r), R(T, !0);
		});
	}), P(() => {
		w(z) && !w(k) && d.onInitialReady && w(T) && !H.value.configuring && (!B.value.isAuthenticated || H.value.configurationError || H.value.destinations.length === 0 || B.value.type === "nosskey" || w(U)?.loaded || w(U)?.items.length || w(U)?.error) && (R(k, !0), d.onInitialReady());
	}), P(() => {
		if (!w(z) || w(xe) !== null) return;
		let e = ++Y;
		Ie().then((t) => {
			e === Y && R(xe, t, !0);
		});
	}), P(() => {
		let e = H.value.selectedId, t = `${B.value.pubkey}\n${e}\n${w(U)?.destination.protocol}\n${w(U)?.destination.serverUrl}\n${w(U)?.context?.endpoint}`;
		j(() => {
			t !== Le && (Le = t, p(X), R(W, null), R(G, null), Qe());
		});
	}), P(() => {
		let e = w(U);
		j(() => {
			w(W) && (e?.destination.serverUrl !== w(W).serverUrl || e?.context?.endpoint !== w(Ce) || !e.deletingId && !e.items.some((e) => e.id === w(W)?.id)) && R(W, null), w(G) && !e?.items.some((e) => e.id === w(G)) && R(G, null);
			let t = w(Oe)[w(K)]?.id;
			w(q) && t && !e?.items.some((e) => e.id === t && e.kind === "image") && Qe();
		});
	}), P(() => {
		ne()(!!w(U)?.deletingId || w(Z));
	}), ae(() => {
		Y++, Je();
	});
	function Ye() {
		let e = w(X), t = Ee;
		R(W, null), b().then(() => e === w(X) && t?.isConnected && t.focus({ preventScroll: !0 }));
	}
	async function Xe() {
		let e = w(W), t = w(X), n = Ee;
		!e || w(U)?.destination.serverUrl !== e.serverUrl || w(U).context?.endpoint !== w(Ce) || !w(U).items.some((t) => t.id === e.id && t.deleteId?.sha256 === e.deleteId?.sha256) ? Ye() : (await H.controller.delete(e.id), t === w(X) && (R(W, null), await b(), t === w(X) && (n?.isConnected ? n.focus({ preventScroll: !0 }) : w(Pe)?.focus({ preventScroll: !0 }))));
	}
	async function Ze(e) {
		let t = w(Q);
		await H.controller.register(e), await b(), w(z) && t === w(Q) && !w(U)?.registration && w(Pe)?.focus({ preventScroll: !0 });
	}
	function Qe() {
		R(q, !1), R(Oe, [], !0), R(K, -1), R(Ne, null);
	}
	function $e(e) {
		return Me({
			url: e.url,
			serverUrl: e.serverUrl,
			cacheSupported: w(xe),
			basePath: "./",
			currentOrigin: window.location.origin
		});
	}
	function et(e, t) {
		return t.stopPropagation(), e.url ? Se(e.url, "URL", navigator, window) : !1;
	}
	function tt(e, t) {
		let n = (w(U)?.items ?? []).flatMap((e) => {
			if (e.kind !== "image") return [];
			let t = $e(e);
			return t ? [{
				id: e.id,
				src: t,
				alt: _()("uploadedMedia.image"),
				type: "image"
			}] : [];
		}), r = n.findIndex((t) => t.id === e.id);
		r < 0 || (R(Oe, n, !0), R(K, r, !0), R(Ne, t, !0), R(q, !0));
	}
	var nt = {
		activate: ce,
		suspend: le,
		isBusy: ue,
		isFullscreen: fe,
		invalidateSession: Je
	}, rt = re(), it = O(rt), at = (n) => {
		var c = Ft(), u = O(c), p = M(u), y = M(p), ee = (e) => {
			var t = mt(), n = C(t, !0);
			D((e) => h(n, e), [() => _()("uploadedMedia.errors.authentication")]), l(e, t);
		}, x = (e) => {
			me(e, {
				showLoader: !0,
				text: !0
			});
		}, ne = (e) => {
			var t = ht(), n = O(t), r = C(n, !0), i = S(n, 2);
			V(i, {
				onClick: () => H.controller.configureSaved(B.value.pubkey),
				children: (e, t) => {
					o();
					var n = v();
					D((e) => h(n, e), [() => _()("uploadedMedia.refresh")]), l(e, n);
				},
				$$slots: { default: !0 }
			}), D((e) => h(r, e), [() => _()("uploadedMedia.errors.invalidDestination")]), l(e, t);
		}, T = (e) => {
			var t = mt(), n = C(t, !0);
			D((e) => h(n, e), [() => _()("uploadedMedia.noServers")]), l(e, t);
		}, E = (n) => {
			var c = Ot(), u = O(c), p = M(u);
			f(p, 21, () => H.value.destinations, (e) => e.id, (e, t) => {
				var n = gt(), r = C(n, !0), i = {};
				D(() => {
					h(r, w(t).name), i !== (i = w(t).id) && (n.value = (n.__value = i) ?? "");
				}), l(e, n);
			}), s(p);
			var y;
			oe(p);
			var ee = S(p, 2), x = (e) => {
				{
					let t = F(() => _()(B.value.type === "nosskey" && !w(U).loaded ? "nosskey.load_media" : "uploadedMedia.refresh")), n = F(() => _()(B.value.type === "nosskey" && !w(U).loaded ? "nosskey.load_media" : "uploadedMedia.refresh")), r = F(() => w(U).loading || !!w(U).deletingId || w(Z));
					V(e, {
						shape: "square",
						contentLayout: "icon",
						className: "media-refresh-button",
						get ariaLabel() {
							return w(t);
						},
						get title() {
							return w(n);
						},
						onClick: () => {
							R(J, null), R(G, null), Qe(), H.controller.load();
						},
						get disabled() {
							return w(r);
						},
						children: (e, t) => {
							var n = _t();
							let r;
							D(() => r = a(n, "", r, { "mask-image": `url("${ge}")` })), l(e, n);
						},
						$$slots: { default: !0 }
					});
				}
			};
			g(ee, (e) => {
				w(U) && e(x);
			}), s(u), te(u, (e) => R(Re, e), () => w(Re));
			var ne = S(u, 2), T = (e) => {
				var n = Dt(), c = O(n), u = (e) => {
					var t = vt(), n = M(t), r = C(n, !0), i = S(n, 2), a = C(i, !0), o = S(i, 2), c = C(o, !0);
					s(t), D((e, t, n) => {
						h(r, e), h(a, t), h(c, n);
					}, [
						() => _()("uploadedMedia.nostrBuild.unavailable"),
						() => _()("uploadedMedia.nostrBuild.account"),
						() => _()("uploadedMedia.nostrBuild.deleteFree")
					]), l(e, t);
				};
				g(c, (e) => {
					w(be) && e(u);
				});
				var p = S(c, 2), m = (e) => {
					var t = re(), n = O(t);
					r(n, () => w(Q), (e) => {
						{
							let t = F(() => Ae.value.displayName || Ae.value.name || "");
							ct(e, {
								get registration() {
									return w(U).registration;
								},
								get initialUsername() {
									return w(t);
								},
								onOpen: () => H.controller.openRegistration(),
								onCancel: () => H.controller.cancelRegistration(),
								onRegister: Ze,
								onRefresh: async () => {
									let e = w(Q);
									await H.controller.load(), await b(), w(z) && e === w(Q) && w(Re)?.querySelector("button")?.focus({ preventScroll: !0 });
								}
							});
						}
					}), l(e, t);
				};
				g(p, (e) => {
					w(U).registration && e(m);
				});
				var y = S(p, 2), ee = (e) => {
					me(e, {
						showLoader: !0,
						text: !0
					});
				};
				g(y, (e) => {
					w(U).loading && !w(U).loaded && (!d.onInitialReady || w(k)) && e(ee);
				});
				var x = S(y, 2), ne = (e) => {
					var t = yt(), n = M(t), r = C(n, !0), i = S(n, 2);
					{
						let e = F(() => !!w(U).deletingId || w(Z));
						V(i, {
							variant: "primary",
							shape: "rounded",
							className: "nosskey-media-load-button",
							onClick: () => {
								R(J, null), R(G, null), Qe(), H.controller.load();
							},
							get disabled() {
								return w(e);
							},
							children: (e, t) => {
								o();
								var n = v();
								D((e) => h(n, e), [() => _()("nosskey.load_media_button")]), l(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					s(t), D((e) => h(r, e), [() => _()("nosskey.load_media_hint")]), l(e, t);
				};
				g(x, (e) => {
					B.value.type !== "nosskey" || w(U).loaded || w(U).loading || w(U).error || w(U).registration || e(ne);
				});
				var T = S(x, 2), E = (e) => {
					var t = xt(), n = O(t), r = C(n, !0), i = S(n, 2), a = (e) => {
						var t = bt(), n = C(t, !0);
						D((e) => h(n, e), [() => _()("uploadedMedia.moreUnseen")]), l(e, t);
					};
					g(i, (e) => {
						w(U).hasMore && e(a);
					}), D((e) => h(r, e), [() => _()("uploadedMedia.empty")]), l(e, t);
				};
				g(T, (e) => {
					w(U).loaded && w(U).items.length === 0 && e(E);
				});
				var A = S(T, 2);
				f(A, 21, () => w(U).items, (e) => e.id, (e, t) => {
					var n = wt();
					let r;
					var o = M(n);
					{
						let e = F(() => w(G) === w(t).id);
						Ue(o, {
							get item() {
								return w(t);
							},
							get cacheSupported() {
								return w(xe);
							},
							get active() {
								return w(e);
							},
							onOpenImage: (e) => tt(w(t), e),
							onOpenVideo: () => {
								R(G, w(t).id, !0);
							},
							onCloseVideo: () => {
								R(G, null);
							}
						});
					}
					var c = S(o, 2);
					{
						let e = F(() => _()(`${w(t).kind}ContextMenu.copyUrl`)), n = F(() => _()(`${w(t).kind}ContextMenu.copyUrl`)), r = F(() => _()(`${w(t).kind}ContextMenu.copySuccess`)), i = F(() => !w(t).url);
						V(c, {
							variant: "copy",
							shape: "circle",
							contentLayout: "icon",
							className: "media-copy-button",
							get ariaLabel() {
								return w(e);
							},
							get title() {
								return w(n);
							},
							get floatingMessage() {
								return w(r);
							},
							get disabled() {
								return w(i);
							},
							onClick: (e) => et(w(t), e),
							children: (e, t) => {
								var n = _t();
								let r;
								D(() => r = a(n, "", r, { "mask-image": `url("${_e}")` })), l(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					var u = S(c, 2), d = M(u), f = M(d), p = C(f, !0), m = S(f, 2), y = M(m), b = (e) => {
						var n = St(), r = C(n, !0);
						D((e, t) => {
							I(n, "datetime", e), h(r, t);
						}, [() => (/* @__PURE__ */ new Date(w(t).uploadedAt * 1e3)).toISOString(), () => qe(w(t).uploadedAt)]), l(e, n);
					}, ee = (e) => {
						var t = v();
						D((e) => h(t, e), [() => _()("uploadedMedia.unknown")]), l(e, t);
					};
					g(y, (e) => {
						w(t).uploadedAt === void 0 ? e(ee, -1) : e(b);
					}), s(m), s(d);
					var x = S(d, 2);
					{
						let e = F(() => w(U).deletingId === w(t).id ? _()("uploadedMedia.deleting") : _()("uploadedMedia.delete")), n = F(() => w(U).deletingId === w(t).id ? _()("uploadedMedia.deleting") : _()("uploadedMedia.delete")), r = F(() => !w(t).deleteId || w(U).loading || !!w(U).deletingId || w(Z));
						V(x, {
							shape: "square",
							contentLayout: "icon",
							className: "media-delete-button",
							get ariaLabel() {
								return w(e);
							},
							get title() {
								return w(n);
							},
							get disabled() {
								return w(r);
							},
							onClick: (e) => {
								Ee = e.currentTarget, R(Ce, w(U)?.context?.endpoint ?? null, !0), R(W, w(t), !0);
							},
							children: (e, t) => {
								var n = Ct();
								let r;
								D(() => r = a(n, "", r, { "mask-image": `url("${he}")` })), l(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					s(u), s(n), D((e) => {
						I(n, "data-media-kind", w(t).kind), r = i(n, 1, "svelte-hlt8mi", null, r, { "video-active": w(t).kind === "video" && w(G) === w(t).id }), h(p, e);
					}, [() => w(t).size === void 0 ? _()("uploadedMedia.unknown") : Ke(w(t).size)]), l(e, n);
				}), s(A), te(A, (e) => R(Pe, e), () => w(Pe));
				var j = S(A, 2), N = (e) => {
					var n = Et(), i = O(n), a = (e) => {
						var n = re(), i = O(n);
						r(i, () => w(U).items.length, (e) => {
							var n = Tt();
							t(n, () => (e) => {
								let t = w(Q);
								return je(w(Fe), e, () => w(Q) === t && Ge(!0));
							}), l(e, n);
						}), l(e, n);
					};
					g(i, (e) => {
						w(We) && e(a);
					});
					var c = S(i, 2), u = M(c);
					{
						let e = F(() => w(U).loading || !!w(U).deletingId || w(Z));
						V(u, {
							className: "media-load-more-button",
							onClick: () => Ge(),
							get disabled() {
								return w(e);
							},
							children: (e, t) => {
								o();
								var n = v();
								D((e) => h(n, e), [() => _()("uploadedMedia.loadMore")]), l(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					s(c), l(e, n);
				};
				g(j, (e) => {
					w(U).hasMore && !w(U).needsRefresh && e(N);
				}), l(e, n);
			};
			g(ne, (e) => {
				w(U) && e(T);
			}), D((e) => {
				I(p, "aria-label", e), p.disabled = !!w(U)?.deletingId || w(Z), y !== (y = H.value.selectedId ?? "") && (p.value = (p.__value = y) ?? "", m(p, y));
			}, [() => _()("uploadedMedia.server")]), e("change", p, (e) => H.controller.select(e.currentTarget.value)), l(n, c);
		};
		g(y, (e) => {
			B.value.isAuthenticated ? H.value.configuring ? e(x, 1) : H.value.configurationError ? e(ne, 2) : H.value.destinations.length === 0 ? e(T, 3) : e(E, -1) : e(ee);
		}), s(p), s(u), te(u, (e) => R(Fe, e), () => w(Fe));
		var A = S(u, 2);
		{
			let e = F(() => !w(U)?.loading || !!w(U)?.error), t = F(() => w(U)?.error ? "alert" : "status");
			pe(A, {
				get show() {
					return w($);
				},
				variant: "anchor-bottom-right",
				get anchor() {
					return w(Re);
				},
				anchorRightOffset: 16,
				get showInfoIcon() {
					return w(e);
				},
				get role() {
					return w(t);
				},
				children: (e, t) => {
					var n = Mt(), r = M(n), i = (e) => {
						var t = jt(), n = O(t), r = (e) => {
							var t = kt(), n = C(t, !0);
							D((e) => h(n, e), [() => _()(`uploadedMedia.${w(Ve)}`)]), l(e, t);
						};
						g(n, (e) => {
							w(Ve) && e(r);
						});
						var i = S(n, 2), a = C(i, !0), o = S(i, 2), s = (e) => {
							var t = kt(), n = C(t, !0);
							D((e) => h(n, e), [() => _()("uploadedMedia.retryAfter", { values: { time: new Date(w(U).error.retryAt).toLocaleTimeString() } })]), l(e, t);
						};
						g(o, (e) => {
							w(U).error.retryAt && e(s);
						});
						var c = S(o, 2), u = (e) => {
							var t = At(), n = C(t, !0);
							D(() => h(n, w(U).error.diagnostic)), l(e, t);
						};
						g(c, (e) => {
							w(U).error.diagnostic && e(u);
						}), D((e) => h(a, e), [() => _()(`uploadedMedia.errors.${w(U).error.code === "invalidResponse" && w(ve) && !w(U).loaded ? "unavailable" : w(U).error.code}`)]), l(e, t);
					}, a = (e) => {
						me(e, {
							showLoader: !0,
							text: !0,
							loaderSize: 30
						});
					}, o = (e) => {
						var t = kt(), n = C(t, !0);
						D((e) => h(n, e), [() => _()(`uploadedMedia.${w(Ve)}`)]), l(e, t);
					};
					g(r, (e) => {
						w(U)?.error ? e(i) : w(U)?.loading ? e(a, 1) : w(Ve) && e(o, 2);
					}), s(n), l(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		var j = S(A, 2);
		r(j, () => w(X), (e) => {
			{
				let t = F(() => !!w(W)), n = F(() => _()("uploadedMedia.delete")), r = F(() => _()("uploadedMedia.confirmDescription")), i = F(() => _()("uploadedMedia.delete"));
				De(e, {
					get open() {
						return w(t);
					},
					onOpenChange: (e) => {
						e || Ye();
					},
					get title() {
						return w(n);
					},
					get description() {
						return w(r);
					},
					get confirmLabel() {
						return w(i);
					},
					onConfirm: Xe,
					onCancel: Ye,
					preventCloseWhileConfirming: !0,
					showConfirmSpinner: !0,
					closeOnConfirm: !1,
					children: (e, t) => {
						var n = re(), r = O(n), i = (e) => {
							var t = Pt(), n = O(t), r = C(n, !0), i = S(n, 2), a = C(i, !0), o = S(i, 2), s = (e) => {
								var t = Nt(), n = C(t, !0);
								D(() => h(n, w(W).deleteId.sha256)), l(e, t);
							};
							g(o, (e) => {
								w(W).deleteId && e(s);
							});
							var c = S(o, 2), u = C(c, !0);
							D((e, t) => {
								h(r, e), h(a, w(Ce) ?? w(W).serverUrl), h(u, t);
							}, [() => _()(`uploadedMedia.${w(W).kind}`), () => w(W).url ?? _()("uploadedMedia.previewUnavailable")]), l(e, t);
						};
						g(r, (e) => {
							w(W) && e(i);
						}), l(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		});
		var N = S(j, 2);
		{
			let e = F(() => w(Oe)[w(K)]?.src ?? ""), t = F(() => w(Oe)[w(K)]?.alt ?? "");
			Te(N, {
				get src() {
					return w(e);
				},
				get alt() {
					return w(t);
				},
				onClose: Qe,
				get mediaList() {
					return w(Oe);
				},
				get currentIndex() {
					return w(K);
				},
				onNavigate: (e) => {
					R(K, e, !0);
				},
				get openingFocusOrigin() {
					return w(Ne);
				},
				get show() {
					return w(q);
				},
				set show(e) {
					R(q, e, !0);
				}
			});
		}
		l(n, c);
	};
	g(it, (e) => {
		w(z) && e(at);
	}), l(c, rt);
	var ot = E(nt);
	return x(), ot;
}
d(["change"]);
export { Lt as default };
