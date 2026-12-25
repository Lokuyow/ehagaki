import { Ar as e, Fi as t, H as n, Ha as r, Ii as i, N as a, Pi as o, U as s, V as c, Va as l, Yc as u, Zl as d, _a as f, a as p, aa as m, cn as h, fi as g, fn as _, ia as v, il as y, in as b, l as x, oa as S, sa as ee, ti as te, xn as ne } from "./App-B3jIg9zH.js";
import { $ as re, A as ie, At as ae, B as oe, D as se, E as ce, J as C, K as w, M as le, Mt as T, Nt as E, Q as D, R as ue, St as de, T as et, U as O, V as k, X as tt, Z as A, _t as nt, at as rt, b as it, et as at, f as ot, g as st, gt as j, ht as M, it as N, j as P, kt as ct, lt as F, mt as I, nt as lt, o as ut, ot as dt, pt as L, q as en, r as tn, s as nn, t as rn, ut as R, w as an, wt as z, x as B, xt as V, yt as H } from "./index-client-B10c4WQM.js";
import { n as on } from "./appRuntimeEnvironment-BuaWUgFN.js";
import { n as U, r as W, t as G } from "./uploadOperation-Dz6z8i7n.js";
import { a as K } from "./esm-BEXCbRCR.js";
import { n as sn } from "./listEdgeObserver-CuC4q6YD.js";
function cn(e, n, r) {
	try {
		let a = i({
			rawUrl: e,
			trustedUploadUrl: t(n),
			pageProtocol: r
		}).url;
		return new URL(a).toString();
	} catch {
		return null;
	}
}
function ln(e) {
	let t = new URL(e.currentOrigin), n = cn(e.url, e.serverUrl, t.protocol);
	if (!n) return null;
	let r = new URL(`${e.basePath.endsWith("/") ? e.basePath : `${e.basePath}/`}__ehagaki-image/upload-media`, t);
	return r.searchParams.set("url", n), r.searchParams.set("server", e.serverUrl), r.toString();
}
function un(e) {
	return !e.url || e.cacheSupported === null ? null : e.cacheSupported ? ln({
		url: e.url,
		serverUrl: e.serverUrl,
		basePath: e.basePath,
		currentOrigin: e.currentOrigin
	}) : e.url;
}
function dn() {
	let e = on();
	return e.serviceWorkerEnabled ? e.window?.navigator.serviceWorker?.controller ?? null : null;
}
async function q(e, t) {
	let n = await ne(e, t, 1500);
	return n.status === "reply" ? n.data : null;
}
function er(e) {
	return typeof e == "object" && !!e;
}
var J = null, tr = null;
async function nr() {
	let e = dn();
	return e ? (e === J && tr || (J = e, tr = q(e, { type: S }).then((e) => er(e) && e.version === 1 && e.supported === !0)), await tr) : (tr = J = null, !1);
}
async function rr(e) {
	if (!e.length) return !0;
	let t = dn();
	if (!t) return !0;
	let n = [...new Set(e)], r = !0;
	for (let e = 0; e < n.length; e += v.maxEntries) {
		let i = await q(t, {
			type: m,
			urls: n.slice(e, e + v.maxEntries)
		});
		r = er(i) && i.version === 1 && i.success === !0 && r;
	}
	return r;
}
var ir = C("<!> <!>", 1), ar = C("<button type=\"button\" class=\"image-open\"><img alt=\"\" referrerpolicy=\"no-referrer\" class=\"svelte-1gq8ela\"/></button>"), or = C("<div class=\"audio-preview svelte-1gq8ela\"><span class=\"audio-name svelte-1gq8ela\"> </span> <audio controls=\"\" preload=\"none\" class=\"svelte-1gq8ela\"></audio></div>"), sr = C("<span class=\"svg-icon\" aria-hidden=\"true\"></span>"), Y = C("<video controls=\"\" playsinline=\"\" preload=\"metadata\" class=\"svelte-1gq8ela\"><track kind=\"captions\"/></video> <!>", 3), X = C("<div class=\"video-placeholder svelte-1gq8ela\"><!></div>"), cr = C("<div><!></div>"), lr = {
	hash: "svelte-1gq8ela",
	code: ".preview.svelte-1gq8ela {position:relative;width:100%;min-width:0;aspect-ratio:1;}\n    /* Reserve room for close, copy, delete and native playback controls. */.preview-active.svelte-1gq8ela {min-height:204px;}\n    /* Audio spans the full row, so a short fixed height fits the name, player and overlay. */.preview-audio.svelte-1gq8ela {aspect-ratio:auto;height:172px;}.preview-empty.svelte-1gq8ela {display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;}img.svelte-1gq8ela, video.svelte-1gq8ela {display:block;width:100%;height:100%;}img.svelte-1gq8ela {object-fit:cover;}video.svelte-1gq8ela {position:absolute;inset:0;object-fit:contain;}video.svelte-1gq8ela, .video-placeholder.svelte-1gq8ela {background:#181818;}.video-placeholder.svelte-1gq8ela {width:100%;height:100%;display:grid;place-items:center;}.preview.svelte-1gq8ela button.image-open {display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:none;margin:0;padding:0;border:0;background:transparent;cursor:pointer;}.preview.svelte-1gq8ela button.media-video-button {padding:0;width:44px;height:44px;min-width:44px;color:white;}.preview.svelte-1gq8ela button.media-video-button:hover:not(:disabled) .svg-icon {background-color:white;}.preview.svelte-1gq8ela button.video-close {position:absolute;top:4px;right:4px;}.preview.svelte-1gq8ela button.video-open {width:56px;height:56px;}\n    /* Keep the name clear of the copy button and the player clear of the metadata overlay. */.audio-preview.svelte-1gq8ela {position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:52px 8px 64px;box-sizing:border-box;background:#181818;color:white;}.audio-name.svelte-1gq8ela {position:absolute;top:8px;left:8px;right:52px;font-size:.75rem;line-height:1.4;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}audio.svelte-1gq8ela {display:block;width:100%;min-width:0;}"
};
function ur(t, n) {
	ae(n, !0), le(t, lr);
	let r = () => nn(u, "$_", i), [i, a] = ut(), o = _("icons/play_arrow_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), s = V(!1), c = V(!1), d = V(void 0), p = z(() => un({
		url: n.item.url,
		serverUrl: n.item.serverUrl,
		cacheSupported: n.cacheSupported,
		basePath: "./",
		currentOrigin: window.location.origin
	}));
	function m(e) {
		return { destroy() {
			e.pause(), e.removeAttribute("src"), e.load();
		} };
	}
	async function h() {
		H(c, !0), n.item.url && n.cacheSupported && await rr([n.item.url]);
	}
	rn(() => {
		N(d)?.pause();
	});
	var g = cr();
	let v;
	var y = L(g), b = (e) => {
		{
			let t = z(() => r()("uploadedMedia.previewUnavailable"));
			f(e, { get text() {
				return N(t);
			} });
		}
	}, x = (e) => {
		var t = en(), i = I(t), a = (e) => {
			var t = ir(), n = I(t);
			{
				let e = z(() => r()("uploadedMedia.previewUnavailable"));
				f(n, { get text() {
					return N(e);
				} });
			}
			var i = j(n, 2);
			l(i, {
				onClick: () => {
					H(c, !1);
				},
				children: (e, t) => {
					T();
					var n = A();
					F((e) => O(n, e), [() => r()("uploadedMedia.retry")]), w(e, n);
				},
				$$slots: { default: !0 }
			}), w(e, t);
		}, o = (e) => {
			var t = ar(), i = M(t);
			F((e) => {
				B(t, "aria-label", e), B(i, "src", N(p));
			}, [() => r()("uploadedMedia.openImage")]), re("click", t, (e) => {
				e.currentTarget instanceof HTMLElement && n.onOpenImage?.(e.currentTarget);
			}), at("error", i, h), lt(i), w(e, t);
		};
		k(i, (e) => {
			N(c) ? e(a) : N(s) && n.cacheSupported !== null && N(p) && e(o, 1);
		}), w(e, t);
	}, S = (e) => {
		var t = or(), r = L(t), i = M(r, !0), a = j(r, 2);
		E(t), F((e, t) => {
			O(i, e), B(a, "src", n.item.url), B(a, "aria-label", t);
		}, [() => te(n.item.url), () => te(n.item.url)]), w(e, t);
	}, ee = (e) => {
		var t = Y(), i = I(t);
		ot(i, (e) => H(d, e), () => N(d)), P(i, (e) => m?.(e));
		var a = j(i, 2);
		{
			let e = z(() => r()("uploadedMedia.closeVideo")), t = z(() => r()("uploadedMedia.closeVideo"));
			l(a, {
				variant: "close",
				shape: "circle",
				contentLayout: "icon",
				className: "media-video-button video-close",
				get ariaLabel() {
					return N(e);
				},
				get title() {
					return N(t);
				},
				get onClick() {
					return n.onCloseVideo;
				},
				children: (e, t) => {
					var n = sr();
					w(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		F(() => B(i, "src", n.item.url)), at("ended", i, function(...e) {
			n.onCloseVideo?.apply(this, e);
		}), w(e, t);
	}, ne = (e) => {
		var t = X(), i = L(t);
		{
			let e = z(() => r()("uploadedMedia.openVideo")), t = z(() => r()("uploadedMedia.openVideo"));
			l(i, {
				variant: "close",
				shape: "circle",
				contentLayout: "icon",
				className: "media-video-button video-open",
				get ariaLabel() {
					return N(e);
				},
				get title() {
					return N(t);
				},
				get onClick() {
					return n.onOpenVideo;
				},
				children: (e, t) => {
					var n = sr();
					let r;
					F(() => r = ce(n, "", r, { "mask-image": `url("${o}")` })), w(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		E(t), w(e, t);
	};
	k(y, (e) => {
		n.item.url ? n.item.kind === "image" ? e(x, 1) : n.item.kind === "audio" ? e(S, 2) : n.active ? e(ee, 3) : e(ne, -1) : e(b);
	}), E(g), P(g, (t, n) => e?.(t, n), () => ({
		enabled: !0,
		rootMargin: "200px",
		onEnterView: () => {
			H(s, !0);
		}
	})), F(() => v = se(g, 1, "preview svelte-1gq8ela", null, v, {
		"preview-active": n.item.kind === "video" && n.active,
		"preview-audio": n.item.kind === "audio",
		"preview-empty": !n.item.url || n.item.kind === "image" && (N(c) || !N(s) || n.cacheSupported === null)
	})), w(t, g), ct(), a();
}
D(["click"]);
var Z = class extends Error {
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
function Q(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function ni(e) {
	e.assertSession(), W(e.signal);
	let t = ti(e.destination);
	if (!t) throw new Z("serverError");
	return t;
}
async function ri(e, t, n) {
	let r = new AbortController(), i = () => r.abort();
	e.signal?.addEventListener("abort", i, { once: !0 }), e.signal?.aborted && r.abort();
	let a = setTimeout(i, 2e4);
	try {
		e.assertSession();
		let i = await G(e.fetch(t, {
			...n,
			signal: r.signal,
			credentials: "omit",
			redirect: "error",
			cache: "no-store",
			referrerPolicy: "no-referrer"
		}), r.signal), a = await G(i.json(), r.signal);
		return e.assertSession(), {
			response: i,
			data: a
		};
	} finally {
		clearTimeout(a), e.signal?.removeEventListener("abort", i);
	}
}
async function $(e) {
	let t = ni(e), { response: n, data: r } = await ri(e, `${t.origin}/api/v2/domains`, { method: "GET" });
	if (!n.ok || !Q(r) || !Q(r.availableDomains)) return null;
	let i = r.availableDomains[t.domain];
	if (!Q(i) || i.requireinvite !== !1 || i.requirepayment !== !1 || i.maxsatoshi !== 0) return null;
	let a = i.minUsernameLength, o = i.maxUsernameLength;
	return typeof a != "number" || typeof o != "number" || !Number.isSafeInteger(a) || !Number.isSafeInteger(o) || a < 1 || o < a ? null : {
		minLength: a,
		maxLength: o
	};
}
function ii(e, t) {
	return /^[a-zA-Z0-9_-]+$/.test(e) && e.length >= t.minLength && e.length <= t.maxLength;
}
async function ai(e, t, n, r) {
	let i = ni(e);
	if (!ii(t, n)) throw new Z("invalidUsername");
	let a = `${i.origin}/api/v2/register`, o = {
		pubkey: e.expectedPubkey,
		username: t,
		domain: i.domain
	}, s, c;
	try {
		if (s = await G(e.authService.buildAuthHeader(a, "POST", o), e.signal), e.assertSession(), !s) throw Error();
	} catch {
		throw W(e.signal), new Z("authentication");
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
		throw W(e.signal), new Z("unknownRegistration");
	}
	let { response: l, data: u } = c;
	if ([
		400,
		401,
		422
	].includes(l.status) && Q(u) && u.status === "error" && u.message === "Invalid username format") throw new Z("invalidUsername");
	if (Q(u) && u.status === "error" && l.status === 406) {
		if (u.message === "Username already registered") throw new Z("usernameTaken");
		if (u.message === "Pubkey already registered") return "alreadyRegistered";
	}
	if (l.status === 429) throw new Z("rateLimited");
	if (l.status === 401 || l.status === 403) return "external";
	if (!l.ok || !Q(u) || u.status !== "success") throw new Z("unknownRegistration");
	if (u.otc === !0 || typeof u.payment_request == "string" && u.payment_request !== "" || typeof u.satoshi == "number" && u.satoshi > 0) return "external";
	if (u.otc !== !1 || u.payment_request !== "" || u.satoshi !== 0) throw new Z("unknownRegistration");
	return "registered";
}
var oi = C("<p class=\"svelte-1fagx79\"> </p> <div><!></div>", 1), si = C("<!> <!>", 1), ci = C("<p role=\"status\" class=\"svelte-1fagx79\"> </p> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a> <!>", 1), li = C("<p role=\"alert\" class=\"svelte-1fagx79\"> </p> <!> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a>", 1), ui = C("<p role=\"alert\" class=\"svelte-1fagx79\"> </p>"), di = C("<form class=\"svelte-1fagx79\"><label> </label> <input autocomplete=\"off\" autocapitalize=\"none\" required=\"\" class=\"svelte-1fagx79\"/> <p class=\"svelte-1fagx79\"> </p> <p class=\"svelte-1fagx79\"> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a></p> <!> <div class=\"actions svelte-1fagx79\"><!> <!></div></form>"), ea = C("<p class=\"target svelte-1fagx79\"> </p> <!>", 1), ta = C("<section class=\"registration svelte-1fagx79\"><!></section>"), na = {
	hash: "svelte-1fagx79",
	code: ".registration.svelte-1fagx79 {margin:8px 12px;padding:12px;border:1px solid var(--border);border-radius:var(--radius);min-width:0;overflow-wrap:anywhere;}form.svelte-1fagx79, .registration.svelte-1fagx79 {display:flex;flex-direction:column;gap:8px;}p.svelte-1fagx79 {margin:0;}.target.svelte-1fagx79 {font-weight:bold;}input.svelte-1fagx79 {box-sizing:border-box;width:100%;min-width:0;padding:8px;min-height:44px;font:inherit;color:var(--text);background:var(--dialog-bg);border:1px solid var(--border);border-radius:var(--radius);}.actions.svelte-1fagx79 {display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;}"
};
function ra(e, t) {
	let n = tt();
	ae(t, !0), le(e, na);
	let r = () => nn(u, "$_", i), [i, a] = ut(), o = V(""), s = V(""), c = V(void 0), d = V(void 0), p = z(() => t.registration.phase === "submitting"), m = z(() => !!t.registration.policy && ii(N(o), t.registration.policy)), h = z(() => t.registration.error && (!["usernameTaken", "invalidUsername"].includes(t.registration.error) || N(o) === N(s)) ? t.registration.error : null);
	function g() {
		H(o, t.initialUsername.trim(), !0), H(s, ""), t.onOpen();
	}
	function _() {
		t.onCancel(), rt().then(() => N(d)?.querySelector("button")?.focus({ preventScroll: !0 }));
	}
	R(() => {
		t.registration.phase === "ready" && rt().then(() => N(c)?.focus({ preventScroll: !0 }));
	});
	var v = ta(), y = L(v), b = (e) => {
		var t = oi(), n = I(t), i = M(n, !0), a = j(n, 2), o = L(a);
		l(o, {
			onClick: g,
			children: (e, t) => {
				T();
				var n = A();
				F((e) => O(n, e), [() => r()("uploadedMedia.registration.open")]), w(e, n);
			},
			$$slots: { default: !0 }
		}), E(a), F((e) => O(i, e), [() => r()("uploadedMedia.registration.offer")]), w(e, t);
	}, x = (e) => {
		var i = ea(), a = I(i), u = M(a, !0), d = j(a, 2), g = (e) => {
			var t = si(), n = I(t);
			f(n, {
				showLoader: !0,
				text: !0
			});
			var i = j(n, 2);
			l(i, {
				onClick: _,
				children: (e, t) => {
					T();
					var n = A();
					F((e) => O(n, e), [() => r()("common.cancel")]), w(e, n);
				},
				$$slots: { default: !0 }
			}), w(e, t);
		}, v = (e) => {
			var n = ci(), i = I(n), a = M(i, !0), o = j(i, 2), s = M(o, !0), c = j(o, 2);
			l(c, {
				onClick: () => t.onRefresh(),
				children: (e, t) => {
					T();
					var n = A();
					F((e) => O(n, e), [() => r()("uploadedMedia.refresh")]), w(e, n);
				},
				$$slots: { default: !0 }
			}), F((e, n) => {
				O(a, e), B(o, "href", t.registration.target.registrationUrl), O(s, n);
			}, [() => r()("uploadedMedia.registration.external"), () => r()("uploadedMedia.registration.official")]), w(e, n);
		}, y = (e) => {
			var n = li(), i = I(n), a = M(i, !0), o = j(i, 2);
			l(o, {
				onClick: () => t.onRefresh(),
				children: (e, t) => {
					T();
					var n = A();
					F((e) => O(n, e), [() => r()("uploadedMedia.refresh")]), w(e, n);
				},
				$$slots: { default: !0 }
			});
			var s = j(o, 2), c = M(s, !0);
			F((e, n) => {
				O(a, e), B(s, "href", t.registration.target.registrationUrl), O(c, n);
			}, [() => r()("uploadedMedia.registration.errors.unknownRegistration"), () => r()("uploadedMedia.registration.official")]), w(e, n);
		}, b = (e) => {
			var i = di(), a = L(i), u = M(a, !0), d = j(a, 2);
			it(d), B(d, "spellcheck", !1), ot(d, (e) => H(c, e), () => N(c));
			var f = j(d, 2), g = M(f, !0), v = j(f, 2), y = L(v), b = j(y), x = M(b, !0);
			E(v);
			var S = j(v, 2), ee = (e) => {
				var t = ui(), i = M(t, !0);
				F((e) => {
					B(t, "id", `${n}-error`), O(i, e);
				}, [() => r()(`uploadedMedia.registration.errors.${N(h)}`)]), w(e, t);
			};
			k(S, (e) => {
				N(h) && e(ee);
			});
			var te = j(S, 2), ne = L(te);
			l(ne, {
				onClick: _,
				children: (e, t) => {
					T();
					var n = A();
					F((e) => O(n, e), [() => r()("common.cancel")]), w(e, n);
				},
				$$slots: { default: !0 }
			});
			var re = j(ne, 2);
			{
				let e = z(() => !N(m) || N(p));
				l(re, {
					type: "submit",
					variant: "primary",
					get disabled() {
						return N(e);
					},
					children: (e, t) => {
						T();
						var n = A();
						F((e) => O(n, e), [() => r()(N(p) ? "uploadedMedia.registration.submitting" : "uploadedMedia.registration.submit")]), w(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			E(te), E(i), F((e, r, o, s, c) => {
				B(i, "aria-busy", N(p)), B(a, "for", n), O(u, e), B(d, "id", n), d.disabled = N(p), B(d, "aria-describedby", `${n}-help${N(h) ? ` ${n}-error` : ""}`), B(d, "aria-invalid", r), B(f, "id", `${n}-help`), O(g, o), O(y, `${s ?? ""} `), B(b, "href", t.registration.target.termsUrl), O(x, c);
			}, [
				() => r()("uploadedMedia.registration.username"),
				() => !N(m) || !!N(h) && ["invalidUsername", "usernameTaken"].includes(N(h)),
				() => r()("uploadedMedia.registration.usernameHelp", { values: {
					min: t.registration.policy.minLength,
					max: t.registration.policy.maxLength
				} }),
				() => r()("uploadedMedia.registration.agreement"),
				() => r()("uploadedMedia.registration.terms")
			]), at("submit", i, (e) => {
				e.preventDefault(), N(m) && !N(p) && (H(s, N(o), !0), t.onRegister(N(o)));
			}), st(d, () => N(o), (e) => H(o, e)), w(e, i);
		};
		k(d, (e) => {
			t.registration.phase === "loading" ? e(g) : t.registration.phase === "external" ? e(v, 1) : t.registration.phase === "unknown" ? e(y, 2) : e(b, -1);
		}), F(() => O(u, t.registration.target.domain)), w(e, i);
	};
	k(y, (e) => {
		t.registration.phase === "offer" ? e(b) : e(x, -1);
	}), E(v), ot(v, (e) => H(d, e), () => N(d)), F((e) => B(v, "aria-label", e), [() => r()("uploadedMedia.registration.title")]), w(e, v), ct(), a();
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
		for (let e of this.states.values()) e.abort?.abort(), e.generation++, e.deletingId && e.deleteDispatched && (e.error = new s("unknownDelete"), oa(e)), e.loading = !1, e.deletingId = null, e.deleteDispatched = !1, this.stopRegistration(e);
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
		return (this.deps.auth ?? y).value.type !== "nosskey";
	}
	async configureSaved(e) {
		if (!this.active) return;
		let t = (this.deps.auth ?? y).value;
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
		let n = this.epoch, r = ++this.configurationGeneration, i = () => this.active && n === this.epoch && r === this.configurationGeneration && this.pubkey === e && (this.deps.auth ?? y).value.isAuthenticated && (this.deps.auth ?? y).value.type !== "npub" && (this.deps.auth ?? y).value.pubkey === e;
		this.configuring = !0, this.configurationError = null, this.emit();
		try {
			let t = await this.deps.loadDestinations?.(e) ?? [];
			i() && this.configure(e, t);
		} catch {
			i() && (this.configurationError = new s("invalidDestination"));
		} finally {
			i() && (this.configuring = !1, this.emit());
		}
	}
	configure(e, t) {
		if (e !== this.pubkey && this.invalidate(), this.pubkey = e, this.configurationGeneration++, this.configuring = !1, this.configurationError = null, this.savedDestinationsRead = !0, !e) {
			this.emit();
			return;
		}
		this.destinations = t.filter((e) => e.protocol !== "custom-http").map((t) => x(t, {
			pubkeyHex: e,
			npub: K.npubEncode(e)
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
				e?.abort?.abort(), e && (e.deletingId && e.deleteDispatched && (e.error = new s("unknownDelete"), oa(e)), e.generation++, e.loading = !1, e.deletingId = null, e.deleteDispatched = !1, this.stopRegistration(e));
			}
			this.selectedId = e, this.emit(), this.autoLoadEnabled && !this.states.get(e)?.loaded && this.load();
		}
	}
	begin(e) {
		e.abort?.abort();
		let t = new AbortController();
		e.abort = t;
		let n = ++e.generation, r = this.epoch, i = this.pubkey, a = { ...e.destination }, o = () => this.active && (this.deps.auth ?? y).value.isAuthenticated && (this.deps.auth ?? y).value.type !== "npub" && (this.deps.auth ?? y).value.pubkey === i && this.epoch === r && this.pubkey === i && this.states.get(a.id) === e && e.generation === n && !t.signal.aborted, s = () => {
			if (!o()) throw U();
			d(this.deps.auth ?? y, i);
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
				}) ?? c({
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
				let e = (this.deps.auth ?? y).value;
				if (!e.isAuthenticated || e.type === "npub" || e.pubkey !== this.pubkey || !t.localSnapshot.length) return;
				t.error = null, t.items.push(...t.localSnapshot.splice(0, 24)), this.emit();
			} else (!e || !t.loaded || t.needsRefresh || t.nextPage) && (!(e = e && !t.needsRefresh && !!t.nextPage) && t.localSnapshot !== null && oa(t), e || (t.notice = null), t.registration = null, await this.loadPage(t, e));
		}
	}
	async loadPage(e, t, r = this.begin(e)) {
		e.loading = !0, e.error = null, this.emit();
		try {
			let n = (this.deps.getAdapter ?? a)(e.destination.protocol);
			if (!n.listMediaPage || !n.deleteMedia) throw new s("unavailable");
			let i = await n.listMediaPage({
				...r.params,
				page: t ? e.nextPage : null,
				context: t ? e.context : null
			});
			if (r.params.assertSession(), !r.current()) return;
			if (i.localSnapshot && (e.destination.protocol !== "blossom" || i.nextPage)) throw new s("invalidResponse");
			let o = i.nextPage?.protocol === "blossom" ? i.nextPage.cursor : null;
			if (t && o && e.cursors.has(o)) throw new s("invalidResponse");
			if (t || e.cursors.clear(), o && e.cursors.add(o), i.localSnapshot) {
				let n = new Set(t ? e.items.map((e) => e.id) : []);
				e.localSnapshot = [...new Map(i.items.map((e) => [e.id, e])).values()].filter((e) => !n.has(e.id)), e.items = [...t ? e.items : [], ...e.localSnapshot.splice(0, 24)];
			} else {
				let n = t ? [...e.items, ...i.items] : i.items;
				e.items = [...new Map(n.map((e) => [e.id, e])).values()], e.localSnapshot = null;
			}
			e.excludedCount = (t ? e.excludedCount : 0) + i.excludedCount, e.invalidCount = (t ? e.invalidCount : 0) + i.invalidCount, e.nextPage = i.nextPage, e.context = i.context, e.loaded = !0, e.support = "supported", e.needsRefresh = !1;
		} catch (t) {
			if (!r.current()) return;
			e.error = n(t);
			let i = ti(e.destination);
			i && [401, 403].includes(e.error.status ?? 0) && (e.registration = {
				target: i,
				phase: "offer",
				policy: null,
				error: null
			}), e.error.code === "unavailable" && (e.support = "unavailable"), e.error.code === "invalidResponse" && oa(e);
		} finally {
			r.current() && (e.loading = !1, this.emit());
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
			let n = await $(t.params);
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
			let i = await ai(n.params, e, r, () => {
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
			let r = e instanceof Z ? e.code : "serverError";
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
		let t = this.selectedId ? this.states.get(this.selectedId) : void 0, r = t?.items.find((t) => t.id === e);
		if (!this.active || !t || !r?.deleteId || !t.context || t.loading || this.busy || !this.pubkey) return !1;
		let i = this.begin(t), o = r.deleteId.sha256, c = r.kind === "image" ? [...new Set(t.items.filter((e) => e.kind === "image" && e.deleteId?.sha256 === o && e.url).map((e) => e.url))] : [];
		t.deletingId = r.id, t.deleteDispatched = !1, t.error = null, t.notice = null, t.registration = null, this.emit();
		try {
			let e = (this.deps.getAdapter ?? a)(t.destination.protocol);
			if (!e.deleteMedia) throw new s("unavailable");
			if (await e.deleteMedia({
				...i.params,
				item: r,
				context: t.context
			}), i.current() && (t.deleteDispatched = !1, t.items = t.items.filter((e) => e.deleteId?.sha256 !== o), oa(t), t.notice = "deleted", this.emit()), c.length) {
				let e = async () => {
					try {
						return await this.deps.evictImages(c);
					} catch {
						return !1;
					}
				}, n = await e();
				!n && i.current() && (n = await e()), !n && i.current() && (t.notice = "cacheCleanupFailed");
			}
			return i.current() && this.autoLoadEnabled && await this.loadPage(t, !1, i), !0;
		} catch (e) {
			return i.current() && (t.error = n(e), t.error.code === "unknownDelete" && oa(t)), !1;
		} finally {
			i.current() && (t.deletingId = null, t.deleteDispatched = !1, this.emit());
		}
	}
};
function ca() {
	let e = V(nt(ia()));
	return {
		get value() {
			return N(e);
		},
		controller: new sa({
			loadDestinations: (e) => o.getAll(e),
			evictImages: rr,
			onChange: (t) => {
				H(e, t, !0);
			}
		})
	};
}
var la = C("<p class=\"media-status svelte-hlt8mi\" role=\"status\"> </p>"), ua = C("<p class=\"media-status svelte-hlt8mi\" role=\"alert\"> </p> <!>", 1), da = C("<option class=\"svelte-hlt8mi\"> </option>"), eo = C("<span class=\"svg-icon\" aria-hidden=\"true\"></span>"), to = C("<div class=\"media-status nostr-build-help svelte-hlt8mi\" role=\"status\"><p class=\"svelte-hlt8mi\"> </p> <a href=\"https://account.nostr.build/\" target=\"_blank\" rel=\"noopener noreferrer\" tabindex=\"0\" class=\"svelte-hlt8mi\"> </a> <a href=\"https://nostr.build/delete/\" target=\"_blank\" rel=\"noopener noreferrer\" tabindex=\"0\" class=\"svelte-hlt8mi\"> </a></div>"), no = C("<div class=\"nosskey-media-start svelte-hlt8mi\"><p class=\"media-status svelte-hlt8mi\"> </p> <!></div>"), ro = C("<p class=\"media-status svelte-hlt8mi\"> </p>"), io = C("<p class=\"media-status svelte-hlt8mi\"> </p> <!>", 1), ao = C("<time> </time>"), oo = C("<span class=\"svg-icon media-delete-icon svelte-hlt8mi\" aria-hidden=\"true\"></span>"), so = C("<article><!> <!> <div class=\"media-overlay svelte-hlt8mi\"><div class=\"media-metadata svelte-hlt8mi\"><span> </span> <span><!></span></div> <!></div></article>"), co = C("<div class=\"media-load-sentinel svelte-hlt8mi\" aria-hidden=\"true\"></div>"), lo = C("<!> <div class=\"list-end-actions svelte-hlt8mi\"><!></div>", 1), uo = C("<!> <!> <!> <!> <!> <div class=\"media-list svelte-hlt8mi\" tabindex=\"-1\"></div> <!>", 1), es = C("<div class=\"media-toolbar svelte-hlt8mi\"><select class=\"media-server-select svelte-hlt8mi\"></select> <!></div> <!>", 1), ts = C("<p class=\"svelte-hlt8mi\"> </p>"), ns = C("<p class=\"diagnostic svelte-hlt8mi\"> </p>"), rs = C("<!> <p class=\"svelte-hlt8mi\"> </p> <!> <!>", 1), is = C("<div class=\"media-feedback svelte-hlt8mi\"><!></div>"), as = C("<p class=\"server-url svelte-hlt8mi\"> </p>"), os = C("<p class=\"svelte-hlt8mi\"> </p> <p class=\"svelte-hlt8mi\"> </p> <p class=\"server-url svelte-hlt8mi\"> </p> <!> <p class=\"server-url svelte-hlt8mi\"> </p>", 1), ss = C("<div class=\"uploaded-media-dialog uploaded-media-content svelte-hlt8mi\"><div class=\"media-management svelte-hlt8mi\"><!></div></div> <!> <!> <!>", 1), cs = {
	hash: "svelte-hlt8mi",
	code: ".uploaded-media-content.svelte-hlt8mi {background:var(--dialog-bg);flex:1;min-height:0;overflow:auto;width:100%;}.media-management.svelte-hlt8mi {flex:none;width:100%;min-width:0;display:flex;flex-direction:column;}.uploaded-media-dialog button {height:auto;min-height:44px;max-width:100%;padding:8px 12px;}.uploaded-media-dialog button.image-open {display:block;width:100%;height:100%;min-height:0;max-width:none;margin:0;padding:0;border:none;background:transparent;cursor:pointer;}p.svelte-hlt8mi {margin:0;}.media-toolbar.svelte-hlt8mi {display:grid;grid-template-columns:minmax(0, 1fr) 44px;gap:4px;padding:8px;}.media-status.svelte-hlt8mi {margin:8px 12px;}.nosskey-media-start.svelte-hlt8mi {display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 12px;text-align:center;}.nosskey-media-start.svelte-hlt8mi .media-status:where(.svelte-hlt8mi) {margin:0;}.uploaded-media-dialog button.nosskey-media-load-button {min-width:160px;min-height:44px;}.nostr-build-help.svelte-hlt8mi {display:flex;flex-direction:column;gap:4px;min-width:0;padding:12px;border:1px solid var(--border);border-radius:var(--radius);overflow-wrap:anywhere;}.nostr-build-help.svelte-hlt8mi a:where(.svelte-hlt8mi) {display:flex;align-items:center;align-self:flex-start;min-height:44px;max-width:100%;}.media-feedback.svelte-hlt8mi {overflow-wrap:anywhere;}.media-server-select.svelte-hlt8mi {width:100%;min-width:0;min-height:44px;max-width:100%;padding:8px 32px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.media-server-select.svelte-hlt8mi option:where(.svelte-hlt8mi) {background:var(--dialog-bg);color:var(--text);}.list-end-actions.svelte-hlt8mi {display:flex;width:100%;padding:10px;box-sizing:border-box;}.uploaded-media-dialog button.media-load-more-button {width:100%;}.media-load-sentinel.svelte-hlt8mi {height:1px;}.uploaded-media-dialog button.media-refresh-button {width:44px;height:44px;padding:0;background:transparent;border:none;}.uploaded-media-dialog button.media-delete-button {flex:none;padding:0;background:transparent;border:none;color:white;--text: white;width:44px;min-width:44px;max-width:44px;height:44px;min-height:44px;max-height:44px;}.uploaded-media-dialog button.media-delete-button:hover:not(:disabled) {background:rgb(255 255 255 / 15%);color:white;}.uploaded-media-dialog button.media-delete-button:hover:not(:disabled) .svg-icon {background-color:white;}.uploaded-media-dialog button.media-delete-button:focus-visible {outline:2px solid white;outline-offset:-2px;}.media-delete-icon.svelte-hlt8mi {width:24px;height:24px;--svg: currentColor;}.server-url.svelte-hlt8mi, .diagnostic.svelte-hlt8mi {overflow-wrap:anywhere;font-size:.875rem;}\n    /* Full-row audio cards would otherwise leave a one-cell hole; let later tiles backfill it. */.media-list.svelte-hlt8mi {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));grid-auto-flow:row dense;gap:2px;}article.svelte-hlt8mi {position:relative;min-width:0;align-self:start;}article[data-media-kind=\"audio\"].svelte-hlt8mi {grid-column:1 / -1;}.uploaded-media-dialog button.media-copy-button {position:absolute;top:4px;right:4px;z-index:1;width:44px;min-width:44px;height:44px;min-height:44px;padding:0;color:white;--text: white;}.uploaded-media-dialog button.media-copy-button:hover:not(:disabled) .svg-icon {background-color:white;}.video-active.svelte-hlt8mi button.media-copy-button {top:52px;}.media-overlay.svelte-hlt8mi {position:absolute;inset:auto 0 0;display:flex;align-items:flex-end;justify-content:space-between;gap:4px;padding:16px 4px 4px 8px;color:white;background:linear-gradient(transparent, rgb(0 0 0 / 70%));pointer-events:none;}.media-metadata.svelte-hlt8mi {min-width:0;align-self:center;display:flex;flex-direction:column;font-size:.6875rem;line-height:1.5;overflow-wrap:anywhere;text-shadow:0 1px 2px rgb(0 0 0 / 70%);}.media-overlay.svelte-hlt8mi button {pointer-events:auto;}\n    /* Keep native video playback controls available beneath the overlay. */.video-active.svelte-hlt8mi .media-overlay:where(.svelte-hlt8mi) {bottom:56px;}"
};
function ls(e, t) {
	ae(t, !0), le(e, cs);
	let n = () => nn(u, "$_", i), [i, a] = ut(), o = tn(t, "onBusyChange", 3, () => void 0), s = V(!1), c = V(!1), d = V(!1), m = z(() => t.show && !N(d));
	function v() {
		H(d, !1), S.controller.activate();
	}
	function x() {
		N(D)?.loading && H(q, null), H(d, !0), er++, de(J), H(P, null), H(U, null), N(dn)?.querySelectorAll("audio").forEach((e) => e.pause()), H(ir, !0), $(), S.controller.suspend();
	}
	let S = ca(), te = _("icons/delete_forever_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), ne = _("icons/refresh_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), C = _("icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), D = z(() => S.value.current), tt = z(() => !!N(D) && /^https?:\/\/nostpic\.com(?::\d+)?(?:\/|$)/i.test(N(D).destination.serverUrl));
	function it(e) {
		try {
			let t = new URL(e);
			return t.origin === "https://nostr.build" && !t.username && !t.password && !t.search && !t.hash && ["/", "/api/v2/nip96/upload"].includes(t.pathname.replace(/\/$/, "") || "/");
		} catch {
			return !1;
		}
	}
	let at = z(() => N(D)?.destination.protocol === "nip96" && it(N(D).destination.serverUrl) && N(D).error?.code === "unavailable" && N(D).error.status === 405), st = V(null), P = V(null), lt = V(null), on = null, U = V(null), W = V(nt([])), G = V(-1), K = V(!1), cn = V(null), ln = V(void 0), dn = V(null), q = V(null), er = 0, J = V(0), tr = null, rr = V(null), ir = V(!1), ar = null, or = z(() => N(D)?.notice ?? null), sr = z(() => !!N(D)?.deletingId), Y = z(() => N(D)?.registration?.phase === "submitting"), X = z(() => [
		y.value.pubkey,
		N(D)?.destination.id,
		N(D)?.destination.protocol,
		N(D)?.destination.serverUrl,
		N(D)?.destination.resolvedUploadUrl,
		N(D)?.destination.nip96ServerUrl,
		N(D)?.destination.nip96UrlMode
	].join("\n")), cr = z(() => N(m) && !N(P) && !N(sr) && !N(at) && !!(N(D)?.error && !N(D).registration || N(D)?.loading && N(D).loaded || N(or) && !N(ir))), lr = z(() => N(m) && y.value.isAuthenticated && N(D)?.loaded && N(D).items.length > 0 && N(D).hasMore && !N(D).loading && !N(D).error && !N(D).needsRefresh && !N(sr) && !N(Y) && !N(P) && !N(K) && (N(q)?.owner !== N(X) || N(q).itemCount !== N(D).items.length));
	function Z(e = !1) {
		let t = N(D);
		return !N(m) || !t?.hasMore || t.loading || t.needsRefresh || N(sr) || N(Y) || e && !N(lr) ? !1 : (H(q, {
			owner: N(X),
			itemCount: t.items.length
		}), S.controller.load(!0), !0);
	}
	R(() => {
		let e = N(or), t = N(sr), n = N(X), r = ar !== null && ar !== n;
		ar = n;
		let i = r || !dt(() => N(m));
		if (H(ir, i, !0), !e || t || i) return;
		let a = setTimeout(() => {
			H(ir, !0);
		}, 3500);
		return () => clearTimeout(a);
	}), R(() => {
		let e = t.show;
		dt(() => e ? v() : x());
	});
	function dr(e) {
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
	function ei(e) {
		return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(void 0, {
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit"
		});
	}
	function ti() {
		de(J), tr = null, H(q, null), H(P, null), H(U, null), $(), S.controller.invalidate();
	}
	R(() => {
		let e = N(m), t = y.value, n = p.value.destinations;
		dt(() => {
			if (!e) return;
			S.controller.activate();
			let r = t.isAuthenticated ? t.pubkey : null;
			n.length ? S.controller.configure(r, n) : S.controller.configureSaved(r), H(s, !0);
		});
	}), R(() => {
		N(m) && !N(c) && t.onInitialReady && N(s) && !S.value.configuring && (!y.value.isAuthenticated || S.value.configurationError || S.value.destinations.length === 0 || y.value.type === "nosskey" || N(D)?.loaded || N(D)?.items.length || N(D)?.error) && (H(c, !0), t.onInitialReady());
	}), R(() => {
		if (!N(m) || N(st) !== null) return;
		let e = ++er;
		nr().then((t) => {
			e === er && H(st, t, !0);
		});
	}), R(() => {
		let e = S.value.selectedId, t = `${y.value.pubkey}
${e}
${N(D)?.destination.protocol}
${N(D)?.destination.serverUrl}
${N(D)?.context?.endpoint}`;
		dt(() => {
			t !== tr && (tr = t, de(J), H(P, null), H(U, null), $());
		});
	}), R(() => {
		let e = N(D);
		dt(() => {
			N(P) && (e?.destination.serverUrl !== N(P).serverUrl || e?.context?.endpoint !== N(lt) || !e.deletingId && !e.items.some((e) => e.id === N(P)?.id)) && H(P, null), N(U) && !e?.items.some((e) => e.id === N(U)) && H(U, null);
			let t = N(W)[N(G)]?.id;
			N(K) && t && !e?.items.some((e) => e.id === t && e.kind === "image") && $();
		});
	}), R(() => {
		o()(!!N(D)?.deletingId || N(Y));
	}), rn(() => {
		er++, ti();
	});
	function Q() {
		let e = N(J), t = on;
		H(P, null), rt().then(() => e === N(J) && t?.isConnected && t.focus({ preventScroll: !0 }));
	}
	async function ni() {
		let e = N(P), t = N(J), n = on;
		!e || N(D)?.destination.serverUrl !== e.serverUrl || N(D).context?.endpoint !== N(lt) || !N(D).items.some((t) => t.id === e.id && t.deleteId?.sha256 === e.deleteId?.sha256) ? Q() : (await S.controller.delete(e.id), t === N(J) && (H(P, null), await rt(), t === N(J) && (n?.isConnected ? n.focus({ preventScroll: !0 }) : N(ln)?.focus({ preventScroll: !0 }))));
	}
	async function ri(e) {
		let t = N(X);
		await S.controller.register(e), await rt(), N(m) && t === N(X) && !N(D)?.registration && N(ln)?.focus({ preventScroll: !0 });
	}
	function $() {
		H(K, !1), H(W, [], !0), H(G, -1), H(cn, null);
	}
	function ii(e, t) {
		return t.stopPropagation(), e.url ? g(e.url, "URL", navigator, window) : !1;
	}
	function ai(e, t) {
		let r = (N(D)?.items ?? []).flatMap((e) => {
			if (e.kind !== "image") return [];
			let t = un({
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
		i < 0 || (H(W, r, !0), H(G, i, !0), H(cn, t, !0), H(K, !0));
	}
	var oi = {
		activate: v,
		suspend: x,
		isBusy: function() {
			return S.controller.busy;
		},
		isFullscreen: function() {
			return N(K);
		},
		invalidateSession: ti
	}, si = en(), ci = I(si), li = (e) => {
		var i = ss(), a = I(i), o = L(a), s = L(o), u = (e) => {
			var t = la(), r = M(t, !0);
			F((e) => O(r, e), [() => n()("uploadedMedia.errors.authentication")]), w(e, t);
		}, d = (e) => {
			f(e, {
				showLoader: !0,
				text: !0
			});
		}, p = (e) => {
			var t = ua(), r = I(t), i = M(r, !0), a = j(r, 2);
			l(a, {
				onClick: () => S.controller.configureSaved(y.value.pubkey),
				children: (e, t) => {
					T();
					var r = A();
					F((e) => O(r, e), [() => n()("uploadedMedia.refresh")]), w(e, r);
				},
				$$slots: { default: !0 }
			}), F((e) => O(i, e), [() => n()("uploadedMedia.errors.invalidDestination")]), w(e, t);
		}, g = (e) => {
			var t = la(), r = M(t, !0);
			F((e) => O(r, e), [() => n()("uploadedMedia.noServers")]), w(e, t);
		}, _ = (e) => {
			var r = es(), i = I(r), a = L(i);
			ue(a, 21, () => S.value.destinations, (e) => e.id, (e, t) => {
				var n = da(), r = M(n, !0), i = {};
				F(() => {
					O(r, N(t).name), i !== (i = N(t).id) && (n.value = (n.__value = i) ?? "");
				}), w(e, n);
			}), E(a);
			var o;
			an(a);
			var s = j(a, 2), u = (e) => {
				{
					let t = z(() => n()(y.value.type === "nosskey" && !N(D).loaded ? "nosskey.load_media" : "uploadedMedia.refresh")), r = z(() => n()(y.value.type === "nosskey" && !N(D).loaded ? "nosskey.load_media" : "uploadedMedia.refresh")), i = z(() => N(D).loading || !!N(D).deletingId || N(Y));
					l(e, {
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
							H(q, null), H(U, null), $(), S.controller.load();
						},
						get disabled() {
							return N(i);
						},
						children: (e, t) => {
							var n = eo();
							let r;
							F(() => r = ce(n, "", r, { "mask-image": `url("${ne}")` })), w(e, n);
						},
						$$slots: { default: !0 }
					});
				}
			};
			k(s, (e) => {
				N(D) && e(u);
			}), E(i), ot(i, (e) => H(rr, e), () => N(rr));
			var d = j(i, 2), p = (e) => {
				var r = uo(), i = I(r), a = (e) => {
					var t = to(), r = L(t), i = M(r, !0), a = j(r, 2), o = M(a, !0), s = j(a, 2), c = M(s, !0);
					E(t), F((e, t, n) => {
						O(i, e), O(o, t), O(c, n);
					}, [
						() => n()("uploadedMedia.nostrBuild.unavailable"),
						() => n()("uploadedMedia.nostrBuild.account"),
						() => n()("uploadedMedia.nostrBuild.deleteFree")
					]), w(e, t);
				};
				k(i, (e) => {
					N(at) && e(a);
				});
				var o = j(i, 2), s = (e) => {
					var t = en(), n = I(t);
					oe(n, () => N(X), (e) => {
						{
							let t = z(() => h.value.displayName || h.value.name || "");
							ra(e, {
								get registration() {
									return N(D).registration;
								},
								get initialUsername() {
									return N(t);
								},
								onOpen: () => S.controller.openRegistration(),
								onCancel: () => S.controller.cancelRegistration(),
								onRegister: ri,
								onRefresh: async () => {
									let e = N(X);
									await S.controller.load(), await rt(), N(m) && e === N(X) && N(rr)?.querySelector("button")?.focus({ preventScroll: !0 });
								}
							});
						}
					}), w(e, t);
				};
				k(o, (e) => {
					N(D).registration && e(s);
				});
				var u = j(o, 2), d = (e) => {
					f(e, {
						showLoader: !0,
						text: !0
					});
				};
				k(u, (e) => {
					N(D).loading && !N(D).loaded && (!t.onInitialReady || N(c)) && e(d);
				});
				var p = j(u, 2), g = (e) => {
					var t = no(), r = L(t), i = M(r, !0), a = j(r, 2);
					{
						let e = z(() => !!N(D).deletingId || N(Y));
						l(a, {
							variant: "primary",
							shape: "rounded",
							className: "nosskey-media-load-button",
							onClick: () => {
								H(q, null), H(U, null), $(), S.controller.load();
							},
							get disabled() {
								return N(e);
							},
							children: (e, t) => {
								T();
								var r = A();
								F((e) => O(r, e), [() => n()("nosskey.load_media_button")]), w(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					E(t), F((e) => O(i, e), [() => n()("nosskey.load_media_hint")]), w(e, t);
				};
				k(p, (e) => {
					y.value.type !== "nosskey" || N(D).loaded || N(D).loading || N(D).error || N(D).registration || e(g);
				});
				var _ = j(p, 2), v = (e) => {
					var t = io(), r = I(t), i = M(r, !0), a = j(r, 2), o = (e) => {
						var t = ro(), r = M(t, !0);
						F((e) => O(r, e), [() => n()("uploadedMedia.moreUnseen")]), w(e, t);
					};
					k(a, (e) => {
						N(D).hasMore && e(o);
					}), F((e) => O(i, e), [() => n()("uploadedMedia.empty")]), w(e, t);
				};
				k(_, (e) => {
					N(D).loaded && N(D).items.length === 0 && e(v);
				});
				var b = j(_, 2);
				ue(b, 21, () => N(D).items, (e) => e.id, (e, t) => {
					var r = so();
					let i;
					var a = L(r);
					{
						let e = z(() => N(U) === N(t).id);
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
							onOpenImage: (e) => ai(N(t), e),
							onOpenVideo: () => {
								H(U, N(t).id, !0);
							},
							onCloseVideo: () => {
								H(U, null);
							}
						});
					}
					var o = j(a, 2);
					{
						let e = z(() => n()(`${N(t).kind}ContextMenu.copyUrl`)), r = z(() => n()(`${N(t).kind}ContextMenu.copyUrl`)), i = z(() => n()(`${N(t).kind}ContextMenu.copySuccess`)), a = z(() => !N(t).url);
						l(o, {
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
							onClick: (e) => ii(N(t), e),
							children: (e, t) => {
								var n = eo();
								let r;
								F(() => r = ce(n, "", r, { "mask-image": `url("${C}")` })), w(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					var s = j(o, 2), c = L(s), u = L(c), d = M(u, !0), f = j(u, 2), p = L(f), m = (e) => {
						var n = ao(), r = M(n, !0);
						F((e, t) => {
							B(n, "datetime", e), O(r, t);
						}, [() => (/* @__PURE__ */ new Date(N(t).uploadedAt * 1e3)).toISOString(), () => ei(N(t).uploadedAt)]), w(e, n);
					}, h = (e) => {
						var t = A();
						F((e) => O(t, e), [() => n()("uploadedMedia.unknown")]), w(e, t);
					};
					k(p, (e) => {
						N(t).uploadedAt === void 0 ? e(h, -1) : e(m);
					}), E(f), E(c);
					var g = j(c, 2);
					{
						let e = z(() => N(D).deletingId === N(t).id ? n()("uploadedMedia.deleting") : n()("uploadedMedia.delete")), r = z(() => N(D).deletingId === N(t).id ? n()("uploadedMedia.deleting") : n()("uploadedMedia.delete")), i = z(() => !N(t).deleteId || N(D).loading || !!N(D).deletingId || N(Y));
						l(g, {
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
								on = e.currentTarget, H(lt, N(D)?.context?.endpoint ?? null, !0), H(P, N(t), !0);
							},
							children: (e, t) => {
								var n = oo();
								let r;
								F(() => r = ce(n, "", r, { "mask-image": `url("${te}")` })), w(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					E(s), E(r), F((e) => {
						B(r, "data-media-kind", N(t).kind), i = se(r, 1, "svelte-hlt8mi", null, i, { "video-active": N(t).kind === "video" && N(U) === N(t).id }), O(d, e);
					}, [() => N(t).size === void 0 ? n()("uploadedMedia.unknown") : dr(N(t).size)]), w(e, r);
				}), E(b), ot(b, (e) => H(ln, e), () => N(ln));
				var x = j(b, 2), ee = (e) => {
					var t = lo(), r = I(t), i = (e) => {
						var t = en(), n = I(t);
						oe(n, () => N(D).items.length, (e) => {
							var t = co();
							ie(t, () => (e) => {
								let t = N(X);
								return sn(N(dn), e, () => N(X) === t && Z(!0));
							}), w(e, t);
						}), w(e, t);
					};
					k(r, (e) => {
						N(lr) && e(i);
					});
					var a = j(r, 2), o = L(a);
					{
						let e = z(() => N(D).loading || !!N(D).deletingId || N(Y));
						l(o, {
							className: "media-load-more-button",
							onClick: () => Z(),
							get disabled() {
								return N(e);
							},
							children: (e, t) => {
								T();
								var r = A();
								F((e) => O(r, e), [() => n()("uploadedMedia.loadMore")]), w(e, r);
							},
							$$slots: { default: !0 }
						});
					}
					E(a), w(e, t);
				};
				k(x, (e) => {
					N(D).hasMore && !N(D).needsRefresh && e(ee);
				}), w(e, r);
			};
			k(d, (e) => {
				N(D) && e(p);
			}), F((e) => {
				B(a, "aria-label", e), a.disabled = !!N(D)?.deletingId || N(Y), o !== (o = S.value.selectedId ?? "") && (a.value = (a.__value = o) ?? "", et(a, o));
			}, [() => n()("uploadedMedia.server")]), re("change", a, (e) => S.controller.select(e.currentTarget.value)), w(e, r);
		};
		k(s, (e) => {
			y.value.isAuthenticated ? S.value.configuring ? e(d, 1) : S.value.configurationError ? e(p, 2) : S.value.destinations.length === 0 ? e(g, 3) : e(_, -1) : e(u);
		}), E(o), E(a), ot(a, (e) => H(dn, e), () => N(dn));
		var v = j(a, 2);
		{
			let e = z(() => !N(D)?.loading || !!N(D)?.error), t = z(() => N(D)?.error ? "alert" : "status");
			r(v, {
				get show() {
					return N(cr);
				},
				variant: "anchor-bottom-right",
				get anchor() {
					return N(rr);
				},
				anchorRightOffset: 16,
				get showInfoIcon() {
					return N(e);
				},
				get role() {
					return N(t);
				},
				children: (e, t) => {
					var r = is(), i = L(r), a = (e) => {
						var t = rs(), r = I(t), i = (e) => {
							var t = ts(), r = M(t, !0);
							F((e) => O(r, e), [() => n()(`uploadedMedia.${N(or)}`)]), w(e, t);
						};
						k(r, (e) => {
							N(or) && e(i);
						});
						var a = j(r, 2), o = M(a, !0), s = j(a, 2), c = (e) => {
							var t = ts(), r = M(t, !0);
							F((e) => O(r, e), [() => n()("uploadedMedia.retryAfter", { values: { time: new Date(N(D).error.retryAt).toLocaleTimeString() } })]), w(e, t);
						};
						k(s, (e) => {
							N(D).error.retryAt && e(c);
						});
						var l = j(s, 2), u = (e) => {
							var t = ns(), n = M(t, !0);
							F(() => O(n, N(D).error.diagnostic)), w(e, t);
						};
						k(l, (e) => {
							N(D).error.diagnostic && e(u);
						}), F((e) => O(o, e), [() => n()(`uploadedMedia.errors.${N(D).error.code === "invalidResponse" && N(tt) && !N(D).loaded ? "unavailable" : N(D).error.code}`)]), w(e, t);
					}, o = (e) => {
						f(e, {
							showLoader: !0,
							text: !0,
							loaderSize: 30
						});
					}, s = (e) => {
						var t = ts(), r = M(t, !0);
						F((e) => O(r, e), [() => n()(`uploadedMedia.${N(or)}`)]), w(e, t);
					};
					k(i, (e) => {
						N(D)?.error ? e(a) : N(D)?.loading ? e(o, 1) : N(or) && e(s, 2);
					}), E(r), w(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var x = j(v, 2);
		oe(x, () => N(J), (e) => {
			{
				let t = z(() => !!N(P)), r = z(() => n()("uploadedMedia.confirmTitle")), i = z(() => n()("uploadedMedia.confirmDescription")), a = z(() => n()("uploadedMedia.delete"));
				ee(e, {
					get open() {
						return N(t);
					},
					onOpenChange: (e) => {
						e || Q();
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
					onConfirm: ni,
					onCancel: Q,
					preventCloseWhileConfirming: !0,
					showConfirmSpinner: !0,
					closeOnConfirm: !1,
					children: (e, t) => {
						var r = en(), i = I(r), a = (e) => {
							var t = os(), r = I(t), i = M(r, !0), a = j(r, 2), o = M(a, !0), s = j(a, 2), c = M(s, !0), l = j(s, 2), u = (e) => {
								var t = as(), n = M(t, !0);
								F(() => O(n, N(P).deleteId.sha256)), w(e, t);
							};
							k(l, (e) => {
								N(P).deleteId && e(u);
							});
							var d = j(l, 2), f = M(d, !0);
							F((e, t, n) => {
								O(i, e), O(o, t), O(c, N(lt) ?? N(P).serverUrl), O(f, n);
							}, [
								() => n()("uploadedMedia.confirmDescription"),
								() => n()(`uploadedMedia.${N(P).kind}`),
								() => N(P).url ?? n()("uploadedMedia.previewUnavailable")
							]), w(e, t);
						};
						k(i, (e) => {
							N(P) && e(a);
						}), w(e, r);
					},
					$$slots: { default: !0 }
				});
			}
		});
		var ae = j(x, 2);
		{
			let e = z(() => N(W)[N(G)]?.src ?? ""), t = z(() => N(W)[N(G)]?.alt ?? "");
			b(ae, {
				get src() {
					return N(e);
				},
				get alt() {
					return N(t);
				},
				onClose: $,
				get mediaList() {
					return N(W);
				},
				get currentIndex() {
					return N(G);
				},
				onNavigate: (e) => {
					H(G, e, !0);
				},
				get openingFocusOrigin() {
					return N(cn);
				},
				get show() {
					return N(K);
				},
				set show(e) {
					H(K, e, !0);
				}
			});
		}
		w(e, i);
	};
	k(ci, (e) => {
		N(m) && e(li);
	}), w(e, si);
	var ui = ct(oi);
	return a(), ui;
}
D(["change"]);
export { ls as default };
