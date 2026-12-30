import { H as re, Hi as j, Ja as $, Lr as r, P as i, U as a, Ui as o, Vi as s, W as c, Ya as l, a as u, ci as d, cn as f, da as p, fa as m, fn as h, l as g, ma as _, mr as v, pa as y, su as ee, tl as b, ul as x, wa as S, wn as te, yi as ne } from "./App-BWe8HNPG.js";
import { $ as e, A as ie, C as ae, D as oe, E as se, Et as C, H as w, Ht as T, J as ce, M as le, O as ue, Ot as E, Pt as D, Q, R as de, Rt as at, St as tt, V as nt, Vt as k, W as A, Y as t, Z as rt, _t as M, at as N, b as it, bt as P, et, f as dt, g as st, j as F, jt as ct, k as lt, mt as I, o as ut, ot, pt as L, q as R, r as en, rt as tn, s as nn, st as rn, t as an, tt as on, vt as z, x as B, xt as V, zt as sn } from "./index-client-w1jwvPgF.js";
import { n as H } from "./appRuntimeEnvironment-DpZHE72H.js";
import { n as cn, r as U, t as W } from "./uploadOperation-DwxqMRnh.js";
import { a as ln } from "./esm-3UplZROY.js";
import { n as un } from "./listEdgeObserver-CEOOeijb.js";
function dn(e) {
	return !e.url || e.cacheSupported === null ? null : e.cacheSupported ? function(e) {
		let t = new URL(e.currentOrigin), n = function(e, t, n) {
			try {
				let r = o({
					rawUrl: e,
					trustedUploadUrl: j(t),
					pageProtocol: n
				}).url;
				return new URL(r).toString();
			} catch {
				return null;
			}
		}(e.url, e.serverUrl, t.protocol);
		if (!n) return null;
		let r = new URL(`${e.basePath.endsWith("/") ? e.basePath : `${e.basePath}/`}__ehagaki-image/upload-media`, t);
		return r.searchParams.set("url", n), r.searchParams.set("server", e.serverUrl), r.toString();
	}({
		url: e.url,
		serverUrl: e.serverUrl,
		basePath: e.basePath,
		currentOrigin: e.currentOrigin
	}) : e.url;
}
function er() {
	let e = H();
	return e.serviceWorkerEnabled ? e.window?.navigator.serviceWorker?.controller ?? null : null;
}
async function tr(e, t) {
	let n = await te(e, t, 1500);
	return n.status === "reply" ? n.data : null;
}
function G(e) {
	return typeof e == "object" && !!e;
}
var K = null, q = null;
async function nr() {
	let e = er();
	return e ? (e === K && q || (K = e, q = tr(e, { type: y }).then((e) => G(e) && e.version === 1 && e.supported === !0)), await q) : (q = K = null, !1);
}
async function rr(e) {
	if (!e.length) return !0;
	let t = er();
	if (!t) return !0;
	let n = [...new Set(e)], r = !0;
	for (let e = 0; e < n.length; e += p.maxEntries) {
		let i = await tr(t, {
			type: m,
			urls: n.slice(e, e + p.maxEntries)
		});
		r = G(i) && i.version === 1 && i.success === !0 && r;
	}
	return r;
}
var ir = t("<!> <!>", 1), ar = t("<button type=\"button\" class=\"image-open\"><img alt=\"\" referrerpolicy=\"no-referrer\" class=\"svelte-1gq8ela\"/></button>"), or = t("<div class=\"audio-preview svelte-1gq8ela\"><span class=\"audio-name svelte-1gq8ela\"> </span> <audio controls=\"\" preload=\"none\" class=\"svelte-1gq8ela\"></audio></div>"), sr = t("<span class=\"svg-icon\" aria-hidden=\"true\"></span>"), cr = t("<video controls=\"\" playsinline=\"\" preload=\"metadata\" class=\"svelte-1gq8ela\"><track kind=\"captions\"/></video> <!>", 1), lr = t("<div class=\"video-placeholder svelte-1gq8ela\"><!></div>"), J = t("<div><!></div>"), Y = {
	hash: "svelte-1gq8ela",
	code: ".preview.svelte-1gq8ela {position:relative;width:100%;min-width:0;aspect-ratio:1;}\n    /* Reserve room for close, copy, delete and native playback controls. */.preview-active.svelte-1gq8ela {min-height:204px;}\n    /* Audio spans the full row, so a short fixed height fits the name, player and overlay. */.preview-audio.svelte-1gq8ela {aspect-ratio:auto;height:172px;}.preview-empty.svelte-1gq8ela {display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;}img.svelte-1gq8ela, video.svelte-1gq8ela {display:block;width:100%;height:100%;}img.svelte-1gq8ela {object-fit:cover;}video.svelte-1gq8ela {position:absolute;inset:0;object-fit:contain;}video.svelte-1gq8ela, .video-placeholder.svelte-1gq8ela {background:#181818;}.video-placeholder.svelte-1gq8ela {width:100%;height:100%;display:grid;place-items:center;}.preview.svelte-1gq8ela button.image-open {display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:none;margin:0;padding:0;border:0;background:transparent;cursor:pointer;}.preview.svelte-1gq8ela button.media-video-button {padding:0;width:44px;height:44px;min-width:44px;color:white;}.preview.svelte-1gq8ela button.media-video-button:hover:not(:disabled) .svg-icon {background-color:white;}.preview.svelte-1gq8ela button.video-close {position:absolute;top:4px;right:4px;}.preview.svelte-1gq8ela button.video-open {width:56px;height:56px;}\n    /* Keep the name clear of the copy button and the player clear of the metadata overlay. */.audio-preview.svelte-1gq8ela {position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:52px 8px 64px;box-sizing:border-box;background:#181818;color:white;}.audio-name.svelte-1gq8ela {position:absolute;top:8px;left:8px;right:52px;font-size:.75rem;line-height:1.4;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}audio.svelte-1gq8ela {display:block;width:100%;min-width:0;}"
};
function ur(e, t) {
	sn(t, !0), le(e, Y);
	let n = () => nn(b, "$_", i), [i, a] = ut(), o = v("icons/play_arrow_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), s = E(!1), c = E(!1), l = E(void 0), u = D(() => dn({
		url: t.item.url,
		serverUrl: t.item.serverUrl,
		cacheSupported: t.cacheSupported,
		basePath: "./",
		currentOrigin: window.location.origin
	}));
	function f(e) {
		return { destroy() {
			e.pause(), e.removeAttribute("src"), e.load();
		} };
	}
	async function p() {
		C(c, !0), t.item.url && t.cacheSupported && await rr([t.item.url]);
	}
	an(() => {
		N(l)?.pause();
	});
	var m = J();
	let h;
	var g = M(m), _ = (e) => {
		{
			let t = D(() => n()("uploadedMedia.previewUnavailable"));
			S(e, { get text() {
				return N(t);
			} });
		}
	}, y = (e) => {
		var r = ce(), i = z(r), a = (e) => {
			var t = ir(), r = z(t);
			{
				let e = D(() => n()("uploadedMedia.previewUnavailable"));
				S(r, { get text() {
					return N(e);
				} });
			}
			var i = V(r, 2);
			$(i, {
				onClick: () => {
					C(c, !1);
				},
				children: (e, t) => {
					k();
					var r = Q();
					L((e) => A(r, e), [() => n()("uploadedMedia.retry")]), R(e, r);
				},
				$$slots: { default: !0 }
			}), R(e, t);
		}, o = (e) => {
			var r = ar(), i = P(r);
			L((e) => {
				B(r, "aria-label", e), B(i, "src", N(u));
			}, [() => n()("uploadedMedia.openImage")]), et("click", r, (e) => {
				e.currentTarget instanceof HTMLElement && t.onOpenImage?.(e.currentTarget);
			}), on("error", i, p), tn(i), R(e, r);
		};
		w(i, (e) => {
			N(c) ? e(a) : N(s) && t.cacheSupported !== null && N(u) && e(o, 1);
		}), R(e, r);
	}, ee = (e) => {
		var n = or(), r = M(n), i = P(r, !0), a = V(r, 2);
		T(n), L((e, n) => {
			A(i, e), B(a, "src", t.item.url), B(a, "aria-label", n);
		}, [() => d(t.item.url), () => d(t.item.url)]), R(e, n);
	}, x = (e) => {
		var r = cr(), i = z(r);
		dt(i, (e) => C(l, e), () => N(l)), F(i, (e) => f?.(e));
		var a = V(i, 2);
		{
			let e = D(() => n()("uploadedMedia.closeVideo")), r = D(() => n()("uploadedMedia.closeVideo"));
			$(a, {
				variant: "close",
				shape: "circle",
				contentLayout: "icon",
				className: "media-video-button video-close",
				get ariaLabel() {
					return N(e);
				},
				get title() {
					return N(r);
				},
				get onClick() {
					return t.onCloseVideo;
				},
				children: (e, t) => {
					var n = sr();
					R(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		L(() => B(i, "src", t.item.url)), on("ended", i, function(...e) {
			t.onCloseVideo?.apply(this, e);
		}), R(e, r);
	}, te = (e) => {
		var r = lr(), i = M(r);
		{
			let e = D(() => n()("uploadedMedia.openVideo")), r = D(() => n()("uploadedMedia.openVideo"));
			$(i, {
				variant: "close",
				shape: "circle",
				contentLayout: "icon",
				className: "media-video-button video-open",
				get ariaLabel() {
					return N(e);
				},
				get title() {
					return N(r);
				},
				get onClick() {
					return t.onOpenVideo;
				},
				children: (e, t) => {
					var n = sr();
					let r;
					L(() => r = ue(n, "", r, { "mask-image": `url("${o}")` })), R(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		T(r), R(e, r);
	};
	w(g, (e) => {
		t.item.url ? t.item.kind === "image" ? e(y, 1) : t.item.kind === "audio" ? e(ee, 2) : t.active ? e(x, 3) : e(te, -1) : e(_);
	}), T(m), F(m, (e, t) => r?.(e, t), () => ({
		enabled: !0,
		rootMargin: "200px",
		onEnterView: () => {
			C(s, !0);
		}
	})), L(() => h = lt(m, 1, "preview svelte-1gq8ela", null, h, {
		"preview-active": t.item.kind === "video" && t.active,
		"preview-audio": t.item.kind === "audio",
		"preview-empty": !t.item.url || t.item.kind === "image" && (N(c) || !N(s) || t.cacheSupported === null)
	})), R(e, m), at(), a();
}
e(["click"]);
var X = class extends Error {
	code;
	constructor(e) {
		super(e), this.code = e;
	}
}, dr = [{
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
function ei(e) {
	try {
		let t = new URL(e);
		return t.username || t.password || t.search || t.hash ? null : t.toString().replace(/\/$/, "");
	} catch {
		return null;
	}
}
function ti(e) {
	if (e.protocol !== "nip96") return null;
	let t = dr.find((t) => t.mediaUrls.includes(ei(e.serverUrl)) && (!e.resolvedUploadUrl || t.mediaUrls.includes(ei(e.resolvedUploadUrl))) && (!e.nip96ServerUrl || t.discoveryUrls.includes(ei(e.nip96ServerUrl))));
	return t ? {
		domain: t.domain,
		origin: t.origin,
		registrationUrl: `${t.origin}/register`,
		termsUrl: `${t.origin}/api/v2/tos`
	} : null;
}
function Z(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function ni(e) {
	e.assertSession(), U(e.signal);
	let t = ti(e.destination);
	if (!t) throw new X("serverError");
	return t;
}
async function ri(e, t, n) {
	let r = new AbortController(), i = () => r.abort();
	e.signal?.addEventListener("abort", i, { once: !0 }), e.signal?.aborted && r.abort();
	let a = setTimeout(i, 2e4);
	try {
		e.assertSession();
		let i = await W(e.fetch(t, {
			...n,
			signal: r.signal,
			credentials: "omit",
			redirect: "error",
			cache: "no-store",
			referrerPolicy: "no-referrer"
		}), r.signal), a = await W(i.json(), r.signal);
		return e.assertSession(), {
			response: i,
			data: a
		};
	} finally {
		clearTimeout(a), e.signal?.removeEventListener("abort", i);
	}
}
async function ii(e) {
	let t = ni(e), { response: n, data: r } = await ri(e, `${t.origin}/api/v2/domains`, { method: "GET" });
	if (!n.ok || !Z(r) || !Z(r.availableDomains)) return null;
	let i = r.availableDomains[t.domain];
	if (!Z(i) || i.requireinvite !== !1 || i.requirepayment !== !1 || i.maxsatoshi !== 0) return null;
	let a = i.minUsernameLength, o = i.maxUsernameLength;
	return typeof a != "number" || typeof o != "number" || !Number.isSafeInteger(a) || !Number.isSafeInteger(o) || a < 1 || o < a ? null : {
		minLength: a,
		maxLength: o
	};
}
function ai(e, t) {
	return /^[a-zA-Z0-9_-]+$/.test(e) && e.length >= t.minLength && e.length <= t.maxLength;
}
async function O(e, t, n, r) {
	let i = ni(e);
	if (!ai(t, n)) throw new X("invalidUsername");
	let a = `${i.origin}/api/v2/register`, o = {
		pubkey: e.expectedPubkey,
		username: t,
		domain: i.domain
	}, s, c;
	try {
		if (s = await W(e.authService.buildAuthHeader(a, "POST", o), e.signal), e.assertSession(), !s) throw Error();
	} catch {
		throw U(e.signal), new X("authentication");
	}
	try {
		e.assertSession(), r(), c = await ri(e, a, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: s
			},
			body: JSON.stringify(o)
		});
	} catch {
		throw U(e.signal), new X("unknownRegistration");
	}
	let { response: l, data: u } = c;
	if ([
		400,
		401,
		422
	].includes(l.status) && Z(u) && u.status === "error" && u.message === "Invalid username format") throw new X("invalidUsername");
	if (Z(u) && u.status === "error" && l.status === 406) {
		if (u.message === "Username already registered") throw new X("usernameTaken");
		if (u.message === "Pubkey already registered") return "alreadyRegistered";
	}
	if (l.status === 429) throw new X("rateLimited");
	if (l.status === 401 || l.status === 403) return "external";
	if (!l.ok || !Z(u) || u.status !== "success") throw new X("unknownRegistration");
	if (u.otc === !0 || typeof u.payment_request == "string" && u.payment_request !== "" || typeof u.satoshi == "number" && u.satoshi > 0) return "external";
	if (u.otc !== !1 || u.payment_request !== "" || u.satoshi !== 0) throw new X("unknownRegistration");
	return "registered";
}
var oi = t("<p class=\"svelte-1fagx79\"> </p> <div><!></div>", 1), si = t("<!> <!>", 1), ci = t("<p role=\"status\" class=\"svelte-1fagx79\"> </p> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a> <!>", 1), li = t("<p role=\"alert\" class=\"svelte-1fagx79\"> </p> <!> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a>", 1), ui = t("<p role=\"alert\" class=\"svelte-1fagx79\"> </p>"), di = t("<form class=\"svelte-1fagx79\"><label> </label> <input autocomplete=\"off\" autocapitalize=\"none\" required=\"\" class=\"svelte-1fagx79\"/> <p class=\"svelte-1fagx79\"> </p> <p class=\"svelte-1fagx79\"> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a></p> <!> <div class=\"actions svelte-1fagx79\"><!> <!></div></form>"), ea = t("<p class=\"target svelte-1fagx79\"> </p> <!>", 1), ta = t("<section class=\"registration svelte-1fagx79\"><!></section>"), na = {
	hash: "svelte-1fagx79",
	code: ".registration.svelte-1fagx79 {margin:8px 12px;padding:12px;border:1px solid var(--border);border-radius:var(--radius);min-width:0;overflow-wrap:anywhere;}form.svelte-1fagx79, .registration.svelte-1fagx79 {display:flex;flex-direction:column;gap:8px;}p.svelte-1fagx79 {margin:0;}.target.svelte-1fagx79 {font-weight:bold;}input.svelte-1fagx79 {box-sizing:border-box;width:100%;min-width:0;padding:8px;min-height:44px;font:inherit;color:var(--text);background:var(--dialog-bg);border:1px solid var(--border);border-radius:var(--radius);}.actions.svelte-1fagx79 {display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;}"
};
function ra(e, t) {
	let n = rt();
	sn(t, !0), le(e, na);
	let r = () => nn(b, "$_", i), [i, a] = ut(), o = E(""), s = E(""), c = E(void 0), l = E(void 0), u = D(() => t.registration.phase === "submitting"), d = D(() => !!t.registration.policy && ai(N(o), t.registration.policy)), f = D(() => t.registration.error && (!["usernameTaken", "invalidUsername"].includes(t.registration.error) || N(o) === N(s)) ? t.registration.error : null);
	function p() {
		C(o, t.initialUsername.trim(), !0), C(s, ""), t.onOpen();
	}
	function m() {
		t.onCancel(), ot().then(() => N(l)?.querySelector("button")?.focus({ preventScroll: !0 }));
	}
	I(() => {
		t.registration.phase === "ready" && ot().then(() => N(c)?.focus({ preventScroll: !0 }));
	});
	var h = ta(), g = M(h), _ = (e) => {
		var t = oi(), n = z(t), i = P(n, !0), a = V(n, 2), o = M(a);
		$(o, {
			onClick: p,
			children: (e, t) => {
				k();
				var n = Q();
				L((e) => A(n, e), [() => r()("uploadedMedia.registration.open")]), R(e, n);
			},
			$$slots: { default: !0 }
		}), T(a), L((e) => A(i, e), [() => r()("uploadedMedia.registration.offer")]), R(e, t);
	}, v = (e) => {
		var i = ea(), a = z(i), l = P(a, !0), p = V(a, 2), h = (e) => {
			var t = si(), n = z(t);
			S(n, {
				showLoader: !0,
				text: !0
			});
			var i = V(n, 2);
			$(i, {
				onClick: m,
				children: (e, t) => {
					k();
					var n = Q();
					L((e) => A(n, e), [() => r()("common.cancel")]), R(e, n);
				},
				$$slots: { default: !0 }
			}), R(e, t);
		}, g = (e) => {
			var n = ci(), i = z(n), a = P(i, !0), o = V(i, 2), s = P(o, !0), c = V(o, 2);
			$(c, {
				onClick: () => t.onRefresh(),
				children: (e, t) => {
					k();
					var n = Q();
					L((e) => A(n, e), [() => r()("uploadedMedia.refresh")]), R(e, n);
				},
				$$slots: { default: !0 }
			}), L((e, n) => {
				A(a, e), B(o, "href", t.registration.target.registrationUrl), A(s, n);
			}, [() => r()("uploadedMedia.registration.external"), () => r()("uploadedMedia.registration.official")]), R(e, n);
		}, _ = (e) => {
			var n = li(), i = z(n), a = P(i, !0), o = V(i, 2);
			$(o, {
				onClick: () => t.onRefresh(),
				children: (e, t) => {
					k();
					var n = Q();
					L((e) => A(n, e), [() => r()("uploadedMedia.refresh")]), R(e, n);
				},
				$$slots: { default: !0 }
			});
			var s = V(o, 2), c = P(s, !0);
			L((e, n) => {
				A(a, e), B(s, "href", t.registration.target.registrationUrl), A(c, n);
			}, [() => r()("uploadedMedia.registration.errors.unknownRegistration"), () => r()("uploadedMedia.registration.official")]), R(e, n);
		}, v = (e) => {
			var i = di(), a = M(i), l = P(a, !0), p = V(a, 2);
			it(p), B(p, "spellcheck", !1), dt(p, (e) => C(c, e), () => N(c));
			var h = V(p, 2), g = P(h, !0), _ = V(h, 2), v = M(_), y = V(v), ee = P(y, !0);
			T(_);
			var b = V(_, 2), x = (e) => {
				var t = ui(), i = P(t, !0);
				L((e) => {
					B(t, "id", `${n}-error`), A(i, e);
				}, [() => r()(`uploadedMedia.registration.errors.${N(f)}`)]), R(e, t);
			};
			w(b, (e) => {
				N(f) && e(x);
			});
			var S = V(b, 2), te = M(S);
			$(te, {
				onClick: m,
				children: (e, t) => {
					k();
					var n = Q();
					L((e) => A(n, e), [() => r()("common.cancel")]), R(e, n);
				},
				$$slots: { default: !0 }
			});
			var ne = V(te, 2);
			{
				let e = D(() => !N(d) || N(u));
				$(ne, {
					type: "submit",
					variant: "primary",
					get disabled() {
						return N(e);
					},
					children: (e, t) => {
						k();
						var n = Q();
						L((e) => A(n, e), [() => r()(N(u) ? "uploadedMedia.registration.submitting" : "uploadedMedia.registration.submit")]), R(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			T(S), T(i), L((e, r, o, s, c) => {
				B(i, "aria-busy", N(u)), B(a, "for", n), A(l, e), B(p, "id", n), ae(p, "disabled", N(u)), B(p, "aria-describedby", `${n}-help${N(f) ? ` ${n}-error` : ""}`), B(p, "aria-invalid", r), B(h, "id", `${n}-help`), A(g, o), A(v, `${s ?? ""} `), B(y, "href", t.registration.target.termsUrl), A(ee, c);
			}, [
				() => r()("uploadedMedia.registration.username"),
				() => !N(d) || !!N(f) && ["invalidUsername", "usernameTaken"].includes(N(f)),
				() => r()("uploadedMedia.registration.usernameHelp", { values: {
					min: t.registration.policy.minLength,
					max: t.registration.policy.maxLength
				} }),
				() => r()("uploadedMedia.registration.agreement"),
				() => r()("uploadedMedia.registration.terms")
			]), on("submit", i, (e) => {
				e.preventDefault(), N(d) && !N(u) && (C(s, N(o), !0), t.onRegister(N(o)));
			}), st(p, () => N(o), (e) => C(o, e)), R(e, i);
		};
		w(p, (e) => {
			t.registration.phase === "loading" ? e(h) : t.registration.phase === "external" ? e(g, 1) : t.registration.phase === "unknown" ? e(_, 2) : e(v, -1);
		}), L(() => A(l, t.registration.target.domain)), R(e, i);
	};
	w(g, (e) => {
		t.registration.phase === "offer" ? e(_) : e(v, -1);
	}), T(h), dt(h, (e) => C(l, e), () => N(l)), L((e) => B(h, "aria-label", e), [() => r()("uploadedMedia.registration.title")]), R(e, h), at(), a();
}
var ia = () => ({
	destinations: [],
	selectedId: null,
	current: null
});
function aa(e) {
	return [
		e.protocol,
		e.serverUrl,
		e.resolvedUploadUrl,
		e.nip96ServerUrl,
		e.nip96UrlMode
	].join("\n");
}
function oa(e) {
	e.localSnapshot = null, e.nextPage = null, e.needsRefresh = !0;
}
var sa = class {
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
		for (let e of this.states.values()) e.abort?.abort(), e.generation++, e.deletingId && e.deleteDispatched && (e.error = new c("unknownDelete"), oa(e)), e.loading = !1, e.deletingId = null, e.deleteDispatched = !1, this.stopRegistration(e);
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
		return (this.deps.auth ?? x).value.type !== "nosskey";
	}
	async configureSaved(e) {
		if (!this.active) return;
		let t = (this.deps.auth ?? x).value;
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
		let n = this.epoch, r = ++this.configurationGeneration, i = () => this.active && n === this.epoch && r === this.configurationGeneration && this.pubkey === e && (this.deps.auth ?? x).value.isAuthenticated && (this.deps.auth ?? x).value.type !== "npub" && (this.deps.auth ?? x).value.pubkey === e;
		this.configuring = !0, this.configurationError = null, this.emit();
		try {
			let t = await this.deps.loadDestinations?.(e) ?? [];
			i() && this.configure(e, t);
		} catch {
			i() && (this.configurationError = new c("invalidDestination"));
		} finally {
			i() && (this.configuring = !1, this.emit());
		}
	}
	configure(e, t) {
		if (e !== this.pubkey && this.invalidate(), this.pubkey = e, this.configurationGeneration++, this.configuring = !1, this.configurationError = null, this.savedDestinationsRead = !0, !e) {
			this.emit();
			return;
		}
		this.destinations = t.filter((e) => e.protocol !== "custom-http").map((t) => g(t, {
			pubkeyHex: e,
			npub: ln.npubEncode(e)
		}));
		let n = new Set(this.destinations.map((e) => e.id));
		for (let [e, t] of this.states) n.has(e) || (t.abort?.abort(), this.states.delete(e));
		for (let e of this.destinations) {
			let t = this.states.get(e.id);
			t && aa(t.destination) === aa(e) ? t.destination = e : (t?.abort?.abort(), this.states.set(e.id, {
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
				e?.abort?.abort(), e && (e.deletingId && e.deleteDispatched && (e.error = new c("unknownDelete"), oa(e)), e.generation++, e.loading = !1, e.deletingId = null, e.deleteDispatched = !1, this.stopRegistration(e));
			}
			this.selectedId = e, this.emit(), this.autoLoadEnabled && !this.states.get(e)?.loaded && this.load();
		}
	}
	begin(e) {
		e.abort?.abort();
		let t = new AbortController();
		e.abort = t;
		let n = ++e.generation, r = this.epoch, i = this.pubkey, a = { ...e.destination }, o = () => this.active && (this.deps.auth ?? x).value.isAuthenticated && (this.deps.auth ?? x).value.type !== "npub" && (this.deps.auth ?? x).value.pubkey === i && this.epoch === r && this.pubkey === i && this.states.get(a.id) === e && e.generation === n && !t.signal.aborted, s = () => {
			if (!o()) throw cn();
			ee(this.deps.auth ?? x, i);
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
				}) ?? re({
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
				let e = (this.deps.auth ?? x).value;
				if (!e.isAuthenticated || e.type === "npub" || e.pubkey !== this.pubkey || !t.localSnapshot.length) return;
				t.error = null, t.items.push(...t.localSnapshot.splice(0, 24)), this.emit();
			} else (!e || !t.loaded || t.needsRefresh || t.nextPage) && (!(e = e && !t.needsRefresh && !!t.nextPage) && t.localSnapshot !== null && oa(t), e || (t.notice = null), t.registration = null, await this.loadPage(t, e));
		}
	}
	async loadPage(e, t, n = this.begin(e)) {
		e.loading = !0, e.error = null, this.emit();
		try {
			let r = (this.deps.getAdapter ?? i)(e.destination.protocol);
			if (!r.listMediaPage || !r.deleteMedia) throw new c("unavailable");
			let a = await r.listMediaPage({
				...n.params,
				page: t ? e.nextPage : null,
				context: t ? e.context : null
			});
			if (n.params.assertSession(), !n.current()) return;
			if (a.localSnapshot && (e.destination.protocol !== "blossom" || a.nextPage)) throw new c("invalidResponse");
			let o = a.nextPage?.protocol === "blossom" ? a.nextPage.cursor : null;
			if (t && o && e.cursors.has(o)) throw new c("invalidResponse");
			if (t || e.cursors.clear(), o && e.cursors.add(o), a.localSnapshot) {
				let n = new Set(t ? e.items.map((e) => e.id) : []);
				e.localSnapshot = [...new Map(a.items.map((e) => [e.id, e])).values()].filter((e) => !n.has(e.id)), e.items = [...t ? e.items : [], ...e.localSnapshot.splice(0, 24)];
			} else {
				let n = t ? [...e.items, ...a.items] : a.items;
				e.items = [...new Map(n.map((e) => [e.id, e])).values()], e.localSnapshot = null;
			}
			e.excludedCount = (t ? e.excludedCount : 0) + a.excludedCount, e.invalidCount = (t ? e.invalidCount : 0) + a.invalidCount, e.nextPage = a.nextPage, e.context = a.context, e.loaded = !0, e.support = "supported", e.needsRefresh = !1;
		} catch (t) {
			if (!n.current()) return;
			e.error = a(t);
			let r = ti(e.destination);
			r && [401, 403].includes(e.error.status ?? 0) && (e.registration = {
				target: r,
				phase: "offer",
				policy: null,
				error: null
			}), e.error.code === "unavailable" && (e.support = "unavailable"), e.error.code === "invalidResponse" && oa(e);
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
			let n = await ii(t.params);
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
			let i = await O(n.params, e, r, () => {
				n.params.assertSession(), t.registrationDispatched = !0;
			});
			if (!n.current()) return;
			if (t.registrationDispatched = !1, i === "external") t.registration = {
				...t.registration,
				phase: "external"
			};
			else {
				let e = t.registration.target;
				t.registration = null, oa(t), this.autoLoadEnabled && await this.loadPage(t, !1, n), n.current() && t.registration && (t.registration = {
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
		let r = this.begin(t), o = n.deleteId.sha256, s = n.kind === "image" ? [...new Set(t.items.filter((e) => e.kind === "image" && e.deleteId?.sha256 === o && e.url).map((e) => e.url))] : [];
		t.deletingId = n.id, t.deleteDispatched = !1, t.error = null, t.notice = null, t.registration = null, this.emit();
		try {
			let e = (this.deps.getAdapter ?? i)(t.destination.protocol);
			if (!e.deleteMedia) throw new c("unavailable");
			if (await e.deleteMedia({
				...r.params,
				item: n,
				context: t.context
			}), r.current() && (t.deleteDispatched = !1, t.items = t.items.filter((e) => e.deleteId?.sha256 !== o), oa(t), t.notice = "deleted", this.emit()), s.length) {
				let e = async () => {
					try {
						return await this.deps.evictImages(s);
					} catch {
						return !1;
					}
				}, n = await e();
				!n && r.current() && (n = await e()), !n && r.current() && (t.notice = "cacheCleanupFailed");
			}
			return r.current() && this.autoLoadEnabled && await this.loadPage(t, !1, r), !0;
		} catch (e) {
			return r.current() && (t.error = a(e), t.error.code === "unknownDelete" && oa(t)), !1;
		} finally {
			r.current() && (t.deletingId = null, t.deleteDispatched = !1, this.emit());
		}
	}
}, ca = t("<p class=\"media-status svelte-hlt8mi\" role=\"status\"> </p>"), la = t("<p class=\"media-status svelte-hlt8mi\" role=\"alert\"> </p> <!>", 1), ua = t("<option class=\"svelte-hlt8mi\"> </option>"), da = t("<span class=\"svg-icon\" aria-hidden=\"true\"></span>"), eo = t("<div class=\"media-status nostr-build-help svelte-hlt8mi\" role=\"status\"><p class=\"svelte-hlt8mi\"> </p> <a href=\"https://account.nostr.build/\" target=\"_blank\" rel=\"noopener noreferrer\" tabindex=\"0\" class=\"svelte-hlt8mi\"> </a> <a href=\"https://nostr.build/delete/\" target=\"_blank\" rel=\"noopener noreferrer\" tabindex=\"0\" class=\"svelte-hlt8mi\"> </a></div>"), to = t("<div class=\"nosskey-media-start svelte-hlt8mi\"><p class=\"media-status svelte-hlt8mi\"> </p> <!></div>"), no = t("<p class=\"media-status svelte-hlt8mi\"> </p>"), ro = t("<p class=\"media-status svelte-hlt8mi\"> </p> <!>", 1), io = t("<time> </time>"), ao = t("<span class=\"svg-icon media-delete-icon svelte-hlt8mi\" aria-hidden=\"true\"></span>"), oo = t("<article><!> <!> <div class=\"media-overlay svelte-hlt8mi\"><div class=\"media-metadata svelte-hlt8mi\"><span> </span> <span><!></span></div> <!></div></article>"), so = t("<div class=\"media-load-sentinel svelte-hlt8mi\" aria-hidden=\"true\"></div>"), co = t("<!> <div class=\"list-end-actions svelte-hlt8mi\"><!></div>", 1), lo = t("<!> <!> <!> <!> <!> <div class=\"media-list svelte-hlt8mi\" tabindex=\"-1\"></div> <!>", 1), uo = t("<div class=\"media-toolbar svelte-hlt8mi\"><select class=\"media-server-select svelte-hlt8mi\"></select> <!></div> <!>", 1), es = t("<p class=\"svelte-hlt8mi\"> </p>"), ts = t("<p class=\"diagnostic svelte-hlt8mi\"> </p>"), ns = t("<!> <p class=\"svelte-hlt8mi\"> </p> <!> <!>", 1), rs = t("<div class=\"media-feedback svelte-hlt8mi\"><!></div>"), is = t("<p class=\"server-url svelte-hlt8mi\"> </p>"), as = t("<p class=\"svelte-hlt8mi\"> </p> <p class=\"svelte-hlt8mi\"> </p> <p class=\"server-url svelte-hlt8mi\"> </p> <!> <p class=\"server-url svelte-hlt8mi\"> </p>", 1), os = t("<div class=\"uploaded-media-dialog uploaded-media-content svelte-hlt8mi\"><div class=\"media-management svelte-hlt8mi\"><!></div></div> <!> <!> <!>", 1), ss = {
	hash: "svelte-hlt8mi",
	code: ".uploaded-media-content.svelte-hlt8mi {background:var(--dialog-bg);flex:1;min-height:0;overflow:auto;width:100%;}.media-management.svelte-hlt8mi {flex:none;width:100%;min-width:0;display:flex;flex-direction:column;}.uploaded-media-dialog button {height:auto;min-height:44px;max-width:100%;padding:8px 12px;}.uploaded-media-dialog button.image-open {display:block;width:100%;height:100%;min-height:0;max-width:none;margin:0;padding:0;border:none;background:transparent;cursor:pointer;}p.svelte-hlt8mi {margin:0;}.media-toolbar.svelte-hlt8mi {display:grid;grid-template-columns:minmax(0, 1fr) 44px;gap:4px;padding:8px;}.media-status.svelte-hlt8mi {margin:8px 12px;}.nosskey-media-start.svelte-hlt8mi {display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 12px;text-align:center;}.nosskey-media-start.svelte-hlt8mi .media-status:where(.svelte-hlt8mi) {margin:0;}.uploaded-media-dialog button.nosskey-media-load-button {min-width:160px;min-height:44px;}.nostr-build-help.svelte-hlt8mi {display:flex;flex-direction:column;gap:4px;min-width:0;padding:12px;border:1px solid var(--border);border-radius:var(--radius);overflow-wrap:anywhere;}.nostr-build-help.svelte-hlt8mi a:where(.svelte-hlt8mi) {display:flex;align-items:center;align-self:flex-start;min-height:44px;max-width:100%;}.media-feedback.svelte-hlt8mi {overflow-wrap:anywhere;}.media-server-select.svelte-hlt8mi {width:100%;min-width:0;min-height:44px;max-width:100%;padding:8px 32px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.media-server-select.svelte-hlt8mi option:where(.svelte-hlt8mi) {background:var(--dialog-bg);color:var(--text);}.list-end-actions.svelte-hlt8mi {display:flex;width:100%;padding:10px;box-sizing:border-box;}.uploaded-media-dialog button.media-load-more-button {width:100%;}.media-load-sentinel.svelte-hlt8mi {height:1px;}.uploaded-media-dialog button.media-refresh-button {width:44px;height:44px;padding:0;background:transparent;border:none;}.uploaded-media-dialog button.media-delete-button {flex:none;padding:0;background:transparent;border:none;color:white;--text: white;width:44px;min-width:44px;max-width:44px;height:44px;min-height:44px;max-height:44px;}.uploaded-media-dialog button.media-delete-button:hover:not(:disabled) {background:rgb(255 255 255 / 15%);color:white;}.uploaded-media-dialog button.media-delete-button:hover:not(:disabled) .svg-icon {background-color:white;}.uploaded-media-dialog button.media-delete-button:focus-visible {outline:2px solid white;outline-offset:-2px;}.media-delete-icon.svelte-hlt8mi {width:24px;height:24px;--svg: currentColor;}.server-url.svelte-hlt8mi, .diagnostic.svelte-hlt8mi {overflow-wrap:anywhere;font-size:.875rem;}\n    /* Full-row audio cards would otherwise leave a one-cell hole; let later tiles backfill it. */.media-list.svelte-hlt8mi {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));grid-auto-flow:row dense;gap:2px;}article.svelte-hlt8mi {position:relative;min-width:0;align-self:start;}article[data-media-kind=\"audio\"].svelte-hlt8mi {grid-column:1 / -1;}.uploaded-media-dialog button.media-copy-button {position:absolute;top:4px;right:4px;z-index:1;width:44px;min-width:44px;height:44px;min-height:44px;padding:0;color:white;--text: white;}.uploaded-media-dialog button.media-copy-button:hover:not(:disabled) .svg-icon {background-color:white;}.video-active.svelte-hlt8mi button.media-copy-button {top:52px;}.media-overlay.svelte-hlt8mi {position:absolute;inset:auto 0 0;display:flex;align-items:flex-end;justify-content:space-between;gap:4px;padding:16px 4px 4px 8px;color:white;background:linear-gradient(transparent, rgb(0 0 0 / 70%));pointer-events:none;}.media-metadata.svelte-hlt8mi {min-width:0;align-self:center;display:flex;flex-direction:column;font-size:.6875rem;line-height:1.5;overflow-wrap:anywhere;text-shadow:0 1px 2px rgb(0 0 0 / 70%);}.media-overlay.svelte-hlt8mi button {pointer-events:auto;}\n    /* Keep native video playback controls available beneath the overlay. */.video-active.svelte-hlt8mi .media-overlay:where(.svelte-hlt8mi) {bottom:56px;}"
};
function n(e, t) {
	sn(t, !0), le(e, ss);
	let n = () => nn(b, "$_", r), [r, i] = ut(), a = en(t, "onBusyChange", 3, () => void 0), o = E(!1), c = E(!1), d = E(!1), p = D(() => t.show && !N(d));
	function m() {
		C(d, !1), y.controller.activate();
	}
	function g() {
		N(j)?.loading && C(G, null), C(d, !0), K++, ct(q), C(F, null), C(H, null), N(tr)?.querySelectorAll("audio").forEach((e) => e.pause()), C(or, !0), O(), y.controller.suspend();
	}
	let y = function() {
		let e = E(tt(ia()));
		return {
			get value() {
				return N(e);
			},
			controller: new sa({
				loadDestinations: (e) => s.getAll(e),
				evictImages: rr,
				onChange: (t) => {
					C(e, t, !0);
				}
			})
		};
	}(), ee = v("icons/delete_forever_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), te = v("icons/refresh_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), re = v("icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), j = D(() => y.value.current), rt = D(() => !!N(j) && /^https?:\/\/nostpic\.com(?::\d+)?(?:\/|$)/i.test(N(j).destination.serverUrl)), it = D(() => N(j)?.destination.protocol === "nip96" && function(e) {
		try {
			let t = new URL(e);
			return t.origin === "https://nostr.build" && !t.username && !t.password && !t.search && !t.hash && ["/", "/api/v2/nip96/upload"].includes(t.pathname.replace(/\/$/, "") || "/");
		} catch {
			return !1;
		}
	}(N(j).destination.serverUrl) && N(j).error?.code === "unavailable" && N(j).error.status === 405), st = E(null), F = E(null), tn = E(null), on = null, H = E(null), cn = E(tt([])), U = E(-1), W = E(!1), ln = E(null), er = E(void 0), tr = E(null), G = E(null), K = 0, q = E(0), ir = null, ar = E(null), or = E(!1), sr = null, cr = D(() => N(j)?.notice ?? null), lr = D(() => !!N(j)?.deletingId), J = D(() => N(j)?.registration?.phase === "submitting"), Y = D(() => [
		x.value.pubkey,
		N(j)?.destination.id,
		N(j)?.destination.protocol,
		N(j)?.destination.serverUrl,
		N(j)?.destination.resolvedUploadUrl,
		N(j)?.destination.nip96ServerUrl,
		N(j)?.destination.nip96UrlMode
	].join("\n")), X = D(() => N(p) && !N(F) && !N(lr) && !N(it) && !!(N(j)?.error && !N(j).registration || N(j)?.loading && N(j).loaded || N(cr) && !N(or))), dr = D(() => N(p) && x.value.isAuthenticated && N(j)?.loaded && N(j).items.length > 0 && N(j).hasMore && !N(j).loading && !N(j).error && !N(j).needsRefresh && !N(lr) && !N(J) && !N(F) && !N(W) && (N(G)?.owner !== N(Y) || N(G).itemCount !== N(j).items.length));
	function ei(e = !1) {
		let t = N(j);
		return !N(p) || !t?.hasMore || t.loading || t.needsRefresh || N(lr) || N(J) || e && !N(dr) ? !1 : (C(G, {
			owner: N(Y),
			itemCount: t.items.length
		}), y.controller.load(!0), !0);
	}
	function ti(e) {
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
	function Z(e) {
		return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(void 0, {
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit"
		});
	}
	function ni() {
		ct(q), ir = null, C(G, null), C(F, null), C(H, null), O(), y.controller.invalidate();
	}
	I(() => {
		let e = N(cr), t = N(lr), n = N(Y), r = sr !== null && sr !== n;
		sr = n;
		let i = r || !rn(() => N(p));
		if (C(or, i, !0), !e || t || i) return;
		let a = setTimeout(() => {
			C(or, !0);
		}, 3500);
		return () => clearTimeout(a);
	}), I(() => {
		let e = t.show;
		rn(() => e ? m() : g());
	}), I(() => {
		let e = N(p), t = x.value, n = u.value.destinations;
		rn(() => {
			if (!e) return;
			y.controller.activate();
			let r = t.isAuthenticated ? t.pubkey : null;
			n.length ? y.controller.configure(r, n) : y.controller.configureSaved(r), C(o, !0);
		});
	}), I(() => {
		N(p) && !N(c) && t.onInitialReady && N(o) && !y.value.configuring && (!x.value.isAuthenticated || y.value.configurationError || y.value.destinations.length === 0 || x.value.type === "nosskey" || N(j)?.loaded || N(j)?.items.length || N(j)?.error) && (C(c, !0), t.onInitialReady());
	}), I(() => {
		if (!N(p) || N(st) !== null) return;
		let e = ++K;
		nr().then((t) => {
			e === K && C(st, t, !0);
		});
	}), I(() => {
		let e = y.value.selectedId, t = `${x.value.pubkey}
${e}
${N(j)?.destination.protocol}
${N(j)?.destination.serverUrl}
${N(j)?.context?.endpoint}`;
		rn(() => {
			t !== ir && (ir = t, ct(q), C(F, null), C(H, null), O());
		});
	}), I(() => {
		let e = N(j);
		rn(() => {
			N(F) && (e?.destination.serverUrl !== N(F).serverUrl || e?.context?.endpoint !== N(tn) || !e.deletingId && !e.items.some((e) => e.id === N(F)?.id)) && C(F, null), N(H) && !e?.items.some((e) => e.id === N(H)) && C(H, null);
			let t = N(cn)[N(U)]?.id;
			N(W) && t && !e?.items.some((e) => e.id === t && e.kind === "image") && O();
		});
	}), I(() => {
		a()(!!N(j)?.deletingId || N(J));
	}), an(() => {
		K++, ni();
	});
	function ri() {
		let e = N(q), t = on;
		C(F, null), ot().then(() => e === N(q) && t?.isConnected && t.focus({ preventScroll: !0 }));
	}
	async function ii() {
		let e = N(F), t = N(q), n = on;
		!e || N(j)?.destination.serverUrl !== e.serverUrl || N(j).context?.endpoint !== N(tn) || !N(j).items.some((t) => t.id === e.id && t.deleteId?.sha256 === e.deleteId?.sha256) ? ri() : (await y.controller.delete(e.id), t === N(q) && (C(F, null), await ot(), t === N(q) && (n?.isConnected ? n.focus({ preventScroll: !0 }) : N(er)?.focus({ preventScroll: !0 }))));
	}
	async function ai(e) {
		let t = N(Y);
		await y.controller.register(e), await ot(), N(p) && t === N(Y) && !N(j)?.registration && N(er)?.focus({ preventScroll: !0 });
	}
	function O() {
		C(W, !1), C(cn, [], !0), C(U, -1), C(ln, null);
	}
	function oi(e, t) {
		return t.stopPropagation(), e.url ? ne(e.url, "URL", navigator, window) : !1;
	}
	function si(e, t) {
		let r = (N(j)?.items ?? []).flatMap((e) => {
			if (e.kind !== "image") return [];
			let t = dn({
				url: e.url,
				serverUrl: e.serverUrl,
				cacheSupported: N(st),
				basePath: "./",
				currentOrigin: window.location.origin
			});
			return t ? [{
				id: e.id,
				src: t,
				alt: n()("uploadedMedia.image"),
				type: "image"
			}] : [];
		}), i = r.findIndex((t) => t.id === e.id);
		i < 0 || (C(cn, r, !0), C(U, i, !0), C(ln, t, !0), C(W, !0));
	}
	var ci = {
		activate: m,
		suspend: g,
		isBusy: function() {
			return y.controller.busy;
		},
		isFullscreen: function() {
			return N(W);
		},
		invalidateSession: ni
	}, li = ce(), ui = z(li), di = (e) => {
		var r = os(), i = z(r), a = M(i), o = M(a), s = (e) => {
			var t = ca(), r = P(t, !0);
			L((e) => A(r, e), [() => n()("uploadedMedia.errors.authentication")]), R(e, t);
		}, u = (e) => {
			S(e, {
				showLoader: !0,
				text: !0
			});
		}, d = (e) => {
			var t = la(), r = z(t), i = P(r, !0), a = V(r, 2);
			$(a, {
				onClick: () => y.controller.configureSaved(x.value.pubkey),
				children: (e, t) => {
					k();
					var r = Q();
					L((e) => A(r, e), [() => n()("uploadedMedia.refresh")]), R(e, r);
				},
				$$slots: { default: !0 }
			}), L((e) => A(i, e), [() => n()("uploadedMedia.errors.invalidDestination")]), R(e, t);
		}, m = (e) => {
			var t = ca(), r = P(t, !0);
			L((e) => A(r, e), [() => n()("uploadedMedia.noServers")]), R(e, t);
		}, g = (e) => {
			var r = uo(), i = z(r), a = M(i);
			de(a, 21, () => y.value.destinations, (e) => e.id, (e, t) => {
				var n = ua(), r = P(n, !0), i = {};
				L(() => {
					A(r, N(t).name), i !== (i = N(t).id) && (n.value = (n.__value = i) ?? "");
				}), R(e, n);
			}), T(a);
			var o;
			se(a);
			var s = V(a, 2), l = (e) => {
				{
					let t = D(() => n()(x.value.type === "nosskey" && !N(j).loaded ? "nosskey.load_media" : "uploadedMedia.refresh")), r = D(() => n()(x.value.type === "nosskey" && !N(j).loaded ? "nosskey.load_media" : "uploadedMedia.refresh")), i = D(() => N(j).loading || !!N(j).deletingId || N(J));
					$(e, {
						shape: "square",
						contentLayout: "icon",
						className: "media-refresh-button",
						get ariaLabel() {
							return N(t);
						},
						get title() {
							return N(r);
						},
						onClick: () => {
							C(G, null), C(H, null), O(), y.controller.load();
						},
						get disabled() {
							return N(i);
						},
						children: (e, t) => {
							var n = da();
							let r;
							L(() => r = ue(n, "", r, { "mask-image": `url("${te}")` })), R(e, n);
						},
						$$slots: { default: !0 }
					});
				}
			};
			w(s, (e) => {
				N(j) && e(l);
			}), T(i), dt(i, (e) => C(ar, e), () => N(ar));
			var u = V(i, 2), d = (e) => {
				var r = lo(), i = z(r), a = (e) => {
					var t = eo(), r = M(t), i = P(r, !0), a = V(r, 2), o = P(a, !0), s = V(a, 2), c = P(s, !0);
					T(t), L((e, t, n) => {
						A(i, e), A(o, t), A(c, n);
					}, [
						() => n()("uploadedMedia.nostrBuild.unavailable"),
						() => n()("uploadedMedia.nostrBuild.account"),
						() => n()("uploadedMedia.nostrBuild.deleteFree")
					]), R(e, t);
				};
				w(i, (e) => {
					N(it) && e(a);
				});
				var o = V(i, 2), s = (e) => {
					var t = ce(), n = z(t);
					nt(n, () => N(Y), (e) => {
						{
							let t = D(() => h.value.displayName || h.value.name || "");
							ra(e, {
								get registration() {
									return N(j).registration;
								},
								get initialUsername() {
									return N(t);
								},
								onOpen: () => y.controller.openRegistration(),
								onCancel: () => y.controller.cancelRegistration(),
								onRegister: ai,
								onRefresh: async () => {
									let e = N(Y);
									await y.controller.load(), await ot(), N(p) && e === N(Y) && N(ar)?.querySelector("button")?.focus({ preventScroll: !0 });
								}
							});
						}
					}), R(e, t);
				};
				w(o, (e) => {
					N(j).registration && e(s);
				});
				var l = V(o, 2), u = (e) => {
					S(e, {
						showLoader: !0,
						text: !0
					});
				};
				w(l, (e) => {
					N(j).loading && !N(j).loaded && (!t.onInitialReady || N(c)) && e(u);
				});
				var d = V(l, 2), f = (e) => {
					var t = to(), r = M(t), i = P(r, !0), a = V(r, 2);
					{
						let e = D(() => !!N(j).deletingId || N(J));
						$(a, {
							variant: "primary",
							shape: "rounded",
							className: "nosskey-media-load-button",
							onClick: () => {
								C(G, null), C(H, null), O(), y.controller.load();
							},
							get disabled() {
								return N(e);
							},
							children: (e, t) => {
								k();
								var r = Q();
								L((e) => A(r, e), [() => n()("nosskey.load_media_button")]), R(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					T(t), L((e) => A(i, e), [() => n()("nosskey.load_media_hint")]), R(e, t);
				};
				w(d, (e) => {
					x.value.type !== "nosskey" || N(j).loaded || N(j).loading || N(j).error || N(j).registration || e(f);
				});
				var m = V(d, 2), g = (e) => {
					var t = ro(), r = z(t), i = P(r, !0), a = V(r, 2), o = (e) => {
						var t = no(), r = P(t, !0);
						L((e) => A(r, e), [() => n()("uploadedMedia.moreUnseen")]), R(e, t);
					};
					w(a, (e) => {
						N(j).hasMore && e(o);
					}), L((e) => A(i, e), [() => n()("uploadedMedia.empty")]), R(e, t);
				};
				w(m, (e) => {
					N(j).loaded && N(j).items.length === 0 && e(g);
				});
				var _ = V(m, 2);
				de(_, 21, () => N(j).items, (e) => e.id, (e, t) => {
					var r = oo();
					let i;
					var a = M(r);
					{
						let e = D(() => N(H) === N(t).id);
						ur(a, {
							get item() {
								return N(t);
							},
							get cacheSupported() {
								return N(st);
							},
							get active() {
								return N(e);
							},
							onOpenImage: (e) => si(N(t), e),
							onOpenVideo: () => {
								C(H, N(t).id, !0);
							},
							onCloseVideo: () => {
								C(H, null);
							}
						});
					}
					var o = V(a, 2);
					{
						let e = D(() => n()(`${N(t).kind}ContextMenu.copyUrl`)), r = D(() => n()(`${N(t).kind}ContextMenu.copyUrl`)), i = D(() => n()(`${N(t).kind}ContextMenu.copySuccess`)), a = D(() => !N(t).url);
						$(o, {
							variant: "copy",
							shape: "circle",
							contentLayout: "icon",
							className: "media-copy-button",
							get ariaLabel() {
								return N(e);
							},
							get title() {
								return N(r);
							},
							get floatingMessage() {
								return N(i);
							},
							get disabled() {
								return N(a);
							},
							onClick: (e) => oi(N(t), e),
							children: (e, t) => {
								var n = da();
								let r;
								L(() => r = ue(n, "", r, { "mask-image": `url("${re}")` })), R(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					var s = V(o, 2), c = M(s), l = M(c), u = P(l, !0), d = V(l, 2), f = M(d), p = (e) => {
						var n = io(), r = P(n, !0);
						L((e, t) => {
							B(n, "datetime", e), A(r, t);
						}, [() => (/* @__PURE__ */ new Date(N(t).uploadedAt * 1e3)).toISOString(), () => Z(N(t).uploadedAt)]), R(e, n);
					}, m = (e) => {
						var t = Q();
						L((e) => A(t, e), [() => n()("uploadedMedia.unknown")]), R(e, t);
					};
					w(f, (e) => {
						N(t).uploadedAt === void 0 ? e(m, -1) : e(p);
					}), T(d), T(c);
					var h = V(c, 2);
					{
						let e = D(() => N(j).deletingId === N(t).id ? n()("uploadedMedia.deleting") : n()("uploadedMedia.delete")), r = D(() => N(j).deletingId === N(t).id ? n()("uploadedMedia.deleting") : n()("uploadedMedia.delete")), i = D(() => !N(t).deleteId || N(j).loading || !!N(j).deletingId || N(J));
						$(h, {
							shape: "square",
							contentLayout: "icon",
							className: "media-delete-button",
							get ariaLabel() {
								return N(e);
							},
							get title() {
								return N(r);
							},
							get disabled() {
								return N(i);
							},
							onClick: (e) => {
								on = e.currentTarget, C(tn, N(j)?.context?.endpoint ?? null, !0), C(F, N(t), !0);
							},
							children: (e, t) => {
								var n = ao();
								let r;
								L(() => r = ue(n, "", r, { "mask-image": `url("${ee}")` })), R(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					T(s), T(r), L((e) => {
						B(r, "data-media-kind", N(t).kind), i = lt(r, 1, "svelte-hlt8mi", null, i, { "video-active": N(t).kind === "video" && N(H) === N(t).id }), A(u, e);
					}, [() => N(t).size === void 0 ? n()("uploadedMedia.unknown") : ti(N(t).size)]), R(e, r);
				}), T(_), dt(_, (e) => C(er, e), () => N(er));
				var v = V(_, 2), b = (e) => {
					var t = co(), r = z(t), i = (e) => {
						var t = ce(), n = z(t);
						nt(n, () => N(j).items.length, (e) => {
							var t = so();
							ie(t, () => (e) => {
								let t = N(Y);
								return un(N(tr), e, () => N(Y) === t && ei(!0));
							}), R(e, t);
						}), R(e, t);
					};
					w(r, (e) => {
						N(dr) && e(i);
					});
					var a = V(r, 2), o = M(a);
					{
						let e = D(() => N(j).loading || !!N(j).deletingId || N(J));
						$(o, {
							className: "media-load-more-button",
							onClick: () => ei(),
							get disabled() {
								return N(e);
							},
							children: (e, t) => {
								k();
								var r = Q();
								L((e) => A(r, e), [() => n()("uploadedMedia.loadMore")]), R(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					T(a), R(e, t);
				};
				w(v, (e) => {
					N(j).hasMore && !N(j).needsRefresh && e(b);
				}), R(e, r);
			};
			w(u, (e) => {
				N(j) && e(d);
			}), L((e) => {
				B(a, "aria-label", e), ae(a, "disabled", !!N(j)?.deletingId || N(J)), o !== (o = y.value.selectedId ?? "") && (a.value = (a.__value = o) ?? "", oe(a, o));
			}, [() => n()("uploadedMedia.server")]), et("change", a, (e) => y.controller.select(e.currentTarget.value)), R(e, r);
		};
		w(o, (e) => {
			x.value.isAuthenticated ? y.value.configuring ? e(u, 1) : y.value.configurationError ? e(d, 2) : y.value.destinations.length === 0 ? e(m, 3) : e(g, -1) : e(s);
		}), T(a), T(i), dt(i, (e) => C(tr, e), () => N(tr));
		var v = V(i, 2);
		{
			let e = D(() => !N(j)?.loading || !!N(j)?.error), t = D(() => N(j)?.error ? "alert" : "status");
			l(v, {
				get show() {
					return N(X);
				},
				variant: "anchor-bottom-right",
				get anchor() {
					return N(ar);
				},
				anchorRightOffset: 16,
				get showInfoIcon() {
					return N(e);
				},
				get role() {
					return N(t);
				},
				children: (e, t) => {
					var r = rs(), i = M(r), a = (e) => {
						var t = ns(), r = z(t), i = (e) => {
							var t = es(), r = P(t, !0);
							L((e) => A(r, e), [() => n()(`uploadedMedia.${N(cr)}`)]), R(e, t);
						};
						w(r, (e) => {
							N(cr) && e(i);
						});
						var a = V(r, 2), o = P(a, !0), s = V(a, 2), c = (e) => {
							var t = es(), r = P(t, !0);
							L((e) => A(r, e), [() => n()("uploadedMedia.retryAfter", { values: { time: new Date(N(j).error.retryAt).toLocaleTimeString() } })]), R(e, t);
						};
						w(s, (e) => {
							N(j).error.retryAt && e(c);
						});
						var l = V(s, 2), u = (e) => {
							var t = ts(), n = P(t, !0);
							L(() => A(n, N(j).error.diagnostic)), R(e, t);
						};
						w(l, (e) => {
							N(j).error.diagnostic && e(u);
						}), L((e) => A(o, e), [() => n()(`uploadedMedia.errors.${N(j).error.code === "invalidResponse" && N(rt) && !N(j).loaded ? "unavailable" : N(j).error.code}`)]), R(e, t);
					}, o = (e) => {
						S(e, {
							showLoader: !0,
							text: !0,
							loaderSize: 30
						});
					}, s = (e) => {
						var t = es(), r = P(t, !0);
						L((e) => A(r, e), [() => n()(`uploadedMedia.${N(cr)}`)]), R(e, t);
					};
					w(i, (e) => {
						N(j)?.error ? e(a) : N(j)?.loading ? e(o, 1) : N(cr) && e(s, 2);
					}), T(r), R(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var b = V(v, 2);
		nt(b, () => N(q), (e) => {
			{
				let t = D(() => !!N(F)), r = D(() => n()("uploadedMedia.confirmTitle")), i = D(() => n()("uploadedMedia.confirmDescription")), a = D(() => n()("uploadedMedia.delete"));
				_(e, {
					get open() {
						return N(t);
					},
					onOpenChange: (e) => {
						e || ri();
					},
					get title() {
						return N(r);
					},
					get description() {
						return N(i);
					},
					get confirmLabel() {
						return N(a);
					},
					onConfirm: ii,
					onCancel: ri,
					preventCloseWhileConfirming: !0,
					showConfirmSpinner: !0,
					closeOnConfirm: !1,
					children: (e, t) => {
						var r = ce(), i = z(r), a = (e) => {
							var t = as(), r = z(t), i = P(r, !0), a = V(r, 2), o = P(a, !0), s = V(a, 2), c = P(s, !0), l = V(s, 2), u = (e) => {
								var t = is(), n = P(t, !0);
								L(() => A(n, N(F).deleteId.sha256)), R(e, t);
							};
							w(l, (e) => {
								N(F).deleteId && e(u);
							});
							var d = V(l, 2), f = P(d, !0);
							L((e, t, n) => {
								A(i, e), A(o, t), A(c, N(tn) ?? N(F).serverUrl), A(f, n);
							}, [
								() => n()("uploadedMedia.confirmDescription"),
								() => n()(`uploadedMedia.${N(F).kind}`),
								() => N(F).url ?? n()("uploadedMedia.previewUnavailable")
							]), R(e, t);
						};
						w(i, (e) => {
							N(F) && e(a);
						}), R(e, r);
					},
					$$slots: { default: !0 }
				});
			}
		});
		var ne = V(b, 2);
		{
			let e = D(() => N(cn)[N(U)]?.src ?? ""), t = D(() => N(cn)[N(U)]?.alt ?? "");
			f(ne, {
				get src() {
					return N(e);
				},
				get alt() {
					return N(t);
				},
				onClose: O,
				get mediaList() {
					return N(cn);
				},
				get currentIndex() {
					return N(U);
				},
				onNavigate: (e) => {
					C(U, e, !0);
				},
				get openingFocusOrigin() {
					return N(ln);
				},
				get show() {
					return N(W);
				},
				set show(e) {
					C(W, e, !0);
				}
			});
		}
		R(e, r);
	};
	w(ui, (e) => {
		N(p) && e(di);
	}), R(e, li);
	var ea = at(ci);
	return i(), ea;
}
e(["change"]);
export { n as default };
