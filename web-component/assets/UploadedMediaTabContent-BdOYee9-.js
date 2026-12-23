import { $r as e, Gc as t, H as n, La as r, Mi as i, N as a, Ni as o, Pi as s, Ra as c, U as l, V as u, a as d, aa as f, bn as p, dn as m, el as h, ia as g, in as _, kr as v, l as y, na as b, pa as x, ql as ee, ra as te, sn as ne, ui as re } from "./App-UDTR5mux.js";
import { $ as ie, A as ae, At as oe, B as se, D as ce, E as le, J as S, K as C, M as ue, Mt as w, Nt as T, Q as E, R as de, St as et, T as tt, U as D, V as O, X as nt, Z as k, _t as rt, at as it, b as at, et as ot, f as st, g as ct, gt as A, ht as j, it as M, j as N, kt as lt, lt as P, mt as F, nt as ut, o as dt, ot as en, pt as I, q as tn, r as nn, s as rn, t as an, ut as L, w as on, wt as R, x as z, xt as B, yt as V } from "./index-client-B10c4WQM.js";
import { n as sn } from "./appRuntimeEnvironment-BuaWUgFN.js";
import { n as H, r as U, t as W } from "./uploadOperation-Dz6z8i7n.js";
import { a as G } from "./esm-BEXCbRCR.js";
import { n as cn } from "./listEdgeObserver-CuC4q6YD.js";
function ln(e, t, n) {
	try {
		let r = s({
			rawUrl: e,
			trustedUploadUrl: o(t),
			pageProtocol: n
		}).url;
		return new URL(r).toString();
	} catch {
		return null;
	}
}
function un(e) {
	let t = new URL(e.currentOrigin), n = ln(e.url, e.serverUrl, t.protocol);
	if (!n) return null;
	let r = new URL(`${e.basePath.endsWith("/") ? e.basePath : `${e.basePath}/`}__ehagaki-image/upload-media`, t);
	return r.searchParams.set("url", n), r.searchParams.set("server", e.serverUrl), r.toString();
}
function dn(e) {
	return !e.url || e.cacheSupported === null ? null : e.cacheSupported ? un({
		url: e.url,
		serverUrl: e.serverUrl,
		basePath: e.basePath,
		currentOrigin: e.currentOrigin
	}) : e.url;
}
function er() {
	let e = sn();
	return e.serviceWorkerEnabled ? e.window?.navigator.serviceWorker?.controller ?? null : null;
}
async function K(e, t) {
	let n = await p(e, t, 1500);
	return n.status === "reply" ? n.data : null;
}
function tr(e) {
	return typeof e == "object" && !!e;
}
var q = null, J = null;
async function nr() {
	let e = er();
	return e ? (e === q && J || (q = e, J = K(e, { type: g }).then((e) => tr(e) && e.version === 1 && e.supported === !0)), await J) : (J = q = null, !1);
}
async function rr(e) {
	if (!e.length) return !0;
	let t = er();
	if (!t) return !0;
	let n = [...new Set(e)], r = !0;
	for (let e = 0; e < n.length; e += b.maxEntries) {
		let i = await K(t, {
			type: te,
			urls: n.slice(e, e + b.maxEntries)
		});
		r = tr(i) && i.version === 1 && i.success === !0 && r;
	}
	return r;
}
var ir = S("<!> <!>", 1), ar = S("<button type=\"button\" class=\"image-open\"><img alt=\"\" referrerpolicy=\"no-referrer\" class=\"svelte-1gq8ela\"/></button>"), or = S("<div class=\"audio-preview svelte-1gq8ela\"><span class=\"audio-name svelte-1gq8ela\"> </span> <audio controls=\"\" preload=\"none\" class=\"svelte-1gq8ela\"></audio></div>"), sr = S("<span class=\"svg-icon\" aria-hidden=\"true\"></span>"), Y = S("<video controls=\"\" playsinline=\"\" preload=\"metadata\" class=\"svelte-1gq8ela\"><track kind=\"captions\"/></video> <!>", 3), X = S("<div class=\"video-placeholder svelte-1gq8ela\"><!></div>"), cr = S("<div><!></div>"), lr = {
	hash: "svelte-1gq8ela",
	code: ".preview.svelte-1gq8ela {position:relative;width:100%;min-width:0;aspect-ratio:1;}\n    /* Reserve room for close, copy, delete and native playback controls. */.preview-active.svelte-1gq8ela {min-height:204px;}\n    /* Audio spans the full row, so a short fixed height fits the name, player and overlay. */.preview-audio.svelte-1gq8ela {aspect-ratio:auto;height:172px;}.preview-empty.svelte-1gq8ela {display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;}img.svelte-1gq8ela, video.svelte-1gq8ela {display:block;width:100%;height:100%;}img.svelte-1gq8ela {object-fit:cover;}video.svelte-1gq8ela {position:absolute;inset:0;object-fit:contain;}video.svelte-1gq8ela, .video-placeholder.svelte-1gq8ela {background:#181818;}.video-placeholder.svelte-1gq8ela {width:100%;height:100%;display:grid;place-items:center;}.preview.svelte-1gq8ela button.image-open {display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:none;margin:0;padding:0;border:0;background:transparent;cursor:pointer;}.preview.svelte-1gq8ela button.media-video-button {padding:0;width:44px;height:44px;min-width:44px;color:white;}.preview.svelte-1gq8ela button.media-video-button:hover:not(:disabled) .svg-icon {background-color:white;}.preview.svelte-1gq8ela button.video-close {position:absolute;top:4px;right:4px;}.preview.svelte-1gq8ela button.video-open {width:56px;height:56px;}\n    /* Keep the name clear of the copy button and the player clear of the metadata overlay. */.audio-preview.svelte-1gq8ela {position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:52px 8px 64px;box-sizing:border-box;background:#181818;color:white;}.audio-name.svelte-1gq8ela {position:absolute;top:8px;left:8px;right:52px;font-size:.75rem;line-height:1.4;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}audio.svelte-1gq8ela {display:block;width:100%;min-width:0;}"
};
function ur(n, i) {
	oe(i, !0), ue(n, lr);
	let a = () => rn(t, "$_", o), [o, s] = dt(), c = m("icons/play_arrow_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), l = B(!1), u = B(!1), d = B(void 0), f = R(() => dn({
		url: i.item.url,
		serverUrl: i.item.serverUrl,
		cacheSupported: i.cacheSupported,
		basePath: "./",
		currentOrigin: window.location.origin
	}));
	function p(e) {
		return { destroy() {
			e.pause(), e.removeAttribute("src"), e.load();
		} };
	}
	async function h() {
		V(u, !0), i.item.url && i.cacheSupported && await rr([i.item.url]);
	}
	an(() => {
		M(d)?.pause();
	});
	var g = cr();
	let _;
	var y = I(g), b = (e) => {
		{
			let t = R(() => a()("uploadedMedia.previewUnavailable"));
			x(e, { get text() {
				return M(t);
			} });
		}
	}, ee = (e) => {
		var t = tn(), n = F(t), o = (e) => {
			var t = ir(), n = F(t);
			{
				let e = R(() => a()("uploadedMedia.previewUnavailable"));
				x(n, { get text() {
					return M(e);
				} });
			}
			var i = A(n, 2);
			r(i, {
				onClick: () => {
					V(u, !1);
				},
				children: (e, t) => {
					w();
					var n = k();
					P((e) => D(n, e), [() => a()("uploadedMedia.retry")]), C(e, n);
				},
				$$slots: { default: !0 }
			}), C(e, t);
		}, s = (e) => {
			var t = ar(), n = j(t);
			P((e) => {
				z(t, "aria-label", e), z(n, "src", M(f));
			}, [() => a()("uploadedMedia.openImage")]), ie("click", t, (e) => {
				e.currentTarget instanceof HTMLElement && i.onOpenImage?.(e.currentTarget);
			}), ot("error", n, h), ut(n), C(e, t);
		};
		O(n, (e) => {
			M(u) ? e(o) : M(l) && i.cacheSupported !== null && M(f) && e(s, 1);
		}), C(e, t);
	}, te = (t) => {
		var n = or(), r = I(n), a = j(r, !0), o = A(r, 2);
		T(n), P((e, t) => {
			D(a, e), z(o, "src", i.item.url), z(o, "aria-label", t);
		}, [() => e(i.item.url), () => e(i.item.url)]), C(t, n);
	}, ne = (e) => {
		var t = Y(), n = F(t);
		st(n, (e) => V(d, e), () => M(d)), N(n, (e) => p?.(e));
		var o = A(n, 2);
		{
			let e = R(() => a()("uploadedMedia.closeVideo")), t = R(() => a()("uploadedMedia.closeVideo"));
			r(o, {
				variant: "close",
				shape: "circle",
				contentLayout: "icon",
				className: "media-video-button video-close",
				get ariaLabel() {
					return M(e);
				},
				get title() {
					return M(t);
				},
				get onClick() {
					return i.onCloseVideo;
				},
				children: (e, t) => {
					var n = sr();
					C(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		P(() => z(n, "src", i.item.url)), ot("ended", n, function(...e) {
			i.onCloseVideo?.apply(this, e);
		}), C(e, t);
	}, re = (e) => {
		var t = X(), n = I(t);
		{
			let e = R(() => a()("uploadedMedia.openVideo")), t = R(() => a()("uploadedMedia.openVideo"));
			r(n, {
				variant: "close",
				shape: "circle",
				contentLayout: "icon",
				className: "media-video-button video-open",
				get ariaLabel() {
					return M(e);
				},
				get title() {
					return M(t);
				},
				get onClick() {
					return i.onOpenVideo;
				},
				children: (e, t) => {
					var n = sr();
					let r;
					P(() => r = le(n, "", r, { "mask-image": `url("${c}")` })), C(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		T(t), C(e, t);
	};
	O(y, (e) => {
		i.item.url ? i.item.kind === "image" ? e(ee, 1) : i.item.kind === "audio" ? e(te, 2) : i.active ? e(ne, 3) : e(re, -1) : e(b);
	}), T(g), N(g, (e, t) => v?.(e, t), () => ({
		enabled: !0,
		rootMargin: "200px",
		onEnterView: () => {
			V(l, !0);
		}
	})), P(() => _ = ce(g, 1, "preview svelte-1gq8ela", null, _, {
		"preview-active": i.item.kind === "video" && i.active,
		"preview-audio": i.item.kind === "audio",
		"preview-empty": !i.item.url || i.item.kind === "image" && (M(u) || !M(l) || i.cacheSupported === null)
	})), C(n, g), lt(), s();
}
E(["click"]);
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
	e.assertSession(), U(e.signal);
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
		if (s = await W(e.authService.buildAuthHeader(a, "POST", o), e.signal), e.assertSession(), !s) throw Error();
	} catch {
		throw U(e.signal), new Z("authentication");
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
		throw U(e.signal), new Z("unknownRegistration");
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
var oi = S("<p class=\"svelte-1fagx79\"> </p> <div><!></div>", 1), si = S("<!> <!>", 1), ci = S("<p role=\"status\" class=\"svelte-1fagx79\"> </p> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a> <!>", 1), li = S("<p role=\"alert\" class=\"svelte-1fagx79\"> </p> <!> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a>", 1), ui = S("<p role=\"alert\" class=\"svelte-1fagx79\"> </p>"), di = S("<form class=\"svelte-1fagx79\"><label> </label> <input autocomplete=\"off\" autocapitalize=\"none\" required=\"\" class=\"svelte-1fagx79\"/> <p class=\"svelte-1fagx79\"> </p> <p class=\"svelte-1fagx79\"> <a target=\"_blank\" rel=\"noopener noreferrer\"> </a></p> <!> <div class=\"actions svelte-1fagx79\"><!> <!></div></form>"), ea = S("<p class=\"target svelte-1fagx79\"> </p> <!>", 1), ta = S("<section class=\"registration svelte-1fagx79\"><!></section>"), na = {
	hash: "svelte-1fagx79",
	code: ".registration.svelte-1fagx79 {margin:8px 12px;padding:12px;border:1px solid var(--border);border-radius:var(--radius);min-width:0;overflow-wrap:anywhere;}form.svelte-1fagx79, .registration.svelte-1fagx79 {display:flex;flex-direction:column;gap:8px;}p.svelte-1fagx79 {margin:0;}.target.svelte-1fagx79 {font-weight:bold;}input.svelte-1fagx79 {box-sizing:border-box;width:100%;min-width:0;padding:8px;min-height:44px;font:inherit;color:var(--text);background:var(--dialog-bg);border:1px solid var(--border);border-radius:var(--radius);}.actions.svelte-1fagx79 {display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;}"
};
function ra(e, n) {
	let i = nt();
	oe(n, !0), ue(e, na);
	let a = () => rn(t, "$_", o), [o, s] = dt(), c = B(""), l = B(""), u = B(void 0), d = B(void 0), f = R(() => n.registration.phase === "submitting"), p = R(() => !!n.registration.policy && ii(M(c), n.registration.policy)), m = R(() => n.registration.error && (!["usernameTaken", "invalidUsername"].includes(n.registration.error) || M(c) === M(l)) ? n.registration.error : null);
	function h() {
		V(c, n.initialUsername.trim(), !0), V(l, ""), n.onOpen();
	}
	function g() {
		n.onCancel(), it().then(() => M(d)?.querySelector("button")?.focus({ preventScroll: !0 }));
	}
	L(() => {
		n.registration.phase === "ready" && it().then(() => M(u)?.focus({ preventScroll: !0 }));
	});
	var _ = ta(), v = I(_), y = (e) => {
		var t = oi(), n = F(t), i = j(n, !0), o = A(n, 2), s = I(o);
		r(s, {
			onClick: h,
			children: (e, t) => {
				w();
				var n = k();
				P((e) => D(n, e), [() => a()("uploadedMedia.registration.open")]), C(e, n);
			},
			$$slots: { default: !0 }
		}), T(o), P((e) => D(i, e), [() => a()("uploadedMedia.registration.offer")]), C(e, t);
	}, b = (e) => {
		var t = ea(), o = F(t), s = j(o, !0), d = A(o, 2), h = (e) => {
			var t = si(), n = F(t);
			x(n, {
				showLoader: !0,
				text: !0
			});
			var i = A(n, 2);
			r(i, {
				onClick: g,
				children: (e, t) => {
					w();
					var n = k();
					P((e) => D(n, e), [() => a()("common.cancel")]), C(e, n);
				},
				$$slots: { default: !0 }
			}), C(e, t);
		}, _ = (e) => {
			var t = ci(), i = F(t), o = j(i, !0), s = A(i, 2), c = j(s, !0), l = A(s, 2);
			r(l, {
				onClick: () => n.onRefresh(),
				children: (e, t) => {
					w();
					var n = k();
					P((e) => D(n, e), [() => a()("uploadedMedia.refresh")]), C(e, n);
				},
				$$slots: { default: !0 }
			}), P((e, t) => {
				D(o, e), z(s, "href", n.registration.target.registrationUrl), D(c, t);
			}, [() => a()("uploadedMedia.registration.external"), () => a()("uploadedMedia.registration.official")]), C(e, t);
		}, v = (e) => {
			var t = li(), i = F(t), o = j(i, !0), s = A(i, 2);
			r(s, {
				onClick: () => n.onRefresh(),
				children: (e, t) => {
					w();
					var n = k();
					P((e) => D(n, e), [() => a()("uploadedMedia.refresh")]), C(e, n);
				},
				$$slots: { default: !0 }
			});
			var c = A(s, 2), l = j(c, !0);
			P((e, t) => {
				D(o, e), z(c, "href", n.registration.target.registrationUrl), D(l, t);
			}, [() => a()("uploadedMedia.registration.errors.unknownRegistration"), () => a()("uploadedMedia.registration.official")]), C(e, t);
		}, y = (e) => {
			var t = di(), o = I(t), s = j(o, !0), d = A(o, 2);
			at(d), z(d, "spellcheck", !1), st(d, (e) => V(u, e), () => M(u));
			var h = A(d, 2), _ = j(h, !0), v = A(h, 2), y = I(v), b = A(y), x = j(b, !0);
			T(v);
			var ee = A(v, 2), te = (e) => {
				var t = ui(), n = j(t, !0);
				P((e) => {
					z(t, "id", `${i}-error`), D(n, e);
				}, [() => a()(`uploadedMedia.registration.errors.${M(m)}`)]), C(e, t);
			};
			O(ee, (e) => {
				M(m) && e(te);
			});
			var ne = A(ee, 2), re = I(ne);
			r(re, {
				onClick: g,
				children: (e, t) => {
					w();
					var n = k();
					P((e) => D(n, e), [() => a()("common.cancel")]), C(e, n);
				},
				$$slots: { default: !0 }
			});
			var ie = A(re, 2);
			{
				let e = R(() => !M(p) || M(f));
				r(ie, {
					type: "submit",
					variant: "primary",
					get disabled() {
						return M(e);
					},
					children: (e, t) => {
						w();
						var n = k();
						P((e) => D(n, e), [() => a()(M(f) ? "uploadedMedia.registration.submitting" : "uploadedMedia.registration.submit")]), C(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			T(ne), T(t), P((e, r, a, c, l) => {
				z(t, "aria-busy", M(f)), z(o, "for", i), D(s, e), z(d, "id", i), d.disabled = M(f), z(d, "aria-describedby", `${i}-help${M(m) ? ` ${i}-error` : ""}`), z(d, "aria-invalid", r), z(h, "id", `${i}-help`), D(_, a), D(y, `${c ?? ""} `), z(b, "href", n.registration.target.termsUrl), D(x, l);
			}, [
				() => a()("uploadedMedia.registration.username"),
				() => !M(p) || !!M(m) && ["invalidUsername", "usernameTaken"].includes(M(m)),
				() => a()("uploadedMedia.registration.usernameHelp", { values: {
					min: n.registration.policy.minLength,
					max: n.registration.policy.maxLength
				} }),
				() => a()("uploadedMedia.registration.agreement"),
				() => a()("uploadedMedia.registration.terms")
			]), ot("submit", t, (e) => {
				e.preventDefault(), M(p) && !M(f) && (V(l, M(c), !0), n.onRegister(M(c)));
			}), ct(d, () => M(c), (e) => V(c, e)), C(e, t);
		};
		O(d, (e) => {
			n.registration.phase === "loading" ? e(h) : n.registration.phase === "external" ? e(_, 1) : n.registration.phase === "unknown" ? e(v, 2) : e(y, -1);
		}), P(() => D(s, n.registration.target.domain)), C(e, t);
	};
	O(v, (e) => {
		n.registration.phase === "offer" ? e(y) : e(b, -1);
	}), T(_), st(_, (e) => V(d, e), () => M(d)), P((e) => z(_, "aria-label", e), [() => a()("uploadedMedia.registration.title")]), C(e, _), lt(), s();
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
		for (let e of this.states.values()) e.abort?.abort(), e.generation++, e.deletingId && e.deleteDispatched && (e.error = new l("unknownDelete"), oa(e)), e.loading = !1, e.deletingId = null, e.deleteDispatched = !1, this.stopRegistration(e);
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
		return (this.deps.auth ?? h).value.type !== "nosskey";
	}
	async configureSaved(e) {
		if (!this.active) return;
		let t = (this.deps.auth ?? h).value;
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
		let n = this.epoch, r = ++this.configurationGeneration, i = () => this.active && n === this.epoch && r === this.configurationGeneration && this.pubkey === e && (this.deps.auth ?? h).value.isAuthenticated && (this.deps.auth ?? h).value.type !== "npub" && (this.deps.auth ?? h).value.pubkey === e;
		this.configuring = !0, this.configurationError = null, this.emit();
		try {
			let t = await this.deps.loadDestinations?.(e) ?? [];
			i() && this.configure(e, t);
		} catch {
			i() && (this.configurationError = new l("invalidDestination"));
		} finally {
			i() && (this.configuring = !1, this.emit());
		}
	}
	configure(e, t) {
		if (e !== this.pubkey && this.invalidate(), this.pubkey = e, this.configurationGeneration++, this.configuring = !1, this.configurationError = null, this.savedDestinationsRead = !0, !e) {
			this.emit();
			return;
		}
		this.destinations = t.filter((e) => e.protocol !== "custom-http").map((t) => y(t, {
			pubkeyHex: e,
			npub: G.npubEncode(e)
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
				e?.abort?.abort(), e && (e.deletingId && e.deleteDispatched && (e.error = new l("unknownDelete"), oa(e)), e.generation++, e.loading = !1, e.deletingId = null, e.deleteDispatched = !1, this.stopRegistration(e));
			}
			this.selectedId = e, this.emit(), this.autoLoadEnabled && !this.states.get(e)?.loaded && this.load();
		}
	}
	begin(e) {
		e.abort?.abort();
		let t = new AbortController();
		e.abort = t;
		let n = ++e.generation, r = this.epoch, i = this.pubkey, a = { ...e.destination }, o = () => this.active && (this.deps.auth ?? h).value.isAuthenticated && (this.deps.auth ?? h).value.type !== "npub" && (this.deps.auth ?? h).value.pubkey === i && this.epoch === r && this.pubkey === i && this.states.get(a.id) === e && e.generation === n && !t.signal.aborted, s = () => {
			if (!o()) throw H();
			ee(this.deps.auth ?? h, i);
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
				}) ?? u({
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
				let e = (this.deps.auth ?? h).value;
				if (!e.isAuthenticated || e.type === "npub" || e.pubkey !== this.pubkey || !t.localSnapshot.length) return;
				t.error = null, t.items.push(...t.localSnapshot.splice(0, 24)), this.emit();
			} else (!e || !t.loaded || t.needsRefresh || t.nextPage) && (!(e = e && !t.needsRefresh && !!t.nextPage) && t.localSnapshot !== null && oa(t), e || (t.notice = null), t.registration = null, await this.loadPage(t, e));
		}
	}
	async loadPage(e, t, r = this.begin(e)) {
		e.loading = !0, e.error = null, this.emit();
		try {
			let n = (this.deps.getAdapter ?? a)(e.destination.protocol);
			if (!n.listMediaPage || !n.deleteMedia) throw new l("unavailable");
			let i = await n.listMediaPage({
				...r.params,
				page: t ? e.nextPage : null,
				context: t ? e.context : null
			});
			if (r.params.assertSession(), !r.current()) return;
			if (i.localSnapshot && (e.destination.protocol !== "blossom" || i.nextPage)) throw new l("invalidResponse");
			let o = i.nextPage?.protocol === "blossom" ? i.nextPage.cursor : null;
			if (t && o && e.cursors.has(o)) throw new l("invalidResponse");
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
		let i = this.begin(t), o = r.deleteId.sha256, s = r.kind === "image" ? [...new Set(t.items.filter((e) => e.kind === "image" && e.deleteId?.sha256 === o && e.url).map((e) => e.url))] : [];
		t.deletingId = r.id, t.deleteDispatched = !1, t.error = null, t.notice = null, t.registration = null, this.emit();
		try {
			let e = (this.deps.getAdapter ?? a)(t.destination.protocol);
			if (!e.deleteMedia) throw new l("unavailable");
			if (await e.deleteMedia({
				...i.params,
				item: r,
				context: t.context
			}), i.current() && (t.deleteDispatched = !1, t.items = t.items.filter((e) => e.deleteId?.sha256 !== o), oa(t), t.notice = "deleted", this.emit()), s.length) {
				let e = async () => {
					try {
						return await this.deps.evictImages(s);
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
	let e = B(rt(ia()));
	return {
		get value() {
			return M(e);
		},
		controller: new sa({
			loadDestinations: (e) => i.getAll(e),
			evictImages: rr,
			onChange: (t) => {
				V(e, t, !0);
			}
		})
	};
}
var la = S("<p class=\"media-status svelte-hlt8mi\" role=\"status\"> </p>"), ua = S("<p class=\"media-status svelte-hlt8mi\" role=\"alert\"> </p> <!>", 1), da = S("<option class=\"svelte-hlt8mi\"> </option>"), eo = S("<span class=\"svg-icon\" aria-hidden=\"true\"></span>"), to = S("<div class=\"media-status nostr-build-help svelte-hlt8mi\" role=\"status\"><p class=\"svelte-hlt8mi\"> </p> <a href=\"https://account.nostr.build/\" target=\"_blank\" rel=\"noopener noreferrer\" tabindex=\"0\" class=\"svelte-hlt8mi\"> </a> <a href=\"https://nostr.build/delete/\" target=\"_blank\" rel=\"noopener noreferrer\" tabindex=\"0\" class=\"svelte-hlt8mi\"> </a></div>"), no = S("<div class=\"nosskey-media-start svelte-hlt8mi\"><p class=\"media-status svelte-hlt8mi\"> </p> <!></div>"), ro = S("<p class=\"media-status svelte-hlt8mi\"> </p>"), io = S("<p class=\"media-status svelte-hlt8mi\"> </p> <!>", 1), ao = S("<time> </time>"), oo = S("<span class=\"svg-icon media-delete-icon svelte-hlt8mi\" aria-hidden=\"true\"></span>"), so = S("<article><!> <!> <div class=\"media-overlay svelte-hlt8mi\"><div class=\"media-metadata svelte-hlt8mi\"><span> </span> <span><!></span></div> <!></div></article>"), co = S("<div class=\"media-load-sentinel svelte-hlt8mi\" aria-hidden=\"true\"></div>"), lo = S("<!> <div class=\"list-end-actions svelte-hlt8mi\"><!></div>", 1), uo = S("<!> <!> <!> <!> <!> <div class=\"media-list svelte-hlt8mi\" tabindex=\"-1\"></div> <!>", 1), es = S("<div class=\"media-toolbar svelte-hlt8mi\"><select class=\"media-server-select svelte-hlt8mi\"></select> <!></div> <!>", 1), ts = S("<p class=\"svelte-hlt8mi\"> </p>"), ns = S("<p class=\"diagnostic svelte-hlt8mi\"> </p>"), rs = S("<!> <p class=\"svelte-hlt8mi\"> </p> <!> <!>", 1), is = S("<div class=\"media-feedback svelte-hlt8mi\"><!></div>"), as = S("<p class=\"server-url svelte-hlt8mi\"> </p>"), os = S("<p class=\"svelte-hlt8mi\"> </p> <p class=\"svelte-hlt8mi\"> </p> <p class=\"server-url svelte-hlt8mi\"> </p> <!> <p class=\"server-url svelte-hlt8mi\"> </p>", 1), ss = S("<div class=\"uploaded-media-dialog uploaded-media-content svelte-hlt8mi\"><div class=\"media-management svelte-hlt8mi\"><!></div></div> <!> <!> <!>", 1), cs = {
	hash: "svelte-hlt8mi",
	code: ".uploaded-media-content.svelte-hlt8mi {background:var(--dialog-bg);flex:1;min-height:0;overflow:auto;width:100%;}.media-management.svelte-hlt8mi {flex:none;width:100%;min-width:0;display:flex;flex-direction:column;}.uploaded-media-dialog button {height:auto;min-height:44px;max-width:100%;padding:8px 12px;}.uploaded-media-dialog button.image-open {display:block;width:100%;height:100%;min-height:0;max-width:none;margin:0;padding:0;border:none;background:transparent;cursor:pointer;}p.svelte-hlt8mi {margin:0;}.media-toolbar.svelte-hlt8mi {display:grid;grid-template-columns:minmax(0, 1fr) 44px;gap:4px;padding:8px;}.media-status.svelte-hlt8mi {margin:8px 12px;}.nosskey-media-start.svelte-hlt8mi {display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 12px;text-align:center;}.nosskey-media-start.svelte-hlt8mi .media-status:where(.svelte-hlt8mi) {margin:0;}.uploaded-media-dialog button.nosskey-media-load-button {min-width:160px;min-height:44px;}.nostr-build-help.svelte-hlt8mi {display:flex;flex-direction:column;gap:4px;min-width:0;padding:12px;border:1px solid var(--border);border-radius:var(--radius);overflow-wrap:anywhere;}.nostr-build-help.svelte-hlt8mi a:where(.svelte-hlt8mi) {display:flex;align-items:center;align-self:flex-start;min-height:44px;max-width:100%;}.media-feedback.svelte-hlt8mi {overflow-wrap:anywhere;}.media-server-select.svelte-hlt8mi {width:100%;min-width:0;min-height:44px;max-width:100%;padding:8px 32px 8px 10px;border:1px solid var(--border);border-radius:var(--radius);background:var(--dialog-bg);color:var(--text);font:inherit;}.media-server-select.svelte-hlt8mi option:where(.svelte-hlt8mi) {background:var(--dialog-bg);color:var(--text);}.list-end-actions.svelte-hlt8mi {display:flex;width:100%;padding:10px;box-sizing:border-box;}.uploaded-media-dialog button.media-load-more-button {width:100%;}.media-load-sentinel.svelte-hlt8mi {height:1px;}.uploaded-media-dialog button.media-refresh-button {width:44px;height:44px;padding:0;background:transparent;border:none;}.uploaded-media-dialog button.media-delete-button {flex:none;padding:0;background:transparent;border:none;color:white;--text: white;width:44px;min-width:44px;max-width:44px;height:44px;min-height:44px;max-height:44px;}.uploaded-media-dialog button.media-delete-button:hover:not(:disabled) {background:rgb(255 255 255 / 15%);color:white;}.uploaded-media-dialog button.media-delete-button:hover:not(:disabled) .svg-icon {background-color:white;}.uploaded-media-dialog button.media-delete-button:focus-visible {outline:2px solid white;outline-offset:-2px;}.media-delete-icon.svelte-hlt8mi {width:24px;height:24px;--svg: currentColor;}.server-url.svelte-hlt8mi, .diagnostic.svelte-hlt8mi {overflow-wrap:anywhere;font-size:.875rem;}\n    /* Full-row audio cards would otherwise leave a one-cell hole; let later tiles backfill it. */.media-list.svelte-hlt8mi {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));grid-auto-flow:row dense;gap:2px;}article.svelte-hlt8mi {position:relative;min-width:0;align-self:start;}article[data-media-kind=\"audio\"].svelte-hlt8mi {grid-column:1 / -1;}.uploaded-media-dialog button.media-copy-button {position:absolute;top:4px;right:4px;z-index:1;width:44px;min-width:44px;height:44px;min-height:44px;padding:0;color:white;--text: white;}.uploaded-media-dialog button.media-copy-button:hover:not(:disabled) .svg-icon {background-color:white;}.video-active.svelte-hlt8mi button.media-copy-button {top:52px;}.media-overlay.svelte-hlt8mi {position:absolute;inset:auto 0 0;display:flex;align-items:flex-end;justify-content:space-between;gap:4px;padding:16px 4px 4px 8px;color:white;background:linear-gradient(transparent, rgb(0 0 0 / 70%));pointer-events:none;}.media-metadata.svelte-hlt8mi {min-width:0;align-self:center;display:flex;flex-direction:column;font-size:.6875rem;line-height:1.5;overflow-wrap:anywhere;text-shadow:0 1px 2px rgb(0 0 0 / 70%);}.media-overlay.svelte-hlt8mi button {pointer-events:auto;}\n    /* Keep native video playback controls available beneath the overlay. */.video-active.svelte-hlt8mi .media-overlay:where(.svelte-hlt8mi) {bottom:56px;}"
};
function ls(e, n) {
	oe(n, !0), ue(e, cs);
	let i = () => rn(t, "$_", a), [a, o] = dt(), s = nn(n, "onBusyChange", 3, () => void 0), l = B(!1), u = B(!1), p = B(!1), g = R(() => n.show && !M(p));
	function v() {
		V(p, !1), b.controller.activate();
	}
	function y() {
		M(E)?.loading && V(K, null), V(p, !0), tr++, et(q), V(N, null), V(H, null), M(er)?.querySelectorAll("audio").forEach((e) => e.pause()), V(ir, !0), $(), b.controller.suspend();
	}
	let b = ca(), ee = m("icons/delete_forever_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), te = m("icons/refresh_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), S = m("icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"), E = R(() => b.value.current), nt = R(() => !!M(E) && /^https?:\/\/nostpic\.com(?::\d+)?(?:\/|$)/i.test(M(E).destination.serverUrl));
	function at(e) {
		try {
			let t = new URL(e);
			return t.origin === "https://nostr.build" && !t.username && !t.password && !t.search && !t.hash && ["/", "/api/v2/nip96/upload"].includes(t.pathname.replace(/\/$/, "") || "/");
		} catch {
			return !1;
		}
	}
	let ot = R(() => M(E)?.destination.protocol === "nip96" && at(M(E).destination.serverUrl) && M(E).error?.code === "unavailable" && M(E).error.status === 405), ct = B(null), N = B(null), ut = B(null), sn = null, H = B(null), U = B(rt([])), W = B(-1), G = B(!1), ln = B(null), un = B(void 0), er = B(null), K = B(null), tr = 0, q = B(0), J = null, rr = B(null), ir = B(!1), ar = null, or = R(() => M(E)?.notice ?? null), sr = R(() => !!M(E)?.deletingId), Y = R(() => M(E)?.registration?.phase === "submitting"), X = R(() => [
		h.value.pubkey,
		M(E)?.destination.id,
		M(E)?.destination.protocol,
		M(E)?.destination.serverUrl,
		M(E)?.destination.resolvedUploadUrl,
		M(E)?.destination.nip96ServerUrl,
		M(E)?.destination.nip96UrlMode
	].join("\n")), cr = R(() => M(g) && !M(N) && !M(sr) && !M(ot) && !!(M(E)?.error && !M(E).registration || M(E)?.loading && M(E).loaded || M(or) && !M(ir))), lr = R(() => M(g) && h.value.isAuthenticated && M(E)?.loaded && M(E).items.length > 0 && M(E).hasMore && !M(E).loading && !M(E).error && !M(E).needsRefresh && !M(sr) && !M(Y) && !M(N) && !M(G) && (M(K)?.owner !== M(X) || M(K).itemCount !== M(E).items.length));
	function Z(e = !1) {
		let t = M(E);
		return !M(g) || !t?.hasMore || t.loading || t.needsRefresh || M(sr) || M(Y) || e && !M(lr) ? !1 : (V(K, {
			owner: M(X),
			itemCount: t.items.length
		}), b.controller.load(!0), !0);
	}
	L(() => {
		let e = M(or), t = M(sr), n = M(X), r = ar !== null && ar !== n;
		ar = n;
		let i = r || !en(() => M(g));
		if (V(ir, i, !0), !e || t || i) return;
		let a = setTimeout(() => {
			V(ir, !0);
		}, 3500);
		return () => clearTimeout(a);
	}), L(() => {
		let e = n.show;
		en(() => e ? v() : y());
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
		et(q), J = null, V(K, null), V(N, null), V(H, null), $(), b.controller.invalidate();
	}
	L(() => {
		let e = M(g), t = h.value, n = d.value.destinations;
		en(() => {
			if (!e) return;
			b.controller.activate();
			let r = t.isAuthenticated ? t.pubkey : null;
			n.length ? b.controller.configure(r, n) : b.controller.configureSaved(r), V(l, !0);
		});
	}), L(() => {
		M(g) && !M(u) && n.onInitialReady && M(l) && !b.value.configuring && (!h.value.isAuthenticated || b.value.configurationError || b.value.destinations.length === 0 || h.value.type === "nosskey" || M(E)?.loaded || M(E)?.items.length || M(E)?.error) && (V(u, !0), n.onInitialReady());
	}), L(() => {
		if (!M(g) || M(ct) !== null) return;
		let e = ++tr;
		nr().then((t) => {
			e === tr && V(ct, t, !0);
		});
	}), L(() => {
		let e = b.value.selectedId, t = `${h.value.pubkey}
${e}
${M(E)?.destination.protocol}
${M(E)?.destination.serverUrl}
${M(E)?.context?.endpoint}`;
		en(() => {
			t !== J && (J = t, et(q), V(N, null), V(H, null), $());
		});
	}), L(() => {
		let e = M(E);
		en(() => {
			M(N) && (e?.destination.serverUrl !== M(N).serverUrl || e?.context?.endpoint !== M(ut) || !e.deletingId && !e.items.some((e) => e.id === M(N)?.id)) && V(N, null), M(H) && !e?.items.some((e) => e.id === M(H)) && V(H, null);
			let t = M(U)[M(W)]?.id;
			M(G) && t && !e?.items.some((e) => e.id === t && e.kind === "image") && $();
		});
	}), L(() => {
		s()(!!M(E)?.deletingId || M(Y));
	}), an(() => {
		tr++, ti();
	});
	function Q() {
		let e = M(q), t = sn;
		V(N, null), it().then(() => e === M(q) && t?.isConnected && t.focus({ preventScroll: !0 }));
	}
	async function ni() {
		let e = M(N), t = M(q), n = sn;
		!e || M(E)?.destination.serverUrl !== e.serverUrl || M(E).context?.endpoint !== M(ut) || !M(E).items.some((t) => t.id === e.id && t.deleteId?.sha256 === e.deleteId?.sha256) ? Q() : (await b.controller.delete(e.id), t === M(q) && (V(N, null), await it(), t === M(q) && (n?.isConnected ? n.focus({ preventScroll: !0 }) : M(un)?.focus({ preventScroll: !0 }))));
	}
	async function ri(e) {
		let t = M(X);
		await b.controller.register(e), await it(), M(g) && t === M(X) && !M(E)?.registration && M(un)?.focus({ preventScroll: !0 });
	}
	function $() {
		V(G, !1), V(U, [], !0), V(W, -1), V(ln, null);
	}
	function ii(e, t) {
		return t.stopPropagation(), e.url ? re(e.url, "URL", navigator, window) : !1;
	}
	function ai(e, t) {
		let n = (M(E)?.items ?? []).flatMap((e) => {
			if (e.kind !== "image") return [];
			let t = dn({
				url: e.url,
				serverUrl: e.serverUrl,
				cacheSupported: M(ct),
				basePath: "./",
				currentOrigin: window.location.origin
			});
			return t ? [{
				id: e.id,
				src: t,
				alt: i()("uploadedMedia.image"),
				type: "image"
			}] : [];
		}), r = n.findIndex((t) => t.id === e.id);
		r < 0 || (V(U, n, !0), V(W, r, !0), V(ln, t, !0), V(G, !0));
	}
	var oi = {
		activate: v,
		suspend: y,
		isBusy: function() {
			return b.controller.busy;
		},
		isFullscreen: function() {
			return M(G);
		},
		invalidateSession: ti
	}, si = tn(), ci = F(si), li = (e) => {
		var t = ss(), a = F(t), o = I(a), s = I(o), l = (e) => {
			var t = la(), n = j(t, !0);
			P((e) => D(n, e), [() => i()("uploadedMedia.errors.authentication")]), C(e, t);
		}, d = (e) => {
			x(e, {
				showLoader: !0,
				text: !0
			});
		}, p = (e) => {
			var t = ua(), n = F(t), a = j(n, !0), o = A(n, 2);
			r(o, {
				onClick: () => b.controller.configureSaved(h.value.pubkey),
				children: (e, t) => {
					w();
					var n = k();
					P((e) => D(n, e), [() => i()("uploadedMedia.refresh")]), C(e, n);
				},
				$$slots: { default: !0 }
			}), P((e) => D(a, e), [() => i()("uploadedMedia.errors.invalidDestination")]), C(e, t);
		}, m = (e) => {
			var t = la(), n = j(t, !0);
			P((e) => D(n, e), [() => i()("uploadedMedia.noServers")]), C(e, t);
		}, v = (e) => {
			var t = es(), a = F(t), o = I(a);
			de(o, 21, () => b.value.destinations, (e) => e.id, (e, t) => {
				var n = da(), r = j(n, !0), i = {};
				P(() => {
					D(r, M(t).name), i !== (i = M(t).id) && (n.value = (n.__value = i) ?? "");
				}), C(e, n);
			}), T(o);
			var s;
			on(o);
			var c = A(o, 2), l = (e) => {
				{
					let t = R(() => i()(h.value.type === "nosskey" && !M(E).loaded ? "nosskey.load_media" : "uploadedMedia.refresh")), n = R(() => i()(h.value.type === "nosskey" && !M(E).loaded ? "nosskey.load_media" : "uploadedMedia.refresh")), a = R(() => M(E).loading || !!M(E).deletingId || M(Y));
					r(e, {
						shape: "square",
						contentLayout: "icon",
						className: "media-refresh-button",
						get ariaLabel() {
							return M(t);
						},
						get title() {
							return M(n);
						},
						onClick: () => {
							V(K, null), V(H, null), $(), b.controller.load();
						},
						get disabled() {
							return M(a);
						},
						children: (e, t) => {
							var n = eo();
							let r;
							P(() => r = le(n, "", r, { "mask-image": `url("${te}")` })), C(e, n);
						},
						$$slots: { default: !0 }
					});
				}
			};
			O(c, (e) => {
				M(E) && e(l);
			}), T(a), st(a, (e) => V(rr, e), () => M(rr));
			var d = A(a, 2), f = (e) => {
				var t = uo(), a = F(t), o = (e) => {
					var t = to(), n = I(t), r = j(n, !0), a = A(n, 2), o = j(a, !0), s = A(a, 2), c = j(s, !0);
					T(t), P((e, t, n) => {
						D(r, e), D(o, t), D(c, n);
					}, [
						() => i()("uploadedMedia.nostrBuild.unavailable"),
						() => i()("uploadedMedia.nostrBuild.account"),
						() => i()("uploadedMedia.nostrBuild.deleteFree")
					]), C(e, t);
				};
				O(a, (e) => {
					M(ot) && e(o);
				});
				var s = A(a, 2), c = (e) => {
					var t = tn(), n = F(t);
					se(n, () => M(X), (e) => {
						{
							let t = R(() => ne.value.displayName || ne.value.name || "");
							ra(e, {
								get registration() {
									return M(E).registration;
								},
								get initialUsername() {
									return M(t);
								},
								onOpen: () => b.controller.openRegistration(),
								onCancel: () => b.controller.cancelRegistration(),
								onRegister: ri,
								onRefresh: async () => {
									let e = M(X);
									await b.controller.load(), await it(), M(g) && e === M(X) && M(rr)?.querySelector("button")?.focus({ preventScroll: !0 });
								}
							});
						}
					}), C(e, t);
				};
				O(s, (e) => {
					M(E).registration && e(c);
				});
				var l = A(s, 2), d = (e) => {
					x(e, {
						showLoader: !0,
						text: !0
					});
				};
				O(l, (e) => {
					M(E).loading && !M(E).loaded && (!n.onInitialReady || M(u)) && e(d);
				});
				var f = A(l, 2), p = (e) => {
					var t = no(), n = I(t), a = j(n, !0), o = A(n, 2);
					{
						let e = R(() => !!M(E).deletingId || M(Y));
						r(o, {
							variant: "primary",
							shape: "rounded",
							className: "nosskey-media-load-button",
							onClick: () => {
								V(K, null), V(H, null), $(), b.controller.load();
							},
							get disabled() {
								return M(e);
							},
							children: (e, t) => {
								w();
								var n = k();
								P((e) => D(n, e), [() => i()("nosskey.load_media_button")]), C(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					T(t), P((e) => D(a, e), [() => i()("nosskey.load_media_hint")]), C(e, t);
				};
				O(f, (e) => {
					h.value.type !== "nosskey" || M(E).loaded || M(E).loading || M(E).error || M(E).registration || e(p);
				});
				var m = A(f, 2), _ = (e) => {
					var t = io(), n = F(t), r = j(n, !0), a = A(n, 2), o = (e) => {
						var t = ro(), n = j(t, !0);
						P((e) => D(n, e), [() => i()("uploadedMedia.moreUnseen")]), C(e, t);
					};
					O(a, (e) => {
						M(E).hasMore && e(o);
					}), P((e) => D(r, e), [() => i()("uploadedMedia.empty")]), C(e, t);
				};
				O(m, (e) => {
					M(E).loaded && M(E).items.length === 0 && e(_);
				});
				var v = A(m, 2);
				de(v, 21, () => M(E).items, (e) => e.id, (e, t) => {
					var n = so();
					let a;
					var o = I(n);
					{
						let e = R(() => M(H) === M(t).id);
						ur(o, {
							get item() {
								return M(t);
							},
							get cacheSupported() {
								return M(ct);
							},
							get active() {
								return M(e);
							},
							onOpenImage: (e) => ai(M(t), e),
							onOpenVideo: () => {
								V(H, M(t).id, !0);
							},
							onCloseVideo: () => {
								V(H, null);
							}
						});
					}
					var s = A(o, 2);
					{
						let e = R(() => i()(`${M(t).kind}ContextMenu.copyUrl`)), n = R(() => i()(`${M(t).kind}ContextMenu.copyUrl`)), a = R(() => i()(`${M(t).kind}ContextMenu.copySuccess`)), o = R(() => !M(t).url);
						r(s, {
							variant: "copy",
							shape: "circle",
							contentLayout: "icon",
							className: "media-copy-button",
							get ariaLabel() {
								return M(e);
							},
							get title() {
								return M(n);
							},
							get floatingMessage() {
								return M(a);
							},
							get disabled() {
								return M(o);
							},
							onClick: (e) => ii(M(t), e),
							children: (e, t) => {
								var n = eo();
								let r;
								P(() => r = le(n, "", r, { "mask-image": `url("${S}")` })), C(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					var c = A(s, 2), l = I(c), u = I(l), d = j(u, !0), f = A(u, 2), p = I(f), m = (e) => {
						var n = ao(), r = j(n, !0);
						P((e, t) => {
							z(n, "datetime", e), D(r, t);
						}, [() => (/* @__PURE__ */ new Date(M(t).uploadedAt * 1e3)).toISOString(), () => ei(M(t).uploadedAt)]), C(e, n);
					}, h = (e) => {
						var t = k();
						P((e) => D(t, e), [() => i()("uploadedMedia.unknown")]), C(e, t);
					};
					O(p, (e) => {
						M(t).uploadedAt === void 0 ? e(h, -1) : e(m);
					}), T(f), T(l);
					var g = A(l, 2);
					{
						let e = R(() => M(E).deletingId === M(t).id ? i()("uploadedMedia.deleting") : i()("uploadedMedia.delete")), n = R(() => M(E).deletingId === M(t).id ? i()("uploadedMedia.deleting") : i()("uploadedMedia.delete")), a = R(() => !M(t).deleteId || M(E).loading || !!M(E).deletingId || M(Y));
						r(g, {
							shape: "square",
							contentLayout: "icon",
							className: "media-delete-button",
							get ariaLabel() {
								return M(e);
							},
							get title() {
								return M(n);
							},
							get disabled() {
								return M(a);
							},
							onClick: (e) => {
								sn = e.currentTarget, V(ut, M(E)?.context?.endpoint ?? null, !0), V(N, M(t), !0);
							},
							children: (e, t) => {
								var n = oo();
								let r;
								P(() => r = le(n, "", r, { "mask-image": `url("${ee}")` })), C(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					T(c), T(n), P((e) => {
						z(n, "data-media-kind", M(t).kind), a = ce(n, 1, "svelte-hlt8mi", null, a, { "video-active": M(t).kind === "video" && M(H) === M(t).id }), D(d, e);
					}, [() => M(t).size === void 0 ? i()("uploadedMedia.unknown") : dr(M(t).size)]), C(e, n);
				}), T(v), st(v, (e) => V(un, e), () => M(un));
				var y = A(v, 2), te = (e) => {
					var t = lo(), n = F(t), a = (e) => {
						var t = tn(), n = F(t);
						se(n, () => M(E).items.length, (e) => {
							var t = co();
							ae(t, () => (e) => {
								let t = M(X);
								return cn(M(er), e, () => M(X) === t && Z(!0));
							}), C(e, t);
						}), C(e, t);
					};
					O(n, (e) => {
						M(lr) && e(a);
					});
					var o = A(n, 2), s = I(o);
					{
						let e = R(() => M(E).loading || !!M(E).deletingId || M(Y));
						r(s, {
							className: "media-load-more-button",
							onClick: () => Z(),
							get disabled() {
								return M(e);
							},
							children: (e, t) => {
								w();
								var n = k();
								P((e) => D(n, e), [() => i()("uploadedMedia.loadMore")]), C(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					T(o), C(e, t);
				};
				O(y, (e) => {
					M(E).hasMore && !M(E).needsRefresh && e(te);
				}), C(e, t);
			};
			O(d, (e) => {
				M(E) && e(f);
			}), P((e) => {
				z(o, "aria-label", e), o.disabled = !!M(E)?.deletingId || M(Y), s !== (s = b.value.selectedId ?? "") && (o.value = (o.__value = s) ?? "", tt(o, s));
			}, [() => i()("uploadedMedia.server")]), ie("change", o, (e) => b.controller.select(e.currentTarget.value)), C(e, t);
		};
		O(s, (e) => {
			h.value.isAuthenticated ? b.value.configuring ? e(d, 1) : b.value.configurationError ? e(p, 2) : b.value.destinations.length === 0 ? e(m, 3) : e(v, -1) : e(l);
		}), T(o), T(a), st(a, (e) => V(er, e), () => M(er));
		var y = A(a, 2);
		{
			let e = R(() => !M(E)?.loading || !!M(E)?.error), t = R(() => M(E)?.error ? "alert" : "status");
			c(y, {
				get show() {
					return M(cr);
				},
				variant: "anchor-bottom-right",
				get anchor() {
					return M(rr);
				},
				anchorRightOffset: 16,
				get showInfoIcon() {
					return M(e);
				},
				get role() {
					return M(t);
				},
				children: (e, t) => {
					var n = is(), r = I(n), a = (e) => {
						var t = rs(), n = F(t), r = (e) => {
							var t = ts(), n = j(t, !0);
							P((e) => D(n, e), [() => i()(`uploadedMedia.${M(or)}`)]), C(e, t);
						};
						O(n, (e) => {
							M(or) && e(r);
						});
						var a = A(n, 2), o = j(a, !0), s = A(a, 2), c = (e) => {
							var t = ts(), n = j(t, !0);
							P((e) => D(n, e), [() => i()("uploadedMedia.retryAfter", { values: { time: new Date(M(E).error.retryAt).toLocaleTimeString() } })]), C(e, t);
						};
						O(s, (e) => {
							M(E).error.retryAt && e(c);
						});
						var l = A(s, 2), u = (e) => {
							var t = ns(), n = j(t, !0);
							P(() => D(n, M(E).error.diagnostic)), C(e, t);
						};
						O(l, (e) => {
							M(E).error.diagnostic && e(u);
						}), P((e) => D(o, e), [() => i()(`uploadedMedia.errors.${M(E).error.code === "invalidResponse" && M(nt) && !M(E).loaded ? "unavailable" : M(E).error.code}`)]), C(e, t);
					}, o = (e) => {
						x(e, {
							showLoader: !0,
							text: !0,
							loaderSize: 30
						});
					}, s = (e) => {
						var t = ts(), n = j(t, !0);
						P((e) => D(n, e), [() => i()(`uploadedMedia.${M(or)}`)]), C(e, t);
					};
					O(r, (e) => {
						M(E)?.error ? e(a) : M(E)?.loading ? e(o, 1) : M(or) && e(s, 2);
					}), T(n), C(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		var re = A(y, 2);
		se(re, () => M(q), (e) => {
			{
				let t = R(() => !!M(N)), n = R(() => i()("uploadedMedia.confirmTitle")), r = R(() => i()("uploadedMedia.confirmDescription")), a = R(() => i()("uploadedMedia.delete"));
				f(e, {
					get open() {
						return M(t);
					},
					onOpenChange: (e) => {
						e || Q();
					},
					get title() {
						return M(n);
					},
					get description() {
						return M(r);
					},
					get confirmLabel() {
						return M(a);
					},
					onConfirm: ni,
					onCancel: Q,
					preventCloseWhileConfirming: !0,
					showConfirmSpinner: !0,
					closeOnConfirm: !1,
					children: (e, t) => {
						var n = tn(), r = F(n), a = (e) => {
							var t = os(), n = F(t), r = j(n, !0), a = A(n, 2), o = j(a, !0), s = A(a, 2), c = j(s, !0), l = A(s, 2), u = (e) => {
								var t = as(), n = j(t, !0);
								P(() => D(n, M(N).deleteId.sha256)), C(e, t);
							};
							O(l, (e) => {
								M(N).deleteId && e(u);
							});
							var d = A(l, 2), f = j(d, !0);
							P((e, t, n) => {
								D(r, e), D(o, t), D(c, M(ut) ?? M(N).serverUrl), D(f, n);
							}, [
								() => i()("uploadedMedia.confirmDescription"),
								() => i()(`uploadedMedia.${M(N).kind}`),
								() => M(N).url ?? i()("uploadedMedia.previewUnavailable")
							]), C(e, t);
						};
						O(r, (e) => {
							M(N) && e(a);
						}), C(e, n);
					},
					$$slots: { default: !0 }
				});
			}
		});
		var oe = A(re, 2);
		{
			let e = R(() => M(U)[M(W)]?.src ?? ""), t = R(() => M(U)[M(W)]?.alt ?? "");
			_(oe, {
				get src() {
					return M(e);
				},
				get alt() {
					return M(t);
				},
				onClose: $,
				get mediaList() {
					return M(U);
				},
				get currentIndex() {
					return M(W);
				},
				onNavigate: (e) => {
					V(W, e, !0);
				},
				get openingFocusOrigin() {
					return M(ln);
				},
				get show() {
					return M(G);
				},
				set show(e) {
					V(G, e, !0);
				}
			});
		}
		C(e, t);
	};
	O(ci, (e) => {
		M(g) && e(li);
	}), C(e, si);
	var ui = lt(oi);
	return o(), ui;
}
E(["change"]);
export { ls as default };
