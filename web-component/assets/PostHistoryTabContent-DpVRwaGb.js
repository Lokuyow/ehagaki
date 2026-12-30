import { $i as ne, $n as li, $o as yi, $s as ma, Ai as i, An as a, Ao as o, As as s, At as c, Bn as l, Bo as u, Bs as d, Bt as f, Cl as p, Co as m, Cs as h, Ct as g, Da as _, Do as v, Ds as y, Dt as b, Ei as x, En as S, Eo as C, Et as w, Fa as T, Fc as E, Fn as ee, Fo as D, Fs as O, Ga as k, Go as A, Gt as te, Ho as e, In as re, Io as ie, It as ae, Ja as oe, Jl as se, Js as ce, Jt as le, Ks as j, Kt as ue, Ln as M, Lo as de, Lt as N, Mn as P, Ms as fe, Na as pe, Nn as me, No as he, Nr as ge, Ns as _e, On as ve, Oo as ye, Pn as F, Po as be, Pr as xe, Ps as Se, Qi as Ce, Qo as we, Qs as Te, Rn as Ee, Ro as et, Rs as tt, So as nt, Ss as rt, St as it, To as at, Ts as ot, Tt as st, Uo as ct, Ut as lt, V as ut, Vo as dt, Wo as ft, Xi as pt, Xo as mt, Xs as ht, Xt as gt, Ya as _t, Yn as vt, Ys as yt, Yt as bt, Zo as xt, Zs as St, Zt as Ct, _ as wt, _c as Tt, _l as Et, _s as en, aa as tn, ac as nn, ao as rn, ar as an, as as on, b as sn, ba as cn, bs as ln, bt as un, cc as dn, cn as fn, co as pn, cr as mn, cs as hn, do as gn, ds as _n, dt as vn, ec as yn, el as bn, en as xn, er as Sn, es as Cn, fo as wn, fs as Tn, ft as En, g as er, gc as tr, gl as nr, gs as rr, gt as ir, h as ar, hc as or, hl as sr, hs as cr, ht as lr, ic as ur, ir as dr, is as fr, iu as pr, ja as mr, ji as hr, jn as gr, js as _r, jt as vr, kn as yr, ko as br, ks as xr, ll as Sr, lo as Cr, lr as wr, ma as Tr, ml as Er, mn as ei, mo as ti, ms as ni, mt as ri, na as ii, nc as ai, nl as oi, nn as si, nr as ci, ns as t, oc as ui, ol as di, or as fi, os as pi, p as mi, pl as hi, po as gi, ps as _i, pt as vi, qo as n, qs as bi, rc as xi, sc as Si, so as Ci, sr as wi, ss as I, ta as Ti, tc as Ei, tl as ea, tr as ta, ts as na, u as ra, uo as ia, ur as aa, v as oa, vs as sa, vt as ca, wa as la, wl as ua, wo as da, ws as fa, wt as pa, x as r, xs as ha, xt as ga, y as _a, yl as va, ys as ya, yt as ba, zn as xa, zo as Sa, zt as Ca } from "./App-BWe8HNPG.js";
import { $ as wa, A as Ta, B as Ea, Et as L, F as eo, H as R, Ht as z, I as to, J as B, M as no, Mt as ro, Nt as io, O as ao, Ot as V, Pt as H, Q as oo, R as so, Rt as co, St as lo, V as uo, Vt as fo, W as U, Y as W, Yt as po, Z as mo, _t as G, a as ho, at as K, b as go, bt as q, et as _o, f as vo, g as yo, gt as bo, ht as xo, i as So, k as Co, mt as J, n as wo, o as To, ot as Eo, pt as Y, q as X, qt as es, r as Z, s as ts, st as ns, t as rs, tt as is, vt as Q, x as as, xt as $, y as os, zt as ss } from "./index-client-w1jwvPgF.js";
import { n as cs } from "./appRuntimeEnvironment-DpZHE72H.js";
import { a as ls, i as us, n as ds, o as fs, r as ps, s as ms, t as hs } from "./structuralSharing-CQ5dlAx_.js";
import { _ as gs, c as _s, d as vs, f as ys, h as bs, i as xs, l as Ss, m as Cs, o as ws, p as Ts, r as Es, s as ec, t as tc, u as nc, v as rc } from "./usePostHistoryCopyNevent.svelte-CvngMxDh.js";
import { t as ic } from "./EmptyStamp-BmVFK5Fp.js";
import { a as ac, c as oc, d as sc, f as cc, i as lc, n as uc, o as dc, p as fc, r as pc, s as mc, t as hc, u as gc } from "./usePostHistoryPostActionUiController.svelte-2iv-LU9P.js";
import { t as _c } from "./menu-separator-Da5KoB6r.js";
import { a as vc, i as yc, n as bc, o as xc, r as Sc, s as Cc, u as wc } from "./postHistoryEventUtils-CwZ99Mmh.js";
import { n as Tc } from "./nostrHexUtils-BhxhwxcH.js";
import { c as Ec, s as el } from "./esm-3UplZROY.js";
import { t as tl } from "./InfoPopoverButton-CamDggGK.js";
import { n as nl } from "./relayConfigUtils-2eD6VlSs.js";
import { n as rl, t as il } from "./listEdgeObserver-CEOOeijb.js";
import { n as al } from "./sensitiveContentPayloadReader-Ntk-YX1P.js";
function ol(e, t) {
	return e - t * Math.floor(e / t);
}
var sl = 1721426;
function cl(e, t, n, r) {
	t = ul(e, t);
	let i = t - 1, a = -2;
	return n <= 2 ? a = 0 : ll(t) && (a = -1), 1721425 + 365 * i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + Math.floor((367 * n - 362) / 12 + a + r);
}
function ll(e) {
	return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
}
function ul(e, t) {
	return e === "BC" ? 1 - t : t;
}
var dl = {
	standard: [
		31,
		28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	],
	leapyear: [
		31,
		29,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	]
}, fl = class {
	fromJulianDay(e) {
		let t = e - sl, n = Math.floor(t / 146097), r = ol(t, 146097), i = Math.floor(r / 36524), a = ol(r, 36524), o = Math.floor(a / 1461), s = ol(a, 1461), c = Math.floor(s / 365), [l, u] = function(e) {
			let t = "AD";
			return e <= 0 && (t = "BC", e = 1 - e), [t, e];
		}(n * 400 + i * 100 + o * 4 + c + +(i !== 4 && c !== 4)), d = e - cl(l, u, 1, 1), f = 2;
		e < cl(l, u, 3, 1) ? f = 0 : ll(u) && (f = 1);
		let p = Math.floor(((d + f) * 12 + 373) / 367);
		return new md(l, u, p, e - cl(l, u, p, 1) + 1);
	}
	toJulianDay(e) {
		return cl(e.era, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		return dl[ll(e.year) ? "leapyear" : "standard"][e.month - 1];
	}
	getMonthsInYear(e) {
		return 12;
	}
	getDaysInYear(e) {
		return ll(e.year) ? 366 : 365;
	}
	getMaximumMonthsInYear() {
		return 12;
	}
	getMaximumDaysInMonth() {
		return 31;
	}
	getYearsInEra(e) {
		return 9999;
	}
	getEras() {
		return ["BC", "AD"];
	}
	isInverseEra(e) {
		return e.era === "BC";
	}
	balanceDate(e) {
		e.year <= 0 && (e.era = e.era === "BC" ? "AD" : "BC", e.year = 1 - e.year);
	}
	constructor() {
		this.identifier = "gregory";
	}
}, pl = {
	"001": 1,
	AD: 1,
	AE: 6,
	AF: 6,
	AI: 1,
	AL: 1,
	AM: 1,
	AN: 1,
	AR: 1,
	AT: 1,
	AU: 1,
	AX: 1,
	AZ: 1,
	BA: 1,
	BE: 1,
	BG: 1,
	BH: 6,
	BM: 1,
	BN: 1,
	BY: 1,
	CH: 1,
	CL: 1,
	CM: 1,
	CN: 1,
	CR: 1,
	CY: 1,
	CZ: 1,
	DE: 1,
	DJ: 6,
	DK: 1,
	DZ: 6,
	EC: 1,
	EE: 1,
	EG: 6,
	ES: 1,
	FI: 1,
	FJ: 1,
	FO: 1,
	FR: 1,
	GB: 1,
	GE: 1,
	GF: 1,
	GP: 1,
	GR: 1,
	HR: 1,
	HU: 1,
	IE: 1,
	IQ: 6,
	IR: 6,
	IS: 1,
	IT: 1,
	JO: 6,
	KG: 1,
	KW: 6,
	KZ: 1,
	LB: 1,
	LI: 1,
	LK: 1,
	LT: 1,
	LU: 1,
	LV: 1,
	LY: 6,
	MC: 1,
	MD: 1,
	ME: 1,
	MK: 1,
	MN: 1,
	MQ: 1,
	MV: 5,
	MY: 1,
	NL: 1,
	NO: 1,
	NZ: 1,
	OM: 6,
	PL: 1,
	QA: 6,
	RE: 1,
	RO: 1,
	RS: 1,
	RU: 1,
	SD: 6,
	SE: 1,
	SI: 1,
	SK: 1,
	SM: 1,
	SY: 6,
	TJ: 1,
	TM: 1,
	TR: 1,
	UA: 1,
	UY: 1,
	UZ: 1,
	VA: 1,
	VN: 1,
	XK: 1
};
function ml(e, t) {
	return t = fu(t, e.calendar), e.era === t.era && e.year === t.year && e.month === t.month && e.day === t.day;
}
function hl(e, t) {
	return t = fu(t, e.calendar), e = wl(e), t = wl(t), e.era === t.era && e.year === t.year && e.month === t.month;
}
var gl = {
	sun: 0,
	mon: 1,
	tue: 2,
	wed: 3,
	thu: 4,
	fri: 5,
	sat: 6
};
function _l(e, t, n) {
	let r = e.calendar.toJulianDay(e), i = n ? gl[n] : function(e) {
		let t = El.get(e);
		if (!t) {
			if (Intl.Locale) {
				let n = new Intl.Locale(e);
				if ("getWeekInfo" in n && (t = n.getWeekInfo())) return El.set(e, t), t.firstDay;
			}
			let n = function(e) {
				if (Intl.Locale) {
					let t = Tl.get(e);
					return t || (t = new Intl.Locale(e).maximize().region) && Tl.set(e, t), t;
				}
				let t = e.split("-")[1];
				return t === "u" ? void 0 : t;
			}(e);
			if (e.includes("-fw-")) {
				let n = e.split("-fw-")[1].split("-")[0];
				t = n === "mon" ? { firstDay: 1 } : n === "tue" ? { firstDay: 2 } : n === "wed" ? { firstDay: 3 } : n === "thu" ? { firstDay: 4 } : n === "fri" ? { firstDay: 5 } : n === "sat" ? { firstDay: 6 } : { firstDay: 0 };
			} else t = e.includes("-ca-iso8601") ? { firstDay: 1 } : { firstDay: n && pl[n] || 0 };
			El.set(e, t);
		}
		return t.firstDay;
	}(t), a = Math.ceil(r + 1 - i) % 7;
	return a < 0 && (a += 7), a;
}
function vl(e, t) {
	return e.calendar.toJulianDay(e) - t.calendar.toJulianDay(t);
}
function yl(e) {
	return e.hour * 36e5 + e.minute * 6e4 + e.second * 1e3 + e.millisecond;
}
var bl = null, xl = !1;
function Sl() {
	return bl ??= new Intl.DateTimeFormat().resolvedOptions().timeZone;
}
function Cl() {
	return xl;
}
function wl(e) {
	return e.subtract({ days: e.day - 1 });
}
var Tl = /* @__PURE__ */ new Map(), El = /* @__PURE__ */ new Map();
function eu(e) {
	return e = fu(e, new fl()), tu(ul(e.era, e.year), e.month, e.day, e.hour, e.minute, e.second, e.millisecond);
}
function tu(e, t, n, r, i, a, o) {
	let s = /* @__PURE__ */ new Date();
	return s.setUTCHours(r, i, a, o), s.setUTCFullYear(e, t - 1, n), s.getTime();
}
function nu(e, t) {
	if (t === "UTC") return 0;
	if (e > 0 && t === Sl() && !Cl()) return new Date(e).getTimezoneOffset() * -6e4;
	let { year: n, month: r, day: i, hour: a, minute: o, second: s } = iu(e, t);
	return tu(n, r, i, a, o, s, 0) - Math.floor(e / 1e3) * 1e3;
}
var ru = /* @__PURE__ */ new Map();
function iu(e, t) {
	let n = ru.get(t);
	n || (n = new Intl.DateTimeFormat("en-US", {
		timeZone: t,
		hour12: !1,
		era: "short",
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric"
	}), ru.set(t, n));
	let r = n.formatToParts(new Date(e)), i = {};
	for (let e of r) e.type !== "literal" && (i[e.type] = e.value);
	return {
		year: i.era === "BC" || i.era === "B" ? -i.year + 1 : +i.year,
		month: +i.month,
		day: +i.day,
		hour: i.hour === "24" ? 0 : +i.hour,
		minute: +i.minute,
		second: +i.second
	};
}
var au = 864e5;
function ou(e, t, n, r) {
	return (n === r ? [n] : [n, r]).filter((n) => function(e, t, n) {
		let r = iu(n, t);
		return e.year === r.year && e.month === r.month && e.day === r.day && e.hour === r.hour && e.minute === r.minute && e.second === r.second;
	}(e, t, n));
}
function su(e, t, n = "compatible") {
	let r = du(e);
	if (t === "UTC") return eu(r);
	if (t === Sl() && n === "compatible" && !Cl()) {
		r = fu(r, new fl());
		let e = /* @__PURE__ */ new Date(), t = ul(r.era, r.year);
		return e.setFullYear(t, r.month - 1, r.day), e.setHours(r.hour, r.minute, r.second, r.millisecond), e.getTime();
	}
	let i = eu(r), a = nu(i - au, t), o = nu(i + au, t), s = ou(r, t, i - a, i - o);
	if (s.length === 1) return s[0];
	if (s.length > 1) switch (n) {
		case "compatible":
		case "earlier": return s[0];
		case "later": return s[s.length - 1];
		case "reject": throw RangeError("Multiple possible absolute times found");
	}
	switch (n) {
		case "earlier": return Math.min(i - a, i - o);
		case "compatible":
		case "later": return Math.max(i - a, i - o);
		case "reject": throw RangeError("No such absolute time found");
	}
}
function cu(e, t, n = "compatible") {
	return new Date(su(e, t, n));
}
function lu(e, t) {
	let n = nu(e, t), r = new Date(e + n), i = r.getUTCFullYear(), a = r.getUTCMonth() + 1, o = r.getUTCDate(), s = r.getUTCHours(), c = r.getUTCMinutes(), l = r.getUTCSeconds(), u = r.getUTCMilliseconds();
	return new gd(i < 1 ? "BC" : "AD", i < 1 ? -i + 1 : i, a, o, t, n, s, c, l, u);
}
function uu(e) {
	return new md(e.calendar, e.era, e.year, e.month, e.day);
}
function du(e, t) {
	let n = 0, r = 0, i = 0, a = 0;
	if ("timeZone" in e) ({hour: n, minute: r, second: i, millisecond: a} = e);
	else if ("hour" in e && !t) return e;
	return t && ({hour: n, minute: r, second: i, millisecond: a} = t), new hd(e.calendar, e.era, e.year, e.month, e.day, n, r, i, a);
}
function fu(e, t) {
	if (function(e, t) {
		return e.isEqual?.(t) ?? t.isEqual?.(e) ?? e.identifier === t.identifier;
	}(e.calendar, t)) return e;
	let n = t.fromJulianDay(e.calendar.toJulianDay(e)), r = e.copy();
	return r.calendar = t, r.era = n.era, r.year = n.year, r.month = n.month, r.day = n.day, yu(r), r;
}
function pu(e, t, n) {
	return e instanceof gd ? e.timeZone === t ? e : fu(lu(eu(e) - e.offset, t), e.calendar) : lu(su(e, t, n), t);
}
var mu = 36e5;
function hu(e, t) {
	let n = e.copy(), r = "hour" in n ? function(e, t) {
		return e.hour += t.hours || 0, e.minute += t.minutes || 0, e.second += t.seconds || 0, e.millisecond += t.milliseconds || 0, function(e) {
			e.second += Math.floor(e.millisecond / 1e3), e.millisecond = wu(e.millisecond, 1e3), e.minute += Math.floor(e.second / 60), e.second = wu(e.second, 60), e.hour += Math.floor(e.minute / 60), e.minute = wu(e.minute, 60);
			let t = Math.floor(e.hour / 24);
			return e.hour = wu(e.hour, 24), t;
		}(e);
	}(n, t) : 0;
	gu(n, t.years || 0), n.calendar.balanceYearMonth && n.calendar.balanceYearMonth(n, e), n.month += t.months || 0, _u(n), vu(n), n.day += (t.weeks || 0) * 7, n.day += t.days || 0, n.day += r, function(e) {
		for (; e.day < 1;) e.month--, _u(e), e.day += e.calendar.getDaysInMonth(e);
		for (; e.day > e.calendar.getDaysInMonth(e);) e.day -= e.calendar.getDaysInMonth(e), e.month++, _u(e);
	}(n), n.calendar.balanceDate && n.calendar.balanceDate(n), n.year < 1 && (n.year = 1, n.month = 1, n.day = 1);
	let i = n.calendar.getYearsInEra(n);
	if (n.year > i) {
		let e = n.calendar.isInverseEra?.(n);
		n.year = i, n.month = e ? 1 : n.calendar.getMonthsInYear(n), n.day = e ? 1 : n.calendar.getDaysInMonth(n);
	}
	n.month < 1 && (n.month = 1, n.day = 1);
	let a = n.calendar.getMonthsInYear(n);
	return n.month > a && (n.month = a, n.day = n.calendar.getDaysInMonth(n)), n.day = Math.max(1, Math.min(n.calendar.getDaysInMonth(n), n.day)), n;
}
function gu(e, t) {
	e.calendar.isInverseEra?.(e) && (t = -t), e.year += t;
}
function _u(e) {
	for (; e.month < 1;) gu(e, -1), e.month += e.calendar.getMonthsInYear(e);
	let t = 0;
	for (; e.month > (t = e.calendar.getMonthsInYear(e));) e.month -= t, gu(e, 1);
}
function vu(e) {
	e.month = Math.max(1, Math.min(e.calendar.getMonthsInYear(e), e.month)), e.day = Math.max(1, Math.min(e.calendar.getDaysInMonth(e), e.day));
}
function yu(e) {
	e.calendar.constrainDate && e.calendar.constrainDate(e), e.year = Math.max(1, Math.min(e.calendar.getYearsInEra(e), e.year)), vu(e);
}
function bu(e) {
	let t = {};
	for (let n in e) typeof e[n] == "number" && (t[n] = -e[n]);
	return t;
}
function xu(e, t) {
	return hu(e, bu(t));
}
function Su(e, t) {
	let n = e.copy();
	return t.era != null && (n.era = t.era), t.year != null && (n.year = t.year), t.month != null && (n.month = t.month), t.day != null && (n.day = t.day), yu(n), n;
}
function Cu(e, t) {
	let n = e.copy();
	return t.hour != null && (n.hour = t.hour), t.minute != null && (n.minute = t.minute), t.second != null && (n.second = t.second), t.millisecond != null && (n.millisecond = t.millisecond), n.millisecond = Math.max(0, Math.min(n.millisecond, 999)), n.second = Math.max(0, Math.min(n.second, 59)), n.minute = Math.max(0, Math.min(n.minute, 59)), n.hour = Math.max(0, Math.min(n.hour, 23)), n;
}
function wu(e, t) {
	let n = e % t;
	return n < 0 && (n += t), n;
}
function Tu(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "era": {
			let t = e.calendar.getEras(), a = t.indexOf(e.era);
			if (a < 0) throw Error("Invalid era: " + e.era);
			a = ed(a, n, 0, t.length - 1, r?.round), i.era = t[a], yu(i);
			break;
		}
		case "year":
			i.calendar.isInverseEra?.(i) && (n = -n), i.year = ed(e.year, n, -1e400, 9999, r?.round), i.year === -1e400 && (i.year = 1), i.calendar.balanceYearMonth && i.calendar.balanceYearMonth(i, e);
			break;
		case "month":
			i.month = ed(e.month, n, 1, e.calendar.getMonthsInYear(e), r?.round);
			break;
		case "day":
			i.day = ed(e.day, n, 1, e.calendar.getDaysInMonth(e), r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return e.calendar.balanceDate && e.calendar.balanceDate(i), yu(i), i;
}
function Eu(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "hour": {
			let t = e.hour, a = 0, o = 23;
			if (r?.hourCycle === 12) {
				let e = t >= 12;
				a = e ? 12 : 0, o = e ? 23 : 11;
			}
			i.hour = ed(t, n, a, o, r?.round);
			break;
		}
		case "minute":
			i.minute = ed(e.minute, n, 0, 59, r?.round);
			break;
		case "second":
			i.second = ed(e.second, n, 0, 59, r?.round);
			break;
		case "millisecond":
			i.millisecond = ed(e.millisecond, n, 0, 999, r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return i;
}
function ed(e, t, n, r, i = !1) {
	if (i) {
		(e += Math.sign(t)) < n && (e = r);
		let i = Math.abs(t);
		(e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i) > r && (e = n);
	} else (e += t) < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function td(e, t) {
	let n;
	return n = t.years != null && t.years !== 0 || t.months != null && t.months !== 0 || t.weeks != null && t.weeks !== 0 || t.days != null && t.days !== 0 ? su(hu(du(e), {
		years: t.years,
		months: t.months,
		weeks: t.weeks,
		days: t.days
	}), e.timeZone) : eu(e) - e.offset, n += t.milliseconds || 0, n += (t.seconds || 0) * 1e3, n += (t.minutes || 0) * 6e4, n += (t.hours || 0) * 36e5, fu(lu(n, e.timeZone), e.calendar);
}
var nd = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})$/, rd = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?$/, id = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?(?:([+-]\d{2})(?::?(\d{2}))?(?::?(\d{2}))?)?\[(.*?)\]$/, ad = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?(?:(?:([+-]\d{2})(?::?(\d{2}))?)|Z)$/;
function od(e) {
	let t = e.match(nd);
	if (!t) throw ad.test(e) ? Error(`Invalid ISO 8601 date string: ${e}. Use parseAbsolute() instead.`) : Error("Invalid ISO 8601 date string: " + e);
	let n = new md(ld(t[1], 0, 9999), ld(t[2], 1, 12), 1);
	return n.day = ld(t[3], 1, n.calendar.getDaysInMonth(n)), n;
}
function sd(e) {
	let t = e.match(rd);
	if (!t) throw ad.test(e) ? Error(`Invalid ISO 8601 date time string: ${e}. Use parseAbsolute() instead.`) : Error("Invalid ISO 8601 date time string: " + e);
	let n = ld(t[1], -9999, 9999), r = new hd(n < 1 ? "BC" : "AD", n < 1 ? -n + 1 : n, ld(t[2], 1, 12), 1, t[4] ? ld(t[4], 0, 23) : 0, t[5] ? ld(t[5], 0, 59) : 0, t[6] ? ld(t[6], 0, 59) : 0, t[7] ? ld(t[7], 0, 1e400) * 1e3 : 0);
	return r.day = ld(t[3], 0, r.calendar.getDaysInMonth(r)), r;
}
function cd(e, t) {
	let n = e.match(id);
	if (!n) throw Error("Invalid ISO 8601 date time string: " + e);
	let r = ld(n[1], -9999, 9999), i = new gd(r < 1 ? "BC" : "AD", r < 1 ? -r + 1 : r, ld(n[2], 1, 12), 1, n[11], 0, n[4] ? ld(n[4], 0, 23) : 0, n[5] ? ld(n[5], 0, 59) : 0, n[6] ? ld(n[6], 0, 59) : 0, n[7] ? ld(n[7], 0, 1e400) * 1e3 : 0);
	i.day = ld(n[3], 0, i.calendar.getDaysInMonth(i));
	let a = du(i), o;
	if (n[8]) {
		let e = ld(n[8], -23, 23);
		if (i.offset = Math.sign(e) * (Math.abs(e) * 36e5 + ld(n[9] ?? "0", 0, 59) * 6e4 + ld(n[10] ?? "0", 0, 59) * 1e3), o = eu(i) - i.offset, !function(e, t) {
			let n = eu(e);
			return ou(e, t, n - nu(n - au, t), n - nu(n + au, t));
		}(a, i.timeZone).includes(o)) throw Error(`Offset ${fd(i.offset)} is invalid for ${dd(i)} in ${i.timeZone}`);
	} else o = su(du(a), i.timeZone, t);
	return lu(o, i.timeZone);
}
function ld(e, t, n) {
	let r = Number(e);
	if (r < t || r > n) throw RangeError(`Value out of range: ${t} <= ${r} <= ${n}`);
	return r;
}
function ud(e) {
	let t = fu(e, new fl()), n;
	return n = t.era === "BC" ? t.year === 1 ? "0000" : "-" + String(Math.abs(1 - t.year)).padStart(6, "00") : String(t.year).padStart(4, "0"), `${n}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
}
function dd(e) {
	return `${ud(e)}T${String(e.hour).padStart(2, "0")}:${String(e.minute).padStart(2, "0")}:${String(e.second).padStart(2, "0")}${e.millisecond ? String(e.millisecond / 1e3).slice(1) : ""}`;
}
function fd(e) {
	let t = Math.sign(e) < 0 ? "-" : "+";
	e = Math.abs(e);
	let n = Math.floor(e / 36e5), r = Math.floor(e % 36e5 / 6e4), i = Math.floor(e % 36e5 % 6e4 / 1e3), a = `${t}${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
	return i !== 0 && (a += `:${String(i).padStart(2, "0")}`), a;
}
function pd(e) {
	let t = typeof e[0] == "object" ? e.shift() : new fl(), n;
	if (typeof e[0] == "string") n = e.shift();
	else {
		let e = t.getEras();
		n = e[e.length - 1];
	}
	let r = e.shift(), i = e.shift(), a = e.shift();
	return [
		t,
		n,
		r,
		i,
		a
	];
}
var md = class e {
	constructor(...e) {
		let [t, n, r, i, a] = pd(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, yu(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day) : new e(this.calendar, this.year, this.month, this.day);
	}
	add(e) {
		return hu(this, e);
	}
	subtract(e) {
		return xu(this, e);
	}
	set(e) {
		return Su(this, e);
	}
	cycle(e, t, n) {
		return Tu(this, e, t, n);
	}
	toDate(e) {
		return cu(this, e);
	}
	toString() {
		return ud(this);
	}
	compare(e) {
		return vl(this, e);
	}
}, hd = class e {
	constructor(...e) {
		let [t, n, r, i, a] = pd(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, yu(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return hu(this, e);
	}
	subtract(e) {
		return xu(this, e);
	}
	set(e) {
		return Su(Cu(this, e), e);
	}
	cycle(e, t, n) {
		switch (e) {
			case "era":
			case "year":
			case "month":
			case "day": return Tu(this, e, t, n);
			default: return Eu(this, e, t, n);
		}
	}
	toDate(e, t) {
		return cu(this, e, t);
	}
	toString() {
		return dd(this);
	}
	compare(e) {
		let t = vl(this, e);
		return t === 0 ? function(e, t) {
			return yl(e) - yl(t);
		}(this, du(e)) : t;
	}
}, gd = class e {
	constructor(...e) {
		let [t, n, r, i, a] = pd(e), o = e.shift(), s = e.shift();
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.timeZone = o, this.offset = s, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, yu(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return td(this, e);
	}
	subtract(e) {
		return function(e, t) {
			return td(e, bu(t));
		}(this, e);
	}
	set(e, t) {
		return function(e, t, n) {
			let r = du(e), i = Cu(Su(r, t), t);
			return i.compare(r) === 0 ? e : fu(lu(su(i, e.timeZone, n), e.timeZone), e.calendar);
		}(this, e, t);
	}
	cycle(e, t, n) {
		return function(e, t, n, r) {
			switch (t) {
				case "hour": {
					let t = 0, i = 23;
					if (r?.hourCycle === 12) {
						let n = e.hour >= 12;
						t = n ? 12 : 0, i = n ? 23 : 11;
					}
					let a = du(e), o = fu(Cu(a, { hour: t }), new fl()), s = [su(o, e.timeZone, "earlier"), su(o, e.timeZone, "later")].filter((t) => lu(t, e.timeZone).day === o.day)[0], c = fu(Cu(a, { hour: i }), new fl()), l = [su(c, e.timeZone, "earlier"), su(c, e.timeZone, "later")].filter((t) => lu(t, e.timeZone).day === c.day).pop(), u = eu(e) - e.offset, d = Math.floor(u / mu), f = u % mu;
					return u = ed(d, n, Math.floor(s / mu), Math.floor(l / mu), r?.round) * mu + f, fu(lu(u, e.timeZone), e.calendar);
				}
				case "minute":
				case "second":
				case "millisecond": return Eu(e, t, n, r);
				case "era":
				case "year":
				case "month":
				case "day": return fu(lu(su(Tu(du(e), t, n, r), e.timeZone), e.timeZone), e.calendar);
				default: throw Error("Unsupported field " + t);
			}
		}(this, e, t, n);
	}
	toDate() {
		return function(e) {
			let t = eu(e) - e.offset;
			return new Date(t);
		}(this);
	}
	toString() {
		var e = this;
		return `${dd(e)}${fd(e.offset)}[${e.timeZone}]`;
	}
	toAbsoluteString() {
		return this.toDate().toISOString();
	}
	compare(e) {
		return this.toDate().getTime() - pu(e, this.timeZone).toDate().getTime();
	}
}, _d = /* @__PURE__ */ new Map(), vd = class {
	constructor(e, t = {}) {
		this.formatter = bd(e, t), this.options = t;
	}
	format(e) {
		return this.formatter.format(e);
	}
	formatToParts(e) {
		return this.formatter.formatToParts(e);
	}
	formatRange(e, t) {
		if (typeof this.formatter.formatRange == "function") return this.formatter.formatRange(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		return `${this.formatter.format(e)} – ${this.formatter.format(t)}`;
	}
	formatRangeToParts(e, t) {
		if (typeof this.formatter.formatRangeToParts == "function") return this.formatter.formatRangeToParts(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		let n = this.formatter.formatToParts(e), r = this.formatter.formatToParts(t);
		return [
			...n.map((e) => ({
				...e,
				source: "startRange"
			})),
			{
				type: "literal",
				value: " – ",
				source: "shared"
			},
			...r.map((e) => ({
				...e,
				source: "endRange"
			}))
		];
	}
	resolvedOptions() {
		let e = this.formatter.resolvedOptions();
		return (Sd ??= new Intl.DateTimeFormat("fr", {
			hour: "numeric",
			hour12: !1
		}).resolvedOptions().hourCycle === "h12") && (this.resolvedHourCycle ||= function(e, t) {
			if (!t.timeStyle && !t.hour) return;
			e = e.replace(/(-u-)?-nu-[a-zA-Z0-9]+/, ""), e += (e.includes("-u-") ? "" : "-u") + "-nu-latn";
			let n = bd(e, {
				...t,
				timeZone: void 0
			}), r = parseInt(n.formatToParts(/* @__PURE__ */ new Date(2020, 2, 3, 0)).find((e) => e.type === "hour").value, 10), i = parseInt(n.formatToParts(/* @__PURE__ */ new Date(2020, 2, 3, 23)).find((e) => e.type === "hour").value, 10);
			if (r === 0 && i === 23) return "h23";
			if (r === 24 && i === 23) return "h24";
			if (r === 0 && i === 11) return "h11";
			if (r === 12 && i === 11) return "h12";
			throw Error("Unexpected hour cycle result");
		}(e.locale, this.options), e.hourCycle = this.resolvedHourCycle, e.hour12 = this.resolvedHourCycle === "h11" || this.resolvedHourCycle === "h12"), e.calendar === "ethiopic-amete-alem" && (e.calendar = "ethioaa"), e;
	}
}, yd = {
	true: { ja: "h11" },
	false: {}
};
function bd(e, t = {}) {
	if (typeof t.hour12 == "boolean" && (xd ??= new Intl.DateTimeFormat("en-US", {
		hour: "numeric",
		hour12: !1
	}).format(/* @__PURE__ */ new Date(2020, 2, 3, 0)) === "24")) {
		t = { ...t };
		let n = yd[String(t.hour12)][e.split("-")[0]], r = t.hour12 ? "h12" : "h23";
		t.hourCycle = n ?? r, delete t.hour12;
	}
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (_d.has(n)) return _d.get(n);
	let r = new Intl.DateTimeFormat(e, t);
	return _d.set(n, r), r;
}
var xd = null, Sd = null;
function Cd(e) {
	let t = function(e) {
		if (!he || !e) return null;
		let t = e.querySelector("[data-bits-announcer]"), n = (t) => {
			let n = e.createElement("div");
			return n.role = "log", n.ariaLive = t, n.setAttribute("aria-relevant", "additions"), n;
		};
		if (!be(t)) {
			let r = e.createElement("div");
			r.style.cssText = fr, r.setAttribute("data-bits-announcer", ""), r.appendChild(n("assertive")), r.appendChild(n("polite")), t = r, e.body.insertBefore(t, e.body.firstChild);
		}
		return { getLog: (e) => {
			if (!be(t)) return null;
			let n = t.querySelector(`[aria-live="${e}"]`);
			return be(n) ? n : null;
		} };
	}(e);
	return { announce: function(n, r = "assertive", i = 7500) {
		if (!t || !he || !e) return;
		let a = t.getLog(r), o = e.createElement("div");
		return n = typeof n == "number" ? n.toString() : n === null ? "Empty" : n.trim(), o.innerText = n, r === "assertive" ? a?.replaceChildren(o) : a?.appendChild(o), setTimeout(() => {
			o.remove();
		}, i);
	} };
}
var wd = {
	defaultValue: void 0,
	granularity: "day"
};
function Td(e, t) {
	let n;
	return (n = t instanceof gd ? cd(e) : t instanceof hd ? sd(e) : od(e)).calendar === t.calendar ? n : fu(n, t.calendar);
}
function Ed(e, t = Sl()) {
	return e instanceof gd ? e.toDate() : e.toDate(t);
}
function ef(e) {
	return e instanceof gd;
}
function tf(e) {
	return e instanceof hd || ef(e);
}
function nf(e) {
	if (e instanceof Date) {
		let t = e.getFullYear(), n = e.getMonth() + 1;
		return new Date(t, n, 0).getDate();
	}
	return e.set({ day: 100 }).day;
}
function rf(e, t) {
	return e.compare(t) < 0;
}
function af(e, t, n) {
	let r = _l(e, n);
	return t > r ? e.subtract({ days: r + 7 - t }) : t === r ? e : e.subtract({ days: r - t });
}
function of(e, t, n) {
	let r = _l(e, n), i = t === 0 ? 6 : t - 1;
	return r === i ? e : r > i ? e.add({ days: 7 - r + i }) : e.add({ days: i - r });
}
var sf = [
	"day",
	"month",
	"year"
], cf = [
	"hour",
	"minute",
	"second",
	"dayPeriod"
], lf = ["literal", "timeZoneName"], uf = [...sf, ...cf], df = [...uf, ...lf], ff = [...cf, ...lf];
df.filter((e) => e !== "literal"), ff.filter((e) => e !== "literal");
var pf = /* @__PURE__ */ "ach.af.am.an.ar.ast.az.be.bg.bn.br.bs.ca.cak.ckb.cs.cy.da.de.dsb.el.en.eo.es.et.eu.fa.ff.fi.fr.fy.ga.gd.gl.he.hr.hsb.hu.ia.id.it.ja.ka.kk.kn.ko.lb.lo.lt.lv.meh.ml.ms.nl.nn.no.oc.pl.pt.rm.ro.ru.sc.scn.sk.sl.sr.sv.szl.tg.th.tr.uk.zh-CN.zh-TW".split("."), mf = [
	"year",
	"month",
	"day"
], hf = {
	ach: {
		year: "mwaka",
		month: "dwe",
		day: "nino"
	},
	af: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	am: {
		year: "ዓዓዓዓ",
		month: "ሚሜ",
		day: "ቀቀ"
	},
	an: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	ar: {
		year: "سنة",
		month: "شهر",
		day: "يوم"
	},
	ast: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	az: {
		year: "iiii",
		month: "aa",
		day: "gg"
	},
	be: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	bg: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	bn: {
		year: "yyyy",
		month: "মিমি",
		day: "dd"
	},
	br: {
		year: "bbbb",
		month: "mm",
		day: "dd"
	},
	bs: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	ca: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	cak: {
		year: "jjjj",
		month: "ii",
		day: "q'q'"
	},
	ckb: {
		year: "ساڵ",
		month: "مانگ",
		day: "ڕۆژ"
	},
	cs: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	cy: {
		year: "bbbb",
		month: "mm",
		day: "dd"
	},
	da: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	de: {
		year: "jjjj",
		month: "mm",
		day: "tt"
	},
	dsb: {
		year: "llll",
		month: "mm",
		day: "źź"
	},
	el: {
		year: "εεεε",
		month: "μμ",
		day: "ηη"
	},
	en: {
		year: "yyyy",
		month: "mm",
		day: "dd"
	},
	eo: {
		year: "jjjj",
		month: "mm",
		day: "tt"
	},
	es: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	et: {
		year: "aaaa",
		month: "kk",
		day: "pp"
	},
	eu: {
		year: "uuuu",
		month: "hh",
		day: "ee"
	},
	fa: {
		year: "سال",
		month: "ماه",
		day: "روز"
	},
	ff: {
		year: "hhhh",
		month: "ll",
		day: "ññ"
	},
	fi: {
		year: "vvvv",
		month: "kk",
		day: "pp"
	},
	fr: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	fy: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	ga: {
		year: "bbbb",
		month: "mm",
		day: "ll"
	},
	gd: {
		year: "bbbb",
		month: "mm",
		day: "ll"
	},
	gl: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	he: {
		year: "שנה",
		month: "חודש",
		day: "יום"
	},
	hr: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	hsb: {
		year: "llll",
		month: "mm",
		day: "dd"
	},
	hu: {
		year: "éééé",
		month: "hh",
		day: "nn"
	},
	ia: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	id: {
		year: "tttt",
		month: "bb",
		day: "hh"
	},
	it: {
		year: "aaaa",
		month: "mm",
		day: "gg"
	},
	ja: {
		year: " 年 ",
		month: "月",
		day: "日"
	},
	ka: {
		year: "წწწწ",
		month: "თთ",
		day: "რრ"
	},
	kk: {
		year: "жжжж",
		month: "аа",
		day: "кк"
	},
	kn: {
		year: "ವವವವ",
		month: "ಮಿಮೀ",
		day: "ದಿದಿ"
	},
	ko: {
		year: "연도",
		month: "월",
		day: "일"
	},
	lb: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	lo: {
		year: "ປປປປ",
		month: "ດດ",
		day: "ວວ"
	},
	lt: {
		year: "mmmm",
		month: "mm",
		day: "dd"
	},
	lv: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	meh: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	ml: {
		year: "വർഷം",
		month: "മാസം",
		day: "തീയതി"
	},
	ms: {
		year: "tttt",
		month: "mm",
		day: "hh"
	},
	nl: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	nn: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	no: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	oc: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	pl: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	pt: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	rm: {
		year: "oooo",
		month: "mm",
		day: "dd"
	},
	ro: {
		year: "aaaa",
		month: "ll",
		day: "zz"
	},
	ru: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	sc: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	scn: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	sk: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	sl: {
		year: "llll",
		month: "mm",
		day: "dd"
	},
	sr: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	sv: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	szl: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	tg: {
		year: "сссс",
		month: "мм",
		day: "рр"
	},
	th: {
		year: "ปปปป",
		month: "ดด",
		day: "วว"
	},
	tr: {
		year: "yyyy",
		month: "aa",
		day: "gg"
	},
	uk: {
		year: "рррр",
		month: "мм",
		day: "дд"
	},
	"zh-CN": {
		year: "年",
		month: "月",
		day: "日"
	},
	"zh-TW": {
		year: "年",
		month: "月",
		day: "日"
	}
};
function gf(e, t, n) {
	return function(e) {
		return mf.includes(e);
	}(e) ? function(e) {
		if (_f(e)) return hf[e];
		{
			let t = function(e) {
				return Intl.Locale ? new Intl.Locale(e).language : e.split("-")[0];
			}(e);
			return _f(t) ? hf[t] : hf.en;
		}
	}(n)[e] : e === "era" || e === "dayPeriod" ? t : e === "hour" || e === "minute" || e === "second" ? "––" : "";
}
function _f(e) {
	return pf.includes(e);
}
function vf(e) {
	let t = [
		"hour",
		"minute",
		"second"
	], n = uf.map((e) => e === "dayPeriod" ? [e, "AM"] : [e, null]).filter(([n]) => n === "literal" || n === null ? !1 : e !== "day" || !t.includes(n));
	return Object.fromEntries(n);
}
function yf() {
	return uf.reduce((e, t) => (e[t] = {
		lastKeyZero: !1,
		hasLeftFocus: !0,
		updating: null
	}, e), {});
}
function bf(e) {
	return sf.includes(e);
}
function xf(e) {
	return uf.includes(e);
}
function Sf(e) {
	return !he || !e ? [] : sp(e).map((e) => e.dataset.segment).filter((e) => uf.includes(e));
}
var Cf = [
	"year",
	"month",
	"day",
	"hour",
	"minute",
	"second",
	"dayPeriod"
];
function wf(e) {
	let t = Cf.indexOf(e);
	return t === -1 ? Cf.length : t;
}
function Tf(e) {
	return typeof e != "object" || !e ? !1 : Object.entries(e).every(([e, t]) => (cf.includes(e) || sf.includes(e)) && (e === "dayPeriod" ? t === "AM" || t === "PM" || t === null : typeof t == "string" || typeof t == "number" || t === null));
}
function Ef(e) {
	return !!([
		"Enter",
		"ArrowUp",
		"ArrowDown",
		"ArrowLeft",
		"ArrowRight",
		"Backspace",
		" "
	].includes(e) || ie(e));
}
function ep(e, t, n) {
	if (e !== "day") return t;
	let r = t;
	return D(n.year) || (r = r.set({ year: Number.parseInt(n.year) })), D(n.month) || (r = r.set({ month: Number.parseInt(n.month) })), r;
}
function tp(e) {
	return new Intl.DateTimeFormat(e, { hour: "numeric" }).formatToParts(/* @__PURE__ */ new Date("2023-01-01T13:00:00")).find((e) => e.type === "hour")?.value === "1" ? 12 : 24;
}
function np(e, t) {
	let n = e.currentTarget;
	if (!be(n)) return;
	let { prev: r, next: i } = rp(n, t);
	if (e.key === "ArrowLeft") {
		if (!r) return;
		r.focus();
	} else if (e.key === "ArrowRight") {
		if (!i) return;
		i.focus();
	}
}
function rp(e, t) {
	let n = sp(t);
	return n.length ? {
		next: function(e, t) {
			let n = t.indexOf(e);
			return n === t.length - 1 || n === -1 ? null : t[n + 1];
		}(e, n),
		prev: function(e, t) {
			let n = t.indexOf(e);
			return n === 0 || n === -1 ? null : t[n - 1];
		}(e, n)
	} : {
		next: null,
		prev: null
	};
}
function ip(e, t) {
	let n = e.currentTarget;
	if (!be(n)) return;
	let { next: r } = rp(n, t);
	r && r.focus();
}
function ap(e, t) {
	let n = e.currentTarget;
	if (!be(n)) return;
	let { prev: r } = rp(n, t);
	r && r.focus();
}
function op(e) {
	return e === "ArrowRight" || e === "ArrowLeft";
}
function sp(e) {
	return e ? Array.from(e.querySelectorAll("[data-segment]")).filter((e) => {
		if (!be(e)) return !1;
		let t = e.dataset.segment;
		return t === "trigger" || !(!function(e) {
			return df.includes(e);
		}(t) || t === "literal");
	}) : [];
}
var cp = {
	year: "numeric",
	month: "numeric",
	day: "numeric",
	hour: "numeric",
	minute: "numeric",
	second: "numeric"
};
function lp(e) {
	let t = e.initialLocale;
	function n(e, n) {
		return new vd(t, n).format(e);
	}
	function r(e, n) {
		return ef(e) ? new vd(t, {
			...n,
			timeZone: e.timeZone
		}).formatToParts(Ed(e)) : new vd(t, n).formatToParts(Ed(e));
	}
	return {
		setLocale: function(e) {
			t = e;
		},
		getLocale: function() {
			return t;
		},
		fullMonth: function(e) {
			return new vd(t, { month: "long" }).format(e);
		},
		fullYear: function(e) {
			return new vd(t, { year: "numeric" }).format(e);
		},
		fullMonthAndYear: function(n) {
			return typeof e.monthFormat.current != "function" && typeof e.yearFormat.current != "function" ? new vd(t, {
				month: e.monthFormat.current,
				year: e.yearFormat.current
			}).format(n) : `${typeof e.monthFormat.current == "function" ? e.monthFormat.current(n.getMonth() + 1) : new vd(t, { month: e.monthFormat.current }).format(n)} ${typeof e.yearFormat.current == "function" ? e.yearFormat.current(n.getFullYear()) : new vd(t, { year: e.yearFormat.current }).format(n)}`;
		},
		toParts: r,
		custom: n,
		part: function(e, t, n = {}) {
			let i = r(e, {
				...cp,
				...n
			}).find((e) => e.type === t);
			return i ? i.value : "";
		},
		dayPeriod: function(e, t = void 0) {
			return r(e, {
				hour: "numeric",
				minute: "numeric",
				hourCycle: t === 24 ? "h23" : void 0
			}).find((e) => e.type === "dayPeriod")?.value === "PM" ? "PM" : "AM";
		},
		selectedDate: function(e, t = !0) {
			return tf(e) && t ? n(Ed(e), {
				dateStyle: "long",
				timeStyle: "long"
			}) : n(Ed(e), { dateStyle: "long" });
		},
		dayOfWeek: function(e, n = "narrow") {
			return new vd(t, { weekday: n }).format(e);
		}
	};
}
function up(e, t) {
	let n = [], r = e.add({ days: 1 });
	for (; r.compare(t) < 0;) n.push(r), r = r.add({ days: 1 });
	return n;
}
function dp(e) {
	var t;
	let { dateObj: n, weekStartsOn: r, fixedWeeks: i, locale: a } = e, o = nf(n), s = Array.from({ length: o }, (e, t) => n.set({ day: t + 1 })), c = wl(n), l = (t = n).add({ days: t.calendar.getDaysInMonth(t) - t.day }), u = r === void 0 ? af(c, 0, a) : af(c, r, "en-US"), d = r === void 0 ? of(l, 0, a) : of(l, r, "en-US"), f = up(u.subtract({ days: 1 }), c), p = up(l, d.add({ days: 1 })), m = f.length + s.length + p.length;
	if (i && m < 42) {
		let e = 42 - m, t = p[p.length - 1];
		t ||= n.add({ months: 1 }).set({ day: 1 });
		let r = e;
		p.length === 0 && (r = e - 1, p.push(t));
		let i = Array.from({ length: r }, (e, n) => {
			let r = n + 1;
			return t.add({ days: r });
		});
		p.push(...i);
	}
	let h = f.concat(s, p);
	return {
		value: n,
		dates: h,
		weeks: da(h, 7)
	};
}
function fp(e) {
	let { numberOfMonths: t, dateObj: n, ...r } = e, i = [];
	if (!t || t === 1) return i.push(dp({
		...r,
		dateObj: n
	})), i;
	i.push(dp({
		...r,
		dateObj: n
	}));
	for (let e = 1; e < t; e++) {
		let t = n.add({ months: e });
		i.push(dp({
			...r,
			dateObj: t
		}));
	}
	return i;
}
function pp(e) {
	return e ? Array.from(e.querySelectorAll("[data-bits-day]:not([data-disabled]):not([data-outside-visible-months])")).filter((e) => be(e)) : [];
}
function mp(e, t) {
	let n = e.getAttribute("data-value");
	n && (t.current = Td(n, t.current));
}
function hp({ node: e, add: t, useCalendarDayOffset: n = !1, placeholder: r, calendarNode: i, isPrevButtonDisabled: a, isNextButtonDisabled: o, months: s, numberOfMonths: c }) {
	let l = pp(i);
	if (!l.length) return;
	if (n) {
		let n = e.getAttribute("data-value");
		if (!n) return;
		let l = (e) => {
			let n = Array.from(i?.querySelectorAll("[data-bits-day]:not([data-outside-visible-months])") ?? []).map((e) => e.getAttribute("data-value")).filter((e) => e !== null), a = pp(i);
			for (; n.includes(e.toString());) {
				let n = a.find((t) => t.getAttribute("data-value") === e.toString());
				if (n) {
					mp(n, r), n.focus();
					return;
				}
				e = e.add({ days: t });
			}
			return e;
		}, u = l(Td(n, r.current).add({ days: t }));
		if (!u || (t > 0 ? o : a)) return;
		let d = s[0]?.value;
		if (!d) return;
		r.current = t > 0 ? d.add({ months: c }) : d.subtract({ months: c }), yi(() => l(u));
		return;
	}
	let u = l.indexOf(e) + t;
	if (at(u, l)) {
		let e = l[u];
		return mp(e, r), e.focus();
	}
	if (u < 0) {
		if (a) return;
		let e = s[0]?.value;
		if (!e) return;
		r.current = e.subtract({ months: c }), yi(() => {
			let e = pp(i);
			if (!e.length) return;
			let t = e.length - Math.abs(u);
			if (at(t, e)) {
				let n = e[t];
				return mp(n, r), n.focus();
			}
		});
	}
	if (u >= l.length) {
		if (o) return;
		let e = s[0]?.value;
		if (!e) return;
		r.current = e.add({ months: c }), yi(() => {
			let e = pp(i);
			if (!e.length) return;
			let t = u - l.length;
			if (at(t, e)) return e[t].focus();
		});
	}
}
var gp = [
	de,
	u,
	et,
	Sa
], _p = [e, " "];
function vp({ event: e, handleCellClick: t, shiftFocus: n, placeholderValue: r }) {
	let i = e.target;
	if (!(be(i) && i.hasAttribute("data-bits-day")) || !gp.includes(e.key) && !_p.includes(e.key)) return;
	e.preventDefault();
	let a = {
		[de]: 7,
		[u]: -7,
		[et]: -1,
		[Sa]: 1
	};
	if (gp.includes(e.key)) {
		let t = a[e.key];
		t !== void 0 && n(i, t);
	}
	if (_p.includes(e.key)) {
		let n = i.getAttribute("data-value");
		if (!n) return;
		t(e, Td(n, r));
	}
}
function yp({ months: e, setMonths: t, numberOfMonths: n, pagedNavigation: r, weekStartsOn: i, locale: a, fixedWeeks: o, setPlaceholder: s }) {
	let c = e[0]?.value;
	if (c) {
		if (r) s(c.add({ months: n }));
		else {
			let e = c.add({ months: 1 }), r = fp({
				dateObj: e,
				weekStartsOn: i,
				locale: a,
				fixedWeeks: o,
				numberOfMonths: n
			});
			s(e), t(r);
		}
	}
}
function bp({ months: e, setMonths: t, numberOfMonths: n, pagedNavigation: r, weekStartsOn: i, locale: a, fixedWeeks: o, setPlaceholder: s }) {
	let c = e[0]?.value;
	if (c) {
		if (r) s(c.subtract({ months: n }));
		else {
			let e = c.subtract({ months: 1 }), r = fp({
				dateObj: e,
				weekStartsOn: i,
				locale: a,
				fixedWeeks: o,
				numberOfMonths: n
			});
			s(e), t(r);
		}
	}
}
function xp({ months: e, formatter: t, weekdayFormat: n }) {
	if (!e.length) return [];
	let r = e[0].weeks[0];
	return r ? r.map((e) => t.dayOfWeek(Ed(uu(e)), n)) : [];
}
function Sp({ calendarNode: e, label: t, level: n, accessibleHeadingId: r }) {
	let i = we(e), a = i.createElement("div");
	a.style.cssText = pi({
		border: "0px",
		clip: "rect(0px, 0px, 0px, 0px)",
		clipPath: "inset(50%)",
		height: "1px",
		margin: "-1px",
		overflow: "hidden",
		padding: "0px",
		position: "absolute",
		whiteSpace: "nowrap",
		width: "1px"
	});
	let o = i.createElement("div");
	return o.textContent = t, o.id = r, o.role = "heading", o.ariaLevel = String(n), e.insertBefore(a, e.firstChild), a.appendChild(o), () => {
		let e = i.getElementById(r);
		e && (a.parentElement?.removeChild(a), e.remove());
	};
}
function Cp({ placeholder: e, getVisibleMonths: t, weekStartsOn: n, locale: r, fixedWeeks: i, numberOfMonths: a, setMonths: o }) {
	J(() => {
		e.current, ns(() => {
			t().some((t) => hl(t, e.current)) || o(fp({
				weekStartsOn: n.current,
				locale: r.current,
				fixedWeeks: i.current,
				numberOfMonths: a.current,
				dateObj: e.current
			}));
		});
	});
}
function wp({ maxValue: e, months: t, disabled: n }) {
	if (!e || !t.length) return !1;
	if (n) return !0;
	let r = t[t.length - 1]?.value;
	return r ? function(e, t) {
		return e.compare(t) > 0;
	}(r.add({ months: 1 }).set({ day: 1 }), e) : !1;
}
function Tp({ minValue: e, months: t, disabled: n }) {
	if (!e || !t.length) return !1;
	if (n) return !0;
	let r = t[0]?.value;
	return r ? rf(r.subtract({ months: 1 }).set({ day: 35 }), e) : !1;
}
function Ep({ months: e, locale: t, formatter: n }) {
	if (!e.length) return "";
	if (t !== n.getLocale() && n.setLocale(t), e.length === 1) {
		let t = Ed(uu(e[0].value));
		return `${n.fullMonthAndYear(t)}`;
	}
	let r = Ed(uu(e[0].value)), i = Ed(uu(e[e.length - 1].value)), a = n.fullMonth(r), o = n.fullMonth(i), s = n.fullYear(r), c = n.fullYear(i);
	return s === c ? `${a} - ${o} ${c}` : `${a} ${s} - ${o} ${c}`;
}
function em({ fullCalendarLabel: e, id: t, isInvalid: n, disabled: r, readonly: i }) {
	return {
		id: t,
		role: "application",
		"aria-label": e,
		"data-invalid": ct(n),
		"data-disabled": ct(r),
		"data-readonly": ct(i)
	};
}
function tm(e) {
	if (e.defaultPrevented) return;
	let t = we(e.target).querySelector("[data-bits-day][data-focused]");
	t && (e.preventDefault(), t?.focus());
}
function nm({ ref: e, placeholder: t, defaultPlaceholder: n, minValue: r, maxValue: i, isDateDisabled: a }) {
	na(() => e.current, () => {
		var o;
		e.current && t.current && ml(t.current, n) && (o = n, a.current(o) || r.current && rf(o, r.current) || i.current && rf(i.current, o)) && (t.current = function(e) {
			if (!he) return;
			let t = Array.from(e.querySelectorAll("[data-bits-day]:not([aria-disabled=true])"));
			if (t.length === 0) return;
			let n = t[0], r = n?.getAttribute("data-value"), i = n?.getAttribute("data-type");
			if (r && i) return function(e, t) {
				switch (t) {
					case "date": return od(e);
					case "datetime": return sd(e);
					case "zoneddatetime": return cd(e);
					default: throw Error(`Unknown date type: ${t}`);
				}
			}(r, i);
		}(e.current) ?? n);
	});
}
var rm = n({
	component: "calendar",
	parts: [
		"root",
		"grid",
		"cell",
		"next-button",
		"prev-button",
		"day",
		"grid-body",
		"grid-head",
		"grid-row",
		"head-cell",
		"header",
		"heading",
		"month-select",
		"year-select"
	]
}), im = new t("Calendar.Root | RangeCalender.Root"), am = class e {
	static create(t) {
		return im.set(new e(t));
	}
	opts;
	#e = H(() => this.months.map((e) => e.value));
	get visibleMonths() {
		return K(this.#e);
	}
	set visibleMonths(e) {
		L(this.#e, e);
	}
	#t = H(() => (this.months, function(e) {
		return uu(function(e) {
			return lu(Date.now(), e);
		}(e));
	}(Sl())));
	get todayDate() {
		return K(this.#t);
	}
	set todayDate(e) {
		L(this.#t, e);
	}
	formatter;
	accessibleHeadingId = C();
	domContext;
	attachment;
	#n = V(lo([]));
	get months() {
		return K(this.#n);
	}
	set months(e) {
		L(this.#n, e, !0);
	}
	#r = H(() => function(e, t, n) {
		if (!e || !n(e)) return e;
		for (let e of t) {
			let t = e.dates.find((t) => hl(t, e.value) && !n(t));
			if (t) return t;
		}
		return e;
	}(this.opts.placeholder.current, this.months, (e) => this.isDateDisabled(e)));
	get tabbableDate() {
		return K(this.#r);
	}
	set tabbableDate(e) {
		L(this.#r, e);
	}
	announcer;
	constructor(e) {
		this.opts = e, this.attachment = mt(this.opts.ref), this.domContext = new xt(e.ref), this.announcer = Cd(null), this.formatter = lp({
			initialLocale: this.opts.locale.current,
			monthFormat: this.opts.monthFormat,
			yearFormat: this.opts.yearFormat
		}), this.setMonths = this.setMonths.bind(this), this.nextPage = this.nextPage.bind(this), this.prevPage = this.prevPage.bind(this), this.prevYear = this.prevYear.bind(this), this.nextYear = this.nextYear.bind(this), this.setYear = this.setYear.bind(this), this.setMonth = this.setMonth.bind(this), this.isOutsideVisibleMonths = this.isOutsideVisibleMonths.bind(this), this.isDateDisabled = this.isDateDisabled.bind(this), this.isDateSelected = this.isDateSelected.bind(this), this.shiftFocus = this.shiftFocus.bind(this), this.handleCellClick = this.handleCellClick.bind(this), this.handleMultipleUpdate = this.handleMultipleUpdate.bind(this), this.handleSingleUpdate = this.handleSingleUpdate.bind(this), this.onkeydown = this.onkeydown.bind(this), this.getBitsAttr = this.getBitsAttr.bind(this), wo(() => {
			this.announcer = Cd(this.domContext.getDocument());
		}), this.months = fp({
			dateObj: this.opts.placeholder.current,
			weekStartsOn: this.opts.weekStartsOn.current,
			locale: this.opts.locale.current,
			fixedWeeks: this.opts.fixedWeeks.current,
			numberOfMonths: this.opts.numberOfMonths.current
		}), this.#s(), this.#c(), this.#l(), Cp({
			placeholder: this.opts.placeholder,
			getVisibleMonths: () => this.visibleMonths,
			weekStartsOn: this.opts.weekStartsOn,
			locale: this.opts.locale,
			fixedWeeks: this.opts.fixedWeeks,
			numberOfMonths: this.opts.numberOfMonths,
			setMonths: (e) => this.months = e
		}), function(e) {
			J(() => {
				let t = e.weekStartsOn.current, n = e.locale.current, r = e.fixedWeeks.current, i = e.numberOfMonths.current;
				ns(() => {
					let a = e.placeholder.current;
					if (!a) return;
					let o = {
						weekStartsOn: t,
						locale: n,
						fixedWeeks: r,
						numberOfMonths: i
					};
					e.setMonths(fp({
						...o,
						dateObj: a
					}));
				});
			});
		}({
			fixedWeeks: this.opts.fixedWeeks,
			locale: this.opts.locale,
			numberOfMonths: this.opts.numberOfMonths,
			placeholder: this.opts.placeholder,
			setMonths: this.setMonths,
			weekStartsOn: this.opts.weekStartsOn
		}), na(() => this.fullCalendarLabel, (e) => {
			let t = this.domContext.getElementById(this.accessibleHeadingId);
			t && (t.textContent = e);
		}), na(() => this.opts.value.current, () => {
			let e = this.opts.value.current;
			if (Array.isArray(e) && e.length) {
				let t = e[e.length - 1];
				t && this.opts.placeholder.current !== t && (this.opts.placeholder.current = t);
			} else !Array.isArray(e) && e && this.opts.placeholder.current !== e && (this.opts.placeholder.current = e);
		}), nm({
			placeholder: e.placeholder,
			defaultPlaceholder: e.defaultPlaceholder,
			isDateDisabled: e.isDateDisabled,
			maxValue: e.maxValue,
			minValue: e.minValue,
			ref: e.ref
		});
	}
	setMonths(e) {
		this.months = e;
	}
	#i = H(() => xp({
		months: this.months,
		formatter: this.formatter,
		weekdayFormat: this.opts.weekdayFormat.current
	}));
	get weekdays() {
		return K(this.#i);
	}
	set weekdays(e) {
		L(this.#i, e);
	}
	#a = H(() => ns(() => this.opts.placeholder.current.year));
	get initialPlaceholderYear() {
		return K(this.#a);
	}
	set initialPlaceholderYear(e) {
		L(this.#a, e);
	}
	#o = H(() => function(e) {
		let t = (/* @__PURE__ */ new Date()).getFullYear(), n = Math.max(e.placeholderYear, t), r, i;
		if (e.minValue) r = e.minValue.year;
		else {
			let t = n - 100;
			r = e.placeholderYear < t ? e.placeholderYear - 10 : t;
		}
		i = e.maxValue ? e.maxValue.year : n + 10, r > i && (r = i);
		let a = i - r + 1;
		return Array.from({ length: a }, (e, t) => r + t);
	}({
		minValue: this.opts.minValue.current,
		maxValue: this.opts.maxValue.current,
		placeholderYear: this.initialPlaceholderYear
	}));
	get defaultYears() {
		return K(this.#o);
	}
	set defaultYears(e) {
		L(this.#o, e);
	}
	#s() {
		J(() => {
			if (ns(() => this.opts.initialFocus.current)) {
				let e = this.opts.ref.current?.querySelector("[data-focused]");
				e && e.focus();
			}
		});
	}
	#c() {
		J(() => {
			if (this.opts.ref.current) return Sp({
				calendarNode: this.opts.ref.current,
				label: this.fullCalendarLabel,
				level: this.opts.headingLevel.current,
				accessibleHeadingId: this.accessibleHeadingId
			});
		});
	}
	#l() {
		xo(() => {
			this.formatter.getLocale() !== this.opts.locale.current && this.formatter.setLocale(this.opts.locale.current);
		});
	}
	nextPage() {
		yp({
			fixedWeeks: this.opts.fixedWeeks.current,
			locale: this.opts.locale.current,
			numberOfMonths: this.opts.numberOfMonths.current,
			pagedNavigation: this.opts.pagedNavigation.current,
			setMonths: this.setMonths,
			setPlaceholder: (e) => this.opts.placeholder.current = e,
			weekStartsOn: this.opts.weekStartsOn.current,
			months: this.months
		});
	}
	prevPage() {
		bp({
			fixedWeeks: this.opts.fixedWeeks.current,
			locale: this.opts.locale.current,
			numberOfMonths: this.opts.numberOfMonths.current,
			pagedNavigation: this.opts.pagedNavigation.current,
			setMonths: this.setMonths,
			setPlaceholder: (e) => this.opts.placeholder.current = e,
			weekStartsOn: this.opts.weekStartsOn.current,
			months: this.months
		});
	}
	nextYear() {
		this.opts.placeholder.current = this.opts.placeholder.current.add({ years: 1 });
	}
	prevYear() {
		this.opts.placeholder.current = this.opts.placeholder.current.subtract({ years: 1 });
	}
	setYear(e) {
		this.opts.placeholder.current = this.opts.placeholder.current.set({ year: e });
	}
	setMonth(e) {
		this.opts.placeholder.current = this.opts.placeholder.current.set({ month: e });
	}
	#u = H(() => wp({
		maxValue: this.opts.maxValue.current,
		months: this.months,
		disabled: this.opts.disabled.current
	}));
	get isNextButtonDisabled() {
		return K(this.#u);
	}
	set isNextButtonDisabled(e) {
		L(this.#u, e);
	}
	#d = H(() => Tp({
		minValue: this.opts.minValue.current,
		months: this.months,
		disabled: this.opts.disabled.current
	}));
	get isPrevButtonDisabled() {
		return K(this.#d);
	}
	set isPrevButtonDisabled(e) {
		L(this.#d, e);
	}
	#f = H(() => {
		let e = this.opts.value.current, t = this.opts.isDateDisabled.current, n = this.opts.isDateUnavailable.current;
		if (Array.isArray(e)) {
			if (!e.length) return !1;
			for (let r of e) if (t(r) || n(r)) return !0;
		} else {
			if (!e) return !1;
			if (t(e) || n(e)) return !0;
		}
		return !1;
	});
	get isInvalid() {
		return K(this.#f);
	}
	set isInvalid(e) {
		L(this.#f, e);
	}
	#p = H(() => (this.opts.monthFormat.current, this.opts.yearFormat.current, Ep({
		months: this.months,
		formatter: this.formatter,
		locale: this.opts.locale.current
	})));
	get headingValue() {
		return K(this.#p);
	}
	set headingValue(e) {
		L(this.#p, e);
	}
	#m = H(() => `${this.opts.calendarLabel.current} ${this.headingValue}`);
	get fullCalendarLabel() {
		return K(this.#m);
	}
	set fullCalendarLabel(e) {
		L(this.#m, e);
	}
	isOutsideVisibleMonths(e) {
		return !this.visibleMonths.some((t) => hl(e, t));
	}
	isDateDisabled(e) {
		if (this.opts.isDateDisabled.current(e) || this.opts.disabled.current) return !0;
		let t = this.opts.minValue.current, n = this.opts.maxValue.current;
		return !!(t && rf(e, t) || n && rf(n, e));
	}
	isDateSelected(e) {
		let t = this.opts.value.current;
		return Array.isArray(t) ? t.some((t) => ml(t, e)) : t ? ml(t, e) : !1;
	}
	shiftFocus(e, t) {
		return hp({
			node: e,
			add: t,
			useCalendarDayOffset: Math.abs(t) === 7,
			placeholder: this.opts.placeholder,
			calendarNode: this.opts.ref.current,
			isPrevButtonDisabled: this.isPrevButtonDisabled,
			isNextButtonDisabled: this.isNextButtonDisabled,
			months: this.months,
			numberOfMonths: this.opts.numberOfMonths.current
		});
	}
	#h(e) {
		if (this.opts.type.current !== "multiple" || !this.opts.maxDays.current) return !0;
		let t = e.length;
		return !(this.opts.maxDays.current && t > this.opts.maxDays.current);
	}
	handleCellClick(e, t) {
		if (this.opts.readonly.current || this.opts.isDateDisabled.current?.(t) || this.opts.isDateUnavailable.current?.(t)) return;
		let n = this.opts.value.current;
		if (this.opts.type.current === "multiple") (Array.isArray(n) || n === void 0) && (this.opts.value.current = this.handleMultipleUpdate(n, t));
		else if (!Array.isArray(n)) {
			let e = this.handleSingleUpdate(n, t);
			e ? this.announcer.announce(`Selected Date: ${this.formatter.selectedDate(e, !1)}`, "polite") : this.announcer.announce("Selected date is now empty.", "polite", 5e3), this.opts.value.current = function(e, t) {
				return !e || !t ? e : tf(e) && tf(t) ? e.set({
					hour: t.hour,
					minute: t.minute,
					millisecond: t.millisecond,
					second: t.second
				}) : e;
			}(e, n), e !== void 0 && this.opts.onDateSelect?.current?.();
		}
	}
	handleMultipleUpdate(e, t) {
		if (!e) {
			let e = [t];
			return this.#h(e) ? e : [t];
		}
		if (!Array.isArray(e)) return;
		let n = e.findIndex((e) => ml(e, t)), r = this.opts.preventDeselect.current;
		if (n === -1) {
			let n = [...e, t];
			return this.#h(n) ? n : [t];
		}
		if (r) return e;
		{
			let n = e.filter((e) => !ml(e, t));
			if (!n.length) {
				this.opts.placeholder.current = t;
				return;
			}
			return n;
		}
	}
	handleSingleUpdate(e, t) {
		if (!e) return t;
		if (!this.opts.preventDeselect.current && ml(e, t)) this.opts.placeholder.current = t;
		else return t;
	}
	onkeydown(e) {
		vp({
			event: e,
			handleCellClick: this.handleCellClick,
			shiftFocus: this.shiftFocus,
			placeholderValue: this.opts.placeholder.current
		});
	}
	#g = H(() => ({
		months: this.months,
		weekdays: this.weekdays
	}));
	get snippetProps() {
		return K(this.#g);
	}
	set snippetProps(e) {
		L(this.#g, e);
	}
	getBitsAttr = (e) => rm.getAttr(e);
	#_ = H(() => ({
		...em({
			fullCalendarLabel: this.fullCalendarLabel,
			id: this.opts.id.current,
			isInvalid: this.isInvalid,
			disabled: this.opts.disabled.current,
			readonly: this.opts.readonly.current
		}),
		[this.getBitsAttr("root")]: "",
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return K(this.#_);
	}
	set props(e) {
		L(this.#_, e);
	}
}, om = class e {
	static create(t) {
		return new e(t, im.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = mt(this.opts.ref);
	}
	#e = H(() => ({
		id: this.opts.id.current,
		"aria-hidden": A(!0),
		"data-disabled": ct(this.root.opts.disabled.current),
		"data-readonly": ct(this.root.opts.readonly.current),
		[this.root.getBitsAttr("heading")]: "",
		...this.attachment
	}));
	get props() {
		return K(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, sm = new t("Calendar.Cell | RangeCalendar.Cell"), cm = class e {
	static create(t) {
		return sm.set(new e(t, im.get()));
	}
	opts;
	root;
	#e = H(() => Ed(uu(this.opts.date.current)));
	get cellDate() {
		return K(this.#e);
	}
	set cellDate(e) {
		L(this.#e, e);
	}
	#t = H(() => this.root.opts.isDateUnavailable.current(this.opts.date.current));
	get isUnavailable() {
		return K(this.#t);
	}
	set isUnavailable(e) {
		L(this.#t, e);
	}
	#n = H(() => ml(this.opts.date.current, this.root.todayDate));
	get isDateToday() {
		return K(this.#n);
	}
	set isDateToday(e) {
		L(this.#n, e);
	}
	#r = H(() => !hl(this.opts.date.current, this.opts.month.current));
	get isOutsideMonth() {
		return K(this.#r);
	}
	set isOutsideMonth(e) {
		L(this.#r, e);
	}
	#i = H(() => this.root.isOutsideVisibleMonths(this.opts.date.current));
	get isOutsideVisibleMonths() {
		return K(this.#i);
	}
	set isOutsideVisibleMonths(e) {
		L(this.#i, e);
	}
	#a = H(() => this.root.isDateDisabled(this.opts.date.current) || this.isOutsideMonth && this.root.opts.disableDaysOutsideMonth.current);
	get isDisabled() {
		return K(this.#a);
	}
	set isDisabled(e) {
		L(this.#a, e);
	}
	#o = H(() => ml(this.opts.date.current, this.root.opts.placeholder.current));
	get isFocusedDate() {
		return K(this.#o);
	}
	set isFocusedDate(e) {
		L(this.#o, e);
	}
	#s = H(() => this.root.isDateSelected(this.opts.date.current));
	get isSelectedDate() {
		return K(this.#s);
	}
	set isSelectedDate(e) {
		L(this.#s, e);
	}
	#c = H(() => this.root.formatter.custom(this.cellDate, {
		weekday: "long",
		month: "long",
		day: "numeric",
		year: "numeric"
	}));
	get labelText() {
		return K(this.#c);
	}
	set labelText(e) {
		L(this.#c, e);
	}
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = mt(this.opts.ref);
	}
	#l = H(() => ({
		disabled: this.isDisabled,
		unavailable: this.isUnavailable,
		selected: this.isSelectedDate,
		day: `${this.opts.date.current.day}`
	}));
	get snippetProps() {
		return K(this.#l);
	}
	set snippetProps(e) {
		L(this.#l, e);
	}
	#u = H(() => this.isDisabled || this.isOutsideMonth && this.root.opts.disableDaysOutsideMonth.current || this.isUnavailable);
	get ariaDisabled() {
		return K(this.#u);
	}
	set ariaDisabled(e) {
		L(this.#u, e);
	}
	#d = H(() => ({
		"data-unavailable": ct(this.isUnavailable),
		"data-today": this.isDateToday ? "" : void 0,
		"data-outside-month": this.isOutsideMonth ? "" : void 0,
		"data-outside-visible-months": this.isOutsideVisibleMonths ? "" : void 0,
		"data-focused": this.isFocusedDate ? "" : void 0,
		"data-selected": ct(this.isSelectedDate),
		"data-value": this.opts.date.current.toString(),
		"data-type": function(e) {
			if (e instanceof md) return "date";
			if (e instanceof hd) return "datetime";
			if (e instanceof gd) return "zoneddatetime";
			throw Error("Unknown date type");
		}(this.opts.date.current),
		"data-disabled": ct(this.isDisabled || this.isOutsideMonth && this.root.opts.disableDaysOutsideMonth.current)
	}));
	get sharedDataAttrs() {
		return K(this.#d);
	}
	set sharedDataAttrs(e) {
		L(this.#d, e);
	}
	#f = H(() => ({
		id: this.opts.id.current,
		role: "gridcell",
		"aria-selected": ft(this.isSelectedDate),
		"aria-disabled": ft(this.ariaDisabled),
		...this.sharedDataAttrs,
		[this.root.getBitsAttr("cell")]: "",
		...this.attachment
	}));
	get props() {
		return K(this.#f);
	}
	set props(e) {
		L(this.#f, e);
	}
}, lm = class e {
	static create(t) {
		return new e(t, sm.get());
	}
	opts;
	cell;
	attachment;
	constructor(e, t) {
		this.opts = e, this.cell = t, this.onclick = this.onclick.bind(this), this.attachment = mt(this.opts.ref);
	}
	#e = H(() => this.cell.isOutsideMonth && this.cell.root.opts.disableDaysOutsideMonth.current || this.cell.isDisabled ? void 0 : this.cell.root.tabbableDate && ml(this.cell.opts.date.current, this.cell.root.tabbableDate) ? 0 : -1);
	onclick(e) {
		this.cell.isDisabled || this.cell.root.handleCellClick(e, this.cell.opts.date.current);
	}
	#t = H(() => ({
		disabled: this.cell.isDisabled,
		unavailable: this.cell.isUnavailable,
		selected: this.cell.isSelectedDate,
		day: `${this.cell.opts.date.current.day}`
	}));
	get snippetProps() {
		return K(this.#t);
	}
	set snippetProps(e) {
		L(this.#t, e);
	}
	#n = H(() => ({
		id: this.opts.id.current,
		role: "button",
		"aria-label": this.cell.labelText,
		"aria-disabled": ft(this.cell.ariaDisabled),
		...this.cell.sharedDataAttrs,
		tabindex: K(this.#e),
		[this.cell.root.getBitsAttr("day")]: "",
		"data-bits-day": "",
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return K(this.#n);
	}
	set props(e) {
		L(this.#n, e);
	}
}, um = class e {
	static create(t) {
		return new e(t, im.get());
	}
	opts;
	root;
	#e = H(() => this.root.isNextButtonDisabled);
	get isDisabled() {
		return K(this.#e);
	}
	set isDisabled(e) {
		L(this.#e, e);
	}
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.onclick = this.onclick.bind(this), this.attachment = mt(this.opts.ref);
	}
	onclick(e) {
		this.isDisabled || this.root.nextPage();
	}
	#t = H(() => ({
		id: this.opts.id.current,
		role: "button",
		type: "button",
		"aria-disabled": ft(this.isDisabled),
		"data-disabled": ct(this.isDisabled),
		disabled: this.isDisabled,
		[this.root.getBitsAttr("next-button")]: "",
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return K(this.#t);
	}
	set props(e) {
		L(this.#t, e);
	}
}, dm = class e {
	static create(t) {
		return new e(t, im.get());
	}
	opts;
	root;
	#e = H(() => this.root.isPrevButtonDisabled);
	get isDisabled() {
		return K(this.#e);
	}
	set isDisabled(e) {
		L(this.#e, e);
	}
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.onclick = this.onclick.bind(this), this.attachment = mt(this.opts.ref);
	}
	onclick(e) {
		this.isDisabled || this.root.prevPage();
	}
	#t = H(() => ({
		id: this.opts.id.current,
		role: "button",
		type: "button",
		"aria-disabled": ft(this.isDisabled),
		"data-disabled": ct(this.isDisabled),
		disabled: this.isDisabled,
		[this.root.getBitsAttr("prev-button")]: "",
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return K(this.#t);
	}
	set props(e) {
		L(this.#t, e);
	}
}, fm = class e {
	static create(t) {
		return new e(t, im.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = mt(this.opts.ref);
	}
	#e = H(() => ({
		id: this.opts.id.current,
		tabindex: -1,
		role: "grid",
		"aria-readonly": ft(this.root.opts.readonly.current),
		"aria-disabled": ft(this.root.opts.disabled.current),
		"data-readonly": ct(this.root.opts.readonly.current),
		"data-disabled": ct(this.root.opts.disabled.current),
		[this.root.getBitsAttr("grid")]: "",
		...this.attachment
	}));
	get props() {
		return K(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, pm = class e {
	static create(t) {
		return new e(t, im.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = mt(this.opts.ref);
	}
	#e = H(() => ({
		id: this.opts.id.current,
		"data-disabled": ct(this.root.opts.disabled.current),
		"data-readonly": ct(this.root.opts.readonly.current),
		[this.root.getBitsAttr("grid-body")]: "",
		...this.attachment
	}));
	get props() {
		return K(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, mm = class e {
	static create(t) {
		return new e(t, im.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = mt(this.opts.ref);
	}
	#e = H(() => ({
		id: this.opts.id.current,
		"data-disabled": ct(this.root.opts.disabled.current),
		"data-readonly": ct(this.root.opts.readonly.current),
		[this.root.getBitsAttr("grid-head")]: "",
		...this.attachment
	}));
	get props() {
		return K(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, hm = class e {
	static create(t) {
		return new e(t, im.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = mt(this.opts.ref);
	}
	#e = H(() => ({
		id: this.opts.id.current,
		"data-disabled": ct(this.root.opts.disabled.current),
		"data-readonly": ct(this.root.opts.readonly.current),
		[this.root.getBitsAttr("grid-row")]: "",
		...this.attachment
	}));
	get props() {
		return K(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, gm = class e {
	static create(t) {
		return new e(t, im.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = mt(this.opts.ref);
	}
	#e = H(() => ({
		id: this.opts.id.current,
		"data-disabled": ct(this.root.opts.disabled.current),
		"data-readonly": ct(this.root.opts.readonly.current),
		[this.root.getBitsAttr("head-cell")]: "",
		...this.attachment
	}));
	get props() {
		return K(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, _m = class e {
	static create(t) {
		return new e(t, im.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = mt(this.opts.ref);
	}
	#e = H(() => ({
		id: this.opts.id.current,
		"data-disabled": ct(this.root.opts.disabled.current),
		"data-readonly": ct(this.root.opts.readonly.current),
		[this.root.getBitsAttr("header")]: "",
		...this.attachment
	}));
	get props() {
		return K(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, vm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), ym = W("<div><!></div>");
function bm(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "ref", 15, null), i = Z(t, "id", 19, () => br(n)), a = So(t, vm), o = lm.create({
		id: I(() => i()),
		ref: I(() => r(), (e) => r(e))
	}), s = H(() => on(a, o.props));
	var c = B(), l = Q(c), u = (e) => {
		var n = B(), r = Q(n);
		{
			let e = H(() => ({
				props: K(s),
				...o.snippetProps
			}));
			to(r, () => t.child, () => K(e));
		}
		X(e, n);
	}, d = (e) => {
		var n = ym();
		os(n, () => ({ ...K(s) }));
		var r = G(n), i = (e) => {
			var n = B(), r = Q(n);
			to(r, () => t.children ?? es, () => o.snippetProps), X(e, n);
		}, a = (e) => {
			var t = oo();
			Y(() => U(t, o.cell.opts.date.current.day)), X(e, t);
		};
		R(r, (e) => {
			t.children ? e(i) : e(a, -1);
		}), z(n), X(e, n);
	};
	R(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), X(e, c), co();
}
var xm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), Sm = W("<table><!></table>");
function Cm(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "ref", 15, null), i = Z(t, "id", 19, () => br(n)), a = So(t, xm), o = fm.create({
		id: I(() => i()),
		ref: I(() => r(), (e) => r(e))
	}), s = H(() => on(a, o.props));
	var c = B(), l = Q(c), u = (e) => {
		var n = B(), r = Q(n);
		to(r, () => t.child, () => ({ props: K(s) })), X(e, n);
	}, d = (e) => {
		var n = Sm();
		os(n, () => ({ ...K(s) }));
		var r = G(n);
		to(r, () => t.children ?? es), z(n), X(e, n);
	};
	R(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), X(e, c), co();
}
var wm = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), Tm = W("<tbody><!></tbody>");
function Em(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "ref", 15, null), i = Z(t, "id", 19, () => br(n)), a = So(t, wm), o = pm.create({
		id: I(() => i()),
		ref: I(() => r(), (e) => r(e))
	}), s = H(() => on(a, o.props));
	var c = B(), l = Q(c), u = (e) => {
		var n = B(), r = Q(n);
		to(r, () => t.child, () => ({ props: K(s) })), X(e, n);
	}, d = (e) => {
		var n = Tm();
		os(n, () => ({ ...K(s) }));
		var r = G(n);
		to(r, () => t.children ?? es), z(n), X(e, n);
	};
	R(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), X(e, c), co();
}
var eh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id",
	"date",
	"month"
]), th = W("<td><!></td>");
function nh(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "ref", 15, null), i = Z(t, "id", 19, () => br(n)), a = So(t, eh), o = cm.create({
		id: I(() => i()),
		ref: I(() => r(), (e) => r(e)),
		date: I(() => t.date),
		month: I(() => t.month)
	}), s = H(() => on(a, o.props));
	var c = B(), l = Q(c), u = (e) => {
		var n = B(), r = Q(n);
		{
			let e = H(() => ({
				props: K(s),
				...o.snippetProps
			}));
			to(r, () => t.child, () => K(e));
		}
		X(e, n);
	}, d = (e) => {
		var n = th();
		os(n, () => ({ ...K(s) }));
		var r = G(n);
		to(r, () => t.children ?? es, () => o.snippetProps), z(n), X(e, n);
	};
	R(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), X(e, c), co();
}
var rh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), ih = W("<thead><!></thead>");
function ah(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "ref", 15, null), i = Z(t, "id", 19, () => br(n)), a = So(t, rh), o = mm.create({
		id: I(() => i()),
		ref: I(() => r(), (e) => r(e))
	}), s = H(() => on(a, o.props));
	var c = B(), l = Q(c), u = (e) => {
		var n = B(), r = Q(n);
		to(r, () => t.child, () => ({ props: K(s) })), X(e, n);
	}, d = (e) => {
		var n = ih();
		os(n, () => ({ ...K(s) }));
		var r = G(n);
		to(r, () => t.children ?? es), z(n), X(e, n);
	};
	R(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), X(e, c), co();
}
var oh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), sh = W("<th><!></th>");
function ch(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "ref", 15, null), i = Z(t, "id", 19, () => br(n)), a = So(t, oh), o = gm.create({
		id: I(() => i()),
		ref: I(() => r(), (e) => r(e))
	}), s = H(() => on(a, o.props));
	var c = B(), l = Q(c), u = (e) => {
		var n = B(), r = Q(n);
		to(r, () => t.child, () => ({ props: K(s) })), X(e, n);
	}, d = (e) => {
		var n = sh();
		os(n, () => ({ ...K(s) }));
		var r = G(n);
		to(r, () => t.children ?? es), z(n), X(e, n);
	};
	R(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), X(e, c), co();
}
var lh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), uh = W("<tr><!></tr>");
function dh(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "ref", 15, null), i = Z(t, "id", 19, () => br(n)), a = So(t, lh), o = hm.create({
		id: I(() => i()),
		ref: I(() => r(), (e) => r(e))
	}), s = H(() => on(a, o.props));
	var c = B(), l = Q(c), u = (e) => {
		var n = B(), r = Q(n);
		to(r, () => t.child, () => ({ props: K(s) })), X(e, n);
	}, d = (e) => {
		var n = uh();
		os(n, () => ({ ...K(s) }));
		var r = G(n);
		to(r, () => t.children ?? es), z(n), X(e, n);
	};
	R(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), X(e, c), co();
}
var fh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), ph = W("<header><!></header>");
function mh(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "ref", 15, null), i = Z(t, "id", 19, () => br(n)), a = So(t, fh), o = _m.create({
		id: I(() => i()),
		ref: I(() => r(), (e) => r(e))
	}), s = H(() => on(a, o.props));
	var c = B(), l = Q(c), u = (e) => {
		var n = B(), r = Q(n);
		to(r, () => t.child, () => ({ props: K(s) })), X(e, n);
	}, d = (e) => {
		var n = ph();
		os(n, () => ({ ...K(s) }));
		var r = G(n);
		to(r, () => t.children ?? es), z(n), X(e, n);
	};
	R(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), X(e, c), co();
}
var hh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), gh = W("<div><!></div>");
function _h(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "ref", 15, null), i = Z(t, "id", 19, () => br(n)), a = So(t, hh), o = om.create({
		id: I(() => i()),
		ref: I(() => r(), (e) => r(e))
	}), s = H(() => on(a, o.props));
	var c = B(), l = Q(c), u = (e) => {
		var n = B(), r = Q(n);
		to(r, () => t.child, () => ({
			props: K(s),
			headingValue: o.root.headingValue
		})), X(e, n);
	}, d = (e) => {
		var n = gh();
		os(n, () => ({ ...K(s) }));
		var r = G(n), i = (e) => {
			var n = B(), r = Q(n);
			to(r, () => t.children ?? es, () => ({ headingValue: o.root.headingValue })), X(e, n);
		}, a = (e) => {
			var t = oo();
			Y(() => U(t, o.root.headingValue)), X(e, t);
		};
		R(r, (e) => {
			t.children ? e(i) : e(a, -1);
		}), z(n), X(e, n);
	};
	R(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), X(e, c), co();
}
var vh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref",
	"tabindex",
	"aria-label"
]), yh = W("<button><!></button>");
function bh(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "id", 19, () => br(n)), i = Z(t, "ref", 15, null), a = Z(t, "tabindex", 3, 0), o = Z(t, "aria-label", 3, "Next"), s = So(t, vh), c = um.create({
		id: I(() => r()),
		ref: I(() => i(), (e) => i(e))
	}), l = H(() => on(s, c.props, {
		tabindex: a(),
		"aria-label": o()
	}));
	var u = B(), d = Q(u), f = (e) => {
		var n = B(), r = Q(n);
		to(r, () => t.child, () => ({ props: K(l) })), X(e, n);
	}, p = (e) => {
		var n = yh();
		os(n, () => ({ ...K(l) }));
		var r = G(n);
		to(r, () => t.children ?? es), z(n), X(e, n);
	};
	R(d, (e) => {
		t.child ? e(f) : e(p, -1);
	}), X(e, u), co();
}
var xh = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref",
	"tabindex",
	"aria-label"
]), Sh = W("<button><!></button>");
function Ch(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "id", 19, () => br(n)), i = Z(t, "ref", 15, null), a = Z(t, "tabindex", 3, 0), o = Z(t, "aria-label", 3, "Previous"), s = So(t, xh), c = dm.create({
		id: I(() => r()),
		ref: I(() => i(), (e) => i(e))
	}), l = H(() => on(s, c.props, {
		tabindex: a(),
		"aria-label": o()
	}));
	var u = B(), d = Q(u), f = (e) => {
		var n = B(), r = Q(n);
		to(r, () => t.child, () => ({ props: K(l) })), X(e, n);
	}, p = (e) => {
		var n = Sh();
		os(n, () => ({ ...K(l) }));
		var r = G(n);
		to(r, () => t.children ?? es), z(n), X(e, n);
	};
	R(d, (e) => {
		t.child ? e(f) : e(p, -1);
	}), X(e, u), co();
}
var wh = n({
	component: "date-field",
	parts: [
		"input",
		"label",
		"segment"
	]
}), Th = {
	day: {
		min: 1,
		max: (e) => {
			let t = e.value.current ?? e.placeholder.current;
			return function(e, t) {
				return e ? nf(t.set({ month: Number.parseInt(e) })) : 31;
			}(e.segmentValues.month, t);
		},
		cycle: 1,
		padZero: !0
	},
	month: {
		min: 1,
		max: 12,
		cycle: 1,
		padZero: !0,
		getAnnouncement: (e, t) => t.placeholder.current ? `${e} - ${t.formatter.fullMonth(Ed(t.placeholder.current.set({ month: e })))}` : ""
	},
	year: {
		min: 1,
		max: 9999,
		cycle: 1,
		padZero: !1
	},
	hour: {
		min: (e) => +(e.hourCycle.current === 12),
		max: (e) => e.hourCycle.current === 24 ? 23 : e.hourCycle.current === 12 || tp(e.locale.current) === 12 ? 12 : 23,
		cycle: 1,
		canBeZero: !0,
		padZero: !0
	},
	minute: {
		min: 0,
		max: 59,
		cycle: 1,
		canBeZero: !0,
		padZero: !0
	},
	second: {
		min: 0,
		max: 59,
		cycle: 1,
		canBeZero: !0,
		padZero: !0
	}
}, Eh = new t("DateField.Root"), eg = class e {
	static create(t, n) {
		return Eh.set(new e(t, n));
	}
	value;
	placeholder;
	validate;
	minValue;
	maxValue;
	disabled;
	readonly;
	granularity;
	readonlySegments;
	hourCycle;
	locale;
	hideTimeZone;
	required;
	onInvalid;
	errorMessageId;
	isInvalidProp;
	descriptionId = C();
	formatter;
	initialSegments;
	#e = V();
	get segmentValues() {
		return K(this.#e);
	}
	set segmentValues(e) {
		L(this.#e, e, !0);
	}
	announcer;
	#t = H(() => new Set(this.readonlySegments.current));
	get readonlySegmentsSet() {
		return K(this.#t);
	}
	set readonlySegmentsSet(e) {
		L(this.#t, e);
	}
	segmentStates = yf();
	#n = V(null);
	#r = V(null);
	#i = V(null);
	get descriptionNode() {
		return K(this.#i);
	}
	set descriptionNode(e) {
		L(this.#i, e, !0);
	}
	#a = V(null);
	get validationNode() {
		return K(this.#a);
	}
	set validationNode(e) {
		L(this.#a, e, !0);
	}
	states = yf();
	#o = !1;
	#s = V(null);
	get dayPeriodNode() {
		return K(this.#s);
	}
	set dayPeriodNode(e) {
		L(this.#s, e, !0);
	}
	hourInputDayPeriodHint = null;
	rangeRoot = void 0;
	#c = V("");
	get name() {
		return K(this.#c);
	}
	set name(e) {
		L(this.#c, e, !0);
	}
	domContext = new xt(() => null);
	constructor(e, t) {
		this.rangeRoot = t, this.value = e.value, this.placeholder = t ? t.opts.placeholder : e.placeholder, this.validate = t ? hn(void 0) : e.validate, this.minValue = t ? t.opts.minValue : e.minValue, this.maxValue = t ? t.opts.maxValue : e.maxValue, this.disabled = t ? t.opts.disabled : e.disabled, this.readonly = t ? t.opts.readonly : e.readonly, this.granularity = t ? t.opts.granularity : e.granularity, this.readonlySegments = t ? t.opts.readonlySegments : e.readonlySegments, this.hourCycle = t ? t.opts.hourCycle : e.hourCycle, this.locale = t ? t.opts.locale : e.locale, this.hideTimeZone = t ? t.opts.hideTimeZone : e.hideTimeZone, this.required = t ? t.opts.required : e.required, this.onInvalid = t ? t.opts.onInvalid : e.onInvalid, this.errorMessageId = t ? t.opts.errorMessageId : e.errorMessageId, this.isInvalidProp = e.isInvalidProp, this.formatter = lp({
			initialLocale: this.locale.current,
			monthFormat: I(() => "long"),
			yearFormat: I(() => "numeric")
		}), this.initialSegments = vf(this.inferredGranularity), this.segmentValues = this.initialSegments, this.announcer = Cd(null), this.getFieldNode = this.getFieldNode.bind(this), this.updateSegment = this.updateSegment.bind(this), this.handleSegmentClick = this.handleSegmentClick.bind(this), this.getBaseSegmentAttrs = this.getBaseSegmentAttrs.bind(this), J(() => {
			ns(() => {
				this.initialSegments = vf(this.inferredGranularity);
			});
		}), wo(() => {
			this.announcer = Cd(this.domContext.getDocument());
		}), Cn(() => {
			t || function(e, t) {
				if (!he) return;
				let n = t.getElementById(e);
				n && t.body.removeChild(n);
			}(this.descriptionId, this.domContext.getDocument());
		}), J(() => {
			this.formatter.getLocale() !== this.locale.current && this.formatter.setLocale(this.locale.current);
		}), J(() => {
			if (t) return;
			this.value.current && function(e) {
				let { id: t, formatter: n, value: r, doc: i } = e;
				if (!he) return;
				let a = n.selectedDate(r), o = i.getElementById(t);
				if (o) o.innerText = `Selected Date: ${a}`;
				else {
					let e = i.createElement("div");
					e.style.cssText = pi({ display: "none" }), e.id = t, e.innerText = `Selected Date: ${a}`, i.body.appendChild(e);
				}
			}({
				id: ns(() => this.descriptionId),
				formatter: this.formatter,
				value: this.value.current,
				doc: this.domContext.getDocument()
			});
			let e = ns(() => this.placeholder.current);
			this.value.current && e !== this.value.current && ns(() => {
				this.value.current && (this.placeholder.current = this.value.current);
			});
		}), this.value.current && this.syncSegmentValues(this.value.current), J(() => {
			this.locale.current, this.value.current && this.syncSegmentValues(this.value.current), this.#l();
		}), J(() => {
			if (this.value.current === void 0) {
				if (this.#o) {
					this.#o = !1;
					return;
				}
				this.resetSegmentValues();
			}
		}), na(() => this.validationStatus, () => {
			this.validationStatus !== !1 && this.onInvalid.current?.(this.validationStatus.reason, this.validationStatus.message);
		});
	}
	setName(e) {
		this.name = e;
	}
	resetSegmentValues() {
		this.segmentValues = vf(this.inferredGranularity);
	}
	setFieldNode(e) {
		L(this.#n, e, !0);
	}
	getFieldNode() {
		return this.rangeRoot ? this.rangeRoot.fieldNode : K(this.#n);
	}
	setLabelNode(e) {
		L(this.#r, e, !0);
	}
	getLabelNode() {
		return this.rangeRoot ? this.rangeRoot.labelNode : K(this.#r);
	}
	#l() {
		this.states.day.updating = null, this.states.month.updating = null, this.states.year.updating = null, this.states.hour.updating = null, this.states.minute.updating = null, this.states.dayPeriod.updating = null;
	}
	setValue(e) {
		this.value.current = e;
	}
	syncSegmentValues(e) {
		let t = sf.map((t) => {
			let n = e[t];
			if (t === "month") {
				if (this.states.month.updating) return [t, this.states.month.updating];
				if (n < 10) return [t, `0${n}`];
			}
			if (t === "day") {
				if (this.states.day.updating) return [t, this.states.day.updating];
				if (n < 10) return [t, `0${n}`];
			}
			if (t === "year") {
				if (this.states.year.updating) return [t, this.states.year.updating];
				let e = 4 - `${n}`.length;
				if (e > 0) return [t, `${"0".repeat(e)}${n}`];
			}
			return [t, `${n}`];
		});
		if ("hour" in e) {
			let n = cf.map((t) => {
				if (t === "dayPeriod") return this.states.dayPeriod.updating ? [t, this.states.dayPeriod.updating] : [t, this.formatter.dayPeriod(e)];
				if (t === "hour") {
					if (this.states.hour.updating) return [t, this.states.hour.updating];
					if (e[t] !== void 0 && e[t] < 10) return [t, `0${e[t]}`];
					if (e[t] === 0 && this.dayPeriodNode) return [t, "12"];
				} else if (t === "minute") {
					if (this.states.minute.updating) return [t, this.states.minute.updating];
					if (e[t] !== void 0 && e[t] < 10) return [t, `0${e[t]}`];
				} else if (t === "second") {
					if (this.states.second.updating) return [t, this.states.second.updating];
					if (e[t] !== void 0 && e[t] < 10) return [t, `0${e[t]}`];
				}
				return [t, `${e[t]}`];
			}), r = [...t, ...n];
			this.segmentValues = Object.fromEntries(r), this.#l();
		} else this.segmentValues = Object.fromEntries(t);
	}
	#u = H(() => {
		let e = this.value.current;
		if (!e) return !1;
		let t = this.validate.current?.(e);
		if (t) return {
			reason: "custom",
			message: t
		};
		let n = this.minValue.current;
		if (n && rf(e, n)) return { reason: "min" };
		let r = this.maxValue.current;
		return r && rf(r, e) ? { reason: "max" } : !1;
	});
	get validationStatus() {
		return K(this.#u);
	}
	set validationStatus(e) {
		L(this.#u, e);
	}
	#d = H(() => this.validationStatus !== !1 && (this.isInvalidProp.current, !0));
	get isInvalid() {
		return K(this.#d);
	}
	set isInvalid(e) {
		L(this.#d, e);
	}
	#f = H(() => this.granularity.current || function(e, t) {
		return t || (tf(e) ? "minute" : "day");
	}(this.placeholder.current, this.granularity.current));
	get inferredGranularity() {
		return K(this.#f);
	}
	set inferredGranularity(e) {
		L(this.#f, e);
	}
	#p = H(() => this.value.current === void 0 ? this.placeholder.current : this.value.current);
	get dateRef() {
		return K(this.#p);
	}
	set dateRef(e) {
		L(this.#p, e);
	}
	#m = H(() => {
		var e = {
			segmentValues: this.segmentValues,
			formatter: this.formatter,
			locale: this.locale.current,
			granularity: this.inferredGranularity,
			dateRef: this.dateRef,
			hideTimeZone: this.hideTimeZone.current,
			hourCycle: this.hourCycle.current
		}, t = function(e) {
			let { segmentValues: t, formatter: n, locale: r, dateRef: i } = e;
			return Object.keys(t).reduce((a, o) => {
				if (!xf(o)) return a;
				if ("hour" in t && o === "dayPeriod") {
					let e = t[o];
					a[o] = D(e) ? gf(o, "AM", r) : e;
				} else a[o] = function(a) {
					if (a === "day" && D(t.month) && !D(t.day)) {
						let e = Number.parseInt(t.day);
						if (e >= 1 && e <= 31) return t.day.startsWith("0") && `${e}`.length === 1 ? `0${e}` : `${e}`;
					}
					if ("hour" in t) {
						let o = t[a], s = typeof o == "string" && o?.startsWith("0"), c = o === null ? null : Number.parseInt(o);
						if (o === "0" && a !== "year") return "0";
						if (!D(o) && !D(c)) {
							let l = n.part(ep(a, i, t).set({ [a]: o }), a, { hourCycle: e.hourCycle === 24 ? "h23" : void 0 }), u = e.hourCycle === 12 || e.hourCycle === void 0 && tp(r) === 12;
							if (a === "hour" && u) {
								if (c > 12) {
									let e = c - 12;
									return e === 0 ? "12" : e < 10 ? `0${e}` : `${e}`;
								}
								return c === 0 ? "12" : c < 10 ? `0${c}` : `${c}`;
							}
							return a === "year" ? `${o}` : s && l.length === 1 ? `0${l}` : l;
						}
						return gf(a, "", r);
					}
					if (bf(a)) {
						let e = t[a], o = typeof e == "string" && e?.startsWith("0");
						if (e === "0") return "0";
						if (D(e)) return gf(a, "", r);
						{
							let r = n.part(ep(a, i, t).set({ [a]: e }), a);
							return a === "year" ? `${e}` : o && r.length === 1 ? `0${r}` : r;
						}
					}
					return "";
				}(o);
				return a;
			}, {});
		}(e);
		return {
			obj: t,
			arr: function(e) {
				let { granularity: t, dateRef: n, formatter: r, contentObj: i, hideTimeZone: a, hourCycle: o } = e;
				return r.toParts(n, function(e, t) {
					let n = {
						year: "numeric",
						month: "2-digit",
						day: "2-digit",
						hour: "2-digit",
						minute: "2-digit",
						second: "2-digit",
						timeZoneName: "short",
						hourCycle: t === 24 ? "h23" : void 0,
						hour12: t !== 24 && void 0
					};
					return e === "day" && (delete n.second, delete n.hour, delete n.minute, delete n.timeZoneName), e === "hour" && delete n.minute, e === "minute" && delete n.second, n;
				}(t, o)).map((e) => [
					"literal",
					"dayPeriod",
					"timeZoneName",
					null
				].includes(e.type) || !xf(e.type) ? {
					part: e.type,
					value: e.value
				} : {
					part: e.type,
					value: i[e.type]
				}).filter((e) => !(D(e.part) || D(e.value) || e.part === "timeZoneName" && (!ef(n) || a)));
			}({
				contentObj: t,
				...e
			})
		};
	});
	get allSegmentContent() {
		return K(this.#m);
	}
	set allSegmentContent(e) {
		L(this.#m, e);
	}
	#h = H(() => this.allSegmentContent.arr);
	get segmentContents() {
		return K(this.#h);
	}
	set segmentContents(e) {
		L(this.#h, e);
	}
	sharedSegmentAttrs = {
		role: "spinbutton",
		contenteditable: "true",
		tabindex: 0,
		spellcheck: !1,
		inputmode: "numeric",
		autocorrect: "off",
		enterkeyhint: "next",
		style: { caretColor: "transparent" },
		onbeforeinput: (e) => {
			(!e.data || e.data.length <= 1) && e.preventDefault();
		}
	};
	#g(e) {
		return `${e} ${this.getLabelNode()?.id ?? ""}`;
	}
	updateSegment(e, t) {
		let n = this.disabled.current, r = this.readonly.current, i = this.readonlySegmentsSet;
		if (n || r || i.has(e)) return;
		let a = this.segmentValues, o = a, s = this.placeholder.current;
		if (Tf(a)) {
			let n = a[e];
			if (e === "month") {
				let r = t(n);
				if (this.states.month.updating = r, r !== null && a.day !== null) {
					let e = nf(Ed(s.set({ month: Number.parseInt(r) })));
					Number.parseInt(a.day) > e && (a.day = `${e}`);
				}
				o = {
					...a,
					[e]: r
				};
			} else if (e === "dayPeriod") {
				let r = t(n);
				this.states.dayPeriod.updating = r;
				let i = this.value.current;
				if (i && "hour" in i) {
					let e = i.hour;
					r === "AM" ? e >= 12 && (a.hour = `${e - 12}`) : r === "PM" && e < 12 && (a.hour = `${e + 12}`);
				}
				o = {
					...a,
					[e]: r
				};
			} else if (e === "hour") {
				let r = this.hourInputDayPeriodHint, i = t(r === null ? n : function(e) {
					if (e === null) return e;
					let t = Number.parseInt(e);
					return Number.isNaN(t) ? e : t === 0 ? "12" : t > 12 ? `${t - 12}` : e;
				}(a.hour)), c = i !== null && r !== null ? function(e, t) {
					let n = Number.parseInt(e);
					return Number.isNaN(n) ? e : t === "AM" ? n === 12 ? "0" : `${n}` : n < 12 ? `${n + 12}` : `${n}`;
				}(i, r) : i;
				if (this.states.hour.updating = c, c !== null && a.dayPeriod !== null) {
					if (r !== null) a.dayPeriod = r;
					else {
						let e = this.formatter.dayPeriod(s.set({ hour: Number.parseInt(c) }), this.hourCycle.current);
						(e === "AM" || e === "PM") && (a.dayPeriod = e);
					}
				}
				o = {
					...a,
					[e]: c
				};
			} else if (e === "minute") {
				let r = t(n);
				this.states.minute.updating = r, o = {
					...a,
					[e]: r
				};
			} else if (e === "second") {
				let r = t(n);
				this.states.second.updating = r, o = {
					...a,
					[e]: r
				};
			} else if (e === "year") {
				let r = t(n);
				this.states.year.updating = r, o = {
					...a,
					[e]: r
				};
			} else if (e === "day") {
				let r = t(n);
				this.states.day.updating = r, o = {
					...a,
					[e]: r
				};
			} else {
				let r = t(n);
				o = {
					...a,
					[e]: r
				};
			}
		} else if (bf(e)) {
			let n = a[e], r = t(n);
			if (e === "month" && r !== null && a.day !== null) {
				this.states.month.updating = r;
				let t = nf(Ed(s.set({ month: Number.parseInt(r) })));
				Number.parseInt(a.day) > t && (a.day = `${t}`), o = {
					...a,
					[e]: r
				};
			} else if (e === "year") {
				let r = t(n);
				this.states.year.updating = r, o = {
					...a,
					[e]: r
				};
			} else if (e === "day") {
				let r = t(n);
				this.states.day.updating = r, o = {
					...a,
					[e]: r
				};
			} else o = {
				...a,
				[e]: r
			};
		}
		this.segmentValues = o, function(e, t) {
			let n = Sf(t);
			for (let t of n) if ("hour" in e) {
				if (e[t] === null) return !1;
			} else if (bf(t) && e[t] === null) return !1;
			return !0;
		}(o, K(this.#n)) ? this.setValue(function(e) {
			let { segmentObj: t, fieldNode: n, dateRef: r } = e, i = Sf(n).sort((e, t) => wf(e) - wf(t)), a = r;
			for (let e of i) if ("hour" in t) {
				let n = t[e];
				if (D(n)) continue;
				a = a.set({ [e]: t[e] });
			} else if (bf(e)) {
				let n = t[e];
				if (D(n)) continue;
				a = a.set({ [e]: t[e] });
			}
			return a;
		}({
			segmentObj: o,
			fieldNode: K(this.#n),
			dateRef: this.placeholder.current
		})) : (this.value.current !== void 0 && (this.#o = !0), this.setValue(void 0), this.segmentValues = o);
	}
	handleSegmentClick(e) {
		this.disabled.current && e.preventDefault();
	}
	getBaseSegmentAttrs(e, t) {
		let n = this.readonlySegmentsSet.has(e), r = {
			"aria-invalid": A(this.isInvalid),
			"aria-disabled": ft(this.disabled.current),
			"aria-readonly": ft(this.readonly.current || n),
			"data-invalid": ct(this.isInvalid),
			"data-disabled": ct(this.disabled.current),
			"data-readonly": ct(this.readonly.current || n),
			"data-segment": `${e}`,
			[wh.segment]: ""
		};
		if (e === "literal") return r;
		let i = this.descriptionNode?.id, a = function(e, t) {
			if (!he) return !1;
			let n = sp(t);
			return n.length ? n[0].id === e : !1;
		}(t, K(this.#n)) && i, o = this.errorMessageId?.current, s = a ? `${i} ${this.isInvalid && o ? o : ""}` : void 0, c = !(this.readonly.current || n || this.disabled.current);
		return {
			...r,
			"aria-labelledby": this.#g(t),
			contenteditable: c ? "true" : void 0,
			"aria-describedby": s,
			tabindex: this.disabled.current ? void 0 : 0
		};
	}
}, tg = class e {
	static create(t) {
		return new e(t, Eh.get());
	}
	opts;
	root;
	domContext;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.domContext = new xt(e.ref), this.root.domContext = this.domContext, this.attachment = mt(e.ref, (e) => this.root.setFieldNode(e)), na(() => this.opts.name.current, (e) => {
			this.root.setName(e);
		});
	}
	#e = H(() => {
		if (he && this.domContext.getElementById(this.root.descriptionId)) return this.root.descriptionId;
	});
	#t = H(() => ({
		id: this.opts.id.current,
		role: "group",
		"aria-labelledby": this.root.getLabelNode()?.id ?? void 0,
		"aria-describedby": K(this.#e),
		"aria-disabled": ft(this.root.disabled.current),
		"data-invalid": this.root.isInvalid ? "" : void 0,
		"data-disabled": ct(this.root.disabled.current),
		[wh.input]: "",
		...this.attachment
	}));
	get props() {
		return K(this.#t);
	}
	set props(e) {
		L(this.#t, e);
	}
}, ng = class e {
	static create() {
		return new e(Eh.get());
	}
	root;
	#e = H(() => this.root.name !== "");
	get shouldRender() {
		return K(this.#e);
	}
	set shouldRender(e) {
		L(this.#e, e);
	}
	#t = H(() => this.root.value.current ? this.root.value.current.toString() : "");
	get isoValue() {
		return K(this.#t);
	}
	set isoValue(e) {
		L(this.#t, e);
	}
	constructor(e) {
		this.root = e;
	}
	#n = H(() => ({
		name: this.root.name,
		value: this.isoValue,
		required: this.root.required.current
	}));
	get props() {
		return K(this.#n);
	}
	set props(e) {
		L(this.#n, e);
	}
}, rg = class {
	opts;
	root;
	announcer;
	part;
	config;
	attachment;
	constructor(e, t, n, r) {
		this.opts = e, this.root = t, this.part = n, this.config = r, this.announcer = t.announcer, this.onkeydown = this.onkeydown.bind(this), this.onfocusout = this.onfocusout.bind(this), this.attachment = mt(e.ref);
	}
	#e() {
		return typeof this.config.max == "function" ? this.config.max(this.root) : this.config.max;
	}
	#t() {
		return typeof this.config.min == "function" ? this.config.min(this.root) : this.config.min;
	}
	#n(e) {
		return this.config.getAnnouncement ? this.config.getAnnouncement(e, this.root) : e;
	}
	#r(e, t = !0) {
		let n = String(e);
		return t && this.config.padZero && n.length === 1 ? `0${e}` : n;
	}
	onkeydown(e) {
		let t = this.root.value.current ?? this.root.placeholder.current;
		e.ctrlKey || e.metaKey || this.root.disabled.current || (this.part !== "hour" && this.part !== "minute" && this.part !== "second" || this.part in t) && (e.key !== "Tab" && e.preventDefault(), Ef(e.key) && (mg(e.key) ? this.#i(t) : hg(e.key) ? this.#a(t) : ie(e.key) ? this.#o(e) : gg(e.key) ? this.#s(e) : op(e.key) && np(e, this.root.getFieldNode())));
	}
	#i(e) {
		let t = this.part;
		t in this.root.states && (this.root.states[t].hasLeftFocus = !1), this.root.updateSegment(this.part, (t) => {
			if (t === null) {
				let t = e[this.part];
				return this.announcer.announce(this.#n(t)), this.#r(t);
			}
			let n = e.set({ [this.part]: Number.parseInt(t) }).cycle(this.part, this.config.cycle)[this.part];
			return this.announcer.announce(this.#n(n)), this.#r(n);
		});
	}
	#a(e) {
		let t = this.part;
		t in this.root.states && (this.root.states[t].hasLeftFocus = !1), this.root.updateSegment(this.part, (t) => {
			if (t === null) {
				let t = e[this.part];
				return this.announcer.announce(this.#n(t)), this.#r(t);
			}
			let n = e.set({ [this.part]: Number.parseInt(t) }).cycle(this.part, -this.config.cycle)[this.part];
			return this.announcer.announce(this.#n(n)), this.#r(n);
		});
	}
	#o(e) {
		let t = Number.parseInt(e.key), n = !1, r = this.#e(), i = Math.floor(r / 10), a = t === 0, o = this.part;
		this.root.updateSegment(this.part, (e) => {
			if (o in this.root.states && this.root.states[o].hasLeftFocus && (e = null, this.root.states[o].hasLeftFocus = !1), e === null) return a ? (o in this.root.states && (this.root.states[o].lastKeyZero = !0), this.announcer.announce("0"), "0") : (o in this.root.states && (this.root.states[o].lastKeyZero || t > i) && (n = !0), o in this.root.states && (this.root.states[o].lastKeyZero = !1), n && String(t).length === 1 ? (this.announcer.announce(t), `0${t}`) : `${t}`);
			if (o in this.root.states && this.root.states[o].lastKeyZero) return t === 0 ? this.part === "hour" && t === 0 && this.root.hourCycle.current === 24 || (this.part === "minute" || this.part === "second") && t === 0 ? (n = !0, this.root.states[o].lastKeyZero = !1, "00") : e : (n = !0, this.root.states[o].lastKeyZero = !1, `0${t}`);
			let s = Number.parseInt(e + t.toString());
			return s > r ? (n = !0, `0${t}`) : (n = !0, `${s}`);
		}), n && ip(e, this.root.getFieldNode());
	}
	#s(e) {
		let t = this.part;
		t in this.root.states && (this.root.states[t].hasLeftFocus = !1);
		let n = !1;
		this.root.updateSegment(this.part, (e) => {
			if (e === null) return n = !0, this.announcer.announce(null), null;
			if (e.length === 2 && e.startsWith("0")) return this.announcer.announce(null), null;
			let t = e.toString();
			if (t.length === 1) return this.announcer.announce(null), null;
			let r = Number.parseInt(t.slice(0, -1));
			return this.announcer.announce(this.#n(r)), `${r}`;
		}), n && ap(e, this.root.getFieldNode());
	}
	onfocusout(e) {
		let t = this.part;
		t in this.root.states && (this.root.states[t].hasLeftFocus = !0), this.config.padZero && this.root.updateSegment(this.part, (e) => e && e.length === 1 ? `0${e}` : e);
	}
	getSegmentProps() {
		let e = this.root.segmentValues, t = this.root.placeholder.current, n = e[this.part] === null, r = bf(this.part) ? ep(this.part, t, e) : t;
		e[this.part] && (r = r.set({ [this.part]: Number.parseInt(e[this.part]) }));
		let i = r[this.part];
		if (this.part === "day" && !D(e.day) && D(e.month)) {
			let t = Number.parseInt(e.day);
			t >= 1 && t <= 31 && (i = t);
		}
		let a = this.#t(), o = this.#e(), s = n ? "Empty" : `${i}`;
		return this.part === "hour" && "dayPeriod" in e && e.dayPeriod && (s = n ? "Empty" : `${i} ${e.dayPeriod}`), {
			"aria-label": `${this.part}, `,
			"aria-valuemin": a,
			"aria-valuemax": o,
			"aria-valuenow": i,
			"aria-valuetext": s
		};
	}
	#c = H(() => ({
		...this.root.sharedSegmentAttrs,
		id: this.opts.id.current,
		...this.getSegmentProps(),
		onkeydown: this.onkeydown,
		onfocusout: this.onfocusout,
		onclick: this.root.handleSegmentClick,
		...this.root.getBaseSegmentAttrs(this.part, this.opts.id.current),
		...this.attachment
	}));
	get props() {
		return K(this.#c);
	}
	set props(e) {
		L(this.#c, e);
	}
}, ig = class extends rg {
	#e = [];
	#t = 0;
	constructor(e, t) {
		super(e, t, "year", Th.year);
	}
	onkeydown(e) {
		e.ctrlKey || e.metaKey || this.root.disabled.current || (e.key !== "Tab" && e.preventDefault(), Ef(e.key) && (mg(e.key) || hg(e.key) ? (this.#n(), super.onkeydown(e)) : ie(e.key) ? this.#i(e) : gg(e.key) ? this.#a(e) : op(e.key) && np(e, this.root.getFieldNode())));
	}
	#n() {
		this.#t = 0;
	}
	#r() {
		this.#t++;
	}
	#i(e) {
		this.#e.push(e.key);
		let t = !1, n = Number.parseInt(e.key);
		this.root.updateSegment("year", (e) => {
			if (this.root.states.year.hasLeftFocus && (e = null, this.root.states.year.hasLeftFocus = !1), e === null) return this.announcer.announce(n), `${n}`;
			let r = e.toString() + n.toString(), i = Number.parseInt(r);
			if (String(i).length < 4) return this.#t > 0 && this.#e.length <= this.#t && r.length <= 4 ? (this.announcer.announce(i), r.length === 4 && (t = !0), r) : (this.announcer.announce(i), _g(i));
			this.announcer.announce(i), t = !0;
			let a = `${i}`;
			return a.length > 4 ? a.slice(0, 4) : a;
		}), this.#e.length === 4 && (t = !0), t && ip(e, this.root.getFieldNode());
	}
	#a(e) {
		this.#e = [], this.#r();
		let t = !1;
		this.root.updateSegment("year", (e) => {
			if (this.root.states.year.hasLeftFocus = !1, e === null) return t = !0, this.announcer.announce(null), null;
			let n = e.toString();
			if (n.length === 1) return this.announcer.announce(null), null;
			let r = n.slice(0, -1);
			return this.announcer.announce(Number.parseInt(r)), r;
		}), t && ap(e, this.root.getFieldNode());
	}
	onfocusout(e) {
		this.root.states.year.hasLeftFocus = !0, this.#e = [], this.#n(), this.root.updateSegment("year", (e) => e && e.length !== 4 ? _g(Number.parseInt(e)) : e);
	}
}, ag = class extends rg {
	constructor(e, t) {
		super(e, t, "day", Th.day);
	}
}, og = class extends rg {
	constructor(e, t) {
		super(e, t, "month", Th.month);
	}
}, sg = class extends rg {
	constructor(e, t) {
		super(e, t, "hour", Th.hour);
	}
	onkeydown(e) {
		let t = this.root.segmentValues;
		(ie(e.key) || gg(e.key)) && this.root.dayPeriodNode && Tf(t) && (this.root.hourInputDayPeriodHint = t.dayPeriod), super.onkeydown(e), this.root.hourInputDayPeriodHint = null;
	}
}, cg = class extends rg {
	constructor(e, t) {
		super(e, t, "minute", Th.minute);
	}
}, lg = class extends rg {
	constructor(e, t) {
		super(e, t, "second", Th.second);
	}
}, ug = class e {
	static create(t) {
		return new e(t, Eh.get());
	}
	opts;
	root;
	attachment;
	#e;
	constructor(e, t) {
		this.opts = e, this.root = t, this.#e = this.root.announcer, this.onkeydown = this.onkeydown.bind(this), this.attachment = mt(e.ref, (e) => this.root.dayPeriodNode = e);
	}
	onkeydown(e) {
		var t;
		!(e.ctrlKey || e.metaKey || this.root.disabled.current) && (e.key !== "Tab" && e.preventDefault(), t = e.key, Ef(t) || t === "A" || t === "P" || t === "a" || t === "p") && (mg(e.key) || hg(e.key) ? this.root.updateSegment("dayPeriod", (e) => e === "AM" ? (this.#e.announce("PM"), "PM") : (this.#e.announce("AM"), "AM")) : (gg(e.key) && (this.root.states.dayPeriod.hasLeftFocus = !1, this.root.updateSegment("dayPeriod", () => (this.#e.announce("AM"), "AM"))), e.key === "A" || e.key, this.root.updateSegment("dayPeriod", () => {
			let t = e.key === "A" || e.key === "a" ? "AM" : "PM";
			return this.#e.announce(t), t;
		}), op(e.key) && np(e, this.root.getFieldNode())));
	}
	#t = H(() => {
		let e = this.root.segmentValues;
		if (!("dayPeriod" in e)) return;
		let t = e.dayPeriod === "AM" ? 0 : 12, n = e.dayPeriod ?? "AM";
		return {
			...this.root.sharedSegmentAttrs,
			id: this.opts.id.current,
			inputmode: "text",
			"aria-label": "AM/PM",
			"aria-valuemin": 0,
			"aria-valuemax": 12,
			"aria-valuenow": t,
			"aria-valuetext": n,
			onkeydown: this.onkeydown,
			onclick: this.root.handleSegmentClick,
			...this.root.getBaseSegmentAttrs("dayPeriod", this.opts.id.current),
			...this.attachment
		};
	});
	get props() {
		return K(this.#t);
	}
	set props(e) {
		L(this.#t, e);
	}
}, dg = class e {
	static create(t) {
		return new e(t, Eh.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = mt(e.ref);
	}
	#e = H(() => ({
		id: this.opts.id.current,
		"aria-hidden": A(!0),
		...this.root.getBaseSegmentAttrs("literal", this.opts.id.current),
		...this.attachment
	}));
	get props() {
		return K(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, fg = class e {
	static create(t) {
		return new e(t, Eh.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.onkeydown = this.onkeydown.bind(this), this.attachment = mt(e.ref);
	}
	onkeydown(e) {
		e.key !== "Tab" && e.preventDefault(), this.root.disabled.current || op(e.key) && np(e, this.root.getFieldNode());
	}
	#e = H(() => ({
		role: "textbox",
		id: this.opts.id.current,
		"aria-label": "timezone, ",
		style: { caretColor: "transparent" },
		onkeydown: this.onkeydown,
		...this.root.getBaseSegmentAttrs("timeZoneName", this.opts.id.current),
		"data-readonly": ct(!0),
		...this.attachment
	}));
	get props() {
		return K(this.#e);
	}
	set props(e) {
		L(this.#e, e);
	}
}, pg = class {
	static create(e, t) {
		let n = Eh.get();
		switch (e) {
			case "day": return new ag(t, n);
			case "month": return new og(t, n);
			case "year": return new ig(t, n);
			case "hour": return new sg(t, n);
			case "minute": return new cg(t, n);
			case "second": return new lg(t, n);
			case "dayPeriod": return new ug(t, n);
			case "literal": return new dg(t, n);
			case "timeZoneName": return new fg(t, n);
		}
	}
};
function mg(e) {
	return e === u;
}
function hg(e) {
	return e === de;
}
function gg(e) {
	return e === dt;
}
function _g(e) {
	let t = 4 - String(e).length;
	return `${"0".repeat(t)}${e}`;
}
var vg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"name",
	"children",
	"child"
]), yg = W("<div><!></div>"), bg = W("<!> <!>", 1);
function xg(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "id", 19, () => br(n)), i = Z(t, "ref", 15, null), a = Z(t, "name", 3, ""), o = So(t, vg), s = tg.create({
		id: I(() => r()),
		ref: I(() => i(), (e) => i(e)),
		name: I(() => a())
	}), c = H(() => on(o, s.props));
	var l = bg(), u = Q(l), d = (e) => {
		var n = B(), r = Q(n);
		to(r, () => t.child, () => ({
			props: K(c),
			segments: s.root.segmentContents
		})), X(e, n);
	}, f = (e) => {
		var n = yg();
		os(n, () => ({ ...K(c) }));
		var r = G(n);
		to(r, () => t.children ?? es, () => ({ segments: s.root.segmentContents })), z(n), X(e, n);
	};
	R(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), function(e, t) {
		ss(t, !0);
		let n = ng.create();
		var r = B(), i = Q(r), a = (e) => {
			m(e, ho(() => n.props));
		};
		R(i, (e) => {
			n.shouldRender && e(a);
		}), X(e, r), co();
	}($(u, 2), {}), X(e, l), co();
}
var Sg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"children",
	"child",
	"part"
]), Cg = W("<span><!></span>");
function wg(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "id", 19, () => br(n)), i = Z(t, "ref", 15, null), a = So(t, Sg), o = pg.create(ns(() => t.part), {
		id: I(() => r()),
		ref: I(() => i(), (e) => i(e))
	}), s = H(() => on(a, o.props));
	var c = B(), l = Q(c), u = (e) => {
		var n = B(), r = Q(n);
		to(r, () => t.child, () => ({ props: K(s) })), X(e, n);
	}, d = (e) => {
		var n = Cg();
		os(n, () => ({ ...K(s) }));
		var r = G(n);
		to(r, () => t.children ?? es), z(n), X(e, n);
	};
	R(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), X(e, c), co();
}
var Tg = new t("DatePicker.Root"), Eg = class e {
	static create(t) {
		return Tg.set(new e(t));
	}
	opts;
	constructor(e) {
		this.opts = e;
	}
};
function e_(e, t) {
	ss(t, !0);
	let n = Z(t, "open", 15, !1), r = Z(t, "onOpenChange", 3, o), i = Z(t, "onOpenChangeComplete", 3, o), a = Z(t, "value", 15), s = Z(t, "onValueChange", 3, o), c = Z(t, "placeholder", 15), l = Z(t, "onPlaceholderChange", 3, o), u = Z(t, "isDateUnavailable", 3, () => !1), d = Z(t, "validate", 3, o), f = Z(t, "onInvalid", 3, o), p = Z(t, "disabled", 3, !1), m = Z(t, "readonly", 3, !1), h = Z(t, "readonlySegments", 19, () => []), g = Z(t, "hideTimeZone", 3, !1), _ = Z(t, "required", 3, !1), v = Z(t, "calendarLabel", 3, "Event"), y = Z(t, "headingLevel", 3, 2), b = Z(t, "disableDaysOutsideMonth", 3, !0), x = Z(t, "preventDeselect", 3, !1), S = Z(t, "pagedNavigation", 3, !1), C = Z(t, "weekdayFormat", 3, "narrow"), w = Z(t, "isDateDisabled", 3, () => !1), T = Z(t, "fixedWeeks", 3, !1), E = Z(t, "numberOfMonths", 3, 1), ee = Z(t, "closeOnDateSelect", 3, !0), D = Z(t, "initialFocus", 3, !1), O = Z(t, "monthFormat", 3, "long"), k = Z(t, "yearFormat", 3, "numeric"), A = ns(() => function(e) {
		let { defaultValue: t, granularity: n, minValue: r, maxValue: i } = {
			...wd,
			...e
		};
		if (Array.isArray(t) && t.length) return t[t.length - 1];
		if (t && !Array.isArray(t)) return t;
		{
			let e = /* @__PURE__ */ new Date();
			r && e < r.toDate(Sl()) ? e = r.toDate(Sl()) : i && e > i.toDate(Sl()) && (e = i.toDate(Sl()));
			let t = e.getFullYear(), a = e.getMonth() + 1, o = e.getDate();
			return [
				"hour",
				"minute",
				"second"
			].includes(n ?? "day") ? new hd(t, a, o, 0, 0, 0) : new md(t, a, o);
		}
	}({
		granularity: t.granularity,
		defaultValue: a(),
		minValue: t.minValue,
		maxValue: t.maxValue
	}));
	function te() {
		c() === void 0 && c(A);
	}
	te(), na.pre(() => c(), () => {
		te();
	});
	function ne() {
		ee() && n(!1);
	}
	let re = Eg.create({
		open: I(() => n(), (e) => {
			n(e), r()(e);
		}),
		value: I(() => a(), (e) => {
			a(e), s()(e);
		}),
		placeholder: I(() => c() ?? A, (e) => {
			c(e), l()(e);
		}),
		isDateUnavailable: I(() => u()),
		minValue: I(() => t.minValue),
		maxValue: I(() => t.maxValue),
		disabled: I(() => p()),
		readonly: I(() => m()),
		granularity: I(() => t.granularity),
		readonlySegments: I(() => h()),
		hourCycle: I(() => t.hourCycle),
		locale: ye(() => t.locale),
		hideTimeZone: I(() => g()),
		required: I(() => _()),
		calendarLabel: I(() => v()),
		headingLevel: I(() => y()),
		disableDaysOutsideMonth: I(() => b()),
		preventDeselect: I(() => x()),
		pagedNavigation: I(() => S()),
		weekStartsOn: I(() => t.weekStartsOn),
		weekdayFormat: I(() => C()),
		isDateDisabled: I(() => w()),
		fixedWeeks: I(() => T()),
		numberOfMonths: I(() => E()),
		initialFocus: I(() => D()),
		onDateSelect: I(() => ne),
		defaultPlaceholder: A,
		monthFormat: I(() => O()),
		yearFormat: I(() => k())
	});
	gi.create({
		open: re.opts.open,
		onOpenChangeComplete: I(() => i())
	}), eg.create({
		value: re.opts.value,
		disabled: re.opts.disabled,
		readonly: re.opts.readonly,
		readonlySegments: re.opts.readonlySegments,
		validate: I(() => d()),
		onInvalid: I(() => f()),
		minValue: re.opts.minValue,
		maxValue: re.opts.maxValue,
		granularity: re.opts.granularity,
		hideTimeZone: re.opts.hideTimeZone,
		hourCycle: re.opts.hourCycle,
		locale: re.opts.locale,
		required: re.opts.required,
		placeholder: re.opts.placeholder,
		errorMessageId: I(() => t.errorMessageId),
		isInvalidProp: I(() => void 0)
	});
	var ie = B(), ae = Q(ie);
	eo(ae, () => nt, (e, n) => {
		n(e, {
			children: (e, n) => {
				var r = B(), i = Q(r);
				to(i, () => t.children ?? es), X(e, r);
			},
			$$slots: { default: !0 }
		});
	}), X(e, ie), co();
}
var t_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref"
]), n_ = W("<div><!></div>");
function r_(e, t) {
	let n = mo();
	ss(t, !0);
	let r = Z(t, "id", 19, () => br(n)), i = Z(t, "ref", 15, null), a = So(t, t_), o = Tg.get(), s = am.create({
		id: I(() => r()),
		ref: I(() => i(), (e) => i(e)),
		calendarLabel: o.opts.calendarLabel,
		headingLevel: o.opts.headingLevel,
		fixedWeeks: o.opts.fixedWeeks,
		isDateDisabled: o.opts.isDateDisabled,
		isDateUnavailable: o.opts.isDateUnavailable,
		locale: o.opts.locale,
		numberOfMonths: o.opts.numberOfMonths,
		pagedNavigation: o.opts.pagedNavigation,
		preventDeselect: o.opts.preventDeselect,
		readonly: o.opts.readonly,
		type: I(() => "single"),
		weekStartsOn: o.opts.weekStartsOn,
		weekdayFormat: o.opts.weekdayFormat,
		disabled: o.opts.disabled,
		disableDaysOutsideMonth: o.opts.disableDaysOutsideMonth,
		maxValue: o.opts.maxValue,
		minValue: o.opts.minValue,
		placeholder: o.opts.placeholder,
		value: o.opts.value,
		onDateSelect: o.opts.onDateSelect,
		initialFocus: o.opts.initialFocus,
		defaultPlaceholder: o.opts.defaultPlaceholder,
		maxDays: I(() => void 0),
		monthFormat: o.opts.monthFormat,
		yearFormat: o.opts.yearFormat
	}), c = H(() => on(a, s.props));
	var l = B(), u = Q(l), d = (e) => {
		var n = B(), r = Q(n);
		{
			let e = H(() => ({
				props: K(c),
				...s.snippetProps
			}));
			to(r, () => t.child, () => K(e));
		}
		X(e, n);
	}, f = (e) => {
		var n = n_();
		os(n, () => ({ ...K(c) }));
		var r = G(n);
		to(r, () => t.children ?? es, () => s.snippetProps), z(n), X(e, n);
	};
	R(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), X(e, l), co();
}
var i_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"onOpenAutoFocus"
]);
function a_(e, t) {
	ss(t, !0);
	let n = Z(t, "ref", 15, null), r = So(t, i_), i = H(() => on({ onOpenAutoFocus: t.onOpenAutoFocus }, { onOpenAutoFocus: tm }));
	wn(e, ho(() => K(i), () => r, {
		get ref() {
			return n();
		},
		set ref(e) {
			n(e);
		}
	})), co();
}
var o_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"onkeydown"
]);
function s_(e, t) {
	ss(t, !0);
	let n = Z(t, "ref", 15, null), r = So(t, o_);
	function i(e) {
		if (op(e.key)) {
			let t = e.currentTarget.closest(wh.selector("input"));
			if (!t) return;
			np(e, t);
		}
	}
	let a = H(() => on({ onkeydown: t.onkeydown }, { onkeydown: i }));
	gn(e, ho(() => r, { "data-segment": "trigger" }, () => K(a), {
		get ref() {
			return n();
		},
		set ref(e) {
			n(e);
		}
	})), co();
}
var c_ = W("<div class=\"post-history-channel-row svelte-9wiq8c\"><span class=\"channel-icon svg-icon svelte-9wiq8c\" aria-hidden=\"true\"></span> <span class=\"channel-label svelte-9wiq8c\"> </span> <span class=\"channel-name svelte-9wiq8c\"> </span></div>"), l_ = W("<span class=\"deleted-badge svelte-9wiq8c\"> </span>"), u_ = W("<span class=\"delete-failed svelte-9wiq8c\"> </span>"), d_ = W("<div class=\"post-meta-inline svelte-9wiq8c\"><!> <!></div>"), f_ = W("<div class=\"more-icon svg-icon\"></div>"), p_ = W("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), m_ = W("<!> <!>", 1), h_ = W("<div class=\"post-history-menu-body\"><div class=\"post-history-menu-timestamp\"> </div> <!> <!> <!></div>"), g_ = W("<span class=\"svelte-9wiq8c\"> </span> <!>", 1), __ = W("<div class=\"post-preview-header svelte-9wiq8c\"><!> <div class=\"post-preview-header-right svelte-9wiq8c\"><!> <!></div></div>"), v_ = {
	hash: "svelte-9wiq8c",
	code: ".post-preview-header.svelte-9wiq8c {display:flex;align-items:center;justify-content:space-between;gap:8px;color:var(--text-muted);font-size:0.875rem;line-height:1.3;}.post-preview-header-right.svelte-9wiq8c {display:flex;align-items:center;gap:2px;flex-shrink:0;margin-inline-start:auto;}.post-preview-header-right.svelte-9wiq8c > span:where(.svelte-9wiq8c) {white-space:nowrap;}.post-history-channel-row.svelte-9wiq8c {display:flex;align-items:center;gap:6px;min-width:0;color:var(--text-muted);font-size:0.875rem;line-height:1.3;}.channel-icon.svelte-9wiq8c {width:18px;height:18px;flex-shrink:0;mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.channel-label.svelte-9wiq8c {flex-shrink:0;}.channel-name.svelte-9wiq8c {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.post-meta-inline.svelte-9wiq8c {margin-inline-start:auto;display:flex;align-items:center;gap:6px;}.deleted-badge.svelte-9wiq8c {padding:2px 6px;border-radius:999px;background:color-mix(in srgb, var(--danger), transparent 82%);color:var(--danger);font-weight:600;}.delete-failed.svelte-9wiq8c {color:var(--danger);}.post-history-item-deleted .post-meta-inline.svelte-9wiq8c > :where(.svelte-9wiq8c):not(.deleted-badge) {opacity:0.65;}"
};
function y_(e, t) {
	ss(t, !0), no(e, v_);
	let n = () => ts(ea, "$_", i), r = () => ts(oi, "$locale", i), [i, a] = To(), o = cs().overlayTarget;
	var s = __(), c = G(s), l = (e) => {
		var r = c_(), i = $(G(r), 2), a = q(i, !0), o = $(i, 2), s = q(o, !0);
		z(r), Y((e) => {
			U(a, e), U(s, t.channelText);
		}, [() => n()("postHistory.channel")]), X(e, r);
	};
	R(c, (e) => {
		t.post.kind === 42 && e(l);
	});
	var u = $(c, 2), d = G(u), f = (e) => {
		var r = d_(), i = G(r), a = (e) => {
			var t = l_(), r = q(t, !0);
			Y((e) => U(r, e), [() => n()("postHistory.deletedBadge")]), X(e, t);
		};
		R(i, (e) => {
			t.post.deletedAt && e(a);
		});
		var o = $(i, 2), s = (e) => {
			var t = u_(), r = q(t, !0);
			Y((e) => U(r, e), [() => n()("postHistory.deleteFailed")]), X(e, t);
		};
		R(o, (e) => {
			t.deletionFailed && e(s);
		}), z(r), X(e, r);
	};
	R(d, (e) => {
		(t.post.deletedAt || t.deletionFailed) && e(f);
	});
	var p = $(d, 2), m = (e) => {
		var i = g_(), a = Q(i), s = q(a, !0), c = $(a, 2);
		eo(c, () => Cr, (e, i) => {
			i(e, {
				get open() {
					return t.menuOpen;
				},
				get onOpenChange() {
					return t.onMenuOpenChange;
				},
				children: (e, i) => {
					var a = m_(), s = Q(a);
					{
						let e = H(() => n()("common.showActions"));
						eo(s, () => Ci, (t, n) => {
							n(t, {
								class: "menu-trigger post-history-menu-trigger",
								get "aria-label"() {
									return K(e);
								},
								children: (e, t) => {
									var n = f_();
									X(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var c = $(s, 2);
					eo(c, () => v, (e, i) => {
						i(e, {
							get to() {
								return o;
							},
							children: (e, i) => {
								var a = B(), o = Q(a);
								eo(o, () => pn, (e, i) => {
									i(e, {
										side: "bottom",
										align: "start",
										sideOffset: 8,
										class: "post-history-menu-content",
										trapFocus: !1,
										preventScroll: !1,
										onCloseAutoFocus: (e) => e.preventDefault(),
										children: (e, i) => {
											let a = H(() => t.getActionItems());
											var o = h_(), s = G(o), c = q(s, !0), l = $(s, 2);
											eo(l, () => _c, (e, t) => {
												t(e, { class: "post-history-menu-separator" });
											});
											var u = $(l, 2), d = (e) => {
												var r = m_(), i = Q(r);
												eo(i, () => ti, (e, r) => {
													r(e, {
														class: "menu-action-button",
														get onSelect() {
															return t.onShowSurroundingPosts;
														},
														children: (e, t) => {
															var r = p_(), i = $(Q(r), 2), a = q(i, !0);
															Y((e) => U(a, e), [() => n()("postHistory.showSurroundingPosts")]), X(e, r);
														},
														$$slots: { default: !0 }
													});
												});
												var a = $(i, 2);
												eo(a, () => _c, (e, t) => {
													t(e, { class: "post-history-menu-separator" });
												}), X(e, r);
											};
											R(u, (e) => {
												t.showSurroundingPostsAction && e(d);
											});
											var f = $(u, 2);
											gs(f, ho({
												order: "standard",
												showDeleteSeparator: !1
											}, () => K(a))), z(o), Y((e) => U(c, e), [() => wr(t.post.postedAt, r())]), X(e, o);
										},
										$$slots: { default: !0 }
									});
								}), X(e, a);
							},
							$$slots: { default: !0 }
						});
					}), X(e, a);
				},
				$$slots: { default: !0 }
			});
		}), Y((e) => U(s, e), [() => wi(t.post.postedAt)]), X(e, i);
	};
	R(p, (e) => {
		t.showTimestampMenu && e(m);
	}), z(u), z(s), X(e, s), co(), a();
}
var b_ = W("<div class=\"post-preview-quotes svelte-6zjobi\"></div>"), x_ = {
	hash: "svelte-6zjobi",
	code: ".post-preview-quotes.svelte-6zjobi {display:flex;flex-direction:column;gap:4px;min-width:0;}.post-preview-body .post-preview-quotes.svelte-6zjobi {margin-inline-start:-0.5rem;}\n\n    /* A quote of a quote sits inside the quoted card's own padding. */.post-history-related-card .post-preview-quotes.svelte-6zjobi {margin-inline-start:0;}"
};
function S_(e, t) {
	ss(t, !0), no(e, x_);
	let n = () => ts(ea, "$_", i), r = () => ts(oi, "$locale", i), [i, a] = To(), o = Z(t, "getNestedPreviews", 3, void 0), s = Z(t, "getNestedModel", 3, void 0);
	var l = B(), u = Q(l), d = (e) => {
		var i = b_();
		so(i, 21, () => t.previews, (e) => e.eventId, (e, i) => {
			let a = (e) => {
				var n = B(), r = Q(n), a = (e) => {
					{
						let n = H(() => `${t.parentEventId}:${K(i).event.id}`), r = H(() => o()(K(i).event.id)), a = H(() => s() ?? t.getModel);
						S_(e, {
							get parentEventId() {
								return K(n);
							},
							get previews() {
								return K(r);
							},
							get emojiLoadStateByUrl() {
								return t.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return t.emojiImageMetaByUrl;
							},
							get scrollRoot() {
								return t.scrollRoot;
							},
							get getSensitiveBodyLoader() {
								return t.getSensitiveBodyLoader;
							},
							get getModel() {
								return K(a);
							},
							get onImageOpen() {
								return t.onImageOpen;
							},
							get onRetry() {
								return t.onRetry;
							},
							get onReactionPost() {
								return t.onReactionPost;
							},
							get onZapPost() {
								return t.onZapPost;
							},
							get onReplyPost() {
								return t.onReplyPost;
							},
							get onQuotePost() {
								return t.onQuotePost;
							},
							get getReactionReadModel() {
								return t.getReactionReadModel;
							},
							get isReactionExpanded() {
								return t.isReactionExpanded;
							},
							get getReactionLabel() {
								return t.getReactionLabel;
							},
							get onToggleReaction() {
								return t.onToggleReaction;
							},
							get buildRecord() {
								return t.buildRecord;
							},
							get buildMenuKey() {
								return t.buildMenuKey;
							},
							get isMenuOpen() {
								return t.isMenuOpen;
							},
							get onMenuOpenChange() {
								return t.onMenuOpenChange;
							},
							get getActionItems() {
								return t.getActionItems;
							}
						});
					}
				};
				R(r, (e) => {
					K(i).status === "resolved" && o() && e(a);
				}), X(e, n);
			};
			{
				let s = (e) => {
					var n = B(), r = Q(n), a = (e) => {
						let n = H(() => t.buildRecord(K(i).event));
						bs(e, {
							get post() {
								return K(n);
							},
							get onReplyPost() {
								return t.onReplyPost;
							},
							get onQuotePost() {
								return t.onQuotePost;
							},
							get onReactionPost() {
								return t.onReactionPost;
							},
							get onZapPost() {
								return t.onZapPost;
							},
							reactionExtras: (e) => {
								let n = H(() => t.getReactionReadModel(K(i).event.id));
								var r = B(), a = Q(r), o = (e) => {
									{
										let r = H(() => t.isReactionExpanded(K(i).event.id)), a = H(() => t.getReactionLabel(K(i).event.id));
										gc(e, {
											get count() {
												return K(n).totalCount;
											},
											get expanded() {
												return K(r);
											},
											get ariaLabel() {
												return K(a);
											},
											onToggle: () => t.onToggleReaction(K(i).event.id)
										});
									}
								};
								R(a, (e) => {
									K(n) && K(n).totalCount > 0 && e(o);
								}), X(e, r);
							},
							$$slots: { reactionExtras: !0 }
						});
					};
					R(r, (e) => {
						K(i).status === "resolved" && e(a);
					}), X(e, n);
				}, l = (e) => {
					var n = B(), r = Q(n), a = (e) => {
						let n = H(() => t.getReactionReadModel(K(i).event.id));
						var r = B(), a = Q(r), o = (e) => {
							_s(e, {
								get readModel() {
									return K(n);
								},
								get emojiLoadStateByUrl() {
									return t.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return t.emojiImageMetaByUrl;
								}
							});
						}, s = H(() => K(n) && K(n).totalCount > 0 && t.isReactionExpanded(K(i).event.id));
						R(a, (e) => {
							K(s) && e(o);
						}), X(e, r);
					};
					R(r, (e) => {
						K(i).status === "resolved" && e(a);
					}), X(e, n);
				}, u = (e) => {
					var a = B(), o = Q(a), s = (e) => {
						let a = H(() => t.buildRecord(K(i).event)), o = H(() => t.buildMenuKey(t.parentEventId, K(a).eventId)), s = H(() => n()("common.showActions"));
						{
							let n = (e) => {
								{
									let n = H(() => t.getActionItems(K(a)));
									gs(e, ho({
										order: "standard",
										showDeleteSeparator: !0
									}, () => K(n)));
								}
							}, i = H(() => t.isMenuOpen(K(o))), c = H(() => wr(K(a).postedAt, r()));
							Ts(e, {
								get open() {
									return K(i);
								},
								onOpenChange: (e) => t.onMenuOpenChange(K(o), e),
								get triggerAriaLabel() {
									return K(s);
								},
								get tooltipContent() {
									return K(s);
								},
								enableTooltip: !0,
								get timestamp() {
									return K(c);
								},
								items: n,
								$$slots: { items: !0 }
							});
						}
					};
					R(o, (e) => {
						K(i).status === "resolved" && e(s);
					}), X(e, a);
				}, d = H(() => K(i).status === "resolved" ? t.getSensitiveBodyLoader(K(i).event) : void 0), f = H(() => K(i).status === "resolved" ? t.getModel(K(i).event.id) : void 0), p = H(() => K(i).status === "resolved" && (o()?.(K(i).event.id).length ?? 0) > 0 ? a : void 0);
				c(e, {
					get preview() {
						return K(i);
					},
					get loadSensitiveBody() {
						return K(d);
					},
					get model() {
						return K(f);
					},
					get emojiLoadStateByUrl() {
						return t.emojiLoadStateByUrl;
					},
					get emojiImageMetaByUrl() {
						return t.emojiImageMetaByUrl;
					},
					get scrollRoot() {
						return t.scrollRoot;
					},
					get onImageOpen() {
						return t.onImageOpen;
					},
					onRetry: () => t.onRetry(K(i).eventId),
					get afterContent() {
						return K(p);
					},
					footerActions: s,
					footerDetails: l,
					footerMenu: u,
					$$slots: {
						footerActions: !0,
						footerDetails: !0,
						footerMenu: !0
					}
				});
			}
		}), z(i), X(e, i);
	};
	R(u, (e) => {
		t.previews.length > 0 && e(d);
	}), X(e, l), co(), a();
}
var C_ = W("<span> </span>"), w_ = {
	hash: "svelte-1uufmpv",
	code: ".post-history-status-pill.svelte-1uufmpv {display:inline-flex;align-items:center;justify-content:center;min-height:18px;padding:0 8px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:999px;background:color-mix(in srgb, currentColor 8%, transparent);font-size:0.72rem;line-height:1;white-space:nowrap;}.post-history-status-pill-muted.svelte-1uufmpv {color:var(--text-muted, currentColor);}.post-history-status-pill-danger.svelte-1uufmpv {color:var(--destructive-fg, currentColor);}"
}, T_ = W("<span class=\"post-history-context-deleted-label svelte-1kez5et\"> </span>"), E_ = W("<p class=\"post-history-context-message svelte-1kez5et\"> </p>"), e1 = W("<p class=\"post-history-context-message post-history-context-error svelte-1kez5et\"> </p> <!>", 1), t1 = W("<div class=\"post-history-thread-node-parent svelte-1kez5et\"><!></div>"), n1 = W("<div class=\"post-history-thread-node-top-actions svelte-1kez5et\"><!></div>"), r1 = W("<div class=\"find_in_page-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), i1 = W("<p role=\"status\"> </p>"), a1 = W("<div class=\"post-history-thread-node-children svelte-1kez5et\"></div>"), o1 = W("<div class=\"post-history-thread-node-view svelte-1kez5et\"><!> <div class=\"post-history-thread-node-anchor svelte-1kez5et\"><!></div> <!> <!></div>"), s1 = {
	hash: "svelte-1kez5et",
	code: ".post-history-thread-node-top-actions.svelte-1kez5et {width:100%;height:32px;}.post-history-thread-node-view.svelte-1kez5et {display:grid;gap:1px;}.post-history-thread-node-parent.svelte-1kez5et,\n    .post-history-thread-node-children.svelte-1kez5et {display:grid;gap:2px;}.post-history-thread-node-parent.svelte-1kez5et {padding-inline-start:0;}.post-history-thread-node-anchor.svelte-1kez5et {display:grid;min-width:0;margin-inline-start:min(var(--thread-context-indent), 12%);}.post-history-thread-node-children.svelte-1kez5et {padding-inline-start:0;}.post-history-context-button {min-height:28px;padding:2px 6px;color:var(--text-muted);background:var(--btn-bg);font-size:0.82rem;}.post-history-context-message.svelte-1kez5et {margin:0;color:var(--text-muted);font-size:0.82rem;}.post-history-context-deleted-label.svelte-1kez5et {width:fit-content;min-height:28px;padding:2px 6px;color:var(--text-muted);background-color:transparent;border:1px solid var(--btn-border);font-size:0.82rem;font-weight:normal;cursor:default;user-select:none;display:flex;align-items:center;}.post-history-context-error.svelte-1kez5et {color:var(--danger);}"
};
function c1(e, t) {
	ss(t, !0), no(e, s1);
	let n = () => ts(ea, "$_", r), [r, i] = To(), a = (e) => {
		var n = B(), r = Q(n);
		to(r, () => s() ?? es, () => t.state.node.event), X(e, n);
	}, o = Z(t, "previewModelByEventId", 19, () => ({})), s = Z(t, "nodeQuotes", 3, void 0), c = Z(t, "hasNodeQuotes", 3, void 0), l = Z(t, "getSensitiveBodyLoader", 3, void 0), u = Z(t, "emojiLoadStateByUrl", 19, () => ({})), d = Z(t, "emojiImageMetaByUrl", 19, () => ({})), f = Z(t, "scrollRoot", 3, null), p = Z(t, "onImageOpen", 3, void 0), m = Z(t, "buildPostRecordForNode", 3, void 0), h = Z(t, "onReplyPost", 3, void 0), g = Z(t, "onQuotePost", 3, void 0), _ = Z(t, "onReactionPost", 3, void 0), v = Z(t, "onZapPost", 3, void 0), y = Z(t, "getReactionReadModel", 3, void 0), b = Z(t, "isReactionExpanded", 3, void 0), x = Z(t, "getReactionLabel", 3, void 0), S = Z(t, "onToggleReaction", 3, void 0), C = Z(t, "onToggleParent", 3, void 0), w = Z(t, "onRetryParent", 3, void 0), T = Z(t, "onRefreshRelatedEvents", 3, void 0), E = Z(t, "onToggleChildren", 3, void 0), ee = Z(t, "onRetryChildren", 3, void 0), D = H(() => wr(t.state.node.event.created_at * 1e3)), O = H(() => `${it(t.state.depthFromAnchor)}rem`), k = H(() => t.state.repliesActionState.status === "loaded" && t.state.repliesActionState.replyCount > 0);
	function A() {
		let e = t.state.repliesActionState;
		if (e.status === "loading") return n()("postHistory.checkingReplies");
		if (e.status === "failed") return n()("postHistory.recheckReplies");
		if (e.status === "loaded") {
			let t = e.replyCount;
			return t === 0 ? n()("postHistory.recheckReplies") : e.visible ? n()("postHistory.hideReplies") : n()("postHistory.showRepliesWithCount", { values: { count: t } });
		}
		return n()("postHistory.checkReplies");
	}
	function te() {
		let e = t.state.repliesActionState;
		e.status === "failed" || e.status === "loaded" && e.replyCount === 0 ? ee()?.(t.state.node.eventId) : E()?.(t.state.node.eventId);
	}
	var ne = o1(), re = G(ne), ie = (e) => {
		var r = t1(), i = G(r), a = (e) => {
			c1(e, {
				get state() {
					return t.state.parentNodeState;
				},
				get previewModelByEventId() {
					return o();
				},
				get nodeQuotes() {
					return s();
				},
				get hasNodeQuotes() {
					return c();
				},
				get getSensitiveBodyLoader() {
					return l();
				},
				get emojiLoadStateByUrl() {
					return u();
				},
				get emojiImageMetaByUrl() {
					return d();
				},
				get scrollRoot() {
					return f();
				},
				get onImageOpen() {
					return p();
				},
				get buildPostRecordForNode() {
					return m();
				},
				get onReplyPost() {
					return h();
				},
				get onQuotePost() {
					return g();
				},
				get onReactionPost() {
					return _();
				},
				get onZapPost() {
					return v();
				},
				get getReactionReadModel() {
					return y();
				},
				get isReactionExpanded() {
					return b();
				},
				get getReactionLabel() {
					return x();
				},
				get onToggleReaction() {
					return S();
				},
				get onToggleParent() {
					return C();
				},
				get onRetryParent() {
					return w();
				},
				get onRefreshRelatedEvents() {
					return T();
				},
				get onToggleChildren() {
					return E();
				},
				get onRetryChildren() {
					return ee();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}, D = (e) => {
			var t = T_(), r = q(t, !0);
			Y((e) => U(r, e), [() => n()("postHistory.replyTargetDeleted")]), X(e, t);
		}, O = (e) => {
			var t = E_(), r = q(t, !0);
			Y((e) => U(r, e), [() => n()("postHistory.contextNotFound")]), X(e, t);
		}, k = (e) => {
			var r = e1(), i = Q(r), a = q(i, !0), o = $(i, 2);
			oe(o, {
				type: "button",
				className: "post-history-context-button post-history-context-retry-button",
				onClick: () => w()?.(t.state.node.eventId),
				children: (e, t) => {
					fo();
					var r = oo();
					Y((e) => U(r, e), [() => n()("postHistory.contextRetry")]), X(e, r);
				},
				$$slots: { default: !0 }
			}), Y((e) => U(a, e), [() => n()("postHistory.contextFetchFailed")]), X(e, r);
		};
		R(i, (e) => {
			t.state.parentExpansion.visibleParent && t.state.parentNodeState ? e(a) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted ? e(D, 1) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentMissing ? e(O, 2) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentError && e(k, 3);
		}), z(r), X(e, r);
	};
	R(re, (e) => {
		t.state.parentTargetId && e(ie);
	});
	var ae = $(re, 2);
	let se;
	var ce = G(ae);
	{
		let e = (e) => {
			var n = B(), r = Q(n), i = (e) => {
				var n = n1(), r = G(n);
				{
					let e = H(() => t.state.parentExpansion.visibleParent && t.state.parentExpansion.showParentLoadingIndicator);
					ls(r, {
						get expanded() {
							return t.state.parentExpansion.visibleParent;
						},
						get loading() {
							return K(e);
						},
						onClick: () => C()?.(t.state.node.eventId)
					});
				}
				z(n), X(e, n);
			};
			R(r, (e) => {
				t.state.parentTargetId && !t.state.parentAlreadyInPath && !(t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted) && e(i);
			}), X(e, n);
		}, r = (e) => {
			(function(e, t) {
				ss(t, !0);
				let n = () => ts(ea, "$_", r), [r, i] = To(), a = H(() => {
					if (t.eventId) return er[t.eventId];
				}), o = H(() => {
					var e = K(a);
					return e === "pending" || e === "processing" ? n()("postHistory.deleteSending") : e === "failed" ? n()("postHistory.deleteFailed") : null;
				});
				var s = B(), c = Q(s), l = (e) => {
					{
						let t = H(() => K(a) === "failed" ? "danger" : "muted"), n = H(() => `post-history-deletion-lifecycle-status ${K(a) ?? ""}`.trim());
						(function(e, t) {
							ss(t, !0), no(e, w_);
							let n = Z(t, "className", 3, "");
							var r = C_(), i = q(r, !0);
							Y((e) => {
								Co(r, 1, e, "svelte-1uufmpv"), as(r, "aria-label", t.label), as(r, "title", t.label), U(i, t.label);
							}, [() => Ea(`post-history-status-pill post-history-status-pill-${t.tone} ${n()}`.trim())]), X(e, r), co();
						})(e, {
							get label() {
								return K(o);
							},
							get tone() {
								return K(t);
							},
							get className() {
								return K(n);
							}
						});
					}
				};
				R(c, (e) => {
					K(o) && e(l);
				}), X(e, s), co(), i();
			})(e, { get eventId() {
				return t.state.node.eventId;
			} });
		}, i = (e) => {
			var n = B(), r = Q(n), i = (e) => {
				{
					let n = (e) => {
						var n = B(), r = Q(n), i = (e) => {
							{
								let n = H(A), r = H(A);
								sc(e, {
									get count() {
										return t.state.repliesActionState.replyCount;
									},
									get selected() {
										return t.state.repliesActionState.visible;
									},
									get ariaLabel() {
										return K(n);
									},
									get tooltipContent() {
										return K(r);
									},
									onClick: te
								});
							}
						};
						R(r, (e) => {
							K(k) && e(i);
						}), X(e, n);
					}, r = (e) => {
						let n = H(() => y()?.(t.state.node.eventId));
						var r = B(), i = Q(r), a = (e) => {
							{
								let r = H(() => b()?.(t.state.node.eventId) ?? !1), i = H(() => x()?.(t.state.node.eventId) ?? "");
								gc(e, {
									get count() {
										return K(n).totalCount;
									},
									get expanded() {
										return K(r);
									},
									get ariaLabel() {
										return K(i);
									},
									onToggle: () => S()?.(t.state.node.eventId)
								});
							}
						};
						R(i, (e) => {
							K(n) && K(n).totalCount > 0 && e(a);
						}), X(e, r);
					}, i = H(() => m()(t.state));
					bs(e, {
						get onReplyPost() {
							return h();
						},
						get onQuotePost() {
							return g();
						},
						get onReactionPost() {
							return _();
						},
						get onZapPost() {
							return v();
						},
						get post() {
							return K(i);
						},
						replyExtras: n,
						reactionExtras: r,
						$$slots: {
							replyExtras: !0,
							reactionExtras: !0
						}
					});
				}
			};
			R(r, (e) => {
				m() && e(i);
			}), X(e, n);
		}, w = (e) => {
			let n = H(() => y()?.(t.state.node.eventId));
			var r = B(), i = Q(r), a = (e) => {
				_s(e, {
					get readModel() {
						return K(n);
					},
					get emojiLoadStateByUrl() {
						return u();
					},
					get emojiImageMetaByUrl() {
						return d();
					}
				});
			}, o = H(() => K(n) && K(n).totalCount > 0 && (b()?.(t.state.node.eventId) ?? !1));
			R(i, (e) => {
				K(o) && e(a);
			}), X(e, r);
		}, E = (e) => {
			let r = H(() => n()("common.showActions"));
			Ts(e, {
				get triggerAriaLabel() {
					return K(r);
				},
				get tooltipContent() {
					return K(r);
				},
				enableTooltip: !0,
				get timestamp() {
					return K(D);
				},
				items: (e) => {
					{
						let r = (e) => {
							var r = B(), i = Q(r);
							{
								let e = H(() => t.state.relatedEventsStatus === "loading");
								eo(i, () => ti, (r, i) => {
									i(r, {
										class: "menu-action-button",
										get disabled() {
											return K(e);
										},
										onSelect: () => T()?.(t.state.node.eventId),
										children: (e, t) => {
											var r = r1(), i = $(Q(r), 2), a = q(i, !0);
											Y((e) => U(a, e), [() => n()("postHistory.checkRelatedEvents")]), X(e, r);
										},
										$$slots: { default: !0 }
									});
								});
							}
							X(e, r);
						}, i = H(() => t.getActionItems(t.state));
						gs(e, ho({
							order: "raw-json-first",
							showDeleteSeparator: !0
						}, () => K(i), {
							afterExternalClient: r,
							$$slots: { afterExternalClient: !0 }
						}));
					}
				},
				$$slots: { items: !0 }
			});
		}, ee = H(() => l()?.(t.state.node.event)), O = H(() => s() && c()?.(t.state.node.eventId) ? a : void 0);
		{
			let n = {
				get node() {
					return t.state.node;
				},
				get model() {
					return o()[t.state.node.eventId];
				},
				get loadSensitiveBody() {
					return K(ee);
				},
				get emojiLoadStateByUrl() {
					return u();
				},
				get emojiImageMetaByUrl() {
					return d();
				},
				get scrollRoot() {
					return f();
				},
				get onImageOpen() {
					return p();
				},
				get afterContent() {
					return K(O);
				},
				topActions: e,
				footerLeftExtras: r,
				footerActions: i,
				footerDetails: w,
				footerMenu: E,
				$$slots: {
					topActions: !0,
					footerLeftExtras: !0,
					footerActions: !0,
					footerDetails: !0,
					footerMenu: !0
				}
			};
			{
				ss(n, !0);
				let e = Z(n, "model", 3, void 0), t = Z(n, "loadSensitiveBody", 3, void 0), r = Z(n, "emojiLoadStateByUrl", 19, () => ({})), i = Z(n, "emojiImageMetaByUrl", 19, () => ({})), a = Z(n, "scrollRoot", 3, null), o = Z(n, "onImageOpen", 3, void 0), s = Z(n, "topActions", 3, void 0), c = Z(n, "footerLeftExtras", 3, void 0), l = Z(n, "footerActions", 3, void 0), u = Z(n, "footerDetails", 3, void 0), d = Z(n, "footerMenu", 3, void 0), f = Z(n, "afterContent", 3, void 0);
				vr(ce, {
					get event() {
						return n.node.event;
					},
					get profile() {
						return n.node.profile;
					},
					get model() {
						return e();
					},
					get loadSensitiveBody() {
						return t();
					},
					get emojiLoadStateByUrl() {
						return r();
					},
					get emojiImageMetaByUrl() {
						return i();
					},
					get scrollRoot() {
						return a();
					},
					get onImageOpen() {
						return o();
					},
					get topActions() {
						return s();
					},
					get footerLeftExtras() {
						return c();
					},
					get footerActions() {
						return l();
					},
					get footerDetails() {
						return u();
					},
					get footerMenu() {
						return d();
					},
					get afterContent() {
						return f();
					}
				}), co();
			}
		}
	}
	z(ae);
	var le = $(ae, 2), j = (e) => {
		var t = i1(), r = q(t, !0);
		Y((e) => U(r, e), [() => n()("postHistory.relatedEventsFailed")]), X(e, t);
	};
	R(le, (e) => {
		t.state.relatedEventsStatus === "failed" && e(j);
	});
	var ue = $(le, 2), M = (e) => {
		var n = a1();
		so(n, 21, () => t.state.replyNodeStates, (e) => e.node.eventId, (e, n) => {
			c1(e, {
				get state() {
					return K(n);
				},
				get previewModelByEventId() {
					return o();
				},
				get nodeQuotes() {
					return s();
				},
				get hasNodeQuotes() {
					return c();
				},
				get getSensitiveBodyLoader() {
					return l();
				},
				get emojiLoadStateByUrl() {
					return u();
				},
				get emojiImageMetaByUrl() {
					return d();
				},
				get scrollRoot() {
					return f();
				},
				get onImageOpen() {
					return p();
				},
				get buildPostRecordForNode() {
					return m();
				},
				get onReplyPost() {
					return h();
				},
				get onQuotePost() {
					return g();
				},
				get onReactionPost() {
					return _();
				},
				get onZapPost() {
					return v();
				},
				get getReactionReadModel() {
					return y();
				},
				get isReactionExpanded() {
					return b();
				},
				get getReactionLabel() {
					return x();
				},
				get onToggleReaction() {
					return S();
				},
				get onToggleParent() {
					return C();
				},
				get onRetryParent() {
					return w();
				},
				get onRefreshRelatedEvents() {
					return T();
				},
				get onToggleChildren() {
					return E();
				},
				get onRetryChildren() {
					return ee();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}), z(n), X(e, n);
	};
	R(ue, (e) => {
		t.state.repliesActionState.visible && t.state.replyNodeStates.length > 0 && e(M);
	}), z(ne), Y(() => {
		as(ae, "data-post-history-thread-anchor-scope-id", t.state.anchorEventId), as(ae, "data-post-history-thread-anchor-event-id", t.state.node.eventId), se = ao(ae, "", se, { "--thread-context-indent": K(O) });
	}), X(e, ne), co(), i();
}
var l1 = W("<span class=\"post-history-context-deleted-label post-history-thread-direct-parent-context svelte-nb00ha\"> </span>"), u1 = W("<p class=\"post-history-context-message post-history-thread-direct-parent-context svelte-nb00ha\"> </p>"), d1 = W("<p class=\"post-history-context-message post-history-context-error post-history-thread-direct-parent-context svelte-nb00ha\"> </p> <!>", 1), f1 = W("<div class=\"post-history-thread-parent-panel svelte-nb00ha\"><!> <div class=\"post-history-context-actions svelte-nb00ha\"><!></div></div>"), p1 = W("<div class=\"post-history-thread-replies-panel svelte-nb00ha\"><div class=\"post-history-thread-replies-list svelte-nb00ha\"></div></div>"), m1 = {
	hash: "svelte-nb00ha",
	code: ".post-history-thread-parent-panel.svelte-nb00ha,\n    .post-history-thread-replies-panel.svelte-nb00ha {display:grid;gap:6px;}.post-history-thread-parent-panel.svelte-nb00ha {padding-bottom:4px;}.post-history-thread-replies-list.svelte-nb00ha {display:grid;}.post-history-context-actions.svelte-nb00ha {display:flex;flex-wrap:wrap;gap:6px;}.post-history-thread-direct-parent-context {margin-inline-start:var(--thread-direct-parent-indent);}.post-history-context-button {min-height:28px;padding:2px 6px;color:var(--text-muted);background:transparent;font-size:0.82rem;}\n\n    @media (hover: hover) and (pointer: fine) {.post-history-context-button:hover:not(:disabled) {color:var(--theme);background:color-mix(in srgb, var(--theme) 10%, transparent);}\n    }.post-history-context-message.svelte-nb00ha {margin:0;color:var(--text-muted);font-size:0.82rem;}.post-history-context-deleted-label.svelte-nb00ha {width:fit-content;min-height:28px;padding:2px 6px;color:var(--text-muted);background-color:transparent;border:1px solid var(--btn-border);font-size:0.82rem;font-weight:normal;cursor:default;user-select:none;display:flex;align-items:center;}.post-history-context-error.svelte-nb00ha {color:var(--danger);}"
};
function h1(e, t) {
	ss(t, !0), no(e, m1);
	let n = () => ts(ea, "$_", r), [r, i] = To(), a = Z(t, "previewModelByEventId", 19, () => ({})), o = Z(t, "nodeQuotes", 3, void 0), s = Z(t, "hasNodeQuotes", 3, void 0), c = Z(t, "getSensitiveBodyLoader", 3, void 0), l = Z(t, "emojiLoadStateByUrl", 19, () => ({})), u = Z(t, "emojiImageMetaByUrl", 19, () => ({})), d = Z(t, "scrollRoot", 3, null), f = Z(t, "onImageOpen", 3, void 0), p = Z(t, "buildPostRecordForNode", 3, void 0), m = Z(t, "onReplyPost", 3, void 0), h = Z(t, "onQuotePost", 3, void 0), g = Z(t, "onReactionPost", 3, void 0), _ = Z(t, "onZapPost", 3, void 0), v = Z(t, "getReactionReadModel", 3, void 0), y = Z(t, "isReactionExpanded", 3, void 0), b = Z(t, "getReactionLabel", 3, void 0), x = Z(t, "onToggleReaction", 3, void 0), S = Z(t, "onToggleParent", 3, void 0), C = Z(t, "onRetryParent", 3, void 0), w = Z(t, "onToggleNodeParent", 3, void 0), T = Z(t, "onRetryNodeParent", 3, void 0), E = Z(t, "onRefreshRelatedEvents", 3, void 0), ee = Z(t, "onToggleNodeChildren", 3, void 0), D = Z(t, "onRetryNodeChildren", 3, void 0), O = `${it(-1)}rem`, k = H(() => t.state.parentNode ? {
		anchorEventId: t.state.anchorEventId,
		node: t.state.parentNode,
		parentTargetId: null,
		parentNodeState: null,
		parentExpansion: {
			loadedParent: !1,
			visibleParent: !1,
			loadingParent: !1,
			parentError: null,
			parentMissing: !1,
			parentDeleted: !1,
			showParentLoadingIndicator: !1,
			revalidatingParent: !1,
			loadedChildren: !1,
			visibleChildren: !1,
			loadingChildren: !1,
			revalidatingChildren: !1,
			childrenError: null,
			lastFetchedParentAt: null,
			lastFetchedChildrenAt: null
		},
		parentAlreadyInPath: !0,
		repliesActionState: {
			status: "unloaded",
			visible: !1,
			replies: [],
			replyCount: 0,
			error: null
		},
		replyNodeStates: [],
		isOwnReply: !1,
		depthFromAnchor: -1,
		cycleDetected: !1
	} : null);
	var A = B(), te = Q(A), ne = (e) => {
		var r = f1(), i = G(r), A = (e) => {
			c1(e, {
				get state() {
					return t.state.parentNodeState;
				},
				get previewModelByEventId() {
					return a();
				},
				get nodeQuotes() {
					return o();
				},
				get hasNodeQuotes() {
					return s();
				},
				get getSensitiveBodyLoader() {
					return c();
				},
				get emojiLoadStateByUrl() {
					return l();
				},
				get emojiImageMetaByUrl() {
					return u();
				},
				get scrollRoot() {
					return d();
				},
				get onImageOpen() {
					return f();
				},
				get buildPostRecordForNode() {
					return p();
				},
				get onReplyPost() {
					return m();
				},
				get onQuotePost() {
					return h();
				},
				get onReactionPost() {
					return g();
				},
				get onZapPost() {
					return _();
				},
				get getReactionReadModel() {
					return v();
				},
				get isReactionExpanded() {
					return y();
				},
				get getReactionLabel() {
					return b();
				},
				get onToggleReaction() {
					return x();
				},
				get onToggleParent() {
					return w();
				},
				get onRetryParent() {
					return T();
				},
				get onRefreshRelatedEvents() {
					return E();
				},
				get onToggleChildren() {
					return ee();
				},
				get onRetryChildren() {
					return D();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}, te = (e) => {
			c1(e, {
				get state() {
					return K(k);
				},
				get previewModelByEventId() {
					return a();
				},
				get nodeQuotes() {
					return o();
				},
				get hasNodeQuotes() {
					return s();
				},
				get getSensitiveBodyLoader() {
					return c();
				},
				get emojiLoadStateByUrl() {
					return l();
				},
				get emojiImageMetaByUrl() {
					return u();
				},
				get scrollRoot() {
					return d();
				},
				get onImageOpen() {
					return f();
				},
				get buildPostRecordForNode() {
					return p();
				},
				get onReplyPost() {
					return m();
				},
				get onQuotePost() {
					return h();
				},
				get onReactionPost() {
					return g();
				},
				get onZapPost() {
					return _();
				},
				get getReactionReadModel() {
					return v();
				},
				get isReactionExpanded() {
					return y();
				},
				get getReactionLabel() {
					return b();
				},
				get onToggleReaction() {
					return x();
				},
				get onToggleParent() {
					return w();
				},
				get onRetryParent() {
					return T();
				},
				get onRefreshRelatedEvents() {
					return E();
				},
				get onToggleChildren() {
					return ee();
				},
				get onRetryChildren() {
					return D();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}, ne = (e) => {
			var t = l1(), r = q(t, !0);
			Y((e) => U(r, e), [() => n()("postHistory.replyTargetDeleted")]), X(e, t);
		}, re = (e) => {
			var t = u1(), r = q(t, !0);
			Y((e) => U(r, e), [() => n()("postHistory.contextNotFound")]), X(e, t);
		}, ie = (e) => {
			var t = d1(), r = Q(t), i = q(r, !0), a = $(r, 2);
			oe(a, {
				type: "button",
				className: "post-history-context-button post-history-context-retry-button",
				onClick: () => C()?.(),
				children: (e, t) => {
					fo();
					var r = oo();
					Y((e) => U(r, e), [() => n()("postHistory.contextRetry")]), X(e, r);
				},
				$$slots: { default: !0 }
			}), Y((e) => U(i, e), [() => n()("postHistory.contextFetchFailed")]), X(e, t);
		};
		R(i, (e) => {
			t.state.parentExpansion.visibleParent && t.state.parentNodeState ? e(A) : t.state.parentExpansion.visibleParent && K(k) ? e(te, 1) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted ? e(ne, 2) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentMissing ? e(re, 3) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentError && e(ie, 4);
		});
		var ae = $(i, 2), se = G(ae), ce = (e) => {
			{
				let n = H(() => t.state.parentExpansion.visibleParent && t.state.parentExpansion.showParentLoadingIndicator);
				ls(e, {
					get expanded() {
						return t.state.parentExpansion.visibleParent;
					},
					get loading() {
						return K(n);
					},
					onClick: () => S()?.()
				});
			}
		};
		R(se, (e) => {
			t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted || e(ce);
		}), z(ae), z(r), Y(() => ao(r, `--thread-direct-parent-indent: ${O}`)), X(e, r);
	}, re = (e) => {
		var n = p1(), r = G(n);
		so(r, 21, () => t.state.replyNodeStates, (e) => e.node.eventId, (e, n) => {
			c1(e, {
				get state() {
					return K(n);
				},
				get previewModelByEventId() {
					return a();
				},
				get nodeQuotes() {
					return o();
				},
				get hasNodeQuotes() {
					return s();
				},
				get getSensitiveBodyLoader() {
					return c();
				},
				get emojiLoadStateByUrl() {
					return l();
				},
				get emojiImageMetaByUrl() {
					return u();
				},
				get scrollRoot() {
					return d();
				},
				get onImageOpen() {
					return f();
				},
				get buildPostRecordForNode() {
					return p();
				},
				get onReplyPost() {
					return m();
				},
				get onQuotePost() {
					return h();
				},
				get onReactionPost() {
					return g();
				},
				get onZapPost() {
					return _();
				},
				get getReactionReadModel() {
					return v();
				},
				get isReactionExpanded() {
					return y();
				},
				get getReactionLabel() {
					return b();
				},
				get onToggleReaction() {
					return x();
				},
				get onToggleParent() {
					return w();
				},
				get onRetryParent() {
					return T();
				},
				get onRefreshRelatedEvents() {
					return E();
				},
				get onToggleChildren() {
					return ee();
				},
				get onRetryChildren() {
					return D();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}), z(r), z(n), X(e, n);
	};
	R(te, (e) => {
		t.section === "parent" && t.state.parentTargetId ? e(ne) : t.section === "children" && t.state.repliesActionState.visible && t.state.replyNodeStates.length > 0 && e(re, 1);
	}), X(e, A), co(), i();
}
var g1 = W("<div class=\"open-in-new-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), _1 = W("<div class=\"find_in_page-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), v1 = W("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), y1 = W("<!> <!> <!> <!> <!>", 1), b1 = W("<p role=\"status\"> </p>"), x1 = W("<!> <!> <!> <!>", 1);
function S1(e, t) {
	ss(t, !0);
	let n = () => ts(ea, "$_", r), [r, i] = To(), a = (e, t = es) => {
		var n = B(), r = Q(n), i = (e) => {
			mc(e, {
				get totalMsat() {
					return o().totalMsat;
				},
				get count() {
					return o().count;
				},
				get expanded() {
					return s();
				},
				get onToggle() {
					return c();
				}
			});
		};
		R(r, (e) => {
			o() && c() && e(i);
		}), X(e, n);
	}, o = Z(t, "zapReadModel", 3, null), s = Z(t, "zapsExpanded", 3, !1), c = Z(t, "onToggleZaps", 3, void 0), l = Z(t, "rxNostr", 3, void 0), u = H(() => !!o() && o().count > 0);
	var d = x1(), p = Q(d);
	{
		let e = (e) => {
			{
				let n = (e) => {
					var n = B(), r = Q(n), i = (e) => {
						sc(e, {
							get count() {
								return t.graphState.repliesActionState.replyCount;
							},
							get selected() {
								return t.graphState.repliesActionState.visible;
							},
							get ariaLabel() {
								return t.repliesActionLabel;
							},
							get tooltipContent() {
								return t.repliesActionLabel;
							},
							get onClick() {
								return t.onRepliesAction;
							}
						});
					};
					R(r, (e) => {
						t.graphState.repliesActionState.status === "loaded" && t.graphState.repliesActionState.replyCount > 0 && e(i);
					}), X(e, n);
				}, r = (e) => {
					var n = B(), r = Q(n), i = (e) => {
						gc(e, {
							get count() {
								return t.graphState.reactionSummary.totalCount;
							},
							get expanded() {
								return t.reactionsExpanded;
							},
							get ariaLabel() {
								return t.reactionsActionLabel;
							},
							get onToggle() {
								return t.onToggleReactions;
							}
						});
					};
					R(r, (e) => {
						t.graphState.reactionSummary.totalCount > 0 && e(i);
					}), X(e, n);
				}, i = H(() => K(u) && c() ? a : void 0);
				bs(e, {
					get onReactionPost() {
						return t.onReactionPost;
					},
					get onZapPost() {
						return t.onZapPost;
					},
					get zapExtras() {
						return K(i);
					},
					get post() {
						return t.post;
					},
					get onReplyPost() {
						return t.onReplyPost;
					},
					get onQuotePost() {
						return t.onQuotePost;
					},
					replyExtras: n,
					reactionExtras: r,
					$$slots: {
						replyExtras: !0,
						reactionExtras: !0
					}
				});
			}
		}, i = (e) => {
			let i = H(() => n()("common.showActions"));
			var a = B(), o = Q(a), s = (e) => {
				{
					let a = (e) => {
						var r = y1(), i = Q(r);
						eo(i, () => ti, (e, n) => {
							n(e, {
								class: "menu-action-button",
								get onSelect() {
									return t.onOpenExternalClient;
								},
								children: (e, n) => {
									var r = g1(), i = $(Q(r), 2), a = q(i, !0);
									Y(() => U(a, t.externalClientLabel)), X(e, r);
								},
								$$slots: { default: !0 }
							});
						});
						var a = $(i, 2);
						eo(a, () => _c, (e, t) => {
							t(e, { class: "post-history-menu-separator" });
						});
						var o = $(a, 2);
						{
							let e = H(() => t.graphState.relatedEventsStatus === "loading");
							eo(o, () => ti, (r, i) => {
								i(r, {
									class: "menu-action-button",
									get disabled() {
										return K(e);
									},
									get onSelect() {
										return t.onRefreshRelatedEvents;
									},
									children: (e, t) => {
										var r = _1(), i = $(Q(r), 2), a = q(i, !0);
										Y((e) => U(a, e), [() => n()("postHistory.checkRelatedEvents")]), X(e, r);
									},
									$$slots: { default: !0 }
								});
							});
						}
						var s = $(o, 2), c = (e) => {
							var r = B(), i = Q(r);
							eo(i, () => ti, (e, r) => {
								r(e, {
									class: "menu-action-button",
									get onSelect() {
										return t.onShowSurroundingPosts;
									},
									children: (e, t) => {
										var r = v1(), i = $(Q(r), 2), a = q(i, !0);
										Y((e) => U(a, e), [() => n()("postHistory.showSurroundingPosts")]), X(e, r);
									},
									$$slots: { default: !0 }
								});
							}), X(e, r);
						};
						R(s, (e) => {
							t.isSearchMode && e(c);
						});
						var l = $(s, 2);
						{
							let e = H(() => !!(t.onReplyPost || t.onQuotePost)), n = H(() => t.getActionItems());
							gs(l, ho({
								order: "standard",
								get showDeleteSeparator() {
									return K(e);
								}
							}, () => K(n)));
						}
						X(e, r);
					}, o = H(() => wr(t.post.postedAt, ts(oi, "$locale", r)));
					Ts(e, {
						lazy: !0,
						get open() {
							return t.menuOpen;
						},
						get onOpenChange() {
							return t.onMenuOpenChange;
						},
						get triggerAriaLabel() {
							return K(i);
						},
						get tooltipContent() {
							return K(i);
						},
						enableTooltip: !0,
						get timestamp() {
							return K(o);
						},
						items: a,
						$$slots: { items: !0 }
					});
				}
			};
			R(o, (e) => {
				t.showTimestampMenu && e(s);
			}), X(e, a);
		}, o = H(() => t.showTimestampMenu ? mn(t.post.postedAt) : ""), s = H(() => !!t.post.deletedAt);
		f(p, {
			get formattedDate() {
				return K(o);
			},
			get dimmed() {
				return K(s);
			},
			actions: e,
			trailing: i,
			$$slots: {
				actions: !0,
				trailing: !0
			}
		});
	}
	var m = $(p, 2), h = (e) => {
		var t = b1(), r = q(t, !0);
		Y((e) => U(r, e), [() => n()("postHistory.relatedEventsFailed")]), X(e, t);
	};
	R(m, (e) => {
		t.graphState.relatedEventsStatus === "failed" && e(h);
	});
	var g = $(m, 2), _ = (e) => {
		_s(e, {
			get readModel() {
				return t.graphState.reactionReadModel;
			},
			get emojiLoadStateByUrl() {
				return t.emojiLoadStateByUrl;
			},
			get emojiImageMetaByUrl() {
				return t.emojiImageMetaByUrl;
			}
		});
	};
	R(g, (e) => {
		t.graphState.reactionSummary.totalCount > 0 && t.reactionsExpanded && e(_);
	});
	var v = $(g, 2), y = (e) => {
		oc(e, {
			get readModel() {
				return o();
			},
			get rxNostr() {
				return l();
			}
		});
	};
	R(v, (e) => {
		K(u) && o() && s() && e(y);
	}), X(e, d), co(), i();
}
var C1 = function() {
	let e = 0, t = 0, n = !1, r = null, i = null, a = null;
	async function o(e) {
		if (!e.released) try {
			await e.release();
		} catch {}
	}
	function s() {
		let e = i;
		return i = null, a?.(), a = null, e;
	}
	function c() {
		let e = s();
		e && o(e);
	}
	async function l() {
		if (e === 0 || r?.visibilityState !== "visible" || n || i && !i.released) return;
		s(), n = !0;
		let c = t;
		try {
			if (typeof navigator > "u" || typeof navigator.wakeLock?.request != "function") return;
			let n = await navigator.wakeLock.request("screen");
			if (c !== t || e === 0 || r?.visibilityState !== "visible" || n.released) {
				await o(n);
				return;
			}
			i = n;
			let l = () => {
				i === n && s();
			};
			n.addEventListener("release", l), a = () => n.removeEventListener("release", l);
		} catch {} finally {
			n = !1, c !== t && l();
		}
	}
	function u() {
		r?.visibilityState === "visible" ? l() : (t += 1, c());
	}
	return { acquire() {
		e++ === 0 && (r = typeof document > "u" ? null : document, r?.addEventListener("visibilitychange", u)), l();
		let n = !1;
		return () => {
			n || (n = !0, --e > 0 || (t += 1, r?.removeEventListener("visibilitychange", u), r = null, c()));
		};
	} };
}(), w1 = "postHistoryImportedRanges:", T1 = new class {
	db;
	now;
	constructor(e = Et, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e, t) {
		return this.db.transaction("r", this.db.postHistoryCitrineRanges, this.db.postHistoryWriteGeneration, async () => {
			let n = await nr(this.db, e), r = (await this.db.postHistoryCitrineRanges.get(`${w1}${e}:${t}`))?.value, i = function(e, t, n) {
				return e?.schemaVersion === 1 && e.source === "citrine-backup" && e.ownerPubkeyHex === t && e.kindsKey === n && Array.isArray(e.ranges) ? ur(e.ranges) : [];
			}(r, e, t);
			return {
				schemaVersion: 1,
				source: "citrine-backup",
				ownerPubkeyHex: e,
				kindsKey: t,
				localRevision: n,
				ranges: r?.localRevision === n ? i : []
			};
		});
	}
	async record(e) {
		return this.db.transaction("rw", this.db.postHistoryCitrineRanges, this.db.postHistoryWriteGeneration, async () => {
			await Er(this.db, e);
			let t = await this.get(e.ownerPubkeyHex, e.kindsKey), n = ur([...t.ranges, e.range]);
			if (JSON.stringify(n) === JSON.stringify(t.ranges)) return !1;
			let r = await nr(this.db, e.ownerPubkeyHex);
			return await this.db.postHistoryCitrineRanges.put({
				id: `${w1}${e.ownerPubkeyHex}:${e.kindsKey}`,
				ownerPubkeyHex: e.ownerPubkeyHex,
				value: {
					schemaVersion: 1,
					source: "citrine-backup",
					ownerPubkeyHex: e.ownerPubkeyHex,
					kindsKey: e.kindsKey,
					localRevision: r,
					ranges: n
				},
				updatedAt: this.now()
			}), await Er(this.db, e), !0;
		});
	}
}(), E1 = 250;
function e0(e) {
	return e.tags.filter((e) => e[0] === "e" && Tc(e[1])).length;
}
var t0 = new class {
	verificationSessionFactory;
	getLocalRevision;
	importedRangesRepository;
	postHistoryRepository;
	deletionRequestsRepository;
	sensitivePayloadRepository;
	constructor(e = {}) {
		this.verificationSessionFactory = e.verificationSessionFactory ?? p, this.getLocalRevision = e.getLocalRevision ?? ((e) => nr(Et, e)), this.importedRangesRepository = e.importedRangesRepository ?? T1, this.postHistoryRepository = e.postHistoryRepository ?? ni, this.deletionRequestsRepository = e.deletionRequestsRepository ?? Tn, this.sensitivePayloadRepository = e.sensitivePayloadRepository ?? _i;
	}
	async importFile(e) {
		let t = {
			status: "completed",
			nonEmptyLineCount: 0,
			invalidJsonCount: 0,
			invalidStructureCount: 0,
			invalidIdOrSignatureCount: 0,
			fileDuplicateCount: 0,
			otherAccountCount: 0,
			unsupportedKindCount: 0,
			uniquePostEventCount: 0,
			insertedPostCount: 0,
			updatedPostCount: 0,
			unchangedPostCount: 0,
			failedPostEventCount: 0,
			uniqueDeletionEventCount: 0,
			validDeletionETagCount: 0,
			insertedDeletionRequestCount: 0,
			updatedDeletionRequestCount: 0,
			unchangedDeletionRequestCount: 0,
			unsupportedDeletionEventCount: 0,
			failedDeletionEventCount: 0,
			appliedDeletionPostCount: 0,
			uniquePayloadEventCount: 0,
			savedPayloadCandidateCount: 0,
			failedPayloadEventCount: 0
		}, n = /* @__PURE__ */ new Set(), r = [], i = !1, a = !1, o = !1, s = null, c = null, l = !0, u = 0, d = /^citrine-([1-9]\d*)\.jsonl$/.exec(e.file.name ?? "")?.[1], f = d !== void 0 && Number.isSafeInteger(Number(d)) && Number(d) <= 864e13, p = Math.floor(Math.min(Number(d), Date.now()) / 1e3), m = null, h = Number.isFinite(e.file.size) && e.file.size > 0 ? e.file.size : 0, g = 0, _ = () => t.invalidJsonCount > 0 || t.invalidStructureCount > 0 || t.invalidIdOrSignatureCount > 0, v = () => e.signal?.aborted ? "cancelled" : e.getCurrentPubkeyHex() === e.ownerPubkeyHex ? o ? t.nonEmptyLineCount > 0 ? "partial" : "failed" : a ? "cancelled" : null : "account-changed", y = (n = !1) => {
			if (!e.onProgress) return;
			let r = performance.now();
			!n && m !== null && r - m < E1 || (m = r, e.onProgress({
				result: function(e) {
					return { ...e };
				}(t),
				processedBytes: g,
				totalBytes: h
			}));
		}, b = (e) => {
			e <= 0 || (g = Math.min(h, Math.max(g, g + e)));
		};
		try {
			t.localRevision = await this.getLocalRevision(e.ownerPubkeyHex);
		} catch {
			return t.status = "failed", y(!0), t;
		}
		let x, S = null, C, w = () => {
			x?.cancel().catch(() => void 0);
		};
		try {
			try {
				await (C = this.verificationSessionFactory({
					signal: e.signal,
					onFatal: (e) => {
						S = e, w();
					}
				})).ready;
			} catch {
				return t.status = v() ?? "failed", y(!0), t;
			}
			let d = C, m = {
				ownerPubkeyHex: e.ownerPubkeyHex,
				expectedRevision: t.localRevision,
				isActive: () => v() === null
			}, g = async () => {
				try {
					await this.getLocalRevision(e.ownerPubkeyHex) !== m.expectedRevision && (a = !0);
				} catch {
					o = !0;
				}
				return v();
			}, T = async () => {
				let n = await g();
				if (n) return r.length = 0, n;
				if (r.length === 0) return v();
				let o = v();
				if (o) return r.length = 0, o;
				let s = r.filter((e) => e.type === "post").map((e) => ({
					event: e.event,
					attestation: e.attestation
				})), c = r.filter((e) => e.type === "deletion").map((e) => ({
					event: e.event,
					attestation: e.attestation
				})), l = r.filter((e) => e.type === "payload").map((e) => ({
					event: e.event,
					attestation: e.attestation
				}));
				if (r.length = 0, s.length > 0) try {
					let e = await this.postHistoryRepository.upsertFetchedEvents({
						events: s,
						localWriteScope: m
					});
					if (e.applied === !1) return a = !0, v();
					t.insertedPostCount += e.insertedCount, t.updatedPostCount += e.updatedCount, t.unchangedPostCount += e.unchangedCount, t.appliedDeletionPostCount += e.appliedDeletionCount;
				} catch (e) {
					if (e instanceof hi) return a = !0, v();
					t.failedPostEventCount += s.length, i = !0;
				}
				let u = v();
				if (u) return u;
				if (c.length > 0) try {
					let n = await this.deletionRequestsRepository.upsertImportedDeletionEvents({
						ownerPubkeyHex: e.ownerPubkeyHex,
						deletionEvents: c,
						localWriteScope: m
					});
					t.insertedDeletionRequestCount += n.insertedCount, t.updatedDeletionRequestCount += n.updatedCount, t.unchangedDeletionRequestCount += n.unchangedCount, t.unsupportedDeletionEventCount += n.ignoredCount, t.appliedDeletionPostCount += n.appliedDeletionCount;
				} catch (e) {
					if (e instanceof hi) return a = !0, v();
					t.failedDeletionEventCount += c.length, i = !0;
				}
				for (let e of l) {
					let n = v();
					if (n) return n;
					try {
						await this.sensitivePayloadRepository.putCandidate({
							...e,
							localWriteScope: m
						}), t.savedPayloadCandidateCount += 1;
					} catch (e) {
						if (e instanceof hi) return a = !0, v();
						t.failedPayloadEventCount += 1, i = !0;
					}
				}
				return y(), g();
			}, E = (t) => {
				if (t.trim().length === 0) return Promise.resolve({ type: "empty" });
				let n;
				try {
					n = JSON.parse(t);
				} catch {
					return Promise.resolve({
						type: "rejected",
						counter: "invalidJsonCount"
					});
				}
				if (!el(n)) return Promise.resolve({
					type: "rejected",
					counter: "invalidStructureCount"
				});
				let r = n;
				return r.pubkey === e.ownerPubkeyHex ? !ma(r.kind) && ![36, 5].includes(r.kind) ? Promise.resolve({
					type: "rejected",
					counter: "unsupportedKindCount"
				}) : d.verify(r).then((e) => ({
					type: "verified",
					verified: e
				}), () => ({ type: "fatal" })) : Promise.resolve({
					type: "rejected",
					counter: "otherAccountCount"
				});
			}, ee = [], D = () => {
				let e = v();
				if (e) throw Error(e);
				if (S) throw S;
			}, O = async (e = !1) => {
				D();
				let i = await ee.shift();
				if (e && await g(), D(), i.type === "fatal") throw Error("post_history_import_worker_failed");
				if (i.type === "empty") return;
				if (i.type === "bytes") {
					b(i.count), y();
					return;
				}
				if (t.nonEmptyLineCount += 1, i.type === "rejected") {
					t[i.counter] += 1;
					return;
				}
				let a = i.verified;
				if (!a) {
					t.invalidIdOrSignatureCount += 1;
					return;
				}
				let o = a.event;
				if (n.has(o.id)) t.fileDuplicateCount += 1;
				else {
					if (n.add(o.id), o.kind === 36) t.uniquePayloadEventCount += 1, r.push({
						type: "payload",
						...a
					});
					else if (ma(o.kind)) t.uniquePostEventCount += 1, !Number.isSafeInteger(o.created_at) || o.created_at < 0 || o.created_at >= 2 ** 53 - 1 ? l = !1 : o.created_at <= p && (s = Math.min(s ?? o.created_at, o.created_at), c = Math.max(c ?? o.created_at, o.created_at)), r.push({
						type: "post",
						...a
					});
					else if (o.kind === 5) {
						t.uniqueDeletionEventCount += 1;
						let e = e0(o);
						if (t.validDeletionETagCount += e, e === 0) {
							t.unsupportedDeletionEventCount += 1;
							return;
						}
						r.push({
							type: "deletion",
							...a
						});
					}
					if (r.length >= 500) {
						let e = await T();
						if (e) throw Error(e);
					}
				}
			}, k = performance.now(), A = async (e) => {
				ee.length >= 32 && await O(), D(), ee.push(e()), performance.now() - k >= 8 && (await new Promise((e) => setTimeout(e, 0)), k = performance.now(), D());
			}, te = async (e = !1) => {
				for (; ee.length;) await O(e);
			};
			try {
				x = e.file.stream().getReader();
			} catch {
				return t.status = "failed", y(!0), t;
			}
			e.signal?.addEventListener("abort", w, { once: !0 });
			let ne = new TextDecoder("utf-8", { fatal: !0 }), re = "", ie = !1, ae = (e, t = !1) => {
				try {
					return ne.decode(e, { stream: t });
				} catch (e) {
					throw ie = !0, e;
				}
			};
			try {
				for (;;) {
					D();
					let e;
					try {
						e = await x.read();
					} catch (e) {
						throw ie = !0, e;
					}
					if (D(), e.done) {
						(re += ae()).length > 0 && await A(() => E(re.replace(/\r$/, "")));
						break;
					}
					u += e.value.byteLength, re += ae(e.value, !0);
					let t = re.split("\n");
					re = t.pop() ?? "";
					for (let e of t) await A(() => E(e.replace(/\r$/, "")));
					let n = e.value.byteLength;
					await A(() => Promise.resolve({
						type: "bytes",
						count: n
					}));
				}
				await te();
			} catch {
				if (w(), await g(), ie && !S && !v()) try {
					await te(!0);
				} catch {}
				ee.length = 0;
				let e = v();
				return e ? (t.status = e, r.length = 0) : t.status = await T() || "partial", y(!0), t;
			} finally {
				e.signal?.removeEventListener("abort", w), x.releaseLock();
			}
			let oe = await T();
			if (oe) return t.status = oe, y(!0), t;
			if (S) return t.status = "partial", y(!0), t;
			if (t.status = i || _() ? "partial" : "completed", f && t.status === "completed" && u === h && l && s !== null && c !== null && t.insertedPostCount + t.updatedPostCount + t.unchangedPostCount === t.uniquePostEventCount) try {
				t.restoredRangeChanged = await this.importedRangesRepository.record({
					...m,
					kindsKey: xa([...Te]),
					isActive: () => m.isActive() && !S,
					range: {
						since: s,
						until: c
					}
				});
			} catch (e) {
				S && !v() ? t.status = "partial" : e instanceof hi ? (a = !0, t.status = v()) : (t.status = "partial", t.restoredRangeSaveFailed = !0);
			}
			return y(!0), t;
		} finally {
			w(), C?.dispose();
		}
	}
}(), n0 = W("<div class=\"xmark-icon svg-icon svelte-1qfqhib\" aria-hidden=\"true\"></div>"), r0 = W("<span class=\"import-icon svg-icon svelte-1qfqhib\" aria-hidden=\"true\"></span> <span> </span>", 1), i0 = W("<div aria-live=\"polite\"> </div>"), a0 = W("<div class=\"import-progress-indicator\"></div>"), o0 = W("<div class=\"import-progress svelte-1qfqhib\"><!> <div class=\"import-progress-summary svelte-1qfqhib\"><span class=\"import-progress-metric svelte-1qfqhib\"><span> </span> <span class=\"import-progress-number svelte-1qfqhib\"> </span></span> <span class=\"import-progress-metric svelte-1qfqhib\"><span> </span> <span class=\"import-progress-number svelte-1qfqhib\"> </span></span> <span class=\"import-progress-metric svelte-1qfqhib\"><span> </span> <span class=\"import-progress-number svelte-1qfqhib\"> </span></span></div> <!></div>"), s0 = W("<div class=\"import-results svelte-1qfqhib\"><section aria-labelledby=\"post-history-import-input-heading\" class=\"svelte-1qfqhib\"><h3 id=\"post-history-import-input-heading\" class=\"svelte-1qfqhib\"> </h3> <dl class=\"svelte-1qfqhib\"><div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div></dl></section> <section aria-labelledby=\"post-history-import-post-heading\" class=\"svelte-1qfqhib\"><h3 id=\"post-history-import-post-heading\" class=\"svelte-1qfqhib\"> </h3> <dl class=\"svelte-1qfqhib\"><div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div></dl></section> <section aria-labelledby=\"post-history-import-deletion-heading\" class=\"svelte-1qfqhib\"><h3 id=\"post-history-import-deletion-heading\" class=\"svelte-1qfqhib\"> </h3> <dl class=\"svelte-1qfqhib\"><div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div></dl></section></div>"), c0 = W("<div class=\"import-heading svelte-1qfqhib\"><h2 class=\"svelte-1qfqhib\"> </h2> <p class=\"svelte-1qfqhib\"> </p></div> <input class=\"visually-hidden import-file-input\" type=\"file\"/> <div role=\"presentation\"><!> <p class=\"import-drop-hint svelte-1qfqhib\"> </p></div> <!> <!>", 1), l0 = {
	hash: "svelte-1qfqhib",
	code: ".import-heading.svelte-1qfqhib {width:100%;text-align:left;}.import-heading.svelte-1qfqhib h2:where(.svelte-1qfqhib),\n    .import-heading.svelte-1qfqhib p:where(.svelte-1qfqhib) {margin:0;}.import-heading.svelte-1qfqhib h2:where(.svelte-1qfqhib) {font-size:1.1rem;}.import-heading.svelte-1qfqhib p:where(.svelte-1qfqhib) {margin-top:6px;color:var(--text-muted);font-size:0.88rem;line-height:1.5;}.post-history-import-file-button {margin-top:0;}.import-drop-zone.svelte-1qfqhib {width:100%;margin-top:16px;padding:0;border:1px dashed transparent;border-radius:var(--radius);text-align:center;transition:background-color 120ms ease, border-color 120ms ease;}.import-drop-zone-active.svelte-1qfqhib {border-color:var(--accent-color);background:color-mix(in srgb, var(--accent-color), transparent 90%);}.import-drop-hint.svelte-1qfqhib {display:none;margin:8px 0 0;color:var(--text-muted);font-size:0.8rem;}\n\n    @media (hover: hover) and (pointer: fine) {.import-drop-zone.svelte-1qfqhib {min-height:136px;box-sizing:border-box;padding:20px 16px 28px;}.import-drop-hint.svelte-1qfqhib {display:block;}\n    }.import-icon.svelte-1qfqhib {mask-image:var(--ehagaki-icon-636c6f75645f646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.xmark-icon.svelte-1qfqhib {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.import-progress.svelte-1qfqhib {width:100%;margin-top:12px;}.import-progress-status.svelte-1qfqhib {margin-bottom:8px;color:var(--text);font-size:0.9rem;}.import-progress-status-error.svelte-1qfqhib {color:var(--error-color, #d32f2f);}.import-progress-summary.svelte-1qfqhib {display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;margin-bottom:8px;color:var(--text-muted);font-size:0.82rem;font-variant-numeric:tabular-nums;}.import-progress-metric.svelte-1qfqhib {display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;}.import-progress-number.svelte-1qfqhib {color:var(--text);text-align:center;}.import-progress-root {width:100%;height:12px;border-radius:999px;background-color:color-mix(in srgb, var(--text) 12%, transparent);overflow:hidden;}.import-progress-indicator {width:100%;height:100%;border-radius:inherit;background-color:var(--theme);transition:translate 0.3s ease;}\n\n    @media (prefers-reduced-motion: reduce) {.import-progress-indicator {transition:none;}\n    }.import-results.svelte-1qfqhib {display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;width:100%;margin-top:12px;}.import-results.svelte-1qfqhib section:where(.svelte-1qfqhib) {min-width:0;padding:10px;border:1px solid var(--border-hr);border-radius:var(--radius);}.import-results.svelte-1qfqhib h3:where(.svelte-1qfqhib) {margin:0 0 8px;font-size:0.9rem;}.import-results.svelte-1qfqhib dl:where(.svelte-1qfqhib),\n    .import-results.svelte-1qfqhib dl:where(.svelte-1qfqhib) div:where(.svelte-1qfqhib) {margin:0;}.import-results.svelte-1qfqhib dl:where(.svelte-1qfqhib) div:where(.svelte-1qfqhib) {display:flex;justify-content:space-between;gap:8px;padding-block:3px;font-size:0.8rem;}.import-results.svelte-1qfqhib dt:where(.svelte-1qfqhib) {min-width:0;color:var(--text-muted);}.import-results.svelte-1qfqhib dd:where(.svelte-1qfqhib) {flex:0 0 auto;font-variant-numeric:tabular-nums;}.post-history-import-dialog {max-width:min(760px, calc(100% - 10px));}\n\n    @media (max-width: 680px) {.import-progress-summary.svelte-1qfqhib {grid-template-columns:1fr;}.import-progress-metric.svelte-1qfqhib {flex-direction:row;justify-content:space-between;gap:6px;}.import-progress-number.svelte-1qfqhib {text-align:right;}.import-results.svelte-1qfqhib {grid-template-columns:1fr;}\n    }"
};
wa(["change"]);
function u0(e, t, n = Date.now) {
	let r = !1, i = new Map(t.map((e) => [e, {
		ids: /* @__PURE__ */ new Set(),
		successAt: null,
		rejected: !1,
		listeners: /* @__PURE__ */ new Set()
	}])), a = (e) => i.get(nl.normalizeExternalRelayUrl(e) ?? ""), o = (e) => {
		e.ids.clear(), e.successAt = null, e.rejected = !1;
	}, s = [
		e.createOutgoingMessageObservable?.().subscribe((e) => {
			let t = a(e.to), n = e.message;
			if (!t || !Array.isArray(n) || n[0] !== "AUTH") return;
			let r = n[1];
			if (r && typeof r == "object" && "id" in r && typeof r.id == "string") for (t.ids.add(r.id), t.rejected = !1; t.ids.size > 4;) t.ids.delete(t.ids.keys().next().value);
		}),
		e.createAllMessageObservable?.().subscribe((e) => {
			let t = a(e.from);
			t && (e.type === "AUTH" && o(t), e.type === "OK" && t.ids.delete(e.eventId) && (e.ok ? t.successAt = n() : t.rejected = !0), t.listeners.forEach((e) => e()));
		}),
		e.createConnectionStateObservable?.().subscribe((e) => {
			if (e.state !== "connected") {
				let t = a(e.from);
				t && o(t), t?.listeners.forEach((e) => e());
			}
		})
	];
	return {
		wait(e, t, i, o = n() + t) {
			return new Promise((s) => {
				let c = a(e), l, u = !1, d = (e) => {
					u || (u = !0, l !== void 0 && clearTimeout(l), c?.listeners.delete(p), i.removeEventListener("abort", f), s(e));
				}, f = () => d("cancelled"), p = () => {
					r || i.aborted ? f() : c?.successAt !== null && c?.successAt !== void 0 ? d(c.successAt <= o ? "success" : "timeout") : c?.rejected && !c.ids.size && d("rejected");
				};
				c?.listeners.add(p), i.addEventListener("abort", f, { once: !0 }), l = setTimeout(() => d("timeout"), Math.max(1, Math.min(t, o - n()))), p();
			});
		},
		dispose() {
			r = !0, s.forEach((e) => e?.unsubscribe()), i.forEach((e) => e.listeners.forEach((e) => e())), i.clear();
		}
	};
}
function d0(e) {
	let t = Object.entries(e.issueCounts).filter(([, e]) => (e ?? 0) > 0);
	return t.length === 1 && t[0][0] === "ambiguous";
}
var f0 = {
	windowSeconds: 2592e3,
	limit: 250,
	concurrency: 4,
	pageTimeoutMs: ht,
	authTimeoutMs: 3e4,
	relayTimeoutMs: 18e5,
	operationTimeoutMs: 72e5,
	maxRequests: 1e4,
	maxBoundaryIds: 1e3
}, p0 = 100, m0 = 500;
function h0(e) {
	let t = e.relayOutcomes?.[0];
	return e.status === "success" && t?.termination === "eose" && t.eoseReceived && t.verificationDrained && !e.errorRelayUrls.length && !e.downRelayUrls.length && !e.page?.bufferLimited;
}
var g0 = new class {
	deps;
	activeRuntimes = /* @__PURE__ */ new WeakSet();
	constructor(e = {}) {
		this.deps = e;
	}
	start(e) {
		if (this.activeRuntimes.has(e.rxNostr)) throw Error("A post-history full scan is already running");
		this.activeRuntimes.add(e.rxNostr);
		let t = this.deps.now ?? Date.now, n = {
			...f0,
			...this.deps.options
		}, r = t(), i = Math.max(0, Math.floor(r / 1e3)), a = ui(e.relayConfig), o = nn(e.relayConfig), s = [...Te], c = new AbortController(), l = /* @__PURE__ */ new Set(), u = null, d = !1, f = !1, p = !1, m = 0, h = a.map((e) => ({
			relayUrl: e,
			status: "running",
			phase: "pending",
			receivedCount: 0,
			requestCount: 0,
			issueCounts: {},
			rangeSamples: []
		})), g = {
			phase: "fetching",
			elapsedMs: 0,
			receivedCount: 0,
			insertedCount: 0,
			updatedCount: 0,
			finishedRelayCount: 0,
			targetRelayCount: a.length,
			relays: []
		}, _ = () => {
			g.phase = h.some((e) => e.status === "running" && e.phase === "auth") ? "auth" : "fetching", g.elapsedMs = Math.max(0, t() - r), g.finishedRelayCount = h.filter((e) => e.status !== "running").length, g.relays = h.map(({ relayUrl: e, status: t, phase: n, receivedCount: r, hasMatchedLocalEvents: i, issueCounts: a }) => ({
				relayUrl: e,
				status: t,
				phase: n,
				receivedCount: r,
				hasMatchedLocalEvents: i,
				issueCounts: { ...a }
			})), e.onProgress?.({ ...g });
		}, v = (e = !1) => {
			u = e ? "stale-cancelled" : u ?? "cancelled", c.abort(), l.forEach((e) => e.cancel());
		}, y = () => {
			let t = e.getCurrentScope(), n = t.ownerPubkeyHex === e.ownerPubkeyHex && t.rxNostr === e.rxNostr && nn(t.relayConfig) === o;
			return n || v(!0), n && !c.signal.aborted;
		}, b = () => v();
		e.signal?.addEventListener("abort", b, { once: !0 }), e.signal?.aborted && v();
		let x = u0(e.rxNostr, a, t), S = (e, t, n) => {
			e.issueCounts[t] = (e.issueCounts[t] ?? 0) + 1, e.rangeSamples.length < 16 && e.rangeSamples.push({
				since: n.since,
				until: n.until
			});
		};
		return _(), {
			promise: (async () => {
				try {
					let a = await (this.deps.createScope ?? re)({
						ownerPubkeyHex: e.ownerPubkeyHex,
						rxNostr: e.rxNostr,
						relayConfig: e.relayConfig,
						kinds: s,
						getRelayConfig: () => e.getCurrentScope().relayConfig,
						isActive: y
					});
					m = a.expectedRevision;
					let o = this.deps.persistBatch ?? M, b = this.deps.fetchRelayPage ?? St.fetchRelayPage.bind(St), C = async (e, t, n) => {
						if (!y() || d) return;
						let r = await o(e, t, n, a);
						r.applied === !1 ? !u && !d && v(!0) : (f = !0, g.insertedCount += r.insertedCount, g.updatedCount += r.updatedCount, _());
					}, w = (e, t) => C(e.events, e.fetchedAt, t), T = async () => {
						let e = await o([], t(), [], a);
						return e.applied === !1 && !u && !d && v(!0), y() && e.applied !== !1;
					}, E = async () => {
						try {
							let t = await this.deps.loadNegentropy?.();
							if (!t || !y()) return null;
							let n = await t.readPostHistoryNegentropySeeds({
								owner: e.ownerPubkeyHex,
								kinds: s,
								until: i,
								isActive: y
							});
							return {
								transport: t,
								seeds: n,
								seedsById: new Map(n.map((e) => [e.id, e]))
							};
						} catch {
							return null;
						}
					}, ee, D = async (a) => {
						let o = t() + n.relayTimeoutMs, f = () => Math.min(o, r + n.operationTimeoutMs) - t(), m = async (t, r) => {
							a.requestCount += 1, a.phase = "fetching", _();
							let i = b(e.rxNostr, {
								relayUrl: a.relayUrl,
								pubkeyHex: e.ownerPubkeyHex,
								kinds: s,
								limit: r?.length ?? n.limit,
								since: t.since,
								until: t.until,
								timeoutMs: Math.max(1, Math.min(n.pageTimeoutMs, f())),
								...r ? { ids: r } : {}
							}), o;
							l.add(i);
							try {
								o = await i.promise;
							} finally {
								l.delete(i);
							}
							return !y() || d ? null : (a.requestCount += Math.max(0, (o.page?.requestCount ?? 1) - 1), g.receivedCount += o.rawCount, a.receivedCount += o.rawCount, _(), p ||= o.events.length > 0 || o.eoseRelayUrls.length > 0, o);
						}, h = async () => {
							if (!this.deps.loadNegentropy || !y()) return !1;
							a.phase = "fetching", _();
							let r = await (ee ??= E());
							if (!r || !y() || f() <= 0 || !await T()) return !1;
							let o = {
								since: 0,
								until: i
							}, l = await r.transport.reconcilePostHistoryRelay({
								relayUrl: a.relayUrl,
								filter: {
									authors: [e.ownerPubkeyHex],
									kinds: s,
									...o
								},
								seed: r.seeds,
								timeoutMs: Math.min(n.pageTimeoutMs, f()),
								signal: c.signal
							});
							if (!l || !y() || !await T()) return !1;
							let u = tr.get(a.relayUrl)?.limitation?.max_limit, d = u && Number.isSafeInteger(u) && u > 0 ? Math.min(p0, u) : p0;
							for (let e = 0; e < l.ids.length; e += d) {
								if (!y() || f() <= 0 || a.requestCount >= n.maxRequests) return !1;
								let t = l.ids.slice(e, e + d), r;
								try {
									r = await m(o, t);
								} catch {
									return !1;
								}
								if (!r || (r.events.length && await w(r, []), !h0(r) || r.closedRelayUrls.length || r.page?.hints.includes("auth") || a.requestCount > n.maxRequests)) return !1;
								let i = new Set(r.events.map(({ event: e }) => e.id));
								if (!t.every((e) => i.has(e))) return !1;
							}
							let h = l.matchedIds.filter((e) => r.seedsById.get(e)?.fetchedRelays.has(a.relayUrl) === !1);
							for (let n = 0; n < h.length; n += m0) {
								if (!y() || f() <= 0) return !1;
								let o = await r.transport.readPostHistoryNegentropyMatchedEvents({
									owner: e.ownerPubkeyHex,
									kinds: s,
									until: i,
									relayUrl: a.relayUrl,
									ids: h.slice(n, n + m0)
								});
								if (!y()) return !1;
								o.length && await C(o, t(), []);
							}
							return !y() || f() <= 0 || (await C([], t(), [{
								relayUrl: a.relayUrl,
								ranges: [o]
							}]), !y()) ? !1 : (a.hasMatchedLocalEvents = l.hasMatchedLocalEvents, p = !0, !0);
						}, v = async (e) => {
							for (let t = 0; t < 2 && y() && !d; t++) {
								if (f() <= 0 || a.requestCount >= n.maxRequests) return S(a, "safety-limit", e), null;
								let r;
								try {
									r = await m(e);
								} catch {
									if (t === 1) return S(a, "error", e), null;
									continue;
								}
								if (!r) return null;
								if (a.requestCount > n.maxRequests) return await w(r, []), S(a, "safety-limit", e), null;
								if (h0(r)) return r;
								if (await w(r, []), r.page?.bufferLimited) return S(a, "safety-limit", e), null;
								if (r.page?.authRequired) return S(a, "auth-unresolved", e), null;
								if (t === 1) return S(a, r.status === "timeout" || !r.eoseRelayUrls.length && !r.allRelaysFailed ? "timeout" : "error", e), null;
							}
							return null;
						};
						try {
							if (await h()) {
								a.status = "completed";
								return;
							}
							for (let r = i; r >= 0 && y() && !d;) {
								let i = Math.max(0, r - n.windowSeconds + 1), o = [{
									since: i,
									until: r,
									authRetried: !1
								}];
								for (; o.length && y() && !d;) {
									let r = o.pop(), i = -1, s = /* @__PURE__ */ new Set();
									for (; y() && !d;) {
										let l = await v(r);
										if (!l) {
											a.status = u ? "cancelled" : "partial";
											return;
										}
										if (l.page?.authAutoResent && (r.authRetried = !0), l.page?.hints.includes("auth")) {
											let i = Math.min(Math.min(t(), l.page.eoseReceivedAt ?? t()) + n.authTimeoutMs, t() + f());
											if (await w(l, []), !y()) return;
											if (r.authRetried) {
												S(a, "auth-unresolved", r), a.status = "partial";
												return;
											}
											l = null, a.phase = "auth", _(), ut(e.rxNostr, a.relayUrl);
											let o = await x.wait(a.relayUrl, n.authTimeoutMs, c.signal, i);
											if (!y()) return;
											if (o !== "success") {
												S(a, o === "rejected" ? "auth-rejected" : "auth-timeout", r), a.status = "partial";
												return;
											}
											if (r.authRetried = !0, !(l = await v(r))) {
												a.status = u ? "cancelled" : "partial";
												return;
											}
											if (l.page?.hints.includes("auth")) {
												await w(l, []), S(a, "auth-unresolved", r), a.status = "partial";
												return;
											}
										}
										let d = l.page?.hints.includes("more") === !0, p = !d && l.page?.hints.includes("finish") === !0, m = !d && l.rawCount === 0, h = l.oldestCreatedAt, g = Ei({
											since: r.since,
											until: r.until,
											oldestCreatedAt: h,
											cancelled: !1,
											outcomes: (l.relayOutcomes ?? []).map((e) => ({
												...e,
												relayUrl: a.relayUrl,
												oldestCreatedAt: h,
												saturated: e.saturated || !p && !m
											}))
										});
										if (await w(l, g), !y()) return;
										if (p || m) break;
										if (h !== null && h < r.until) {
											r = {
												...r,
												until: h
											}, i = h, s.clear(), l.events.filter(({ event: e }) => e.created_at === h).forEach(({ event: e }) => s.add(e.id));
											continue;
										}
										i !== r.until && (i = r.until, s.clear());
										let b = 0;
										for (let { event: e } of l.events) if (s.has(e.id) || (b++, s.add(e.id)), s.size >= n.maxBoundaryIds) break;
										if (!(b > 0 && s.size < n.maxBoundaryIds)) {
											if (r.since < r.until) {
												let e = r.since + Math.floor((r.until - r.since) / 2);
												o.push({
													...r,
													until: e
												}, {
													...r,
													since: e + 1
												});
											} else S(a, "ambiguous", r);
											break;
										}
									}
								}
								r = i - 1;
							}
							a.status = c.signal.aborted ? "cancelled" : Object.keys(a.issueCounts).length && !d0(a) ? "partial" : "completed";
						} catch {
							c.signal.aborted || (S(a, "storage", {
								since: 0,
								until: i
							}), d = !0, c.abort(), l.forEach((e) => e.cancel())), a.status = u ? "cancelled" : "partial";
						} finally {
							_();
						}
					}, O = 0;
					await Promise.all(Array.from({ length: Math.min(n.concurrency, h.length) }, async () => {
						for (; O < h.length && y() && !d;) await D(h[O++]);
					})), a.isActive() || u || d || v(!0), !u && !d && await T();
				} catch {
					d = !0;
					let e = h.find((e) => e.status === "running") ?? h[0];
					e && (S(e, "storage", {
						since: 0,
						until: i
					}), e.status = "partial");
				} finally {
					l.forEach((e) => e.cancel()), x.dispose(), e.signal?.removeEventListener("abort", b), this.activeRuntimes.delete(e.rxNostr);
				}
				h.forEach((e) => {
					e.status === "running" && (e.status = u ? "cancelled" : "partial");
				}), _();
				let a = u ?? (h.length && !d && h.every((e) => e.status === "completed") ? "completed" : (d ? f : p || g.insertedCount > 0) ? "partial" : "failed");
				return {
					...g,
					status: a,
					ownerPubkeyHex: e.ownerPubkeyHex,
					localRevision: m,
					upperBound: i,
					relays: h
				};
			})(),
			cancel: v
		};
	}
}({ loadNegentropy: () => import("./postHistoryFullScanNegentropy-D3YyF2KU.js") }), _0 = W("<span class=\"close-icon svg-icon svelte-3dbqmx\" aria-hidden=\"true\"></span>"), v0 = W("<!> <!>", 1), y0 = W("<div class=\"scan-status svelte-3dbqmx\" role=\"status\"><!> <span> </span></div>"), b0 = W("<div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div>"), x0 = W("<div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <!>", 1), S0 = W("<div class=\"scan-relay-ambiguity-popover svelte-3dbqmx\"><h3 class=\"svelte-3dbqmx\"> </h3> <p class=\"svelte-3dbqmx\"> </p> <p class=\"svelte-3dbqmx\"> </p> <p class=\"svelte-3dbqmx\"> </p></div>"), C0 = W("<span class=\"scan-relay-reason svelte-3dbqmx\"> </span>"), w0 = W("<tr class=\"scan-relay-row svelte-3dbqmx\"><td class=\"svelte-3dbqmx\"><span class=\"scan-relay-host svelte-3dbqmx\"> </span></td><td class=\"scan-relay-state svelte-3dbqmx\"><div class=\"scan-relay-state-line svelte-3dbqmx\"><span class=\"svelte-3dbqmx\"> </span> <!></div> <!></td><td class=\"scan-relay-count svelte-3dbqmx\"> </td></tr>"), T0 = W("<div class=\"scan-results svelte-3dbqmx\"><section class=\"svelte-3dbqmx\"><h3 class=\"svelte-3dbqmx\"> </h3> <dl class=\"svelte-3dbqmx\"><div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div></dl></section> <section class=\"svelte-3dbqmx\"><h3 class=\"svelte-3dbqmx\"> </h3> <dl class=\"svelte-3dbqmx\"><div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <!></dl></section></div> <section class=\"scan-relays svelte-3dbqmx\"><table class=\"svelte-3dbqmx\"><caption class=\"svelte-3dbqmx\"> </caption><thead><tr><th scope=\"col\" class=\"svelte-3dbqmx\"> </th><th scope=\"col\" class=\"svelte-3dbqmx\"> </th><th scope=\"col\" class=\"svelte-3dbqmx\"> </th></tr></thead><tbody></tbody></table></section>", 1), E0 = W("<div class=\"scan-heading svelte-3dbqmx\"><h2 class=\"svelte-3dbqmx\"> </h2> <p class=\"svelte-3dbqmx\"> </p></div> <div class=\"scan-actions svelte-3dbqmx\"><!></div> <!> <!>", 1), ev = {
	hash: "svelte-3dbqmx",
	code: ".scan-heading.svelte-3dbqmx, .scan-status.svelte-3dbqmx, .scan-results.svelte-3dbqmx {width:100%;}.scan-heading.svelte-3dbqmx {text-align:center;}.scan-heading.svelte-3dbqmx h2:where(.svelte-3dbqmx), .scan-heading.svelte-3dbqmx p:where(.svelte-3dbqmx) {margin:0;}.scan-heading.svelte-3dbqmx h2:where(.svelte-3dbqmx) {font-size:1.25rem;}.scan-heading.svelte-3dbqmx p:where(.svelte-3dbqmx) {margin-top:16px;font-size:0.88rem;line-height:1.5;white-space:pre-line;}.scan-actions.svelte-3dbqmx {box-sizing:border-box;display:flex;flex:0 0 50px;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;height:50px;margin-top:16px;}.scan-status.svelte-3dbqmx {display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;font-size:0.9rem;}.post-history-full-scan-dialog .scan-action {box-sizing:border-box;min-width:50px;min-height:50px;padding:8px 12px;}.post-history-full-scan-dialog .scan-close-action {box-sizing:border-box;min-width:50px;min-height:50px;}.post-history-full-scan-dialog .scan-status .loading-placeholder {width:auto;flex:0 0 auto;justify-content:flex-start;}.close-icon.svelte-3dbqmx {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.scan-results.svelte-3dbqmx {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:8px;margin-top:12px;}.scan-results.svelte-3dbqmx section:where(.svelte-3dbqmx) {min-width:0;padding:10px;border:1px solid var(--border-hr);border-radius:var(--radius);}.scan-results.svelte-3dbqmx h3:where(.svelte-3dbqmx) {margin:0 0 8px;font-size:0.9rem;}.scan-results.svelte-3dbqmx dl:where(.svelte-3dbqmx), .scan-results.svelte-3dbqmx dl:where(.svelte-3dbqmx) div:where(.svelte-3dbqmx) {margin:0;}.scan-results.svelte-3dbqmx dl:where(.svelte-3dbqmx) div:where(.svelte-3dbqmx) {display:flex;justify-content:space-between;gap:8px;padding-block:3px;font-size:0.8rem;}.scan-results.svelte-3dbqmx dt:where(.svelte-3dbqmx) {min-width:0;color:var(--text-muted);overflow-wrap:anywhere;}.scan-results.svelte-3dbqmx dd:where(.svelte-3dbqmx) {margin:0;flex:0 0 auto;font-variant-numeric:tabular-nums;}.scan-relays.svelte-3dbqmx {width:100%;min-width:0;box-sizing:border-box;margin-top:12px;padding:10px;border:1px solid var(--border-hr);border-radius:var(--radius);}.scan-relays.svelte-3dbqmx table:where(.svelte-3dbqmx) {width:100%;table-layout:fixed;border-collapse:collapse;font-size:0.8rem;}.scan-relays.svelte-3dbqmx caption:where(.svelte-3dbqmx) {margin-bottom:8px;text-align:left;font-size:0.9rem;font-weight:600;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx), .scan-relays.svelte-3dbqmx td:where(.svelte-3dbqmx) {padding:0 4px;text-align:left;overflow-wrap:anywhere;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx) {color:var(--text-muted);font-weight:500;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx):first-child {width:45%;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx):nth-child(2) {width:28%;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx):last-child, .scan-relays.svelte-3dbqmx td:where(.svelte-3dbqmx):last-child {text-align:right;}.scan-relay-row.svelte-3dbqmx {border-top:1px solid var(--border-hr);}.scan-relay-host.svelte-3dbqmx {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.scan-relay-state-line.svelte-3dbqmx {display:flex;align-items:center;flex-wrap:wrap;gap:2px;min-width:0;min-height:44px;box-sizing:border-box;}.scan-relay-state-line.svelte-3dbqmx > span:where(.svelte-3dbqmx) {min-width:0;overflow-wrap:anywhere;}.scan-relay-count.svelte-3dbqmx {font-variant-numeric:tabular-nums;}.scan-relay-reason.svelte-3dbqmx {display:block;margin-top:4px;color:var(--text-muted);font-size:0.75rem;}.popover-content:has(.scan-relay-ambiguity-popover) {box-sizing:border-box;inline-size:min(320px, calc(100vw - 24px));max-inline-size:calc(100vw - 24px);max-block-size:min(var(--bits-popover-content-available-height, calc(100vh - 24px)), calc(100vh - 24px));overflow:auto;}.scan-relay-ambiguity-popover.svelte-3dbqmx {overflow-wrap:anywhere;}.scan-relay-ambiguity-popover.svelte-3dbqmx h3:where(.svelte-3dbqmx) {margin:0 0 8px;font-size:1rem;}.scan-relay-ambiguity-popover.svelte-3dbqmx p:where(.svelte-3dbqmx) {margin:0 0 8px;}.scan-relay-ambiguity-popover.svelte-3dbqmx p:where(.svelte-3dbqmx):last-child {margin-bottom:0;}.post-history-full-scan-dialog {max-width:min(760px, calc(100% - 10px));}\n    @media (max-width: 680px) {.scan-results.svelte-3dbqmx {grid-template-columns:1fr;} }"
}, tv = W("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div>"), nv = W("<span class=\"post-history-date-picker-nav-icon post-history-date-picker-nav-icon-left svg-icon\" aria-hidden=\"true\"></span>"), rv = W("<span class=\"post-history-date-picker-nav-icon post-history-date-picker-nav-icon-right svg-icon\" aria-hidden=\"true\"></span>"), iv = W("<button type=\"button\" class=\"post-history-date-picker-year-nav\" aria-label=\"Previous year\"><span class=\"post-history-date-picker-year-nav-icon post-history-date-picker-year-nav-icon-left svg-icon\" aria-hidden=\"true\"></span></button> <!> <!> <!> <button type=\"button\" class=\"post-history-date-picker-year-nav\" aria-label=\"Next year\"><span class=\"post-history-date-picker-year-nav-icon post-history-date-picker-year-nav-icon-right svg-icon\" aria-hidden=\"true\"></span></button>", 1), av = W("<!> <!>", 1), ov = W("<!> <!> <!>", 1), sv = W("<div class=\"jump-icon svg-icon svelte-jfmj5a\" aria-hidden=\"true\"></div>"), cv = W("<div class=\"xmark-icon svg-icon svelte-jfmj5a\" aria-hidden=\"true\"></div>"), lv = W("<div class=\"post-history-utility-panel svelte-jfmj5a\"><div class=\"post-history-utility-label svelte-jfmj5a\" id=\"post-history-jump-date-label\"> </div> <div class=\"post-history-utility-controls svelte-jfmj5a\"><!> <!> <!></div></div>"), uv = {
	hash: "svelte-jfmj5a",
	code: ".post-history-utility-panel.svelte-jfmj5a {display:flex;flex-direction:column;padding:6px 16px 6px;border-bottom:1px solid var(--border-hr);gap:2px;}.post-history-utility-label.svelte-jfmj5a {color:var(--text-muted);font-size:0.82rem;}.post-history-utility-controls.svelte-jfmj5a {display:flex;flex-wrap:wrap;gap:4px;align-items:center;}.post-history-date-picker-input {display:inline-flex;align-items:stretch;gap:2px;min-width:0;padding:6px;height:40px;border:1px solid var(--border-hr);background:var(--background);color:var(--text);font:inherit;}.post-history-date-picker-segment {display:inline-flex;align-items:center;justify-content:center;min-width:1ch;height:auto;color:var(--text-muted);&[role=\"spinbutton\"] {min-width:3ch;}&[data-segment=\"year\"] {min-width:5ch;}}.post-history-date-picker-trigger {flex:0 0 auto;min-width:40px;min-height:40px;padding:0;}.post-history-date-picker-trigger .svg-icon {mask-image:var(--ehagaki-icon-63616c656e6461725f746f6461795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;}.post-history-date-picker-content {z-index:110;background-color:var(--dialog-bg2);border:1px solid var(--border-soft);border-radius:var(--radius);padding:8px;}.post-history-date-picker-calendar {display:flex;flex-direction:column;gap:6px;}.post-history-date-picker-header {display:flex;align-items:center;justify-content:space-between;gap:8px;}.post-history-date-picker-heading {flex:1 1 auto;text-align:center;font-size:0.9rem;font-weight:600;}.post-history-date-picker-nav,\n    .post-history-date-picker-year-nav {display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border:1px solid var(--border-soft);border-radius:var(--radius);background-color:var(--btn-bg2);color:var(--text);}.post-history-date-picker-nav-icon,\n    .post-history-date-picker-year-nav-icon {width:24px;height:24px;background-color:currentColor;}.post-history-date-picker-nav-icon-left {margin-inline-end:1px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-nav-icon-right {margin-inline-start:1px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-year-nav-icon-left {mask-image:var(--ehagaki-icon-6b6579626f6172645f646f75626c655f6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-year-nav-icon-right {mask-image:var(--ehagaki-icon-6b6579626f6172645f646f75626c655f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-grid {border-collapse:separate;border-spacing:2px;}.post-history-date-picker-weekday {color:var(--text-muted);font-size:0.74rem;font-weight:500;text-align:center;}.post-history-date-picker-day {display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:var(--radius);font-size:0.86rem;}.post-history-date-picker-day[data-selected] {background:color-mix(in srgb, var(--theme), white 10%);color:white;}.post-history-date-picker-day[data-disabled] {opacity:0.45;}.post-history-utility-button {height:auto;min-height:40px;white-space:nowrap;}.post-history-utility-button.post-history-utility-submit-button,\n    .post-history-utility-button.post-history-utility-close-button {min-width:70px;min-height:40px;}.jump-icon.svelte-jfmj5a {mask-image:var(--ehagaki-icon-6b6579626f6172645f7461625f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-utility-close-button .xmark-icon.svelte-jfmj5a {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
wa(["click"]);
var dv = (e, t) => e === t, fv = {
	url: dv,
	mimeType: dv,
	alt: dv,
	blurhash: dv,
	dim: dv,
	size: dv,
	uploadProtocol: dv
};
function pv(e, t) {
	return e?.status === t?.status && e?.ruleVersion === t?.ruleVersion;
}
var mv = {
	rawEvent: (e, t) => xc(e, t),
	rawEventVerification: pv,
	relayHints: sa
}, hv = {
	id: dv,
	eventId: dv,
	pubkeyHex: dv,
	kind: dv,
	content: dv,
	tags: function(e, t) {
		return e.length === t.length && e.every((e, n) => sa(e, t[n]));
	},
	createdAt: dv,
	postedAt: dv,
	relayHints: sa,
	acceptedRelays: sa,
	fetchedRelays: sa,
	media: function(e, t) {
		return e.length === t.length && e.every((e, n) => gv(fv, e, t[n]));
	},
	rawEvent: function(e, t) {
		return Cc(e) && Cc(t) ? xc(e, t) : !e || !t || typeof e != "object" || typeof t != "object" ? e === t : Object.keys(e).length === 0 && Object.keys(t).length === 0;
	},
	repostTarget: (e, t) => !e || !t ? e === t : gv(mv, e, t),
	rawEventVerification: pv,
	fetchedAt: dv,
	lastSeenAt: dv,
	channelEventId: dv,
	channelRelayHints: sa,
	deletedAt: dv,
	deletionEventId: dv,
	updatedAt: dv,
	schemaVersion: dv
};
function gv(e, t, n) {
	for (let r of Object.keys(e)) if (!(0, e[r])(t[r], n[r])) return !1;
	return !0;
}
function _v(e, t) {
	if (e.length === 0) return t;
	let n = /* @__PURE__ */ new Map();
	e.forEach((e, t) => n.set(e.eventId, {
		index: t,
		record: e
	}));
	let r = t.length === e.length, i = t.map((e, t) => {
		let i = n.get(e.eventId);
		return !i || !function(e, t) {
			return e === t || gv(hv, e, t);
		}(i.record, e) ? (r = !1, e) : (i.index !== t && (r = !1), i.record);
	});
	return r ? e : i;
}
function vv(e, t, n = []) {
	return ur([
		...e,
		...t,
		...n
	]);
}
function yv(e, t, n, r = null) {
	let i = ur(e), a = i.find((e) => e.since <= t && e.until >= t), o = a ? a.since - 1 : t;
	if (o < 0) return null;
	let s = i.filter((e) => e.until < o).at(-1), c = r !== null && r <= o ? r : Math.max(0, o - n);
	return {
		since: Math.max(c, s ? s.until + 1 : 0),
		until: o
	};
}
var bv = {
	currentPage: 1,
	searchPage: 1,
	searchInput: "",
	searchQuery: ""
}, xv = /* @__PURE__ */ new Map();
function Sv(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length > 0 ? t : null;
}
function Cv(e) {
	return typeof e != "number" || !Number.isFinite(e) ? 1 : Math.max(1, Math.trunc(e));
}
function wv(e) {
	return {
		currentPage: e.currentPage,
		searchPage: e.searchPage,
		searchInput: e.searchInput,
		searchQuery: e.searchQuery
	};
}
function Tv(e, t) {
	let n = Sv(e);
	if (!n) return wv(bv);
	let r = xv.get(n) ?? bv, i = {
		currentPage: Cv(t.currentPage ?? r.currentPage),
		searchPage: Cv(t.searchPage ?? r.searchPage),
		searchInput: t.searchInput ?? r.searchInput,
		searchQuery: t.searchQuery ?? r.searchQuery
	};
	return xv.set(n, i), wv(i);
}
function Ev(e) {
	let t = Sv(e);
	t && xv.delete(t);
}
function ey(e) {
	let t = e.nextVisibleUntil !== e.previousVisibleUntil, n = e.insertedCount + e.updatedCount > 0 || t;
	return n ? e.searchQuery.length > 0 ? {
		didVisibleMateriallyChange: t,
		didMateriallyChange: n,
		applyAction: "reload-search-page"
	} : e.loadedPostsLength === 0 || !e.hasNewerLocal ? {
		didVisibleMateriallyChange: t,
		didMateriallyChange: n,
		applyAction: "load-latest-visible-posts"
	} : {
		didVisibleMateriallyChange: t,
		didMateriallyChange: n,
		applyAction: "refresh-count-and-availability"
	} : {
		didVisibleMateriallyChange: t,
		didMateriallyChange: n,
		applyAction: "none"
	};
}
var ty = 250, ny = 2e3, ry = 8, iy = 5e3, ay = 1e4, oy = 512;
function sy(e) {
	return {
		postHistory: ln(e),
		channelMetadata: ya()
	};
}
function cy(e, t) {
	return e.postHistory === t.postHistory && e.channelMetadata === t.channelMetadata;
}
function ly(e, t) {
	return e.length !== 0 && e.every((e) => t.some((t) => t.includes(e)));
}
function uy(e) {
	return Array.from(new Set(e)).sort((e, t) => t.length - e.length);
}
function dy(e) {
	if (!fa(e.kind) || !e.repostTarget) return null;
	let t = e.repostTarget.rawEvent;
	return !Cc(t) || fa(t.kind) ? null : rt(e.kind, t.kind) === "supported" ? t : null;
}
function fy(e, t) {
	let n = h(e);
	if (!n || t.id !== n.eventId || !s(t, n)) return null;
	let r = xr(e.repostTarget?.rawEvent, n)?.event ?? null;
	return r && !fa(r.kind) ? r : null;
}
function py(e, t, n, r) {
	if (yy(e.eventId, n) || t.includes(n) || by(e.tags, n)) return !0;
	if (e.media.length > 0) for (let t = 0; t < e.media.length; t += 1) {
		let r = e.media[t];
		if (yy(r.url, n) || r.alt && yy(r.alt, n)) return !0;
	}
	return xy(e.relayHints, n, r) || xy(e.acceptedRelays, n, r) || xy(e.fetchedRelays, n, r);
}
function my(e, t, n, r) {
	return e.content.length > 0 && (r.contentLower === void 0 && (r.contentLower = Ce(e).toLowerCase()), r.contentLower.includes(t)) ? !0 : yy(e.id, t) || yy(e.pubkey, t) || by(e.tags, t) || n !== void 0 && yy(n, t);
}
function hy(e, t, n) {
	if (n.media === void 0 && (n.media = !ne(e.kind) && (e.content.includes("://") || e.tags.some((e) => e[0] === "imeta")) ? fe(e) : null), !n.media) return !1;
	for (let e = 0; e < n.media.length; e += 1) {
		let r = n.media[e];
		if (yy(r.url, t) || r.alt && yy(r.alt, t)) return !0;
	}
	return !1;
}
function gy(e, t, n, r, i, a) {
	let o = String(e.kind), s = yc(t).channelEventId, c = s !== void 0 && !r.has(s), l = s === void 0 ? null : r.get(s) ?? null, u = {}, d, f = !0;
	for (let r = 0; r < n.length; r += 1) {
		let a = n[r];
		if (!py(e, o, a, i) && (f = !1, !my(t, a, s, u) && (l === null || !l.nameLower.includes(a) && !l.aboutLower.includes(a)) && !hy(t, a, u))) return c || (d ??= tt(t) !== null && vc(e.rawEvent, e)) ? "verify-for-external" : "skip";
	}
	return f ? a ? "verify-for-search-text" : "match-outer-only" : "verify-for-match";
}
function _y(e, t) {
	return fa(e.kind) ? t ? yc(t).channelEventId : void 0 : e.channelEventId;
}
function vy(e) {
	return {
		name: e.name,
		about: e.about,
		nameLower: (e.name ?? "").toLowerCase(),
		aboutLower: (e.about ?? "").toLowerCase()
	};
}
function yy(e, t) {
	return e.length > 0 && e.toLowerCase().includes(t);
}
function by(e, t) {
	for (let n = 0; n < e.length; n += 1) {
		let r = e[n];
		for (let e = 0; e < r.length; e += 1) {
			let n = r[e];
			if (n.length > 0 && n.toLowerCase().includes(t)) return !0;
		}
	}
	return !1;
}
function xy(e, t, n) {
	if (!e || e.length === 0) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		if (i.length === 0) continue;
		let a = n.get(i);
		if (a === void 0 && (a = i.toLowerCase(), n.size < oy && n.set(i, a)), a.includes(t)) return !0;
	}
	return !1;
}
function Sy(e, t, n, r, i, a, o) {
	let s = fa(e.kind), c = String(e.kind), l, u, d = {};
	for (let f = 0; f < t.length; f += 1) {
		let p = t[f], m = !1;
		if (!s && e.content.length > 0 && (l === void 0 && (l = e.content.toLowerCase()), l.includes(p) && (m = !0)), !m && i.length > 0 && (u === void 0 && (u = i.toLowerCase()), u.includes(p) && (m = !0)), !m && a ? m = my(a, p, n, d) : !m && n && yy(n, p) && (m = !0), !(m ||= py(e, c, p, o)) && r && (r.nameLower.includes(p) || r.aboutLower.includes(p)) && (m = !0), !m && a && (m = hy(a, p, d)), !m) return !1;
	}
	return !0;
}
function Cy(e, t, n = "", r = null) {
	return [
		fa(e.kind) ? "" : e.content,
		...r ? [
			Ce(r),
			r.id,
			r.pubkey,
			r.tags.flat().join(" "),
			...(ne(r.kind) ? [] : fe(r)).flatMap((e) => [e.url, e.alt ?? ""])
		] : [],
		n,
		e.eventId,
		String(e.kind),
		e.tags.flat().join(" "),
		...e.media.flatMap((e) => [e.url, e.alt ?? ""]),
		_y(e, r) ?? "",
		e.relayHints.join(" "),
		e.acceptedRelays.join(" "),
		e.fetchedRelays?.join(" ") ?? "",
		t?.name ?? "",
		t?.about ?? ""
	].join("\n").toLowerCase();
}
var wy = new class {
	postHistoryRepositoryImpl;
	channelMetadataRepositoryImpl;
	sensitivePayloadRepositoryImpl;
	resolvedCacheEntries = [];
	cachedChannelMetadataScope = null;
	inFlightEntry = null;
	runtimeCacheToken = 0;
	constructor(e = ni, t = Ti, n = _i) {
		this.postHistoryRepositoryImpl = e, this.channelMetadataRepositoryImpl = t, this.sensitivePayloadRepositoryImpl = n;
	}
	clearCache() {
		this.resolvedCacheEntries = [], this.cachedChannelMetadataScope = null, this.inFlightEntry = null, this.runtimeCacheToken += 1;
	}
	pruneResolvedCache(e, t) {
		this.resolvedCacheEntries = this.resolvedCacheEntries.filter((n) => n.pubkeyHex === e && cy(n.revision, t)), this.cachedChannelMetadataScope && (this.cachedChannelMetadataScope.pubkeyHex !== e || !cy(this.cachedChannelMetadataScope.revision, t)) && (this.cachedChannelMetadataScope = null);
	}
	findExactCacheEntry(e, t, n) {
		let r = this.resolvedCacheEntries.findIndex((r) => r.pubkeyHex === e && r.normalizedQueryKey === t && cy(r.revision, n));
		if (r < 0) return null;
		let i = this.resolvedCacheEntries[r];
		return r < this.resolvedCacheEntries.length - 1 && (this.resolvedCacheEntries.splice(r, 1), this.resolvedCacheEntries.push(i)), i;
	}
	findBestSupersetCacheEntry(e, t, n) {
		let r = null;
		for (let i of this.resolvedCacheEntries) i.pubkeyHex === e && cy(i.revision, n) && ly(i.queryTokens, t) && (!r || i.filteredPosts.length < r.filteredPosts.length) && (r = i);
		return r;
	}
	storeResolvedCacheEntry(e) {
		let t = this.resolvedCacheEntries.filter((t) => t.pubkeyHex === e.pubkeyHex && cy(t.revision, e.revision) && t.normalizedQueryKey !== e.normalizedQueryKey);
		for (t.push(e); t.length > ry;) t.shift();
		let n = 0;
		for (let e of t) n += e.searchTexts?.length ?? 0;
		for (let e = 0; e < t.length - 1 && n > ay; e += 1) {
			let r = t[e];
			r.searchTexts &&= (n -= r.searchTexts.length, null);
		}
		this.resolvedCacheEntries = t;
	}
	getChannelMetadataMap(e, t) {
		if (this.cachedChannelMetadataScope && this.cachedChannelMetadataScope.pubkeyHex === e && cy(this.cachedChannelMetadataScope.revision, t)) return this.cachedChannelMetadataScope.byId;
		let n = /* @__PURE__ */ new Map();
		return this.cachedChannelMetadataScope = {
			pubkeyHex: e,
			revision: t,
			byId: n
		}, n;
	}
	assertBuildActive(e) {
		if (this.inFlightEntry !== e || this.runtimeCacheToken !== e.runtimeCacheToken) throw new DOMException("Post history search was superseded", "AbortError");
	}
	dispatchListenerProgress(e, t, n = "partial") {
		this.assertBuildActive(e);
		let r = Math.min(t.pageSize, e.filteredPosts.length);
		if (n === "partial" && r <= t.publishedCount) return null;
		t.publishedCount = r;
		let i = t.onProgress({
			phase: n,
			items: e.filteredPosts.slice(0, r)
		});
		return i && typeof i.then == "function" ? Promise.resolve(i) : null;
	}
	async notifyListener(e, t, n = "partial") {
		let r = this.dispatchListenerProgress(e, t, n);
		r && await r;
	}
	async filterBatch(e, t, n, r, i) {
		let a = null, o = [], s = /* @__PURE__ */ new Set(), c = e.searchTexts !== null, l = (e, t, n) => {
			let i = tt(t ?? e);
			i && vc(e.rawEvent, e) && o.push({
				structure: t ?? e.rawEvent,
				payloadId: i.eventId,
				historyEventId: e.eventId
			}), n && !r.has(n) && s.add(n);
		};
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			if (!fa(o.kind)) {
				l(o, null, o.channelEventId);
				continue;
			}
			let s = dy(o);
			if (!s) continue;
			let u = gy(o, s, n, r, i, c);
			if (u === "match-outer-only") continue;
			let d = u === "skip" ? null : fy(o, s);
			(d || u !== "verify-for-search-text") && ((a ??= /* @__PURE__ */ new Map()).set(e, d), d && (u === "verify-for-external" || c) && l(o, d, yc(d).channelEventId));
		}
		let u = Array.from(s), f = null;
		if (o.length > 0 || u.length > 0) {
			let [t, n] = await Promise.all([o.length > 0 ? this.sensitivePayloadRepositoryImpl.getByIds(o.map(({ payloadId: e }) => e)) : Promise.resolve(null), u.length > 0 ? this.channelMetadataRepositoryImpl.getMany(u) : Promise.resolve(null)]);
			if (this.assertBuildActive(e), n !== null) {
				for (let e = 0; e < u.length; e += 1) r.set(u[e], null);
				for (let e = 0; e < n.length; e += 1) {
					let t = n[e];
					r.set(t.channelEventId, vy(t));
				}
			}
			t !== null && t.length > 0 && (f = function(e, t) {
				let n = new Map(t.map((e) => [e.id, e])), r = /* @__PURE__ */ new Map();
				for (let { structure: t, payloadId: i, historyEventId: a } of e) {
					let e = n.get(i);
					if (!e || e.deletedAt !== void 0) continue;
					let o = e.rawEvent;
					d(t, o, i) && r.set(a, o.content);
				}
				return r;
			}(o, t));
		}
		return this.collectMatches(e, t, n, r, a, f, i);
	}
	collectMatches(e, t, n, r, i, a, o) {
		let s = [], c = e.searchTexts === null ? null : [];
		for (let l = 0; l < t.length; l += 1) {
			let u = i?.get(l);
			if (u === null) continue;
			let d = t[l], f = _y(d, u), p = f ? r.get(f) ?? null : null, m = a?.get(d.eventId) ?? "";
			Sy(d, n, f, p, m, u, o) && (s.push(d), c !== null && (e.filteredPosts.length + s.length <= iy ? c.push(Cy(d, p, m, u)) : c = null));
		}
		return {
			matches: s,
			matchSearchTexts: c
		};
	}
	async buildFilteredPosts(e, t, n, r, i) {
		let a = this.getChannelMetadataMap(e.pubkeyHex, e.revision), o = uy(t), s = /* @__PURE__ */ new Map(), c, l = 0, u = [], d = !1, f = null;
		for (;;) {
			if (d) throw f;
			this.assertBuildActive(e);
			let t, p = null, m = !1;
			if (i) {
				let e = Math.min(i.length, l + ny);
				t = i.slice(l, e), l = e, m = l < i.length;
			} else {
				let n = c === void 0 && r ? ty : ny, i = await this.postHistoryRepositoryImpl.getSearchScanChunk({
					pubkeyHex: e.pubkeyHex,
					cursor: c,
					limit: n
				});
				t = i.items, p = i.nextCursor, m = i.hasMore;
			}
			this.assertBuildActive(e);
			let { matches: h, matchSearchTexts: g } = await this.filterBatch(e, t, o, a, s), _ = cy(e.revision, sy(e.pubkeyHex));
			if (!_ && n) break;
			if (e.filteredPosts.push(...h), g === null ? e.searchTexts = null : e.searchTexts !== null && e.searchTexts.push(...g), _) for (let t of e.listeners) {
				let n = this.dispatchListenerProgress(e, t);
				n && u.push(n.catch((e) => {
					d || (d = !0, f = e);
				}));
			}
			if (this.assertBuildActive(e), !m || !i && !p) break;
			c = p ?? void 0;
		}
		if (u.length > 0 && await Promise.all(u), d) throw f;
		return e.filteredPosts;
	}
	startFilteredPostsBuild(e, t, n, r, i, a) {
		let o = Symbol("post-history-local-search"), s = this.runtimeCacheToken, c = {
			identity: o,
			runtimeCacheToken: s,
			pubkeyHex: e,
			normalizedQueryKey: t,
			queryTokens: n,
			revision: r,
			promise: Promise.resolve([]),
			filteredPosts: [],
			searchTexts: [],
			listeners: /* @__PURE__ */ new Set()
		};
		return this.inFlightEntry = c, c.promise = (async () => {
			let l = r;
			for (let r = 0; r < 2; r += 1) {
				let u = await this.buildFilteredPosts(c, n, r === 0, i, r === 0 ? a : void 0);
				this.assertBuildActive(c);
				let d = sy(e), f = cy(l, d);
				if (f && this.inFlightEntry?.identity === o && this.runtimeCacheToken === s && this.storeResolvedCacheEntry({
					pubkeyHex: e,
					normalizedQueryKey: t,
					queryTokens: n,
					revision: l,
					filteredPosts: u,
					searchTexts: c.searchTexts
				}), f || r === 1) return u;
				l = d, this.inFlightEntry?.identity === o && this.runtimeCacheToken === s && (c.revision = l), c.filteredPosts = [], c.searchTexts = [];
				for (let e of c.listeners) await this.notifyListener(c, e, "reset");
			}
			return [];
		})().finally(() => {
			this.inFlightEntry?.identity === o && (this.inFlightEntry = null);
		}), c.promise.catch(() => void 0), this.inFlightEntry = c, c;
	}
	async searchLocalPosts(e) {
		var t, n;
		let r = e.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
		if (!e.pubkeyHex || r.length === 0) return {
			items: [],
			total: 0,
			hasNext: !1
		};
		let i = (t = e.page, Number.isFinite(t) ? Math.max(1, Math.trunc(t)) : 1), a = (n = e.pageSize, Number.isFinite(n) ? Math.max(1, Math.trunc(n)) : 50), o = e.pubkeyHex, s = r.join(" "), c = sy(o);
		this.inFlightEntry && (this.inFlightEntry.pubkeyHex !== o || this.inFlightEntry.normalizedQueryKey !== s || !cy(this.inFlightEntry.revision, c)) && (this.inFlightEntry = null), this.pruneResolvedCache(o, c);
		let l, u = this.findExactCacheEntry(o, s, c);
		if (u) l = u.filteredPosts;
		else {
			let t = this.findBestSupersetCacheEntry(o, r, c), n = t && t.filteredPosts.length === 0 ? {
				filteredPosts: [],
				searchTexts: []
			} : t && t.searchTexts !== null ? function(e, t) {
				let n = new Set(e.queryTokens), r = uy(t.filter((e) => !n.has(e))), i = [], a = [];
				for (let t = 0; t < e.filteredPosts.length; t += 1) {
					let n = e.searchTexts[t];
					r.every((e) => n.includes(e)) && (i.push(e.filteredPosts[t]), a.push(n));
				}
				return {
					filteredPosts: i,
					searchTexts: a
				};
			}(t, r) : null;
			if (n) this.storeResolvedCacheEntry({
				pubkeyHex: o,
				normalizedQueryKey: s,
				queryTokens: r,
				revision: c,
				...n
			}), l = n.filteredPosts;
			else {
				let n = i === 1 && typeof e.onProgress == "function", u = this.inFlightEntry, d = u && u.runtimeCacheToken === this.runtimeCacheToken && u.pubkeyHex === o && u.normalizedQueryKey === s && cy(u.revision, c) ? u : this.startFilteredPostsBuild(o, s, r, c, n, t?.filteredPosts), f = i === 1 && e.onProgress ? {
					pageSize: a,
					publishedCount: 0,
					onProgress: e.onProgress
				} : null;
				f && d.listeners.add(f);
				try {
					let e = f ? this.dispatchListenerProgress(d, f) : null, [t] = await Promise.all([d.promise, e ?? Promise.resolve()]);
					l = t;
				} finally {
					f && d.listeners.delete(f);
				}
			}
		}
		let d = (i - 1) * a, f = d + a;
		return {
			items: l.slice(d, f),
			total: l.length,
			hasNext: f < l.length
		};
	}
}(), Ty = 12, Ey = 3600, e2 = class extends Error {
	phase;
	phaseStartedAt;
	errorClass;
	constructor(e, t, n) {
		super(e), this.name = "PostHistoryCurrentViewRefetchFailure", this.phase = e, this.phaseStartedAt = n, this.errorClass = t instanceof Error ? t.name : typeof t, this.cause = t;
	}
};
function t2(e, t) {
	return e.status === "timeout" || e.status === "error" || e.status === "cancelled" ? e.status : typeof e.coverageComplete == "boolean" ? e.coverageComplete && !e.coverageSaturated ? "complete" : "partial" : e.hasMore || e.perRelayCounts.some((e) => e.rawCount >= t) ? "partial" : "complete";
}
function n2(e) {
	return e === "partial" || e === "timeout" || e === "error";
}
function r2(e, t) {
	return typeof e.coverageSaturated == "boolean" ? e.coverageSaturated : e.hasMore || e.perRelayCounts.some((e) => e.rawCount >= t);
}
function i2(e) {
	if (!(typeof e.since == "number" && typeof e.until == "number" && e.until - e.since > Ey)) return [];
	let t = Math.floor((e.since + e.until) / 2);
	return t < e.since || t + 1 > e.until ? [] : [{
		...e,
		until: t,
		splitDepth: e.splitDepth + 1
	}, {
		...e,
		since: t + 1,
		splitDepth: e.splitDepth + 1
	}];
}
var a2 = new class {
	postHistoryRelayFetchService;
	postHistoryRepository;
	setTimeoutFn;
	clearTimeoutFn;
	console;
	now;
	constructor(e = {}) {
		this.postHistoryRelayFetchService = e.postHistoryRelayFetchService ?? St, this.postHistoryRepository = e.postHistoryRepository ?? ni, this.setTimeoutFn = e.setTimeoutFn ?? setTimeout, this.clearTimeoutFn = e.clearTimeoutFn ?? clearTimeout, this.console = e.console ?? (globalThis.console === void 0 ? { debug: () => void 0 } : globalThis.console), this.now = e.now ?? Date.now;
	}
	async waitBetweenFetches(e) {
		await new Promise((t) => {
			let n = this.setTimeoutFn(() => {
				e(null), t();
			}, 500);
			e(() => {
				this.clearTimeoutFn(n), e(null), t();
			});
		});
	}
	refetchAroundCurrentView(e, t) {
		let n = !1, r = null, i = null, a = t.preferredRanges.map((e) => ({
			kinds: [...e.kinds],
			rangeUnit: e.rangeUnit,
			...typeof e.since == "number" ? { since: e.since } : {},
			...typeof e.until == "number" ? { until: e.until } : {},
			limit: e.limit,
			splitDepth: 0
		}));
		return {
			promise: (async () => {
				let o = 0, s = 0, c = 0, l = 0, u = !1, d = !1, f = !1, p = !1, m = !1, h = 0, g = 0, _ = 0, v = 0, y = 0, b = !0, x = [];
				for (; a.length > 0;) {
					let S = a.shift();
					if (n || (l > 0 && await this.waitBetweenFetches((e) => {
						i = e;
					}), n)) break;
					let C = await re({
						ownerPubkeyHex: t.pubkeyHex,
						rxNostr: e,
						kinds: S.kinds,
						relayConfig: t.relayConfig,
						getRelayConfig: t.getRelayConfig ?? (() => t.relayConfig),
						isActive: () => !n && t.isActive?.() !== !1
					});
					if (!C.isActive()) {
						n = !0;
						break;
					}
					let w = this.postHistoryRelayFetchService.fetchLatest(e, {
						pubkeyHex: t.pubkeyHex,
						relayConfig: t.relayConfig,
						reason: "repair-visible-range",
						kinds: S.kinds,
						limit: S.limit || 250,
						timeoutMs: ht,
						...typeof S.since == "number" ? { since: S.since } : {},
						...typeof S.until == "number" ? { until: S.until } : {}
					});
					r = w;
					let T = this.now(), E;
					try {
						E = await w.promise;
					} catch (e) {
						let t = this.now();
						throw _ += Math.max(0, t - T), new e2("primary-fetch", e, T);
					}
					if (_ += Math.max(0, this.now() - T), r = null, !C.isActive() || E.status === "cancelled") {
						n = !0;
						break;
					}
					l += 1, g += E.events.length, f ||= E.status === "error", p ||= E.status === "timeout";
					let ee = typeof E.coverageComplete == "boolean", D = E.events.length === 0 && (ee ? E.allCoverageRelaysFailed === !0 : !E.hasAnyRelayResponse && (E.allRelaysFailed || E.status === "error"));
					b &&= D;
					let O = 0, k = 0, A = 0;
					if (E.events.length > 0 || E.relayFetchCoverage?.length) {
						let e = this.now(), r;
						y += 1;
						try {
							if (r = await Ee(E, C, this.postHistoryRepository), r.applied === !1) {
								n = !0;
								break;
							}
						} catch (t) {
							throw v += Math.max(0, this.now() - e), new e2("primary-persist", t, e);
						}
						v += Math.max(0, this.now() - e), O = r.insertedCount, k = r.updatedCount, A = r.unchangedCount, o += O, s += k, c += A, await t.onProgress?.({
							insertedCount: O,
							updatedCount: k,
							unchangedCount: A,
							processedRangeCount: x.length + 1,
							attemptedRangeCount: l,
							addedCount: o,
							totalUpdatedCount: s,
							totalUnchangedCount: c
						});
					}
					let te = r2(E, S.limit);
					d ||= te;
					let ne = te ? i2(S) : [], ie = ne.length > 0 && x.length + 1 + a.length + ne.length <= Ty, ae = te ? "limit" : t2(E, S.limit);
					if (x.push({
						source: "preferred",
						rangeUnit: S.rangeUnit,
						...typeof S.since == "number" ? { since: S.since } : {},
						...typeof S.until == "number" ? { until: S.until } : {},
						requestedRelayUrls: [...E.requestedRelayUrls],
						observedRelayUrls: [...E.observedRelayUrls],
						eventRelayUrls: [...E.eventRelayUrls],
						eoseRelayUrls: [...E.eoseRelayUrls],
						closedRelayUrls: [...E.closedRelayUrls],
						errorRelayUrls: [...E.errorRelayUrls],
						downRelayUrls: [...E.downRelayUrls],
						completedByRxNostr: E.completedByRxNostr,
						completedByLocalTimeout: E.completedByLocalTimeout,
						hasAnyRelayResponse: E.hasAnyRelayResponse,
						allRelaysFailed: E.allRelaysFailed,
						...typeof E.coverageComplete == "boolean" ? {
							coverageRelayUrls: [...E.coverageRelayUrls ?? []],
							coverageEoseRelayUrls: [...E.coverageEoseRelayUrls ?? []],
							bestEffortRelayUrls: [...E.bestEffortRelayUrls ?? []],
							coverageComplete: E.coverageComplete,
							coverageSaturated: E.coverageSaturated ?? !1,
							allCoverageRelaysFailed: E.allCoverageRelaysFailed ?? !1
						} : {},
						status: ae,
						rawCount: E.rawCount,
						uniqueCount: E.uniqueCount,
						duplicateCount: E.duplicateCount,
						insertedCount: O,
						updatedCount: k,
						unchangedCount: A
					}), te && ie ? (h += ne.length, a.unshift(...ne)) : te && (m = !0), (n2(ae) || D || te && !ie) && (u = !0), n || !C.isActive()) {
						n = !0;
						break;
					}
				}
				let S = !n && l > 0 && g === 0 && b, C = u || m || S, w = {
					status: n ? "cancelled" : C ? "partial" : "success",
					addedCount: o,
					updatedCount: s,
					unchangedCount: c,
					processedRangeCount: x.length,
					attemptedRangeCount: l,
					hadFailures: C,
					limitReached: d,
					hadFetchError: f,
					fetchFailed: S,
					hadTimeout: p,
					hadUnfinishedRanges: m,
					splitRetryCount: h,
					processedRanges: x,
					timing: {
						primaryFetchDurationMs: _,
						primaryPersistDurationMs: v,
						primaryPersistAttemptCount: y
					}
				};
				return this.console.debug("post_history_current_view_refetch_summary", {
					pubkeyHex: t.pubkeyHex,
					processedRangeCount: w.processedRangeCount,
					addedCount: w.addedCount,
					updatedCount: w.updatedCount,
					hadFailures: w.hadFailures,
					limitReached: w.limitReached,
					hadFetchError: w.hadFetchError,
					fetchFailed: w.fetchFailed,
					hadTimeout: w.hadTimeout,
					hadUnfinishedRanges: w.hadUnfinishedRanges,
					splitRetryCount: w.splitRetryCount,
					processedRanges: w.processedRanges
				}), w;
			})(),
			cancel: () => {
				n = !0, i?.(), r?.cancel();
			}
		};
	}
}();
function o2(e) {
	var t = e.error, n = e.errorClass ?? (t instanceof Error ? t.name : t === void 0 ? void 0 : typeof t);
	let r = {
		phase: e.phase,
		durationMs: e.durationMs ?? Math.max(0, (e.finishedAt ?? Date.now()) - e.startedAt),
		...n ? { errorClass: n } : {},
		...e.counts ?? {}
	};
	"errorClass" in r ? console.warn("post_history_manual_repair_phase", r) : console.debug("post_history_manual_repair_phase", r);
}
var s2 = 86400;
function c2(e) {
	return {
		processedRangeCount: e.processedRangeCount,
		rawCount: e.processedRanges.reduce((e, t) => e + (t.rawCount ?? 0), 0),
		uniqueCount: e.processedRanges.reduce((e, t) => e + (t.uniqueCount ?? 0), 0),
		requestedRelayCount: e.processedRanges.reduce((e, t) => e + (t.requestedRelayUrls?.length ?? 0), 0),
		eoseRelayCount: e.processedRanges.reduce((e, t) => e + (t.eoseRelayUrls?.length ?? 0), 0)
	};
}
function l2(e, t) {
	let n = [{
		phase: "relation-repair",
		startedAt: t,
		durationMs: e.relationRepairDurationMs ?? (e.failurePhase === "relation-repair" ? e.failureDurationMs : void 0),
		errorClass: e.failurePhase === "relation-repair" ? e.failureErrorClass : void 0,
		counts: { savedDirectReplyCount: e.savedDirectReplyCount }
	}];
	return (typeof e.badgeRefreshDurationMs == "number" || e.failurePhase === "badge-refresh") && n.push({
		phase: "badge-refresh",
		startedAt: t,
		durationMs: e.badgeRefreshDurationMs ?? e.failureDurationMs,
		errorClass: e.failurePhase === "badge-refresh" ? e.failureErrorClass : void 0
	}), n;
}
function u2(e, t) {
	return e.addedCount > 0 ? {
		key: "postHistory.repairAdded",
		values: {
			count: e.addedCount,
			processedRangeCount: e.processedRangeCount,
			updatedCount: e.updatedCount
		}
	} : t > 0 ? {
		key: "postHistory.repairChildInteractionsAdded",
		values: { count: t }
	} : e.fetchFailed ? {
		key: "postHistory.repairFetchFailed",
		values: null
	} : {
		key: "postHistory.repairNoChanges",
		values: {
			processedRangeCount: e.processedRangeCount,
			updatedCount: e.updatedCount
		}
	};
}
function d2({ error: e, activePhaseStartedAt: t, primaryRefetchReloadCompleted: n }) {
	let r = typeof e == "object" && e ? e.phase : void 0, i = typeof e == "object" && e && typeof e.phaseStartedAt == "number" ? e.phaseStartedAt : t, a = typeof e == "object" && e && typeof e.errorClass == "string" ? e.errorClass : void 0;
	return {
		phase: r === "primary-fetch" || r === "primary-persist" ? r : n ? "relation-repair" : "primary-fetch",
		startedAt: i,
		errorClass: a
	};
}
var f2 = 3e5;
function p2(e, t, n, r, i = f2) {
	return e.filter((e) => {
		if (n.has(e)) return !1;
		let a = t.get(e);
		return typeof a != "number" || r - a >= i;
	});
}
function m2(e, t) {
	return {
		status: t ? e.status : "cancelled",
		savedDirectReplyCount: e.savedDirectReplyCount
	};
}
function h2({ getShow: e, getPubkeyHex: t, getRxNostr: n, getRelayConfig: r, getLoadedPosts: i, onChildInteractionBadgeRefreshRequested: a, onQuoteVisibleRangeRefreshRequested: o, quoteVisibleRangeRepairExecutor: s, relationRepairService: c = pc, triggerDeletionLifecycle: l = mi, now: u = Date.now }) {
	let d = null, f = 0, p = null, m = 0, h = 0, g = !1, _ = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Set();
	function b(e) {
		let t = i();
		t.length !== 0 && e.length !== 0 && Promise.resolve(a(t, e)).catch(() => void 0);
	}
	async function x(e) {
		let t = i();
		t.length !== 0 && e.length !== 0 && await a(t, e);
	}
	async function S(e) {
		if (!e.isActive()) return;
		let t = ac(e.source, {
			relationKinds: e.result.relationKinds,
			savedParentEventIds: e.result.savedParentEventIds,
			checkedParentEventIds: e.result.checkedParentEventIds,
			quoteRepairApplied: e.result.quoteRepairApplied,
			status: e.result.status
		});
		t.shouldRefreshQuotePreviews && e.isActive() && function(e) {
			e.length !== 0 && Promise.resolve(o(e)).catch(() => void 0);
		}(e.quoteRefreshPosts), t.parentEventIds.length !== 0 && e.isActive() && (e.awaitBadgeRefresh ? await x(t.parentEventIds) : b(t.parentEventIds));
	}
	function C(e) {
		return c.repairVisibleRangeRelations(e.rxNostr, {
			ownerPubkeyHex: e.ownerPubkeyHex,
			visiblePosts: e.visiblePosts,
			relationKinds: lc,
			quoteVisibleRangeRepairExecutor: s,
			relayConfig: r(),
			isActive: e.isActive
		});
	}
	function w(e, t, n, i) {
		t.length !== 0 && l({
			source: e,
			parentEventIds: t,
			rxNostr: n,
			relayConfig: r(),
			isActive: i
		}).then((e) => {
			e.status === "cancelled" || e.deletedReactionEventIds.length === 0 && e.deletedReplyEventIds.length === 0 || !i() || b(e.checkedParentEventIds);
		}).catch(() => void 0);
	}
	function T() {
		m += 1, p?.cancel(), p = null;
	}
	function E() {
		f += 1, d?.cancel(), d = null, T();
	}
	function ee() {
		h += 1, _.forEach((e) => e.cancel()), _.clear(), v.clear(), y.clear();
	}
	function D() {
		E(), ee();
	}
	return {
		repairCurrentView: async function(e) {
			if (e.visiblePosts.length === 0) return {
				status: "success",
				savedDirectReplyCount: 0
			};
			let t = ++f, n = () => function(e, t) {
				return !g && e === f && t();
			}(t, e.isActive);
			w("listing-current-view", e.visiblePosts.map((e) => e.eventId), e.rxNostr, n);
			let r = C({
				...e,
				isActive: n
			}), i = u();
			d = r;
			try {
				let t = await r.promise, a = Math.max(0, u() - i), o = n();
				if (d === r && (d = null), t.status === "cancelled" || !o) return m2(t, !1);
				let s = u();
				try {
					await S({
						source: "listing-manual-refetch",
						result: t,
						quoteRefreshPosts: e.visiblePosts,
						isActive: n,
						awaitBadgeRefresh: !0
					});
				} catch (e) {
					return {
						status: n() ? "partial" : "cancelled",
						savedDirectReplyCount: t.savedDirectReplyCount,
						relationRepairDurationMs: a,
						failurePhase: "badge-refresh",
						failureDurationMs: Math.max(0, u() - s),
						failureErrorClass: e instanceof Error ? e.name : typeof e
					};
				}
				return {
					...m2(t, n()),
					relationRepairDurationMs: a,
					badgeRefreshDurationMs: Math.max(0, u() - s)
				};
			} catch (e) {
				return d === r && (d = null), {
					status: n() ? "partial" : "cancelled",
					savedDirectReplyCount: 0,
					failurePhase: "relation-repair",
					failureDurationMs: Math.max(0, u() - i),
					failureErrorClass: e instanceof Error ? e.name : typeof e
				};
			}
		},
		repairJump: async function(e) {
			if (T(), e.visiblePosts.length === 0) return;
			let t = m, n = () => !g && t === m && e.isActive(), r = null;
			try {
				w("listing-current-view", e.visiblePosts.map((e) => e.eventId), e.rxNostr, n), p = r = C({
					...e,
					isActive: n
				});
				let t = await r.promise;
				if (t.status === "cancelled" || !n()) return;
				await S({
					source: "listing-current-view",
					result: t,
					quoteRefreshPosts: e.visiblePosts,
					isActive: n,
					awaitBadgeRefresh: !0
				});
			} catch {} finally {
				r && p === r && (p = null);
			}
		},
		scheduleOlderRevealRepair: function(r) {
			let a = t(), o = n(), s = h;
			if (!a || r.length === 0) return;
			let c = function(e, t, n) {
				let r = new Set(n.map((e) => e.eventId)), i = /* @__PURE__ */ new Map();
				for (let n of t) [
					1,
					42,
					1111
				].includes(n.kind) && n.pubkeyHex === e && r.has(n.eventId) && !i.has(n.eventId) && i.set(n.eventId, n);
				return Array.from(i.values());
			}(a, r, i());
			if (c.length === 0) return;
			let l = c.map((e) => e.eventId);
			if (!o) return;
			let d = () => function(r, i, a) {
				return !g && r === h && e() && t() === i && n() === a;
			}(s, a, o);
			w("listing-older-reveal", l, o, d);
			let f = p2(l, v, y, u()), p = new Set(f), m = c.filter((e) => p.has(e.eventId));
			if (m.length === 0) return;
			m.forEach((e) => {
				y.add(e.eventId);
			});
			let b = C({
				ownerPubkeyHex: a,
				rxNostr: o,
				visiblePosts: m,
				isActive: d
			});
			_.add(b), b.promise.then((e) => {
				d() && e.status !== "cancelled" && (S({
					source: "listing-older-reveal",
					result: e,
					quoteRefreshPosts: m,
					isActive: d,
					awaitBadgeRefresh: !1
				}), e.checkedParentEventIds.length > 0 && e.checkedParentEventIds.forEach((e) => {
					v.set(e, u());
				}));
			}).catch(() => void 0).finally(() => {
				s === h && (_.delete(b), m.forEach((e) => {
					y.delete(e.eventId);
				}));
			});
		},
		cancelCurrentViewRepair: E,
		resetOlderRevealRepairContext: ee,
		resetAllRepairs: D,
		dispose: function() {
			g = !0, D();
		}
	};
}
function g2(e, t, n, r) {
	let i = t - Math.max(0, Math.trunc(n));
	return e.filter((e) => Number.isFinite(e.centerCreatedAt) && Number.isFinite(e.radiusSec) && e.radiusSec > 0 && Number.isFinite(e.fetchedAt) && e.fetchedAt >= i).sort((e, t) => t.fetchedAt - e.fetchedAt).slice(0, Math.max(1, Math.trunc(r)));
}
function _2(e, t, n, r) {
	var i;
	return e && (i = e.value) && typeof i == "object" && typeof i.pubkeyHex == "string" && Array.isArray(i.anchors) && i.anchors.every((e) => !e || typeof e != "object" ? !1 : Number.isFinite(e.centerCreatedAt) && Number.isFinite(e.radiusSec) && (e.radiusSec ?? 0) > 0 && Number.isFinite(e.fetchedAt)) ? g2(e.value.anchors, t, n, r) : [];
}
var v2 = new class {
	db;
	now;
	constructor(e = Et, t = Date.now) {
		this.db = e, this.now = t;
	}
	async getForPubkey(e, t = {}) {
		let n = t.ttlMs ?? 2592e6, r = t.maxCount ?? 200;
		return _2(await this.db.postHistoryJumpAnchors.get(e), this.now(), n, r);
	}
	async addForPubkey(e) {
		let t = e.ttlMs ?? 2592e6, n = e.maxCount ?? 200, r = Number.isFinite(e.fetchedAt) ? Math.trunc(e.fetchedAt ?? 0) : this.now(), i = Number.isFinite(e.centerCreatedAt) ? Math.trunc(e.centerCreatedAt) : 0, a = Number.isFinite(e.radiusSec) ? Math.max(1, Math.trunc(e.radiusSec ?? 1)) : 1;
		return this.db.transaction("rw", this.db.postHistoryJumpAnchors, this.db.postHistoryWriteGeneration, async () => {
			await Er(this.db, e.localWriteScope);
			let o = await this.db.postHistoryJumpAnchors.get(e.pubkeyHex), s = this.now(), c = _2(o, s, t, n), l = function(e, t, n) {
				return e.findIndex((e) => Math.abs(e.centerCreatedAt - t) <= Math.max(e.radiusSec, n));
			}(c, i, a), u = [...c];
			if (l >= 0) {
				let e = u[l];
				u[l] = {
					centerCreatedAt: i,
					radiusSec: Math.max(e.radiusSec, a),
					fetchedAt: Math.max(e.fetchedAt, r)
				};
			} else u.unshift({
				centerCreatedAt: i,
				radiusSec: a,
				fetchedAt: r
			});
			let d = g2(u, s, t, n);
			return await this.db.postHistoryJumpAnchors.put({
				id: e.pubkeyHex,
				value: {
					pubkeyHex: e.pubkeyHex,
					anchors: d
				},
				updatedAt: s
			}), d;
		});
	}
	async hasNearbyAnchorForPubkey(e) {
		let t = Number.isFinite(e.targetCreatedAt) ? Math.trunc(e.targetCreatedAt) : 0;
		return (await this.getForPubkey(e.pubkeyHex, {
			ttlMs: e.ttlMs,
			maxCount: e.maxCount
		})).some((e) => Math.abs(t - e.centerCreatedAt) <= e.radiusSec);
	}
	async reconcileWithFrontier(e) {
		let t = Number.isFinite(e.frontierVisibleUntil) ? Math.trunc(e.frontierVisibleUntil) : 0, n = Number.isFinite(e.toleranceSec) ? Math.max(0, Math.trunc(e.toleranceSec ?? 0)) : 0, r = e.ttlMs ?? 2592e6, i = e.maxCount ?? 200, a = await this.getForPubkey(e.pubkeyHex, {
			ttlMs: r,
			maxCount: i
		}), o = a.filter((e) => {
			let r = e.centerCreatedAt + e.radiusSec;
			return Math.max(0, t - r) <= n;
		}), s = a.filter((e) => !o.includes(e)), c = o.length > 0 ? Math.min(t, ...o.map((e) => Math.max(0, e.centerCreatedAt - e.radiusSec))) : t;
		return o.length > 0 && await this.db.postHistoryJumpAnchors.put({
			id: e.pubkeyHex,
			value: {
				pubkeyHex: e.pubkeyHex,
				anchors: s
			},
			updatedAt: this.now()
		}), {
			nextVisibleUntil: c,
			removedCount: o.length,
			anchors: s
		};
	}
	async clearForPubkey(e) {
		e && await this.db.postHistoryJumpAnchors.delete(e);
	}
}();
function y2(e) {
	return e.map((e) => e.event?.id).filter((e) => !!e);
}
function b2({ currentPosts: e, olderPosts: t, anchorEventId: n = null, maxVisiblePosts: r, keepAbove: i }) {
	let a = [...e, ...t];
	if (a.length <= r) return {
		posts: a,
		didTrimForOlderAppend: !1,
		didDeferOlderPosts: !1
	};
	if (e.length < r) {
		let n = Math.max(0, r - e.length), i = t.slice(0, n);
		return {
			posts: [...e, ...i],
			didTrimForOlderAppend: !1,
			didDeferOlderPosts: i.length < t.length
		};
	}
	let o = typeof n == "string" ? a.findIndex((e) => e.eventId === n) : -1, s = (n) => {
		let i = a.slice(n, n + r);
		return {
			posts: i,
			didTrimForOlderAppend: !0,
			didDeferOlderPosts: Math.max(0, i.length - Math.max(0, e.length - n)) < t.length
		};
	};
	if (o < 0) return s(a.length - r);
	let c = Math.max(0, a.length - r);
	return s(Math.min(c, Math.max(0, o - i)));
}
var x2 = 43200, S2 = [
	43200,
	86400,
	259200,
	604800,
	1209600,
	2592e3
], C2 = 2592e3;
function w2({ status: e, changed: t, didCursorAdvanceOlder: n, hitLimit: r, continuedWithinWindow: i, attemptIndex: a, maxAttempts: o, totalVisibleAdded: s, targetVisibleAdded: c, exploredSeconds: l, maxExploreSeconds: u }) {
	return e === "success" ? n ? r && !i ? {
		shouldContinue: !1,
		reason: "hit-limit-continuation-unavailable"
	} : s >= c ? {
		shouldContinue: !1,
		reason: "target-visible-added-reached"
	} : l >= u ? {
		shouldContinue: !1,
		reason: "max-explore-seconds-reached"
	} : a >= o ? {
		shouldContinue: !1,
		reason: "max-attempts-reached"
	} : {
		shouldContinue: !0,
		reason: t ? "small-batch-continue" : "empty-window-continue"
	} : {
		shouldContinue: !1,
		reason: "cursor-not-advanced"
	} : {
		shouldContinue: !1,
		reason: `status-${e}`
	};
}
async function T2({ nextUntil: e, visibleOldestCreatedAt: t, pubkeyHex: n, getOldestCreatedAt: r, getNowSeconds: i = () => Math.floor(Date.now() / 1e3) }) {
	if (typeof e == "number") return e;
	if (typeof t == "number") return t;
	let a = await r(n);
	if (typeof a == "number") return a;
	let o = i();
	return Number.isFinite(o) ? o : null;
}
function E2(e, t) {
	let n = [];
	return e.hasMore && n.push("hasMore"), e.rawCount >= t && n.push("rawCount"), e.perRelayCounts.some((e) => e.rawCount >= t) && n.push("perRelayRawCount"), n;
}
function e4(e) {
	return typeof e.oldestCreatedAt == "number" ? e.oldestCreatedAt : e.events.reduce((e, t) => {
		let n = t.event.created_at;
		return Number.isFinite(n) && (e === null || n < e) ? Math.trunc(n) : e;
	}, null);
}
function t4({ previousVisibleUntil: e, resolvedFetchUntil: t, usingBatchCursor: n, isSparseListing: r }) {
	return typeof e == "number" && !r() ? e : typeof t == "number" ? n ? t : typeof e == "number" ? Math.min(t, e) : t : e;
}
function n4(e) {
	return S2[Math.min(e, S2.length - 1)];
}
function r4(e) {
	return Math.min(e + 1, S2.length - 1);
}
function i4(e, t, n) {
	let r = E2(e, n).length > 0, i = e4(e), a = typeof i == "number" && i > t.since ? i - t.since : 0, o = e.status === "success" && r && typeof i == "number" && i > t.since && a >= 3600, s = t.since > 0 ? t.since : null, c = null;
	return o && typeof i == "number" && (s = i, c = t.since), {
		hitLimit: r,
		canContinueWithinWindow: o,
		nextUntilCursor: s,
		nextContinuationSince: c
	};
}
function a4({ nextUntilCursor: e, effectiveFetchUntil: t, currentVisibleCount: n, clickStartVisibleCount: r, exploredSeconds: i }) {
	return {
		didCursorAdvanceOlder: typeof e == "number" && e < t,
		totalVisibleAdded: Math.max(0, n - (r ?? n)),
		nextExploredSeconds: i + (typeof e == "number" ? Math.max(0, t - e) : Math.max(0, t))
	};
}
function o4({ nextExternalFloor: e, previousVisibleUntil: t, rangesBeforeFetch: n }) {
	return {
		connectedSavedRange: typeof e == "number" && typeof t == "number" && n.some((n) => n.until < t && e <= n.since),
		coverageAdvanced: typeof e == "number" && typeof t == "number" && e < t
	};
}
function s4(e) {
	return e ? {
		eventId: e.eventId,
		postedAt: e.postedAt,
		createdAt: e.createdAt
	} : null;
}
function c4(e, t) {
	return !!e && !!t && e.postedAt === t.postedAt && e.createdAt === t.createdAt && e.eventId === t.eventId;
}
function l4(e, t) {
	return typeof t == "number" ? ni.countVisibleForPubkey(e, t) : ni.countForPubkey(e);
}
var u4 = 259200, d4 = 100, f4 = 6e3;
function p4(e, t) {
	if (e.length === 0) return !0;
	let n = e[e.length - 1]?.createdAt;
	return !Number.isFinite(n) || (n ?? 0) > t;
}
var m4 = {
	loadedPosts: [],
	searchPosts: [],
	searchQuery: "",
	totalCount: 0,
	totalCountKnown: !1,
	totalCountFailed: !1,
	searchTotalCount: 0,
	searchTotalCountKnown: !1,
	searchHasNext: !1,
	hasMoreRemote: !1,
	nextUntil: null,
	lastDialogOpenRefreshAt: null,
	visibleUntil: null,
	hasJumpCacheAnchors: !1,
	hasOlderLocal: !1,
	hasNewerLocal: !1
}, h4 = /* @__PURE__ */ new Map();
function g4(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length > 0 ? t : null;
}
function _4(e) {
	return {
		loadedPosts: [...e.loadedPosts],
		searchPosts: [...e.searchPosts],
		searchQuery: e.searchQuery ?? "",
		totalCount: e.totalCount,
		totalCountKnown: e.totalCountKnown ?? e.totalCount > 0,
		totalCountFailed: e.totalCountFailed ?? !1,
		searchTotalCount: e.searchTotalCount,
		searchTotalCountKnown: e.searchTotalCountKnown ?? e.searchTotalCount > 0,
		searchHasNext: e.searchHasNext,
		hasMoreRemote: e.hasMoreRemote,
		nextUntil: e.nextUntil,
		lastDialogOpenRefreshAt: e.lastDialogOpenRefreshAt,
		visibleUntil: e.visibleUntil,
		coverageAnchorCreatedAt: e.coverageAnchorCreatedAt ?? null,
		hasJumpCacheAnchors: e.hasJumpCacheAnchors ?? !1,
		hasOlderLocal: e.hasOlderLocal,
		hasNewerLocal: e.hasNewerLocal
	};
}
function v4(e, t) {
	let n = g4(e);
	n && h4.set(n, _4(t));
}
r(function() {
	h4.clear();
});
var y4 = xa([...Te]), b4 = 5;
function x4({ getShow: e, getSessionOpen: t = e, getPubkeyHex: n, getRxNostr: r, getRelayConfig: i, getSessionScrollState: a = () => null, onSessionScrollStateInvalidated: o = () => {}, onSavedAuthoredPosts: s = () => void 0, onLocalHistoryChanged: c = (e) => e(), prepareLocalPreviews: u, onChildInteractionBadgeRefreshRequested: d = () => void 0, onQuoteVisibleRangeRefreshRequested: f = () => void 0, quoteVisibleRangeRepairExecutor: p = void 0, pageSize: m = 50, searchDebounceMs: h = 250 }) {
	let g = function(e) {
		let t = Sv(e);
		return wv(t ? xv.get(t) ?? bv : bv);
	}(n()), _ = function(e) {
		let t = g4(e);
		return _4(t ? h4.get(t) ?? m4 : m4);
	}(n()), v = _.searchQuery === g.searchQuery && g.searchQuery.length > 0, y = _.totalCountKnown ?? _.totalCount > 0, b = _.totalCountFailed ? "failed" : y ? "ready" : "unknown", x = lo({
		loadedPosts: _.loadedPosts,
		searchPosts: v ? _.searchPosts : [],
		searchInput: g.searchInput,
		searchQuery: g.searchQuery,
		currentPage: 1,
		searchPage: v ? g.searchPage : 1,
		totalCount: _.totalCount,
		totalCountKnown: y,
		totalCountStatus: b,
		searchTotalCount: _.searchTotalCount,
		searchTotalCountKnown: v && (_.searchTotalCountKnown ?? _.searchTotalCount > 0),
		searchHasNext: _.searchHasNext,
		syncStatus: "idle",
		currentViewRefetchStatus: "idle",
		currentViewRefetchMessageKey: null,
		currentViewRefetchMessageValues: null,
		hasMoreRemote: _.hasMoreRemote,
		nextUntil: _.nextUntil,
		lastDialogOpenRefreshAt: _.lastDialogOpenRefreshAt,
		visibleUntil: _.visibleUntil,
		hasJumpCacheAnchors: _.hasJumpCacheAnchors,
		hasOlderLocal: _.hasOlderLocal,
		hasNewerLocal: _.hasNewerLocal,
		listingMode: "contiguous",
		sparseSource: null,
		hasSavedPostsOutsideVisibleRange: !1,
		latestOlderBackfillUiResult: null
	}), C = V(!1), w = H(() => x.totalCountStatus === "failed"), T = V(lo(_.coverageAnchorCreatedAt ?? null)), ee = V(lo([])), D = V(lo([])), O = V(lo([])), k = null, A = null, te = V(lo(_n.getSessionGeneration())), ne = H(() => vv(K(ee), K(D))), ie = H(() => vv(K(ee), K(D), K(O))), ae = null, oe, se = nn(i()), le = n(), ue = r(), M = 0, de = !1, N = 0, P = !1, fe = V(!1), pe = V(null), me = null, he = 0, ge = null, _e = 0, ve = V(!1), ye = V("idle"), F = !1, be = !1, xe = V(!1), Se = Promise.resolve(), Ce = !1, we = null, et = V("idle"), tt = 0, nt = g4(n()), rt = V(lo(nt)), it = null, at = null, ot = null, st = 0, ct = V(null), lt = V(!0), ut = V(!1), dt = E.localRelayUrl, ft = r(), pt = _n.getSessionGeneration(), mt = V(!1), ht = 0, gt = Promise.resolve(), _t = null, vt = V(!1), bt = 0, xt = null, Ct = null, wt = r(), Tt = v ? g.searchQuery : "", tn = !v, rn = lo({
		windowSeconds: x2,
		nextUntil: null,
		consecutiveEmptyCount: 0,
		lastRange: null,
		continuationSince: null,
		exhausted: !1
	}), on = Math.max(m * 3, m), { resetOlderBackfillSearchState: sn, fetchOlderFromRelaysForRequest: cn } = function(e) {
		let { state: t, olderBackfillSearch: n, getRelayConfig: r } = e;
		async function i(r, i = t.visibleUntil) {
			let a = e.coverage.getVisibleOldestCreatedAt();
			return (!e.coverage.hasLocalBrowsingRanges() || e.coverage.isSparseListingContext(t.visibleUntil)) && typeof a == "number" && (i === null ? t.hasJumpCacheAnchors : a < i) ? a : typeof n.nextUntil == "number" ? n.nextUntil : T2({
				nextUntil: t.nextUntil,
				visibleOldestCreatedAt: a,
				pubkeyHex: r,
				getOldestCreatedAt: (e) => ni.getOldestCreatedAt(e)
			});
		}
		function a(e, r) {
			n.nextUntil = e, n.continuationSince = r, n.exhausted = e === null, t.nextUntil = e, t.hasMoreRemote = e !== null;
		}
		function o(e, t, r) {
			E2(t, r);
			let i = e4(t);
			typeof i == "number" && i - e.since, t.rawCount ?? t.events.length, t.uniqueCount ?? t.events.length, typeof n.nextUntil == "number" && function(e) {
				if (!Number.isFinite(e)) return null;
				let t = Math.trunc(e) - 1;
				return t < 0 ? null : {
					since: (typeof n.continuationSince == "number" && n.continuationSince <= t ? n.continuationSince : null) ?? Math.max(0, t - n.windowSeconds),
					until: t,
					windowSeconds: n.windowSeconds
				};
			}(n.nextUntil);
		}
		return {
			resetOlderBackfillSearchState: function() {
				n.windowSeconds = x2, n.nextUntil = null, n.consecutiveEmptyCount = 0, n.lastRange = null, n.continuationSince = null, n.exhausted = !1;
			},
			fetchOlderFromRelaysForRequest: async function(s, c, l, u, d, f) {
				let p;
				for (; t.listingMode === "contiguous";) {
					let n = await e.coverage.readExternalVisibleUntil(s);
					if (!u()) return !1;
					let r = s4(t.loadedPosts.at(-1)), i = r ? await ni.hasOlderVisiblePosts({
						pubkeyHex: s,
						visibleUntil: n,
						cursor: r
					}) : !1;
					if (!u()) return !1;
					let a = await e.coverage.readExternalVisibleUntil(s);
					if (!u()) return !1;
					if (t.listingMode !== "contiguous") break;
					if (!(a !== n || r && !c4(r, s4(t.loadedPosts.at(-1))))) {
						if (p = n, i) {
							e.contiguousProgress.clear();
							let t = !1;
							return await e.reveal.commitViewport(async () => {
								u() && (t = await e.reveal.loadOlderVisiblePosts({
									anchorEventId: d.anchorEventId,
									relayFetchViewportCommit: d.viewportCommit,
									useContiguousProgress: !1
								}));
							}), t;
						}
						break;
					}
				}
				let m = C2, h = Math.max(1, Math.min(e.pageSize, 30)), g = null, _ = 0, v = 0, y = 0, b = null, x = null, S = !1, C = 0, w = null, T = null;
				for (;;) {
					_ += 1;
					let E = await e.coverage.readExternalVisibleUntil(s), ee = b ?? await i(s, E), D = typeof b == "number", O = _ === 1 && p !== void 0 && p === E ? p : E;
					if (!u()) return S;
					let k = t4({
						previousVisibleUntil: O,
						resolvedFetchUntil: ee,
						usingBatchCursor: D,
						isSparseListing: () => e.coverage.hasLocalBrowsingRanges() ? e.coverage.isSparseListingContext(t.visibleUntil) : e.coverage.isSparseListingContext(O)
					});
					if (typeof k != "number") return S;
					let A = await e.coverage.readExternalContinuity(s);
					if (!u()) return S;
					let te = n4(y), ne = yv(A, Math.trunc(k), te, x);
					if (!ne) return a(null, null), S;
					let re = {
						...ne,
						windowSeconds: te
					}, ie = T?.visibleUntil === O ? T.count : await l4(s, O);
					if (!u()) return S;
					g === null && (g = ie);
					let ae = !1, oe = {
						insertedCount: 0,
						updatedCount: 0,
						unchangedCount: 0,
						appliedDeletionCount: 0
					}, se = await e.createAuthoredScope(s, c, l);
					if (!u() || !se.isActive()) return S;
					let ce = St.fetchLatest(c, {
						pubkeyHex: s,
						relayConfig: r(),
						reason: "older-backfill",
						limit: 150,
						timeoutMs: yt,
						since: re.since,
						until: re.until
					});
					e.fetchSlot.set(ce);
					let le = await ce.promise;
					if (!u() || e.fetchSlot.get() !== ce || (e.fetchSlot.set(null), !se.isActive() || le.status === "cancelled")) return S;
					if (le.events.length > 0 || le.relayFetchCoverage?.length) {
						let e = await Ee(le, se);
						if (e.applied === !1 || !se.isActive()) return S;
						oe = e, ae = oe.insertedCount + oe.updatedCount > 0;
					}
					if (!u()) return S;
					let j = e.coverage.getVisibleOldestCreatedAt(), ue = typeof j == "number" && (t.visibleUntil === null ? t.hasJumpCacheAnchors : j < t.visibleUntil), M = ue ? O : await e.coverage.updateVisibleUntilFromFetch(s, le);
					if (!u()) return S;
					let de = await l4(s, M);
					if (!u()) return S;
					T = {
						visibleUntil: M,
						count: de
					};
					let N = !1;
					ue || (N = await e.contiguousProgress.reconcileAfterDatabaseChange(s, M, { preserveReachedVisibleCount: !0 }));
					let P = de > ie, fe = _ > 1 && !P && !ae && M === O;
					if (!fe && (await e.reveal.refreshSavedPostsOutsideVisibleRange(s, M, null, l), !u())) return S;
					let pe = i4(le, re, 150), { hitLimit: me, canContinueWithinWindow: he, nextContinuationSince: ge } = pe, _e = pe.nextUntilCursor;
					n.windowSeconds = te, n.lastRange = {
						...re,
						hitLimit: me
					}, le.status === "success" && le.events.length === 0 ? n.consecutiveEmptyCount += 1 : le.events.length > 0 && (n.consecutiveEmptyCount = 0);
					let ve = await e.coverage.readExternalVisibleUntil(s);
					if (!u()) return S;
					typeof ve == "number" && !ue && (_e = ve), a(_e, ge), o(re, le, 150);
					let ye = !1, F = {
						loadedPostsBeforeLength: t.loadedPosts.length,
						loadedPostsAfterLength: t.loadedPosts.length,
						olderPostsLength: 0,
						visibleOldestBefore: t.loadedPosts.length > 0 ? t.loadedPosts[t.loadedPosts.length - 1]?.createdAt ?? null : null,
						visibleOldestAfter: t.loadedPosts.length > 0 ? t.loadedPosts[t.loadedPosts.length - 1]?.createdAt ?? null : null,
						didTrimForOlderAppend: !1,
						didDeferOlderPosts: !1,
						maxVisiblePosts: e.maxVisiblePosts
					};
					if (await e.reveal.commitViewport(async () => {
						u() && (t.searchQuery ? await e.reveal.rebuildSearchResultsThroughPage(t.searchPage, t.searchQuery) : (e.reveal.refreshTotalCount({ force: ae }), P || ae ? ye = t.sparseSource === "saved" ? await e.reveal.loadOlderSavedPosts(s, e.reveal.getLoadRequestId(), {
							anchorEventId: d.anchorEventId,
							relayFetchViewportCommit: d.viewportCommit
						}) : ue ? await e.reveal.loadOlderSparsePosts(s, e.reveal.getLoadRequestId(), {
							anchorEventId: d.anchorEventId,
							relayFetchViewportCommit: d.viewportCommit
						}) : await e.reveal.loadOlderVisiblePosts({
							anchorEventId: d.anchorEventId,
							relayFetchViewportCommit: d.viewportCommit,
							metrics: F,
							reason: "normal-older-reveal",
							useContiguousProgress: !1,
							preserveContiguousProgressAfterDatabaseChange: N
						}) : fe || await e.reveal.refreshTimelineAvailability(s)));
					}), !u()) return S;
					let be = ye || P || ae, xe = S || be, { didCursorAdvanceOlder: Se, totalVisibleAdded: Ce, nextExploredSeconds: we } = a4({
						nextUntilCursor: _e,
						effectiveFetchUntil: k,
						currentVisibleCount: de,
						clickStartVisibleCount: g,
						exploredSeconds: v
					}), Te = w2({
						status: le.status,
						changed: be,
						didCursorAdvanceOlder: Se,
						hitLimit: me,
						continuedWithinWindow: he,
						attemptIndex: _,
						maxAttempts: 6,
						totalVisibleAdded: Ce,
						targetVisibleAdded: h,
						exploredSeconds: we,
						maxExploreSeconds: m
					}), { connectedSavedRange: et, coverageAdvanced: tt } = o4({
						nextExternalFloor: ve,
						previousVisibleUntil: O,
						rangesBeforeFetch: A
					}), nt = Te.shouldContinue && tt && !t.hasOlderLocal && !et, rt = nt ? C + 1 : C;
					if (v = we, nt) t.latestOlderBackfillUiResult = {
						changed: xe,
						didTrimForOlderAppend: F.didTrimForOlderAppend,
						didDeferOlderPosts: F.didDeferOlderPosts,
						loadedPostsBeforeLength: F.loadedPostsBeforeLength,
						loadedPostsAfterLength: F.loadedPostsAfterLength,
						maxVisiblePosts: F.maxVisiblePosts,
						autoRetryCount: rt,
						autoRetryReason: Te.reason,
						attemptIndex: _,
						maxAttempts: 6,
						clickStartVisibleCount: g ?? de,
						currentVisibleCount: de,
						totalVisibleAdded: Ce,
						targetVisibleAdded: h,
						shouldContinueForSmallBatch: nt,
						exploredSeconds: v,
						maxExploreSeconds: m
					}, C = rt, w = Te.reason, S = xe, b = _e, x = ge, he || (y = r4(y));
					else return w = Te.reason, S = xe, t.latestOlderBackfillUiResult = {
						changed: S,
						didTrimForOlderAppend: F.didTrimForOlderAppend,
						didDeferOlderPosts: F.didDeferOlderPosts,
						loadedPostsBeforeLength: F.loadedPostsBeforeLength,
						loadedPostsAfterLength: F.loadedPostsAfterLength,
						maxVisiblePosts: F.maxVisiblePosts,
						autoRetryCount: C,
						autoRetryReason: w,
						attemptIndex: _,
						maxAttempts: 6,
						clickStartVisibleCount: g ?? de,
						currentVisibleCount: de,
						totalVisibleAdded: Ce,
						targetVisibleAdded: h,
						shouldContinueForSmallBatch: nt,
						exploredSeconds: v,
						maxExploreSeconds: m
					}, le.status === "success" ? f(!0) : f(!1), S;
				}
			}
		};
	}({
		state: x,
		olderBackfillSearch: rn,
		pageSize: m,
		maxVisiblePosts: on,
		getRelayConfig: i,
		createAuthoredScope: (e, t, n) => fa(e, t, n),
		fetchSlot: {
			get: () => at,
			set: (e) => {
				at = e;
			}
		},
		coverage: {
			readExternalVisibleUntil: async function(e) {
				return K(T) === null ? ua(e) : ai(await oa(e), K(T));
			},
			readExternalContinuity: oa,
			updateVisibleUntilFromFetch: (e, t) => ga(e, t),
			hasLocalBrowsingRanges: () => K(O).length > 0,
			isSparseListingContext: (e) => Ta(e),
			getVisibleOldestCreatedAt: () => K(lr)
		},
		contiguousProgress: {
			clear: oi,
			reconcileAfterDatabaseChange: async function(t, r, i) {
				let a = xt;
				if (!a || a.pubkeyHex !== t || K(gn) || x.listingMode !== "contiguous" || x.sparseSource !== null || n() !== t || !i.preserveReachedVisibleCount) return !1;
				let o = s4(x.loadedPosts[x.loadedPosts.length - 1]);
				if (!c4(o, a.oldestCursor)) return !1;
				let s = await _a(t, r);
				return !e() || n() !== t || !c4(o, s4(x.loadedPosts[x.loadedPosts.length - 1])) ? !1 : (xt = {
					...a,
					visibleUntil: r,
					revision: ln(t),
					totalVisibleCount: s
				}, !0);
			}
		},
		reveal: {
			getLoadRequestId: () => N,
			commitViewport: Er,
			loadOlderVisiblePosts: uo,
			loadOlderSavedPosts: U,
			loadOlderSparsePosts: fo,
			rebuildSearchResultsThroughPage: (e, t) => pn(e, t),
			refreshTotalCount: (e) => z(e),
			refreshTimelineAvailability: (e) => ro(e),
			refreshSavedPostsOutsideVisibleRange: to
		}
	}), un = h2({
		getShow: e,
		getPubkeyHex: n,
		getRxNostr: r,
		getRelayConfig: i,
		getLoadedPosts: () => x.loadedPosts,
		onChildInteractionBadgeRefreshRequested: d,
		onQuoteVisibleRangeRefreshRequested: f,
		quoteVisibleRangeRepairExecutor: p
	}), { isCurrentSearchLoad: dn, loadSearchPage: fn, rebuildSearchResultsThroughPage: pn } = function(e) {
		let { state: t, pageSize: n } = e;
		function r(e, t) {
			return e === t || e.length === t.length && e.every((e, n) => e === t[n]);
		}
		function i(e, t) {
			let n = [];
			for (let r of t) e.has(r.eventId) || (e.add(r.eventId), n.push(r));
			return n;
		}
		function a(e, t) {
			if (t.length === 0) return e;
			let n = i(new Set(e.map((e) => e.eventId)), t);
			return n.length > 0 ? [...e, ...n] : e;
		}
		function o(e) {
			r(t.searchPosts, e) || (t.searchPosts = e);
		}
		async function s(n, r, i, a) {
			return e.hasCompletedFirstPostPaint() ? !0 : await (a ?? e.waitForFirstPostPaint(n, () => c(r, i, n), () => t.searchPosts.length > 0));
		}
		function c(n, r, i) {
			return n === e.getSearchLoadRequestId() && e.getShow() && e.getPubkeyHex() === i && r === t.searchQuery;
		}
		async function l(i, a, s, l = !1, u) {
			let d = e.getPubkeyHex();
			if (!d || !a) return null;
			let f = { items: null }, p = !1, m = await wy.searchLocalPosts({
				pubkeyHex: d,
				query: a,
				page: i,
				pageSize: n,
				onProgress: l ? async (n) => {
					if (c(s, a, d)) {
						if (f.items = n.items, o(n.items), t.searchTotalCountKnown = !1, t.searchHasNext = !1, n.phase === "partial" && !e.hasCompletedFirstPostPaint() && !p) {
							p = !0;
							let n = e.waitForFirstPostPaint(d, () => c(s, a, d), () => t.searchPosts.length > 0);
							n.catch(() => !1), u?.(n);
						}
						await Eo();
					}
				} : void 0
			});
			if (!c(s, a, d)) return null;
			let h = f.items;
			return h !== null && r(h, m.items) ? {
				...m,
				items: t.searchPosts
			} : m;
		}
		return {
			isCurrentSearchLoad: c,
			loadSearchPage: async function(r, i) {
				let u = e.getPubkeyHex();
				if (!u || !i) return t.searchPosts = [], t.searchTotalCount = 0, t.searchTotalCountKnown = !1, t.searchHasNext = !1, !1;
				let d = e.beginSearchLoadRequest(), f = Math.max(1, Math.trunc(r)), p = t.searchTotalCountKnown, m = null;
				e.setSearchPageLoading(!0), e.setSearchResultStatus("loading"), t.searchTotalCountKnown = !1;
				try {
					let r = await l(f, i, d, f === 1, (e) => {
						m = e;
					});
					if (!r) return !1;
					let h = aa(f, r.total, n);
					return h === f ? (t.searchTotalCount = r.total, t.searchTotalCountKnown = !0, o(f === 1 ? r.items : a(t.searchPosts, r.items)), t.searchPage = h, t.searchHasNext = r.hasNext, e.setSearchResultStatus("ready"), await s(u, d, i, m)) : (d === e.getSearchLoadRequestId() && c(d, i, u) && (t.searchTotalCountKnown = p, e.setSearchResultStatus("ready")), !1);
				} catch {
					return d === e.getSearchLoadRequestId() && e.setSearchResultStatus("failed"), !1;
				} finally {
					d === e.getSearchLoadRequestId() && e.setSearchPageLoading(!1);
				}
			},
			rebuildSearchResultsThroughPage: async function(r, a, c = e.beginSearchLoadRequest()) {
				let u = e.getPubkeyHex();
				if (!u || !a) return !1;
				let d = Math.max(1, Math.trunc(r)), f = null;
				e.setSearchPageLoading(!0), e.setSearchResultStatus("loading"), t.searchTotalCountKnown = !1;
				try {
					let r = await l(1, a, c, d === 1, (e) => {
						f = e;
					});
					if (!r) return !1;
					let p = aa(d, r.total, n), m = r.items, h = r;
					if (p > 1) {
						m = [...r.items];
						let e = new Set(r.items.map((e) => e.eventId));
						for (let t = 2; t <= p; t += 1) {
							let n = await l(t, a, c);
							if (!n) return !1;
							m.push(...i(e, n.items)), h = n;
						}
					}
					return o(m), t.searchTotalCount = r.total, t.searchTotalCountKnown = !0, t.searchPage = p, t.searchHasNext = h.hasNext, e.setSearchResultStatus("ready"), await s(u, c, a, f);
				} catch {
					return c === e.getSearchLoadRequestId() && e.setSearchResultStatus("failed"), !1;
				} finally {
					c === e.getSearchLoadRequestId() && e.setSearchPageLoading(!1);
				}
			}
		};
	}({
		state: x,
		pageSize: m,
		getShow: e,
		getPubkeyHex: n,
		getSearchLoadRequestId: () => _e,
		beginSearchLoadRequest: () => ++_e,
		setSearchPageLoading: (e) => {
			L(ve, e, !0);
		},
		setSearchResultStatus: (e) => {
			L(ye, e, !0);
		},
		hasCompletedFirstPostPaint: () => P,
		waitForFirstPostPaint: pi
	}), { jumpToCreatedAt: mn, jumpToEventId: hn } = function(e) {
		let { state: t, pageSize: n, maxVisiblePosts: r, getShow: i, getPubkeyHex: a, getRxNostr: o, getRelayConfig: s } = e;
		async function c(n) {
			return e.refreshTotalCount(n.forceTotalCount ? { force: !0 } : void 0), t.listingMode = n.sparse ? "sparse" : "contiguous", t.sparseSource = n.sparse ? "jump" : null, t.loadedPosts = n.posts, e.resetOlderBackfillSearchState(), await e.refreshTimelineAvailability(n.pubkeyHex, n.posts, n.requestId), !0;
		}
		return {
			jumpToCreatedAt: async function(r) {
				e.clearContiguousProgress();
				let l = a();
				if (!l) return !1;
				let u = e.beginLoadRequest(), d = await e.refreshVisibleUntil(l), f = await ni.getVisibleChunkFromCreatedAt({
					pubkeyHex: l,
					visibleUntil: d,
					createdAt: r,
					limit: n
				});
				if (!i() || u !== e.getLoadRequestId()) return !1;
				if (f.length === 0) return e.refreshTotalCount(), t.loadedPosts = [], t.hasOlderLocal = !1, t.hasNewerLocal = !1, !1;
				let p = () => c({
					pubkeyHex: l,
					requestId: u,
					posts: f,
					sparse: !1
				}), m = () => ni.getVisibleChunkFromCreatedAt({
					pubkeyHex: l,
					visibleUntil: d,
					createdAt: r,
					limit: n,
					query: { contiguous: !1 }
				});
				if (!p4(f, r) || r <= 0) return p();
				let h = await v2.hasNearbyAnchorForPubkey({
					pubkeyHex: l,
					targetCreatedAt: r
				});
				if (!i() || u !== e.getLoadRequestId()) return !1;
				if (h) {
					let t = await m();
					if (!i() || u !== e.getLoadRequestId()) return !1;
					if (!p4(t, r)) return c({
						pubkeyHex: l,
						requestId: u,
						posts: t,
						sparse: !0
					});
				}
				let g = o();
				if (!g) return p();
				e.cancelCurrentSync();
				let _ = e.beginFetchRequest();
				t.syncStatus = "syncing";
				let v = Math.max(0, r - u4), y = () => (e.isCurrentFetchRequest(_) && (t.syncStatus = "idle"), !1), b = await e.createAuthoredScope(l, g, _);
				if (!b.isActive()) return y();
				let x = St.fetchLatest(g, {
					pubkeyHex: l,
					relayConfig: s(),
					reason: "repair-visible-range",
					limit: d4,
					since: v,
					until: r,
					timeoutMs: f4,
					quorumEarlyStop: !0
				});
				e.setCurrentFetchTask(x);
				let S = await x.promise;
				if (!e.isCurrentFetchRequest(_) || e.getCurrentFetchTask() !== x) return !1;
				if (e.setCurrentFetchTask(null), !b.isActive() || S.status === "cancelled") return t.syncStatus = "idle", !1;
				let C = null;
				if (S.events.length > 0 || S.relayFetchCoverage?.length) {
					if ((await Ee(S, b)).applied === !1 || !b.isActive()) return y();
					C = v2.addForPubkey({
						pubkeyHex: l,
						centerCreatedAt: r,
						radiusSec: u4,
						fetchedAt: S.fetchedAt,
						localWriteScope: {
							ownerPubkeyHex: l,
							expectedRevision: b.expectedRevision,
							isActive: () => b.isActive()
						}
					}).then(() => {
						t.hasJumpCacheAnchors = !0;
					});
				}
				let w = () => i() && u === e.getLoadRequestId(), [T] = await Promise.all([w() ? m() : null, C]);
				return t.syncStatus = "idle", !T || !w() || p4(T, r) ? !1 : (await c({
					pubkeyHex: l,
					requestId: u,
					posts: T,
					sparse: !0,
					forceTotalCount: S.events.length > 0
				}), e.repairJump({
					ownerPubkeyHex: l,
					rxNostr: g,
					visiblePosts: T,
					isActive: () => i() && a() === l && o() === g && u === e.getLoadRequestId()
				}).catch(() => void 0), !0);
			},
			jumpToEventId: async function(o) {
				e.clearContiguousProgress();
				let s = a();
				if (!s || !o) return !1;
				let c = e.beginLoadRequest(), l = await e.refreshVisibleUntil(s, c), u = (e) => ni.getVisibleChunkAroundEventId({
					pubkeyHex: s,
					visibleUntil: e,
					eventId: o,
					limit: r,
					keepAbove: n
				}), d = await u(l);
				if (!i() || c !== e.getLoadRequestId()) return !1;
				let f = d.some((e) => e.eventId === o), p = !1;
				return !f && typeof l == "number" && (d = await u(null), p = !0, !i() || c !== e.getLoadRequestId()) || !d.some((e) => e.eventId === o) ? !1 : (e.refreshTotalCount(), t.listingMode = p ? "sparse" : "contiguous", t.sparseSource = p ? "jump" : null, t.loadedPosts = d, t.hasOlderLocal = !1, t.hasNewerLocal = !1, e.resetOlderBackfillSearchState(), e.refreshTimelineAvailability(s, d, c).catch(() => void 0), !0);
			}
		};
	}({
		state: x,
		pageSize: m,
		maxVisiblePosts: on,
		getShow: e,
		getPubkeyHex: n,
		getRxNostr: r,
		getRelayConfig: i,
		getLoadRequestId: () => N,
		beginLoadRequest: () => ++N,
		beginFetchRequest: () => ++bt,
		isCurrentFetchRequest: ci,
		getCurrentFetchTask: () => at,
		setCurrentFetchTask: (e) => {
			at = e;
		},
		cancelCurrentSync: Cr,
		clearContiguousProgress: oi,
		refreshVisibleUntil: (e, t) => pa(e, t),
		createAuthoredScope: (e, t, n) => fa(e, t, n),
		refreshTotalCount: (e) => z(e),
		resetOlderBackfillSearchState: sn,
		refreshTimelineAvailability: (e, t, n) => ro(e, t, n),
		repairJump: (e) => un.repairJump(e)
	}), gn = H(() => x.searchQuery.length > 0), { cancelCurrentViewRefetch: vn, clearCurrentViewRefetchFeedback: xn, scheduleCurrentViewRefetchMessageClearIfNeeded: Sn, refetchAroundCurrentView: Cn } = function(e) {
		let { state: t, getShow: n, getPubkeyHex: r, getRxNostr: i, getRelayConfig: a } = e, o = null, s = null;
		function c() {
			s !== null && (clearTimeout(s), s = null);
		}
		function l() {
			t.currentViewRefetchMessageKey = null, t.currentViewRefetchMessageValues = null, c();
		}
		function u() {
			c();
			let e = /* @__PURE__ */ new Set([
				"postHistory.repairNoChanges",
				"postHistory.repairAdded",
				"postHistory.repairChildInteractionsAdded",
				"postHistory.repairFetchFailed"
			]);
			e.has(t.currentViewRefetchMessageKey ?? "") && (s = setTimeout(() => {
				t.currentViewRefetchMessageKey !== null && e.has(t.currentViewRefetchMessageKey) && (t.currentViewRefetchMessageKey = null, t.currentViewRefetchMessageValues = null), s = null;
			}, 3500));
		}
		return {
			cancelCurrentViewRefetch: function() {
				o?.cancel(), o = null, e.cancelCurrentViewRelationRepair(), t.currentViewRefetchStatus === "refetching" && (t.currentViewRefetchStatus = "idle"), c();
			},
			clearCurrentViewRefetchFeedback: l,
			scheduleCurrentViewRefetchMessageClearIfNeeded: u,
			refetchAroundCurrentView: async function() {
				e.clearContiguousProgress();
				let s = r(), c = i();
				if (!s || !c || !e.canRefetchAroundCurrentView()) return;
				let d = t.searchQuery ? [] : function(e) {
					let t = e.map((e) => e.createdAt).filter((e) => Number.isFinite(e)).map((e) => Math.trunc(e));
					if (t.length === 0) return [];
					let n = Math.min(...t), r = Math.max(...t);
					return [{
						kinds: [...Te],
						rangeUnit: "custom",
						since: Math.max(0, n - s2),
						until: r + s2,
						limit: 250
					}];
				}(t.loadedPosts);
				if (d.length === 0) return;
				l(), t.currentViewRefetchStatus = "refetching";
				let f = null, p = Date.now();
				try {
					await e.refreshVisibleUntil(s), o2({
						phase: "visible-range-state",
						startedAt: p
					});
				} catch (e) {
					o2({
						phase: "visible-range-state",
						startedAt: p,
						error: e
					}), t.currentViewRefetchStatus = "idle", t.currentViewRefetchMessageKey = "postHistory.repairFetchFailed", t.currentViewRefetchMessageValues = null, u();
					return;
				}
				let m, h = Date.now();
				try {
					m = a2.refetchAroundCurrentView(c, {
						pubkeyHex: s,
						relayConfig: a(),
						preferredRanges: d,
						getRelayConfig: a,
						isActive: () => n() && r() === s && i() === c,
						onProgress: async () => void 0
					});
				} catch (e) {
					o2({
						phase: "primary-fetch",
						startedAt: h,
						error: e
					}), t.currentViewRefetchStatus = "idle", t.currentViewRefetchMessageKey = "postHistory.repairFetchFailed", t.currentViewRefetchMessageValues = null, u();
					return;
				}
				o = m, e.startLocalRepairRead({
					since: Math.min(...d.map((e) => e.since)),
					until: Math.max(...d.map((e) => e.until))
				});
				let g = !1, _ = h;
				try {
					let a = await m.promise;
					if (o !== m) return;
					if (o2({
						phase: "primary-fetch",
						startedAt: h,
						durationMs: a.timing?.primaryFetchDurationMs ?? 0,
						counts: c2(a)
					}), (a.timing?.primaryPersistAttemptCount ?? 0) > 0 && o2({
						phase: "primary-persist",
						startedAt: h,
						durationMs: a.timing?.primaryPersistDurationMs ?? 0,
						counts: { persistedRangeCount: a.timing?.primaryPersistAttemptCount ?? 0 }
					}), !n() || a.status === "cancelled") {
						o = null, t.currentViewRefetchStatus = "idle";
						return;
					}
					let l = Date.now();
					_ = l;
					try {
						let t = o;
						await e.extendVisibleUntilAfterRefetch(s, () => t === o), o2({
							phase: "visible-range-state",
							startedAt: l,
							counts: { processedRangeCount: a.processedRangeCount }
						});
					} catch (e) {
						throw f = "visible-range-state", o2({
							phase: "visible-range-state",
							startedAt: l,
							error: e,
							counts: { processedRangeCount: a.processedRangeCount }
						}), e;
					}
					let d = Date.now();
					_ = d;
					try {
						t.searchQuery ? await e.rebuildSearchResultsThroughPage(t.searchPage, t.searchQuery) : e.isShowingLatestPage() ? await e.loadLatestVisiblePosts({ skipTotalCountRefresh: !0 }) : await e.reloadVisibleWindowFromCurrentNewest({ skipTotalCountRefresh: !0 }), o2({
							phase: "visible-window-reload",
							startedAt: d,
							counts: { processedRangeCount: a.processedRangeCount }
						});
					} catch (e) {
						throw f = "visible-window-reload", o2({
							phase: "visible-window-reload",
							startedAt: d,
							error: e,
							counts: { processedRangeCount: a.processedRangeCount }
						}), e;
					}
					g = !0;
					let p = null;
					if (o === m && n() && r() === s && i() === c && t.loadedPosts.length > 0) {
						let a = Date.now();
						if (_ = a, p = await e.repairCurrentViewRelations({
							ownerPubkeyHex: s,
							rxNostr: c,
							visiblePosts: t.loadedPosts,
							isActive: () => o === m && n() && r() === s && i() === c
						}), o !== m || p.status === "cancelled" || !n()) return;
						for (let e of l2(p, a)) o2(e);
					}
					if (o !== m || !n() || r() !== s || i() !== c) return;
					t.searchQuery || e.refreshTotalCount({ force: !0 }), o = null, t.currentViewRefetchStatus = "idle";
					let v = u2(a, p?.savedDirectReplyCount ?? 0);
					t.currentViewRefetchMessageKey = v.key, t.currentViewRefetchMessageValues = v.values, u();
				} catch (a) {
					if (o !== m) return;
					if (!f) {
						let e = d2({
							error: a,
							activePhaseStartedAt: _,
							primaryRefetchReloadCompleted: g
						});
						o2({
							phase: e.phase,
							startedAt: e.startedAt,
							error: a,
							errorClass: e.errorClass
						});
					}
					g && !t.searchQuery && n() && r() === s && i() === c && e.refreshTotalCount({ force: !0 }), o = null, t.currentViewRefetchStatus = "idle", t.currentViewRefetchMessageKey = g ? "postHistory.repairNoChanges" : "postHistory.repairFetchFailed", t.currentViewRefetchMessageValues = null, u();
				}
			}
		};
	}({
		state: x,
		getShow: e,
		getPubkeyHex: n,
		getRxNostr: r,
		getRelayConfig: i,
		canRefetchAroundCurrentView: () => K(vr),
		clearContiguousProgress: oi,
		refreshVisibleUntil: (e) => pa(e),
		startLocalRepairRead: (e) => ti("repair-visible-range", e),
		extendVisibleUntilAfterRefetch: async function(t, r) {
			let i = M, a = await ua(t);
			return !de && i === M && r() && e() && n() === t && (x.visibleUntil = a), a;
		},
		rebuildSearchResultsThroughPage: (e, t) => pn(e, t),
		isShowingLatestPage: () => x.loadedPosts.length === 0 || !x.hasNewerLocal && x.listingMode === "contiguous" && x.sparseSource === null && x.loadedPosts.length <= m,
		loadLatestVisiblePosts: (e) => io(e),
		reloadVisibleWindowFromCurrentNewest: (e) => {
			let t = !x.hasNewerLocal && x.sparseSource !== "saved";
			return Er(() => c(() => ao({
				...e,
				includeNewer: t
			})));
		},
		repairCurrentViewRelations: (e) => un.repairCurrentView(e),
		cancelCurrentViewRelationRepair: () => un.cancelCurrentViewRepair(),
		refreshTotalCount: (e) => z(e)
	}), wn = H(() => x.currentViewRefetchStatus === "refetching"), Tn = H(() => K(gn) ? x.searchPosts : x.loadedPosts), En = H(() => K(gn) ? x.searchTotalCount : x.totalCount), er = H(() => !K(wn) && K(gn) && x.searchPage > 1), tr = H(() => K(er)), ir = H(() => !K(wn) && !K(ve) && K(gn) && x.searchHasNext), ar = H(() => !K(wn) && (K(gn) ? !K(ve) && x.searchHasNext : x.hasOlderLocal)), or = H(() => !K(wn) && !K(gn) && x.hasNewerLocal), sr = H(() => !K(gn) && !K(wn) && (x.listingMode === "sparse" || x.hasNewerLocal)), lr = H(() => K(Tn).length > 0 ? K(Tn)[K(Tn).length - 1]?.createdAt ?? null : null), fr = H(() => !K(gn) && !K(wn) && x.hasOlderLocal && (x.listingMode === "sparse" || !(typeof K(lr) == "number" && (x.visibleUntil === null ? x.hasJumpCacheAnchors : K(lr) < x.visibleUntil)))), pr = H(() => !K(gn) && !!n() && !K(wn) && (_t !== null || x.syncStatus !== "syncing" && x.syncStatus !== "older-syncing") && (!!r() && !K(mt) && !rn.exhausted || !!E.localRelayUrl && K(te) === _n.getSessionGeneration() && !K(ut) && K(lt) && _n.isConfigured(n()))), mr = H(() => !K(gn) && x.syncStatus === "older-syncing"), hr = H(() => !K(gn) && (x.syncStatus === "syncing" || x.syncStatus === "older-syncing")), gr = H(() => !K(gn) && x.listingMode === "contiguous" && x.loadedPosts.length > 0 && !x.hasOlderLocal && x.syncStatus !== "syncing"), _r = H(() => !K(gn) && x.syncStatus !== "syncing" && x.listingMode === "contiguous" && typeof x.visibleUntil == "number" && x.loadedPosts.length > 0 && !x.hasOlderLocal && x.hasSavedPostsOutsideVisibleRange), vr = H(() => !!n() && !!r() && !K(gn) && x.loadedPosts.length > 0 && !K(wn) && !K(xe) && x.syncStatus !== "syncing" && x.syncStatus !== "older-syncing"), yr = H(() => !K(gn) && x.syncStatus === "failed" ? "postHistory.syncFailed" : null), br = H(() => !K(gn) && (K(xe) || x.syncStatus === "syncing" || x.syncStatus === "older-syncing")), xr = H(() => K(br) || K(wn)), Sr = H(() => x.currentViewRefetchStatus === "refetching" ? null : x.currentViewRefetchMessageValues);
	function Cr() {
		L(xe, !1), L(vt, !1), _t?.resolve(!1), _t = null, ht += 1, L(mt, !1), L(ut, !1), st += 1, ot?.cancel(), ot = null, ae = null, oe = void 0, bt += 1, at?.cancel(), at = null, x.syncStatus === "older-syncing" && (x.syncStatus = "idle");
	}
	function wr(e, t, n = !1) {
		L(vt, n, !0), _t?.resolve(!1);
		let r, i = new Promise((e) => {
			r = e;
		}), a = {
			pending: t,
			succeeded: !1,
			changed: !1,
			resolve: r,
			promise: i
		};
		return _t = a, x.syncStatus = e, a;
	}
	function Tr(t, n, r) {
		--t.pending, t.succeeded ||= n, t.changed ||= n && r, (n || t.pending === 0) && t.resolve(t.changed), _t === t && !de && e() && (t.succeeded ? x.syncStatus = t.changed ? "synced" : "idle" : t.pending === 0 && (x.syncStatus = "failed"), hi());
	}
	function Er(e) {
		let t = gt.then(e);
		return gt = t.catch(() => void 0), t;
	}
	function ei() {
		st += 1, ot?.cancel(), ot = null, L(ut, !1), L(O, [], !0), k = null, L(ct, null), L(lt, !0), oi();
	}
	function ti(t, i = {}, a = {}) {
		let o = n();
		if (de || !e() || !o || !_n.isConfigured(o)) return null;
		if (ot) return ot;
		if (t === "older-backfill" && !K(lt)) return null;
		let l = ++st, u = r(), d = E.localRelayUrl, f = _n.getSessionGeneration(), p = K(ct), h = () => !de && e() && n() === o && r() === u && l === st && E.localRelayUrl === d && _n.getSessionGeneration() === f, g = _n.read({
			pubkeyHex: o,
			reason: t,
			...t === "older-backfill" && p === null ? {} : i,
			limit: t === "dialog-open-refresh" ? 30 : t === "repair-visible-range" ? 250 : 150,
			targets: x.loadedPosts.flatMap((e) => Cc(e.rawEvent) ? [e.rawEvent] : []),
			isActive: h
		});
		L(ut, !0);
		let _ = {
			cancel: g.cancel,
			promise: g.promise.then(async (e) => {
				if (!e || !h() || e.sessionGeneration !== f || await en.getLocalRevision(o) !== e.localRevision || !h()) return null;
				t !== "repair-visible-range" && (t !== "dialog-open-refresh" || p === null) && (L(lt, e.hasMore && (t !== "older-backfill" || p === null || e.nextUntil !== null && e.nextUntil < p), !0), e.nextUntil !== null && L(ct, Math.min(K(ct) ?? e.nextUntil, e.nextUntil), !0));
				let n = !1;
				return await Er(() => h() ? c(async () => {
					if (!h() || await en.getLocalRevision(o) !== e.localRevision || !h()) return;
					k = e.localRevision;
					let r = vv(K(O), e.browsingRanges);
					if ((n = !yn(r, K(O))) && L(O, r, !0), oi(), K(T) === null) {
						let e = await ni.getLatestVisibleChunk({
							pubkeyHex: o,
							visibleUntil: null,
							limit: m
						});
						if (!h()) return;
						L(T, e.at(-1)?.createdAt ?? null, !0);
					}
					if (await pa(o), h()) {
						if (t === "older-backfill" && x.loadedPosts.length) await uo({
							anchorEventId: a.anchorEventId,
							relayFetchViewportCommit: a.viewportCommit,
							useContiguousProgress: !1
						});
						else if (!x.loadedPosts.length || x.loadedPosts.length <= m && !x.hasNewerLocal && x.sparseSource === null) await io({ forceTotalCount: !0 });
						else {
							let e = await ii(o, x.loadedPosts);
							if (!h()) return;
							ri(e);
						}
						h() && (z({ force: !0 }), await ro(o), h() && await to(o, x.visibleUntil));
					}
				}) : Promise.resolve()), !h() || await en.getLocalRevision(o) !== e.localRevision ? null : (h() && e.eventIds.length && await s(e.eventIds), {
					...e,
					changed: e.changed || n
				});
			}).catch(() => null).finally(() => {
				ot === _ && (ot = null, L(ut, !1));
			})
		};
		return ot = _, _;
	}
	function ri(e) {
		let t = _v(x.loadedPosts, e);
		t !== x.loadedPosts && (x.loadedPosts = t);
	}
	async function ii(e, t) {
		if (t.length === 0) return [];
		if (typeof ni.getByEventIdsForPubkey == "function") {
			let n = await ni.getByEventIdsForPubkey({
				pubkeyHex: e,
				eventIds: t.map((e) => e.eventId)
			}), r = new Map(n.map((e) => [e.eventId, e]));
			return t.flatMap((t) => {
				let n = r.get(t.eventId);
				return n?.pubkeyHex === e ? [n] : [];
			});
		}
		return (await Promise.all(t.map((e) => ni.getByEventId(e.eventId)))).flatMap((t) => t?.pubkeyHex === e ? [t] : []);
	}
	function oi() {
		xt = null;
	}
	function ci(e) {
		return e === bt;
	}
	function li(t, r) {
		return e() && n() === t && r === N;
	}
	function di(e, t, n) {
		return li(e, t) && x.loadedPosts === n;
	}
	function fi() {
		P = !1, L(fe, !1), L(pe, null), me = null;
	}
	async function pi(e, t, n) {
		return await Eo(), t() ? P ? (L(pe, g4(e), !0), !0) : n() ? (await new Promise((e) => {
			requestAnimationFrame(() => requestAnimationFrame(() => e()));
		}), t() ? (P = !0, L(pe, g4(e), !0), L(fe, !0), !0) : !1) : (P = !0, L(pe, g4(e), !0), L(fe, !0), !0) : !1;
	}
	function mi() {
		Ct !== null && (clearTimeout(Ct), Ct = null);
	}
	function hi() {
		mi(), (x.syncStatus === "synced" || x.syncStatus === "failed") && (Ct = setTimeout(() => {
			(x.syncStatus === "synced" || x.syncStatus === "failed") && (x.syncStatus = "idle"), Ct = null;
		}, 3500));
	}
	function gi() {
		_e += 1, L(ve, !1), L(ye, "idle"), wy.clearCache?.(), fi(), x.searchInput = "", x.searchQuery = "", x.searchPage = 1, x.searchPosts = [], x.searchTotalCount = 0, x.searchTotalCountKnown = !1, x.searchHasNext = !1, Tt = "", yi(), Si();
	}
	function _i() {
		oi(), eo(), x.loadedPosts = [], Ea({
			known: !1,
			status: "unknown"
		}), x.currentPage = 1, x.syncStatus = "idle", x.hasMoreRemote = !1, x.nextUntil = null, x.lastDialogOpenRefreshAt = null, x.visibleUntil = null, L(T, null), L(ee, [], !0), L(D, [], !0), x.hasJumpCacheAnchors = !1, x.hasOlderLocal = !1, x.hasNewerLocal = !1, x.listingMode = "contiguous", x.sparseSource = null, x.hasSavedPostsOutsideVisibleRange = !1, x.latestOlderBackfillUiResult = null, L(C, !1), gi();
	}
	function vi() {
		let e = g4(n());
		return !!e && e === K(rt);
	}
	function yi() {
		vi() && Tv(n(), {
			searchInput: x.searchInput,
			searchQuery: x.searchQuery,
			currentPage: x.currentPage,
			searchPage: x.searchPage
		});
	}
	function Si() {
		vi() && v4(n(), {
			loadedPosts: x.loadedPosts,
			searchPosts: x.searchPosts,
			searchQuery: x.searchQuery,
			totalCount: x.totalCount,
			totalCountKnown: x.totalCountKnown,
			totalCountFailed: K(w),
			searchTotalCount: x.searchTotalCount,
			searchTotalCountKnown: x.searchTotalCountKnown,
			searchHasNext: x.searchHasNext,
			hasMoreRemote: x.hasMoreRemote,
			nextUntil: x.nextUntil,
			lastDialogOpenRefreshAt: x.lastDialogOpenRefreshAt,
			visibleUntil: x.visibleUntil,
			coverageAnchorCreatedAt: K(T),
			hasJumpCacheAnchors: x.hasJumpCacheAnchors,
			hasOlderLocal: x.hasOlderLocal,
			hasNewerLocal: x.hasNewerLocal
		});
	}
	function Ci() {
		if (x.listingMode !== "sparse" || x.sparseSource !== "saved" && x.sparseSource !== "jump") return !1;
		let e = n();
		return _i(), sn(), xn(), mi(), Ev(e), v4(e, { ...m4 }), !0;
	}
	function wi() {
		oi(), N += 1, _e += 1, L(ve, !1), L(ye, "idle");
	}
	function I() {
		ei(), M += 1, Ci(), Cr(), vn(), wi(), eo(), wy.clearCache?.(), un.resetOlderRevealRepairContext(), x.syncStatus = "idle", sn(), xn(), mi(), F = !1, be = !1, Ce = !1, we = null, tt += 1, L(et, "idle"), tn = !1;
	}
	function Ti(e) {
		let t = dr(e);
		x.hasMoreRemote = t, x.nextUntil = t ? e.nextUntil : null;
	}
	function Ei(e) {
		dr(e) && x.nextUntil === null && (x.hasMoreRemote = !0, x.nextUntil = e.nextUntil);
	}
	async function ea(e) {
		let t = ta();
		return Et.transaction("r", rr(Et), async () => {
			let [n, r, i, a] = await Promise.all([
				nr(Et, e),
				en.get(e, y4),
				T1.get(e, y4),
				t ? cr.get(e, y4, t) : Promise.resolve(null)
			]);
			return [
				r,
				i,
				n,
				a,
				t
			];
		});
	}
	function ta() {
		return cs().runtimeKind === "standalone" ? bn(E.localRelayUrl ?? "") : null;
	}
	function na(e) {
		if (!e || e.localRelayUrl !== ta() || e.localRevision !== A) return;
		let t = vv(k === e.localRevision ? K(O) : [], e.browsingRanges);
		yn(K(O), t) || L(O, t, !0), k = e.localRevision, e.resumeHint && L(ct, K(ct) === null ? e.resumeHint.nextUntil : Math.min(K(ct), e.resumeHint.nextUntil), !0);
	}
	function ra() {
		return k === A && ta() ? K(O) : [];
	}
	async function ia(t) {
		if (de) return null;
		let r = M, a = ui(i()), [o, s, c, l, u] = await ea(t);
		if (c !== s.localRevision || de || r !== M || !e() || n() !== t) return null;
		let d = xi(o.relays, a);
		yn(K(ee), d) || L(ee, d, !0), yn(K(D), s.ranges) || L(D, s.ranges, !0), A !== null && A !== c && ei(), A = c, u === ta() && na(l);
		let f = vv(d, s.ranges);
		return {
			expectedLocalRevision: c,
			externalContinuity: f,
			browsingContinuity: vv(f, ra()),
			restoredRanges: [...s.ranges]
		};
	}
	async function oa(e) {
		return (await ia(e))?.externalContinuity ?? [];
	}
	async function sa(t) {
		let r = M, i = await ia(t);
		if (!i) return null;
		let a = K(T) === null ? await la(t) : ai(i.browsingContinuity, K(T));
		return !de && r === M && e() && n() === t && (x.visibleUntil = a), {
			...i,
			visibleUntil: a
		};
	}
	async function ca(e) {
		return vv(await oa(e), ra());
	}
	async function la(e) {
		return (await l.get(e, y4))?.visibleUntil ?? null;
	}
	async function ua(e) {
		if (K(T) === null) return la(e);
		let t = K(T);
		return ai(await ca(e), t);
	}
	async function da(e) {
		let t = x.loadedPosts[0]?.createdAt;
		if (typeof t == "number") {
			let n = ur(await oa(e)).find((e) => e.since <= t && e.until >= t)?.since;
			if (typeof n == "number") return n;
		}
		return xt?.pubkeyHex === e && typeof xt.visibleUntil == "number" ? xt.visibleUntil : pa(e);
	}
	async function fa(t, a, o, s = [...Te]) {
		let c = i(), l = M;
		return re({
			ownerPubkeyHex: t,
			rxNostr: a,
			kinds: s,
			relayConfig: c,
			getRelayConfig: i,
			isActive: () => l === M && ci(o) && e() && n() === t && r() === a
		});
	}
	async function pa(t, r = null) {
		let i = M, a = await ua(t);
		return !de && i === M && e() && n() === t && (r === null || r === N) && (x.visibleUntil = a), a;
	}
	async function ma(t, r = null) {
		let i = (await v2.getForPubkey(t, { maxCount: 1 })).length > 0;
		return e() && n() === t && (r === null || r === N) && (x.hasJumpCacheAnchors = i), i;
	}
	async function ga(t, r) {
		let i = M, a = bt, o = () => !de && i === M && a === bt && e() && n() === t;
		if (K(T) === null) {
			let e = await ni.getLatestVisibleChunk({
				pubkeyHex: t,
				visibleUntil: null,
				limit: m
			});
			if (!o()) return null;
			L(T, e.length ? Math.min(...e.map((e) => e.createdAt)) : null, !0);
		}
		let s = await ua(t);
		return o() && (x.visibleUntil = s), s;
	}
	async function _a(e, t) {
		if (typeof t == "number") return ni.countVisibleForPubkey(e, t);
		let n = ge;
		return n?.pubkeyHex === e && (await n.promise, x.totalCountKnown) || x.totalCountKnown ? x.totalCount : ni.countForPubkey(e);
	}
	function ya(e, t) {
		return K(gn) || x.listingMode !== "contiguous" || x.sparseSource !== null || n() !== e || x.visibleUntil !== t.visibleUntil ? !1 : c4(s4(x.loadedPosts[x.loadedPosts.length - 1]), t.oldestCursor);
	}
	function ba(e, t) {
		return t.pubkeyHex === e && ya(e, t) && ln(e) === t.revision;
	}
	function xa(e, t) {
		return xt === t && ba(e, t);
	}
	async function Sa(t, r) {
		let i = xt;
		if (!i || !ba(t, i)) return null;
		let a = await pa(t, r);
		if (!e() || n() !== t || r !== N || !ya(t, i)) return null;
		let [o, s] = await Promise.all([Promise.resolve(ln(t)), _a(t, a)]);
		return !ya(t, i) || o !== i.revision || s !== i.totalVisibleCount ? null : i;
	}
	async function Ca(t, r, i, a, o) {
		if (oi(), i.length === 0 || !e() || n() !== t || r !== N || x.listingMode !== "contiguous" || x.sparseSource !== null) return !1;
		let s = await _a(t, a), c = x.visibleUntil, l = ln(t);
		if (l !== o || c !== a || !e() || n() !== t || r !== N || x.listingMode !== "contiguous" || x.sparseSource !== null || x.loadedPosts[0]?.eventId !== i[0]?.eventId || x.loadedPosts[x.loadedPosts.length - 1]?.eventId !== i[i.length - 1]?.eventId) return !1;
		let u = s4(i[i.length - 1]);
		return u ? (xt = {
			pubkeyHex: t,
			visibleUntil: a,
			revision: l,
			totalVisibleCount: s,
			reachedVisibleCount: i.length,
			oldestCursor: u,
			latestEventId: i[0]?.eventId ?? null
		}, !0) : !1;
	}
	async function wa() {
		oi(), await io({ forceWindowReplacement: !0 });
	}
	function Ta(e, t = x.loadedPosts) {
		if (x.listingMode === "sparse" || x.hasJumpCacheAnchors) return !0;
		let n = t.length > 0 ? t[t.length - 1]?.createdAt ?? null : null;
		return typeof n == "number" ? e === null ? x.hasJumpCacheAnchors : n < e : !1;
	}
	function Ea({ count: e, known: t, status: n }) {
		typeof e == "number" && (x.totalCount = e), x.totalCountKnown = t, x.totalCountStatus = n;
	}
	function eo() {
		he += 1, ge = null, Ea({
			known: x.totalCountKnown,
			status: x.totalCountKnown ? "ready" : "unknown"
		});
	}
	function R(t, { force: r = !1 } = {}) {
		if (!e() || n() !== t || !r && ge?.pubkeyHex === t) return;
		let i = ++he;
		Ea({
			known: x.totalCountKnown,
			status: x.totalCountKnown ? "refreshing" : "loading"
		}), ge = {
			requestId: i,
			pubkeyHex: t,
			promise: ni.countForPubkey(t).then((r) => {
				i === he && e() && n() === t && Ea({
					count: r,
					known: !0,
					status: "ready"
				});
			}).catch(() => {
				i === he && e() && n() === t && Ea({
					known: x.totalCountKnown,
					status: "failed"
				});
			}).finally(() => {
				ge?.requestId === i && (ge = null);
			})
		};
	}
	function z({ force: t = !1 } = {}) {
		let r = n();
		r && e() && R(r, { force: t });
	}
	async function to(t, r, i = null, a = null) {
		let o = typeof r == "number" && await ni.hasPostsBeforeCreatedAt(t, r);
		!e() || n() !== t || i !== null && i !== N || a !== null && !ci(a) || (x.hasSavedPostsOutsideVisibleRange = o);
	}
	function B(e, t) {
		return e.length <= on ? e : t === "older" ? e.slice(e.length - on) : e.slice(0, on);
	}
	function no(e, t, n) {
		return b2({
			currentPosts: e,
			olderPosts: t,
			anchorEventId: n,
			maxVisiblePosts: on,
			keepAbove: m
		});
	}
	async function ro(t, r = x.loadedPosts, i = null, a = {}) {
		let o = M, s = bt;
		if (de || !e() || a.deferDuringOlderRelayFetch && K(mr)) return;
		if (r.length === 0) {
			e() && n() === t && (i === null || i === N) && (x.hasOlderLocal = !1, x.hasNewerLocal = !1);
			return;
		}
		let c = s4(r[0]), l = s4(r[r.length - 1]), u = x.visibleUntil, d = x.sparseSource === "saved" && typeof u == "number" ? c ? ni.getSparseChunk({
			pubkeyHex: t,
			visibleUntil: u,
			cursor: c,
			direction: "newer",
			limit: 1
		}) : Promise.resolve([]) : c ? ni.getNewerVisibleChunk({
			pubkeyHex: t,
			visibleUntil: u,
			cursor: c,
			limit: 1
		}) : Promise.resolve([]), f = a.skipOlderCheck ? Promise.resolve([]) : x.sparseSource === "saved" && typeof u == "number" ? l ? ni.getSparseChunk({
			pubkeyHex: t,
			visibleUntil: u,
			cursor: l,
			direction: "older",
			limit: 1
		}) : Promise.resolve([]) : x.sparseSource === "jump" ? l ? ni.getOlderVisibleChunk({
			pubkeyHex: t,
			visibleUntil: null,
			cursor: l,
			limit: 1
		}) : Promise.resolve([]) : l ? ni.getOlderVisibleChunk({
			pubkeyHex: t,
			visibleUntil: u,
			cursor: l,
			limit: 1
		}) : Promise.resolve([]), [p, m] = await Promise.all([d, f]), h = r[0]?.eventId ?? null, g = r[r.length - 1]?.eventId ?? null, _ = x.loadedPosts, v = !de && e() && n() === t, y = i === null || i === N, b = y ? i : null;
		if (_.length !== r.length || (_[0]?.eventId ?? null) !== h || (_[_.length - 1]?.eventId ?? null) !== g || u !== x.visibleUntil) return a.retried || !v ? void 0 : ro(t, _, b, {
			...a,
			retried: !0
		});
		let S = v && y, w = a.deferDuringOlderRelayFetch && (K(mr) || s !== bt);
		if (o !== M && !a.retried && v && !w) return ro(t, x.loadedPosts, b, {
			...a,
			retried: !0
		});
		if (!y && !a.retried && v && !w) return ro(t, x.loadedPosts, null, {
			...a,
			retried: !0
		});
		S && o === M && !w && (x.hasNewerLocal = p.length > 0, a.skipOlderCheck || (x.hasOlderLocal = m.length > 0, L(C, !0)));
	}
	async function io({ forceTotalCount: t = !1, skipTotalCountRefresh: r = !1, skipOlderAvailabilityCheck: i = !1, awaitProgress: a = !1, awaitAvailability: o = !1, forceWindowReplacement: s = !1 } = {}) {
		oi();
		let c = n();
		if (!c) {
			L(rt, null), _i();
			return;
		}
		let l = ++N, d = await pa(c, l), f = ln(c), p = await ni.getLatestVisibleChunk({
			pubkeyHex: c,
			limit: m,
			visibleUntil: d
		}), h = () => li(c, l), g = u?.(p, h), _ = g && await g.catch(() => void 0);
		if (!h()) return;
		(function(e) {
			L(rt, g4(e), !0);
		})(c), x.listingMode = "contiguous", x.sparseSource = null, _?.(), s ? x.loadedPosts = [..._v(x.loadedPosts, p)] : ri(p), x.hasNewerLocal = !1, L(C, !1);
		let v = p.length > 0 ? Math.min(...p.map((e) => e.createdAt)) : null, y = K(T) !== v;
		L(T, v, !0);
		let b = M, S = y ? ua(c).catch(() => void 0) : null;
		if (!await pi(c, () => li(c, l), () => x.loadedPosts.length > 0)) return;
		if (y) {
			let e = M === b && S ? await S : void 0;
			if (!li(c, l)) return;
			if (e !== void 0 && M === b && !de) d = e, x.visibleUntil = e;
			else if (d = await pa(c, l), !li(c, l)) return;
		}
		r || z({ force: t }), ma(c, l).catch(() => {});
		let w = Ca(c, l, p, d, f), E = !1;
		a ? E = await w.catch(() => (oi(), !1)) : w.catch(() => {
			oi();
		});
		let ee = i && E && xt !== null;
		i && !ee ? x.hasOlderLocal = !1 : ee && xt && (x.hasOlderLocal = xt.totalVisibleCount > xt.reachedVisibleCount, L(C, !0));
		let D = to(c, d, l).catch(() => {}), O = ro(c, p, l, { skipOlderCheck: ee }).then(() => {
			e() && n() === c && l === N && q(c, p);
		}).catch(() => {
			n() === c && l === N && L(C, !0);
		});
		Se = O, o && await Promise.all([D, O]);
	}
	async function ao({ skipTotalCountRefresh: t = !1, includeNewer: r = !1 } = {}) {
		oi();
		let i = n(), a = x.loadedPosts;
		if (!i || a.length === 0) {
			await io({ skipTotalCountRefresh: t });
			return;
		}
		let o = a[0], s = s4(o);
		if (!s) {
			await io({ skipTotalCountRefresh: t });
			return;
		}
		let c = ++N, l = ln(i), u = await pa(i), d = a[a.length - 1]?.createdAt, f = x.listingMode === "sparse" || typeof u == "number" && typeof d == "number" && d < u, p = f ? null : u, h = r ? Math.min(m, Math.max(0, on - a.length)) : 0, [g, _, v] = await Promise.all([
			ii(i, [o]),
			a.length > 1 ? ni.getOlderVisibleChunk({
				pubkeyHex: i,
				visibleUntil: p,
				cursor: s,
				limit: a.length - 1
			}) : Promise.resolve([]),
			h > 0 ? ni.getNewerVisibleChunk({
				pubkeyHex: i,
				visibleUntil: u,
				cursor: s,
				limit: h
			}) : Promise.resolve([])
		]);
		if (!e() || c !== N) return;
		let y = g.filter((e) => p === null || e.createdAt >= p), b = [
			...v,
			...y,
			..._
		];
		b.length === 0 ? await io({ skipTotalCountRefresh: t }) : (ri(b), await pi(i, () => li(i, c), () => x.loadedPosts.length > 0) && (t || z(), h > 0 && !f && v.length < h && (await Ca(i, c, b, u, l), !li(i, c)) || await ro(i, b, c)));
	}
	function oo(e, t) {
		return !!e && (!t || e.requestedAt > t.savedAt);
	}
	async function so(t, r) {
		if (oi(), oo(r, t)) {
			o(), await io();
			return;
		}
		let i = n(), a = x.loadedPosts, s = s4(a[0]), c = s4(a[a.length - 1]);
		if (!i || !e() || a.length === 0) return;
		let l = ++N, u = await pa(i), [d, f] = await Promise.all([s ? ni.getNewerVisibleChunk({
			pubkeyHex: i,
			visibleUntil: u,
			cursor: s,
			limit: 1
		}) : Promise.resolve([]), c ? ni.getOlderVisibleChunk({
			pubkeyHex: i,
			visibleUntil: u,
			cursor: c,
			limit: 1
		}) : Promise.resolve([])]);
		e() && l === N && (x.hasNewerLocal = d.length > 0, x.hasOlderLocal = f.length > 0, await pi(i, () => li(i, l), () => x.loadedPosts.length > 0) && (z(), await ro(i, x.loadedPosts, l), li(i, l) && q(i, x.loadedPosts)));
	}
	async function co(t) {
		oi();
		let r = n();
		if (!r || !e()) return !1;
		let i = ++N, a = await pa(r), s = await ni.getVisibleChunkAroundEventId({
			pubkeyHex: r,
			visibleUntil: a,
			eventId: t.anchor.eventId,
			limit: on,
			keepAbove: m
		});
		if (!e() || i !== N) return !1;
		if (s.length === 0) return o(), await io(), !1;
		let c = () => li(r, i), l = u?.(s, c), d = l && await l.catch(() => void 0);
		return !c() || (d?.(), ri(s), !await pi(r, () => li(r, i), () => x.loadedPosts.length > 0)) || (z(), await ro(r, s, i), !li(r, i)) ? !1 : (q(r, s), !0);
	}
	async function uo(e = {}) {
		let t = x.loadedPosts, r = e.metrics;
		r && (r.loadedPostsBeforeLength = t.length, r.loadedPostsAfterLength = t.length, r.olderPostsLength = 0, r.visibleOldestBefore = t.length > 0 ? t[t.length - 1]?.createdAt ?? null : null, r.visibleOldestAfter = t.length > 0 ? t[t.length - 1]?.createdAt ?? null : null, r.didTrimForOlderAppend = !1, r.didDeferOlderPosts = !1, r.maxVisiblePosts = on);
		let i = n(), a = s4(x.loadedPosts[x.loadedPosts.length - 1]);
		if (!i || !a) return await io(), r && (r.loadedPostsAfterLength = x.loadedPosts.length, r.olderPostsLength = x.loadedPosts.length, r.visibleOldestAfter = x.loadedPosts.length > 0 ? x.loadedPosts[x.loadedPosts.length - 1]?.createdAt ?? null : null), x.loadedPosts.length > 0;
		let o = e.useContiguousProgress !== !1 && xt !== null, s = e.preserveContiguousProgressAfterDatabaseChange ? xt : null, c = ++N, l = o ? await Sa(i, c) : null;
		if (o && !l) return await wa(), r && (r.loadedPostsAfterLength = x.loadedPosts.length, r.visibleOldestAfter = x.loadedPosts.length > 0 ? x.loadedPosts[x.loadedPosts.length - 1]?.createdAt ?? null : null), !1;
		let d = l?.visibleUntil ?? await pa(i, c), f = l ? Math.max(0, l.totalVisibleCount - l.reachedVisibleCount) : m;
		if (l && f === 0) return x.hasOlderLocal = !1, r && (r.loadedPostsAfterLength = x.loadedPosts.length, r.visibleOldestAfter = x.loadedPosts.length > 0 ? x.loadedPosts[x.loadedPosts.length - 1]?.createdAt ?? null : null), await ro(i, x.loadedPosts, c, { skipOlderCheck: !0 }), !1;
		let p = Math.min(m, f), h = await ni.getOlderVisibleChunk({
			pubkeyHex: i,
			visibleUntil: d,
			cursor: a,
			limit: p
		}), g = () => li(i, c) && x.loadedPosts === t, _ = u?.(h, g), v = _ && await _.catch(() => void 0);
		if (r && (r.olderPostsLength = h.length), !g()) return !1;
		let y = l && xa(i, l) ? l : null;
		if (l && !y) return await wa(), !1;
		if (h.length === 0) return l ? await wa() : x.hasOlderLocal = !1, r && (r.loadedPostsAfterLength = x.loadedPosts.length, r.visibleOldestAfter = x.loadedPosts.length > 0 ? x.loadedPosts[x.loadedPosts.length - 1]?.createdAt ?? null : null), !1;
		let b = e.autoLoadViewportCommit ? e.autoLoadViewportCommit.captureAnchorEventId() : null;
		if (e.autoLoadViewportCommit && !b) return !1;
		let S = e.relayFetchViewportCommit?.captureAnchorEventId(), C = no(t, h, b ?? S ?? e.anchorEventId), w = e.reason === "normal-older-reveal" ? function(e, t) {
			let n = new Set(e.map((e) => e.eventId));
			return t.filter((e) => !n.has(e.eventId));
		}(t, C.posts) : [];
		if (e.autoLoadViewportCommit && (!b || !C.posts.some((e) => e.eventId === b) || w.length === 0) || e.autoLoadViewportCommit && !e.autoLoadViewportCommit.canCommitWindowChange("older", t, C.posts) || !g()) return !1;
		v?.(), x.loadedPosts = C.posts, w.length > 0 && un.scheduleOlderRevealRepair(w), C.didDeferOlderPosts && (x.hasOlderLocal = !0), C.didTrimForOlderAppend && (x.hasNewerLocal = !0);
		let T = w.length;
		y ? xt = {
			...y,
			reachedVisibleCount: Math.min(y.totalVisibleCount, y.reachedVisibleCount + T),
			oldestCursor: s4(C.posts[C.posts.length - 1]) ?? y.oldestCursor
		} : !o && s && ln(i) === s.revision && (c4(a, s.oldestCursor) ? xt = {
			...s,
			reachedVisibleCount: Math.min(s.totalVisibleCount, s.reachedVisibleCount + T),
			oldestCursor: s4(C.posts[C.posts.length - 1]) ?? s.oldestCursor
		} : oi());
		let E = o && y !== null && xt !== null, ee = !!xt && xt.reachedVisibleCount >= xt.totalVisibleCount;
		return E && xt && (x.hasOlderLocal = xt.totalVisibleCount > xt.reachedVisibleCount), r && (r.loadedPostsAfterLength = C.posts.length, r.visibleOldestAfter = C.posts.length > 0 ? C.posts[C.posts.length - 1]?.createdAt ?? null : null, r.didTrimForOlderAppend = C.didTrimForOlderAppend, r.didDeferOlderPosts = C.didDeferOlderPosts), e.autoLoadViewportCommit?.onCommitted(), e.relayFetchViewportCommit?.onCommitted(), E ? C.didTrimForOlderAppend || !x.hasNewerLocal && C.posts[0]?.eventId === xt?.latestEventId || ro(i, C.posts, c, { skipOlderCheck: !0 }).catch(() => void 0) : await ro(i, C.posts, c, { skipOlderCheck: o && ee }), !0;
	}
	async function fo(e, t, n = {}) {
		oi();
		let r = x.loadedPosts, i = s4(r[r.length - 1]);
		if (!i) return !1;
		let a = await ni.getOlderVisibleChunk({
			pubkeyHex: e,
			visibleUntil: null,
			cursor: i,
			limit: m
		});
		if (!di(e, t, r)) return !1;
		if (a.length === 0) return x.hasOlderLocal = !1, !1;
		let o = no(r, a, n.relayFetchViewportCommit?.captureAnchorEventId() ?? n.anchorEventId);
		return x.loadedPosts = o.posts, n.relayFetchViewportCommit && o.didTrimForOlderAppend && (x.hasNewerLocal = !0), n.relayFetchViewportCommit?.onCommitted(), await ro(e, o.posts, t), o.didDeferOlderPosts && (x.hasOlderLocal = !0), !0;
	}
	async function U(e, t, n = {}) {
		oi();
		let r = x.loadedPosts;
		if (typeof x.visibleUntil != "number") return !1;
		let i = s4(r[r.length - 1]);
		if (!i) return !1;
		let a = await ni.getSparseChunk({
			pubkeyHex: e,
			visibleUntil: x.visibleUntil,
			cursor: i,
			direction: "older",
			limit: m
		});
		if (!di(e, t, r)) return !1;
		if (a.length === 0) return x.hasOlderLocal = !1, !1;
		let o = no(r, a, n.relayFetchViewportCommit?.captureAnchorEventId() ?? n.anchorEventId);
		return x.loadedPosts = o.posts, n.relayFetchViewportCommit && o.didTrimForOlderAppend && (x.hasNewerLocal = !0), n.relayFetchViewportCommit?.onCommitted(), await ro(e, o.posts, t), o.didDeferOlderPosts && (x.hasOlderLocal = !0), !0;
	}
	async function W(t) {
		let r = n(), i = s4(x.loadedPosts[0]);
		if (!r || !i) return !1;
		let a = ++N, o = xt, s = o ? await Sa(r, a) : null;
		if (o && !s) return await wa(), !1;
		let c = s?.visibleUntil ?? await pa(r, a), l = await ni.getNewerVisibleChunk({
			pubkeyHex: r,
			visibleUntil: c,
			cursor: i,
			limit: m
		}), d = x.loadedPosts, f = () => li(r, a) && x.loadedPosts === d, p = u?.(l, f), h = p && await p.catch(() => void 0);
		if (!f()) return !1;
		if (l.length === 0) return x.hasNewerLocal = !1, !1;
		if (s && !xa(r, s)) return await wa(), !1;
		let g = t?.captureAnchorEventId();
		if (t && !g) return !1;
		let _ = x.loadedPosts, v = B([...l, ..._], "newer");
		if (t && !v.some((e) => e.eventId === g) || t && !t.canCommitWindowChange("newer", _, v) || !f()) return !1;
		h?.(), x.loadedPosts = v;
		let y = Math.max(0, _.length + l.length - v.length);
		return s && (xt = {
			...s,
			reachedVisibleCount: Math.max(0, s.reachedVisibleCount - y),
			oldestCursor: s4(v[v.length - 1]) ?? s.oldestCursor
		}), y > 0 ? x.hasOlderLocal = !0 : s && xt && (x.hasOlderLocal = xt.totalVisibleCount > xt.reachedVisibleCount), t?.onCommitted(), s && v[0]?.eventId === s.latestEventId ? x.hasNewerLocal = !1 : await ro(r, v, a, { skipOlderCheck: y > 0 || s !== null }), !(!e() || a !== N);
	}
	async function po() {
		oi();
		let t = n(), a = r();
		if (!t || !a) return;
		Cr();
		let o = ++bt, c = ti("bootstrap"), l = wr("syncing", c ? 2 : 1, !0);
		c && c.promise.then((e) => Tr(l, !!e, e?.changed ?? !1));
		let u = ++ht;
		L(mt, !0);
		let d = !1, f = !1;
		try {
			let r = await pa(t);
			if (!ci(o) || !e() || n() !== t) return;
			let c = await fa(t, a, o);
			if (!c.isActive()) return;
			let l = St.fetchLatest(a, {
				pubkeyHex: t,
				relayConfig: i(),
				reason: "bootstrap",
				limit: 150,
				timeoutMs: j
			});
			at = l;
			let u = await l.promise, p = {
				insertedCount: 0,
				updatedCount: 0,
				unchangedCount: 0,
				appliedDeletionCount: 0
			};
			if (!ci(o) || at !== l || (at = null, !c.isActive() || u.status === "cancelled")) return;
			if (u.events.length > 0 || u.relayFetchCoverage?.length) {
				let e = await Ee(u, c);
				if (e.applied === !1 || !c.isActive()) return;
				p = e;
				let t = y2(u.events);
				t.length > 0 && await s(t);
			}
			if (!ci(o) || !e()) return;
			let h = await ga(t, u);
			if (!ci(o) || !e()) return;
			let g = h !== r;
			Ti(u), await Er(async () => {
				c.isActive() && (x.searchQuery ? await pn(x.searchPage, x.searchQuery) : x.loadedPosts.length === 0 || !x.hasNewerLocal && (!K(O).length || x.loadedPosts.length <= m) ? await io({ forceTotalCount: p.insertedCount + p.updatedCount > 0 }) : (z({ force: p.insertedCount + p.updatedCount > 0 }), await ro(t)));
			}), d = u.status === "success" && c.isActive(), f = p.insertedCount + p.updatedCount > 0 || g;
		} finally {
			u === ht && L(mt, !1), Tr(l, d, f);
		}
	}
	function mo(e, t) {
		return t === null ? e.at(-1) : e.find((e) => e.since <= t && e.until >= t) ?? e.filter((e) => e.until < t).at(-1) ?? e.at(-1);
	}
	function G() {
		if (ae === null || oe === void 0 && at === null) return !1;
		let e = mo(K(ne), K(T));
		return e !== void 0 && K(D).some((t) => t.since <= e.until && t.until >= e.until) && (oe === void 0 || e.until + 1 > oe);
	}
	async function ho() {
		let t = n(), a = r();
		if (!t || !a) return;
		Cr();
		let o = ++bt;
		ae = o;
		let c = ti("dialog-open-refresh"), l = wr("syncing", c ? 2 : 1, !0);
		c && c.promise.then((e) => Tr(l, !!e, e?.changed ?? !1));
		let u = ++ht;
		L(mt, !0);
		let d = !1, f = !1;
		try {
			x.lastDialogOpenRefreshAt = Date.now();
			let c = Math.floor(x.lastDialogOpenRefreshAt / 1e3), l = M, u = i(), p = () => !de && l === M && ci(o) && e() && n() === t && r() === a, h = await sa(t);
			if (!p() || !h) return;
			let g = h.expectedLocalRevision, _ = h.visibleUntil, v = h.externalContinuity, y = h.restoredRanges, b = K(T), C = mo(v, b), w = C && K(D).some((e) => e.since <= C.until && e.until >= C.until), E = C ? Math.min(C.until, c) + +!!w : void 0;
			if (oe = E, !p()) return;
			if (E !== void 0 && E > c) {
				d = !0, ae = null;
				return;
			}
			let k = c, A = c + 1, te = !1, ne, re = {
				insertedCount: 0,
				updatedCount: 0
			};
			for (;;) {
				let e = S.runAuthored(a, {
					ownerPubkeyHex: t,
					relayConfig: u,
					getRelayConfig: i,
					isActive: p,
					expectedLocalRevision: g,
					reason: te ? "dialog-open-catchup" : "dialog-open-refresh",
					...E === void 0 ? {} : { since: E },
					until: k,
					limit: te ? 150 : 30,
					timeoutMs: bi,
					onSavedSelfPosts: s
				});
				at = e;
				let n = await e.promise;
				if (!p() || at !== e) return;
				if (at = null, ne = n.fetchResult, ne.status === "cancelled") {
					ae = null;
					return;
				}
				if (re.insertedCount += n.upsertSummary.insertedCount, re.updatedCount += n.upsertSummary.updatedCount, E === void 0) break;
				let r = await oa(t);
				if (!p()) return;
				let o = r.find((e) => e.since <= c && e.until >= c)?.since ?? c + 1;
				if (o <= E || te && o >= A) break;
				A = o, k = Math.min(c, A - 1), te = !0;
			}
			let ie = await ga(t, ne);
			if (!ci(o) || !e()) return;
			let se = b === null ? ie : ai(vv(K(ee), y), b), ce = ey({
				insertedCount: re.insertedCount,
				updatedCount: re.updatedCount,
				previousVisibleUntil: _,
				nextVisibleUntil: se,
				searchQuery: x.searchQuery,
				loadedPostsLength: x.loadedPosts.length,
				hasNewerLocal: x.hasNewerLocal
			});
			if (Ei(ne), await Er(async () => {
				if (p()) {
					if (K(O).length && (x.loadedPosts.length > m || x.hasNewerLocal)) oi(), z({ force: ce.didMateriallyChange }), await ro(t);
					else if (ce.applyAction === "reload-search-page") await pn(x.searchPage, x.searchQuery);
					else if (ce.applyAction === "load-latest-visible-posts") {
						let e = ce.didMateriallyChange && !ce.didVisibleMateriallyChange;
						await io({
							forceTotalCount: ce.didMateriallyChange,
							skipOlderAvailabilityCheck: e,
							awaitProgress: e,
							awaitAvailability: !0
						});
					} else ce.applyAction === "refresh-count-and-availability" && (ce.didMateriallyChange ? await io({
						forceTotalCount: ce.didMateriallyChange,
						skipOlderAvailabilityCheck: !ce.didVisibleMateriallyChange,
						awaitProgress: !ce.didVisibleMateriallyChange,
						awaitAvailability: !0
					}) : (oi(), z({ force: ce.didMateriallyChange }), await ro(t)));
				}
			}), !p()) return;
			d = ne.status === "success", f = ce.didMateriallyChange, ae = null;
		} finally {
			u === ht && L(mt, !1), Tr(l, d, f);
		}
	}
	function go() {
		return typeof x.lastDialogOpenRefreshAt != "number" || Date.now() - x.lastDialogOpenRefreshAt >= ce;
	}
	function q(t, i) {
		if (L(xe, !1), F || !e() || n() !== t || !r()) return;
		if (F = !0, i.length === 0) {
			po();
			return;
		}
		let a = K(ne).at(-1)?.until, o = K(T), s = a !== void 0 && i.some((e) => e.createdAt > a) || o !== null && !K(ne).some((e) => e.since <= o && e.until >= o);
		if (be || s || go()) be = !1, ho();
		else {
			let e = ti("dialog-open-refresh");
			if (e) {
				let t = wr("syncing", 1, !0);
				e.promise.then((e) => Tr(t, !!e, e?.changed ?? !1));
			}
		}
	}
	async function _o() {
		if (!K(gn) || !K(ir)) return !1;
		let e = x.searchPage + 1;
		return fn(e, x.searchQuery);
	}
	async function vo(e) {
		if (K(gn)) return _o();
		if (x.sparseSource === "saved") {
			let e = n();
			return e ? U(e, ++N, { reason: "normal-older-reveal" }) : !1;
		}
		if (x.sparseSource === "jump") {
			let e = n();
			return e ? fo(e, ++N, { reason: "normal-older-reveal" }) : !1;
		}
		return uo({
			reason: "normal-older-reveal",
			autoLoadViewportCommit: e
		});
	}
	async function yo() {
		oi();
		let e = n(), t = x.loadedPosts, r = s4(t[0]);
		if (!e || !r || typeof x.visibleUntil != "number") return !1;
		let i = ++N, a = await ni.getSparseChunk({
			pubkeyHex: e,
			visibleUntil: x.visibleUntil,
			cursor: r,
			direction: "newer",
			limit: m
		});
		if (!di(e, i, t)) return !1;
		if (a.length === 0) return x.hasNewerLocal = !1, !1;
		let o = B([...a, ...t], "newer");
		return x.loadedPosts = o, await ro(e, o, i), !0;
	}
	async function bo() {
		if (oi(), n()) {
			if (x.searchQuery) await pn(x.searchPage, x.searchQuery);
			else if (x.sparseSource === "saved") {
				let e = n();
				if (!e) return;
				let t = await pa(e);
				z({ force: !0 }), await ro(e), await to(e, t);
			} else await io({ forceTotalCount: !0 });
		}
	}
	function xo(t) {
		let i = n(), a = g4(i);
		if (!i || !a) return;
		let o = ++tt, s = M;
		L(et, "loading"), Se = Promise.resolve(), L(xe, ns(() => !F && !!r() && (be || go() || _n.isConfigured(i))), !0), t().then(() => {
			if (e() && n() === i && we === a && o === tt) {
				if (M !== s && x.loadedPosts.length === 0) {
					xo(t);
					return;
				}
				L(et, "ready");
			}
		}).catch(() => {
			e() && n() === i && we === a && o === tt && L(et, "failed");
		}).then(() => Se).then(() => {
			o === tt && L(xe, !1);
		});
	}
	return J(() => {
		let t = nn(i()), a = n(), o = r(), s = ta();
		if ((t !== se || a !== le || o !== ue) && (se = t, le = a, ue = o, M += 1, ns(() => {
			Cr(), vn(), wi(), x.syncStatus === "syncing" && (x.syncStatus = "idle");
		})), !e() || !a) return;
		let c = M, l = ui(i()), u = va(async () => await ea(a)).subscribe({
			next: async ([t, r, i, o, u]) => {
				if (i !== r.localRevision || A !== null && i < A || de || c !== M || !e() || n() !== a || u !== s || u !== ta()) return;
				let d = xi(t.relays, l);
				if (yn(K(ee), d) || L(ee, d, !0), yn(K(D), r.ranges) || L(D, r.ranges, !0), A !== null && A !== i && ei(), A = i, na(o), G() && ho(), K(T) === null) return;
				let f = ai(K(ie), K(T));
				f !== x.visibleUntil && (x.visibleUntil = f, oi(), P && ro(a, x.loadedPosts, null, { deferDuringOlderRelayFetch: !0 }));
			},
			error: () => {}
		});
		return () => u.unsubscribe();
	}), J(() => {
		let e = g4(n());
		e !== nt && (nt = e, fi(), ei(), L(rt, null), it = e, Cr(), vn(), wi(), _i(), xn(), mi(), sn(), un.resetOlderRevealRepairContext(), F = !1, be = !1, Ce = !1, we = null, tt += 1, L(et, "idle"));
	}), J(() => {
		let e = r();
		e !== wt && (wt = e, un.resetOlderRevealRepairContext());
	}), J(() => {
		yi();
	}), J(() => {
		Si();
	}), J(() => {
		t() || ns(I);
	}), J(() => {
		let i = E.localRelayUrl, a = r();
		if (!e()) return;
		ns(() => {
			let e = _n.getSessionGeneration();
			(i !== dt || a !== ft || e !== pt) && ei(), dt = i, ft = a, pt = e, L(te, e, !0);
		});
		let o = _n.onSessionInvalidated(() => {
			let t = k !== null || ot !== null;
			ei(), L(te, _n.getSessionGeneration(), !0), pt = K(te);
			let o = n(), s = M, c = () => !de && e() && M === s && n() === o && r() === a && E.localRelayUrl === i;
			t && c() && o && pa(o).then(() => {
				if (c()) return ro(o);
			}).catch(() => void 0);
		});
		return () => {
			o(), ns(() => {
				st++, ot?.cancel(), ot = null, L(ut, !1), t() || ei();
			});
		};
	}), J(() => {
		if (e()) return () => {
			Cr();
		};
	}), J(() => () => {
		un.dispose();
	}), J(() => {
		if (!e()) mi();
		else return hi(), () => {
			mi();
		};
	}), J(() => {
		if (!e()) return;
		let t = x.searchInput.trim();
		t !== x.searchQuery && L(ye, "loading");
		let n = setTimeout(() => {
			x.searchQuery = t;
		}, h);
		return () => {
			clearTimeout(n);
		};
	}), J(() => {
		if (!e() || K(gn)) return;
		let t = g4(n()) ?? "";
		if (Ce && we === t) return;
		if (Ce = !0, we = t, it === t) {
			it = null, xo(io);
			return;
		}
		let r = function() {
			let e = a();
			return !e || e.mode !== "normal" || e.pubkeyHex !== n() ? null : e;
		}(), i = ha(n());
		oo(i, r) ? (be = !0, o(), xo(io)) : function(e) {
			return K(gn) || x.loadedPosts.length === 0 || !e ? !1 : x.loadedPosts.some((t) => t.eventId === e.anchor.eventId);
		}(r) ? xo(() => so(r, i)) : xo(r ? () => co(r) : io);
	}), J(() => {
		e() || fi();
	}), J(() => {
		if (!e() || !K(fe) || K(pe) !== g4(n())) return;
		let t = K(Tn);
		if (t.length === 0 || !si.canUsePersistentCache()) return;
		let r = an(t);
		if (r.length === 0) return;
		let i = [...r].sort().join("\0");
		i !== me && (me = i, Promise.resolve(si.prefetchCachedMediaDescriptors(r)).catch(() => {}));
	}), rs(() => {
		de = !0, ei(), M += 1, Cr(), vn(), N += 1, _e += 1, tt += 1, wy.clearCache?.(), L(et, "idle"), L(pe, null), L(fe, !1);
	}), J(() => {
		if (e()) {
			if (!x.searchQuery) {
				let e = Tt !== "";
				if (fi(), _e += 1, L(ve, !1), L(ye, "idle"), wy.clearCache?.(), Tt = "", tn = !1, x.searchPage !== 1) {
					if (x.searchPage = 1, e) {
						let e = n();
						e && pi(e, () => li(e, N), () => x.loadedPosts.length > 0);
					}
					return;
				}
				if (x.searchPosts = [], x.searchTotalCount = 0, x.searchTotalCountKnown = !1, x.searchHasNext = !1, e) {
					let e = n();
					e && pi(e, () => li(e, N), () => x.loadedPosts.length > 0);
				}
			} else if (x.searchQuery !== Tt) fi(), Tt === "" && x.searchPosts.length === 0 && (x.searchPosts = x.loadedPosts), Tt = x.searchQuery, x.searchPage = 1, tn = !0, fn(1, x.searchQuery);
			else if (Tt = x.searchQuery, !tn) {
				tn = !0;
				let e = n(), t = x.searchQuery, r = ++_e, i = x.searchPosts.length > 0;
				e && i && pi(e, () => dn(r, t, e), () => x.searchPosts.length > 0), pn(x.searchPage, t, r);
			}
		}
	}), {
		state: x,
		get isSearchMode() {
			return K(gn);
		},
		get posts() {
			return K(Tn);
		},
		get displayTotalCount() {
			return K(En);
		},
		get displayTotalCountKnown() {
			return K(gn) ? x.searchTotalCountKnown : x.totalCountKnown;
		},
		get displayTotalCountStatus() {
			return K(gn) ? x.searchTotalCountKnown ? "ready" : K(ye) === "failed" ? "failed" : "loading" : x.totalCountStatus;
		},
		get canLoadOlder() {
			return K(ar);
		},
		get canLoadNewer() {
			return K(or);
		},
		get canReturnToLatest() {
			return K(sr);
		},
		get canJumpToOldest() {
			return K(fr);
		},
		get canFetchOlderFromRelays() {
			return K(pr);
		},
		get isFetchingOlderFromRelays() {
			return K(mr);
		},
		get isFetchingFromRelays() {
			return K(hr);
		},
		get isRefetchingAroundCurrentView() {
			return K(wn);
		},
		get showLocalExhaustedState() {
			return K(gr);
		},
		get isOlderLocalAvailabilityKnown() {
			return K(C);
		},
		get showSavedPostsBoundary() {
			return K(_r);
		},
		get isShowingSavedOlderPosts() {
			return x.listingMode === "sparse" && x.sparseSource === "saved";
		},
		get latestOlderBackfillUiResult() {
			return x.latestOlderBackfillUiResult;
		},
		get syncStatus() {
			return x.syncStatus;
		},
		get syncStatusMessageKey() {
			return K(yr);
		},
		get showStatusLoader() {
			return K(xr);
		},
		get isSearchPageLoading() {
			return K(ve);
		},
		get searchResultStatus() {
			return K(ye);
		},
		get initialLocalLoadStatus() {
			return K(et);
		},
		get canRefetchAroundCurrentView() {
			return K(vr);
		},
		get currentViewRefetchStatusMessageKey() {
			return x.currentViewRefetchMessageKey;
		},
		get currentViewRefetchStatusMessageValues() {
			return K(Sr);
		},
		prepareForClose: function() {
			ei(), M += 1;
			let e = Ci();
			return Cr(), vn(), wi(), eo(), wy.clearCache?.(), un.resetOlderRevealRepairContext(), e;
		},
		suspend: function() {
			M++, Cr(), vn(), wi(), eo(), tt++, K(et) === "loading" && (L(et, "idle"), Ce = !1), x.syncStatus = "idle", xn(), mi(), un.resetOlderRevealRepairContext();
		},
		loadOlder: async function(t) {
			if (!K(gn) && K(O).length) {
				let r = !1, i = n();
				return await Er(async () => {
					!de && e() && n() === i && (r = await vo(t));
				}), r;
			}
			return vo(t);
		},
		loadNewer: async function(e) {
			return K(gn) ? Promise.resolve(!K(gn) || !K(er) ? !1 : (--x.searchPage, !0)) : x.sparseSource === "saved" ? yo() : W(e);
		},
		returnToLatest: async function() {
			return K(gn) ? Promise.resolve(!K(gn) || !K(tr) ? !1 : (x.searchPage = 1, !0)) : (await io(), !0);
		},
		showSavedSelfPosts: async function(t) {
			let r = n();
			for (let i = 0; i < b4; i += 1) {
				if (i > 0 || K(sr)) {
					let a = x.loadedPosts, o = s4(a[0]);
					if (!r || !o || x.listingMode !== "contiguous") return;
					let s = await ni.getNewerVisibleChunk({
						pubkeyHex: r,
						visibleUntil: x.visibleUntil,
						cursor: o,
						limit: t.length + 1
					});
					if (de || !e() || K(gn) || n() !== r) return;
					if (x.loadedPosts !== a) continue;
					if (i > 0 && s.length === 0 || s.some((e) => !t.includes(e.eventId))) return;
				}
				await io();
			}
		},
		showSavedOlderPosts: async function() {
			let t = n();
			if (!t) return !1;
			let r = await da(t);
			if (typeof r != "number") return !1;
			let i = ++N, a = await ni.getSparseChunk({
				pubkeyHex: t,
				visibleUntil: r,
				direction: "latest",
				limit: m
			});
			return !e() || n() !== t || i !== N ? !1 : a.length === 0 ? (x.hasSavedPostsOutsideVisibleRange = !1, !1) : (x.listingMode = "sparse", x.sparseSource = "saved", ri(a), z(), await ro(t, a, i), await to(t, r, i), !0);
		},
		jumpToOldest: async function() {
			if (K(gn) || !K(fr)) return !1;
			if (x.listingMode === "sparse") {
				oi();
				let t = n();
				if (!t) return !1;
				let r = ++N, i = await ni.getOldestVisibleChunk({
					pubkeyHex: t,
					visibleUntil: x.visibleUntil,
					limit: m,
					query: { contiguous: !1 }
				});
				return !e() || r !== N || i.length === 0 ? !1 : (z(), x.loadedPosts = i, sn(), x.hasOlderLocal = !1, await ro(t, i, r, { skipOlderCheck: !0 }), !0);
			}
			oi();
			let t = n();
			if (!t) return !1;
			let r = ++N, i = await pa(t, r), a = await ni.getOldestVisibleChunk({
				pubkeyHex: t,
				visibleUntil: i,
				limit: m
			});
			return !e() || r !== N ? !1 : a.length === 0 ? (z(), x.loadedPosts = [], x.hasOlderLocal = !1, x.hasNewerLocal = !1, !1) : (z(), x.listingMode = "contiguous", x.sparseSource = null, x.loadedPosts = a, sn(), x.hasOlderLocal = !1, await ro(t, a, r, { skipOlderCheck: !0 }), !0);
		},
		jumpToCreatedAt: mn,
		jumpToEventId: hn,
		fetchOlderFromRelays: async function(t = {}) {
			let a = n(), o = r();
			if (!e() || !a || !K(pr)) return !1;
			let s = !!o && !K(mt) && !rn.exhausted, c = !K(ut) && K(lt) && _n.isConfigured(a);
			if (!s && !c) return !1;
			let l = wr("older-syncing", Number(s) + Number(c)), u = s ? ++bt : bt, d = M, f = nn(i()), p = () => !de && d === M && ci(u) && e() && n() === a && r() === o && nn(i()) === f, m = c ? ti("older-backfill", { until: K(ct) ?? Math.floor(Date.now() / 1e3) }, t) : null;
			if (c && (m?.promise ?? Promise.resolve(null)).then((e) => Tr(l, !!e, e?.changed ?? !1)), s && o) {
				let e = ++ht;
				L(mt, !0);
				let n = !0;
				cn(a, o, u, p, t, (e) => {
					n = e;
				}).then((e) => Tr(l, n && p(), e)).catch(() => Tr(l, !1, !1)).finally(() => {
					e === ht && L(mt, !1);
				});
			}
			return l.promise;
		},
		refetchAroundCurrentView: Cn,
		resetSearchState: gi,
		refreshAfterLocalImport: async function(t) {
			let r = n();
			if (!r || !e()) return;
			let i = M;
			if (t?.localRevision !== void 0 && await en.getLocalRevision(r) !== t.localRevision || de || i !== M || n() !== r || !e() || (t?.restoredRangeChanged && await ca(r), de || i !== M || n() !== r || !e())) return;
			let a = t?.restoredRangeChanged === !0 && G();
			if (a && (Cr(), x.syncStatus = "idle"), wi(), t?.restoredRangeChanged && t.insertedPostCount + t.updatedPostCount + t.appliedDeletionPostCount === 0 ? (await pa(r), await ro(r)) : await bo(), t?.localRevision !== void 0 && await en.getLocalRevision(r) !== t.localRevision) return;
			let o = x.loadedPosts[0]?.createdAt, s = o === void 0 ? void 0 : K(ne).find((e) => e.since <= o && e.until >= o), c = !K(gn) && x.listingMode === "contiguous" && o !== void 0 && K(T) !== null && (!s || s.since > K(T));
			t?.restoredRangeChanged && (a || c && ae === null) && !de && i === M && n() === r && e() && ho();
		},
		refreshAfterRelayScan: async function(t) {
			let r = n(), i = M, a = N, o = () => !de && e() && n() === r && i === M && a === N;
			if (!r || r !== t.ownerPubkeyHex || !o() || await en.getLocalRevision(r) !== t.localRevision || !o()) return;
			if (wi(), oi(), a = N, x.searchQuery) {
				await pn(x.searchPage, x.searchQuery);
				return;
			}
			let s = x.loadedPosts, c = await ii(r, s);
			if (!o() || x.loadedPosts !== s) return;
			if (ri(c), !s.length) {
				await io({ forceTotalCount: !0 });
				return;
			}
			let l = await pa(r);
			o() && (z({ force: !0 }), await ro(r, x.loadedPosts, a), o() && await to(r, l, a));
		},
		deleteLocalHistory: async function() {
			let t = n();
			if (!t) return !1;
			Cr(), vn(), wi();
			let r = M, i = () => !de && e() && n() === t && r === M;
			return S.cancelOwnerTasks(t), (await Promise.allSettled([ni.deleteLocalHistoryForPubkey(t)])).some((e) => e.status === "rejected") ? (i() && (e() && n() === t && (eo(), Ea({
				known: x.totalCountKnown,
				status: "failed"
			})), xn(), x.currentViewRefetchMessageKey = "postHistory.deleteLocalHistoryFailed", x.currentViewRefetchMessageValues = null), !1) : (function(e) {
				Ev(e), function(e) {
					let t = g4(e);
					t && h4.delete(t);
				}(e);
			}(t), i() && (wi(), ei(), L(T, null), L(ee, [], !0), L(D, [], !0), oi(), eo(), un.resetOlderRevealRepairContext(), x.loadedPosts = [], x.searchPosts = [], Ea({
				count: 0,
				known: !0,
				status: "ready"
			}), x.searchTotalCount = 0, x.searchTotalCountKnown = !1, x.searchHasNext = !1, x.currentPage = 1, x.searchPage = 1, x.hasMoreRemote = !1, x.nextUntil = null, x.lastDialogOpenRefreshAt = null, x.visibleUntil = null, x.hasJumpCacheAnchors = !1, x.hasOlderLocal = !1, x.hasNewerLocal = !1, x.listingMode = "contiguous", x.sparseSource = null, x.hasSavedPostsOutsideVisibleRange = !1, x.syncStatus = "idle", sn(), xn(), mi(), gi(), F = !0, x.currentViewRefetchMessageKey = "postHistory.deleteLocalHistorySuccess", x.currentViewRefetchMessageValues = null, function(e) {
				Tv(e, {
					currentPage: 1,
					searchPage: 1,
					searchInput: "",
					searchQuery: ""
				}), v4(e, {
					...m4,
					totalCount: 0,
					totalCountKnown: !0,
					totalCountFailed: !1
				});
			}(t)), !0);
		},
		patchDeletedPost: function(e, t, n) {
			let r = (r) => function(e, t, n, r) {
				return e.length === 0 || !e.some((e) => e.eventId === t && (e.deletedAt !== n || e.deletionEventId !== r)) ? e : e.map((e) => e.eventId === t ? {
					...e,
					deletedAt: n,
					deletionEventId: r
				} : e);
			}(r, e, t, n), i = r(x.loadedPosts);
			i !== x.loadedPosts && (x.loadedPosts = i);
			let a = r(x.searchPosts);
			a !== x.searchPosts && (x.searchPosts = a);
		}
	};
}
var S4 = /* @__PURE__ */ new Map();
function C4(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length > 0 ? t : null;
}
function w4(e) {
	return typeof e == "string" ? e.trim() : "";
}
function T4(e) {
	let t = C4(e.pubkeyHex);
	if (!t) return null;
	let n = e.mode === "search" ? w4(e.searchQuery) : "";
	return `${t}:${e.mode}:${n}`;
}
function E4(e) {
	let t = C4(e.pubkeyHex);
	if (t) {
		if (e.mode) {
			let n = T4({
				pubkeyHex: t,
				mode: e.mode,
				searchQuery: e.searchQuery
			});
			n && S4.delete(n);
		} else for (let e of S4.keys()) e.startsWith(`${t}:`) && S4.delete(e);
	}
}
var e3 = 1, t3 = 2, n3 = 12, r3 = 48;
function i3(e) {
	let t = e.closest(".dialog")?.getBoundingClientRect().top ?? 0;
	return e.getBoundingClientRect().top - t;
}
function a3(e, t, n, r) {
	return (e === "older" ? t : n) + t3 >= r;
}
function o3({ getShow: e, getPubkeyHex: t, getPosts: n, getLocale: r, getContainer: i, getIsSearchMode: a, getSearchQuery: o }) {
	let s = 0, c = !1, l = null, u = null, d = () => {
		let t = s;
		return () => e() && t === s;
	};
	function f() {
		s++, l = null, u = null, D();
	}
	rs(f);
	let p = V(null), m = V(!0), h = V(!0), g = null, _ = V(null), v = !1, y = null;
	function b() {
		return a() ? "search" : "normal";
	}
	function x() {
		return a() ? o() : "";
	}
	function S() {
		return function(e) {
			let t = T4(e);
			if (!t) return null;
			let n = S4.get(t);
			return n ? {
				...n,
				anchor: { ...n.anchor }
			} : null;
		}({
			pubkeyHex: t(),
			mode: b(),
			searchQuery: x()
		});
	}
	function C() {
		u = null;
		let e = i();
		e && (e.scrollTop = 0, T(), E(), D(), ee());
	}
	function w() {
		u = null;
		let e = i();
		e && (e.scrollTop = e.scrollHeight, T(), E(), D(), ee());
	}
	function T() {
		let e = i();
		e ? L(m, e.scrollTop <= e3) : L(m, !0);
	}
	function E() {
		let e = i();
		if (!e) {
			L(h, !0);
			return;
		}
		let t = e.scrollHeight - e.clientHeight - e.scrollTop;
		L(h, t <= t3);
	}
	function ee() {
		if (!e() || n().length === 0) {
			L(p, null);
			return;
		}
		let t = function() {
			let e = i();
			if (!e) return null;
			let t = e.getBoundingClientRect(), n = t.top + n3, r = Array.from(e.querySelectorAll("[data-post-history-event-id]")), a = 0, o = r.length, s = t.top + e3;
			for (; a < o;) {
				let e = Math.floor((a + o) / 2);
				r[e].getBoundingClientRect().bottom > s ? o = e : a = e + 1;
			}
			let c = null;
			for (let e = a; e < r.length; e += 1) {
				let i = r[e], a = i.getBoundingClientRect();
				if (a.top >= t.bottom - e3) break;
				let o = Number(i.dataset.postHistoryPostedAt);
				if (Number.isFinite(o)) {
					if (a.top <= n && a.bottom > n) return o;
					c === null && (c = o);
				}
			}
			return c;
		}();
		L(p, t === null ? null : fi(t, r()), !0);
	}
	function D() {
		g !== null && (cancelAnimationFrame(g), g = null);
	}
	function O() {
		e() && (D(), g = requestAnimationFrame(() => {
			g = null, ee();
		}));
	}
	function k(e, t) {
		return Array.from(e.querySelectorAll("[data-post-history-event-id]")).find((e) => e.dataset.postHistoryEventId === t) ?? null;
	}
	function A() {
		let e = i();
		if (!e) return null;
		let t = e.getBoundingClientRect(), n = Array.from(e.querySelectorAll("[data-post-history-event-id]"));
		for (let e of n) {
			let n = e.dataset.postHistoryEventId;
			if (!n) continue;
			let r = e.getBoundingClientRect();
			if (r.bottom > t.top + e3 && r.top < t.bottom - e3) return {
				eventId: n,
				offsetTop: r.top - t.top
			};
		}
		return null;
	}
	function te(t, n = {}) {
		let r = i();
		if (!t || !e() || !r) return !1;
		n.flushUpdates !== !1 && ro();
		let a = k(r, t.eventId);
		if (!a) return !1;
		let o = r.getBoundingClientRect(), s = a.getBoundingClientRect().top - o.top;
		return r.scrollTop += s - t.offsetTop, O(), !0;
	}
	function ne(e, t) {
		let n = i();
		return n ? Array.from(n.querySelectorAll("[data-post-history-thread-anchor-event-id]")).find((n) => n.dataset.postHistoryThreadAnchorScopeId === e && n.dataset.postHistoryThreadAnchorEventId === t) ?? null : null;
	}
	function re(e, t) {
		let n = ne(e, t);
		return n ? {
			scopeEventId: e,
			eventId: t,
			top: i3(n)
		} : null;
	}
	function ie(t, n = !0) {
		let r = i();
		if (!t || !e() || !r) return !1;
		n && ro();
		let a = ne(t.scopeEventId, t.eventId);
		if (!a) return !1;
		let o = i3(a) - t.top;
		return Math.abs(o) < .5 || (r.scrollTop += o, O(), T(), E()), !0;
	}
	return J(() => {
		e() ? v || (v = !0, L(_, S(), !0), y = null) : (v = !1, L(_, null), y = null, L(p, null), D());
	}), J(() => {
		if (!e() || !function(e) {
			return !!e && n().some((t) => t.eventId === e.anchor.eventId);
		}(K(_))) return;
		let t = K(_), r = `${t.pubkeyHex}:${t.mode}:${t.searchQuery}:${t.anchor.eventId}:${t.savedAt}`;
		if (y === r) return;
		let i = d();
		Eo().then(() => {
			i() && K(_) === t && (te(t.anchor), y = r, L(_, null));
		});
	}), J(() => {
		if (!e()) {
			L(p, null), D();
			return;
		}
		i(), n(), r();
		let t = d();
		return Eo().then(() => {
			t() && (u === "top" ? C() : u === "bottom" ? w() : (ee(), T(), E()));
		}), () => {
			D();
		};
	}), {
		suspend: f,
		get currentMonthLabel() {
			return K(p);
		},
		get isHistoryScrolledToTop() {
			return K(m);
		},
		get isHistoryScrolledToBottom() {
			return K(h);
		},
		readCurrentSessionScrollState: S,
		saveCurrentSessionScrollAnchor: function() {
			let e = A();
			e && function(e) {
				let t = T4(e), n = C4(e.pubkeyHex);
				t && n && S4.set(t, {
					pubkeyHex: n,
					mode: e.mode,
					searchQuery: e.mode === "search" ? w4(e.searchQuery) : "",
					anchor: { ...e.anchor },
					savedAt: e.savedAt ?? Date.now()
				});
			}({
				pubkeyHex: t(),
				mode: b(),
				searchQuery: x(),
				anchor: e
			});
		},
		clearCurrentSessionScrollAnchor: function() {
			E4({
				pubkeyHex: t(),
				mode: b(),
				searchQuery: x()
			}), L(_, null), y = null;
		},
		clearAllSessionScrollAnchorsForCurrentPubkey: function() {
			E4({ pubkeyHex: t() }), L(_, null), y = null;
		},
		handleHistoryScroll: function() {
			T(), E(), K(h) ? (D(), ee(), ro()) : O();
		},
		resetHistoryScrollSoon: function() {
			u = "top";
			let e = d();
			Eo().then(() => {
				e() && u === "top" && C();
			});
		},
		resetHistoryScrollToBottomSoon: function() {
			u = "bottom";
			let e = d();
			Eo().then(() => {
				e() && u === "bottom" && w();
			});
		},
		captureHistoryEventPanelTop: function(e) {
			let t = i();
			if (!t) return null;
			let n = k(t, e);
			return n ? i3(n) : null;
		},
		scrollHistoryEventToPanelTopSoon: function(e, t = null) {
			u = null;
			let n = d();
			Eo().then(() => {
				if (!n()) return;
				let r = i();
				r && te({
					eventId: e,
					offsetTop: t === null ? 0 : Math.min(Math.max(t - i3(r), 0), Math.max(r.clientHeight - r3, 0))
				});
			});
		},
		captureHistoryScrollAnchor: A,
		canCommitAutoLoadWindowChange: function(e, t, n) {
			let r = i();
			if (!r || t.length === 0) return !1;
			let a = new Set(n.map((e) => e.eventId)), o = new Map(Array.from(r.querySelectorAll(".post-history-item"), (e) => [e.dataset.postHistoryEventId, e])), s = t.map((e) => ({
				post: e,
				element: o.get(e.eventId) ?? null
			}));
			if (s.some(({ element: e }) => !e)) return !1;
			if (e === "older") {
				let e = s.find(({ post: e }) => a.has(e.eventId));
				if (!e?.element) return !1;
				if (e.post.eventId === t[0]?.eventId) return !0;
				let n = s[0]?.element?.getBoundingClientRect(), i = e.element.getBoundingClientRect();
				if (!n || !i) return !1;
				let o = i.top - n.top;
				return a3("older", r.scrollTop, 0, o);
			}
			let c = -1;
			for (let e = 0; e < s.length; e += 1) {
				let t = s[e];
				t && a.has(t.post.eventId) && (c = e);
			}
			if (c < 0 || c === s.length - 1) return c >= 0;
			let l = s[c]?.element, u = s.at(-1)?.element;
			if (!l || !u) return !1;
			let d = l.getBoundingClientRect(), f = u.getBoundingClientRect().bottom - d.bottom;
			return a3("newer", 0, r.scrollHeight - r.clientHeight - r.scrollTop, f);
		},
		restoreHistoryScrollAnchor: te,
		preserveThreadParentToggleScroll: async function(e, t, n) {
			let r = i();
			if (!r) {
				await n();
				return;
			}
			let a = d(), o = re(e, t), s = {
				scopeEventId: e,
				eventId: t,
				container: r,
				scrollTop: null
			};
			l = s;
			try {
				let e = n();
				await Eo(), a() && l === s && i() === r && (ie(o), s.scrollTop = r.scrollTop), await e;
			} finally {
				await Eo(), l === s && (l = null);
			}
		},
		preserveRelatedLayoutScroll: function(e) {
			let t = i();
			if (!t || c || l?.scrollTop === null) return;
			let n = d(), r = t.scrollTop, a = l, o = a?.container === t && a.scrollTop === r ? re(a.scopeEventId, a.eventId) : null, s = o ? null : A();
			(o || s) && (c = !0, Eo().then(() => {
				c = !1, n() && e() && i() === t && (t.scrollHeight, Math.abs(t.scrollTop - r) >= .5 || (o ? ie(o, !1) : te(s, { flushUpdates: !1 })));
			}));
		}
	};
}
var s3 = 2, c3 = 5;
function l3(e) {
	let { direction: t, root: n, sentinel: r, rootHeight: i, resizeGeneration: a, previousContext: o } = e, s = o?.scrollTop, c = o?.root === n && o.sentinel === r && o.resizeGeneration !== a, l = !0, u = !1, d = !1, f = n.scrollTop, p = () => {
		e.setSentinelIntersecting(!1), e.clearAwaitingExit(), u = !1, d = !1;
	}, m = () => {
		l && !u && (t === "newer" && e.isAwaitingExit() || e.canAutoLoad() && (e.isAutoLoading() ? d = !0 : t === "older" && e.isAwaitingExit() || (d = !1, e.load())));
	}, h = il({
		root: n,
		sentinel: r,
		edge: t === "older" ? "bottom" : "top",
		prefetchDistance: i * s3,
		scrollPrefetchDistance: i * (t === "older" ? c3 : s3),
		onLeaveRegion: p,
		onScrollApproach: () => {
			u = !1, e.setSentinelIntersecting(!0), m();
		},
		onIntersection: (r, i) => {
			r ? (e.setSentinelIntersecting(!0), u = i && c && typeof s == "number" && (t === "older" ? n.scrollTop <= s : n.scrollTop >= s), m()) : p();
		}
	});
	return {
		context: {
			root: n,
			sentinel: r,
			resizeGeneration: a,
			scrollTop: f,
			reconcileAfterCommit: () => {
				l && (h.syncScrollPosition(), h.isInRegion() || p());
			},
			resumeAfterLoad: () => {
				l && d && (d = !1, h.isInRegion() ? m() : p());
			},
			reconcileAfterWindowChange: () => {
				l && h.hasReceivedEntry() && !u && (h.isInRegion() ? (e.setSentinelIntersecting(!0), m()) : p());
			}
		},
		dispose: () => {
			l = !1, u = !1, d = !1, h.dispose();
		}
	};
}
function u3(e, t) {
	let n = t.relayConfig, r = [...t.relayHints, ...t.knownChildren.flatMap((e) => e.relayUrls)], i = n ? [...nl.extractReadRelays(n), ...nl.extractWriteRelays(n)] : [], a = nl.sanitizeExternalRelayUrls([...r, ...i], { limit: 8 }), o = nl.sanitizeExternalRelayUrls(Sr(r, 8) ?? (a.length ? a : Si), { limit: 8 }), s = {
		eventId: t.event.id,
		targetAuthorPubkey: t.event.pubkey,
		targetKind: t.event.kind
	}, c = gr({ event: t.event }), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), f = !1, p = Date.now(), m = new or(3e3, () => {
		[...d].forEach((e) => e());
	}), h = (e, t) => {
		let n = e.get(t.event.id);
		(!n || xc(n.event, t.event)) && e.set(t.event.id, {
			event: t.event,
			relayUrls: [.../* @__PURE__ */ new Set([...n?.relayUrls ?? [], ...t.relayUrls])]
		});
	}, g = (e) => {
		if (F(e.kind)) {
			let t = ee(e).reference;
			return !!t && vt(t, s);
		}
		return !!c && me({
			child: e,
			parent: c
		}).valid;
	}, v = (n) => new Promise((r) => {
		let i = `related-${Date.now()}-${Math.random().toString(36).slice(2)}`, a = Tt(i), s, c = /* @__PURE__ */ new Map(), u = !1, f, _, v = (e) => {
			u || (u = !0, f?.unsubscribe(), _?.unsubscribe(), d.delete(y), r(e));
		}, y = () => v("cancelled");
		d.add(y);
		try {
			if (_ = e.createAllMessageObservable().subscribe((e) => {
				Array.isArray(e.message) && e.message[1] === `${i}:0` && e.message[0] === "EVENT" && c.set(e.from, (c.get(e.from) ?? 0) + 1);
			}), f = dn(e, a, { on: { relays: o } }, {
				operation: m,
				deadlineAt: p + 2e3,
				quorum: !1,
				source: (t, n) => ua(e, t, n),
				onEnd: (e) => {
					s = e;
				}
			}).subscribe({
				next: (e) => {
					!u && g(e.event) && h(l, {
						event: e.event,
						relayUrls: [e.from]
					});
				},
				complete: () => v(s?.complete && [...c.values()].every((e) => e < 100) ? "success" : "partial"),
				error: () => v("failed")
			}), u) {
				f.unsubscribe();
				return;
			}
			a.emit({
				kinds: n,
				"#e": [t.event.id],
				limit: 100
			}), a.over();
		} catch {
			v("failed");
		}
	}), y = async (t, r) => {
		if (!t.length) return "success";
		if (r <= 0) return "partial";
		if (f) return "cancelled";
		let i = w.fetchDeletionRequests(e, {
			targets: t.map((e) => ({ event: e })),
			relayHints: o,
			relayConfig: n,
			requireRelayEose: !0,
			timeoutMs: Math.max(1, r),
			operation: m,
			deadlineAt: Date.now() + r
		});
		d.add(i.cancel);
		let a = await i.promise;
		return d.delete(i.cancel), a.events.forEach((e) => h(u, e)), a.status === "success" ? "success" : a.status === "cancelled" ? "cancelled" : "partial";
	};
	return {
		promise: (async () => {
			let e = [t.event, ...t.knownChildren.filter((e) => g(e.event)).map((e) => e.event)], n = t.event.kind === 42 ? [42] : t.event.kind === 1111 ? [1111] : [1, 1111], r = await Promise.all([
				v(n),
				v([7]),
				y(e, Math.max(0, 2e3 - (Date.now() - p))),
				k(t.event.kind) ? v([_]) : Promise.resolve("success")
			]), i = new Set(e.map((e) => e.id)), a = [...l.values()].map((e) => e.event).filter((e) => !i.has(e.id));
			return f || r.push(await y(a, Math.min(1e3, Math.max(0, 3e3 - (Date.now() - p))))), m.finish(), {
				status: f ? "cancelled" : r[0] === "failed" && r[1] === "failed" && !l.size && !u.size ? "failed" : r.every((e) => e === "success") ? "success" : "partial",
				events: [...l.values()],
				deletions: [...u.values()],
				targets: [...e, ...a],
				fetchedAt: Date.now(),
				repliesComplete: r[0] === "success"
			};
		})(),
		cancel() {
			f = !0, [...d].forEach((e) => e()), m.finish("cancelled");
		}
	};
}
var d3 = 86400, f3 = 6e3, p3 = 8, m3 = new class {
	console;
	setTimeoutFn;
	clearTimeoutFn;
	now;
	constructor(e = {}) {
		this.console = e.console ?? (typeof console < "u" ? console : {
			log: () => void 0,
			warn: () => void 0,
			error: () => void 0
		}), this.setTimeoutFn = e.setTimeoutFn ?? ((e, t) => setTimeout(e, t)), this.clearTimeoutFn = e.clearTimeoutFn ?? ((e) => clearTimeout(e)), this.now = e.now ?? Date.now;
	}
	fetchDirectReplies(e, t) {
		var n;
		let r = Tt(), i = function(e) {
			if (e.parents) {
				let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
				for (let r of e.parents) {
					if (!r.eventId || n.has(r.eventId)) continue;
					let e = t.get(r.eventId);
					e && (e.eventKind !== r.eventKind || e.createdAt !== r.createdAt || e.channelEventId && r.channelEventId && e.channelEventId !== r.channelEventId) ? (t.delete(r.eventId), n.add(r.eventId)) : t.set(r.eventId, {
						...r,
						channelEventId: r.channelEventId ?? e?.channelEventId ?? null,
						relayHints: Array.from(/* @__PURE__ */ new Set([...e?.relayHints ?? [], ...r.relayHints]))
					});
				}
				return Array.from(t.values());
			}
			let t = e.eventIds && e.eventIds.length > 0 ? e.eventIds : [e.eventId];
			return Array.from(new Set(t.filter((e) => !!e))).map((t) => ({
				eventId: t,
				eventKind: 1,
				channelEventId: null,
				createdAt: e.createdAt,
				relayHints: e.relayHints ?? []
			}));
		}(t), a = new Map(i.map((e) => [e.eventId, e])), o = i.map((e) => e.eventId), s = this.resolveRelayUrls([...t.relayHints ?? [], ...i.flatMap((e) => e.relayHints)], t.relayConfig, t.relayLimit), c = (n = t.limit, Number.isFinite(n) ? Math.max(1, Math.trunc(n ?? 100)) : 100), l = Math.max(0, Math.trunc(Math.min(...i.map((e) => e.createdAt))) - d3), u = /* @__PURE__ */ new Map(), d = !1, f, p, m, h = () => {
			p?.unsubscribe?.(), p = void 0;
		}, g = (e) => ({
			status: e === "failed" && u.size > 0 ? "partial" : e,
			events: function(e) {
				return Array.from(e.values()).map((e) => ({
					parentEventId: e.parentEventId,
					event: e.event,
					relayUrls: Array.from(e.relayUrls).sort((e, t) => e.localeCompare(t))
				})).sort((e, t) => e.event.created_at === t.event.created_at ? e.event.id.localeCompare(t.event.id) : e.event.created_at - t.event.created_at);
			}(u),
			fetchedAt: this.now(),
			relayUrls: s
		});
		return {
			promise: new Promise((n) => {
				let _ = ((e) => (t) => {
					d || (d = !0, h(), e(g(t)));
				})(n);
				m = _;
				try {
					if (o.length === 0) {
						_("success");
						return;
					}
					p = dn(e, r, { on: s.length > 0 ? { relays: s } : { defaultReadRelays: !0 } }, {
						timeoutMs: Math.min(6e3, t.timeoutMs ?? f3),
						quorum: !0,
						source: (t, n) => ua(e, t, n),
						setTimeoutFn: this.setTimeoutFn,
						clearTimeoutFn: this.clearTimeoutFn,
						onEnd: (e) => {
							f = e;
						}
					}).subscribe({
						next: (e) => {
							this.handlePacket(u, a, e);
						},
						complete: () => _(f && !f.complete ? "failed" : "success"),
						error: (e) => {
							this.console.error("post_history_reply_fetch_error", e), _("failed");
						}
					});
					let n = Array.from(new Set(i.flatMap((e) => e.eventKind === 42 ? [42] : e.eventKind === 1 ? [1, 1111] : e.eventKind === 1111 ? [1111] : []))).sort();
					r.emit({
						kinds: n,
						"#e": o,
						since: l,
						limit: c
					}), r.over();
				} catch (e) {
					this.console.error("post_history_reply_fetch_request_error", e), _("failed");
				}
			}),
			cancel: () => {
				m?.("cancelled");
			}
		};
	}
	handlePacket(e, t, n) {
		let r = n.event;
		if (!r?.id || ![
			1,
			42,
			1111
		].includes(r.kind)) return;
		let i = wc(r).parentId, a = i ? t.get(i) : null;
		if (!a || !me({
			child: r,
			parent: a
		}).valid) return;
		let o = nl.sanitizeExternalRelayUrls(typeof n.from == "string" ? [n.from] : [], { limit: 1 })[0], s = e.get(r.id);
		s ? xc(s.event, r) ? o && s.relayUrls.add(o) : this.console.warn("post_history_reply_fetch_packet_conflict", r.id) : e.set(r.id, {
			parentEventId: a.eventId,
			event: r,
			relayUrls: new Set(o ? [o] : [])
		});
	}
	resolveRelayUrls(e, t, n) {
		let r = Number.isFinite(n) ? Math.max(1, Math.trunc(n ?? p3)) : p3, i = Sr(e, r);
		if (i) return i;
		let a = t ? [...nl.extractReadRelays(t), ...nl.extractWriteRelays(t)] : [], o = nl.sanitizeExternalRelayUrls([...e ?? [], ...a], { limit: r });
		return o.length > 0 ? o : nl.sanitizeExternalRelayUrls(Si, { limit: r });
	}
}();
function h3(e) {
	return typeof e == "number" && Number.isFinite(e);
}
function g3(e) {
	return !e || typeof e != "object" ? !1 : typeof e.parentEventId == "string" && (e.completeness === "complete" || e.completeness === "partial") && h3(e.fetchedAt) && h3(e.requestStartedAt) && e.schemaVersion === 1;
}
var _3 = new class {
	db;
	now;
	constructor(e = Et, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e) {
		if (!e) return null;
		let t = await this.db.postHistoryDirectReplyFetchMeta.get(e);
		return !t || !g3(t.value) ? null : {
			...t.value,
			updatedAt: t.updatedAt
		};
	}
	async getForParentEventIds(e) {
		let t = Array.from(new Set(e.filter((e) => !!e)));
		return t.length === 0 ? [] : (await this.db.postHistoryDirectReplyFetchMeta.bulkGet(t)).flatMap((e) => !e || !g3(e.value) ? [] : [{
			...e.value,
			updatedAt: e.updatedAt
		}]);
	}
	async save(e) {
		return !e.parentEventId || !h3(e.fetchedAt) || !h3(e.requestStartedAt) ? null : this.db.transaction("rw", this.db.postHistoryDirectReplyFetchMeta, async () => {
			let t = await this.get(e.parentEventId);
			if (function(e, t) {
				return e ? e.requestStartedAt > t.requestStartedAt || e.requestStartedAt === t.requestStartedAt && e.completeness === "complete" && t.completeness === "partial" : !1;
			}(t, e)) return t;
			let n = this.now(), r = {
				parentEventId: e.parentEventId,
				completeness: e.completeness,
				fetchedAt: e.fetchedAt,
				requestStartedAt: e.requestStartedAt,
				schemaVersion: 1
			};
			return await this.db.postHistoryDirectReplyFetchMeta.put({
				id: e.parentEventId,
				value: r,
				updatedAt: n
			}), {
				...r,
				updatedAt: n
			};
		});
	}
	async clear(e) {
		e && await this.db.postHistoryDirectReplyFetchMeta.delete(e);
	}
}(), v3 = {
	totalCount: 0,
	groups: []
};
function y3(e) {
	if (!i(e.content)) return;
	let t = hr(e.content);
	if (t) return x(e.tags ?? []).get(t)?.url;
}
function b3(e) {
	if (e.length === 0) return v3;
	let t = [], n = /* @__PURE__ */ new Map(), r = 0;
	for (let i of e) {
		if (i.kind !== 7) continue;
		r += 1;
		let e = y3(i), a = n.get(i.content);
		if (a === void 0) {
			n.set(i.content, t.length), t.push(e ? {
				content: i.content,
				count: 1,
				emojiUrl: e
			} : {
				content: i.content,
				count: 1
			});
			continue;
		}
		let o = t[a], s = o.emojiUrl ?? e;
		t[a] = {
			...o,
			count: o.count + 1,
			...s ? { emojiUrl: s } : {}
		};
	}
	return r === 0 ? v3 : {
		totalCount: r,
		groups: t
	};
}
function x3(e, t, n) {
	return !t || !n ? !1 : !!e[t]?.[n];
}
function S3(e, t) {
	if (t.size === 0) return e;
	let n = {}, r = !1;
	for (let [i, a] of Object.entries(e.childrenByParentId)) {
		let e = a.filter((e) => !t.has(e));
		n[i] = e, e.length !== a.length && (r = !0);
	}
	let i = e.parentByChildId;
	for (let n of t) n && n in i && (i === e.parentByChildId && (i = { ...e.parentByChildId }), delete i[n]);
	return {
		childrenByParentId: r ? n : e.childrenByParentId,
		parentByChildId: i
	};
}
function C3(e, t, n) {
	let r = [];
	for (let i of e) t.has(n(i)) && r.push(i);
	return r;
}
function w3(e, t) {
	return {
		...e,
		loadingChildren: t.showInitialLoading,
		revalidatingChildren: !t.showInitialLoading,
		visibleChildren: t.prefetchOnly ? e.visibleChildren : e.visibleChildren || t.showInitialLoading,
		childrenError: null
	};
}
function T3(e, t = {}) {
	return {
		...e,
		loadedChildren: t.loadedChildren ?? !0,
		visibleChildren: t.visibleChildren ?? e.visibleChildren,
		loadingChildren: !1,
		revalidatingChildren: t.revalidatingChildren ?? e.revalidatingChildren,
		childrenError: null,
		lastFetchedChildrenAt: t.lastFetchedChildrenAt === void 0 ? e.lastFetchedChildrenAt : t.lastFetchedChildrenAt
	};
}
function E3(e, t) {
	return {
		...e,
		loadingChildren: !1,
		revalidatingChildren: !1,
		visibleChildren: e.visibleChildren,
		childrenError: t.nextError
	};
}
function e6(e) {
	return nl.sanitizeExternalRelayUrls(e, { limit: 8 });
}
function t6(e) {
	return Array.from(new Set(e));
}
function n6(e) {
	return e?.completeness === "complete" ? e.fetchedAt : null;
}
function r6(e) {
	let t = e.map((e) => e.fetchedAt).filter((e) => Number.isFinite(e));
	return t.length > 0 ? Math.max(...t) : null;
}
function i6(e) {
	let t = gr({
		event: e.parentNode.event,
		relayHints: e.parentNode.relayUrls
	});
	return !!t && me({
		child: st(e.record),
		parent: t
	}).valid;
}
function a6(e) {
	return e.effectiveFetchedAt !== null || e.visibleChildCount > 0;
}
function o6(e = {}) {
	let t = e.setTimeoutFn ?? ((e, t) => setTimeout(e, t)), n = e.clearTimeoutFn ?? ((e) => clearTimeout(e)), r = /* @__PURE__ */ new Map();
	function i(e) {
		let t = r.get(e);
		t && (n(t), r.delete(e));
	}
	return {
		schedule(e, n, a = 400) {
			i(e);
			let o = t(() => {
				r.delete(e), n();
			}, a);
			r.set(e, o);
		},
		clear: i,
		clearAll() {
			r.forEach((e) => n(e)), r.clear();
		}
	};
}
function s6(e, t = {}) {
	return {
		...e,
		loadedParent: !0,
		visibleParent: t.visibleParent ?? e.visibleParent,
		loadingParent: !1,
		revalidatingParent: t.revalidatingParent ?? e.revalidatingParent,
		parentError: t.parentError ?? null,
		parentMissing: t.parentMissing ?? !1,
		parentDeleted: t.parentDeleted ?? !1,
		showParentLoadingIndicator: !1,
		lastFetchedParentAt: t.lastFetchedParentAt ?? e.lastFetchedParentAt
	};
}
function c6(e) {
	e.updateExpansion((t) => ({ ...E3(t, { nextError: e.showInitialLoading && !e.prefetchOnly ? e.errorCode ?? "fetch_failed" : t.childrenError }) }));
}
function l6(e) {
	return typeof e.lastFetchedAt != "number" || (e.now ?? Date.now()) - e.lastFetchedAt >= e.ttlMs;
}
function u6(e) {
	return e.hasVisibleData ? l6({
		lastFetchedAt: e.lastFetchedAt,
		ttlMs: e.ttlMs,
		now: e.now
	}) : !1;
}
async function d6(e) {
	let t = !1, n = () => {
		let n = e.isActive();
		return !n && !t && (t = !0, e.onInactive?.()), n;
	};
	try {
		await e.run({ ensureActive: n });
	} catch (t) {
		n() && await e.onError?.(t);
	} finally {
		e.cleanup?.();
	}
}
async function f6(e) {
	let t = !1, n = () => {
		let n = e.isActive();
		return !n && !t && (t = !0, e.onInactive?.()), n;
	}, r = /* @__PURE__ */ new Map();
	if (e.prepareItem) for (let t of e.items) r.set(t, e.prepareItem(t));
	try {
		await e.run({ ensureActive: n }), n() && e.completeBatch?.(!0);
	} catch (t) {
		n() && (e.completeBatch?.(!1), await e.onError?.(t));
	} finally {
		if (e.cleanupItem) for (let t of e.items) r.has(t) && e.cleanupItem(t, r.get(t));
		e.cleanup?.();
	}
}
async function p6(e) {
	let t = e.strategies[e.status] ?? e.fallback;
	t && await t();
}
async function m6(e) {
	if (e.skipRevalidate) return;
	let t = e.runRevalidate({ showInitialLoading: e.shouldShowInitialLoading });
	e.awaitWhenInitialLoading && e.shouldShowInitialLoading && await t;
}
async function h6(e) {
	var t = !e.displayedCached || e.force ? !1 : !l6({
		lastFetchedAt: e.lastFetchedAt,
		ttlMs: e.ttlMs,
		now: e.now
	});
	let n = {
		skipRevalidate: t,
		shouldShowInitialLoading: !e.displayedCached,
		shouldPrefetchReplyCountsOnSkip: t && !e.prefetchOnly
	};
	return n.shouldPrefetchReplyCountsOnSkip && e.onSkipPrefetchReplyCounts?.(), await m6({
		skipRevalidate: n.skipRevalidate,
		shouldShowInitialLoading: n.shouldShowInitialLoading,
		awaitWhenInitialLoading: e.awaitWhenInitialLoading,
		runRevalidate: e.runRevalidate
	}), n;
}
async function g6(e) {
	var t;
	if (((t = {
		loading: e.loading,
		revalidating: e.revalidating,
		onInFlight: e.onInFlight,
		onLoadingInFlight: e.onLoadingInFlight
	}).loading || t.revalidating) && (t.onInFlight(), t.loading && t.onLoadingInFlight?.(), 1) || e.shouldHandleLoadedState && await e.handleLoadedState()) return;
	e.prepareFreshLoadState();
	let n = await e.displayCachedForFreshLoad();
	await h6({
		displayedCached: n.displayedCached,
		force: e.force,
		lastFetchedAt: n.lastFetchedAt,
		ttlMs: e.ttlMs,
		prefetchOnly: e.prefetchOnly,
		now: e.now,
		awaitWhenInitialLoading: e.awaitWhenInitialLoading,
		onSkipPrefetchReplyCounts: e.onSkipPrefetchReplyCounts,
		runRevalidate: e.runRevalidate
	});
}
var _6 = 20, v6 = 12, y6 = 2, b6 = 4, x6 = 4, S6 = 3e5, C6 = class extends Error {};
function w6(e) {
	if (e === "failed") throw Error("post_history_reply_fetch_failed");
	if (e === "cancelled") throw new C6();
}
function T6(e) {
	return e === "partial" ? "partial" : "complete";
}
var E6 = 3e5, eb = 0;
function tb(e) {
	if (!e.parentNode) return null;
	let t = P({
		event: e.parentNode.event,
		relayHints: e.parentNode.relayUrls
	});
	return t && me({
		child: e.childNode.event,
		parent: t
	}).valid ? e.parentNode : null;
}
function nb({ onRelatedEventsRefreshed: e, onDeletedPost: t, relatedEventsFetch: n = u3, getShow: r, getSessionOpen: i = r, getPubkeyHex: o, getRxNostr: s, getRelayConfig: c, postHistoryRepositoryImpl: l = ni, directReplyRecordsAdapterImpl: u = _a, reactionRecordsAdapterImpl: d = sn, childInteractionsRepositoryImpl: f = a, deletionRequestsRepositoryImpl: p = Tn, directReplyFetchMetadataRepositoryImpl: m = _3, profileSyncCoordinator: h = void 0, contextFetchService: _ = b, replyFetchService: v = m3, deletionFetchService: y = w, relatedTargetResolver: x = void 0 }) {
	let S = h ?? pt({
		getShow: r,
		getRxNostr: s
	}), C = !h, E = x ?? ir({
		getShow: r,
		getRxNostr: s,
		getRelayConfig: c,
		postHistoryRepositoryImpl: l,
		contextFetchService: _,
		deletionRequestsRepositoryImpl: p,
		deletionFetchService: y,
		profileSyncCoordinator: S
	}), ee = !x, D = `post-history-thread-graph-parent:${++eb}`, k = V({}), A = V({}), te = V({}), ne = V({}), re = V({}), ie = V(0), ae = o6(), oe = /* @__PURE__ */ new Set(), se = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Set(), j = V({}), ue = V({}), M = V({}), de = V({}), N = function() {
		let e = 0, t = 0, n = /* @__PURE__ */ new Map(), r = 0, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
		return {
			getRequestId() {
				return e;
			},
			incrementRequestId() {
				return e += 1;
			},
			createChildRequestToken(e) {
				return t += 1, n.set(e, t), t;
			},
			getChildRequestToken(e) {
				return n.get(e);
			},
			deleteChildRequestToken(e) {
				n.delete(e);
			},
			clearChildRequestTokens() {
				n.clear();
			},
			createParentRequestToken(e) {
				return r += 1, i.set(e, r), r;
			},
			getParentRequestToken(e) {
				return i.get(e);
			},
			deleteParentRequestToken(e, t) {
				i.get(e) === t && i.delete(e);
			},
			clearParentRequestTokens() {
				i.clear();
			},
			replaceChildrenFetchTask(e, t) {
				a.get(e)?.cancel(), a.set(e, t);
			},
			deleteChildrenFetchTask(e) {
				a.delete(e);
			},
			replaceDeletionFetchTask(e, t) {
				o.get(e)?.cancel(), o.set(e, t);
			},
			deleteDeletionFetchTask(e) {
				o.delete(e);
			},
			cancelAndClearFetchTasks() {
				a.forEach((e) => e.cancel()), o.forEach((e) => e.cancel()), a.clear(), o.clear();
			}
		};
	}(), fe = V(lo({})), he = /* @__PURE__ */ new Map(), ge = /* @__PURE__ */ new Map();
	function _e(e) {
		let t = K(ue)[e] ?? [];
		L(de, {
			...K(de),
			[e]: vs(t, K(M))
		});
	}
	function ve(e, t) {
		return K(ne)[ca(e, t)] ?? ba();
	}
	function ye(e, t, n) {
		let r = ca(e, t);
		L(ne, {
			...K(ne),
			[r]: n(K(ne)[r] ?? ba())
		});
	}
	function F(e) {
		let t = un(e), n = ga(K(k)[t.eventId], t);
		return L(k, {
			...K(k),
			[n.eventId]: n
		}), n;
	}
	function be(e, t) {
		t && L(A, {
			...K(A),
			[e]: t
		});
	}
	function xe(e) {
		let t = pa(e);
		return un({
			event: t,
			relayUrls: e6([
				...e.relayHints,
				...e.acceptedRelays,
				...e.fetchedRelays ?? []
			]),
			sources: ["anchor", "history-record"]
		});
	}
	function Se(e) {
		let t = xe(e), n = F({
			event: t.event,
			relayUrls: t.relayUrls,
			sources: t.sources
		});
		return be(n.eventId, n.parentEventId), Te(n.event, n.relayUrls), n;
	}
	function Ce(e, t) {
		if (!e || !t) return;
		let n = !1, r = { ...K(k) };
		for (let [i, a] of Object.entries(K(k))) T(a.event) === e && (r[i] = ga(a, {
			...a,
			profile: t
		}), n = !0);
		n && L(k, r);
	}
	function we(e, t = []) {
		Ce(e, S.ensureProfile(e, t));
	}
	function Te(e, t = []) {
		if (mr(e.kind)) {
			let n = pe(e);
			if (!n) return;
			let r = e6([...t, ...n.relayHints]);
			we(n.senderPubkey, r), S.ensureProfile(n.recipientPubkey, r);
		} else we(e.pubkey, t);
	}
	let Ee = S.subscribe((e, t) => {
		r() && (Ce(e, t), function(e, t) {
			L(M, {
				...K(M),
				[e]: t
			});
			for (let [t, n] of Object.entries(K(ue))) n.some((t) => t.authorPubkey === e) && _e(t);
		}(e, t));
	});
	async function et(e) {
		let t = e6(e.relayUrls ?? []), n = F({
			...e,
			relayUrls: t
		});
		return Te(e.event, t), n;
	}
	function tt(e) {
		if (!e) return null;
		let t = E.getTargetSnapshot(e.eventId);
		if (t?.status !== "resolved" || !t.event) return e;
		let n = e6([...e.relayUrls, ...t.relayHints]), r = t.profile ?? e.profile ?? null;
		return e.event === t.event && e.profile === r && sa(e.relayUrls, n) ? e : ga(e, {
			...e,
			event: t.event,
			relayUrls: n,
			profile: r
		});
	}
	function nt(e, t) {
		let n = wc(t.event);
		return e6([
			...t.relayUrls,
			...n.relayHints,
			...e.relayHints,
			...e.acceptedRelays,
			...e.fetchedRelays ?? []
		]);
	}
	function rt(e) {
		ae.clear(e);
	}
	function it(e, t) {
		let n = ca(e, t);
		ae.schedule(n, () => {
			let n = ve(e, t);
			n.loadingParent && n.visibleParent && ye(e, t, (e) => ({
				...e,
				showParentLoadingIndicator: !0
			}));
		});
	}
	function at(e) {
		return (K(te)[e] ?? []).filter((e) => {
			let t = K(k)[e];
			return t && !lt(t.authorPubkey, t.eventId);
		});
	}
	function ot(e, t, n) {
		return at(e).filter((e) => !t.includes(e) && !n.has(e));
	}
	function ct(e, t, n, r = [], i = 0, a = /* @__PURE__ */ new Set()) {
		let o = tt(K(k)[t]);
		if (!o || lt(o.authorPubkey, o.eventId) || r.includes(t) || a.has(t)) return null;
		a.add(t);
		let s = [...r, t], c = ve(e, t), l = o.parentEventId, u = l ? r.includes(l) : !1, d = l ? tb({
			childNode: o,
			parentNode: tt(K(k)[l] ?? null)
		}) : null, f = c.visibleParent && d && !u && i > -20 ? ct(e, d.eventId, n, s, i - 1, a) : null, p = i < _6 ? ot(t, s, a) : [], m = p.length, h = c.visibleChildren && m > 0, g = h ? p.map((t) => ct(e, t, n, s, i + 1, a)).filter((e) => e !== null) : [];
		return {
			relatedEventsStatus: K(fe)[t],
			anchorEventId: e,
			node: o,
			parentTargetId: l,
			parentNodeState: f,
			parentExpansion: c,
			parentAlreadyInPath: u,
			repliesActionState: {
				status: c.loadingChildren ? "loading" : c.childrenError ? "failed" : c.loadedChildren ? "loaded" : "unloaded",
				visible: h,
				replies: p,
				replyCount: m,
				error: c.childrenError
			},
			replyNodeStates: g,
			isOwnReply: o.authorPubkey === n,
			depthFromAnchor: i,
			cycleDetected: !1
		};
	}
	function lt(e, t) {
		return x3(K(re), e, t);
	}
	function ut(e, t) {
		e && t && !lt(e, t) && L(re, {
			...K(re),
			[e]: {
				...K(re)[e] ?? {},
				[t]: !0
			}
		});
	}
	function dt(e, t, n = {}) {
		let r = function(e) {
			let t = /* @__PURE__ */ new Set();
			for (let [n, r] of Object.entries(e.parentByChildId)) {
				if (r !== e.eventId) continue;
				let i = e.nodesById[e.eventId];
				e.authorPubkey && i && i.authorPubkey !== e.authorPubkey || t.add(n);
			}
			return t;
		}({
			parentByChildId: K(A),
			nodesById: K(k),
			eventId: e,
			authorPubkey: t
		});
		if (r.size !== 0) for (let [e, t] of Object.entries(K(ne))) {
			let i = e.indexOf(":");
			if (i < 0) continue;
			let a = e.slice(0, i), o = e.slice(i + 1);
			r.has(o) && (t?.loadedParent || t?.visibleParent) && ye(a, o, (e) => s6(e, {
				visibleParent: n.revealKnownParent ? !0 : e.visibleParent,
				parentDeleted: !0,
				lastFetchedParentAt: Date.now()
			}));
		}
	}
	function ft(e, t = {}) {
		for (let [n, r] of e.entries()) for (let e of r) dt(e, n, t);
	}
	function mt(e) {
		let t = function(e, t) {
			return S3(e, /* @__PURE__ */ new Set([t]));
		}({
			childrenByParentId: K(te),
			parentByChildId: K(A)
		}, e);
		t.childrenByParentId !== K(te) && L(te, t.childrenByParentId), t.parentByChildId !== K(A) && L(A, t.parentByChildId);
	}
	function ht(e) {
		if (e.size === 0) return;
		let t = S3({
			childrenByParentId: K(te),
			parentByChildId: K(A)
		}, e);
		t.childrenByParentId !== K(te) && L(te, t.childrenByParentId), t.parentByChildId !== K(A) && L(A, t.parentByChildId);
	}
	async function gt(e, t = {}) {
		if (!e?.id || lt(e.pubkey, e.id)) return !0;
		if (t.checkPostHistoryRepository === !1) return !1;
		try {
			if (typeof (await l.getByEventId(e.id))?.deletedAt == "number") return ut(e.pubkey, e.id), mt(e.id), !0;
		} catch {}
		return !1;
	}
	async function _t(e) {
		{
			let t = function(e, t) {
				let n = e;
				for (let [e, r] of t.entries()) {
					let t = n[e] ?? {}, i = t;
					for (let e of r) i[e] || (i = {
						...i,
						[e]: !0
					});
					i !== t && (n = {
						...n,
						[e]: i
					});
				}
				return n;
			}(K(re), e);
			t !== K(re) && (L(re, t), ft(e));
		}
		let t = /* @__PURE__ */ new Set();
		for (let n of e.values()) for (let e of n) t.add(e);
		t.size !== 0 && (ht(t), await oa(f, t));
	}
	async function vt(e) {
		await _t(await p.getDeletedTargets(e.map((e) => ({
			targetAuthorPubkey: e.pubkey,
			targetEventId: e.id
		}))));
	}
	async function yt(e, t, n, i = "default") {
		if (t.length === 0) return;
		let a = s();
		if (!a) return;
		let l = t.filter((e) => !lt(e.pubkey, e.id));
		if (l.length === 0) return;
		let u = `${e}:deletions:${i}`, d = o(), f = N.getRequestId(), m = () => r() && N.getRequestId() === f && o() === d && s() === a, h = d ? nr(Et, d) : Promise.resolve(0), g = y.fetchDeletionRequests(a, {
			targets: l.map((e) => ({
				event: e,
				relayUrls: K(k)[e.id]?.relayUrls ?? []
			})),
			relayHints: n,
			relayConfig: c()
		});
		N.replaceDeletionFetchTask(u, g);
		try {
			let e = await g.promise;
			if (!m() || (await p.upsertValidDeletionRequests({
				targetEvents: l,
				deletionEvents: e.events,
				fetchedAt: e.fetchedAt
			}), !m())) return;
			d && e.events.length && _n.archiveAdoptedAuthored(l.map((e) => ({ event: e })), {
				ownerPubkeyHex: d,
				expectedRevision: await h,
				isActive: m
			});
		} catch {
			return;
		} finally {
			m() && N.deleteDeletionFetchTask(u);
		}
		m() && await vt(l);
	}
	async function bt(e) {
		if (e.length === 0) return /* @__PURE__ */ new Set();
		if (l.getDeletedEventIds) try {
			return await l.getDeletedEventIds(e);
		} catch {
			return /* @__PURE__ */ new Set();
		}
		let t = /* @__PURE__ */ new Set();
		for (let n of e) try {
			typeof (await l.getByEventId(n))?.deletedAt == "number" && t.add(n);
		} catch {}
		return t;
	}
	async function xt(e) {
		if (e.length === 0) return [];
		await vt(e);
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) r?.id && (lt(r.pubkey, r.id) ? n.add(r.id) : t.push(r));
		let r = await bt(t.map((e) => e.id)), i = [];
		for (let e of t) r.has(e.id) ? (ut(e.pubkey, e.id), n.add(e.id)) : i.push(e);
		return ht(r), await oa(f, n), i;
	}
	async function St(e) {
		let t = await xt(e.map((e) => st(e)));
		return C3(e, new Set(t.map((e) => e.id)), (e) => e.eventId);
	}
	async function Ct(e) {
		let t = await xt(e.map((e) => e.event));
		return C3(e, new Set(t.map((e) => e.id)), (e) => e.event.id);
	}
	async function wt(e) {
		return await vt([e.event]), !await gt(e.event, { checkPostHistoryRepository: e.checkPostHistoryRepository }) && (yt(e.anchorEventId, [e.event], e.relayHints), !0);
	}
	function Tt(e, t = e) {
		rt(ca(e, t)), ye(e, t, (e) => ({ ...s6(e, {
			visibleParent: !0,
			parentDeleted: !0,
			lastFetchedParentAt: Date.now()
		}) }));
	}
	function en(e, t) {
		rt(ca(e, t)), ye(e, t, (e) => ({
			...e,
			loadedParent: !1,
			visibleParent: !1,
			loadingParent: !1,
			revalidatingParent: !1,
			parentError: null,
			parentMissing: !1,
			parentDeleted: !1,
			showParentLoadingIndicator: !1,
			lastFetchedParentAt: null
		}));
	}
	async function nn(e, t, n) {
		let i = n.parentEventId;
		if (!i) return !1;
		let a = E.getTargetSnapshot(i);
		if (a?.status === "deleted") return a.authorPubkey && (ut(a.authorPubkey, i), dt(i, a.authorPubkey, { revealKnownParent: !0 })), Tt(e.eventId, t), !0;
		let s = tt(K(k)[i] ?? null);
		if (s) {
			let i = P({
				event: s.event,
				relayHints: s.relayUrls
			});
			if (!i || !me({
				child: n.event,
				parent: i
			}).valid) return en(e.eventId, t), !1;
			let c = e6([...s.relayUrls, ...function(e, t) {
				return lr.getRelayHints(e, t);
			}(e, n)]), l = await wt({
				anchorEventId: e.eventId,
				event: s.event,
				relayHints: c,
				checkPostHistoryRepository: s.authorPubkey === o()
			});
			return r() ? (l ? ye(e.eventId, t, (e) => ({ ...s6(e, {
				parentDeleted: e.parentDeleted,
				lastFetchedParentAt: a?.updatedAt ?? e.lastFetchedParentAt
			}) })) : Tt(e.eventId, t), !0) : !1;
		}
		if (!a) return !1;
		if (a.authorPubkey && lt(a.authorPubkey, i)) return Tt(e.eventId, t), !0;
		if (a.status === "resolved" && a.event) {
			let r = P({
				event: a.event,
				relayHints: a.relayHints
			});
			if (!r || !me({
				child: n.event,
				parent: r
			}).valid) return en(e.eventId, t), !1;
			let i = F({
				event: a.event,
				relayUrls: a.relayHints,
				sources: ["fetched-parent"],
				profile: a.profile
			});
			return be(i.eventId, i.parentEventId), ye(e.eventId, t, (e) => ({ ...s6(e, {
				parentDeleted: !1,
				lastFetchedParentAt: a.updatedAt ?? e.lastFetchedParentAt
			}) })), !0;
		}
		return a.status === "not-found" && (ye(e.eventId, t, (e) => ({ ...s6(e, {
			parentMissing: !0,
			parentDeleted: !1,
			lastFetchedParentAt: a.updatedAt ?? e.lastFetchedParentAt
		}) })), !0);
	}
	async function rn(e, t, n, i = {}) {
		let a = n.parentEventId;
		if (!a) return;
		let o = ca(e.eventId, t), s = N.getRequestId(), c = N.createParentRequestToken(o);
		ye(e.eventId, t, (e) => ({ ...function(e, t) {
			return {
				...e,
				loadingParent: t.showInitialLoading,
				revalidatingParent: !t.showInitialLoading,
				visibleParent: e.visibleParent || t.showInitialLoading,
				parentError: null,
				parentMissing: !1,
				parentDeleted: !1,
				showParentLoadingIndicator: !1
			};
		}(e, { showInitialLoading: !!i.showInitialLoading }) })), i.showInitialLoading && it(e.eventId, t), await d6({
			isActive: () => s === N.getRequestId() && c === N.getParentRequestToken(o) && r(),
			cleanup: () => {
				c === N.getParentRequestToken(o) && (rt(o), N.deleteParentRequestToken(o, c));
			},
			onError: () => {
				{
					let n = {
						updateExpansion: (n) => ye(e.eventId, t, n),
						showInitialLoading: !!i.showInitialLoading,
						errorCode: "fetch_failed"
					};
					n.updateExpansion((e) => ({
						...e,
						loadingParent: !1,
						revalidatingParent: !1,
						visibleParent: e.visibleParent,
						parentError: n.showInitialLoading ? n.errorCode ?? "fetch_failed" : e.parentError,
						showParentLoadingIndicator: !1
					}));
				}
			},
			run: async ({ ensureActive: r }) => {
				let s = function(e, t, n) {
					let r = lr.buildContext(e, t, n);
					return r ? lr.toDescriptor(r, D) : null;
				}(e, t, n);
				if (!s) return;
				let c = await E.ensureTarget(s, {
					force: !0,
					background: !i.showInitialLoading
				});
				if (!(!r() || (rt(o), !c))) {
					if (c.status === "resolved" && c.event) {
						let r = P({
							event: c.event,
							relayHints: c.relayHints
						});
						if (!r || !me({
							child: n.event,
							parent: r
						}).valid) {
							en(e.eventId, t);
							return;
						}
					}
					await p6({
						status: c.status === "deleted" ? "deleted" : c.status === "not-found" ? "not-found" : c.status === "resolved" && c.event ? "resolved" : "failed",
						strategies: function(e) {
							return {
								deleted: () => {
									e.snapshot.authorPubkey && (e.hideEvent(e.snapshot.authorPubkey, e.parentEventId), e.markParentDeletedForEvent(e.parentEventId, e.snapshot.authorPubkey, { revealKnownParent: !0 })), e.setParentDeleted();
								},
								"not-found": () => {
									e.updateExpansion((t) => ({ ...s6(t, {
										revalidatingParent: !1,
										parentMissing: e.showInitialLoading ? !0 : t.parentMissing,
										parentDeleted: !1,
										lastFetchedParentAt: e.snapshot.updatedAt ?? Date.now()
									}) }));
								},
								resolved: () => {
									if (!e.snapshot.event) return;
									if (e.snapshot.authorPubkey && e.isDeletedEvent(e.snapshot.authorPubkey, e.parentEventId)) {
										e.setParentDeleted();
										return;
									}
									let t = e.upsertNode();
									e.upsertParentEdge(t.eventId, t.parentEventId), e.updateExpansion((t) => ({ ...s6(t, {
										revalidatingParent: !1,
										parentMissing: !1,
										parentDeleted: !1,
										lastFetchedParentAt: e.snapshot.updatedAt ?? Date.now()
									}) }));
								},
								failed: () => {
									e.updateExpansion((t) => ({
										...t,
										loadingParent: !1,
										revalidatingParent: !1,
										visibleParent: t.visibleParent,
										parentError: e.showInitialLoading ? e.snapshot.errorCode ?? "fetch_failed" : t.parentError,
										showParentLoadingIndicator: !1
									}));
								}
							};
						}({
							snapshot: c,
							parentEventId: a,
							showInitialLoading: !!i.showInitialLoading,
							updateExpansion: (n) => {
								ye(e.eventId, t, n);
							},
							hideEvent: ut,
							markParentDeletedForEvent: dt,
							setParentDeleted: () => {
								Tt(e.eventId, t);
							},
							isDeletedEvent: lt,
							upsertNode: () => F({
								event: c.event,
								relayUrls: c.relayHints,
								sources: ["fetched-parent"],
								profile: c.profile
							}),
							upsertParentEdge: be
						})
					});
				}
			}
		});
	}
	async function an(e, t, n = {}) {
		let r = t === e.eventId ? Se(e) : K(k)[t];
		if (!r?.parentEventId) return;
		let i = ve(e.eventId, t);
		await g6({
			loading: i.loadingParent,
			revalidating: i.revalidatingParent,
			onInFlight: () => {
				ye(e.eventId, t, (e) => ({
					...e,
					visibleParent: !0,
					showParentLoadingIndicator: !1
				}));
			},
			onLoadingInFlight: () => {
				it(e.eventId, t);
			},
			shouldHandleLoadedState: !n.force && i.loadedParent,
			handleLoadedState: async () => (i.parentDeleted ? Tt(e.eventId, t) : (ye(e.eventId, t, (e) => ({
				...e,
				visibleParent: !0,
				showParentLoadingIndicator: !1
			})), u6({
				hasVisibleData: await nn(e, t, r),
				lastFetchedAt: i.lastFetchedParentAt,
				ttlMs: E6
			}) && rn(e, t, r)), !0),
			prepareFreshLoadState: () => {
				ye(e.eventId, t, (e) => ({
					...e,
					visibleParent: !0,
					loadingParent: !0,
					parentError: null,
					parentMissing: !1,
					parentDeleted: !1,
					showParentLoadingIndicator: !1
				})), it(e.eventId, t);
			},
			displayCachedForFreshLoad: async () => ({
				displayedCached: await nn(e, t, r),
				lastFetchedAt: ve(e.eventId, t).lastFetchedParentAt
			}),
			force: !!n.force,
			ttlMs: E6,
			awaitWhenInitialLoading: !0,
			runRevalidate: ({ showInitialLoading: n }) => rn(e, t, r, { showInitialLoading: n })
		});
	}
	async function on(e, t = {}) {
		await an(e, e.eventId, t);
	}
	function cn(e, t) {
		rt(ca(e, t)), ye(e, t, (e) => ({
			...e,
			visibleParent: !1,
			showParentLoadingIndicator: !1
		}));
	}
	async function ln(e) {
		try {
			return {
				metadata: await m.get(e),
				readFailed: !1
			};
		} catch {
			return {
				metadata: null,
				readFailed: !0
			};
		}
	}
	async function dn(e, t) {
		let { metadata: n, readFailed: r } = await ln(e);
		return r ? null : n ? n.completeness === "complete" ? n.fetchedAt : null : r6(t);
	}
	async function fn(e, t, n, i = {}) {
		let a = await u.getDirectReplyRecords(t);
		yt(e.eventId, a.map((e) => st(e)), nt(e, n));
		let o = await St(a);
		if (!r() || o.length === 0) return !1;
		let s = await or(n, o, ["reply-db"], { resolveProfiles: !i.prefetchOnly });
		if (!r() || s.length === 0) return !1;
		if (!r()) return !0;
		let c = await dn(t, s);
		return r() && ye(e.eventId, t, (e) => ({ ...T3(e, {
			visibleChildren: !i.prefetchOnly || e.visibleChildren,
			lastFetchedChildrenAt: c
		}) })), !0;
	}
	async function pn(e, t, n, i = {}) {
		let a = ca(e.eventId, t), o = N.getRequestId(), l = N.createChildRequestToken(a), d = Date.now();
		ye(e.eventId, t, (e) => ({ ...w3(e, {
			showInitialLoading: !!i.showInitialLoading,
			prefetchOnly: !!i.prefetchOnly
		}) })), await d6({
			isActive: () => o === N.getRequestId() && N.getChildRequestToken(a) === l && r(),
			cleanup: () => {
				N.deleteChildrenFetchTask(a), N.deleteChildRequestToken(a), vn(e.eventId, t);
			},
			onError: function(e) {
				return (t) => {
					t instanceof C6 ? e.updateExpansion((e) => ({ ...E3(e, { nextError: e.childrenError }) })) : c6({
						...e,
						errorCode: "fetch_failed"
					});
				};
			}({
				updateExpansion: (n) => ye(e.eventId, t, n),
				showInitialLoading: !!i.showInitialLoading,
				prefetchOnly: !!i.prefetchOnly
			}),
			run: async ({ ensureActive: r }) => {
				var o, l;
				if (!r()) return;
				let p = s();
				if (!p) {
					ye(e.eventId, t, (e) => ({ ...E3(e, { nextError: i.showInitialLoading && !i.prefetchOnly ? "nostr_not_ready" : null }) }));
					return;
				}
				let h = sr(Et), g = v.fetchDirectReplies(p, {
					eventId: t,
					createdAt: n.event.created_at,
					relayHints: nt(e, n),
					parents: [gr({
						event: n.event,
						relayHints: nt(e, n)
					})].filter((e) => e !== null),
					relayConfig: c()
				});
				N.replaceChildrenFetchTask(a, g);
				let _ = await g.promise;
				if (N.deleteChildrenFetchTask(a), !r()) return;
				w6(_.status), yt(e.eventId, _.events.map((e) => e.event), [...nt(e, n), ..._.relayUrls]);
				let y = await Ct(_.events);
				_.events.length > 0 && await f.upsertChildInteractions({
					parentEventId: t,
					events: y,
					fetchedAt: _.status === "partial" ? null : _.fetchedAt,
					expectedChildGeneration: await h
				});
				let b = n6(await m.save({
					parentEventId: t,
					completeness: T6(_.status),
					fetchedAt: _.fetchedAt,
					requestStartedAt: d
				})), x = await St(await u.getDirectReplyRecords(t));
				r() && (x.length > 0 && await or(n, x, ["reply-db", "fetched-child"], { resolveProfiles: !i.prefetchOnly }), await p6({
					status: (o = {
						nextRecordsLength: x.length,
						resultEventsLength: _.events.length
					}).nextRecordsLength > 0 ? "resolved" : o.resultEventsLength > 0 ? "deleted" : "not-found",
					strategies: function(e) {
						let t = () => {
							e.updateExpansion((t) => ({ ...T3(t, {
								revalidatingChildren: !1,
								lastFetchedChildrenAt: e.fetchedAt
							}) })), e.prefetchOnly || e.prefetchChildReplyCounts();
						};
						return {
							resolved: t,
							"not-found": t,
							deleted: t
						};
					}({
						fetchedAt: b,
						prefetchOnly: !!i.prefetchOnly,
						updateExpansion: (n) => {
							ye(e.eventId, t, n);
						},
						prefetchChildReplyCounts: () => {
							wn(e, t);
						}
					})
				}), (l = {
					anchorEventId: e.eventId,
					nodeEventId: t,
					effectiveFetchedAt: b,
					replyCount: x.length
				}).effectiveFetchedAt !== null || l.replyCount > 0 || ye(l.anchorEventId, l.nodeEventId, (e) => ({
					...e,
					loadedChildren: !1,
					loadingChildren: !1,
					revalidatingChildren: !1,
					childrenError: null,
					lastFetchedChildrenAt: null
				})));
			}
		});
	}
	function mn(e, t) {
		ce.add(ca(e, t));
	}
	function hn(e, t) {
		ce.delete(ca(e, t));
	}
	function gn(e, t) {
		return ce.has(ca(e, t));
	}
	function vn(e, t) {
		le.delete(ca(e, t));
	}
	function yn(e, t) {
		return le.has(ca(e, t));
	}
	function bn(e, t) {
		if (!yn(e.eventId, t)) return;
		let n = ca(e.eventId, t);
		if (N.getChildRequestToken(n) !== void 0) return;
		let i = ve(e.eventId, t);
		vn(e.eventId, t), r() && i.visibleChildren && Sn(e, t, { force: !0 });
	}
	function xn(e, t) {
		return t === e.eventId ? Se(e) : K(k)[t];
	}
	async function Sn(e, t, n = {}) {
		let r = xn(e, t);
		if (!r || function(e, t, n) {
			let r = ca(e.eventId, t);
			return N.getChildRequestToken(r) === void 0 && !gn(e.eventId, t) ? !1 : (n || (function(e, t) {
				le.add(ca(e, t));
			}(e.eventId, t), ye(e.eventId, t, (e) => ({
				...e,
				visibleChildren: !0
			}))), !0);
		}(e, t, !!n.prefetchOnly)) return;
		let i = ve(e.eventId, t);
		await g6({
			loading: i.loadingChildren,
			revalidating: i.revalidatingChildren,
			onInFlight: n.prefetchOnly ? () => void 0 : () => {
				ye(e.eventId, t, (e) => ({
					...e,
					visibleChildren: !0
				}));
			},
			shouldHandleLoadedState: !n.force && i.loadedChildren,
			handleLoadedState: async () => {
				if (n.prefetchOnly) return !0;
				let a = at(t).length > 0;
				return ye(e.eventId, t, (e) => ({
					...e,
					visibleChildren: a
				})), a && wn(e, t), u6({
					hasVisibleData: !0,
					lastFetchedAt: i.lastFetchedChildrenAt,
					ttlMs: E6
				}) && pn(e, t, r), !0;
			},
			prepareFreshLoadState: () => void 0,
			displayCachedForFreshLoad: async () => ({
				displayedCached: await fn(e, t, r, n),
				lastFetchedAt: ve(e.eventId, t).lastFetchedChildrenAt
			}),
			force: !!n.force,
			ttlMs: E6,
			prefetchOnly: !!n.prefetchOnly,
			awaitWhenInitialLoading: !1,
			onSkipPrefetchReplyCounts: () => {
				wn(e, t);
			},
			runRevalidate: ({ showInitialLoading: i }) => pn(e, t, r, {
				prefetchOnly: n.prefetchOnly,
				showInitialLoading: i
			})
		});
	}
	async function Cn(e, t = {}) {
		await Sn(e, e.eventId, t);
	}
	async function wn(e, t) {
		let n = ca(e.eventId, t);
		if (!se.has(n)) {
			se.add(n);
			try {
				await En(e, t);
			} finally {
				se.delete(n);
			}
		}
	}
	async function En(e, t) {
		let n = Date.now(), i = N.getRequestId(), a = at(t).filter((t) => {
			let r = ve(e.eventId, t), i = typeof r.lastFetchedChildrenAt == "number" && n - r.lastFetchedChildrenAt < S6;
			return !r.loadedChildren && !r.loadingChildren && !r.revalidatingChildren && !i;
		});
		if (a.length === 0) return;
		for (let t of a) mn(e.eventId, t);
		let o = [];
		if (await Promise.all(a.map(async (t) => {
			try {
				if (!r()) {
					hn(e.eventId, t);
					return;
				}
				let n = await er(e, t), a = ve(e.eventId, t), s = typeof a.lastFetchedChildrenAt == "number" && Date.now() - a.lastFetchedChildrenAt < S6, c = !n || a.lastFetchedChildrenAt === null;
				c && i === N.getRequestId() && r() && gn(e.eventId, t) && N.getChildRequestToken(ca(e.eventId, t)) === void 0 && !a.loadingChildren && !a.revalidatingChildren && (!a.loadedChildren || a.lastFetchedChildrenAt === null) && !s ? o.push(t) : (hn(e.eventId, t), c ? bn(e, t) : vn(e.eventId, t));
			} catch {
				hn(e.eventId, t), bn(e, t);
			}
		})), o.sort((t, n) => Number(yn(e.eventId, n)) - Number(yn(e.eventId, t))), o.splice(v6).forEach((t) => {
			hn(e.eventId, t), bn(e, t);
		}), !r() || o.length === 0) {
			o.forEach((t) => {
				hn(e.eventId, t), bn(e, t);
			});
			return;
		}
		let s = ii(o, b6), c = 0, l = Math.min(y6, s.length), u = async () => {
			for (; r();) {
				let t = c;
				c += 1;
				let n = s[t];
				if (!n) return;
				await ar(e, n);
			}
		};
		try {
			await Promise.all(Array.from({ length: l }, () => u()));
		} finally {
			a.forEach((t) => hn(e.eventId, t));
		}
	}
	async function er(e, t) {
		let n = await u.getDirectReplyRecords(t), { metadata: i, readFailed: a } = await ln(t);
		if (!r()) return !1;
		let o = await St(n), s = K(k)[t];
		if (!r() || !s || o.length === 0 && !i) return !1;
		let c = await or(s, o, ["reply-db"], { resolveProfiles: !1 });
		if (!r() || c.length === 0 && !i) return !1;
		let l = a ? null : i ? i.completeness === "complete" ? i.fetchedAt : null : r6(c);
		return r() && ye(e.eventId, t, (e) => ({ ...T3(e, { lastFetchedChildrenAt: l }) })), !0;
	}
	function tr(e) {
		let t = function(e, t) {
			let n = (t) => {
				let n = e.nodesById[t];
				return n ? x3(e.deletedEventIdsByPubkey, n.authorPubkey, t) : !1;
			}, r = { ...e.nodesById }, i = { ...e.parentByChildId }, a = { ...e.childrenByParentId }, o = { ...e.expansionByAnchorNodeKey }, s = { ...e.reactionSummaryByParentId }, c = { ...e.reactionRecordsByParentId }, l = { ...e.reactionProfilesByPubkey }, u = { ...e.reactionReadModelByParentId }, d = !1, f = !1, p = !1, m = !1, h = /* @__PURE__ */ new Map(), _ = (e) => {
				let t = ga(r[e.eventId], e);
				return r[t.eventId] = t, d = !0, t;
			}, v = (e, t) => {
				t && (i[e] = t, f = !0);
			};
			for (let e of t.targetParentIds) {
				let n = t.anchorNodesByParentId.get(e);
				if (!n) continue;
				let r = _(n);
				v(r.eventId, r.parentEventId);
				let i = t.reactionRecordsByParentId.get(e) ?? [];
				s[e] = b3(i), c[e] = i;
			}
			for (let [e, n] of Object.entries(t.cachedReactionProfilesByPubkey)) l[e] = n;
			for (let n of t.targetParentIds) {
				if (!t.anchorNodesByParentId.get(n)) continue;
				let r = [], i = [];
				for (let a of t.directReplyRecordsByParentId.get(n) ?? []) {
					let t = st(a);
					if (x3(e.deletedEventIdsByPubkey, t.pubkey, t.id)) continue;
					let o = _(un({
						event: t,
						relayUrls: e6(a.relayUrls),
						sources: ["reply-db", "inbound-sync"]
					}));
					o.eventId !== n && (v(o.eventId, n), i.push(o.eventId), r.push(a));
				}
				h.set(n, i);
				let a = t.metadataByParentId.get(n) ?? null, s = t.metadataReadFailedParentIds.has(n);
				if (r.length === 0 && !a) continue;
				let c = t.postsByParentId.get(n);
				if (!c) continue;
				let l = ca(c.eventId, n), u = o[l] ?? ba();
				o[l] = a?.completeness === "partial" && r.length === 0 ? {
					...u,
					loadedChildren: !1,
					loadingChildren: !1,
					revalidatingChildren: !1,
					childrenError: null,
					lastFetchedChildrenAt: null
				} : T3(u, { lastFetchedChildrenAt: s ? null : a ? n6(a) : r6(r) }), m = !0;
			}
			for (let [e, t] of h) {
				let i = a[e] ?? [];
				a[e] = g(t6([...i, ...t]).filter((t) => t !== e && !n(t)), r), p = !0;
			}
			for (let [e, n] of t.knownNodeProfilesByPubkey) if (n) for (let [t, i] of Object.entries(r)) T(i.event) === e && (r[t] = ga(i, {
				...i,
				profile: n
			}), d = !0);
			for (let e of t.targetParentIds) u[e] = vs(c[e] ?? [], l);
			return {
				nodesById: d ? r : e.nodesById,
				parentByChildId: f ? i : e.parentByChildId,
				childrenByParentId: p ? a : e.childrenByParentId,
				expansionByAnchorNodeKey: m ? o : e.expansionByAnchorNodeKey,
				reactionSummaryByParentId: s,
				reactionRecordsByParentId: c,
				reactionProfilesByPubkey: l,
				reactionReadModelByParentId: u
			};
		}({
			nodesById: K(k),
			parentByChildId: K(A),
			childrenByParentId: K(te),
			expansionByAnchorNodeKey: K(ne),
			reactionSummaryByParentId: K(j),
			reactionRecordsByParentId: K(ue),
			reactionProfilesByPubkey: K(M),
			reactionReadModelByParentId: K(de),
			deletedEventIdsByPubkey: K(re)
		}, e);
		t.nodesById !== K(k) && L(k, t.nodesById), t.parentByChildId !== K(A) && L(A, t.parentByChildId), t.childrenByParentId !== K(te) && L(te, t.childrenByParentId), t.expansionByAnchorNodeKey !== K(ne) && L(ne, t.expansionByAnchorNodeKey), L(j, t.reactionSummaryByParentId), L(ue, t.reactionRecordsByParentId), L(M, t.reactionProfilesByPubkey), L(de, t.reactionReadModelByParentId);
	}
	async function rr(e, t, n = () => !0) {
		if (!r() || e.length === 0) return;
		let i = function(e, t) {
			let n = new Set(e.map((e) => e.eventId));
			return (t && t.length > 0 ? Array.from(new Set(t)) : Array.from(n)).filter((e) => n.has(e));
		}(e, t);
		if (i.length === 0) return;
		let a = N.getRequestId(), o = !!t?.length, s = new Map(e.map((e) => [e.eventId, e]));
		await f6({
			items: i,
			isActive: () => a === N.getRequestId() && r() && n(),
			run: async ({ ensureActive: e }) => {
				let t = i.flatMap((t) => {
					let n = s.get(t);
					if (!n || !e()) return [];
					let r = ca(n.eventId, t), i = ve(n.eventId, t);
					return !o && (oe.has(r) || i.loadedChildren || i.loadingChildren || i.revalidatingChildren) ? (oe.add(r), []) : (oe.add(r), [{
						parentEventId: t,
						post: n
					}]);
				});
				if (t.length === 0 || !e()) return;
				let n = t.map(({ parentEventId: e }) => e), r = f.getChildInteractionsForParents ? await f.getChildInteractionsForParents(n) : (await Promise.all(n.map(async (e) => {
					let [t, n] = await Promise.all([ys(e, d), u.getDirectReplyRecords(e)]);
					return [...t, ...n];
				}))).flat();
				if (!e()) return;
				let a = [], c = /* @__PURE__ */ new Set();
				try {
					a = m.getForParentEventIds ? await m.getForParentEventIds(n) : (await Promise.all(n.map((e) => ln(e)))).flatMap(({ metadata: e, readFailed: t }, r) => t ? (c.add(n[r]), []) : e ? [e] : []);
				} catch {
					for (let e of n) c.add(e);
				}
				if (!e()) return;
				let l = function(e, t) {
					let n = new Set(t), r = /* @__PURE__ */ new Map();
					for (let t of e) {
						if (!n.has(t.parentEventId)) continue;
						let e = r.get(t.parentEventId) ?? [];
						e.push(t), r.set(t.parentEventId, e);
					}
					for (let e of r.values()) e.sort((e, t) => e.createdAt === t.createdAt ? e.eventId.localeCompare(t.eventId) : e.createdAt - t.createdAt);
					return r;
				}(await St(r), n);
				if (!e()) return;
				let p = new Map(t.map(({ parentEventId: e, post: t }) => [e, xe(t)])), { reactionRecordsByParentId: h, directReplyRecordsByParentId: g, invalidDirectReplyRecordIds: _, reactionAuthorPubkeys: v, profileRelayUrlsByPubkey: y } = function(e) {
					let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), o = (e, t) => {
						a.set(e, e6([...a.get(e) ?? [], ...t]));
					};
					for (let a of e.parentEventIds) {
						let s = e.anchorNodesByParentId.get(a);
						if (!s) continue;
						let c = T(s.event);
						c && o(c, s.relayUrls);
						let l = [], u = [];
						for (let t of e.visibleRecordsByParentId.get(a) ?? []) t.kind === 7 ? (l.push(t), t.authorPubkey && (i.add(t.authorPubkey), l.length <= 100 && o(t.authorPubkey, s.relayUrls))) : [
							1,
							42,
							1111
						].includes(t.kind) && (i6({
							parentNode: s,
							record: t
						}) ? (u.push(t), o(t.authorPubkey, t.relayUrls)) : r.push(t.eventId));
						t.set(a, l), n.set(a, u);
					}
					return {
						reactionRecordsByParentId: t,
						directReplyRecordsByParentId: n,
						invalidDirectReplyRecordIds: r,
						reactionAuthorPubkeys: i,
						profileRelayUrlsByPubkey: a
					};
				}({
					parentEventIds: n,
					anchorNodesByParentId: p,
					visibleRecordsByParentId: l
				});
				if (_.length > 0 && (await oa(f, _), !e())) return;
				let b = v.size > 0 ? await tn.getProfiles(Array.from(v), { allowBackgroundRefresh: !1 }) : {};
				if (!e()) return;
				let x = /* @__PURE__ */ new Map();
				for (let [e, t] of y) x.set(e, S.ensureProfile(e, t));
				tr({
					postsByParentId: s,
					targetParentIds: n,
					anchorNodesByParentId: p,
					reactionRecordsByParentId: h,
					directReplyRecordsByParentId: g,
					metadataByParentId: new Map(a.map((e) => [e.parentEventId, e])),
					metadataReadFailedParentIds: c,
					cachedReactionProfilesByPubkey: b,
					knownNodeProfilesByPubkey: x
				});
			}
		});
	}
	async function ar(e, t) {
		let n = t.map((e) => K(k)[e]).filter((e) => !!e);
		if (n.length === 0) return;
		let i = N.getRequestId(), a = Date.now(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), d = !1, p = !1, h = `${e.eventId}:children-prefetch:${t.join(",")}`, g = () => d || i !== N.getRequestId() || !r() ? !1 : t.every((t) => gn(e.eventId, t) && N.getChildRequestToken(ca(e.eventId, t)) === o.get(t)), _ = (n) => {
			for (let r of t) c6({
				updateExpansion: (t) => ye(e.eventId, r, t),
				showInitialLoading: !1,
				prefetchOnly: !0,
				errorCode: n
			});
		};
		await f6({
			items: t,
			isActive: g,
			prepareItem: (t) => {
				let n = ca(e.eventId, t), r = N.createChildRequestToken(n);
				return o.set(t, r), ye(e.eventId, t, (e) => ({ ...w3(e, {
					showInitialLoading: !1,
					prefetchOnly: !0
				}) })), r;
			},
			completeBatch: (n) => {
				if (n && g()) for (let r of t) ye(e.eventId, r, (e) => ({ ...T3(e, {
					loadedChildren: n && a6({
						effectiveFetchedAt: l.get(r) ?? null,
						visibleChildCount: at(r).length
					}),
					revalidatingChildren: !1,
					lastFetchedChildrenAt: l.get(r) ?? null
				}) }));
			},
			cleanupItem: (t, n) => {
				let r = ca(e.eventId, t);
				N.getChildRequestToken(r) === n && N.deleteChildRequestToken(r), hn(e.eventId, t), p || d ? vn(e.eventId, t) : bn(e, t);
			},
			cleanup: () => {
				N.deleteChildrenFetchTask(h);
			},
			onError: () => {
				_("fetch_failed");
			},
			run: async ({ ensureActive: r }) => {
				var i;
				if (!r()) return;
				let o = s();
				if (!o) {
					_("nostr_not_ready");
					return;
				}
				let g = sr(Et), y = function(e, t) {
					return nl.sanitizeExternalRelayUrls([
						...t.flatMap((e) => {
							let t = wc(e.event);
							return [...e.relayUrls, ...t.relayHints];
						}),
						...e.relayHints,
						...e.acceptedRelays,
						...e.fetchedRelays ?? []
					], { limit: x6 });
				}(e, n), b = v.fetchDirectReplies(o, (i = {
					batchEventIds: t,
					batchNodes: n,
					relayHints: y,
					relayConfig: c()
				}, {
					eventId: i.batchEventIds[0] ?? "",
					eventIds: i.batchEventIds,
					createdAt: Math.min(...i.batchNodes.map((e) => e.event.created_at)),
					relayHints: i.relayHints,
					parents: i.batchNodes.map((e) => gr({
						event: e.event,
						relayHints: [...e.relayUrls, ...wc(e.event).relayHints]
					})).filter((e) => e !== null),
					relayConfig: i.relayConfig
				}));
				N.replaceChildrenFetchTask(h, b);
				let x = await b.promise;
				if (N.deleteChildrenFetchTask(h), !r()) return;
				if (x.status === "cancelled") {
					d = !0;
					for (let n of t) ye(e.eventId, n, (e) => ({ ...E3(e, { nextError: e.childrenError }) }));
					return;
				}
				w6(x.status);
				let S = function(e, t) {
					let n = new Set(t);
					return e.filter((e) => n.has(e.parentEventId) && e.event.id !== e.parentEventId);
				}(x.events, t);
				S.length > 0 && await yt(e.eventId, S.map((e) => e.event), [...y, ...x.relayUrls], `children-prefetch:${t.join(",")}`);
				let C = await Ct(S);
				if (!r()) return;
				let w = function(e) {
					let t = new Set(e.batchEventIds), n = /* @__PURE__ */ new Map(), r = new Map(e.directReplyItems.map((e) => [e.event.id, e.parentEventId]));
					for (let i of e.visibleItems) {
						let e = r.get(i.event.id);
						if (!e || !t.has(e)) continue;
						let a = n.get(e) ?? [];
						a.push(i), n.set(e, a);
					}
					return n;
				}({
					batchEventIds: t,
					directReplyItems: S,
					visibleItems: C
				});
				for (let e of t) {
					let t = w.get(e) ?? [];
					if (t.length > 0 && await f.upsertChildInteractions({
						parentEventId: e,
						events: t,
						fetchedAt: x.status === "partial" ? null : x.fetchedAt,
						expectedChildGeneration: await g
					}), !r()) return;
					let n = await m.save({
						parentEventId: e,
						completeness: T6(x.status),
						fetchedAt: x.fetchedAt,
						requestStartedAt: a
					});
					l.set(e, n6(n));
					let i = await St(await u.getDirectReplyRecords(e)), o = K(k)[e];
					o && await or(o, i, ["reply-db", "fetched-child"], { resolveProfiles: !1 });
				}
				r() && (p = !0);
			}
		});
	}
	async function or(e, t, n, r = {}) {
		let i = e.eventId, a = [], o = [], s = r.resolveProfiles !== !1;
		for (let r of t) {
			let t = st(r);
			if (!i6({
				parentNode: e,
				record: r
			})) {
				await f.deleteChildInteractionByEventId(r.eventId);
				continue;
			}
			if (lt(t.pubkey, t.id)) continue;
			let c = s ? await et({
				event: t,
				relayUrls: r.relayUrls,
				sources: n
			}) : F({
				event: t,
				relayUrls: e6(r.relayUrls),
				sources: n
			});
			s || Te(t, e6(r.relayUrls)), c.eventId !== i && (be(c.eventId, i), a.push(c.eventId), o.push(r));
		}
		return function(e, t) {
			let n = K(te)[e] ?? [], r = g(t6([...n, ...t]).filter((t) => t !== e && !function(e) {
				let t = K(k)[e];
				return t ? lt(t.authorPubkey, e) : !1;
			}(t)), K(k));
			L(te, {
				...K(te),
				[e]: r
			});
		}(i, a), o;
	}
	function cr(e, t) {
		vn(e, t), ye(e, t, (e) => ({
			...e,
			visibleChildren: !1
		}));
	}
	function ur() {
		he.forEach((e) => e.cancel()), he.clear(), L(fe, {}, !0), N.incrementRequestId(), E.invalidateScope(D), N.cancelAndClearFetchTasks(), N.clearChildRequestTokens(), N.clearParentRequestTokens(), ce.clear(), le.clear(), C && S.reset(), ae.clearAll(), L(ne, Object.fromEntries(Object.entries(K(ne)).map(([e, t]) => [e, {
			...t,
			loadingParent: !1,
			loadingChildren: !1,
			revalidatingParent: !1,
			revalidatingChildren: !1,
			showParentLoadingIndicator: !1
		}])));
	}
	function dr() {
		ur(), ee && E.reset(), N.incrementRequestId(), ge.clear(), L(k, {}), L(A, {}), L(te, {}), L(ne, {}), L(re, {}), L(j, {}), L(ue, {}), L(M, {}), L(de, {}), oe.clear(), se.clear();
	}
	return J(() => {
		r() && L(ie, E.getScopeRevision(D), !0);
	}), J(() => {
		if (r()) {
			K(ie);
			for (let e of Object.keys(K(ne))) {
				let [t, n] = e.split(":"), r = K(k)[n]?.parentEventId;
				if (!r) continue;
				let i = E.getTargetSnapshot(r);
				i?.status === "deleted" && (ve(t, n).parentDeleted || (i.authorPubkey && (ut(i.authorPubkey, r), dt(r, i.authorPubkey, { revealKnownParent: !0 })), Tt(t, n)));
			}
		}
	}), J(() => (o(), s(), () => {
		he.forEach((e) => e.cancel()), he.clear(), L(fe, {}, !0);
	})), J(() => {
		i() || ns(dr);
	}), J(() => {
		if (r()) return () => {
			ur();
		};
	}), rs(() => {
		E.invalidateScope(D), ur(), Ee(), ee && E.reset(), C && S.dispose();
	}), {
		getAnchorState: function(e) {
			let t = function(e, t) {
				return hs(e, t);
			}(ge.get(e.eventId), function(e) {
				K(ie);
				let t = tt(K(k)[e.eventId]) ?? xe(e), n = ve(e.eventId, e.eventId), r = o() ?? e.pubkeyHex, i = /* @__PURE__ */ new Set([e.eventId]), a = t.parentEventId, s = a ? tt(K(k)[a] ?? null) : null, c = s && !lt(s.authorPubkey, s.eventId) ? tb({
					childNode: t,
					parentNode: s
				}) : null, l = c && n.visibleParent ? ct(e.eventId, c.eventId, r, [e.eventId], -1, i) : null, u = ot(e.eventId, [e.eventId], i), d = new Set(u), f = function(e, t) {
					return (K(te)[e] ?? []).map((e) => tt(K(k)[e])).filter((e) => !!e).filter((e) => !lt(e.authorPubkey, e.eventId)).map((e) => ({
						event: e.event,
						profile: e.profile,
						relayUrls: [...e.relayUrls],
						isOwnReply: e.authorPubkey === t
					}));
				}(e.eventId, r).filter((e) => d.has(e.event.id)), p = u.length, m = n.visibleChildren && p > 0, h = m ? u.map((t) => ct(e.eventId, t, r, [e.eventId], 1, i)).filter((e) => e !== null) : [];
				return {
					relatedEventsStatus: K(fe)[e.eventId],
					anchorEventId: e.eventId,
					parentTargetId: a,
					parentNode: c,
					parentNodeState: l,
					parentExpansion: n,
					repliesActionState: {
						status: n.loadingChildren ? "loading" : n.childrenError ? "failed" : n.loadedChildren ? "loaded" : "unloaded",
						visible: m,
						replies: f,
						replyCount: p,
						error: n.childrenError
					},
					reactionSummary: function(e) {
						return K(j)[e] ?? v3;
					}(e.eventId),
					reactionReadModel: function(e) {
						return K(de)[e] ?? nc;
					}(e.eventId),
					replyItems: f,
					replyNodeStates: h
				};
			}(e));
			return ge.set(e.eventId, t), t;
		},
		refreshRelatedEvents: function(i, a = i.eventId) {
			let h = he.get(a);
			if (h) return h.promise;
			let g = xn(i, a), _ = s();
			if (!g || !_) return L(fe, {
				...K(fe),
				[a]: "failed"
			}, !0), Promise.resolve();
			let v = o(), y = N.getRequestId(), b = !1, x, S = () => !b && r() && v === o() && _ === s() && y === N.getRequestId();
			L(fe, {
				...K(fe),
				[a]: "loading"
			}, !0);
			let C = Date.now(), w = {
				cancel() {
					b = !0, x?.cancel();
				},
				promise: Promise.resolve()
			};
			return he.set(a, w), w.promise = (async () => {
				try {
					let r = await sr(Et), [o, s] = await Promise.all([u.getDirectReplyRecords(a), ys(a, d)]);
					if (!S()) return;
					x = n(_, {
						event: g.event,
						knownChildren: [...o, ...s].map((e) => ({
							event: st(e),
							relayUrls: e.relayUrls
						})),
						relayHints: nt(i, g),
						relayConfig: c()
					});
					let h = await x.promise;
					if (!S() || h.status === "cancelled" || (await p.upsertValidDeletionRequests({
						targetEvents: h.targets,
						deletionEvents: h.deletions,
						fetchedAt: h.fetchedAt
					}), !S()) || (await vt(h.targets), !S())) return;
					for (let e of h.targets) {
						let n = h.deletions.find((t) => O(t.event, e));
						if (n) {
							if (await l.markDeleted(e.id, n.event.id, n.event.created_at * 1e3), !S()) return;
							t?.(e.id, n.event.created_at * 1e3, n.event.id);
						}
					}
					let v = h.events.filter((e) => !lt(e.event.pubkey, e.event.id));
					if (v.length > 0 && await f.upsertChildInteractions({
						parentEventId: a,
						events: v,
						reactionTarget: {
							eventId: a,
							targetAuthorPubkey: g.event.pubkey,
							targetKind: g.event.kind
						},
						fetchedAt: h.repliesComplete ? h.fetchedAt : null,
						expectedChildGeneration: r
					}), !S() || (await m.save({
						parentEventId: a,
						completeness: h.repliesComplete ? "complete" : "partial",
						fetchedAt: h.fetchedAt,
						requestStartedAt: C
					}), !S()) || (await rr([{
						...i,
						id: a,
						eventId: a,
						pubkeyHex: g.event.pubkey,
						kind: g.event.kind,
						content: g.event.content,
						tags: g.event.tags,
						createdAt: g.event.created_at,
						postedAt: g.event.created_at * 1e3,
						rawEvent: g.event
					}], [a], S), !S())) return;
					let y = await St(await u.getDirectReplyRecords(a));
					if (!S() || (await or(g, y, ["reply-db"], { resolveProfiles: !1 }), !S())) return;
					ye(i.eventId, a, (e) => T3(e, {
						visibleChildren: !0,
						lastFetchedChildrenAt: h.repliesComplete ? h.fetchedAt : null
					})), L(fe, {
						...K(fe),
						[a]: h.status
					}, !0), e?.(h.status);
				} catch {
					S() && L(fe, {
						...K(fe),
						[a]: "failed"
					}, !0);
				} finally {
					he.get(a) === w && he.delete(a);
				}
			})(), w.promise;
		},
		toggleParent: async function(e) {
			ve(e.eventId, e.eventId).visibleParent ? function(e) {
				cn(e.eventId, e.eventId);
			}(e) : await on(e);
		},
		retryParent: function(e) {
			on(e, { force: !0 });
		},
		toggleNodeParent: async function(e, t) {
			ve(e.eventId, t).visibleParent ? cn(e.eventId, t) : await an(e, t);
		},
		retryNodeParent: function(e, t) {
			an(e, t, { force: !0 });
		},
		toggleChildren: function(e) {
			ve(e.eventId, e.eventId).visibleChildren ? function(e) {
				cr(e.eventId, e.eventId);
			}(e) : Cn(e);
		},
		retryChildren: function(e) {
			Cn(e, { force: !0 });
		},
		toggleNodeChildren: function(e, t) {
			ve(e.eventId, t).visibleChildren ? cr(e.eventId, t) : Sn(e, t);
		},
		retryNodeChildren: function(e, t) {
			Sn(e, t, { force: !0 });
		},
		recordPostedReply: async function(e, t = []) {
			if (!e?.id || ![
				1,
				42,
				1111
			].includes(e.kind)) return !0;
			let n = wc(e), i = n.parentId;
			if (!i) return !0;
			let a = t.find((e) => e.eventId === i) ?? null, o = Object.keys(K(ne)).filter((e) => e.endsWith(`:${i}`));
			if (!a && o.length === 0) return !1;
			let s = E.getTargetSnapshot(i), c = a ? K(k)[i] ?? un({
				event: pa(a),
				relayUrls: e6([
					...a.relayHints,
					...a.acceptedRelays,
					...a.fetchedRelays ?? []
				]),
				sources: ["history-record"]
			}) : K(k)[i] ?? (s?.status === "resolved" && s.event ? un({
				event: s.event,
				relayUrls: s.relayHints,
				sources: ["fetched-parent"]
			}) : null);
			if (!c) return !1;
			let l = P({
				event: c.event,
				relayHints: c.relayUrls
			});
			if (!l || !me({
				child: e,
				parent: l
			}).valid) return !1;
			let d = await sr(Et);
			if ((await xt([e])).length === 0) return !1;
			await f.upsertChildInteractions({
				parentEventId: i,
				expectedChildGeneration: d,
				events: [{
					event: e,
					relayUrls: n.relayHints
				}]
			});
			let p = await St(await u.getDirectReplyRecords(i));
			if (!r()) return !1;
			await or(c, p, ["reply-db", "posted-reply"]);
			let m = (e, t) => {
				ye(e, t, (e) => ({
					...e,
					loadedChildren: !0,
					loadingChildren: !1,
					childrenError: null
				}));
			};
			a && m(a.eventId, a.eventId);
			for (let e of o) {
				let t = e.indexOf(":");
				t < 0 || m(e.slice(0, t), e.slice(t + 1));
			}
			return !0;
		},
		recordDeletedEvent: async function(e) {
			e.eventId && e.authorPubkey && (function(e) {
				for (let t of le) t.endsWith(`:${e}`) && le.delete(t);
			}(e.eventId), ut(e.authorPubkey, e.eventId), mt(e.eventId), dt(e.eventId, e.authorPubkey, { revealKnownParent: !0 }), e.deletionEvent && await p.upsertValidDeletionRequests({
				targetEvents: [{
					id: e.eventId,
					pubkey: e.authorPubkey,
					kind: 1,
					content: "",
					tags: [],
					created_at: e.deletionEvent.created_at,
					sig: ""
				}],
				deletionEvents: [{
					event: e.deletionEvent,
					...e.deletionEventAttestation ? { attestation: e.deletionEventAttestation } : {}
				}],
				fetchedAt: Date.now()
			}), await f.deleteChildInteractionByEventId(e.eventId));
		},
		loadCachedChildInteractionStateForPosts: rr,
		cancelCurrentGraphFetches: ur,
		resetState: dr
	};
}
function rb(e) {
	return !!e && typeof e.use == "function";
}
function ib({ getShow: e, getPubkeyHex: t, getRxNostr: n, getRelayConfig: r, getPosts: i, onSavedInboundInteractions: a = () => void 0, reconcileDirectReplyCandidates: o }) {
	let s = lo({
		status: "idle",
		activePubkeyHex: null,
		hasStartedInitialDialogBootstrap: !1
	}), c = null, l = 0;
	function u() {
		l += 1, c?.cancel(), c = null, s.status = "idle";
	}
	async function d(d) {
		let f = t(), p = n(), m = l;
		if (!e() || !f || !rb(p) || i().length === 0) return;
		if (d === "dialog-open-refresh") {
			let e = await yr.get(f);
			if (typeof e?.lastDialogRefreshAt == "number" && Date.now() - e.lastDialogRefreshAt < 6e4) return;
		}
		if (!(e() && m === l && t() === f && n() === p)) return;
		u();
		let h = ++l;
		s.status = "syncing";
		let g = d === "dialog-open-refresh" ? S.runInbound(p, {
			ownerPubkeyHex: f,
			relayConfig: r(),
			reason: d,
			reconcileDirectReplyCandidates: o
		}) : {
			...ve.syncRecent(p, {
				ownerPubkeyHex: f,
				relayConfig: r(),
				reason: d,
				reconcileDirectReplyCandidates: o
			}),
			joinedExisting: !1
		};
		c = g;
		let _ = await g.promise;
		h === l && c === g && e() && t() === f && (c = null, s.status = "idle", g.joinedExisting || _.status === "cancelled" || _.changedParentEventIds.length === 0 || (await a(_.changedParentEventIds), h === l && e() && t() === f && n() === p && mi({
			source: "dialog-inbound-sync",
			parentEventIds: _.changedParentEventIds,
			rxNostr: p,
			relayConfig: r(),
			isActive: () => e() && h === l && t() === f && n() === p
		}).then((r) => {
			if (!(r.status === "cancelled" || r.deletedReactionEventIds.length === 0 && r.deletedReplyEventIds.length === 0 || h !== l || !e() || t() !== f || n() !== p)) return Promise.resolve(a(_.changedParentEventIds)).catch(() => void 0);
		}).catch(() => void 0)));
	}
	async function f() {
		let r = t();
		if (!r) return;
		let i = l, a = n(), o = await yr.get(r);
		i === l && e() && t() === r && n() === a && await d(o?.lastSyncedAt ? "dialog-open-refresh" : "initial-dialog-bootstrap");
	}
	return J(() => {
		let e = t() ?? null;
		e !== s.activePubkeyHex && (u(), s.activePubkeyHex = e, s.hasStartedInitialDialogBootstrap = !1);
	}), J(() => {
		e() ? t() && rb(n()) && i().length !== 0 && (s.hasStartedInitialDialogBootstrap || (s.hasStartedInitialDialogBootstrap = !0, f())) : (u(), s.hasStartedInitialDialogBootstrap = !1);
	}), {
		state: s,
		cancelCurrentSync: u,
		runSync: d
	};
}
var ab = {
	status: "valid",
	ruleVersion: 1
}, ob = {
	status: "invalid",
	ruleVersion: 1
};
function sb(e) {
	return e?.status === "valid" && e.ruleVersion === 1;
}
function cb(e) {
	if (Cc(e)) try {
		return `nostr:${se(e)}\0${e.id}\0${e.sig}`;
	} catch {}
	try {
		return `raw:${JSON.stringify(e)}`;
	} catch {
		return "raw:unserializable";
	}
}
function lb(e) {
	if (!Cc(e)) return { ...ob };
	try {
		let t = bc(e);
		return el(t) && se(t) === t.id && Ec(t) ? { ...ab } : { ...ob };
	} catch {
		return { ...ob };
	}
}
async function ub(e, t) {
	for (let { id: n, fingerprint: r, verification: i } of e) {
		let e = await t.get(n);
		e && cb(e.rawEvent) === r && await t.update(n, { rawEventVerification: i });
	}
}
async function db(e, t, n, r) {
	let i = [...e.map((e) => ({
		type: "post",
		record: e
	})), ...t.map((e) => ({
		type: "deletion",
		record: e
	}))].filter((e) => {
		var t;
		return (t = e.record.rawEventVerification)?.ruleVersion !== 1 || t.status !== "valid" && t.status !== "invalid";
	}), a = i.length;
	if (a === 0) return;
	let o = 0, s = /* @__PURE__ */ new Map(), c = [], l = [];
	async function u() {
		if (c.length > 0) {
			let e = c.splice(0);
			await (n.transaction?.post ?? (async (e) => e()))(() => ub(e, n.post));
		}
		if (l.length > 0) {
			let e = l.splice(0);
			await (n.transaction?.deletion ?? (async (e) => e()))(() => ub(e, n.deletion));
		}
	}
	r?.({
		phase: "verifying",
		processed: o,
		total: a
	});
	for (let e of i) {
		let t = cb(e.record.rawEvent), n = s.get(t) ?? lb(e.record.rawEvent);
		s.set(t, n), e.record.rawEventVerification = n;
		let i = {
			id: e.record.id,
			fingerprint: t,
			verification: n
		};
		e.type === "post" ? c.push(i) : l.push(i), (o += 1) % 100 == 0 && (await u(), r?.({
			phase: "verifying",
			processed: o,
			total: a
		}));
	}
	await u(), r?.({
		phase: "verifying",
		processed: a,
		total: a
	});
}
function fb(e, t) {
	if (!Cc(e) || e.kind !== t) return !1;
	try {
		return el(e) && se(e) === e.id;
	} catch {
		return !1;
	}
}
function pb(e, t) {
	return e.created_at === t.created_at ? e.id === t.id ? 0 : e.id < t.id ? -1 : 1 : e.created_at - t.created_at;
}
function mb(e) {
	return e.rawEvent !== null && e.rawEvent !== void 0;
}
function hb(e, t, n) {
	return !sb(e.rawEventVerification) || !fb(t, 5) || t.pubkey !== n || e.targetAuthorPubkey !== n || e.deletionEventPubkey !== n || t.id !== e.deletionEventId ? !1 : Se(t).includes(e.targetEventId);
}
async function gb(e, t, n, r = {}) {
	let i = {
		exportedEventCount: 0,
		exportedPostEventCount: 0,
		exportedDeletionEventCount: 0,
		exportedPayloadEventCount: 0,
		skippedPostCount: 0,
		missingDeletionRawEventCount: 0,
		invalidDeletionRawEventCount: 0,
		missingPayloadEventCount: 0,
		isPartial: !1
	}, a = [], o = [], s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = t.filter((t) => t.pubkeyHex === e), f = n.filter((t) => t.targetAuthorPubkey === e), p = new Map((r.sensitivePayloadRecords ?? []).filter((t) => t.pubkeyHex === e && t.deletedAt === void 0).map((e) => [e.id, e])), m = /* @__PURE__ */ new Set();
	for (let e of u) {
		if (!ma(e.kind)) continue;
		if (!sb(e.rawEventVerification) || !vc(e.rawEvent, e) || !fb(e.rawEvent, e.kind)) {
			i.skippedPostCount += 1;
			continue;
		}
		a.push(bc(e.rawEvent)), s.add(e.eventId), i.exportedPostEventCount += 1;
		let t = e.rawEvent, n = tt(t);
		if (!n) continue;
		let r = p.get(n.eventId)?.rawEvent;
		!r || !d(t, r, n.eventId) ? i.missingPayloadEventCount += 1 : m.has(r.id) || (m.add(r.id), a.push(bc(r)), i.exportedPayloadEventCount += 1);
	}
	let h = /* @__PURE__ */ new Map();
	for (let e of f) {
		let t = h.get(e.deletionEventId) ?? [];
		t.push(e), h.set(e.deletionEventId, t);
	}
	for (let t of h.values()) {
		let n = t.find((t) => hb(t, t.rawEvent, e));
		if (n) {
			let e = bc(n.rawEvent);
			o.push(e);
			for (let t of Se(e)) c.add(t);
			i.exportedDeletionEventCount += 1;
		} else {
			for (let e of t) l.add(e.targetEventId);
			t.every((e) => !mb(e)) ? i.missingDeletionRawEventCount += 1 : i.invalidDeletionRawEventCount += 1;
		}
	}
	let g = /* @__PURE__ */ new Set();
	for (let e of u) ma(e.kind) && e.deletedAt !== void 0 && s.has(e.eventId) && !c.has(e.eventId) && !l.has(e.eventId) && g.add(e.eventId);
	i.missingDeletionRawEventCount += g.size, a.sort(pb), o.sort(pb);
	let _ = [...a, ...o];
	return i.exportedEventCount = _.length, i.isPartial = i.skippedPostCount > 0 || i.missingDeletionRawEventCount > 0 || i.invalidDeletionRawEventCount > 0 || i.missingPayloadEventCount > 0, r.onProgress?.({ phase: "creating" }), {
		result: i,
		...function(e, t) {
			if (e.length === 0) return {
				blob: new Blob([], { type: "application/x-ndjson;charset=utf-8" }),
				...t ? { jsonl: "" } : {}
			};
			let n = [], r = "";
			for (let t of e) {
				let e = `${JSON.stringify(t)}
`;
				r.length > 0 && r.length + e.length > 1048576 && (n.push(r), r = ""), r += e;
			}
			return r.length > 0 && n.push(r), {
				blob: new Blob(n, { type: "application/x-ndjson;charset=utf-8" }),
				...t ? { jsonl: n.join("") } : {}
			};
		}(_, r.includeJsonl === !0)
	};
}
async function _b(e) {
	let t = e.postRecords.filter((t) => t.pubkeyHex === e.pubkeyHex), n = e.deletionRecords.filter((t) => t.targetAuthorPubkey === e.pubkeyHex);
	return await db(t, n, e.verificationStores ?? function(e, t) {
		let n = (e) => ({
			get: async (t) => e.find((e) => e.id === t),
			update: async (t, n) => {
				let r = e.find((e) => e.id === t);
				r && Object.assign(r, n);
			}
		});
		return {
			post: n(e),
			deletion: n(t)
		};
	}(t, n), e.onProgress), gb(e.pubkeyHex, t, n, e);
}
function vb() {
	return {
		jsonl: "",
		exportedEventCount: 0,
		exportedPostEventCount: 0,
		exportedDeletionEventCount: 0,
		skippedPostCount: 0,
		missingDeletionRawEventCount: 0,
		invalidDeletionRawEventCount: 0,
		exportedPayloadEventCount: 0,
		missingPayloadEventCount: 0,
		isPartial: !1
	};
}
var yb = new class {
	postHistoryRepository;
	deletionRequestsRepository;
	workerFactory;
	sensitivePayloadRepository;
	constructor(e = {}) {
		this.postHistoryRepository = e.postHistoryRepository ?? ni, this.deletionRequestsRepository = e.deletionRequestsRepository ?? Tn, this.workerFactory = e.workerFactory ?? (() => new Worker(new URL(
			/* @vite-ignore */
			new URL("postHistoryJsonlExportWorker-Ci-2vrWL.js", import.meta.url).href,
			"" + import.meta.url
		), { type: "module" })), this.sensitivePayloadRepository = e.sensitivePayloadRepository ?? _i;
	}
	exportForPubkeyInWorker(e, t = {}) {
		if (!e) {
			let { jsonl: e, ...t } = vb();
			return Promise.resolve({
				result: t,
				blob: new Blob([], { type: "application/x-ndjson;charset=utf-8" })
			});
		}
		return new Promise((n, r) => {
			let i = this.workerFactory(), a = !1, o = () => {
				i.onmessage = null, i.onerror = null, t.signal?.removeEventListener("abort", c), i.terminate();
			}, s = (e) => {
				a || (a = !0, o(), r(e));
			}, c = () => s(new DOMException("Export aborted", "AbortError"));
			t.signal?.aborted ? c() : (t.signal?.addEventListener("abort", c, { once: !0 }), i.onmessage = (e) => {
				let r = e.data;
				if (r.type === "progress") t.onProgress?.(r.progress);
				else if (r.type === "error") s(Error(r.message));
				else if (r.type === "complete") {
					if (a) return;
					a = !0, o(), n({
						result: r.result,
						blob: r.blob
					});
				}
			}, i.onerror = () => s(/* @__PURE__ */ Error("post_history_export_worker_failed")), i.postMessage({
				type: "export",
				pubkeyHex: e
			}));
		});
	}
	async exportForPubkey(e) {
		if (!e) return vb();
		let [t, n, r] = await Promise.all([
			this.postHistoryRepository.getAll({ pubkeyHex: e }),
			this.deletionRequestsRepository.getAllForTargetAuthorPubkey(e),
			this.sensitivePayloadRepository.getAllForPubkey(e)
		]), i = await _b({
			pubkeyHex: e,
			postRecords: t,
			deletionRecords: n,
			sensitivePayloadRecords: r,
			includeJsonl: !0
		});
		return {
			...i.result,
			jsonl: i.jsonl ?? ""
		};
	}
}(), bb = 5e3;
function xb() {
	let e = /* @__PURE__ */ new Date();
	return [
		String(e.getFullYear()).padStart(4, "0"),
		String(e.getMonth() + 1).padStart(2, "0"),
		String(e.getDate()).padStart(2, "0")
	].join("-");
}
var Sb = W("<div> </div>"), Cb = W("<p role=\"status\"> </p>"), wb = W("<h3 class=\"post-history-current-month-heading svelte-9hvdbo\"><span class=\"post-history-current-month svelte-9hvdbo\"> </span></h3>"), Tb = W("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div>"), Eb = W("<div class=\"repair-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div>"), e8 = W("<div class=\"search-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div>"), t8 = W("<div class=\"more-icon svg-icon\"></div>"), n8 = W("<div class=\"post-history-menu-summary\" role=\"presentation\"><span class=\"post-history-summary-line post-history-summary-count svelte-9hvdbo\"> </span></div> <!>", 1), r8 = W("<div class=\"return-to-latest-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), i8 = W("<div class=\"jump-to-oldest-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), a8 = W("<div class=\"export-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), o8 = W("<div class=\"import-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div> <span> </span>", 1), s8 = W("<div class=\"trash-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), c8 = W("<div class=\"post-history-menu-body\"><!> <!> <!> <!> <!> <!> <!> <!> <!></div>"), l8 = W("<!> <!>", 1), u8 = W("<div class=\"search-icon svg-icon svelte-9hvdbo\"></div>"), d8 = W("<div class=\"xmark-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div>"), f8 = W("<div class=\"post-history-search-row svelte-9hvdbo\"><div><div class=\"post-history-search-leading svelte-9hvdbo\" aria-hidden=\"true\"><!></div> <input class=\"post-history-search-input svelte-9hvdbo\" type=\"search\"/></div> <!></div>"), p8 = W("<div class=\"post-history-list-loading svelte-9hvdbo\" aria-hidden=\"true\"><!></div>"), m8 = W("<span class=\"empty-history-icon svg-icon svelte-9hvdbo\"></span>"), h8 = W("<div class=\"empty-message svelte-9hvdbo\"> </div>"), g8 = W("<div class=\"empty-state svelte-9hvdbo\"><!></div>"), _8 = W("<div class=\"keyboard-arrow-up-icon svg-icon\" aria-hidden=\"true\"></div> ", 1), v8 = W("<div class=\"post-history-nav-row post-history-nav-row-top svelte-9hvdbo\"><!></div>"), y8 = W("<div class=\"post-history-auto-load-sentinel post-history-auto-load-newer-sentinel svelte-9hvdbo\"><!></div>"), b8 = W("<div aria-hidden=\"true\"><!></div>"), x8 = W("<!> <!> <div class=\"post-history-thread-anchor-post svelte-9hvdbo\"><div class=\"post-preview-body svelte-9hvdbo\"><!></div> <!></div>", 1), S8 = W("<li><div class=\"post-history-main svelte-9hvdbo\"><div class=\"post-preview svelte-9hvdbo\"><!></div></div></li>"), C8 = W("<div class=\"post-history-auto-load-sentinel svelte-9hvdbo\"><!></div>"), w8 = W("<div class=\"post-history-auto-load-slot svelte-9hvdbo\" aria-hidden=\"true\"><!></div>"), T8 = W("<div class=\"post-history-sparse-state svelte-9hvdbo\" role=\"status\"><p class=\"svelte-9hvdbo\"> </p> <p class=\"svelte-9hvdbo\"> </p></div>"), E8 = W("<div class=\"cloud-download-icon svg-icon\" aria-hidden=\"true\"></div> ", 1), ex = W("<div class=\"keyboard-arrow-down-icon svg-icon\" aria-hidden=\"true\"></div> ", 1), tx = W("<div class=\"post-history-saved-boundary svelte-9hvdbo\" role=\"status\"><div class=\"post-history-saved-boundary-actions svelte-9hvdbo\"><!> <!></div></div>"), nx = W("<div class=\"post-history-auto-load-slot svelte-9hvdbo\" aria-hidden=\"true\"><!></div> <div class=\"post-history-search-bottom-spacer svelte-9hvdbo\" aria-hidden=\"true\"></div>", 1), rx = W("<div class=\"post-history-nav-row post-history-nav-row-bottom svelte-9hvdbo\"><!></div>"), ix = W("<div class=\"post-history-auto-relay-fetch-status svelte-9hvdbo\" role=\"status\"><!></div>"), ax = W("<div class=\"post-history-exhausted-state svelte-9hvdbo\"><!></div>"), ox = W("<div class=\"post-history-search-bottom-spacer svelte-9hvdbo\" aria-hidden=\"true\"></div>"), sx = W("<!> <!> <ul class=\"post-history-list svelte-9hvdbo\"></ul> <!> <!> <!>", 1), cx = W("<div class=\"post-history-nav-row post-history-sync-footer svelte-9hvdbo\" role=\"status\"><!></div>"), lx = W("<div class=\"vertical-align-top-icon svg-icon\" aria-hidden=\"true\"></div>"), ux = W("<div><!></div>"), dx = W("<div class=\"post-history-latest-row svelte-9hvdbo\"><!> <!></div>"), fx = W("<div class=\"delete-confirm-body svelte-9hvdbo\"><p class=\"delete-confirm-description svelte-9hvdbo\"> </p> <p class=\"delete-confirm-warning svelte-9hvdbo\"> </p></div>"), px = W("<div class=\"delete-confirm-body svelte-9hvdbo\"><p class=\"delete-confirm-description svelte-9hvdbo\"> </p></div>"), mx = W("<div class=\"post-history-tab-content svelte-9hvdbo\"><!> <!> <div class=\"post-history-heading svelte-9hvdbo\"><div class=\"post-history-heading-main svelte-9hvdbo\"><!> <!></div> <div class=\"post-history-heading-actions svelte-9hvdbo\"><!> <!> <!> <!></div></div> <!> <!> <div><!> <!></div> <!> <!> <!> <!> <!></div> <!> <!> <!> <!> <!> <!> <!>", 1), hx = {
	hash: "svelte-9hvdbo",
	code: ".post-history-tab-content.svelte-9hvdbo {position:relative;display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden;width:100%;}.post-history-heading.svelte-9hvdbo {display:flex;align-items:stretch;justify-content:space-between;width:100%;height:48px;min-height:48px;flex:0 0 48px;overflow:hidden;padding:0;border-bottom:1px solid var(--border-hr);}.post-history-heading-main.svelte-9hvdbo {display:flex;align-items:center;flex:1 1 auto;min-width:0;align-self:stretch;gap:4px;}.post-history-current-month-heading.svelte-9hvdbo {display:flex;align-items:center;flex:0 1 auto;min-width:0;height:100%;margin:0;}.post-history-current-month.svelte-9hvdbo {display:block;color:var(--text-light);font-size:1.75rem;line-height:1.05;font-weight:600;letter-spacing:-0.04em;min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-left:12px;}.post-history-heading-action-button {width:50px;height:50px;min-width:50px;min-height:50px;flex:0 0 50px;padding:0;border:0;color:var(--text-muted);background-color:var(--dialog-bg);--btn-bg: var(--dialog-bg);}.post-history-heading-action-button .svg-icon {width:22px;height:22px;background-color:currentColor;--svg: currentColor;}\n            .post-history-heading-refetch-button .svg-icon,\n            .post-history-heading-search-button .svg-icon\n         {width:24px;height:24px;}.post-history-heading-calendar-button .calendar-icon {mask-image:var(--ehagaki-icon-63616c656e6461725f746f6461795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-heading-refetch-button:disabled:not(.loading) {opacity:0.45;}.post-history-heading-actions.svelte-9hvdbo {display:flex;align-items:center;justify-content:flex-end;align-self:stretch;flex:0 0 auto;min-width:0;gap:0;white-space:nowrap;}.post-history-action-button {color:var(--btn-post-preview-action);}.post-history-action-button .svg-icon {--svg: currentColor;}.post-history-menu-summary {padding:8px 12px 4px;color:var(--text-muted);font-size:0.875rem;line-height:1.35;user-select:text;}.post-history-summary-line.svelte-9hvdbo {overflow-wrap:anywhere;}.post-history-summary-count.svelte-9hvdbo {flex:0 0 auto;white-space:nowrap;text-align:end;}.post-history-repair-button {white-space:nowrap;padding:6px 10px;font-size:0.82rem;}.post-history-search-row.svelte-9hvdbo {display:flex;align-items:center;width:100%;}.post-history-search-input-wrapper.svelte-9hvdbo {position:relative;flex:1 1 auto;min-width:0;border:1px solid var(--border-soft);background:var(--background);color:var(--text);font:inherit;border-bottom:1px solid var(--border-hr);}.post-history-search-leading.svelte-9hvdbo {display:flex;position:absolute;inset:0 auto 0 0;width:40px;align-items:center;justify-content:center;color:var(--text-muted);pointer-events:none;}.post-history-search-leading .search-icon,\n    .post-history-search-leading .inline-spinner {width:24px;height:24px;}.post-history-search-leading .loading-placeholder {width:24px;height:24px;flex:0 0 24px;}.post-history-search-active.svelte-9hvdbo {border-bottom-color:color-mix(\n            in srgb,\n            var(--theme),\n            var(--border-hr) 55%\n        );}.post-history-search-input.svelte-9hvdbo {display:block;width:100%;min-width:0;padding:10px 12px 10px 40px;border:0;background:transparent;color:inherit;font:inherit;}.post-history-search-close.square {flex:0 0 auto;min-height:40px;aspect-ratio:1;padding:0;background:var(--btn-bg);.svg-icon {width:28px;height:28px;}}.post-history-search-input.svelte-9hvdbo::placeholder {color:var(--text-muted);}.post-history-nav-row.svelte-9hvdbo {display:flex;justify-content:center;width:100%;padding:8px 16px;}.post-history-nav-row-top.svelte-9hvdbo {padding-bottom:0;}.post-history-nav-row-bottom.svelte-9hvdbo {padding-top:0;}.post-history-search-bottom-spacer.svelte-9hvdbo {\n        /* Clear the 50px return-to-latest button and its 12px bottom inset. */height:62px;}.post-history-auto-load-sentinel.svelte-9hvdbo {display:grid;width:100%;min-height:24px;place-items:center;}.post-history-auto-load-slot.svelte-9hvdbo {display:grid;height:24px;min-height:24px;place-items:center;}.post-history-auto-load-newer-slot.svelte-9hvdbo:not(.post-history-auto-load-newer-slot-reserved) {height:0;min-height:0;}.post-history-nav-button.primary {opacity:1;}.post-history-nav-button:not(.primary) {min-height:50px;white-space:nowrap;gap:4px;}.post-history-exhausted-state.svelte-9hvdbo {display:flex;flex-direction:column;gap:10px;align-items:center;padding:0 16px 8px 16px;}\n\n    /* Match the button height so switching to manual fetch does not shift rows. */.post-history-auto-relay-fetch-status.svelte-9hvdbo {display:flex;align-items:center;justify-content:center;min-height:50px;max-width:100%;}.post-history-latest-row.svelte-9hvdbo {position:absolute;inset:auto auto 12px 50%;translate:-50% 0;width:auto;margin:0;padding:0;z-index:3;\n\n        /* Out of the flow, so return-to-latest stays centered while this shows. */.post-history-collapse-beside:where(.svelte-9hvdbo) {position:absolute;inset:0 auto auto calc(100% + 8px);}.post-history-latest-button {width:50px;height:50px;min-width:50px;min-height:50px;padding:0;backdrop-filter:blur(1px);background-color:color-mix(\n                in srgb,\n                color-mix(in srgb, var(--theme) 22%, var(--dialog-bg)) 75%,\n                transparent\n            );.vertical-align-top-icon {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f746f705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;opacity:0.8;}}}.post-history-container.svelte-9hvdbo {flex:1 1 auto;min-height:0;width:100%;overflow-y:auto;}\n\n    /* The 50px return-to-latest button and its 12px offset, plus a gap: the last controls scroll clear of it. */.post-history-container.post-history-latest-reserved.svelte-9hvdbo:not(:has(.post-history-search-bottom-spacer)) {padding-bottom:70px;}.post-history-container.post-history-auto-load-enabled.svelte-9hvdbo {overflow-anchor:none;}.empty-state.svelte-9hvdbo {display:grid;gap:8px;min-height:100px;align-content:center;}.post-history-list-loading.svelte-9hvdbo {display:grid;min-height:100px;place-items:center;}.empty-message.svelte-9hvdbo {font-size:1rem;}.empty-history-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-686973746f72795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.status-loading-placeholder {justify-content:flex-end;width:auto;max-width:min(38vw, 240px);min-width:0;overflow:hidden;flex:0 1 auto;white-space:nowrap;column-gap:0;color:var(--text-muted);font-size:0.8rem;line-height:1.3;height:auto;}.post-history-heading-status-placeholder {color:var(--svg);}.status-loading-placeholder .loader-container {.square {background:currentColor;}}.status-loading-placeholder .placeholder-text {color:inherit;font-size:inherit;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.status-error {color:var(--danger);}.post-history-heading-status-placeholder.status-error {color:var(--svg);}.status-loading-placeholder.status-error .square {background-color:var(--danger);}.post-history-list.svelte-9hvdbo {width:100%;margin:0;padding:0;list-style:none;}.post-history-item.svelte-9hvdbo {display:flex;align-items:center;border-bottom:1px solid var(--border-hr-light);padding:6px;}.post-history-item.svelte-9hvdbo:last-child {border-bottom:none;}.post-history-item-focused.svelte-9hvdbo {\n        /* Opaque, so the footer can reuse it as the surface its buttons and badges cut out of. */--post-history-focused-bg: color-mix(in srgb, var(--theme) 14%, var(--dialog-bg));background-color:var(--post-history-focused-bg);box-shadow:inset 3px 0 0 var(--theme);}.post-history-item-focused.svelte-9hvdbo .post-preview-footer.post-preview-footer-regular {--post-history-preview-footer-surface: var(--post-history-focused-bg);}.post-history-item-deleted.svelte-9hvdbo .post-preview-body:where(.svelte-9hvdbo) > .post-content-preview > :not(.post-content-preview-footer) {opacity:0.65;}.post-history-main.svelte-9hvdbo {display:flex;flex-direction:column;flex:1 1 0;min-width:0;gap:2px;}.post-history-menu-content .menu-action-button .calendar-icon {mask-image:var(--ehagaki-icon-63616c656e6461725f746f6461795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .find_in_page-icon {mask-image:var(--ehagaki-icon-66696e645f696e5f706167655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .broadcast-icon {mask-image:var(--ehagaki-icon-63656c6c5f746f7765725f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .raw-json-icon {mask-image:var(--ehagaki-icon-646174615f6f626a6563745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .export-icon {mask-image:var(--ehagaki-icon-75706c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .import-icon {mask-image:var(--ehagaki-icon-646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}\n            .post-history-menu-content\n                .menu-action-button\n                .collapse-content-icon\n         {mask-image:var(--ehagaki-icon-636f6c6c617073655f636f6e74656e745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;width:24px;height:24px;}\n            .post-history-menu-content\n                .menu-action-button\n                .return-to-latest-icon\n         {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f746f705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}\n            .post-history-menu-content .menu-action-button .jump-to-oldest-icon\n         {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f626f74746f6d5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-nav-button .keyboard-arrow-up-icon {mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f75705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:28px;height:28px;}.post-history-nav-button .keyboard-arrow-down-icon {mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f646f776e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:28px;height:28px;}.post-history-nav-button .cloud-download-icon {mask-image:var(--ehagaki-icon-636c6f75645f646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:28px;height:28px;}.post-history-nav-loading-placeholder .loader-container .square {background-color:currentColor;}.post-preview.svelte-9hvdbo {display:flex;flex-direction:column;min-width:0;color:var(--text);font-size:1rem;}.post-history-thread-anchor-post.svelte-9hvdbo {display:flex;flex-direction:column;min-width:0;}.post-preview-body.svelte-9hvdbo {display:flex;flex-direction:column;padding-inline-start:1rem;gap:4px;}.post-preview-body.svelte-9hvdbo > .post-content-preview > .post-content-preview-footer {margin-inline-start:-1rem;}.delete-confirm-body.svelte-9hvdbo {display:flex;flex-direction:column;justify-content:center;gap:0.5rem;margin:10px 0 30px 0;margin-inline:auto;text-align:start;}.delete-confirm-description.svelte-9hvdbo,\n    .delete-confirm-warning.svelte-9hvdbo {line-height:1.5;margin:0;}.delete-confirm-warning.svelte-9hvdbo {color:var(--text-light);font-size:0.875rem;}.copy-icon {mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.search-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-7365617263685f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-search-close .xmark-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.repair-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-726566726573685f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-saved-boundary.svelte-9hvdbo,\n    .post-history-sparse-state.svelte-9hvdbo {display:grid;gap:8px;margin:16px 0;padding:12px;border:1px solid var(--border-hr);border-radius:var(--radius);color:var(--text-muted);background:color-mix(in srgb, var(--bg-input) 72%, transparent);}.post-history-saved-boundary.svelte-9hvdbo {padding:0;border:0;border-radius:0;background:transparent;}.post-history-saved-boundary.svelte-9hvdbo p:where(.svelte-9hvdbo),\n    .post-history-sparse-state.svelte-9hvdbo p:where(.svelte-9hvdbo) {margin:0;}.post-history-saved-boundary-actions.svelte-9hvdbo {display:flex;width:fit-content;max-width:100%;box-sizing:border-box;justify-self:center;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:8px;}.post-history-saved-boundary-actions .post-history-nav-button {height:52px;}\n\n    @media (max-width: 600px) {.post-history-saved-boundary-actions.svelte-9hvdbo {width:min(100%, 320px);flex-direction:column;align-items:center;}.post-history-saved-boundary-actions .post-history-nav-button {width:100%;flex:0 0 52px;}\n    }.import-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-636c6f75645f646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.trash-icon {mask-image:var(--ehagaki-icon-64656c6574655f666f72657665725f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function gx(e, t) {
	ss(t, !0), no(e, hx);
	let n = () => ts(ea, "$_", r), [r, i] = To(), a = (e, t = es) => {
		{
			let n = H(() => it.getQuotePreviewsByEventId(t())), r = H(() => x() ? nd : void 0), i = H(() => _() ? rd : void 0), a = H(() => b() ? id : void 0);
			S_(e, {
				get parentEventId() {
					return t();
				},
				get previews() {
					return K(n);
				},
				get emojiLoadStateByUrl() {
					return W.emojiLoadStateByUrl;
				},
				get emojiImageMetaByUrl() {
					return W.emojiImageMetaByUrl;
				},
				get scrollRoot() {
					return K(hi);
				},
				getSensitiveBodyLoader: os,
				getModel: (e) => K(mc)[e],
				getNestedPreviews: (e) => it.getNestedQuotePreviews(e),
				getNestedModel: (e) => K(xc)[e],
				onImageOpen: Sd,
				onRetry: (e) => it.retryQuotePreview(e),
				get onReactionPost() {
					return K(r);
				},
				get onZapPost() {
					return S();
				},
				get onReplyPost() {
					return K(i);
				},
				get onQuotePost() {
					return K(a);
				},
				getReactionReadModel: uu,
				isReactionExpanded: cu,
				getReactionLabel: du,
				onToggleReaction: lu,
				get buildRecord() {
					return Sc;
				},
				buildMenuKey: xu,
				isMenuOpen: (e) => Tt.isPostMenuOpen(e),
				onMenuOpenChange: Su,
				getActionItems: (e) => et(e, { externalClient: !0 })
			});
		}
	}, o = (e, t = es) => {
		a(e, () => t().eventId);
	}, s = (e, t = es) => {
		a(e, () => t().id);
	}, c = (e, t = es) => {
		let n = H(() => uu(t().eventId));
		var r = B(), i = Q(r), a = (e) => {
			{
				let r = H(() => cu(t().eventId)), i = H(() => du(t().eventId));
				gc(e, {
					get count() {
						return K(n).totalCount;
					},
					get expanded() {
						return K(r);
					},
					get ariaLabel() {
						return K(i);
					},
					onToggle: () => lu(t().eventId)
				});
			}
		};
		R(i, (e) => {
			K(n) && K(n).totalCount > 0 && e(a);
		}), X(e, r);
	}, l = (e, t = es) => {
		let n = H(() => uu(t().eventId));
		var r = B(), i = Q(r), a = (e) => {
			_s(e, {
				get readModel() {
					return K(n);
				},
				get emojiLoadStateByUrl() {
					return W.emojiLoadStateByUrl;
				},
				get emojiImageMetaByUrl() {
					return W.emojiImageMetaByUrl;
				}
			});
		}, o = H(() => K(n) && K(n).totalCount > 0 && cu(t().eventId));
		R(i, (e) => {
			K(o) && e(a);
		}), X(e, r);
	}, u = (e, t = es, r = es) => {
		{
			let i = H(() => Tt.isPostMenuOpen(r())), a = H(() => n()(r().startsWith("repost-target:") ? "repost.targetActions" : "repost.outerActions"));
			fs(e, {
				get readOnly() {
					return g();
				},
				get open() {
					return K(i);
				},
				onOpenChange: (e) => Su(r(), e),
				get post() {
					return t();
				},
				get owner() {
					return D();
				},
				get rxNostr() {
					return O();
				},
				get relayConfig() {
					return k();
				},
				get operations() {
					return iu;
				},
				active: () => K(j) && !P,
				get triggerLabel() {
					return K(a);
				},
				onDelete: () => gu(t()),
				onRequestRepost: () => void nt(t()),
				onRefresh: () => st.refreshRelatedEvents(t()),
				onBroadcastPointerDown: (e) => yu(t(), e),
				onBroadcastPost: (e) => void _u(t(), e),
				get onRepost() {
					return C();
				},
				get repostPending() {
					return w();
				}
			});
		}
	}, d = cs().overlayTarget, f = Z(t, "show", 3, !1), p = Z(t, "sessionOpen", 3, void 0), m = Z(t, "onInitialReady", 3, void 0), g = Z(t, "readOnly", 3, !1), _ = Z(t, "onReplyPost", 3, void 0), b = Z(t, "onQuotePost", 3, void 0), x = Z(t, "onReactionPost", 3, void 0), S = Z(t, "onZapPost", 3, void 0), C = Z(t, "onRepostPost", 3, void 0), w = Z(t, "repostPending", 3, !1), T = Z(t, "onRetryRepostSave", 3, void 0), ee = Z(t, "repostSaveFailure", 3, null), D = Z(t, "pubkeyHex", 3, null), O = Z(t, "rxNostr", 3, void 0), k = Z(t, "relayConfig", 3, null), A = Z(t, "latestPostedEvent", 3, null), ne = Z(t, "inboundInteractionSave", 3, null), re = Z(t, "authoredSelfPostSave", 3, null), ie = Z(t, "reconcileInboundDirectReplyCandidates", 3, void 0), se = Z(t, "notifySavedAuthoredPosts", 3, void 0), ce = V(!1), j = H(() => f() && !K(ce)), M = H(() => g() || !!(_() || b())), de = 0, P = !1, fe = !1;
	function pe() {
		fe = !1, L(ce, !1);
	}
	function me() {
		K(ce) || (fe || wa.saveCurrentSessionScrollAnchor(), L(ce, !0), K(hi)?.querySelectorAll("audio, video").forEach((e) => e.pause()), de++, ln++, Ee++, F.suspend(), wa.suspend(), Sa.suspend(), rt.cancelCurrentChannelResolution(), st.cancelCurrentGraphFetches(), xt.suspend(), St.cancelCurrentSync(), ve.reset(), ye.invalidateScope("post-history-listing-quote-visible-range-repair"), it.suspend(), be.suspend(), ye.invalidateScope("post-history-repost-operation"), W.suspend(), Tt.resetDeleteConfirmation(), Tt.closeAllPostItemMenus(), L(wn, !1), Tn.suspend(), L(ur, !1), L(dr, null), L(an, !1), L(Cn, !1), L(hn, !1), _n += 1, L(gn, !1), en.resetState(), vu(), er.hideMessage(), sr(), er.cancel(), L(fi, !1), L(si, [], !0), L(ui, -1), L(gr, {}, !0), L(hr, {}, !0), L(_i, !1), L(wi, !1), oa = !1, sa = !1, L(yi, !1), L(bi, !1));
	}
	J(() => {
		let e = f();
		ns(() => e ? pe() : me());
	});
	function he() {
		let e = de, t = D(), n = O();
		return () => e === de && K(j) && t === D() && n === O();
	}
	let ve = pt({
		getShow: () => !P && K(j),
		getRxNostr: () => P ? void 0 : O()
	}), ye = ir({
		loadRepostTarget: vn,
		getOwner: () => D(),
		getShow: () => !P && K(j),
		getRxNostr: () => P ? void 0 : O(),
		getRelayConfig: () => P ? null : k(),
		profileSyncCoordinator: ve
	}), F = x4({
		getShow: () => !P && K(j),
		getSessionOpen: () => p() ?? f(),
		getPubkeyHex: () => P ? null : D(),
		getRxNostr: () => P ? void 0 : O(),
		getRelayConfig: () => P ? null : k(),
		getSessionScrollState: () => wa.readCurrentSessionScrollState(),
		onSessionScrollStateInvalidated: () => wa.clearAllSessionScrollAnchorsForCurrentPubkey(),
		onSavedAuthoredPosts: async (e) => {
			await se()?.(e);
		},
		onLocalHistoryChanged: _d,
		prepareLocalPreviews: (e, t) => {
			let n = he(), r = [...it.collectLocalDescriptors(e), ...be.collectLocalDescriptors(e)];
			if (r.length > 0) return ye.prepareLocalTargets(r, () => n() && t());
		},
		onChildInteractionBadgeRefreshRequested: (e, t) => st.loadCachedChildInteractionStateForPosts(e, t),
		onQuoteVisibleRangeRefreshRequested: (e) => it.refreshQuotePreviews(e),
		quoteVisibleRangeRepairExecutor: async (e, t) => {
			let n = function(e) {
				let t = ri.buildIndex(e);
				return Object.values(t.contextsByEventId).map((e) => ri.toDescriptor(e, "post-history-listing-quote-visible-range-repair"));
			}(t.visiblePosts);
			n.length !== 0 && await ye.ensureTargets(n);
		},
		pageSize: 50
	}), be = En({
		getShow: () => !P && K(j),
		getPubkey: () => P ? null : D(),
		getPosts: () => F.posts,
		resolver: ye
	}), Se = H(() => new Map(F.posts.flatMap((e) => fa(e.kind) ? [[e.eventId, be.getPreview(e)]] : [])));
	function Ce(e) {
		return e === 6 ? n()("repost.entry") : e === 16 ? n()("composerTarget.genericRepost") : null;
	}
	function we(e) {
		return K(Se).get(e.eventId) ?? be.getPreview(e);
	}
	let Te = V(null), Ee = 0;
	J(() => (K(j), D(), Ee++, L(Te, null), () => ye.invalidateScope("post-history-repost-operation")));
	function et(e, t) {
		return {
			onRepost: tt(e) ? () => void nt(e) : void 0,
			repostPending: w(),
			kind: e.kind,
			copyFailed: en.copyState[e.eventId] === "failed",
			showBroadcast: !g() && function(e) {
				return Es(e) !== null;
			}(e),
			broadcastSending: ru(e),
			showDelete: hu(e),
			deletionSending: tu(e),
			onCopyPointerDown: (t) => en.captureCopyPointerPosition(e, t),
			onCopyNevent: (t) => void en.handleCopyNevent(e, t),
			...t.externalClient ? {
				externalClientLabel: ed(),
				onOpenExternalClient: () => td(e)
			} : {},
			onShowRawJson: () => Cu(e.rawEvent, [
				...e.relayHints,
				...e.acceptedRelays,
				...e.fetchedRelays ?? []
			]),
			onBroadcastPointerDown: (t) => yu(e, t),
			onBroadcastPost: (t) => void _u(e, t),
			onOpenDeleteConfirm: () => gu(e)
		};
	}
	function tt(e) {
		return !!C() && ot(e.kind) && e.deletedAt === void 0 && vc(e.rawEvent, e);
	}
	async function nt(e) {
		if (!C() || w() || !tt(e)) return;
		L(Te, null);
		let t = Ee, n = he(), r = await C()(e, (e, t) => {
			if (!n()) throw new DOMException("History tab suspended", "AbortError");
			return ye.prepareRepostTarget({
				relationKind: "repost",
				scopeKey: "post-history-repost-operation",
				targetEventId: e.id,
				authorHint: e.pubkey,
				relayHints: t
			}, e);
		});
		t === Ee && K(j) && L(Te, r, !0);
	}
	let rt = cc({
		getShow: () => !P && K(j),
		getSessionOpen: () => p() ?? f(),
		getPosts: () => [...F.posts, ...F.posts.flatMap((e) => {
			if (!fa(e.kind)) return [];
			let t = we(e);
			return t.status === "resolved" && t.event?.kind === 42 ? [y(t.event, t.relayHints)] : [];
		})],
		getRxNostr: () => P ? void 0 : O(),
		getRelayConfig: () => P ? null : k(),
		getIsSearchMode: () => F.isSearchMode
	}), it = vi({
		getShow: () => !P && K(j),
		getPosts: () => F.posts,
		getSourceEvents: () => K(mt),
		getRxNostr: () => P ? void 0 : O(),
		getRelayConfig: () => P ? null : k(),
		relatedTargetResolver: ye,
		profileSyncCoordinator: ve
	});
	function at(e) {
		let t = we(e);
		return t.status === "resolved" && t.event?.kind === 42 ? rt.getChannelText(y(t.event, t.relayHints), n()) : null;
	}
	let st = nb({
		onRelatedEventsRefreshed: (e) => {
			(e === "success" || e === "partial") && cr();
		},
		onDeletedPost: (e, t, n) => F.patchDeletedPost(e, t, n),
		getShow: () => !P && K(j),
		getSessionOpen: () => p() ?? f(),
		getPubkeyHex: () => P ? null : D(),
		getRxNostr: () => P ? void 0 : O(),
		getRelayConfig: () => P ? null : k(),
		relatedTargetResolver: ye,
		profileSyncCoordinator: ve
	}), ct = H(() => new Map(F.posts.map((e) => [e.eventId, e]))), ut = H(() => new Map(F.posts.map((e) => [e.eventId, st.getAnchorState(e)])));
	function dt(e) {
		return K(ut).get(e.eventId) ?? st.getAnchorState(e);
	}
	let ft = H(() => new Map(F.posts.map((e) => [e.eventId, function(e) {
		if (fa(e.kind)) {
			let t = we(e);
			return t.status === "resolved" && t.event && !fa(t.event.kind) ? [{
				event: t.event,
				relayHints: t.relayHints
			}] : [];
		}
		let t = [], n = /* @__PURE__ */ new Set(), r = (e) => !n.has(e.eventId) && (n.add(e.eventId), t.push({
			event: e.event,
			relayHints: e.relayUrls
		}), !0), i = (e) => {
			e && r(e.node) && (i(e.parentNodeState), e.replyNodeStates.forEach(i));
		}, a = dt(e);
		return i(a.parentNodeState), a.parentNode && r(a.parentNode), a.replyNodeStates.forEach(i), t;
	}(e)]))), mt = H(() => [...K(ft).values()].flat());
	function ht(e) {
		return it.getQuotePreviewsByEventId(e).length > 0;
	}
	function vt(e) {
		let t = [], n = [e.eventId, ...(K(ft).get(e.eventId) ?? []).map((e) => e.event.id)];
		for (let e of n) for (let n of it.getQuotePreviewsByEventId(e)) t.push(n), n.status === "resolved" && t.push(...it.getNestedQuotePreviews(n.event.id));
		return t;
	}
	let yt = H(function() {
		let e = /* @__PURE__ */ new Map(), t = new Set(F.posts.filter((e) => ![6, 16].includes(e.kind)).map((e) => e.eventId)), n = (n, r) => {
			let i = n.id;
			i && !t.has(i) && e.set(i, {
				eventId: i,
				targetAuthorPubkey: n.pubkey,
				targetKind: n.kind,
				relayHints: Array.from(/* @__PURE__ */ new Set([...e.get(i)?.relayHints ?? [], ...r]))
			});
		}, r = (e) => {
			e && (n(e.node.event, e.node.relayUrls), r(e.parentNodeState), e.replyNodeStates.forEach(r));
		};
		for (let e of F.posts) {
			let t = [6, 16].includes(e.kind) ? _r(e.rawEvent) : null;
			t && n(t.event, [
				...e.fetchedRelays ?? [],
				...e.acceptedRelays,
				...e.relayHints
			]);
			let i = fa(e.kind) ? we(e) : null;
			i?.status === "resolved" && i.event && n(i.event, i.relayHints);
			let a = dt(e);
			r(a.parentNodeState), a.replyNodeStates.forEach(r);
			for (let t of vt(e)) t.status === "resolved" && n(t.event, t.relayHints);
		}
		return Array.from(e.values());
	}), xt = uc({
		getShow: () => !P && K(j),
		getSessionOpen: () => p() ?? f(),
		getPubkeyHex: () => P ? null : D(),
		getRxNostr: () => P ? void 0 : O(),
		getRelayConfig: () => P ? null : k(),
		getTargets: () => K(yt),
		profileSync: ve
	});
	Ss(xt.requestReactorProfile);
	let St = ib({
		getShow: () => !P && K(j),
		getPubkeyHex: () => P ? null : D(),
		getRxNostr: () => P ? void 0 : O(),
		getRelayConfig: () => P ? null : k(),
		getPosts: () => F.posts,
		onSavedInboundInteractions: (e) => st.loadCachedChildInteractionStateForPosts(F.posts, e),
		reconcileDirectReplyCandidates: (e) => ie()?.(e) ?? Promise.resolve({
			changedParentEventIds: [],
			savedDirectReplyCount: 0,
			unresolvedParentEventIds: e.map((e) => e.classification.parentEventId).filter((e) => !!e)
		})
	}), Tt = hc(), en = tc();
	function tn() {
		let e = /* @__PURE__ */ new Date();
		return od(`${e.getFullYear()}-${`${e.getMonth() + 1}`.padStart(2, "0")}-${`${e.getDate()}`.padStart(2, "0")}`);
	}
	let an = V(!1), on = V("none"), sn = V(!1), ln = 0, un = V(null);
	J(() => {
		F.isSearchMode && L(un, null);
	});
	let dn = V(lo(tn())), mn = V(lo(tn())), hn = V(!1), gn = V(!1), _n = 0, yn = H(() => F.showStatusLoader && !K(gn)), bn = null, Cn = V(!1), wn = V(!1), Tn = function(e) {
		let t = lo({
			open: !1,
			running: !1,
			progress: null,
			result: null,
			elapsedMs: 0
		}), n = null, r = null, i = "", a = !1, o = 0, s;
		function c() {
			o++, u(), clearInterval(s), n = null, r = null, t.running = !1, t.open = !1;
		}
		let l = null;
		function u(e) {
			l?.(), l = null, n?.cancel(e);
		}
		let d = () => {
			let t = e.getScope();
			return !!r && r.ownerPubkeyHex === t.ownerPubkeyHex && r.rxNostr === t.rxNostr && i === nn(t.relayConfig);
		};
		return J(() => {
			let a = e.getShow(), o = e.getScope(), s = nn(o.relayConfig);
			ns(() => {
				n && r && (o.ownerPubkeyHex !== r.ownerPubkeyHex || o.rxNostr !== r.rxNostr || s !== i) && u(!0), !a && n ? c() : a || (t.open = !1);
			});
		}), rs(() => {
			a = !0, u();
		}), {
			state: t,
			setOpen: function(e) {
				e || u(), e && !n && (t.result = null, t.progress = null, t.elapsedMs = 0), t.open = e;
			},
			start: async function() {
				let c = e.getScope();
				if (a || n || !c.ownerPubkeyHex || !c.rxNostr || !e.getShow()) return;
				let u = o;
				r = c, i = nn(c.relayConfig), t.running = !0, t.result = null, t.progress = null, t.elapsedMs = 0;
				let f = performance.now(), p = setInterval(() => {
					u === o && e.getShow() && (t.elapsedMs = performance.now() - f);
				}, 1e3);
				s = p;
				let m = C1.acquire();
				l = m;
				try {
					let r = g0.start({
						ownerPubkeyHex: c.ownerPubkeyHex,
						rxNostr: c.rxNostr,
						relayConfig: c.relayConfig,
						getCurrentScope: e.getScope,
						onProgress: (n) => {
							!a && u === o && e.getShow() && (t.progress = n);
						}
					});
					n = r;
					let i = await r.promise;
					if (a || u !== o || !e.getShow()) return;
					t.result = i, t.elapsedMs = performance.now() - f, d() && e.getShow() && i.status !== "stale-cancelled" && await e.onSettled(i);
				} finally {
					m(), l === m && (l = null), clearInterval(p), u === o && (n = null, a || (t.running = !1));
				}
			},
			suspend: c,
			cancel: () => u()
		};
	}({
		getShow: () => !P && K(j),
		getScope: () => ({
			ownerPubkeyHex: D(),
			rxNostr: O(),
			relayConfig: k()
		}),
		onSettled: async function(e) {
			let t = he();
			if (!t()) return;
			let n = D(), r = ln, i = wa.captureHistoryScrollAnchor(), a = K(hi)?.scrollTop ?? null;
			await F.refreshAfterRelayScan(e), await Eo(), t() && K(j) && D() === n && r === ln && K(hi) && !wa.restoreHistoryScrollAnchor(i) && a !== null && (K(hi).scrollTop = a);
		}
	}), er = function(e) {
		let t = V(!1), n = V(lo({ phase: "loading" })), r, i, a = V(!1), o = V("postHistory.exportComplete"), s = V(lo({})), c;
		function l() {
			c &&= (clearTimeout(c), void 0), L(a, !1);
		}
		function u(e) {
			l(), L(o, e.isPartial ? "postHistory.exportPartial" : "postHistory.exportComplete", !0), L(s, {
				exported: e.exportedEventCount,
				skipped: e.skippedPostCount + e.missingDeletionRawEventCount + e.invalidDeletionRawEventCount
			}, !0), L(a, !0), c = setTimeout(() => {
				L(a, !1), c = void 0;
			}, bb);
		}
		return {
			get running() {
				return K(t);
			},
			get progress() {
				return K(n);
			},
			get ownerPubkeyHex() {
				return i;
			},
			get showMessage() {
				return K(a);
			},
			get messageKey() {
				return K(o);
			},
			get messageValues() {
				return K(s);
			},
			start: async function() {
				let d = e.getPubkeyHex();
				if (!d || K(t)) return;
				L(t, !0), L(n, { phase: "loading" }, !0);
				let f = new AbortController();
				r = f, i = d, e.onStart?.(), l();
				try {
					let { result: t, blob: i } = await yb.exportForPubkeyInWorker(d, {
						signal: f.signal,
						onProgress: (t) => {
							!f.signal.aborted && e.getShow() && r === f && L(n, t, !0);
						}
					});
					if (f.signal.aborted) return;
					let a = URL.createObjectURL(i), o = document.createElement("a");
					o.href = a, o.download = `ehagaki-post-history-${xb()}.jsonl`, o.style.display = "none", e.downloadContainer.appendChild(o), o.click(), setTimeout(() => {
						o.remove(), URL.revokeObjectURL?.(a);
					}, 1e3), u(t);
				} catch (e) {
					if (f.signal.aborted || e instanceof DOMException && e.name === "AbortError") return;
					L(o, "postHistory.exportFailed"), L(s, {}, !0), L(a, !0), c = setTimeout(() => {
						L(a, !1), c = void 0;
					}, bb);
				} finally {
					r === f && (r = void 0, i = void 0, L(t, !1));
				}
			},
			cancel: function() {
				r?.abort();
			},
			hideMessage: l
		};
	}({
		getShow: () => K(j),
		getPubkeyHex: () => D(),
		downloadContainer: d,
		onStart: () => {
			L(Cn, !1);
		}
	}), tr = V(!1), rr = V("postHistory.relatedEventsApplied"), or;
	function sr() {
		or !== void 0 && (clearTimeout(or), or = void 0), L(tr, !1);
	}
	function cr(e = "postHistory.relatedEventsApplied") {
		sr(), L(rr, e, !0), L(tr, !0), e === "postHistory.relatedEventsApplied" && (or = setTimeout(sr, 1800));
	}
	async function lr(e, t = e.eventId) {
		let n = he();
		cr("postHistory.relatedEventsChecking");
		try {
			await st.refreshRelatedEvents(e, t);
		} finally {
			n() && K(rr) === "postHistory.relatedEventsChecking" && sr();
		}
	}
	let ur = V(!1), dr = V(null), fr = V(lo([])), mr = V(0), hr = V(lo({})), gr = V(lo({})), vr = V(!1), yr = V(0), br = V(0), xr = V("postHistory.broadcastSent"), Sr, wr = V(void 0), Er = V(lo({})), ni = V(lo({})), ii = dc({
		getShow: () => !P && K(j),
		getOwnerPubkey: () => P ? null : D(),
		getTargets: () => F.posts,
		getRxNostr: () => O()
	});
	function ai(e) {
		L(ni, {
			...K(ni),
			[e]: !K(ni)[e]
		}, !0);
	}
	let si = V(lo([])), ui = V(-1), fi = V(!1), pi = V(null), hi = V(null), gi = V(null), _i = V(!1), yi = V(!1), bi = V(!1), xi = V(lo(typeof navigator > "u" || navigator.onLine !== !1)), Si = V(!1), wi = V(!1), I = V(!1), Ti = 0, Ei = V(0), na = V(null), aa = 0, oa = !1, sa = !1, ca = !1, ua = !1, da = null, pa = null, ma = typeof IntersectionObserver < "u", ha = H(() => ma && K(xi) && !K(bi));
	J(() => {
		if (typeof window > "u") return;
		let e = () => {
			L(xi, navigator.onLine !== !1);
		};
		return e(), window.addEventListener("online", e), window.addEventListener("offline", e), () => {
			window.removeEventListener("online", e), window.removeEventListener("offline", e);
		};
	}), J(() => {
		D(), O(), ns(() => {
			L(_i, !1), L(yi, !1), oa = !1, L(bi, !1);
		});
	}), J(() => {
		F.state.hasOlderLocal && ns(() => {
			L(bi, !1);
		});
	});
	let ga = V(!1), _a = null, va = V(null), ya = V(!1), ba = V(!1), xa = ae(), Sa = ws({
		getShow: () => !P && K(j),
		getSessionOpen: () => p() ?? f(),
		getPosts: () => [...F.posts.map((e) => ({
			eventId: e.eventId,
			content: ci(e.content, e.tags)
		})), ...Object.values(xa.entries)],
		getContainer: () => K(hi)
	});
	N({
		...Sa,
		registerPreview: xa.registerPreview,
		unregisterPreview: xa.unregisterPreview
	});
	let wa = o3({
		getShow: () => !P && K(j),
		getPubkeyHex: () => P ? null : D(),
		getPosts: () => F.posts,
		getLocale: () => ts(oi, "$locale", r),
		getContainer: () => K(hi),
		getIsSearchMode: () => F.isSearchMode,
		getSearchQuery: () => F.state.searchQuery
	});
	function Ea(e) {
		let t = e.parentExpansion;
		return [t.visibleParent && [
			e.parentNodeState?.node.eventId ?? ("parentNode" in e ? e.parentNode?.eventId : null),
			t.parentDeleted,
			t.parentMissing,
			t.parentError,
			e.parentNodeState && Ea(e.parentNodeState)
		], e.repliesActionState.visible && e.replyNodeStates.map((e) => [e.node.eventId, Ea(e)])];
	}
	let to = null;
	xo(() => {
		if (!K(j) || !K(hi)) {
			to = null;
			return;
		}
		let e = F.posts, t = JSON.stringify(e.map((e) => {
			let t = vt(e).map((e) => [e.eventId, e.status === "idle" ? "loading" : e.status]);
			if (fa(e.kind)) {
				let n = we(e);
				return [
					n.status,
					n.event?.id,
					n.saveFailed,
					n.event?.kind === 42 ? at(e) : null,
					t
				];
			}
			return [t, Ea(dt(e))];
		})), n = to;
		to = {
			posts: e,
			key: t
		}, n?.posts === e && n.key !== t && ns(() => {
			let t = he();
			wa.preserveRelatedLayoutScroll(() => t() && F.posts === e);
		});
	});
	let W = ra({
		getShow: () => !P && K(j),
		getSessionOpen: () => p() ?? f(),
		getEmojiUrls: () => K(Cc),
		onStateChanged: (e) => {
			let t = us(K(hs), e);
			t.size > 0 && Sa.remeasure(t);
		}
	}), mo = /* @__PURE__ */ new WeakMap();
	function So(e) {
		let t = mo.get(e);
		if (t) return t;
		let n = fa(e.kind) ? "" : ci(e.content, e.tags), r = Sn({
			content: n,
			tags: e.tags
		}), i = ta({
			kind: e.kind,
			sourceContent: n,
			displayContent: r,
			tags: e.tags,
			media: _e(n, e.media)
		});
		return mo.set(e, i), i;
	}
	let wo = ds();
	function os(e) {
		return wo.get(e, {
			ownerPubkey: D(),
			rxNostr: O(),
			relayConfig: k()
		});
	}
	let ls = H(() => {
		let e = {};
		for (let t of F.posts) e[t.eventId] = So(t);
		return e;
	}), hs = H(() => ps([...Object.entries(K(ls)).map(([e, t]) => ({
		eventId: e,
		emojiUrls: t.previewContent.emojiUrls
	})), ...Object.values(xa.entries).map(({ eventId: e, emojiUrls: t }) => ({
		eventId: e,
		emojiUrls: t
	}))])), gs = H(() => F.isRefetchingAroundCurrentView ? null : F.currentViewRefetchStatusMessageKey ?? F.syncStatusMessageKey), vs = H(() => F.currentViewRefetchStatusMessageKey ? F.currentViewRefetchStatusMessageValues : null), ys = H(() => F.syncStatus === "failed" || F.currentViewRefetchStatusMessageKey === "postHistory.repairFetchFailed"), bs = H(() => F.canReturnToLatest || !wa.isHistoryScrolledToTop), Ts = H(() => F.canJumpToOldest || !wa.isHistoryScrolledToBottom), nc = H(() => F.isSearchMode ? F.searchResultStatus === "loading" : F.initialLocalLoadStatus === "loading"), ac = H(() => F.posts.length === 0 && (F.isSearchMode ? F.searchResultStatus === "ready" : F.initialLocalLoadStatus === "ready"));
	J(() => {
		if (!K(j) || K(ba) || !m()) return;
		let e = F.isSearchMode ? F.searchResultStatus : F.initialLocalLoadStatus;
		(!D() || F.posts.length > 0 || e === "ready" || e === "failed") && (L(ba, !0), m()());
	});
	let oc = /* @__PURE__ */ new WeakMap(), sc = {};
	function lc(e, t) {
		if (t[e.id]) return;
		let n = oc.get(e);
		n || (n = ue(e.kind) ? te(e) : li(e), oc.set(e, n)), t[e.id] = n;
	}
	function pc(e, t, n) {
		if (e && !n.has(e.node.eventId)) {
			n.add(e.node.eventId), lc(e.node.event, t), pc(e.parentNodeState, t, n);
			for (let r of e.replyNodeStates) pc(r, t, n);
		}
	}
	let mc = H(() => {
		let e = {};
		for (let t of F.posts) {
			let n = /* @__PURE__ */ new Set(), r = fa(t.kind) ? we(t).event : null;
			r && lc(r, e);
			for (let n of K(ft).get(t.eventId) ?? []) lc(n.event, e);
			for (let n of [t.eventId, ...(K(ft).get(t.eventId) ?? []).map((e) => e.event.id)]) for (let t of it.getQuotePreviewsByEventId(n)) t.status === "resolved" && lc(t.event, e);
			let i = dt(t);
			i.parentNode && lc(i.parentNode.event, e), pc(i.parentNodeState, e, n);
			for (let t of i.replyNodeStates) pc(t, e, n);
		}
		let t = Object.keys(e);
		return (t.length !== Object.keys(sc).length || t.some((t) => e[t] !== sc[t])) && (sc = e), sc;
	}), yc = /* @__PURE__ */ new WeakMap(), bc = {}, xc = H(() => {
		let e = {};
		for (let t of F.posts) {
			let n = [t.eventId, ...(K(ft).get(t.eventId) ?? []).map((e) => e.event.id)];
			for (let t of n) for (let n of it.getQuotePreviewsByEventId(t)) if (n.status === "resolved") for (let t of it.getNestedQuotePreviews(n.event.id)) {
				if (t.status !== "resolved" || e[t.event.id]) continue;
				let n = yc.get(t.event);
				n || (n = ue(t.event.kind) ? te(t.event) : ta({
					kind: t.event.kind,
					eventId: t.event.id,
					sourceContent: t.event.content,
					tags: t.event.tags
				}), yc.set(t.event, n)), e[t.event.id] = n;
			}
		}
		let t = Object.keys(e);
		return (t.length !== Object.keys(bc).length || t.some((t) => e[t] !== bc[t])) && (bc = e), bc;
	}), Cc = H(() => {
		let e = /* @__PURE__ */ new Set();
		for (let t of [
			...Object.values(K(ls)),
			...Object.values(K(mc)),
			...Object.values(K(xc))
		]) for (let n of t.previewContent.emojiUrls) e.add(n);
		for (let t of F.posts) {
			let n = dt(t);
			if (K(Er)[t.eventId]) for (let t of n.reactionReadModel.groups) t.emojiUrl && e.add(t.emojiUrl);
		}
		for (let t of K(yt)) {
			if (!K(Er)[t.eventId]) continue;
			let n = uu(t.eventId);
			for (let t of n?.groups ?? []) t.emojiUrl && e.add(t.emojiUrl);
		}
		return [...e];
	});
	function wc() {
		if (fe) return;
		fe = !0, ln += 1, _n += 1, L(gn, !1), dl();
		let e = F.isSearchMode;
		e && wa.clearCurrentSessionScrollAnchor(), F.resetSearchState(), F.prepareForClose() ? wa.clearAllSessionScrollAnchorsForCurrentPubkey() : e || wa.saveCurrentSessionScrollAnchor(), rt.cancelCurrentChannelResolution(), st.cancelCurrentGraphFetches(), Tt.resetDeleteConfirmation(), L(wn, !1), Tn.setOpen(!1), L(ur, !1), L(dr, null), L(an, !1), L(Cn, !1), en.hideCopyFloatingMessage(), vu(), er.hideMessage(), sr(), er.cancel(), L(fi, !1), L(si, [], !0), L(ui, -1), de++;
	}
	function Tc() {
		wc(), t.onClose?.();
	}
	xo(() => {
		let e = ma && !F.isSearchMode && F.state.listingMode === "contiguous" && !K(sn) && F.state.hasNewerLocal;
		ns(() => K(ga)) !== e && (_a = { anchor: wa.captureHistoryScrollAnchor() }, L(ga, e, !0));
	}), J(() => {
		K(ga);
		let e = ns(() => _a);
		e && (wa.restoreHistoryScrollAnchor(e.anchor), _a = null);
	}), J(() => {
		(p() ?? f()) || ns(() => {
			er.cancel(), ln += 1, L(un, null), ve.reset(), en.resetState(), vu(), er.hideMessage(), sr(), Tt.resetDeleteConfirmation(), L(wn, !1), Tn.setOpen(!1), L(ur, !1), L(dr, null), L(an, !1), L(on, "none"), L(sn, !1), L(dn, tn(), !0), L(mn, tn(), !0), L(hn, !1), _n += 1, L(gn, !1), L(Cn, !1), L(hr, {}, !0), L(gr, {}, !0), wt(), L(Er, {}, !0), L(ni, {}, !0), W.resetState(), L(si, [], !0), L(ui, -1), L(fi, !1);
		});
	}), J(() => {
		er.running && er.ownerPubkeyHex && D() !== er.ownerPubkeyHex && er.cancel();
	}), J(() => {
		if (!K(j) || !K(nc) || m() && !K(ba)) {
			L(ya, !1);
			return;
		}
		L(ya, !1);
		let e = setTimeout(() => {
			K(j) && K(nc) && L(ya, !0);
		}, 200);
		return () => {
			clearTimeout(e);
		};
	});
	let Ec = function(e) {
		let t = V(null), n = V(0), r = null, i = null, a = 0;
		return J(() => {
			let o = e.getRoot();
			if (!o) {
				r = null, i = null, L(t, null);
				return;
			}
			let s = () => {
				let e = Math.max(0, o.clientHeight);
				r === o ? i !== e && (i = e, L(t, e, !0), a += 1, L(n, a, !0)) : (r = o, i = e, L(t, e, !0));
			};
			if (s(), typeof ResizeObserver > "u") return;
			let c = new ResizeObserver(s);
			return c.observe(o), () => {
				c.disconnect(), r === o && (r = null, i = null, L(t, null));
			};
		}), {
			get height() {
				return K(t);
			},
			get resizeGeneration() {
				return K(n);
			}
		};
	}({ getRoot: () => K(hi) });
	J(() => {
		if (!K(j) || !K(gi) || !K(_i) || !wa.isHistoryScrolledToBottom || F.syncStatus === "syncing") return;
		let e = he(), t = setTimeout(() => {
			e() && L(Si, !0);
		}, 150);
		return () => {
			clearTimeout(t), L(Si, !1);
		};
	}), J(() => {
		let e = K(gi), t = K(hi), n = Ec.height, r = Ec.resizeGeneration;
		if (!(K(j) && e && t && n !== null && n > 0 && !F.isSearchMode && F.state.listingMode === "contiguous" && (F.state.hasOlderLocal || pl()) && !F.isFetchingOlderFromRelays && !F.isRefetchingAroundCurrentView) || !ma) {
			oa = !1, ca = !1, da = null;
			return;
		}
		let i = l3({
			direction: "older",
			root: t,
			sentinel: e,
			rootHeight: n,
			resizeGeneration: r,
			previousContext: da,
			isAutoLoading: () => K(_i),
			isAwaitingExit: () => oa,
			clearAwaitingExit: () => {
				oa = !1;
			},
			setSentinelIntersecting: (e) => {
				ca = e;
			},
			canAutoLoad: ml,
			load: hl
		});
		return da = i.context, () => {
			i.dispose();
		};
	}), J(() => {
		F.state.loadedPosts, ns(() => da?.reconcileAfterWindowChange());
	}), J(() => {
		let e = K(hi), t = Ec.height, n = Ec.resizeGeneration;
		if (!(K(j) && e && t !== null && t > 0 && !F.isSearchMode && F.state.listingMode === "contiguous" && F.state.hasNewerLocal && K(ga) && !K(sn) && !F.isRefetchingAroundCurrentView) || !ma) {
			sa = !1, ua = !1, pa = null;
			return;
		}
		let r = pa, i = !0, a = () => {}, o = null;
		return Eo().then(() => {
			i && (o = requestAnimationFrame(() => {
				if (o = null, !i) return;
				let s = e.querySelector(".post-history-auto-load-newer-sentinel");
				if (!s || K(hi) !== e) return;
				let c = l3({
					direction: "newer",
					root: e,
					sentinel: s,
					rootHeight: t,
					resizeGeneration: n,
					previousContext: r,
					isAutoLoading: () => K(wi),
					isAwaitingExit: () => sa,
					clearAwaitingExit: () => {
						sa = !1;
					},
					setSentinelIntersecting: (e) => {
						ua = e;
					},
					canAutoLoad: yl,
					load: () => {
						bl();
					}
				});
				pa = c.context, a = c.dispose;
			}));
		}), () => {
			i = !1, o !== null && cancelAnimationFrame(o), a();
		};
	}), rs(() => {
		P = !0, de++, ln += 1, er.cancel(), wt(), ve.dispose(), er.hideMessage(), sr();
	}), J(() => {
		if (!K(j) || !A()?.id) return;
		let e = A().id, t = he();
		bn !== e && (F.posts, st.recordPostedReply(A(), F.posts).then((n) => {
			n && t() && (bn = e);
		}).catch(() => void 0));
	});
	let el = H(() => F.posts.map((e) => e.eventId).join("\n"));
	J(() => {
		let e = K(el);
		if (!K(j) || !e) return;
		let t = ns(() => F.posts), n = ns(() => t.map((e) => e.eventId));
		ar(n).catch(() => void 0), ns(() => st.loadCachedChildInteractionStateForPosts(t));
	}), J(() => {
		let e = ne()?.revision ?? 0, t = ne()?.parentEventIds ?? [], n = F.posts;
		if (!K(j) || e <= 0 || t.length === 0) return;
		ns(() => xt.refreshCachedReactions(t)).catch(() => void 0), ns(() => st.loadCachedChildInteractionStateForPosts(n, t));
		let r = he();
		mi({
			source: "dialog-inbound-save",
			parentEventIds: t,
			rxNostr: O(),
			relayConfig: k(),
			isActive: r
		}).then((e) => {
			if (!(!r() || e.deletedReactionEventIds.length === 0 && e.deletedReplyEventIds.length === 0)) return st.loadCachedChildInteractionStateForPosts(F.posts, e.checkedParentEventIds);
		}).catch(() => void 0);
	}), J(() => {
		let e = re()?.revision ?? 0, t = re()?.eventIds ?? [];
		!K(j) || e <= 0 || F.isSearchMode || F.canReturnToLatest && aa === e || (aa = e, ns(() => F.showSavedSelfPosts(t)).catch(() => void 0));
	}), J(() => {
		if (K(j)) return () => {
			rt.cancelCurrentChannelResolution();
		};
	});
	function nl(e) {
		return e ? e.values ? n()(e.key, { values: e.values }) : n()(e.key) : null;
	}
	function il() {
		let e = F.displayTotalCountKnown;
		return nl(le({
			totalCount: F.displayTotalCount,
			totalCountKnown: e,
			totalCountStatus: e ? "ready" : F.displayTotalCountStatus,
			isSearchMode: F.isSearchMode
		}));
	}
	function ol() {
		return n()(bt({
			direction: "older",
			isSearchMode: F.isSearchMode
		}));
	}
	function sl() {
		return n()(bt({
			direction: "newer",
			isSearchMode: F.isSearchMode
		}));
	}
	async function cl() {
		let e = he();
		if (!e()) return;
		let t = F.isSearchMode, n = t ? wa.captureHistoryScrollAnchor() : null, r = await F.loadOlder();
		e() && r && t && wa.restoreHistoryScrollAnchor(n);
	}
	function ll() {
		if (!K(j) || !F.isSearchMode || !F.canLoadOlder || K(I)) return !1;
		let e = ul(), t = F.posts, n = ++Ti, r = he();
		return L(I, !0), F.loadOlder().then(() => {
			r() && n === Ti && ul() === e && F.posts === t && !F.isSearchPageLoading && L(na, {
				key: e,
				posts: t
			});
		}).finally(() => {
			n === Ti && (L(I, !1), L(Ei, K(Ei) + 1));
		}), !0;
	}
	function ul() {
		return `${D() ?? ""}
${F.state.searchQuery}
${F.state.searchPage}`;
	}
	function dl() {
		Ti += 1, L(I, !1), L(na, null);
	}
	function fl() {
		return K(j) && !F.isSearchMode && F.state.listingMode === "contiguous" && F.state.hasOlderLocal && !F.isRefetchingAroundCurrentView;
	}
	function pl() {
		return K(j) && K(ha) && !F.isSearchMode && F.state.listingMode === "contiguous" && F.isOlderLocalAvailabilityKnown && !F.state.hasOlderLocal && !F.showSavedPostsBoundary && !K(gn) && !F.isFetchingFromRelays && F.canFetchOlderFromRelays;
	}
	function ml() {
		return fl() || pl();
	}
	function hl() {
		F.state.hasOlderLocal ? _l() : vl();
	}
	function gl() {
		let e = null;
		return {
			captureAnchorEventId: () => (e = wa.captureHistoryScrollAnchor(), e?.eventId ?? null),
			canCommitWindowChange: (e, t, n) => wa.canCommitAutoLoadWindowChange(e, t, n),
			onCommitted: () => {
				ro(), wa.restoreHistoryScrollAnchor(e, { flushUpdates: !1 }), da?.reconcileAfterCommit(), pa?.reconcileAfterCommit();
			}
		};
	}
	async function _l() {
		let e = he();
		if (!(K(_i) || oa || !fl())) {
			L(_i, !0), oa = !0;
			try {
				let t = await F.loadOlder(gl());
				!e() || t && F.state.hasOlderLocal || (oa = !1);
			} finally {
				if (!e()) return;
				L(_i, !1), ca || (oa = !1), da?.resumeAfterLoad();
			}
		}
	}
	async function vl() {
		let e = he();
		if (K(_i) || oa || !pl()) return;
		L(_i, !0), L(yi, !0), oa = !0;
		let t = F.state.loadedPosts.at(-1)?.eventId ?? null, n = !1;
		try {
			let r = await Sl();
			if (!e()) return;
			r || L(bi, !0), oa = n = r && (F.state.loadedPosts.at(-1)?.eventId ?? null) !== t;
		} finally {
			e() && (L(_i, !1), L(yi, !1), !n && !ca && (oa = !1), da?.resumeAfterLoad());
		}
	}
	function yl() {
		return K(j) && !F.isSearchMode && F.state.listingMode === "contiguous" && F.state.hasNewerLocal && !K(sn) && !K(gn) && !F.isRefetchingAroundCurrentView;
	}
	async function bl() {
		let e = he();
		if (!(K(wi) || sa || !yl())) {
			L(wi, !0), sa = !0;
			try {
				await F.loadNewer(gl());
			} finally {
				if (!e()) return;
				L(wi, !1), ua || (sa = !1), pa?.resumeAfterLoad();
			}
		}
	}
	async function xl() {
		let e = he();
		if (!e()) return;
		let t = await F.showSavedOlderPosts();
		e() && t && wa.resetHistoryScrollSoon();
	}
	async function Sl() {
		let e = he();
		if (!e()) return !1;
		let t = wa.captureHistoryScrollAnchor(), n = K(hi)?.scrollTop ?? null;
		F.state.loadedPosts.length, K(hi)?.scrollHeight, K(hi)?.clientHeight;
		let r = null, i = () => {
			e() && n !== null && K(j) && K(hi) && (wa.restoreHistoryScrollAnchor(t, { flushUpdates: !1 }) || (K(hi).scrollTop = n), r = K(hi).scrollTop);
		}, a = await F.fetchOlderFromRelays({
			anchorEventId: t?.eventId,
			viewportCommit: {
				captureAnchorEventId: () => (t = wa.captureHistoryScrollAnchor(), e() ? (t && (n = K(hi)?.scrollTop ?? null), t?.eventId ?? null) : null),
				onCommitted: () => {
					ro(), i();
				}
			}
		});
		if (!e() || (await Eo(), !e())) return !1;
		let o = r !== null && Math.abs((K(hi)?.scrollTop ?? r) - r) >= .5;
		return a && !o && i(), F.latestOlderBackfillUiResult, K(hi)?.scrollTop, K(hi)?.scrollHeight, a;
	}
	async function Cl() {
		let e = he(), t = await Sl();
		e() && t && L(bi, !1);
	}
	async function wl() {
		let e = he();
		if (!e()) return;
		let t = F.isSearchMode ? null : wa.captureHistoryScrollAnchor(), n = await F.loadNewer();
		e() && n && (F.isSearchMode ? wa.resetHistoryScrollSoon() : wa.restoreHistoryScrollAnchor(t));
	}
	async function Tl() {
		let e = he();
		if (!e()) return;
		wa.clearAllSessionScrollAnchorsForCurrentPubkey();
		let t = F.canReturnToLatest ? await F.returnToLatest() : !1;
		e() && (L(sn, !1), t || !wa.isHistoryScrolledToTop) && wa.resetHistoryScrollSoon();
	}
	async function El() {
		let e = he();
		if (!e() || K(gn)) return;
		let t = function(e) {
			if (!e) return null;
			let t = Number(e.year), n = Number(e.month), r = Number(e.day), i = /* @__PURE__ */ new Date(0);
			i.setFullYear(t, n - 1, r), i.setHours(23, 59, 59, 999);
			let a = i.getTime();
			return Number.isFinite(a) ? Math.floor(a / 1e3) : null;
		}(K(dn));
		if (t === null) return;
		let n = ++_n;
		L(gn, !0);
		try {
			wa.clearAllSessionScrollAnchorsForCurrentPubkey();
			let r = await F.jumpToCreatedAt(t);
			if (!e() || n !== _n) return;
			L(sn, r, !0), r && (L(on, "none"), L(hn, !1), wa.resetHistoryScrollSoon());
		} finally {
			n === _n && L(gn, !1);
		}
	}
	function eu(e) {
		return K(ls)[e.eventId] ?? So(e);
	}
	function tu(e) {
		return K(hr)[e.eventId] === "sending";
	}
	function nu(e) {
		return K(hr)[e.eventId] === "failed";
	}
	function ru(e) {
		return K(gr)[e.eventId] === "sending";
	}
	let iu = ms(() => O(), () => K(j) && !P, () => `${D()}:${JSON.stringify(k())}`), au = {
		getSensitiveBodyLoader: os,
		onImageOpen: Sd,
		buildPostRecordForNode: bu,
		getActionItems: (e) => et(bu(e), { externalClient: !0 })
	};
	function ou(e) {
		let t = dt(e).repliesActionState;
		return nl(Ct(t)) ?? "";
	}
	function su(e) {
		return !!K(Er)[e.eventId];
	}
	function cu(e) {
		return !!K(Er)[e];
	}
	function lu(e) {
		L(Er, {
			...K(Er),
			[e]: !K(Er)[e]
		}, !0);
	}
	function uu(e) {
		let t = K(ct).get(e);
		return t && ![6, 16].includes(t.kind) ? dt(t).reactionReadModel : xt.getReadModel(e);
	}
	function du(e) {
		let t = uu(e);
		return nl(gt({
			visible: cu(e),
			reactionCount: t?.totalCount ?? 0
		})) ?? "";
	}
	function fu(e) {
		let t = dt(e).reactionSummary.totalCount;
		return nl(gt({
			visible: su(e),
			reactionCount: t
		})) ?? "";
	}
	function pu(e) {
		lu(e.eventId);
	}
	function mu(e) {
		let t = dt(e).repliesActionState;
		t.status === "failed" || t.status === "loaded" && t.replyCount === 0 ? st.retryChildren(e) : st.toggleChildren(e);
	}
	function hu(e) {
		return !g() && xs(e, D());
	}
	function gu(e) {
		hu(e) && Tt.openDeleteConfirm(e);
	}
	async function _u(e, t) {
		let n = he();
		if (!K(j) || ru(e)) return;
		let r = function(e, t) {
			if (K(wr)?.eventId === e.eventId) return {
				x: K(wr).x,
				y: K(wr).y
			};
			let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
			return cn(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
		}(e, t);
		L(gr, {
			...K(gr),
			[e.eventId]: "sending"
		}, !0);
		let i = await iu.broadcast(e) ?? { success: !1 };
		n() && (L(gr, {
			...K(gr),
			[e.eventId]: void 0
		}, !0), function(e, t) {
			Sr && clearTimeout(Sr), L(yr, e.x, !0), L(br, e.y, !0), L(xr, t.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0), L(vr, !0), Sr = setTimeout(() => {
				L(vr, !1), Sr = void 0;
			}, 1800);
		}(r, i));
	}
	function vu() {
		Sr &&= (clearTimeout(Sr), void 0), L(vr, !1), L(wr, void 0);
	}
	function yu(e, t) {
		L(wr, {
			eventId: e.eventId,
			...cn(t.clientX, t.clientY)
		}, !0);
	}
	function bu(e) {
		return Sc(e.node.event, e.node.relayUrls);
	}
	function xu(e, t) {
		return `quote-preview:${e}:${t}`;
	}
	function Su(e, t) {
		t && Tt.closeAllPostItemMenus(), Tt.setPostMenuOpen(e, t);
	}
	function Cu(e, t = []) {
		L(dr, e, !0), L(fr, [...t], !0), L(mr, K(mr) + 1), L(ur, !0);
	}
	function wu(e, t) {
		let n = O(), r = D();
		return al({
			structure: e,
			relayHints: K(fr),
			rxNostr: n,
			relayConfig: k(),
			signal: t
		}).then((e) => t.aborted || n !== O() || r !== D() ? null : e);
	}
	function Tu(e, t) {
		return os(e)?.observe?.(t) ?? (() => {});
	}
	function Eu() {
		return {
			client: E.externalNostrClient,
			customUrlTemplate: E.externalNostrClientCustomUrl
		};
	}
	function ed() {
		let e = xe(Eu());
		return e ? n()("postHistory.openInExternalClient", { values: { client: e } }) : n()("postHistory.openInExternalClientFallback");
	}
	function td(e) {
		let t = ge(e, Eu(), di.value);
		t && window.open(t, "_blank", "noopener,noreferrer");
	}
	async function nd(e) {
		let t = he();
		if (!K(j)) return !1;
		let n = await x()?.(e) ?? !1;
		return n && t() && Tc(), n;
	}
	async function rd(e) {
		if (!_()) return;
		let t = he();
		await _()(e) !== !1 && t() && Tc();
	}
	function id(e) {
		b() && (b()(e), Tc());
	}
	function ad() {
		Tt.cancelDeleteConfirm();
	}
	async function sd() {
		let e = he();
		e() && (await Eo(), e() && K(on) === "search" && K(va)?.focus({ preventScroll: !0 }));
	}
	function cd() {
		K(on) === "search" ? (ld(), L(Cn, !1)) : (L(on, "search"), L(Cn, !1), sd());
	}
	function ld() {
		wa.clearCurrentSessionScrollAnchor(), L(on, "none"), F.resetSearchState(), dl();
	}
	async function ud(e) {
		let t = ++ln;
		L(sn, !0);
		let n = wa.captureHistoryEventPanelTop(e.eventId), r = await F.jumpToEventId(e.eventId);
		t === ln && K(j) && (r ? (wa.clearAllSessionScrollAnchorsForCurrentPubkey(), L(on, "none"), F.resetSearchState(), L(un, e.eventId, !0), wa.scrollHistoryEventToPanelTopSoon(e.eventId, n)) : L(sn, !1));
	}
	function dd() {
		let e = K(on) !== "jump-date";
		e && (K(on) === "search" || F.isSearchMode) && ld(), L(on, e ? "jump-date" : "none", !0), e || L(hn, !1), L(Cn, !1);
	}
	function fd() {
		L(on, "none"), L(hn, !1);
	}
	function pd() {
		L(an, !0), L(Cn, !1);
	}
	function md() {
		L(wn, !0), L(Cn, !1);
	}
	async function hd(e) {
		await _d(() => F.refreshAfterLocalImport(e));
	}
	let gd = "ehagaki-post-history-coverage-import";
	J(() => {
		if (!globalThis.__POST_HISTORY_COVERAGE__) return;
		let e = (e) => {
			if (!(e instanceof CustomEvent)) return;
			let t = e.detail;
			if (!t?.result || typeof t.resolve != "function") return;
			let n = t.resolve;
			hd(t.result).finally(n);
		};
		return window.addEventListener(gd, e), () => {
			window.removeEventListener(gd, e);
		};
	});
	async function _d(e) {
		let t = he();
		if (!t()) return;
		let n = D(), r = ln, i = wa.captureHistoryScrollAnchor(), a = K(hi)?.scrollTop ?? null;
		await e(), t() && K(j) && D() === n && r === ln && !F.isSearchMode && K(hi) && !wa.restoreHistoryScrollAnchor(i) && a !== null && (K(hi).scrollTop = a);
	}
	function vd() {
		K(gn) || (L(Cn, !1), F.refetchAroundCurrentView());
	}
	function yd() {
		let e = he();
		wa.clearAllSessionScrollAnchorsForCurrentPubkey(), L(Cn, !1), F.jumpToOldest().then((t) => {
			e() && (t || !wa.isHistoryScrolledToBottom) && wa.resetHistoryScrollToBottomSoon();
		});
	}
	function bd() {
		L(Cn, !1), Tl();
	}
	function xd() {
		L(an, !1);
	}
	function Sd(e) {
		L(si, e.mediaList, !0), L(ui, e.index, !0), L(fi, e.mediaList.length > 0 && e.index >= 0, !0);
	}
	function Cd(e) {
		L(ui, e, !0);
	}
	function wd() {
		L(fi, !1), L(si, [], !0), L(ui, -1);
	}
	let Td = V(!1);
	J(() => {
		K(j) || L(Td, !1);
	});
	async function Ed() {
		let e = he(), t = Tt.deleteTargetPost;
		if (!t) return;
		K(hr)[t.eventId] = "sending";
		let n = await iu.deletePost(t) ?? { success: !1 };
		if (e()) {
			if (L(Td, n.success && n.sensitivePayloadOmitted === !0, !0), n.success && typeof n.deletedAt == "number" && n.deletionEventId) {
				if (F.patchDeletedPost(t.eventId, n.deletedAt, n.deletionEventId), st.recordDeletedEvent({
					eventId: t.eventId,
					authorPubkey: t.pubkeyHex,
					deletionEvent: n.deletionEvent ?? null,
					deletionEventAttestation: n.deletionEventAttestation
				}).catch(() => void 0), delete K(hr)[t.eventId], ot(t.kind)) for (let e of F.posts) fa(e.kind) && e.deletedAt === void 0 && h(e)?.eventId === t.eventId && be.retry(e);
			} else pr(n.error) ? delete K(hr)[t.eventId] : K(hr)[t.eventId] = "failed";
			Tt.clearDeleteTarget();
		}
	}
	async function ef() {
		let e = D(), t = ++ln, n = await F.deleteLocalHistory();
		K(j) && D() === e && t === ln && n && (wa.clearAllSessionScrollAnchorsForCurrentPubkey(), L(an, !1), L(on, "none"), wa.resetHistoryScrollSoon());
	}
	var tf = {
		activate: pe,
		suspend: me,
		invalidateSession: function() {
			me(), de++;
		},
		isFullscreen: function() {
			return K(fi);
		},
		prepareClose: wc
	}, nf = B(), rf = Q(nf), af = (e) => {
		var t = mx(), r = Q(t), i = G(r);
		_t(i, {
			get show() {
				return K(tr);
			},
			variant: "parent-top",
			children: (e, t) => {
				var r = Sb(), i = q(r, !0);
				Y((e) => U(i, e), [() => n()(K(rr))]), X(e, r);
			},
			$$slots: { default: !0 }
		});
		var f = $(i, 2), p = (e) => {
			var t = Cb(), r = q(t, !0);
			Y((e) => U(r, e), [() => n()("postHistory.sensitivePayloadDeletionOmitted")]), X(e, t);
		};
		R(f, (e) => {
			K(Td) && e(p);
		});
		var m = $(f, 2), h = G(m), g = G(h), y = (e) => {
			var t = wb(), n = G(t), r = q(n, !0);
			z(t), Y(() => U(r, wa.currentMonthLabel)), X(e, t);
		};
		R(g, (e) => {
			wa.currentMonthLabel && e(y);
		});
		var C = $(g, 2);
		{
			let e = H(() => n()("postHistory.jumpToDate"));
			oe(C, {
				className: "post-history-heading-action-button post-history-heading-calendar-button",
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				get ariaLabel() {
					return K(e);
				},
				onClick: dd,
				children: (e, t) => {
					var n = Tb();
					X(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		z(h);
		var E = $(h, 2), k = G(E), A = (e) => {
			{
				let t = H(() => er.progress.phase === "loading" ? n()("postHistory.exportLoading") : er.progress.phase === "verifying" ? n()("postHistory.exportVerifying", { values: {
					processed: er.progress.processed ?? 0,
					total: er.progress.total ?? 0
				} }) : n()("postHistory.exportCreating"));
				la(e, {
					get text() {
						return K(t);
					},
					showLoader: !0,
					loaderSize: 30,
					state: "loading",
					customClass: "status-loading-placeholder"
				});
			}
		};
		R(k, (e) => {
			er.running && e(A);
		});
		var te = $(k, 2);
		{
			let e = H(() => `post-history-heading-action-button post-history-heading-refetch-button ${K(yn) ? "loading" : ""}`), t = H(() => n()("postHistory.repair")), r = H(() => K(gn) || !F.canRefetchAroundCurrentView);
			oe(te, {
				get className() {
					return K(e);
				},
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				get ariaLabel() {
					return K(t);
				},
				get "aria-busy"() {
					return K(yn);
				},
				get disabled() {
					return K(r);
				},
				onClick: vd,
				children: (e, t) => {
					var n = B(), r = Q(n), i = (e) => {
						la(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					}, a = (e) => {
						var t = Eb();
						X(e, t);
					};
					R(r, (e) => {
						K(yn) ? e(i) : e(a, -1);
					}), X(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		var ne = $(te, 2);
		{
			let e = H(() => n()(K(on) === "search" ? "postHistory.hideSearch" : "postHistory.showSearch"));
			oe(ne, {
				className: "post-history-heading-action-button post-history-heading-search-button",
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				get ariaLabel() {
					return K(e);
				},
				onClick: cd,
				children: (e, t) => {
					var n = e8();
					X(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		var re = $(ne, 2);
		eo(re, () => Cr, (e, t) => {
			t(e, {
				get open() {
					return K(Cn);
				},
				set open(e) {
					L(Cn, e, !0);
				},
				children: (e, t) => {
					var r = l8(), i = Q(r);
					{
						let e = H(() => `menu-trigger post-history-menu-trigger post-history-heading-menu-trigger ${K(Cn) ? "is-open" : ""}`.trim()), t = H(() => n()("postHistory.openMenu"));
						eo(i, () => Ci, (n, r) => {
							r(n, {
								get class() {
									return K(e);
								},
								get "aria-label"() {
									return K(t);
								},
								children: (e, t) => {
									var n = t8();
									X(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var a = $(i, 2);
					eo(a, () => v, (e, t) => {
						t(e, {
							get to() {
								return d;
							},
							children: (e, t) => {
								var r = B(), i = Q(r);
								eo(i, () => pn, (e, t) => {
									t(e, {
										side: "bottom",
										align: "end",
										sideOffset: 8,
										class: "post-history-menu-content",
										trapFocus: !1,
										preventScroll: !1,
										onCloseAutoFocus: (e) => e.preventDefault(),
										children: (e, t) => {
											var r = c8(), i = G(r), a = (e) => {
												var t = n8(), n = Q(t), r = G(n), i = q(r, !0);
												z(n);
												var a = $(n, 2);
												eo(a, () => _c, (e, t) => {
													t(e, { class: "post-history-menu-separator" });
												}), Y((e) => U(i, e), [() => il()]), X(e, t);
											}, o = H(() => il());
											R(i, (e) => {
												K(o) && e(a);
											});
											var s = $(i, 2);
											{
												let e = H(() => !K(bs));
												eo(s, () => ti, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return K(e);
														},
														onSelect: bd,
														children: (e, t) => {
															var r = r8(), i = $(Q(r), 2), a = q(i, !0);
															Y((e) => U(a, e), [() => n()("postHistory.returnToLatest")]), X(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var c = $(s, 2);
											{
												let e = H(() => !K(Ts));
												eo(c, () => ti, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return K(e);
														},
														onSelect: yd,
														children: (e, t) => {
															var r = i8(), i = $(Q(r), 2), a = q(i, !0);
															Y((e) => U(a, e), [() => n()("postHistory.jumpToOldest")]), X(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var l = $(c, 2);
											eo(l, () => _c, (e, t) => {
												t(e, { class: "post-history-menu-separator" });
											});
											var u = $(l, 2);
											{
												let e = H(() => !D() || er.running);
												eo(u, () => ti, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return K(e);
														},
														get onSelect() {
															return er.start;
														},
														children: (e, t) => {
															var r = a8(), i = $(Q(r), 2), a = q(i, !0);
															Y((e) => U(a, e), [() => n()("postHistory.export")]), X(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var d = $(u, 2);
											{
												let e = H(() => !D());
												eo(d, () => ti, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return K(e);
														},
														onSelect: md,
														children: (e, t) => {
															var r = o8(), i = $(Q(r), 2), a = q(i, !0);
															Y((e) => U(a, e), [() => n()("postHistory.import")]), X(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var f = $(d, 2);
											{
												let e = H(() => !D() || !O());
												eo(f, () => ti, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return K(e);
														},
														onSelect: () => {
															L(Cn, !1), Tn.setOpen(!0);
														},
														children: (e, t) => {
															var r = o8(), i = $(Q(r), 2), a = q(i, !0);
															Y((e) => U(a, e), [() => n()("postHistory.fullScanTitle")]), X(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var p = $(f, 2);
											eo(p, () => _c, (e, t) => {
												t(e, { class: "post-history-menu-separator" });
											});
											var m = $(p, 2);
											eo(m, () => ti, (e, t) => {
												t(e, {
													class: "menu-action-button menu-action-button-danger",
													onSelect: pd,
													children: (e, t) => {
														var r = s8(), i = $(Q(r), 2), a = q(i, !0);
														Y((e) => U(a, e), [() => n()("postHistory.deleteLocalHistory")]), X(e, r);
													},
													$$slots: { default: !0 }
												});
											}), z(r), X(e, r);
										},
										$$slots: { default: !0 }
									});
								}), X(e, r);
							},
							$$slots: { default: !0 }
						});
					}), X(e, r);
				},
				$$slots: { default: !0 }
			});
		}), z(E), z(m), vo(m, (e) => L(pi, e), () => K(pi));
		var ie = $(m, 2), ae = (e) => {
			var t = f8(), r = G(t);
			let i;
			var a = G(r), o = G(a), s = (e) => {
				la(e, {
					variant: "spinner",
					showLoader: !0,
					loaderSize: 24,
					ariaHidden: !0,
					customClass: "post-history-search-spinner"
				});
			}, c = (e) => {
				var t = u8();
				X(e, t);
			};
			R(o, (e) => {
				F.isSearchPageLoading ? e(s) : e(c, -1);
			}), z(a);
			var l = $(a, 2);
			go(l), vo(l, (e) => L(va, e), () => K(va)), z(r);
			var u = $(r, 2);
			{
				let e = H(() => n()("postHistory.hideSearch"));
				oe(u, {
					type: "button",
					class: "post-history-search-close",
					contentLayout: "icon",
					shape: "square",
					get ariaLabel() {
						return K(e);
					},
					onClick: ld,
					children: (e, t) => {
						var n = d8();
						X(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			z(t), Y((e, t) => {
				i = Co(r, 1, "post-history-search-input-wrapper svelte-9hvdbo", null, i, { "post-history-search-active": F.isSearchMode }), as(l, "placeholder", e), as(l, "aria-label", t), as(l, "aria-busy", F.isSearchPageLoading ? "true" : "false");
			}, [() => n()("postHistory.searchPlaceholder"), () => n()("postHistory.search")]), yo(l, () => F.state.searchInput, (e) => F.state.searchInput = e), X(e, t);
		};
		R(ie, (e) => {
			K(on) === "search" && e(ae);
		});
		var se = $(ie, 2), ce = (e) => {
			(function(e, t) {
				ss(t, !0), no(e, uv);
				let n = () => ts(ea, "$_", r), [r, i] = To(), a = Z(t, "value", 15), o = Z(t, "placeholder", 15), s = Z(t, "open", 15), c = Z(t, "loading", 3, !1), l = cs().overlayTarget, u = V(null), d = ei(() => K(u));
				function f(e) {
					let t = o() ?? a();
					t && e !== 0 && o(t.add({ years: e }));
				}
				var p = lv();
				is("pointerdown", bo, function(...e) {
					d.rememberPressedTarget?.apply(this, e);
				}, !0);
				var m = G(p), h = q(m, !0), g = $(m, 2), _ = G(g);
				{
					let e = H(() => ts(oi, "$locale", r) ?? void 0), t = H(() => n()("postHistory.jumpToDateLabel"));
					eo(_, () => e_, (r, i) => {
						i(r, {
							get locale() {
								return K(e);
							},
							get calendarLabel() {
								return K(t);
							},
							get value() {
								return a();
							},
							set value(e) {
								a(e);
							},
							get placeholder() {
								return o();
							},
							set placeholder(e) {
								o(e);
							},
							get open() {
								return s();
							},
							set open(e) {
								s(e);
							},
							children: (e, t) => {
								var r = ov(), i = Q(r);
								{
									let e = (e, t) => {
										let n = () => (t?.()).segments;
										var r = B(), i = Q(r);
										so(i, 19, n, (e, t) => `${e.part}-${t}`, (e, t) => {
											var n = B(), r = Q(n);
											eo(r, () => wg, (e, n) => {
												n(e, {
													class: "post-history-date-picker-segment",
													get part() {
														return K(t).part;
													},
													children: (e, n) => {
														fo();
														var r = oo();
														Y(() => U(r, K(t).value)), X(e, r);
													},
													$$slots: { default: !0 }
												});
											}), X(e, n);
										}), X(e, r);
									};
									eo(i, () => xg, (t, n) => {
										n(t, {
											"aria-labelledby": "post-history-jump-date-label",
											class: "post-history-date-picker-input",
											children: e,
											$$slots: { default: !0 }
										});
									});
								}
								var a = $(i, 2);
								{
									let e = H(() => n()("postHistory.jumpToDate"));
									eo(a, () => s_, (t, n) => {
										n(t, {
											class: "post-history-date-picker-trigger",
											get "aria-label"() {
												return K(e);
											},
											get ref() {
												return K(u);
											},
											set ref(e) {
												L(u, e, !0);
											},
											children: (e, t) => {
												var n = tv();
												X(e, n);
											},
											$$slots: { default: !0 }
										});
									});
								}
								var o = $(a, 2);
								eo(o, () => v, (e, t) => {
									t(e, {
										get to() {
											return l;
										},
										children: (e, t) => {
											var n = B(), r = Q(n);
											eo(r, () => a_, (e, t) => {
												t(e, {
													sideOffset: 8,
													class: "post-history-date-picker-content",
													get onInteractOutside() {
														return d.ignoreTriggerPress;
													},
													children: (e, t) => {
														var n = B(), r = Q(n);
														{
															let e = (e, t) => {
																let n = () => (t?.()).months, r = () => (t?.()).weekdays;
																var i = av(), a = Q(i);
																eo(a, () => mh, (e, t) => {
																	t(e, {
																		class: "post-history-date-picker-header",
																		children: (e, t) => {
																			var n = iv(), r = Q(n), i = $(r, 2);
																			eo(i, () => Ch, (e, t) => {
																				t(e, {
																					class: "post-history-date-picker-nav",
																					"aria-label": "Previous month",
																					children: (e, t) => {
																						var n = nv();
																						X(e, n);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																			var a = $(i, 2);
																			eo(a, () => _h, (e, t) => {
																				t(e, { class: "post-history-date-picker-heading" });
																			});
																			var o = $(a, 2);
																			eo(o, () => bh, (e, t) => {
																				t(e, {
																					class: "post-history-date-picker-nav",
																					"aria-label": "Next month",
																					children: (e, t) => {
																						var n = rv();
																						X(e, n);
																					},
																					$$slots: { default: !0 }
																				});
																			});
																			var s = $(o, 2);
																			_o("click", r, () => f(-1)), _o("click", s, () => f(1)), X(e, n);
																		},
																		$$slots: { default: !0 }
																	});
																});
																var o = $(a, 2);
																so(o, 19, n, (e, t) => `${e.value.toString()}-${t}`, (e, t) => {
																	var n = B(), i = Q(n);
																	eo(i, () => Cm, (e, n) => {
																		n(e, {
																			class: "post-history-date-picker-grid",
																			children: (e, n) => {
																				var i = av(), a = Q(i);
																				eo(a, () => ah, (e, t) => {
																					t(e, {
																						children: (e, t) => {
																							var n = B(), i = Q(n);
																							eo(i, () => dh, (e, t) => {
																								t(e, {
																									children: (e, t) => {
																										var n = B(), i = Q(n);
																										so(i, 19, r, (e, t) => `${e}-${t}`, (e, t) => {
																											var n = B(), r = Q(n);
																											eo(r, () => ch, (e, n) => {
																												n(e, {
																													class: "post-history-date-picker-weekday",
																													children: (e, n) => {
																														fo();
																														var r = oo();
																														Y(() => U(r, K(t))), X(e, r);
																													},
																													$$slots: { default: !0 }
																												});
																											}), X(e, n);
																										}), X(e, n);
																									},
																									$$slots: { default: !0 }
																								});
																							}), X(e, n);
																						},
																						$$slots: { default: !0 }
																					});
																				});
																				var o = $(a, 2);
																				eo(o, () => Em, (e, n) => {
																					n(e, {
																						children: (e, n) => {
																							var r = B(), i = Q(r);
																							so(i, 19, () => K(t).weeks, (e, n) => `${K(t).value.toString()}-week-${n}`, (e, n) => {
																								var r = B(), i = Q(r);
																								eo(i, () => dh, (e, r) => {
																									r(e, {
																										children: (e, r) => {
																											var i = B(), a = Q(i);
																											so(a, 19, () => K(n), (e, t) => `${e.toString()}-${t}`, (e, n) => {
																												var r = B(), i = Q(r);
																												eo(i, () => nh, (e, r) => {
																													r(e, {
																														get date() {
																															return K(n);
																														},
																														get month() {
																															return K(t).value;
																														},
																														children: (e, t) => {
																															var r = B(), i = Q(r);
																															eo(i, () => bm, (e, t) => {
																																t(e, {
																																	class: "post-history-date-picker-day",
																																	children: (e, t) => {
																																		fo();
																																		var r = oo();
																																		Y(() => U(r, K(n).day)), X(e, r);
																																	},
																																	$$slots: { default: !0 }
																																});
																															}), X(e, r);
																														},
																														$$slots: { default: !0 }
																													});
																												}), X(e, r);
																											}), X(e, i);
																										},
																										$$slots: { default: !0 }
																									});
																								}), X(e, r);
																							}), X(e, r);
																						},
																						$$slots: { default: !0 }
																					});
																				}), X(e, i);
																			},
																			$$slots: { default: !0 }
																		});
																	}), X(e, n);
																}), X(e, i);
															};
															eo(r, () => r_, (t, n) => {
																n(t, {
																	class: "post-history-date-picker-calendar",
																	children: e,
																	$$slots: { default: !0 }
																});
															});
														}
														X(e, n);
													},
													$$slots: { default: !0 }
												});
											}), X(e, n);
										},
										$$slots: { default: !0 }
									});
								}), X(e, r);
							},
							$$slots: { default: !0 }
						});
					});
				}
				var y = $(_, 2);
				{
					let e = H(() => n()("postHistory.jumpToDateSubmit")), r = H(() => `post-history-utility-button post-history-utility-submit-button${c() ? " loading" : ""}`);
					oe(y, {
						type: "button",
						variant: "primary",
						contentLayout: "icon",
						shape: "square",
						get ariaLabel() {
							return K(e);
						},
						get "aria-busy"() {
							return c();
						},
						get disabled() {
							return c();
						},
						get className() {
							return K(r);
						},
						get onClick() {
							return t.onSubmit;
						},
						children: (e, t) => {
							var n = B(), r = Q(n), i = (e) => {
								la(e, {
									variant: "spinner",
									showLoader: !0,
									loaderSize: 24,
									ariaHidden: !0
								});
							}, a = (e) => {
								var t = sv();
								X(e, t);
							};
							R(r, (e) => {
								c() ? e(i) : e(a, -1);
							}), X(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				var b = $(y, 2);
				{
					let e = H(() => n()("postHistory.hideJumpToDate"));
					oe(b, {
						type: "button",
						variant: "default",
						contentLayout: "icon",
						shape: "square",
						get ariaLabel() {
							return K(e);
						},
						className: "post-history-utility-button post-history-utility-close-button",
						get onClick() {
							return t.onClose;
						},
						children: (e, t) => {
							var n = cv();
							X(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				z(g), z(p), Y((e) => U(h, e), [() => n()("postHistory.jumpToDateLabel")]), X(e, p), co(), i();
			})(e, {
				get loading() {
					return K(gn);
				},
				onSubmit: () => void El(),
				onClose: fd,
				get value() {
					return K(dn);
				},
				set value(e) {
					L(dn, e, !0);
				},
				get placeholder() {
					return K(mn);
				},
				set placeholder(e) {
					L(mn, e, !0);
				},
				get open() {
					return K(hn);
				},
				set open(e) {
					L(hn, e, !0);
				}
			});
		};
		R(se, (e) => {
			K(on) === "jump-date" && e(ce);
		});
		var le = $(se, 2);
		let ue;
		var de = G(le), N = (e) => {
			var t = p8(), n = G(t);
			la(n, {
				variant: "spinner",
				showLoader: !0,
				loaderSize: 24
			}), z(t), X(e, t);
		}, P = (e) => {
			var t = g8(), r = G(t);
			ic(r, {
				icon: (e) => {
					var t = m8();
					X(e, t);
				},
				children: (e, t) => {
					var r = h8(), i = q(r, !0);
					Y((e) => U(i, e), [() => F.isSearchMode ? n()("postHistory.searchNoResults") : n()("postHistory.empty")]), X(e, r);
				},
				$$slots: {
					icon: !0,
					default: !0
				}
			}), z(t), X(e, t);
		}, fe = (e) => {
			var t = sx(), r = Q(t), i = (e) => {
				var t = v8(), n = G(t);
				{
					let e = H(() => !F.canLoadNewer);
					oe(n, {
						type: "button",
						variant: "default",
						className: "post-history-nav-button",
						contentLayout: "iconText",
						get disabled() {
							return K(e);
						},
						onClick: () => void wl(),
						children: (e, t) => {
							var n = _8(), r = $(Q(n));
							Y((e) => U(r, ` ${e ?? ""}`), [() => sl()]), X(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				z(t), X(e, t);
			};
			R(r, (e) => {
				(F.isSearchMode ? F.canLoadNewer : F.state.hasNewerLocal && (K(sn) || !ma || F.state.listingMode !== "contiguous")) && e(i);
			});
			var d = $(r, 2), f = (e) => {
				var t = b8();
				let n;
				var r = G(t), i = (e) => {
					var t = y8(), n = G(t), r = (e) => {
						la(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					};
					R(n, (e) => {
						K(wi) && e(r);
					}), z(t), X(e, t);
				};
				R(r, (e) => {
					K(ga) && F.state.hasNewerLocal && e(i);
				}), z(t), Y(() => n = Co(t, 1, "post-history-auto-load-slot post-history-auto-load-newer-slot svelte-9hvdbo", null, n, { "post-history-auto-load-newer-slot-reserved": K(ga) })), X(e, t);
			};
			R(d, (e) => {
				ma && !F.isSearchMode && F.state.listingMode === "contiguous" && !K(sn) && e(f);
			});
			var p = $(d, 2);
			so(p, 21, () => F.posts, (e) => e.eventId, (e, t) => {
				let r = H(() => dt(K(t))), i = H(() => function(e) {
					return {
						onRefreshRelatedEvents: (t) => void lr(e, t),
						onToggleNodeParent: (t) => wa.preserveThreadParentToggleScroll(e.eventId, t, () => st.toggleNodeParent(e, t)),
						onRetryNodeParent: (t) => st.retryNodeParent(e, t),
						onToggleNodeChildren: (t) => st.toggleNodeChildren(e, t),
						onRetryNodeChildren: (t) => st.retryNodeChildren(e, t)
					};
				}(K(t)));
				var d = S8();
				let f;
				var p = G(d), m = G(p), h = G(m), g = (e) => {
					{
						let n = H(() => x() ? nd : void 0), r = H(() => we(K(t))), i = H(() => at(K(t))), a = H(() => _() ? rd : void 0), s = H(() => b() ? id : void 0), d = H(() => os(we(K(t)).event)), f = H(() => we(K(t)).event ? K(mc)[we(K(t)).event.id] : void 0), p = H(() => Ce(we(K(t)).event?.kind)), m = H(() => we(K(t)).event && ht(we(K(t)).event.id) ? o : void 0);
						fc(e, {
							get onReactionPost() {
								return K(n);
							},
							get onZapPost() {
								return S();
							},
							get reactionExtras() {
								return c;
							},
							get reactionDetails() {
								return l;
							},
							get post() {
								return K(t);
							},
							get preview() {
								return K(r);
							},
							get channelText() {
								return K(i);
							},
							get menu() {
								return u;
							},
							onRetry: () => be.retry(K(t)),
							get onReplyPost() {
								return K(a);
							},
							get onQuotePost() {
								return K(s);
							},
							get loadSensitiveBody() {
								return K(d);
							},
							get model() {
								return K(f);
							},
							get targetLabel() {
								return K(p);
							},
							get targetQuotes() {
								return K(m);
							},
							get scrollRoot() {
								return K(hi);
							},
							onImageOpen: Sd,
							get emojiLoadStateByUrl() {
								return W.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return W.emojiImageMetaByUrl;
							}
						});
					}
				}, v = H(() => fa(K(t).kind)), y = (e) => {
					var o = x8(), c = Q(o), l = (e) => {
						{
							let r = H(() => K(t).kind === 42 ? rt.getChannelText(K(t), n()) : null), i = H(() => nu(K(t))), a = H(() => !K(M)), o = H(() => Tt.isPostMenuOpen(K(t).eventId));
							y_(e, {
								get post() {
									return K(t);
								},
								get channelText() {
									return K(r);
								},
								get deletionFailed() {
									return K(i);
								},
								get showTimestampMenu() {
									return K(a);
								},
								get menuOpen() {
									return K(o);
								},
								onMenuOpenChange: (e) => Su(K(t).eventId, e),
								get showSurroundingPostsAction() {
									return F.isSearchMode;
								},
								onShowSurroundingPosts: () => void ud(K(t)),
								getActionItems: () => et(K(t), { externalClient: !0 })
							});
						}
					}, u = H(() => K(t).kind === 42 || K(t).deletedAt || nu(K(t)) || !K(M));
					R(c, (e) => {
						K(u) && e(l);
					});
					var d = $(c, 2);
					{
						let e = H(() => x() ? nd : void 0), n = H(() => _() ? rd : void 0), a = H(() => b() ? id : void 0);
						h1(d, ho({
							get state() {
								return K(r);
							},
							section: "parent"
						}, () => au, () => K(i), {
							get previewModelByEventId() {
								return K(mc);
							},
							get nodeQuotes() {
								return s;
							},
							hasNodeQuotes: ht,
							get emojiLoadStateByUrl() {
								return W.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return W.emojiImageMetaByUrl;
							},
							get scrollRoot() {
								return K(hi);
							},
							get onReactionPost() {
								return K(e);
							},
							get onZapPost() {
								return S();
							},
							get onReplyPost() {
								return K(n);
							},
							get onQuotePost() {
								return K(a);
							},
							onToggleParent: () => wa.preserveThreadParentToggleScroll(K(t).eventId, K(t).eventId, () => st.toggleParent(K(t))),
							onRetryParent: () => st.retryParent(K(t))
						}));
					}
					var f = $(d, 2), p = G(f);
					{
						let e = (e) => {
							a(e, () => K(t).eventId);
						};
						var m = G(p);
						{
							let n = (e) => {
								{
									let n = H(() => Sa.shouldCollapsePost(K(t))), r = H(() => Sa.isPostExpanded(K(t))), i = H(() => "post-preview-content-" + K(t).eventId);
									Ca(e, {
										placement: "overlay",
										get visible() {
											return K(n);
										},
										get expanded() {
											return K(r);
										},
										get controls() {
											return K(i);
										},
										onToggle: () => Sa.togglePostExpanded(K(t).eventId)
									});
								}
							}, i = (e) => {
								{
									let n = H(() => x() ? nd : void 0), i = H(() => _() ? rd : void 0), a = H(() => b() ? id : void 0), o = H(() => ou(K(t))), s = H(() => su(K(t))), c = H(() => fu(K(t))), l = H(() => Tt.isPostMenuOpen(K(t).eventId)), u = H(ed), d = H(() => ii.getReadModel(K(t).eventId)), f = H(() => !!K(ni)[K(t).eventId]);
									S1(e, {
										get post() {
											return K(t);
										},
										get showTimestampMenu() {
											return K(M);
										},
										get graphState() {
											return K(r);
										},
										get emojiLoadStateByUrl() {
											return W.emojiLoadStateByUrl;
										},
										get emojiImageMetaByUrl() {
											return W.emojiImageMetaByUrl;
										},
										get onReactionPost() {
											return K(n);
										},
										get onZapPost() {
											return S();
										},
										get onReplyPost() {
											return K(i);
										},
										get onQuotePost() {
											return K(a);
										},
										get repliesActionLabel() {
											return K(o);
										},
										onRepliesAction: () => mu(K(t)),
										get reactionsExpanded() {
											return K(s);
										},
										get reactionsActionLabel() {
											return K(c);
										},
										onToggleReactions: () => pu(K(t)),
										get menuOpen() {
											return K(l);
										},
										onMenuOpenChange: (e) => Su(K(t).eventId, e),
										get externalClientLabel() {
											return K(u);
										},
										onOpenExternalClient: () => td(K(t)),
										onRefreshRelatedEvents: () => void lr(K(t)),
										get isSearchMode() {
											return F.isSearchMode;
										},
										onShowSurroundingPosts: () => void ud(K(t)),
										getActionItems: () => et(K(t), { externalClient: !1 }),
										get zapReadModel() {
											return K(d);
										},
										get zapsExpanded() {
											return K(f);
										},
										onToggleZaps: () => ai(K(t).eventId),
										get rxNostr() {
											return O();
										}
									});
								}
							}, a = H(() => eu(K(t))), o = H(() => os(K(t).rawEvent)), s = H(() => "post-preview-content-" + K(t).eventId), c = H(() => !Sa.isPostExpanded(K(t))), l = H(() => ht(K(t).eventId) ? e : void 0);
							xn(m, {
								get model() {
									return K(a);
								},
								get loadSensitiveBody() {
									return K(o);
								},
								resolveSensitiveDisplayContent: (e) => Sn({
									content: e,
									tags: K(t).tags
								}),
								get contentWarningEventId() {
									return K(t).eventId;
								},
								density: "standard",
								get emojiLoadStateByUrl() {
									return W.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return W.emojiImageMetaByUrl;
								},
								get scrollRoot() {
									return K(hi);
								},
								get previewCollapseAction() {
									return Sa.previewRef;
								},
								get previewCollapseEventId() {
									return K(t).eventId;
								},
								get previewContentId() {
									return K(s);
								},
								get isTextCollapsed() {
									return K(c);
								},
								onImageOpen: Sd,
								get afterContentAndMedia() {
									return K(l);
								},
								textOverlay: n,
								footer: i,
								$$slots: {
									textOverlay: !0,
									footer: !0
								}
							});
						}
						z(p);
					}
					var h = $(p, 2);
					{
						let e = H(() => x() ? nd : void 0), t = H(() => _() ? rd : void 0), n = H(() => b() ? id : void 0);
						h1(h, ho({
							get state() {
								return K(r);
							},
							section: "children"
						}, () => au, () => K(i), {
							get previewModelByEventId() {
								return K(mc);
							},
							get nodeQuotes() {
								return s;
							},
							hasNodeQuotes: ht,
							get emojiLoadStateByUrl() {
								return W.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return W.emojiImageMetaByUrl;
							},
							get scrollRoot() {
								return K(hi);
							},
							get onReactionPost() {
								return K(e);
							},
							get onZapPost() {
								return S();
							},
							get onReplyPost() {
								return K(t);
							},
							get onQuotePost() {
								return K(n);
							},
							getReactionReadModel: uu,
							isReactionExpanded: cu,
							getReactionLabel: du,
							onToggleReaction: lu
						}));
					}
					z(f), Y(() => {
						as(f, "data-post-history-thread-anchor-scope-id", K(t).eventId), as(f, "data-post-history-thread-anchor-event-id", K(t).eventId);
					}), X(e, o);
				};
				R(h, (e) => {
					K(v) ? e(g) : e(y, -1);
				}), z(m), z(p), z(d), Y(() => {
					f = Co(d, 1, "post-history-item svelte-9hvdbo", null, f, {
						"post-history-item-deleted": !!K(t).deletedAt,
						"post-history-item-focused": K(t).eventId === K(un)
					}), as(d, "data-post-history-event-id", K(t).eventId), as(d, "data-post-history-posted-at", K(t).postedAt);
				}), X(e, d);
			}), z(p);
			var m = $(p, 2), h = (e) => {
				var t = w8(), n = G(t), r = (e) => {
					var t = C8(), n = G(t), r = (e) => {
						la(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					};
					R(n, (e) => {
						K(Si) && K(_i) && !K(yi) && F.syncStatus !== "syncing" && e(r);
					}), z(t), vo(t, (e) => L(gi, e), () => K(gi)), X(e, t);
				}, i = H(() => F.state.hasOlderLocal || pl() || K(yi));
				R(n, (e) => {
					K(i) && e(r);
				}), z(t), X(e, t);
			};
			R(m, (e) => {
				ma && !F.isSearchMode && F.state.listingMode === "contiguous" && !F.showSavedPostsBoundary && e(h);
			});
			var g = $(m, 2), v = (e) => {
				var t = T8(), r = G(t), i = q(r, !0), a = $(r, 2), o = q(a, !0);
				z(t), Y((e, t) => {
					U(i, e), U(o, t);
				}, [() => n()("postHistory.savedOlderPostsShowing"), () => n()("postHistory.savedOlderPostsGapNotice")]), X(e, t);
			};
			R(g, (e) => {
				F.isShowingSavedOlderPosts && e(v);
			});
			var y = $(g, 2), C = (e) => {
				var t = tx(), r = G(t), i = G(r), a = (e) => {
					{
						let t = H(() => !F.canFetchOlderFromRelays || F.isRefetchingAroundCurrentView);
						oe(e, {
							type: "button",
							variant: "primary",
							className: "post-history-nav-button",
							contentLayout: "iconText",
							get disabled() {
								return K(t);
							},
							onClick: () => void Cl(),
							children: (e, t) => {
								var r = B(), i = Q(r), a = (e) => {
									{
										let t = H(() => n()("postHistory.fetchOlderFromRelaysLoading"));
										la(e, {
											get text() {
												return K(t);
											},
											showLoader: !0,
											loaderSize: 28,
											customClass: "post-history-nav-loading-placeholder"
										});
									}
								}, o = (e) => {
									var t = E8(), r = $(Q(t));
									Y((e) => U(r, ` ${e ?? ""}`), [() => n()("postHistory.fetchOlderFromRelays")]), X(e, t);
								};
								R(i, (e) => {
									F.isFetchingOlderFromRelays ? e(a) : e(o, -1);
								}), X(e, r);
							},
							$$slots: { default: !0 }
						});
					}
				};
				R(i, (e) => {
					(F.canFetchOlderFromRelays || F.isFetchingFromRelays) && e(a);
				});
				var o = $(i, 2);
				oe(o, {
					type: "button",
					variant: "default",
					className: "post-history-nav-button",
					contentLayout: "iconText",
					onClick: () => void xl(),
					children: (e, t) => {
						var r = ex(), i = $(Q(r));
						Y((e) => U(i, ` ${e ?? ""}`), [() => n()("postHistory.showSavedOlderPosts")]), X(e, r);
					},
					$$slots: { default: !0 }
				}), z(r), z(t), X(e, t);
			}, w = (e) => {
				var t = nx(), n = Q(t), r = G(n);
				uo(r, () => `${ul()}
${K(Ei)}`, (e) => {
					var t = C8(), n = G(t), r = (e) => {
						la(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					};
					R(n, (e) => {
						K(I) && e(r);
					}), z(t), Ta(t, () => (e) => rl(K(hi), e, ll)), X(e, t);
				}), z(n), fo(2), X(e, t);
			}, T = H(() => F.isSearchMode && ma && F.state.searchHasNext && (K(na) === null || K(na).key !== ul() || K(na).posts !== F.posts) && (K(I) || F.searchResultStatus === "ready" && F.canLoadOlder)), E = (e) => {
				var t = rx(), n = G(t);
				{
					let e = H(() => !F.canLoadOlder);
					oe(n, {
						type: "button",
						variant: "default",
						className: "post-history-nav-button",
						contentLayout: "iconText",
						get disabled() {
							return K(e);
						},
						onClick: () => void cl(),
						children: (e, t) => {
							var n = ex(), r = $(Q(n));
							Y((e) => U(r, ` ${e ?? ""}`), [() => ol()]), X(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				z(t), X(e, t);
			}, ee = (e) => {
				var t = rx(), n = G(t);
				{
					let e = H(() => !F.canLoadOlder);
					oe(n, {
						type: "button",
						variant: "default",
						className: "post-history-nav-button",
						contentLayout: "iconText",
						get disabled() {
							return K(e);
						},
						onClick: () => void cl(),
						children: (e, t) => {
							var n = ex(), r = $(Q(n));
							Y((e) => U(r, ` ${e ?? ""}`), [() => ol()]), X(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				z(t), X(e, t);
			}, D = (e) => {
				var t = ax(), r = G(t), i = (e) => {
					var t = ix(), r = G(t);
					{
						let e = H(() => n()("postHistory.fetchOlderFromRelaysLoading"));
						la(r, {
							get text() {
								return K(e);
							},
							showLoader: !0,
							loaderSize: 28,
							customClass: "post-history-nav-loading-placeholder"
						});
					}
					z(t), X(e, t);
				}, a = (e) => {
					{
						let t = H(() => !F.canFetchOlderFromRelays || F.isRefetchingAroundCurrentView);
						oe(e, {
							type: "button",
							variant: "primary",
							className: "post-history-nav-button",
							contentLayout: "iconText",
							get disabled() {
								return K(t);
							},
							onClick: () => void Cl(),
							children: (e, t) => {
								var r = B(), i = Q(r), a = (e) => {
									{
										let t = H(() => n()("postHistory.fetchOlderFromRelaysLoading"));
										la(e, {
											get text() {
												return K(t);
											},
											showLoader: !0,
											loaderSize: 28,
											customClass: "post-history-nav-loading-placeholder"
										});
									}
								}, o = (e) => {
									var t = E8(), r = $(Q(t));
									Y((e) => U(r, ` ${e ?? ""}`), [() => n()("postHistory.fetchOlderFromRelays")]), X(e, t);
								};
								R(i, (e) => {
									F.isFetchingOlderFromRelays ? e(a) : e(o, -1);
								}), X(e, r);
							},
							$$slots: { default: !0 }
						});
					}
				};
				R(r, (e) => {
					K(yi) ? e(i) : !K(ha) && (F.canFetchOlderFromRelays || F.isFetchingFromRelays || F.isRefetchingAroundCurrentView) && e(a, 1);
				}), z(t), X(e, t);
			}, k = (e) => {
				var t = ox();
				X(e, t);
			};
			R(y, (e) => {
				F.showSavedPostsBoundary ? e(C) : K(T) ? e(w, 1) : F.isSearchMode && F.canLoadOlder ? e(E, 2) : !F.isSearchMode && F.state.hasOlderLocal && (F.state.listingMode === "sparse" || !ma) ? e(ee, 3) : F.showLocalExhaustedState ? e(D, 4) : F.isSearchMode && F.posts.length > 0 && e(k, 5);
			}), X(e, t);
		};
		R(de, (e) => {
			F.posts.length === 0 && K(ya) ? e(N) : K(ac) ? e(P, 1) : e(fe, -1);
		});
		var pe = $(de, 2), me = (e) => {
			var t = cx(), r = G(t);
			{
				let e = H(() => n()("postHistory.syncing"));
				la(r, {
					get text() {
						return K(e);
					},
					variant: "spinner",
					showLoader: !0,
					loaderSize: 24
				});
			}
			z(t), X(e, t);
		};
		R(pe, (e) => {
			!F.isSearchMode && F.syncStatus === "syncing" && (F.posts.length > 0 || er.running) && e(me);
		}), z(le), vo(le, (e) => L(hi, e), () => K(hi));
		var he = $(le, 2), ge = (e) => {
			var t = dx(), r = G(t), i = (e) => {
				{
					let t = H(() => n()("postHistory.returnToLatest"));
					oe(e, {
						type: "button",
						variant: "default",
						shape: "rounded",
						className: "post-history-latest-button",
						contentLayout: "icon",
						get ariaLabel() {
							return K(t);
						},
						onClick: () => void Tl(),
						children: (e, t) => {
							var n = lx();
							X(e, n);
						},
						$$slots: { default: !0 }
					});
				}
			};
			R(r, (e) => {
				K(bs) && e(i);
			});
			var a = $(r, 2), o = (e) => {
				var t = ux();
				let n;
				var r = G(t);
				rc(r, { get onCollapse() {
					return Sa.collapseFloatingPost;
				} }), z(t), Y(() => n = Co(t, 1, "svelte-9hvdbo", null, n, { "post-history-collapse-beside": K(bs) })), X(e, t);
			};
			R(a, (e) => {
				Sa.floatingCollapseEventId && e(o);
			}), z(t), X(e, t);
		};
		R(he, (e) => {
			(Sa.floatingCollapseEventId || K(bs)) && e(ge);
		});
		var _e = $(he, 2);
		{
			let e = H(() => !!D() && !!O());
			(function(e, t) {
				ss(t, !0), no(e, ev);
				let n = () => ts(ea, "$_", r), [r, i] = To(), a = Z(t, "open", 15), o = H(() => t.result ?? t.progress), s = H(() => t.running ? `postHistory.fullScanPhase.${t.progress?.phase ?? "fetching"}` : t.result ? `postHistory.fullScanStatus.${t.result.status}` : null), c = H(() => {
					let e = {};
					for (let n of t.result?.relays ?? []) if (!(n.status === "completed" && d0(n))) for (let [t, r] of Object.entries(n.issueCounts)) e[t] = (e[t] ?? 0) + (r ?? 0);
					return Object.entries(e);
				});
				function l(e) {
					if (e.status === "running") return e.phase;
					if (e.status === "completed") return e.receivedCount === 0 && !e.hasMatchedLocalEvents && !d0(e) ? "empty" : "completed";
					if (e.status === "cancelled") return "cancelled";
					let t = Object.entries(e.issueCounts).filter(([, e]) => (e ?? 0) > 0).map(([e]) => e);
					return t.length && t.every((e) => e === "timeout" || e === "auth-timeout") ? "timeout" : t.length === 1 && t[0] === "error" ? "error" : "partial";
				}
				{
					let r = (e) => {
						var t = B(), r = Q(t);
						{
							let e = (e, t) => {
								let r = () => (t?.()).props;
								{
									let t = H(() => n()("global.close"));
									oe(e, ho(r, {
										className: "modal-close scan-close-action",
										shape: "square",
										get ariaLabel() {
											return K(t);
										},
										children: (e, t) => {
											var n = _0();
											X(e, n);
										},
										$$slots: { default: !0 }
									}));
								}
							};
							eo(r, () => ia, (t, n) => {
								n(t, {
									child: e,
									$$slots: { child: !0 }
								});
							});
						}
						X(e, t);
					}, i = H(() => n()("postHistory.fullScanTitle")), u = H(() => n()("postHistory.fullScanDescription"));
					lt(e, {
						get onOpenChange() {
							return t.onOpenChange;
						},
						get title() {
							return K(i);
						},
						get description() {
							return K(u);
						},
						contentClass: "post-history-full-scan-dialog",
						footerVariant: "close-button",
						initialFocus: "content",
						get open() {
							return a();
						},
						set open(e) {
							a(e);
						},
						footer: r,
						children: (e, r) => {
							var i = E0(), a = Q(i), u = G(a), d = q(u, !0), f = $(u, 2), p = q(f, !0);
							z(a);
							var m = $(a, 2), h = G(m), g = (e) => {
								var r = v0(), i = Q(r), a = (e) => {
									{
										let r = H(() => !t.canStart);
										oe(e, {
											variant: "primary",
											shape: "square",
											className: "scan-action",
											get disabled() {
												return K(r);
											},
											get onClick() {
												return t.onStart;
											},
											children: (e, t) => {
												fo();
												var r = oo();
												Y((e) => U(r, e), [() => n()("postHistory.fullScanStart")]), X(e, r);
											},
											$$slots: { default: !0 }
										});
									}
								};
								R(i, (e) => {
									t.running || e(a);
								});
								var o = $(i, 2), s = (e) => {
									oe(e, {
										variant: "default",
										shape: "square",
										className: "scan-action",
										get onClick() {
											return t.onCancel;
										},
										children: (e, t) => {
											fo();
											var r = oo();
											Y((e) => U(r, e), [() => n()("postHistory.fullScanCancel")]), X(e, r);
										},
										$$slots: { default: !0 }
									});
								};
								R(o, (e) => {
									t.running && e(s);
								}), X(e, r);
							};
							R(h, (e) => {
								t.result || e(g);
							}), z(m);
							var _ = $(m, 2), v = (e) => {
								var r = y0(), i = G(r), a = (e) => {
									la(e, {
										showLoader: !0,
										loaderSize: 20
									});
								};
								R(i, (e) => {
									t.running && e(a);
								});
								var o = $(i, 2), c = q(o, !0);
								z(r), Y((e) => U(c, e), [() => n()(K(s))]), X(e, r);
							};
							R(_, (e) => {
								K(s) && e(v);
							});
							var y = $(_, 2), b = (e) => {
								var r = T0(), i = Q(r), a = G(i), s = G(a), u = q(s, !0), d = $(s, 2), f = G(d), p = G(f), m = q(p, !0), h = $(p), g = q(h);
								z(f);
								var _ = $(f, 2), v = G(_), y = q(v, !0), b = $(v), x = q(b, !0);
								z(_);
								var S = $(_, 2), C = G(S), w = q(C, !0), T = $(C), E = q(T, !0);
								z(S), z(d), z(a);
								var ee = $(a, 2), D = G(ee), O = q(D, !0), k = $(D, 2), A = G(k), te = G(A), ne = q(te, !0), re = $(te), ie = q(re, !0);
								z(A);
								var ae = $(A, 2), oe = G(ae), se = q(oe, !0), ce = $(oe), le = q(ce, !0);
								z(ae);
								var j = $(ae, 2), ue = (e) => {
									var r = x0(), i = Q(r), a = G(i), o = q(a, !0), s = $(a), l = q(s, !0);
									z(i);
									var u = $(i, 2), d = G(u), f = q(d, !0), p = $(d), m = q(p, !0);
									z(u);
									var h = $(u, 2);
									so(h, 17, () => K(c), ([e, t]) => e, (e, t) => {
										let r = io(() => po(K(t), 2));
										var i = b0(), a = G(i), o = q(a, !0), s = $(a), c = q(s, !0);
										z(i), Y((e) => {
											U(o, e), U(c, K(r)[1]);
										}, [() => n()(`postHistory.fullScanIssue.${K(r)[0]}`)]), X(e, i);
									}), Y((e, t, n, r) => {
										U(o, e), U(l, t), U(f, n), U(m, r);
									}, [
										() => n()("postHistory.fullScanCompletedRelays"),
										() => t.result.relays.filter((e) => e.status === "completed").length,
										() => n()("postHistory.fullScanIncompleteRelays"),
										() => t.result.relays.filter((e) => e.status !== "completed").length
									]), X(e, r);
								};
								R(j, (e) => {
									t.result && e(ue);
								}), z(k), z(ee), z(i);
								var M = $(i, 2), de = G(M), N = G(de), P = q(N, !0), fe = $(N), pe = G(fe), me = G(pe), he = q(me, !0), ge = $(me), _e = q(ge, !0), ve = $(ge), ye = q(ve, !0);
								z(pe), z(fe);
								var F = $(fe);
								so(F, 21, () => K(o).relays, (e) => e.relayUrl, (e, t) => {
									let r = H(() => function(e) {
										if (e.status !== "partial" || l(e) !== "partial") return null;
										let t = Object.entries(e.issueCounts).filter(([, e]) => (e ?? 0) > 0);
										return t.length === 1 ? t[0][0] : null;
									}(K(t))), i = H(() => K(t).status === "completed" && d0(K(t)));
									var a = w0(), o = G(a), s = G(o), c = q(s, !0);
									z(o);
									var u = $(o), d = G(u), f = G(d), p = q(f, !0), m = $(f, 2), h = (e) => {
										{
											let t = H(() => n()("postHistory.fullScanAmbiguityInfo.label"));
											tl(e, {
												side: "top",
												sideOffset: 4,
												get ariaLabel() {
													return K(t);
												},
												children: (e, t) => {
													var r = S0(), i = G(r), a = q(i, !0), o = $(i, 2), s = q(o, !0), c = $(o, 2), l = q(c, !0), u = $(c, 2), d = q(u, !0);
													z(r), Y((e, t, n, r) => {
														U(a, e), U(s, t), U(l, n), U(d, r);
													}, [
														() => n()("postHistory.fullScanAmbiguityInfo.title"),
														() => n()("postHistory.fullScanAmbiguityInfo.bodyCompletion"),
														() => n()("postHistory.fullScanAmbiguityInfo.bodyEose"),
														() => n()("postHistory.fullScanAmbiguityInfo.bodyStatus")
													]), X(e, r);
												},
												$$slots: { default: !0 }
											});
										}
									};
									R(m, (e) => {
										K(i) && e(h);
									}), z(d);
									var g = $(d, 2), _ = (e) => {
										var t = C0(), i = q(t, !0);
										Y((e) => U(i, e), [() => n()(`postHistory.fullScanIssue.${K(r)}`)]), X(e, t);
									};
									R(g, (e) => {
										K(r) && e(_);
									}), z(u);
									var v = $(u), y = q(v, !0);
									z(a), Y((e, n) => {
										as(a, "data-relay-url", K(t).relayUrl), as(s, "title", K(t).relayUrl), U(c, e), U(p, n), U(y, K(t).receivedCount);
									}, [() => function(e) {
										try {
											return new URL(e).host;
										} catch {
											return e;
										}
									}(K(t).relayUrl), () => n()(`postHistory.fullScanRelayStatus.${l(K(t))}`)]), X(e, a);
								}), z(F), z(de), z(M), Y((e, t, n, r, i, a, s, c, l, d, f, p) => {
									U(u, e), U(m, t), U(g, `${K(o).finishedRelayCount ?? ""} / ${K(o).targetRelayCount ?? ""}`), U(y, n), U(x, K(o).receivedCount), U(w, r), U(E, i), U(O, a), U(ne, s), U(ie, K(o).insertedCount), U(se, c), U(le, K(o).updatedCount), U(P, l), U(he, d), U(_e, f), U(ye, p);
								}, [
									() => n()("postHistory.fullScanRetrieval"),
									() => n()("postHistory.fullScanRelays"),
									() => n()("postHistory.fullScanReceived"),
									() => n()("postHistory.importElapsedTime"),
									() => function(e) {
										let t = Math.floor(e / 1e3);
										return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
									}(t.elapsedMs),
									() => n()("postHistory.fullScanSaved"),
									() => n()("postHistory.importInserted"),
									() => n()("postHistory.fullScanUpdated"),
									() => n()("postHistory.fullScanRelayProgress"),
									() => n()("postHistory.fullScanRelayHost"),
									() => n()("postHistory.fullScanRelayState"),
									() => n()("postHistory.fullScanReceived")
								]), X(e, r);
							};
							R(y, (e) => {
								K(o) && e(b);
							}), Y((e, t) => {
								U(d, e), U(p, t);
							}, [() => n()("postHistory.fullScanTitle"), () => n()("postHistory.fullScanDescription")]), X(e, i);
						},
						$$slots: {
							footer: !0,
							default: !0
						}
					});
				}
				co(), i();
			})(_e, {
				get open() {
					return Tn.state.open;
				},
				get running() {
					return Tn.state.running;
				},
				get canStart() {
					return K(e);
				},
				get progress() {
					return Tn.state.progress;
				},
				get result() {
					return Tn.state.result;
				},
				get elapsedMs() {
					return Tn.state.elapsedMs;
				},
				get onOpenChange() {
					return Tn.setOpen;
				},
				onStart: () => void Tn.start(),
				get onCancel() {
					return Tn.cancel;
				}
			});
		}
		var ve = $(_e, 2);
		(function(e, t) {
			ss(t, !0), no(e, l0);
			let n = () => ts(ea, "$_", r), [r, i] = To(), a = Z(t, "open", 15, !1), o = Z(t, "onOpenChange", 3, void 0), s = Z(t, "onImported", 3, void 0), c = V(null), l = V(!1), u = V(null), d = V(null), f = V(0), p = V(0), m = V(0), h = V(lo([])), g = V(0), _ = null, v = null, y = null, b = 0, x = null, S = !1, C = null, w = H(() => K(d)?.processedBytes ?? K(f)), T = H(() => K(d)?.totalBytes ?? K(p)), E = H(() => K(T) <= 0 ? 0 : Math.min(100, Math.max(0, Math.round(K(w) / K(T) * 100)))), ee = H(() => {
				let e = K(h)[0], t = K(h).at(-1);
				if (!e || !t || K(h).length < 3 || t.elapsedMs - e.elapsedMs < 2e3 || K(m) - t.elapsedMs > 1e4 || K(w) <= 0 || K(T) <= 0 || K(w) >= K(T) || K(m) <= e.elapsedMs) return null;
				let n = (t.bytes - e.bytes) / (K(m) - e.elapsedMs), r = (K(T) - K(w)) / n;
				return Number.isFinite(r) && r >= 0 ? r : null;
			}), D = H(() => K(l) ? K(ee) === null ? n()("postHistory.importRemainingTimeCalculating") : O(K(ee)) : K(u)?.status === "completed" || K(u)?.status === "partial" ? O(0) : n()("postHistory.importRemainingTimeUnavailable"));
			function O(e) {
				let t = Math.max(0, Math.floor(e / 1e3)), n = String(t % 60).padStart(2, "0"), r = Math.floor(t / 60), i = r % 60;
				return r < 60 ? `${i}:${n}` : `${Math.floor(r / 60)}:${String(i).padStart(2, "0")}:${n}`;
			}
			function k() {
				y !== null && L(m, Math.max(0, performance.now() - y), !0);
			}
			function A() {
				v !== null && (clearInterval(v), v = null), y = null;
			}
			function te() {
				A(), L(d, null), L(f, 0), L(p, 0), L(m, 0), L(h, [], !0);
			}
			function ne(e) {
				if (e.result.insertedPostCount + e.result.updatedPostCount + e.result.unchangedPostCount + e.result.insertedDeletionRequestCount + e.result.updatedDeletionRequestCount + e.result.unchangedDeletionRequestCount + e.result.savedPayloadCandidateCount === 0 || (K(h).at(-1)?.elapsedMs ?? -1) >= K(m)) return;
				let t = [...K(h), {
					elapsedMs: K(m),
					bytes: e.processedBytes
				}];
				for (; t.length > 1 && t[1].elapsedMs <= K(m) - 1e4;) t.shift();
				L(h, t, !0);
			}
			function re(e) {
				return `translate: -${100 - e}% 0;`;
			}
			let ie = H(() => K(l) ? "postHistory.importReading" : K(u) ? K(u).status === "completed" ? "postHistory.importComplete" : K(u).status === "partial" ? K(u).restoredRangeSaveFailed ? "postHistory.importBackupRangeFailed" : "postHistory.importPartial" : K(u).status === "account-changed" ? "postHistory.importAccountChanged" : K(u).status === "cancelled" ? "postHistory.importCancelled" : "postHistory.importFailed" : null);
			function ae() {
				C?.(), C = null, b += 1, _?.abort(), _ = null, L(l, !1), te(), L(g, 0);
			}
			function se() {
				!K(l) && t.ownerPubkeyHex && K(c)?.click();
			}
			function ce(e) {
				return e ? Array.from(e.types).includes("Files") || e.files.length > 0 : !1;
			}
			function le(e) {
				ce(e.dataTransfer) && (e.preventDefault(), L(g, K(g) + 1));
			}
			function j(e) {
				e.preventDefault(), ce(e.dataTransfer);
			}
			function ue(e) {
				(K(g) !== 0 || ce(e.dataTransfer)) && L(g, Math.max(0, K(g) - 1), !0);
			}
			function M(e) {
				if (e.preventDefault(), !ce(e.dataTransfer)) return;
				L(g, 0);
				let t = e.dataTransfer?.files[0];
				t && de(t);
			}
			async function de(e) {
				if (K(l) || !t.ownerPubkeyHex) return;
				let n = ++b, r = t.ownerPubkeyHex;
				x = r;
				let i = new AbortController();
				_ = i, L(l, !0), L(u, null), L(d, null), L(f, 0), L(p, Number.isFinite(e.size) && e.size > 0 ? e.size : 0, !0), L(h, [], !0), A(), L(m, 0), y = performance.now(), v = setInterval(k, 1e3);
				let o = C1.acquire();
				C = o;
				try {
					let o = await t0.importFile({
						file: e,
						ownerPubkeyHex: r,
						getCurrentPubkeyHex: t.getCurrentPubkeyHex,
						signal: i.signal,
						onProgress: (e) => {
							n === b && a() && (L(d, {
								result: { ...e.result },
								processedBytes: e.processedBytes,
								totalBytes: e.totalBytes
							}, !0), L(f, e.processedBytes, !0), L(p, e.totalBytes, !0), L(u, { ...e.result }, !0), k(), ne(e));
						}
					});
					if (n !== b || !a() || (L(u, o, !0), t.getCurrentPubkeyHex() !== r || t.ownerPubkeyHex !== r)) return;
					if (o.localRevision !== void 0) try {
						if (await nr(Et, r) !== o.localRevision) return;
					} catch {
						return;
					}
					if (n !== b || !a() || t.getCurrentPubkeyHex() !== r) return;
					(o.insertedPostCount + o.updatedPostCount + o.appliedDeletionPostCount > 0 || o.restoredRangeChanged) && await s()?.(o);
				} finally {
					o(), C === o && (C = null), n === b && (L(l, !1), A(), _ = null);
				}
			}
			async function N(e) {
				let t = e.currentTarget, n = t.files?.[0];
				t.value = "", n && await de(n);
			}
			J(() => {
				K(l) && t.ownerPubkeyHex !== x && ae();
			}), J(() => {
				a() && !S ? (L(u, null), L(l, !1), te(), L(g, 0), _ = null, K(c) && (K(c).value = "")) : !a() && S && ae(), S = a();
			}), rs(() => {
				C?.(), C = null, b += 1, _?.abort(), A();
			});
			{
				let r = (e) => {
					var t = B(), r = Q(t);
					{
						let e = (e, t) => {
							let r = () => (t?.()).props;
							{
								let t = H(() => n()("global.close"));
								oe(e, ho(r, {
									className: "modal-close",
									shape: "square",
									get ariaLabel() {
										return K(t);
									},
									children: (e, t) => {
										var n = n0();
										X(e, n);
									},
									$$slots: { default: !0 }
								}));
							}
						};
						eo(r, () => ia, (t, n) => {
							n(t, {
								child: e,
								$$slots: { child: !0 }
							});
						});
					}
					X(e, t);
				}, i = H(() => n()("postHistory.importTitle")), s = H(() => n()("postHistory.importDescription"));
				lt(e, {
					onOpenChange: function(e) {
						e || ae(), o()?.(e);
					},
					get title() {
						return K(i);
					},
					get description() {
						return K(s);
					},
					contentClass: "post-history-import-dialog",
					footerVariant: "close-button",
					initialFocus: "content",
					get open() {
						return a();
					},
					set open(e) {
						a(e);
					},
					footer: r,
					children: (e, r) => {
						var i = c0(), a = Q(i), o = G(a), s = q(o, !0), d = $(o, 2), f = q(d, !0);
						z(a);
						var p = $(a, 2);
						vo(p, (e) => L(c, e), () => K(c));
						var h = $(p, 2);
						let _;
						var v = G(h);
						{
							let e = H(() => K(l) || !t.ownerPubkeyHex), r = H(() => n()("postHistory.importChooseFile"));
							oe(v, {
								className: "post-history-import-file-button",
								variant: "default",
								shape: "rounded",
								get disabled() {
									return K(e);
								},
								get ariaLabel() {
									return K(r);
								},
								onClick: se,
								children: (e, t) => {
									var r = r0(), i = $(Q(r), 2), a = q(i, !0);
									Y((e) => U(a, e), [() => n()("postHistory.importChooseFile")]), X(e, r);
								},
								$$slots: { default: !0 }
							});
						}
						var y = $(v, 2), b = q(y, !0);
						z(h);
						var x = $(h, 2), S = (e) => {
							var t = o0(), r = G(t), i = (e) => {
								var t = i0();
								let r;
								var i = q(t, !0);
								Y((e) => {
									r = Co(t, 1, "import-progress-status svelte-1qfqhib", null, r, { "import-progress-status-error": K(u)?.status === "failed" }), U(i, e);
								}, [() => n()(K(ie))]), X(e, t);
							};
							R(r, (e) => {
								K(ie) && e(i);
							});
							var a = $(r, 2), o = G(a), s = G(o), c = q(s, !0), l = $(s, 2), d = q(l);
							z(o);
							var f = $(o, 2), p = G(f), h = q(p, !0), g = $(p, 2), _ = q(g, !0);
							z(f);
							var v = $(f, 2), y = G(v), b = q(y, !0), x = $(y, 2), S = q(x, !0);
							z(v), z(a);
							var C = $(a, 2);
							{
								let e = H(() => n()("postHistory.importProgressBarLabel")), t = H(() => `${K(E)}%`);
								eo(C, () => rn, (n, r) => {
									r(n, {
										get value() {
											return K(E);
										},
										max: 100,
										get "aria-label"() {
											return K(e);
										},
										get "aria-valuetext"() {
											return K(t);
										},
										class: "import-progress-root",
										children: (e, t) => {
											var n = a0();
											Y((e) => ao(n, e), [() => re(K(E))]), X(e, n);
										},
										$$slots: { default: !0 }
									});
								});
							}
							z(t), Y((e, n, r, i, a) => {
								as(t, "aria-label", e), U(c, n), U(d, `${K(E) ?? ""}%`), U(h, r), U(_, i), U(b, a), U(S, K(D));
							}, [
								() => n()("postHistory.importProgress"),
								() => n()("postHistory.importProgress"),
								() => n()("postHistory.importElapsedTime"),
								() => O(K(m)),
								() => n()("postHistory.importEstimatedRemainingTime")
							]), X(e, t);
						};
						R(x, (e) => {
							(K(l) || K(u)) && e(S);
						});
						var C = $(x, 2), w = (e) => {
							var t = s0(), r = G(t), i = G(r), a = q(i, !0), o = $(i, 2), s = G(o), c = G(s), l = q(c, !0), d = $(c), f = q(d, !0);
							z(s);
							var p = $(s, 2), m = G(p), h = q(m, !0), g = $(m), _ = q(g, !0);
							z(p);
							var v = $(p, 2), y = G(v), b = q(y, !0), x = $(y), S = q(x, !0);
							z(v);
							var C = $(v, 2), w = G(C), T = q(w, !0), E = $(w), ee = q(E, !0);
							z(C);
							var D = $(C, 2), O = G(D), k = q(O, !0), A = $(O), te = q(A, !0);
							z(D);
							var ne = $(D, 2), re = G(ne), ie = q(re, !0), ae = $(re), oe = q(ae, !0);
							z(ne);
							var se = $(ne, 2), ce = G(se), le = q(ce, !0), j = $(ce), ue = q(j, !0);
							z(se), z(o), z(r);
							var M = $(r, 2), de = G(M), N = q(de, !0), P = $(de, 2), fe = G(P), pe = G(fe), me = q(pe, !0), he = $(pe), ge = q(he, !0);
							z(fe);
							var _e = $(fe, 2), ve = G(_e), ye = q(ve, !0), F = $(ve), be = q(F, !0);
							z(_e);
							var xe = $(_e, 2), Se = G(xe), Ce = q(Se, !0), we = $(Se), Te = q(we, !0);
							z(xe);
							var Ee = $(xe, 2), et = G(Ee), tt = q(et, !0), nt = $(et), rt = q(nt, !0);
							z(Ee);
							var it = $(Ee, 2), at = G(it), ot = q(at, !0), st = $(at), ct = q(st, !0);
							z(it);
							var lt = $(it, 2), ut = G(lt), dt = q(ut, !0), ft = $(ut), pt = q(ft, !0);
							z(lt), z(P), z(M);
							var mt = $(M, 2), ht = G(mt), gt = q(ht, !0), _t = $(ht, 2), vt = G(_t), yt = G(vt), bt = q(yt, !0), xt = $(yt), St = q(xt, !0);
							z(vt);
							var Ct = $(vt, 2), wt = G(Ct), Tt = q(wt, !0), Et = $(wt), en = q(Et, !0);
							z(Ct);
							var tn = $(Ct, 2), nn = G(tn), rn = q(nn, !0), an = $(nn), on = q(an, !0);
							z(tn);
							var sn = $(tn, 2), cn = G(sn), ln = q(cn, !0), un = $(cn), dn = q(un, !0);
							z(sn);
							var fn = $(sn, 2), pn = G(fn), mn = q(pn, !0), hn = $(pn), gn = q(hn, !0);
							z(fn);
							var _n = $(fn, 2), vn = G(_n), yn = q(vn, !0), bn = $(vn), xn = q(bn, !0);
							z(_n);
							var Sn = $(_n, 2), Cn = G(Sn), wn = q(Cn, !0), Tn = $(Cn), En = q(Tn, !0);
							z(Sn), z(_t), z(mt), z(t), Y((e, t, n, r, i, o, s, c, d, p, m, g, v, y, x, C, w, E, D, O, A, ne, re) => {
								U(a, e), U(l, t), U(f, K(u).nonEmptyLineCount), U(h, n), U(_, K(u).fileDuplicateCount), U(b, r), U(S, K(u).otherAccountCount), U(T, i), U(ee, K(u).unsupportedKindCount), U(k, o), U(te, K(u).invalidJsonCount), U(ie, s), U(oe, K(u).invalidStructureCount), U(le, c), U(ue, K(u).invalidIdOrSignatureCount), U(N, d), U(me, p), U(ge, K(u).uniquePostEventCount), U(ye, m), U(be, K(u).insertedPostCount), U(Ce, g), U(Te, K(u).updatedPostCount), U(tt, v), U(rt, K(u).unchangedPostCount), U(ot, y), U(ct, K(u).failedPostEventCount), U(dt, x), U(pt, K(u).appliedDeletionPostCount), U(gt, C), U(bt, w), U(St, K(u).uniqueDeletionEventCount), U(Tt, E), U(en, K(u).validDeletionETagCount), U(rn, D), U(on, K(u).insertedDeletionRequestCount), U(ln, O), U(dn, K(u).updatedDeletionRequestCount), U(mn, A), U(gn, K(u).unchangedDeletionRequestCount), U(yn, ne), U(xn, K(u).unsupportedDeletionEventCount), U(wn, re), U(En, K(u).failedDeletionEventCount);
							}, [
								() => n()("postHistory.importInputResults"),
								() => n()("postHistory.importNonEmptyLines"),
								() => n()("postHistory.importFileDuplicates"),
								() => n()("postHistory.importOtherAccount"),
								() => n()("postHistory.importUnsupportedKind"),
								() => n()("postHistory.importInvalidJson"),
								() => n()("postHistory.importInvalidStructure"),
								() => n()("postHistory.importInvalidCrypto"),
								() => n()("postHistory.importPostResults"),
								() => n()("postHistory.importPostEvents"),
								() => n()("postHistory.importInserted"),
								() => n()("postHistory.importUpdated"),
								() => n()("postHistory.importUnchanged"),
								() => n()("postHistory.importPostFailures"),
								() => n()("postHistory.importDeletionApplied"),
								() => n()("postHistory.importDeletionResults"),
								() => n()("postHistory.importDeletionEvents"),
								() => n()("postHistory.importDeletionTags"),
								() => n()("postHistory.importDeletionRequestsInserted"),
								() => n()("postHistory.importDeletionRequestsUpdated"),
								() => n()("postHistory.importDeletionRequestsUnchanged"),
								() => n()("postHistory.importUnsupportedDeletion"),
								() => n()("postHistory.importDeletionFailures")
							]), X(e, t);
						};
						R(C, (e) => {
							K(u) && e(w);
						}), Y((e, t, n, r) => {
							U(s, e), U(f, t), as(p, "aria-label", n), _ = Co(h, 1, "import-drop-zone svelte-1qfqhib", null, _, { "import-drop-zone-active": K(g) > 0 }), U(b, r);
						}, [
							() => n()("postHistory.importTitle"),
							() => n()("postHistory.importDescription"),
							() => n()("postHistory.importChooseFile"),
							() => K(g) > 0 ? n()("postHistory.importDropActive") : n()("postHistory.importDropHint")
						]), _o("change", p, N), is("dragenter", h, le), is("dragover", h, j), is("dragleave", h, ue), is("drop", h, M), X(e, i);
					},
					$$slots: {
						footer: !0,
						default: !0
					}
				});
			}
			co(), i();
		})(ve, {
			get open() {
				return K(wn);
			},
			get ownerPubkeyHex() {
				return D();
			},
			getCurrentPubkeyHex: () => D(),
			onOpenChange: (e) => L(wn, e, !0),
			onImported: hd
		});
		var ye = $(ve, 2);
		ec(ye, {
			get open() {
				return K(ur);
			},
			get rawEvent() {
				return K(dr);
			},
			get resetKey() {
				return K(mr);
			},
			loadPayloadEvent: wu,
			observePayloadStatus: Tu,
			onOpenChange: (e) => L(ur, e, !0)
		});
		var xe = $(ye, 2);
		Cs(xe, {
			get result() {
				return K(Te);
			},
			get saveFailure() {
				return ee();
			},
			get pending() {
				return w();
			},
			get anchor() {
				return K(pi);
			},
			anchorRightOffset: 16,
			get onRetrySave() {
				return T();
			}
		}), z(r);
		var Se = $(r, 2);
		{
			let e = H(() => K(j) && !Tn.state.open && !er.running && !!K(gs)), t = H(() => F.showStatusLoader ? "anchor-bottom-right" : "anchor-center"), r = H(() => !F.showStatusLoader);
			_t(Se, {
				get show() {
					return K(e);
				},
				get variant() {
					return K(t);
				},
				get anchor() {
					return K(pi);
				},
				anchorRightOffset: 16,
				get showInfoIcon() {
					return K(r);
				},
				children: (e, t) => {
					var r = B(), i = Q(r), a = (e) => {
						{
							let t = H(() => K(vs) ? n()(K(gs), { values: K(vs) }) : n()(K(gs))), r = H(() => F.showStatusLoader ? "loading" : "complete"), i = H(() => `status-loading-placeholder post-history-heading-status-placeholder${K(ys) ? " status-error" : ""}`);
							la(e, {
								get text() {
									return K(t);
								},
								get showLoader() {
									return F.showStatusLoader;
								},
								loaderSize: 30,
								get state() {
									return K(r);
								},
								get customClass() {
									return K(i);
								}
							});
						}
					};
					R(i, (e) => {
						K(gs) && e(a);
					}), X(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var Ee = $(Se, 2);
		{
			let e = (e) => {
				var t = fx(), r = G(t), i = q(r, !0), a = $(r, 2), o = q(a, !0);
				z(t), Y((e, t) => {
					U(i, e), U(o, t);
				}, [() => n()("postHistory.deleteRequestDescription"), () => n()("postHistory.deleteRequestWarning")]), X(e, t);
			}, t = H(() => n()("postHistory.deleteRequestTitle")), r = H(() => n()("postHistory.deleteRequestDescription")), i = H(() => Tt.deleteTargetPost && tu(Tt.deleteTargetPost) ? n()("postHistory.deleteSending") : n()("postHistory.deleteConfirm")), a = H(() => n()("postHistory.deleteCancel")), o = H(() => Tt.deleteTargetPost ? tu(Tt.deleteTargetPost) : !1);
			Tr(Ee, {
				get open() {
					return Tt.deleteConfirmOpen;
				},
				get onOpenChange() {
					return Tt.setDeleteConfirmOpen;
				},
				get title() {
					return K(t);
				},
				get description() {
					return K(r);
				},
				get confirmLabel() {
					return K(i);
				},
				get cancelLabel() {
					return K(a);
				},
				confirmVariant: "danger",
				get confirmDisabled() {
					return K(o);
				},
				onConfirm: Ed,
				onCancel: ad,
				contentClass: "post-history-delete-confirm",
				children: e,
				$$slots: { default: !0 }
			});
		}
		var tt = $(Ee, 2);
		{
			let e = (e) => {
				var t = px(), r = G(t), i = q(r, !0);
				z(t), Y((e) => U(i, e), [() => n()("postHistory.deleteLocalHistoryDescription")]), X(e, t);
			}, t = H(() => n()("postHistory.deleteLocalHistoryTitle")), r = H(() => n()("postHistory.deleteLocalHistoryDescription")), i = H(() => n()("postHistory.deleteLocalHistoryConfirm")), a = H(() => n()("postHistory.deleteLocalHistoryCancel"));
			Tr(tt, {
				get title() {
					return K(t);
				},
				get description() {
					return K(r);
				},
				get confirmLabel() {
					return K(i);
				},
				get cancelLabel() {
					return K(a);
				},
				confirmVariant: "danger",
				onConfirm: ef,
				onCancel: xd,
				closeOnConfirm: !1,
				preventCloseWhileConfirming: !0,
				showConfirmSpinner: !0,
				contentClass: "post-history-local-delete-confirm",
				get open() {
					return K(an);
				},
				set open(e) {
					L(an, e, !0);
				},
				children: e,
				$$slots: { default: !0 }
			});
		}
		var nt = $(tt, 2);
		{
			let e = H(() => K(si)[K(ui)]?.src ?? ""), t = H(() => K(si)[K(ui)]?.alt ?? "");
			fn(nt, {
				get src() {
					return K(e);
				},
				get alt() {
					return K(t);
				},
				onClose: wd,
				get mediaList() {
					return K(si);
				},
				get currentIndex() {
					return K(ui);
				},
				onNavigate: Cd,
				get show() {
					return K(fi);
				},
				set show(e) {
					L(fi, e, !0);
				}
			});
		}
		var it = $(nt, 2);
		_t(it, {
			get show() {
				return en.showCopyFloatingMessage;
			},
			get x() {
				return en.copyFloatingMessageX;
			},
			get y() {
				return en.copyFloatingMessageY;
			},
			children: (e, t) => {
				var r = Sb(), i = q(r, !0);
				Y((e) => U(i, e), [() => n()("postHistory.copied")]), X(e, r);
			},
			$$slots: { default: !0 }
		});
		var ot = $(it, 2);
		_t(ot, {
			get show() {
				return K(vr);
			},
			get x() {
				return K(yr);
			},
			get y() {
				return K(br);
			},
			children: (e, t) => {
				var r = Sb(), i = q(r, !0);
				Y((e) => U(i, e), [() => n()(K(xr))]), X(e, r);
			},
			$$slots: { default: !0 }
		});
		var ct = $(ot, 2);
		_t(ct, {
			get show() {
				return er.showMessage;
			},
			variant: "top-right",
			children: (e, t) => {
				var r = Sb(), i = q(r, !0);
				Y((e) => U(i, e), [() => n()(er.messageKey, { values: er.messageValues })]), X(e, r);
			},
			$$slots: { default: !0 }
		}), Y(() => {
			ue = Co(le, 1, `post-history-container${ma && !F.isSearchMode && F.state.listingMode === "contiguous" ? " post-history-auto-load-enabled" : ""}`, "svelte-9hvdbo", ue, { "post-history-latest-reserved": K(bs) }), as(le, "aria-busy", K(nc) || K(_i) || K(I) ? "true" : "false");
		}), is("scroll", le, function(...e) {
			wa.handleHistoryScroll?.apply(this, e);
		}), X(e, t);
	};
	R(rf, (e) => {
		K(j) && e(af);
	}), X(e, nf);
	var of = co(tf);
	return i(), of;
}
export { gx as default };
