import { $n as e, $o as t, $s as n, An as r, Ao as i, As as a, At as o, B as s, Bo as c, Ci as l, Cn as u, Co as d, Ct as f, Dn as p, Dr as m, Ds as h, Ea as g, En as _, Eo as v, Er as y, Es as b, Et as x, Fn as S, Fo as C, Fs as w, Gi as T, Go as E, Gs as D, Gt as O, Ha as ee, Ho as k, Hs as A, Ht as te, In as j, Io as ne, It as re, Jc as ie, Ji as ae, Jl as oe, Jn as se, Jo as ce, Js as le, Ki as ue, Ko as M, Ks as de, Kt as N, Ln as fe, Lo as pe, Mn as me, Mo as he, Nn as ge, No as _e, Ns as ve, Oa as P, On as ye, Oo as be, Os as xe, Pn as Se, Po as Ce, Qa as we, Qi as Te, Qs as Ee, Qt as et, Ra as tt, Rl as nt, Ro as rt, So as it, Ss as at, St as ot, Tn as st, To as ct, Ts as lt, Tt as ut, Ui as dt, Us as ft, Va as pt, Vs as mt, Vt as ht, Wn as gt, Ws as _t, Wt as vt, Xc as yt, Xn as bt, Xo as xt, Xs as St, Xt as Ct, Yc as wt, Yi as Tt, Yn as Et, Yo as en, Ys as tn, Zn as nn, Zo as rn, Zs as an, _ as on, _a as sn, _l as cn, _o as ln, _s as un, _t as dn, ar as fn, b as pn, ba as mn, bo as hn, bs as gn, bt as _n, cl as vn, co as yn, cs as bn, dc as xn, ds as Sn, dt as Cn, ec as wn, el as Tn, eo as En, er, es as tr, fc as nr, fl as rr, fs as ir, ft as ar, g as or, gl as sr, gs as cr, h as lr, hs as ur, ht as dr, in as fr, io as pr, ir as mr, jn as hr, jo as gr, kc as _r, kn as vr, ko as yr, ks as br, kt as xr, ll as Sr, lo as Cr, ls as wr, ms as Tr, mt as Er, nc as ei, no as ti, nr as ni, ns as F, ol as ri, oo as ii, os as ai, p as oi, pa as si, ps as ci, pt as li, qo as ui, qs as di, qt as fi, rc as pi, rl as mi, rr as hi, rs as gi, sa as _i, sl as vi, so as yi, ss as bi, tc as xi, to as Si, tr as Ci, ts as wi, u as Ti, uc as Ei, ul as ea, un as ta, us as na, ut as ra, v as ia, vo as aa, vs as oa, vt as sa, wa as ca, wi as la, ws as ua, wt as da, x as fa, xo as pa, xt as ma, y as I, yi as ha, yo as ga, ys as _a, yt as va, zo as ya, zt as ba } from "./App-B3jIg9zH.js";
import { $ as xa, A as Sa, At as Ca, B as wa, Ct as Ta, D as Ea, E as eo, F as L, I as to, It as no, J as R, K as z, M as ro, Mt as io, Nt as B, O as ao, Q as oo, R as so, Rt as co, U as V, V as H, X as lo, Z as uo, _t as fo, a as po, at as mo, b as ho, dt as go, et as _o, f as vo, ft as yo, g as bo, gt as U, ht as W, i as xo, it as G, kt as So, lt as K, mt as q, n as Co, o as wo, ot as To, pt as J, q as Y, r as X, s as Eo, t as es, ut as ts, wt as Z, x as ns, xt as Q, y as rs, yt as $ } from "./index-client-B10c4WQM.js";
import { n as is } from "./appRuntimeEnvironment-BuaWUgFN.js";
import { a as as, i as os, n as ss, o as cs, r as ls, s as us, t as ds } from "./structuralSharing-BSRPU4gy.js";
import { t as fs } from "./EmptyStamp-BN7ku1dg.js";
import { a as ps, c as ms, d as hs, f as gs, i as _s, n as vs, o as ys, p as bs, r as xs, s as Ss, t as Cs, u as ws } from "./usePostHistoryPostActionUiController.svelte-CJF-5wIB.js";
import { _ as Ts, c as Es, d as ec, f as tc, h as nc, i as rc, l as ic, m as ac, o as oc, p as sc, r as cc, s as lc, t as uc, u as dc } from "./usePostHistoryCopyNevent.svelte-svoeA_vd.js";
import { t as fc } from "./menu-separator-DBpEqA2z.js";
import { a as pc, i as mc, n as hc, o as gc, r as _c, s as vc, u as yc } from "./postHistoryEventUtils-DDKfW0Mw.js";
import { n as bc } from "./nostrHexUtils-BhxhwxcH.js";
import { c as xc, s as Sc } from "./esm-BEXCbRCR.js";
import { t as Cc } from "./InfoPopoverButton-CfnBmI0T.js";
import { n as wc } from "./relayConfigUtils-BsaTexZJ.js";
import { n as Tc, t as Ec } from "./listEdgeObserver-CuC4q6YD.js";
import { n as el } from "./sensitiveContentPayloadReader-BtLZvojs.js";
function tl(e, t) {
	return e - t * Math.floor(e / t);
}
var nl = 1721426;
function rl(e, t, n, r) {
	t = al(e, t);
	let i = t - 1, a = -2;
	return n <= 2 ? a = 0 : il(t) && (a = -1), 1721425 + 365 * i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + Math.floor((367 * n - 362) / 12 + a + r);
}
function il(e) {
	return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
}
function al(e, t) {
	return e === "BC" ? 1 - t : t;
}
function ol(e) {
	let t = "AD";
	return e <= 0 && (t = "BC", e = 1 - e), [t, e];
}
var sl = {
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
}, cl = class {
	fromJulianDay(e) {
		let t = e, n = t - nl, r = Math.floor(n / 146097), i = tl(n, 146097), a = Math.floor(i / 36524), o = tl(i, 36524), s = Math.floor(o / 1461), c = tl(o, 1461), l = Math.floor(c / 365), [u, d] = ol(r * 400 + a * 100 + s * 4 + l + +(a !== 4 && l !== 4)), f = t - rl(u, d, 1, 1), p = 2;
		t < rl(u, d, 3, 1) ? p = 0 : il(d) && (p = 1);
		let m = Math.floor(((f + p) * 12 + 373) / 367);
		return new wd(u, d, m, t - rl(u, d, m, 1) + 1);
	}
	toJulianDay(e) {
		return rl(e.era, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		return sl[il(e.year) ? "leapyear" : "standard"][e.month - 1];
	}
	getMonthsInYear(e) {
		return 12;
	}
	getDaysInYear(e) {
		return il(e.year) ? 366 : 365;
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
}, ll = {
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
function ul(e, t) {
	return t = du(t, e.calendar), e.era === t.era && e.year === t.year && e.month === t.month && e.day === t.day;
}
function dl(e, t) {
	return t = du(t, e.calendar), e = bl(e), t = bl(t), e.era === t.era && e.year === t.year && e.month === t.month;
}
var fl = {
	sun: 0,
	mon: 1,
	tue: 2,
	wed: 3,
	thu: 4,
	fri: 5,
	sat: 6
};
function pl(e, t, n) {
	let r = e.calendar.toJulianDay(e), i = n ? fl[n] : wl(t), a = Math.ceil(r + 1 - i) % 7;
	return a < 0 && (a += 7), a;
}
function ml(e) {
	return lu(function(e) {
		return cu(Date.now(), e);
	}(e));
}
function hl(e, t) {
	return e.calendar.toJulianDay(e) - t.calendar.toJulianDay(t);
}
function gl(e, t) {
	return _l(e) - _l(t);
}
function _l(e) {
	return e.hour * 36e5 + e.minute * 6e4 + e.second * 1e3 + e.millisecond;
}
var vl = null;
function yl() {
	return vl ??= new Intl.DateTimeFormat().resolvedOptions().timeZone;
}
function bl(e) {
	return e.subtract({ days: e.day - 1 });
}
var xl = /* @__PURE__ */ new Map(), Sl = /* @__PURE__ */ new Map();
function Cl(e) {
	if (Intl.Locale) {
		let t = xl.get(e);
		return t || (t = new Intl.Locale(e).maximize().region) && xl.set(e, t), t;
	}
	let t = e.split("-")[1];
	return t === "u" ? void 0 : t;
}
function wl(e) {
	let t = Sl.get(e);
	if (!t) {
		if (Intl.Locale) {
			let n = new Intl.Locale(e);
			if ("getWeekInfo" in n && (t = n.getWeekInfo())) return Sl.set(e, t), t.firstDay;
		}
		let n = Cl(e);
		if (e.includes("-fw-")) {
			let n = e.split("-fw-")[1].split("-")[0];
			t = n === "mon" ? { firstDay: 1 } : n === "tue" ? { firstDay: 2 } : n === "wed" ? { firstDay: 3 } : n === "thu" ? { firstDay: 4 } : n === "fri" ? { firstDay: 5 } : n === "sat" ? { firstDay: 6 } : { firstDay: 0 };
		} else t = e.includes("-ca-iso8601") ? { firstDay: 1 } : { firstDay: n && ll[n] || 0 };
		Sl.set(e, t);
	}
	return t.firstDay;
}
function Tl(e) {
	return e = du(e, new cl()), El(al(e.era, e.year), e.month, e.day, e.hour, e.minute, e.second, e.millisecond);
}
function El(e, t, n, r, i, a, o) {
	let s = /* @__PURE__ */ new Date();
	return s.setUTCHours(r, i, a, o), s.setUTCFullYear(e, t - 1, n), s.getTime();
}
function eu(e, t) {
	if (t === "UTC") return 0;
	if (e > 0 && t === yl()) return new Date(e).getTimezoneOffset() * -6e4;
	let { year: n, month: r, day: i, hour: a, minute: o, second: s } = nu(e, t);
	return El(n, r, i, a, o, s, 0) - Math.floor(e / 1e3) * 1e3;
}
var tu = /* @__PURE__ */ new Map();
function nu(e, t) {
	let n = tu.get(t);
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
	}), tu.set(t, n));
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
var ru = 864e5;
function iu(e, t, n, r) {
	return (n === r ? [n] : [n, r]).filter((n) => au(e, t, n));
}
function au(e, t, n) {
	let r = nu(n, t);
	return e.year === r.year && e.month === r.month && e.day === r.day && e.hour === r.hour && e.minute === r.minute && e.second === r.second;
}
function ou(e, t, n = "compatible") {
	let r = uu(e);
	if (t === "UTC") return Tl(r);
	if (t === yl() && n === "compatible") {
		r = du(r, new cl());
		let e = /* @__PURE__ */ new Date(), t = al(r.era, r.year);
		return e.setFullYear(t, r.month - 1, r.day), e.setHours(r.hour, r.minute, r.second, r.millisecond), e.getTime();
	}
	let i = Tl(r), a = eu(i - ru, t), o = eu(i + ru, t), s = iu(r, t, i - a, i - o);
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
function su(e, t, n = "compatible") {
	return new Date(ou(e, t, n));
}
function cu(e, t) {
	let n = eu(e, t), r = new Date(e + n), i = r.getUTCFullYear(), a = r.getUTCMonth() + 1, o = r.getUTCDate(), s = r.getUTCHours(), c = r.getUTCMinutes(), l = r.getUTCSeconds(), u = r.getUTCMilliseconds();
	return new tf(i < 1 ? "BC" : "AD", i < 1 ? -i + 1 : i, a, o, t, n, s, c, l, u);
}
function lu(e) {
	return new wd(e.calendar, e.era, e.year, e.month, e.day);
}
function uu(e, t) {
	let n = 0, r = 0, i = 0, a = 0;
	if ("timeZone" in e) ({hour: n, minute: r, second: i, millisecond: a} = e);
	else if ("hour" in e && !t) return e;
	return t && ({hour: n, minute: r, second: i, millisecond: a} = t), new Ed(e.calendar, e.era, e.year, e.month, e.day, n, r, i, a);
}
function du(e, t) {
	if (function(e, t) {
		return e.isEqual?.call(e, t) ?? t.isEqual?.call(t, e) ?? e.identifier === t.identifier;
	}(e.calendar, t)) return e;
	let n = t.fromJulianDay(e.calendar.toJulianDay(e)), r = e.copy();
	return r.calendar = t, r.era = n.era, r.year = n.year, r.month = n.month, r.day = n.day, bu(r), r;
}
function fu(e, t, n) {
	return e instanceof tf ? e.timeZone === t ? e : function(e, t) {
		return du(cu(Tl(e) - e.offset, t), e.calendar);
	}(e, t) : cu(ou(e, t, n), t);
}
function pu(e) {
	let t = Tl(e) - e.offset;
	return new Date(t);
}
var mu = 36e5;
function hu(e, t) {
	let n = e.copy(), r = "hour" in n ? function(e, t) {
		return e.hour += t.hours || 0, e.minute += t.minutes || 0, e.second += t.seconds || 0, e.millisecond += t.milliseconds || 0, Tu(e);
	}(n, t) : 0;
	gu(n, t.years || 0), n.calendar.balanceYearMonth && n.calendar.balanceYearMonth(n, e), n.month += t.months || 0, _u(n), yu(n), n.day += (t.weeks || 0) * 7, n.day += t.days || 0, n.day += r, vu(n), n.calendar.balanceDate && n.calendar.balanceDate(n), n.year < 1 && (n.year = 1, n.month = 1, n.day = 1);
	let i = n.calendar.getYearsInEra(n);
	if (n.year > i) {
		var a;
		let e = (a = n.calendar).isInverseEra?.call(a, n);
		n.year = i, n.month = e ? 1 : n.calendar.getMonthsInYear(n), n.day = e ? 1 : n.calendar.getDaysInMonth(n);
	}
	n.month < 1 && (n.month = 1, n.day = 1);
	let o = n.calendar.getMonthsInYear(n);
	return n.month > o && (n.month = o, n.day = n.calendar.getDaysInMonth(n)), n.day = Math.max(1, Math.min(n.calendar.getDaysInMonth(n), n.day)), n;
}
function gu(e, t) {
	var n;
	(n = e.calendar).isInverseEra?.call(n, e) && (t = -t), e.year += t;
}
function _u(e) {
	for (; e.month < 1;) gu(e, -1), e.month += e.calendar.getMonthsInYear(e);
	let t = 0;
	for (; e.month > (t = e.calendar.getMonthsInYear(e));) e.month -= t, gu(e, 1);
}
function vu(e) {
	for (; e.day < 1;) e.month--, _u(e), e.day += e.calendar.getDaysInMonth(e);
	for (; e.day > e.calendar.getDaysInMonth(e);) e.day -= e.calendar.getDaysInMonth(e), e.month++, _u(e);
}
function yu(e) {
	e.month = Math.max(1, Math.min(e.calendar.getMonthsInYear(e), e.month)), e.day = Math.max(1, Math.min(e.calendar.getDaysInMonth(e), e.day));
}
function bu(e) {
	e.calendar.constrainDate && e.calendar.constrainDate(e), e.year = Math.max(1, Math.min(e.calendar.getYearsInEra(e), e.year)), yu(e);
}
function xu(e) {
	let t = {};
	for (let n in e) typeof e[n] == "number" && (t[n] = -e[n]);
	return t;
}
function Su(e, t) {
	return hu(e, xu(t));
}
function Cu(e, t) {
	let n = e.copy();
	return t.era != null && (n.era = t.era), t.year != null && (n.year = t.year), t.month != null && (n.month = t.month), t.day != null && (n.day = t.day), bu(n), n;
}
function wu(e, t) {
	let n = e.copy();
	return t.hour != null && (n.hour = t.hour), t.minute != null && (n.minute = t.minute), t.second != null && (n.second = t.second), t.millisecond != null && (n.millisecond = t.millisecond), Eu(n), n;
}
function Tu(e) {
	e.second += Math.floor(e.millisecond / 1e3), e.millisecond = ed(e.millisecond, 1e3), e.minute += Math.floor(e.second / 60), e.second = ed(e.second, 60), e.hour += Math.floor(e.minute / 60), e.minute = ed(e.minute, 60);
	let t = Math.floor(e.hour / 24);
	return e.hour = ed(e.hour, 24), t;
}
function Eu(e) {
	e.millisecond = Math.max(0, Math.min(e.millisecond, 1e3)), e.second = Math.max(0, Math.min(e.second, 59)), e.minute = Math.max(0, Math.min(e.minute, 59)), e.hour = Math.max(0, Math.min(e.hour, 23));
}
function ed(e, t) {
	let n = e % t;
	return n < 0 && (n += t), n;
}
function td(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "era": {
			let t = e.calendar.getEras(), a = t.indexOf(e.era);
			if (a < 0) throw Error("Invalid era: " + e.era);
			a = rd(a, n, 0, t.length - 1, r?.round), i.era = t[a], bu(i);
			break;
		}
		case "year":
			var a;
			(a = i.calendar).isInverseEra?.call(a, i) && (n = -n), i.year = rd(e.year, n, -1e400, 9999, r?.round), i.year === -1e400 && (i.year = 1), i.calendar.balanceYearMonth && i.calendar.balanceYearMonth(i, e);
			break;
		case "month":
			i.month = rd(e.month, n, 1, e.calendar.getMonthsInYear(e), r?.round);
			break;
		case "day":
			i.day = rd(e.day, n, 1, e.calendar.getDaysInMonth(e), r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return e.calendar.balanceDate && e.calendar.balanceDate(i), bu(i), i;
}
function nd(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "hour": {
			let t = e.hour, a = 0, o = 23;
			if (r?.hourCycle === 12) {
				let e = t >= 12;
				a = e ? 12 : 0, o = e ? 23 : 11;
			}
			i.hour = rd(t, n, a, o, r?.round);
			break;
		}
		case "minute":
			i.minute = rd(e.minute, n, 0, 59, r?.round);
			break;
		case "second":
			i.second = rd(e.second, n, 0, 59, r?.round);
			break;
		case "millisecond":
			i.millisecond = rd(e.millisecond, n, 0, 999, r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return i;
}
function rd(e, t, n, r, i = !1) {
	if (i) {
		(e += Math.sign(t)) < n && (e = r);
		let i = Math.abs(t);
		(e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i) > r && (e = n);
	} else (e += t) < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function id(e, t) {
	let n;
	return n = t.years != null && t.years !== 0 || t.months != null && t.months !== 0 || t.weeks != null && t.weeks !== 0 || t.days != null && t.days !== 0 ? ou(hu(uu(e), {
		years: t.years,
		months: t.months,
		weeks: t.weeks,
		days: t.days
	}), e.timeZone) : Tl(e) - e.offset, n += t.milliseconds || 0, n += (t.seconds || 0) * 1e3, n += (t.minutes || 0) * 6e4, n += (t.hours || 0) * 36e5, du(cu(n, e.timeZone), e.calendar);
}
function ad(e, t) {
	return id(e, xu(t));
}
function od(e, t, n, r) {
	switch (t) {
		case "hour": {
			let t = 0, i = 23;
			if (r?.hourCycle === 12) {
				let n = e.hour >= 12;
				t = n ? 12 : 0, i = n ? 23 : 11;
			}
			let a = uu(e), o = du(wu(a, { hour: t }), new cl()), s = [ou(o, e.timeZone, "earlier"), ou(o, e.timeZone, "later")].filter((t) => cu(t, e.timeZone).day === o.day)[0], c = du(wu(a, { hour: i }), new cl()), l = [ou(c, e.timeZone, "earlier"), ou(c, e.timeZone, "later")].filter((t) => cu(t, e.timeZone).day === c.day).pop(), u = Tl(e) - e.offset, d = Math.floor(u / mu), f = u % mu;
			return u = rd(d, n, Math.floor(s / mu), Math.floor(l / mu), r?.round) * mu + f, du(cu(u, e.timeZone), e.calendar);
		}
		case "minute":
		case "second":
		case "millisecond": return nd(e, t, n, r);
		case "era":
		case "year":
		case "month":
		case "day": return du(cu(ou(td(uu(e), t, n, r), e.timeZone), e.timeZone), e.calendar);
		default: throw Error("Unsupported field " + t);
	}
}
function sd(e, t, n) {
	let r = uu(e), i = wu(Cu(r, t), t);
	return i.compare(r) === 0 ? e : du(cu(ou(i, e.timeZone, n), e.timeZone), e.calendar);
}
var cd = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})$/, ld = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?$/, ud = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?(?:([+-]\d{2})(?::?(\d{2}))?(?::?(\d{2}))?)?\[(.*?)\]$/, dd = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?(?:(?:([+-]\d{2})(?::?(\d{2}))?)|Z)$/;
function fd(e) {
	let t = e.match(cd);
	if (!t) throw dd.test(e) ? Error(`Invalid ISO 8601 date string: ${e}. Use parseAbsolute() instead.`) : Error("Invalid ISO 8601 date string: " + e);
	let n = new wd(hd(t[1], 0, 9999), hd(t[2], 1, 12), 1);
	return n.day = hd(t[3], 1, n.calendar.getDaysInMonth(n)), n;
}
function pd(e) {
	let t = e.match(ld);
	if (!t) throw dd.test(e) ? Error(`Invalid ISO 8601 date time string: ${e}. Use parseAbsolute() instead.`) : Error("Invalid ISO 8601 date time string: " + e);
	let n = hd(t[1], -9999, 9999), r = new Ed(n < 1 ? "BC" : "AD", n < 1 ? -n + 1 : n, hd(t[2], 1, 12), 1, t[4] ? hd(t[4], 0, 23) : 0, t[5] ? hd(t[5], 0, 59) : 0, t[6] ? hd(t[6], 0, 59) : 0, t[7] ? hd(t[7], 0, 1e400) * 1e3 : 0);
	return r.day = hd(t[3], 0, r.calendar.getDaysInMonth(r)), r;
}
function md(e, t) {
	let n = e.match(ud);
	if (!n) throw Error("Invalid ISO 8601 date time string: " + e);
	let r = hd(n[1], -9999, 9999), i = new tf(r < 1 ? "BC" : "AD", r < 1 ? -r + 1 : r, hd(n[2], 1, 12), 1, n[11], 0, n[4] ? hd(n[4], 0, 23) : 0, n[5] ? hd(n[5], 0, 59) : 0, n[6] ? hd(n[6], 0, 59) : 0, n[7] ? hd(n[7], 0, 1e400) * 1e3 : 0);
	i.day = hd(n[3], 0, i.calendar.getDaysInMonth(i));
	let a = uu(i), o;
	if (n[8]) {
		let e = hd(n[8], -23, 23);
		if (i.offset = Math.sign(e) * (Math.abs(e) * 36e5 + hd(n[9] ?? "0", 0, 59) * 6e4 + hd(n[10] ?? "0", 0, 59) * 1e3), o = Tl(i) - i.offset, !function(e, t) {
			let n = Tl(e);
			return iu(e, t, n - eu(n - ru, t), n - eu(n + ru, t));
		}(a, i.timeZone).includes(o)) throw Error(`Offset ${yd(i.offset)} is invalid for ${vd(i)} in ${i.timeZone}`);
	} else o = ou(uu(a), i.timeZone, t);
	return cu(o, i.timeZone);
}
function hd(e, t, n) {
	let r = Number(e);
	if (r < t || r > n) throw RangeError(`Value out of range: ${t} <= ${r} <= ${n}`);
	return r;
}
function gd(e) {
	return `${String(e.hour).padStart(2, "0")}:${String(e.minute).padStart(2, "0")}:${String(e.second).padStart(2, "0")}${e.millisecond ? String(e.millisecond / 1e3).slice(1) : ""}`;
}
function _d(e) {
	let t = du(e, new cl()), n;
	return n = t.era === "BC" ? t.year === 1 ? "0000" : "-" + String(Math.abs(1 - t.year)).padStart(6, "00") : String(t.year).padStart(4, "0"), `${n}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
}
function vd(e) {
	return `${_d(e)}T${gd(e)}`;
}
function yd(e) {
	let t = Math.sign(e) < 0 ? "-" : "+";
	e = Math.abs(e);
	let n = Math.floor(e / 36e5), r = Math.floor(e % 36e5 / 6e4), i = Math.floor(e % 36e5 % 6e4 / 1e3), a = `${t}${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
	return i !== 0 && (a += `:${String(i).padStart(2, "0")}`), a;
}
function bd(e) {
	return `${vd(e)}${yd(e.offset)}[${e.timeZone}]`;
}
function xd(e, t, n) {
	(function(e, t) {
		if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
	})(e, t), t.set(e, n);
}
function Sd(e) {
	let t = typeof e[0] == "object" ? e.shift() : new cl(), n;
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
var Cd = /*#__PURE__*/ new WeakMap(), wd = class e {
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day) : new e(this.calendar, this.year, this.month, this.day);
	}
	add(e) {
		return hu(this, e);
	}
	subtract(e) {
		return Su(this, e);
	}
	set(e) {
		return Cu(this, e);
	}
	cycle(e, t, n) {
		return td(this, e, t, n);
	}
	toDate(e) {
		return su(this, e);
	}
	toString() {
		return _d(this);
	}
	compare(e) {
		return hl(this, e);
	}
	constructor(...e) {
		xd(this, Cd, {
			writable: !0,
			value: void 0
		});
		let [t, n, r, i, a] = Sd(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, bu(this);
	}
}, Td = /*#__PURE__*/ new WeakMap(), Ed = class e {
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return hu(this, e);
	}
	subtract(e) {
		return Su(this, e);
	}
	set(e) {
		return Cu(wu(this, e), e);
	}
	cycle(e, t, n) {
		switch (e) {
			case "era":
			case "year":
			case "month":
			case "day": return td(this, e, t, n);
			default: return nd(this, e, t, n);
		}
	}
	toDate(e, t) {
		return su(this, e, t);
	}
	toString() {
		return vd(this);
	}
	compare(e) {
		let t = hl(this, e);
		return t === 0 ? gl(this, uu(e)) : t;
	}
	constructor(...e) {
		xd(this, Td, {
			writable: !0,
			value: void 0
		});
		let [t, n, r, i, a] = Sd(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, bu(this);
	}
}, ef = /*#__PURE__*/ new WeakMap(), tf = class e {
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return id(this, e);
	}
	subtract(e) {
		return ad(this, e);
	}
	set(e, t) {
		return sd(this, e, t);
	}
	cycle(e, t, n) {
		return od(this, e, t, n);
	}
	toDate() {
		return pu(this);
	}
	toString() {
		return bd(this);
	}
	toAbsoluteString() {
		return this.toDate().toISOString();
	}
	compare(e) {
		return this.toDate().getTime() - fu(e, this.timeZone).toDate().getTime();
	}
	constructor(...e) {
		xd(this, ef, {
			writable: !0,
			value: void 0
		});
		let [t, n, r, i, a] = Sd(e), o = e.shift(), s = e.shift();
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.timeZone = o, this.offset = s, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, bu(this);
	}
}, nf = /* @__PURE__ */ new Map(), rf = class {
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
		return lf() && (this.resolvedHourCycle ||= uf(e.locale, this.options), e.hourCycle = this.resolvedHourCycle, e.hour12 = this.resolvedHourCycle === "h11" || this.resolvedHourCycle === "h12"), e.calendar === "ethiopic-amete-alem" && (e.calendar = "ethioaa"), e;
	}
	constructor(e, t = {}) {
		this.formatter = of(e, t), this.options = t;
	}
}, af = {
	true: { ja: "h11" },
	false: {}
};
function of(e, t = {}) {
	if (typeof t.hour12 == "boolean" && (sf ??= new Intl.DateTimeFormat("en-US", {
		hour: "numeric",
		hour12: !1
	}).format(new Date(2020, 2, 3, 0)) === "24")) {
		t = { ...t };
		let n = af[String(t.hour12)][e.split("-")[0]], r = t.hour12 ? "h12" : "h23";
		t.hourCycle = n ?? r, delete t.hour12;
	}
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (nf.has(n)) return nf.get(n);
	let r = new Intl.DateTimeFormat(e, t);
	return nf.set(n, r), r;
}
var sf = null, cf = null;
function lf() {
	return cf ??= new Intl.DateTimeFormat("fr", {
		hour: "numeric",
		hour12: !1
	}).resolvedOptions().hourCycle === "h12";
}
function uf(e, t) {
	if (!t.timeStyle && !t.hour) return;
	e = e.replace(/(-u-)?-nu-[a-zA-Z0-9]+/, ""), e += (e.includes("-u-") ? "" : "-u") + "-nu-latn";
	let n = of(e, {
		...t,
		timeZone: void 0
	}), r = parseInt(n.formatToParts(new Date(2020, 2, 3, 0)).find((e) => e.type === "hour").value, 10), i = parseInt(n.formatToParts(new Date(2020, 2, 3, 23)).find((e) => e.type === "hour").value, 10);
	if (r === 0 && i === 23) return "h23";
	if (r === 24 && i === 23) return "h24";
	if (r === 0 && i === 11) return "h11";
	if (r === 12 && i === 11) return "h12";
	throw Error("Unexpected hour cycle result");
}
function df(e) {
	if (!be || !e) return null;
	let n = e.querySelector("[data-bits-announcer]"), r = (t) => {
		let n = e.createElement("div");
		return n.role = "log", n.ariaLive = t, n.setAttribute("aria-relevant", "additions"), n;
	};
	if (!yr(n)) {
		let i = e.createElement("div");
		i.style.cssText = t, i.setAttribute("data-bits-announcer", ""), i.appendChild(r("assertive")), i.appendChild(r("polite")), n = i, e.body.insertBefore(n, e.body.firstChild);
	}
	return { getLog: (e) => {
		if (!yr(n)) return null;
		let t = n.querySelector(`[aria-live="${e}"]`);
		return yr(t) ? t : null;
	} };
}
function ff(e) {
	let t = df(e);
	return { announce: function(n, r = "assertive", i = 7500) {
		if (!t || !be || !e) return;
		let a = t.getLog(r), o = e.createElement("div");
		return n = typeof n == "number" ? n.toString() : n === null ? "Empty" : n.trim(), o.innerText = n, r === "assertive" ? a?.replaceChildren(o) : a?.appendChild(o), setTimeout(() => {
			o.remove();
		}, i);
	} };
}
var pf = {
	defaultValue: void 0,
	granularity: "day"
};
function mf(e) {
	let { defaultValue: t, granularity: n, minValue: r, maxValue: i } = {
		...pf,
		...e
	};
	if (Array.isArray(t) && t.length) return t[t.length - 1];
	if (t && !Array.isArray(t)) return t;
	{
		let e = /* @__PURE__ */ new Date();
		r && e < r.toDate(yl()) ? e = r.toDate(yl()) : i && e > i.toDate(yl()) && (e = i.toDate(yl()));
		let t = e.getFullYear(), a = e.getMonth() + 1, o = e.getDate();
		return [
			"hour",
			"minute",
			"second"
		].includes(n ?? "day") ? new Ed(t, a, o, 0, 0, 0) : new wd(t, a, o);
	}
}
function hf(e, t) {
	let n;
	return (n = t instanceof tf ? md(e) : t instanceof Ed ? pd(e) : fd(e)).calendar === t.calendar ? n : du(n, t.calendar);
}
function gf(e, t = yl()) {
	return e instanceof tf ? e.toDate() : e.toDate(t);
}
function _f(e) {
	if (e instanceof wd) return "date";
	if (e instanceof Ed) return "datetime";
	if (e instanceof tf) return "zoneddatetime";
	throw Error("Unknown date type");
}
function vf(e, t) {
	switch (t) {
		case "date": return fd(e);
		case "datetime": return pd(e);
		case "zoneddatetime": return md(e);
		default: throw Error(`Unknown date type: ${t}`);
	}
}
function yf(e) {
	return e instanceof tf;
}
function bf(e) {
	return e instanceof Ed || yf(e);
}
function xf(e) {
	if (e instanceof Date) {
		let t = e.getFullYear(), n = e.getMonth() + 1;
		return new Date(t, n, 0).getDate();
	}
	return e.set({ day: 100 }).day;
}
function Sf(e, t) {
	return e.compare(t) < 0;
}
function Cf(e, t, n) {
	let r = pl(e, n);
	return t > r ? e.subtract({ days: r + 7 - t }) : t === r ? e : e.subtract({ days: r - t });
}
function wf(e, t, n) {
	let r = pl(e, n), i = t === 0 ? 6 : t - 1;
	return r === i ? e : r > i ? e.add({ days: 7 - r + i }) : e.add({ days: i - r });
}
var Tf = [
	"day",
	"month",
	"year"
], Ef = [
	"hour",
	"minute",
	"second",
	"dayPeriod"
], ep = ["literal", "timeZoneName"], tp = [...Tf, ...Ef], np = [...tp, ...ep], rp = [...Ef, ...ep];
np.filter((e) => e !== "literal"), rp.filter((e) => e !== "literal");
var ip = /* @__PURE__ */ "ach.af.am.an.ar.ast.az.be.bg.bn.br.bs.ca.cak.ckb.cs.cy.da.de.dsb.el.en.eo.es.et.eu.fa.ff.fi.fr.fy.ga.gd.gl.he.hr.hsb.hu.ia.id.it.ja.ka.kk.kn.ko.lb.lo.lt.lv.meh.ml.ms.nl.nn.no.oc.pl.pt.rm.ro.ru.sc.scn.sk.sl.sr.sv.szl.tg.th.tr.uk.zh-CN.zh-TW".split("."), ap = [
	"year",
	"month",
	"day"
], op = {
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
function sp(e) {
	if (lp(e)) return op[e];
	{
		let t = function(e) {
			return Intl.Locale ? new Intl.Locale(e).language : e.split("-")[0];
		}(e);
		return lp(t) ? op[t] : op.en;
	}
}
function cp(e, t, n) {
	return function(e) {
		return ap.includes(e);
	}(e) ? sp(n)[e] : e === "era" || e === "dayPeriod" ? t : e === "hour" || e === "minute" || e === "second" ? "––" : "";
}
function lp(e) {
	return ip.includes(e);
}
function up(e) {
	let t = [
		"hour",
		"minute",
		"second"
	], n = tp.map((e) => e === "dayPeriod" ? [e, "AM"] : [e, null]).filter(([n]) => n === "literal" || n === null ? !1 : e !== "day" || !t.includes(n));
	return Object.fromEntries(n);
}
function dp(e) {
	let { segmentValues: t, formatter: n, locale: r, dateRef: a } = e;
	function o(o) {
		if (o === "day" && i(t.month) && !i(t.day)) {
			let e = Number.parseInt(t.day);
			if (e >= 1 && e <= 31) return t.day.startsWith("0") && `${e}`.length === 1 ? `0${e}` : `${e}`;
		}
		if ("hour" in t) {
			let s = t[o], c = typeof s == "string" && s?.startsWith("0"), l = s === null ? null : Number.parseInt(s);
			if (s === "0" && o !== "year") return "0";
			if (!i(s) && !i(l)) {
				let i = n.part(nm(o, a, t).set({ [o]: s }), o, { hourCycle: e.hourCycle === 24 ? "h23" : void 0 }), u = e.hourCycle === 12 || e.hourCycle === void 0 && rm(r) === 12;
				if (o === "hour" && u) {
					if (l > 12) {
						let e = l - 12;
						return e === 0 ? "12" : e < 10 ? `0${e}` : `${e}`;
					}
					return l === 0 ? "12" : l < 10 ? `0${l}` : `${l}`;
				}
				return o === "year" ? `${s}` : c && i.length === 1 ? `0${i}` : i;
			}
			return cp(o, "", r);
		}
		if (gp(o)) {
			let e = t[o], s = typeof e == "string" && e?.startsWith("0");
			if (e === "0") return "0";
			if (i(e)) return cp(o, "", r);
			{
				let r = n.part(nm(o, a, t).set({ [o]: e }), o);
				return o === "year" ? `${e}` : s && r.length === 1 ? `0${r}` : r;
			}
		}
		return "";
	}
	return Object.keys(t).reduce((e, n) => {
		if (!_p(n)) return e;
		if ("hour" in t && n === "dayPeriod") {
			let a = t[n];
			e[n] = i(a) ? cp(n, "AM", r) : a;
		} else e[n] = o(n);
		return e;
	}, {});
}
function fp(e) {
	let { granularity: t, dateRef: n, formatter: r, contentObj: a, hideTimeZone: o, hourCycle: s } = e;
	return r.toParts(n, mp(t, s)).map((e) => [
		"literal",
		"dayPeriod",
		"timeZoneName",
		null
	].includes(e.type) || !_p(e.type) ? {
		part: e.type,
		value: e.value
	} : {
		part: e.type,
		value: a[e.type]
	}).filter((e) => !(i(e.part) || i(e.value) || e.part === "timeZoneName" && (!yf(n) || o)));
}
function pp(e) {
	let t = dp(e);
	return {
		obj: t,
		arr: fp({
			contentObj: t,
			...e
		})
	};
}
function mp(e, t) {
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
}
function hp() {
	return tp.reduce((e, t) => (e[t] = {
		lastKeyZero: !1,
		hasLeftFocus: !0,
		updating: null
	}, e), {});
}
function gp(e) {
	return Tf.includes(e);
}
function _p(e) {
	return tp.includes(e);
}
function vp(e) {
	return !be || !e ? [] : dm(e).map((e) => e.dataset.segment).filter((e) => tp.includes(e));
}
var yp = [
	"year",
	"month",
	"day",
	"hour",
	"minute",
	"second",
	"dayPeriod"
];
function bp(e) {
	let t = yp.indexOf(e);
	return t === -1 ? yp.length : t;
}
function xp(e) {
	let { segmentObj: t, fieldNode: n, dateRef: r } = e, a = vp(n).sort((e, t) => bp(e) - bp(t)), o = r;
	for (let e of a) if ("hour" in t) {
		let n = t[e];
		if (i(n)) continue;
		o = o.set({ [e]: t[e] });
	} else if (gp(e)) {
		let n = t[e];
		if (i(n)) continue;
		o = o.set({ [e]: t[e] });
	}
	return o;
}
function Sp(e, t) {
	let n = vp(t);
	for (let t of n) if ("hour" in e) {
		if (e[t] === null) return !1;
	} else if (gp(t) && e[t] === null) return !1;
	return !0;
}
function Cp(e) {
	return typeof e != "object" || !e ? !1 : Object.entries(e).every(([e, t]) => (Ef.includes(e) || Tf.includes(e)) && (e === "dayPeriod" ? t === "AM" || t === "PM" || t === null : typeof t == "string" || typeof t == "number" || t === null));
}
function wp(e, t) {
	return t || (bf(e) ? "minute" : "day");
}
function Tp(e) {
	return !!([
		"Enter",
		"ArrowUp",
		"ArrowDown",
		"ArrowLeft",
		"ArrowRight",
		"Backspace",
		" "
	].includes(e) || gr(e));
}
function Ep(e, t) {
	if (!be) return !1;
	let n = dm(t);
	return n.length ? n[0].id === e : !1;
}
function em(e) {
	let { id: t, formatter: n, value: r, doc: i } = e;
	if (!be) return;
	let a = n.selectedDate(r), o = i.getElementById(t);
	if (o) o.innerText = `Selected Date: ${a}`;
	else {
		let e = i.createElement("div");
		e.style.cssText = wi({ display: "none" }), e.id = t, e.innerText = `Selected Date: ${a}`, i.body.appendChild(e);
	}
}
function tm(e, t) {
	if (!be) return;
	let n = t.getElementById(e);
	n && t.body.removeChild(n);
}
function nm(e, t, n) {
	if (e !== "day") return t;
	let r = t;
	return i(n.year) || (r = r.set({ year: Number.parseInt(n.year) })), i(n.month) || (r = r.set({ month: Number.parseInt(n.month) })), r;
}
function rm(e) {
	return new Intl.DateTimeFormat(e, { hour: "numeric" }).formatToParts(/* @__PURE__ */ new Date("2023-01-01T13:00:00")).find((e) => e.type === "hour")?.value === "1" ? 12 : 24;
}
function im(e, t) {
	let n = Number.parseInt(e);
	return Number.isNaN(n) ? e : t === "AM" ? n === 12 ? "0" : `${n}` : n < 12 ? `${n + 12}` : `${n}`;
}
function am(e) {
	if (e === null) return e;
	let t = Number.parseInt(e);
	return Number.isNaN(t) ? e : t === 0 ? "12" : t > 12 ? `${t - 12}` : e;
}
function om(e, t) {
	let n = e.currentTarget;
	if (!yr(n)) return;
	let { prev: r, next: i } = sm(n, t);
	if (e.key === "ArrowLeft") {
		if (!r) return;
		r.focus();
	} else if (e.key === "ArrowRight") {
		if (!i) return;
		i.focus();
	}
}
function sm(e, t) {
	let n = dm(t);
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
function cm(e, t) {
	let n = e.currentTarget;
	if (!yr(n)) return;
	let { next: r } = sm(n, t);
	r && r.focus();
}
function lm(e, t) {
	let n = e.currentTarget;
	if (!yr(n)) return;
	let { prev: r } = sm(n, t);
	r && r.focus();
}
function um(e) {
	return e === "ArrowRight" || e === "ArrowLeft";
}
function dm(e) {
	return e ? Array.from(e.querySelectorAll("[data-segment]")).filter((e) => {
		if (!yr(e)) return !1;
		let t = e.dataset.segment;
		return t === "trigger" || !(!function(e) {
			return np.includes(e);
		}(t) || t === "literal");
	}) : [];
}
var fm = {
	year: "numeric",
	month: "numeric",
	day: "numeric",
	hour: "numeric",
	minute: "numeric",
	second: "numeric"
};
function pm(e) {
	let t = e.initialLocale;
	function n(e, n) {
		return new rf(t, n).format(e);
	}
	function r(e, n) {
		return yf(e) ? new rf(t, {
			...n,
			timeZone: e.timeZone
		}).formatToParts(gf(e)) : new rf(t, n).formatToParts(gf(e));
	}
	return {
		setLocale: function(e) {
			t = e;
		},
		getLocale: function() {
			return t;
		},
		fullMonth: function(e) {
			return new rf(t, { month: "long" }).format(e);
		},
		fullYear: function(e) {
			return new rf(t, { year: "numeric" }).format(e);
		},
		fullMonthAndYear: function(n) {
			return typeof e.monthFormat.current != "function" && typeof e.yearFormat.current != "function" ? new rf(t, {
				month: e.monthFormat.current,
				year: e.yearFormat.current
			}).format(n) : `${typeof e.monthFormat.current == "function" ? e.monthFormat.current(n.getMonth() + 1) : new rf(t, { month: e.monthFormat.current }).format(n)} ${typeof e.yearFormat.current == "function" ? e.yearFormat.current(n.getFullYear()) : new rf(t, { year: e.yearFormat.current }).format(n)}`;
		},
		toParts: r,
		custom: n,
		part: function(e, t, n = {}) {
			let i = r(e, {
				...fm,
				...n
			}).find((e) => e.type === t);
			return i ? i.value : "";
		},
		dayPeriod: function(e, n = void 0) {
			return new rf(t, {
				hour: "numeric",
				minute: "numeric",
				hourCycle: n === 24 ? "h23" : void 0
			}).formatToParts(e).find((e) => e.type === "dayPeriod")?.value === "PM" ? "PM" : "AM";
		},
		selectedDate: function(e, t = !0) {
			return bf(e) && t ? n(gf(e), {
				dateStyle: "long",
				timeStyle: "long"
			}) : n(gf(e), { dateStyle: "long" });
		},
		dayOfWeek: function(e, n = "narrow") {
			return new rf(t, { weekday: n }).format(e);
		}
	};
}
function mm(e, t) {
	let n = [], r = e.add({ days: 1 }), i = t;
	for (; r.compare(i) < 0;) n.push(r), r = r.add({ days: 1 });
	return n;
}
function hm(e) {
	var t;
	let { dateObj: n, weekStartsOn: r, fixedWeeks: i, locale: a } = e, o = xf(n), s = Array.from({ length: o }, (e, t) => n.set({ day: t + 1 })), c = bl(n), l = (t = n).add({ days: t.calendar.getDaysInMonth(t) - t.day }), u = r === void 0 ? Cf(c, 0, a) : Cf(c, r, "en-US"), d = r === void 0 ? wf(l, 0, a) : wf(l, r, "en-US"), f = mm(u.subtract({ days: 1 }), c), p = mm(l, d.add({ days: 1 })), m = f.length + s.length + p.length;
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
		weeks: ga(h, 7)
	};
}
function gm(e) {
	let { numberOfMonths: t, dateObj: n, ...r } = e, i = [];
	if (!t || t === 1) return i.push(hm({
		...r,
		dateObj: n
	})), i;
	i.push(hm({
		...r,
		dateObj: n
	}));
	for (let e = 1; e < t; e++) {
		let t = n.add({ months: e });
		i.push(hm({
			...r,
			dateObj: t
		}));
	}
	return i;
}
function _m(e) {
	return e ? Array.from(e.querySelectorAll("[data-bits-day]:not([data-disabled]):not([data-outside-visible-months])")).filter((e) => yr(e)) : [];
}
function vm(e, t) {
	let n = e.getAttribute("data-value");
	n && (t.current = hf(n, t.current));
}
function ym({ node: e, add: t, useCalendarDayOffset: n = !1, placeholder: r, calendarNode: i, isPrevButtonDisabled: a, isNextButtonDisabled: o, months: s, numberOfMonths: c }) {
	let l = _m(i);
	if (!l.length) return;
	if (n) {
		let n = e.getAttribute("data-value");
		if (!n) return;
		let a = hf(n, r.current).add({ days: t }), o = Array.from(i?.querySelectorAll("[data-bits-day]:not([data-outside-visible-months])") ?? []).map((e) => e.getAttribute("data-value")).filter((e) => e !== null);
		for (; o.includes(a.toString());) {
			let e = l.find((e) => e.getAttribute("data-value") === a.toString());
			if (e) return vm(e, r), e.focus();
			a = a.add({ days: t });
		}
	}
	let u = l.indexOf(e) + t;
	if (hn(u, l)) {
		let e = l[u];
		return vm(e, r), e.focus();
	}
	if (u < 0) {
		if (a) return;
		let e = s[0]?.value;
		if (!e) return;
		r.current = e.subtract({ months: c }), ce(() => {
			let e = _m(i);
			if (!e.length) return;
			let t = e.length - Math.abs(u);
			if (hn(t, e)) {
				let n = e[t];
				return vm(n, r), n.focus();
			}
		});
	}
	if (u >= l.length) {
		if (o) return;
		let e = s[0]?.value;
		if (!e) return;
		r.current = e.add({ months: c }), ce(() => {
			let e = _m(i);
			if (!e.length) return;
			let t = u - l.length;
			if (hn(t, e)) return e[t].focus();
		});
	}
}
var bm = [
	he,
	C,
	_e,
	Ce
], xm = [pe, " "];
function Sm({ event: e, handleCellClick: t, shiftFocus: n, placeholderValue: r }) {
	let i = e.target;
	if (!(yr(i) && i.hasAttribute("data-bits-day")) || !bm.includes(e.key) && !xm.includes(e.key)) return;
	e.preventDefault();
	let a = {
		[he]: 7,
		[C]: -7,
		[_e]: -1,
		[Ce]: 1
	};
	if (bm.includes(e.key)) {
		let t = a[e.key];
		t !== void 0 && n(i, t);
	}
	if (xm.includes(e.key)) {
		let n = i.getAttribute("data-value");
		if (!n) return;
		t(e, hf(n, r));
	}
}
function Cm({ months: e, setMonths: t, numberOfMonths: n, pagedNavigation: r, weekStartsOn: i, locale: a, fixedWeeks: o, setPlaceholder: s }) {
	let c = e[0]?.value;
	if (c) {
		if (r) s(c.add({ months: n }));
		else {
			let e = c.add({ months: 1 }), r = gm({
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
function wm({ months: e, setMonths: t, numberOfMonths: n, pagedNavigation: r, weekStartsOn: i, locale: a, fixedWeeks: o, setPlaceholder: s }) {
	let c = e[0]?.value;
	if (c) {
		if (r) s(c.subtract({ months: n }));
		else {
			let e = c.subtract({ months: 1 }), r = gm({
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
function Tm({ months: e, formatter: t, weekdayFormat: n }) {
	if (!e.length) return [];
	let r = e[0].weeks[0];
	return r ? r.map((e) => t.dayOfWeek(gf(lu(e)), n)) : [];
}
function Em(e) {
	ts(() => {
		let t = e.weekStartsOn.current, n = e.locale.current, r = e.fixedWeeks.current, i = e.numberOfMonths.current;
		To(() => {
			let a = e.placeholder.current;
			if (!a) return;
			let o = {
				weekStartsOn: t,
				locale: n,
				fixedWeeks: r,
				numberOfMonths: i
			};
			e.setMonths(gm({
				...o,
				dateObj: a
			}));
		});
	});
}
function eh({ calendarNode: e, label: t, accessibleHeadingId: n }) {
	let r = ui(e), i = r.createElement("div");
	i.style.cssText = wi({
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
	let a = r.createElement("div");
	return a.textContent = t, a.id = n, a.role = "heading", a.ariaLevel = "2", e.insertBefore(i, e.firstChild), i.appendChild(a), () => {
		let e = r.getElementById(n);
		e && (i.parentElement?.removeChild(i), e.remove());
	};
}
function th({ placeholder: e, getVisibleMonths: t, weekStartsOn: n, locale: r, fixedWeeks: i, numberOfMonths: a, setMonths: o }) {
	ts(() => {
		e.current, To(() => {
			t().some((t) => dl(t, e.current)) || o(gm({
				weekStartsOn: n.current,
				locale: r.current,
				fixedWeeks: i.current,
				numberOfMonths: a.current,
				dateObj: e.current
			}));
		});
	});
}
function nh({ maxValue: e, months: t, disabled: n }) {
	if (!e || !t.length) return !1;
	if (n) return !0;
	let r = t[t.length - 1]?.value;
	return r ? function(e, t) {
		return e.compare(t) > 0;
	}(r.add({ months: 1 }).set({ day: 1 }), e) : !1;
}
function rh({ minValue: e, months: t, disabled: n }) {
	if (!e || !t.length) return !1;
	if (n) return !0;
	let r = t[0]?.value;
	return r ? Sf(r.subtract({ months: 1 }).set({ day: 35 }), e) : !1;
}
function ih({ months: e, locale: t, formatter: n }) {
	if (!e.length) return "";
	if (t !== n.getLocale() && n.setLocale(t), e.length === 1) {
		let t = gf(lu(e[0].value));
		return `${n.fullMonthAndYear(t)}`;
	}
	let r = gf(lu(e[0].value)), i = gf(lu(e[e.length - 1].value)), a = n.fullMonth(r), o = n.fullMonth(i), s = n.fullYear(r), c = n.fullYear(i);
	return s === c ? `${a} - ${o} ${c}` : `${a} ${s} - ${o} ${c}`;
}
function ah({ fullCalendarLabel: e, id: t, isInvalid: n, disabled: r, readonly: i }) {
	return {
		id: t,
		role: "application",
		"aria-label": e,
		"data-invalid": rt(n),
		"data-disabled": rt(r),
		"data-readonly": rt(i)
	};
}
function oh(e) {
	if (e.defaultPrevented) return;
	let t = ui(e.target).querySelector("[data-bits-day][data-focused]");
	t && (e.preventDefault(), t?.focus());
}
function sh(e) {
	if (!be) return;
	let t = Array.from(e.querySelectorAll("[data-bits-day]:not([aria-disabled=true])"));
	if (t.length === 0) return;
	let n = t[0], r = n?.getAttribute("data-value"), i = n?.getAttribute("data-type");
	if (r && i) return vf(r, i);
}
function ch(e, t, n) {
	if (!e || !n(e)) return e;
	for (let e of t) {
		let t = e.dates.find((t) => dl(t, e.value) && !n(t));
		if (t) return t;
	}
	return e;
}
function lh({ ref: e, placeholder: t, defaultPlaceholder: n, minValue: r, maxValue: i, isDateDisabled: a }) {
	xt(() => e.current, () => {
		var o;
		e.current && t.current && ul(t.current, n) && (o = n, a.current(o) || r.current && Sf(o, r.current) || i.current && Sf(i.current, o)) && (t.current = sh(e.current) ?? n);
	});
}
function uh(e, t) {
	return !e || !t ? e : bf(e) && bf(t) ? e.set({
		hour: t.hour,
		minute: t.minute,
		millisecond: t.millisecond,
		second: t.second
	}) : e;
}
var dh = k({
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
});
function fh(e) {
	let t = (/* @__PURE__ */ new Date()).getFullYear(), n = Math.max(e.placeholderYear, t), r, i;
	if (e.minValue) r = e.minValue.year;
	else {
		let t = n - 100;
		r = e.placeholderYear < t ? e.placeholderYear - 10 : t;
	}
	i = e.maxValue ? e.maxValue.year : n + 10, r > i && (r = i);
	let a = i - r + 1;
	return Array.from({ length: a }, (e, t) => r + t);
}
var ph = new rn("Calendar.Root | RangeCalender.Root"), mh = class e {
	static create(t) {
		return ph.set(new e(t));
	}
	opts;
	#e = Z(() => this.months.map((e) => e.value));
	get visibleMonths() {
		return G(this.#e);
	}
	set visibleMonths(e) {
		$(this.#e, e);
	}
	#t = Z(() => (this.months, ml(yl())));
	get todayDate() {
		return G(this.#t);
	}
	set todayDate(e) {
		$(this.#t, e);
	}
	formatter;
	accessibleHeadingId = pa();
	domContext;
	attachment;
	#n = Q(fo([]));
	get months() {
		return G(this.#n);
	}
	set months(e) {
		$(this.#n, e, !0);
	}
	#r = Z(() => ch(this.opts.placeholder.current, this.months, (e) => this.isDateDisabled(e)));
	get tabbableDate() {
		return G(this.#r);
	}
	set tabbableDate(e) {
		$(this.#r, e);
	}
	announcer;
	constructor(e) {
		this.opts = e, this.attachment = E(this.opts.ref), this.domContext = new M(e.ref), this.announcer = ff(null), this.formatter = pm({
			initialLocale: this.opts.locale.current,
			monthFormat: this.opts.monthFormat,
			yearFormat: this.opts.yearFormat
		}), this.setMonths = this.setMonths.bind(this), this.nextPage = this.nextPage.bind(this), this.prevPage = this.prevPage.bind(this), this.prevYear = this.prevYear.bind(this), this.nextYear = this.nextYear.bind(this), this.setYear = this.setYear.bind(this), this.setMonth = this.setMonth.bind(this), this.isOutsideVisibleMonths = this.isOutsideVisibleMonths.bind(this), this.isDateDisabled = this.isDateDisabled.bind(this), this.isDateSelected = this.isDateSelected.bind(this), this.shiftFocus = this.shiftFocus.bind(this), this.handleCellClick = this.handleCellClick.bind(this), this.handleMultipleUpdate = this.handleMultipleUpdate.bind(this), this.handleSingleUpdate = this.handleSingleUpdate.bind(this), this.onkeydown = this.onkeydown.bind(this), this.getBitsAttr = this.getBitsAttr.bind(this), Co(() => {
			this.announcer = ff(this.domContext.getDocument());
		}), this.months = gm({
			dateObj: this.opts.placeholder.current,
			weekStartsOn: this.opts.weekStartsOn.current,
			locale: this.opts.locale.current,
			fixedWeeks: this.opts.fixedWeeks.current,
			numberOfMonths: this.opts.numberOfMonths.current
		}), this.#s(), this.#c(), this.#l(), th({
			placeholder: this.opts.placeholder,
			getVisibleMonths: () => this.visibleMonths,
			weekStartsOn: this.opts.weekStartsOn,
			locale: this.opts.locale,
			fixedWeeks: this.opts.fixedWeeks,
			numberOfMonths: this.opts.numberOfMonths,
			setMonths: (e) => this.months = e
		}), Em({
			fixedWeeks: this.opts.fixedWeeks,
			locale: this.opts.locale,
			numberOfMonths: this.opts.numberOfMonths,
			placeholder: this.opts.placeholder,
			setMonths: this.setMonths,
			weekStartsOn: this.opts.weekStartsOn
		}), xt(() => this.fullCalendarLabel, (e) => {
			let t = this.domContext.getElementById(this.accessibleHeadingId);
			t && (t.textContent = e);
		}), xt(() => this.opts.value.current, () => {
			let e = this.opts.value.current;
			if (Array.isArray(e) && e.length) {
				let t = e[e.length - 1];
				t && this.opts.placeholder.current !== t && (this.opts.placeholder.current = t);
			} else !Array.isArray(e) && e && this.opts.placeholder.current !== e && (this.opts.placeholder.current = e);
		}), lh({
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
	#i = Z(() => Tm({
		months: this.months,
		formatter: this.formatter,
		weekdayFormat: this.opts.weekdayFormat.current
	}));
	get weekdays() {
		return G(this.#i);
	}
	set weekdays(e) {
		$(this.#i, e);
	}
	#a = Z(() => To(() => this.opts.placeholder.current.year));
	get initialPlaceholderYear() {
		return G(this.#a);
	}
	set initialPlaceholderYear(e) {
		$(this.#a, e);
	}
	#o = Z(() => fh({
		minValue: this.opts.minValue.current,
		maxValue: this.opts.maxValue.current,
		placeholderYear: this.initialPlaceholderYear
	}));
	get defaultYears() {
		return G(this.#o);
	}
	set defaultYears(e) {
		$(this.#o, e);
	}
	#s() {
		ts(() => {
			if (To(() => this.opts.initialFocus.current)) {
				let e = this.opts.ref.current?.querySelector("[data-focused]");
				e && e.focus();
			}
		});
	}
	#c() {
		ts(() => {
			if (this.opts.ref.current) return eh({
				calendarNode: this.opts.ref.current,
				label: this.fullCalendarLabel,
				accessibleHeadingId: this.accessibleHeadingId
			});
		});
	}
	#l() {
		go(() => {
			this.formatter.getLocale() !== this.opts.locale.current && this.formatter.setLocale(this.opts.locale.current);
		});
	}
	nextPage() {
		Cm({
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
		wm({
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
	#u = Z(() => nh({
		maxValue: this.opts.maxValue.current,
		months: this.months,
		disabled: this.opts.disabled.current
	}));
	get isNextButtonDisabled() {
		return G(this.#u);
	}
	set isNextButtonDisabled(e) {
		$(this.#u, e);
	}
	#d = Z(() => rh({
		minValue: this.opts.minValue.current,
		months: this.months,
		disabled: this.opts.disabled.current
	}));
	get isPrevButtonDisabled() {
		return G(this.#d);
	}
	set isPrevButtonDisabled(e) {
		$(this.#d, e);
	}
	#f = Z(() => {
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
		return G(this.#f);
	}
	set isInvalid(e) {
		$(this.#f, e);
	}
	#p = Z(() => (this.opts.monthFormat.current, this.opts.yearFormat.current, ih({
		months: this.months,
		formatter: this.formatter,
		locale: this.opts.locale.current
	})));
	get headingValue() {
		return G(this.#p);
	}
	set headingValue(e) {
		$(this.#p, e);
	}
	#m = Z(() => `${this.opts.calendarLabel.current} ${this.headingValue}`);
	get fullCalendarLabel() {
		return G(this.#m);
	}
	set fullCalendarLabel(e) {
		$(this.#m, e);
	}
	isOutsideVisibleMonths(e) {
		return !this.visibleMonths.some((t) => dl(e, t));
	}
	isDateDisabled(e) {
		if (this.opts.isDateDisabled.current(e) || this.opts.disabled.current) return !0;
		let t = this.opts.minValue.current, n = this.opts.maxValue.current;
		return !!(t && Sf(e, t) || n && Sf(n, e));
	}
	isDateSelected(e) {
		let t = this.opts.value.current;
		return Array.isArray(t) ? t.some((t) => ul(t, e)) : t ? ul(t, e) : !1;
	}
	shiftFocus(e, t) {
		return ym({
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
			e ? this.announcer.announce(`Selected Date: ${this.formatter.selectedDate(e, !1)}`, "polite") : this.announcer.announce("Selected date is now empty.", "polite", 5e3), this.opts.value.current = uh(e, n), e !== void 0 && this.opts.onDateSelect?.current?.();
		}
	}
	handleMultipleUpdate(e, t) {
		if (!e) {
			let e = [t];
			return this.#h(e) ? e : [t];
		}
		if (!Array.isArray(e)) return;
		let n = e.findIndex((e) => ul(e, t)), r = this.opts.preventDeselect.current;
		if (n === -1) {
			let n = [...e, t];
			return this.#h(n) ? n : [t];
		}
		if (r) return e;
		{
			let n = e.filter((e) => !ul(e, t));
			if (!n.length) {
				this.opts.placeholder.current = t;
				return;
			}
			return n;
		}
	}
	handleSingleUpdate(e, t) {
		if (!e) return t;
		if (!this.opts.preventDeselect.current && ul(e, t)) this.opts.placeholder.current = t;
		else return t;
	}
	onkeydown(e) {
		Sm({
			event: e,
			handleCellClick: this.handleCellClick,
			shiftFocus: this.shiftFocus,
			placeholderValue: this.opts.placeholder.current
		});
	}
	#g = Z(() => ({
		months: this.months,
		weekdays: this.weekdays
	}));
	get snippetProps() {
		return G(this.#g);
	}
	set snippetProps(e) {
		$(this.#g, e);
	}
	getBitsAttr = (e) => dh.getAttr(e);
	#_ = Z(() => ({
		...ah({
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
		return G(this.#_);
	}
	set props(e) {
		$(this.#_, e);
	}
}, hh = class e {
	static create(t) {
		return new e(t, ph.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = E(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"aria-hidden": c(!0),
		"data-disabled": rt(this.root.opts.disabled.current),
		"data-readonly": rt(this.root.opts.readonly.current),
		[this.root.getBitsAttr("heading")]: "",
		...this.attachment
	}));
	get props() {
		return G(this.#e);
	}
	set props(e) {
		$(this.#e, e);
	}
}, gh = new rn("Calendar.Cell | RangeCalendar.Cell"), _h = class e {
	static create(t) {
		return gh.set(new e(t, ph.get()));
	}
	opts;
	root;
	#e = Z(() => gf(lu(this.opts.date.current)));
	get cellDate() {
		return G(this.#e);
	}
	set cellDate(e) {
		$(this.#e, e);
	}
	#t = Z(() => this.root.opts.isDateUnavailable.current(this.opts.date.current));
	get isUnavailable() {
		return G(this.#t);
	}
	set isUnavailable(e) {
		$(this.#t, e);
	}
	#n = Z(() => ul(this.opts.date.current, this.root.todayDate));
	get isDateToday() {
		return G(this.#n);
	}
	set isDateToday(e) {
		$(this.#n, e);
	}
	#r = Z(() => !dl(this.opts.date.current, this.opts.month.current));
	get isOutsideMonth() {
		return G(this.#r);
	}
	set isOutsideMonth(e) {
		$(this.#r, e);
	}
	#i = Z(() => this.root.isOutsideVisibleMonths(this.opts.date.current));
	get isOutsideVisibleMonths() {
		return G(this.#i);
	}
	set isOutsideVisibleMonths(e) {
		$(this.#i, e);
	}
	#a = Z(() => this.root.isDateDisabled(this.opts.date.current) || this.isOutsideMonth && this.root.opts.disableDaysOutsideMonth.current);
	get isDisabled() {
		return G(this.#a);
	}
	set isDisabled(e) {
		$(this.#a, e);
	}
	#o = Z(() => ul(this.opts.date.current, this.root.opts.placeholder.current));
	get isFocusedDate() {
		return G(this.#o);
	}
	set isFocusedDate(e) {
		$(this.#o, e);
	}
	#s = Z(() => this.root.isDateSelected(this.opts.date.current));
	get isSelectedDate() {
		return G(this.#s);
	}
	set isSelectedDate(e) {
		$(this.#s, e);
	}
	#c = Z(() => this.root.formatter.custom(this.cellDate, {
		weekday: "long",
		month: "long",
		day: "numeric",
		year: "numeric"
	}));
	get labelText() {
		return G(this.#c);
	}
	set labelText(e) {
		$(this.#c, e);
	}
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = E(this.opts.ref);
	}
	#l = Z(() => ({
		disabled: this.isDisabled,
		unavailable: this.isUnavailable,
		selected: this.isSelectedDate,
		day: `${this.opts.date.current.day}`
	}));
	get snippetProps() {
		return G(this.#l);
	}
	set snippetProps(e) {
		$(this.#l, e);
	}
	#u = Z(() => this.isDisabled || this.isOutsideMonth && this.root.opts.disableDaysOutsideMonth.current || this.isUnavailable);
	get ariaDisabled() {
		return G(this.#u);
	}
	set ariaDisabled(e) {
		$(this.#u, e);
	}
	#d = Z(() => ({
		"data-unavailable": rt(this.isUnavailable),
		"data-today": this.isDateToday ? "" : void 0,
		"data-outside-month": this.isOutsideMonth ? "" : void 0,
		"data-outside-visible-months": this.isOutsideVisibleMonths ? "" : void 0,
		"data-focused": this.isFocusedDate ? "" : void 0,
		"data-selected": rt(this.isSelectedDate),
		"data-value": this.opts.date.current.toString(),
		"data-type": _f(this.opts.date.current),
		"data-disabled": rt(this.isDisabled || this.isOutsideMonth && this.root.opts.disableDaysOutsideMonth.current)
	}));
	get sharedDataAttrs() {
		return G(this.#d);
	}
	set sharedDataAttrs(e) {
		$(this.#d, e);
	}
	#f = Z(() => ({
		id: this.opts.id.current,
		role: "gridcell",
		"aria-selected": ya(this.isSelectedDate),
		"aria-disabled": ya(this.ariaDisabled),
		...this.sharedDataAttrs,
		[this.root.getBitsAttr("cell")]: "",
		...this.attachment
	}));
	get props() {
		return G(this.#f);
	}
	set props(e) {
		$(this.#f, e);
	}
}, vh = class e {
	static create(t) {
		return new e(t, gh.get());
	}
	opts;
	cell;
	attachment;
	constructor(e, t) {
		this.opts = e, this.cell = t, this.onclick = this.onclick.bind(this), this.attachment = E(this.opts.ref);
	}
	#e = Z(() => this.cell.isOutsideMonth && this.cell.root.opts.disableDaysOutsideMonth.current || this.cell.isDisabled ? void 0 : this.cell.root.tabbableDate && ul(this.cell.opts.date.current, this.cell.root.tabbableDate) ? 0 : -1);
	onclick(e) {
		this.cell.isDisabled || this.cell.root.handleCellClick(e, this.cell.opts.date.current);
	}
	#t = Z(() => ({
		disabled: this.cell.isDisabled,
		unavailable: this.cell.isUnavailable,
		selected: this.cell.isSelectedDate,
		day: `${this.cell.opts.date.current.day}`
	}));
	get snippetProps() {
		return G(this.#t);
	}
	set snippetProps(e) {
		$(this.#t, e);
	}
	#n = Z(() => ({
		id: this.opts.id.current,
		role: "button",
		"aria-label": this.cell.labelText,
		"aria-disabled": ya(this.cell.ariaDisabled),
		...this.cell.sharedDataAttrs,
		tabindex: G(this.#e),
		[this.cell.root.getBitsAttr("day")]: "",
		"data-bits-day": "",
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return G(this.#n);
	}
	set props(e) {
		$(this.#n, e);
	}
}, yh = class e {
	static create(t) {
		return new e(t, ph.get());
	}
	opts;
	root;
	#e = Z(() => this.root.isNextButtonDisabled);
	get isDisabled() {
		return G(this.#e);
	}
	set isDisabled(e) {
		$(this.#e, e);
	}
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.onclick = this.onclick.bind(this), this.attachment = E(this.opts.ref);
	}
	onclick(e) {
		this.isDisabled || this.root.nextPage();
	}
	#t = Z(() => ({
		id: this.opts.id.current,
		role: "button",
		type: "button",
		"aria-label": "Next",
		"aria-disabled": ya(this.isDisabled),
		"data-disabled": rt(this.isDisabled),
		disabled: this.isDisabled,
		[this.root.getBitsAttr("next-button")]: "",
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return G(this.#t);
	}
	set props(e) {
		$(this.#t, e);
	}
}, bh = class e {
	static create(t) {
		return new e(t, ph.get());
	}
	opts;
	root;
	#e = Z(() => this.root.isPrevButtonDisabled);
	get isDisabled() {
		return G(this.#e);
	}
	set isDisabled(e) {
		$(this.#e, e);
	}
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.onclick = this.onclick.bind(this), this.attachment = E(this.opts.ref);
	}
	onclick(e) {
		this.isDisabled || this.root.prevPage();
	}
	#t = Z(() => ({
		id: this.opts.id.current,
		role: "button",
		type: "button",
		"aria-label": "Previous",
		"aria-disabled": ya(this.isDisabled),
		"data-disabled": rt(this.isDisabled),
		disabled: this.isDisabled,
		[this.root.getBitsAttr("prev-button")]: "",
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return G(this.#t);
	}
	set props(e) {
		$(this.#t, e);
	}
}, xh = class e {
	static create(t) {
		return new e(t, ph.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = E(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		tabindex: -1,
		role: "grid",
		"aria-readonly": ya(this.root.opts.readonly.current),
		"aria-disabled": ya(this.root.opts.disabled.current),
		"data-readonly": rt(this.root.opts.readonly.current),
		"data-disabled": rt(this.root.opts.disabled.current),
		[this.root.getBitsAttr("grid")]: "",
		...this.attachment
	}));
	get props() {
		return G(this.#e);
	}
	set props(e) {
		$(this.#e, e);
	}
}, Sh = class e {
	static create(t) {
		return new e(t, ph.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = E(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"data-disabled": rt(this.root.opts.disabled.current),
		"data-readonly": rt(this.root.opts.readonly.current),
		[this.root.getBitsAttr("grid-body")]: "",
		...this.attachment
	}));
	get props() {
		return G(this.#e);
	}
	set props(e) {
		$(this.#e, e);
	}
}, Ch = class e {
	static create(t) {
		return new e(t, ph.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = E(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"data-disabled": rt(this.root.opts.disabled.current),
		"data-readonly": rt(this.root.opts.readonly.current),
		[this.root.getBitsAttr("grid-head")]: "",
		...this.attachment
	}));
	get props() {
		return G(this.#e);
	}
	set props(e) {
		$(this.#e, e);
	}
}, wh = class e {
	static create(t) {
		return new e(t, ph.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = E(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"data-disabled": rt(this.root.opts.disabled.current),
		"data-readonly": rt(this.root.opts.readonly.current),
		[this.root.getBitsAttr("grid-row")]: "",
		...this.attachment
	}));
	get props() {
		return G(this.#e);
	}
	set props(e) {
		$(this.#e, e);
	}
}, Th = class e {
	static create(t) {
		return new e(t, ph.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = E(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"data-disabled": rt(this.root.opts.disabled.current),
		"data-readonly": rt(this.root.opts.readonly.current),
		[this.root.getBitsAttr("head-cell")]: "",
		...this.attachment
	}));
	get props() {
		return G(this.#e);
	}
	set props(e) {
		$(this.#e, e);
	}
}, Eh = class e {
	static create(t) {
		return new e(t, ph.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = E(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"data-disabled": rt(this.root.opts.disabled.current),
		"data-readonly": rt(this.root.opts.readonly.current),
		[this.root.getBitsAttr("header")]: "",
		...this.attachment
	}));
	get props() {
		return G(this.#e);
	}
	set props(e) {
		$(this.#e, e);
	}
}, eg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), tg = R("<div><!></div>");
function ng(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "ref", 15, null), i = X(t, "id", 19, () => ct(n)), a = xo(t, eg), o = vh.create({
		id: F(() => i()),
		ref: F(() => r(), (e) => r(e))
	}), s = Z(() => tr(a, o.props));
	var c = Y(), l = q(c), u = (e) => {
		var n = Y(), r = q(n);
		{
			let e = Z(() => ({
				props: G(s),
				...o.snippetProps
			}));
			to(r, () => t.child, () => G(e));
		}
		z(e, n);
	}, d = (e) => {
		var n = tg();
		rs(n, () => ({ ...G(s) }));
		var r = J(n), i = (e) => {
			var n = Y(), r = q(n);
			to(r, () => t.children ?? no, () => o.snippetProps), z(e, n);
		}, a = (e) => {
			var t = uo();
			K(() => V(t, o.cell.opts.date.current.day)), z(e, t);
		};
		H(r, (e) => {
			t.children ? e(i) : e(a, -1);
		}), B(n), z(e, n);
	};
	H(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), z(e, c), So();
}
var rg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), ig = R("<table><!></table>");
function ag(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "ref", 15, null), i = X(t, "id", 19, () => ct(n)), a = xo(t, rg), o = xh.create({
		id: F(() => i()),
		ref: F(() => r(), (e) => r(e))
	}), s = Z(() => tr(a, o.props));
	var c = Y(), l = q(c), u = (e) => {
		var n = Y(), r = q(n);
		to(r, () => t.child, () => ({ props: G(s) })), z(e, n);
	}, d = (e) => {
		var n = ig();
		rs(n, () => ({ ...G(s) }));
		var r = J(n);
		to(r, () => t.children ?? no), B(n), z(e, n);
	};
	H(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), z(e, c), So();
}
var og = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), sg = R("<tbody><!></tbody>");
function cg(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "ref", 15, null), i = X(t, "id", 19, () => ct(n)), a = xo(t, og), o = Sh.create({
		id: F(() => i()),
		ref: F(() => r(), (e) => r(e))
	}), s = Z(() => tr(a, o.props));
	var c = Y(), l = q(c), u = (e) => {
		var n = Y(), r = q(n);
		to(r, () => t.child, () => ({ props: G(s) })), z(e, n);
	}, d = (e) => {
		var n = sg();
		rs(n, () => ({ ...G(s) }));
		var r = J(n);
		to(r, () => t.children ?? no), B(n), z(e, n);
	};
	H(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), z(e, c), So();
}
var lg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id",
	"date",
	"month"
]), ug = R("<td><!></td>");
function dg(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "ref", 15, null), i = X(t, "id", 19, () => ct(n)), a = xo(t, lg), o = _h.create({
		id: F(() => i()),
		ref: F(() => r(), (e) => r(e)),
		date: F(() => t.date),
		month: F(() => t.month)
	}), s = Z(() => tr(a, o.props));
	var c = Y(), l = q(c), u = (e) => {
		var n = Y(), r = q(n);
		{
			let e = Z(() => ({
				props: G(s),
				...o.snippetProps
			}));
			to(r, () => t.child, () => G(e));
		}
		z(e, n);
	}, d = (e) => {
		var n = ug();
		rs(n, () => ({ ...G(s) }));
		var r = J(n);
		to(r, () => t.children ?? no, () => o.snippetProps), B(n), z(e, n);
	};
	H(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), z(e, c), So();
}
var fg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), pg = R("<thead><!></thead>");
function mg(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "ref", 15, null), i = X(t, "id", 19, () => ct(n)), a = xo(t, fg), o = Ch.create({
		id: F(() => i()),
		ref: F(() => r(), (e) => r(e))
	}), s = Z(() => tr(a, o.props));
	var c = Y(), l = q(c), u = (e) => {
		var n = Y(), r = q(n);
		to(r, () => t.child, () => ({ props: G(s) })), z(e, n);
	}, d = (e) => {
		var n = pg();
		rs(n, () => ({ ...G(s) }));
		var r = J(n);
		to(r, () => t.children ?? no), B(n), z(e, n);
	};
	H(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), z(e, c), So();
}
var hg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), gg = R("<th><!></th>");
function _g(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "ref", 15, null), i = X(t, "id", 19, () => ct(n)), a = xo(t, hg), o = Th.create({
		id: F(() => i()),
		ref: F(() => r(), (e) => r(e))
	}), s = Z(() => tr(a, o.props));
	var c = Y(), l = q(c), u = (e) => {
		var n = Y(), r = q(n);
		to(r, () => t.child, () => ({ props: G(s) })), z(e, n);
	}, d = (e) => {
		var n = gg();
		rs(n, () => ({ ...G(s) }));
		var r = J(n);
		to(r, () => t.children ?? no), B(n), z(e, n);
	};
	H(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), z(e, c), So();
}
var vg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), yg = R("<tr><!></tr>");
function bg(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "ref", 15, null), i = X(t, "id", 19, () => ct(n)), a = xo(t, vg), o = wh.create({
		id: F(() => i()),
		ref: F(() => r(), (e) => r(e))
	}), s = Z(() => tr(a, o.props));
	var c = Y(), l = q(c), u = (e) => {
		var n = Y(), r = q(n);
		to(r, () => t.child, () => ({ props: G(s) })), z(e, n);
	}, d = (e) => {
		var n = yg();
		rs(n, () => ({ ...G(s) }));
		var r = J(n);
		to(r, () => t.children ?? no), B(n), z(e, n);
	};
	H(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), z(e, c), So();
}
var xg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), Sg = R("<header><!></header>");
function Cg(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "ref", 15, null), i = X(t, "id", 19, () => ct(n)), a = xo(t, xg), o = Eh.create({
		id: F(() => i()),
		ref: F(() => r(), (e) => r(e))
	}), s = Z(() => tr(a, o.props));
	var c = Y(), l = q(c), u = (e) => {
		var n = Y(), r = q(n);
		to(r, () => t.child, () => ({ props: G(s) })), z(e, n);
	}, d = (e) => {
		var n = Sg();
		rs(n, () => ({ ...G(s) }));
		var r = J(n);
		to(r, () => t.children ?? no), B(n), z(e, n);
	};
	H(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), z(e, c), So();
}
var wg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), Tg = R("<div><!></div>");
function Eg(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "ref", 15, null), i = X(t, "id", 19, () => ct(n)), a = xo(t, wg), o = hh.create({
		id: F(() => i()),
		ref: F(() => r(), (e) => r(e))
	}), s = Z(() => tr(a, o.props));
	var c = Y(), l = q(c), u = (e) => {
		var n = Y(), r = q(n);
		to(r, () => t.child, () => ({
			props: G(s),
			headingValue: o.root.headingValue
		})), z(e, n);
	}, d = (e) => {
		var n = Tg();
		rs(n, () => ({ ...G(s) }));
		var r = J(n), i = (e) => {
			var n = Y(), r = q(n);
			to(r, () => t.children ?? no, () => ({ headingValue: o.root.headingValue })), z(e, n);
		}, a = (e) => {
			var t = uo();
			K(() => V(t, o.root.headingValue)), z(e, t);
		};
		H(r, (e) => {
			t.children ? e(i) : e(a, -1);
		}), B(n), z(e, n);
	};
	H(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), z(e, c), So();
}
var e_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref",
	"tabindex"
]), t_ = R("<button><!></button>");
function n_(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "id", 19, () => ct(n)), i = X(t, "ref", 15, null), a = X(t, "tabindex", 3, 0), o = xo(t, e_), s = yh.create({
		id: F(() => r()),
		ref: F(() => i(), (e) => i(e))
	}), c = Z(() => tr(o, s.props, { tabindex: a() }));
	var l = Y(), u = q(l), d = (e) => {
		var n = Y(), r = q(n);
		to(r, () => t.child, () => ({ props: G(c) })), z(e, n);
	}, f = (e) => {
		var n = t_();
		rs(n, () => ({ ...G(c) }));
		var r = J(n);
		to(r, () => t.children ?? no), B(n), z(e, n);
	};
	H(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), z(e, l), So();
}
var r_ = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref",
	"tabindex"
]), i_ = R("<button><!></button>");
function a_(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "id", 19, () => ct(n)), i = X(t, "ref", 15, null), a = X(t, "tabindex", 3, 0), o = xo(t, r_), s = bh.create({
		id: F(() => r()),
		ref: F(() => i(), (e) => i(e))
	}), c = Z(() => tr(o, s.props, { tabindex: a() }));
	var l = Y(), u = q(l), d = (e) => {
		var n = Y(), r = q(n);
		to(r, () => t.child, () => ({ props: G(c) })), z(e, n);
	}, f = (e) => {
		var n = i_();
		rs(n, () => ({ ...G(c) }));
		var r = J(n);
		to(r, () => t.children ?? no), B(n), z(e, n);
	};
	H(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), z(e, l), So();
}
var o_ = k({
	component: "date-field",
	parts: [
		"input",
		"label",
		"segment"
	]
}), s_ = {
	day: {
		min: 1,
		max: (e) => {
			let t = e.value.current ?? e.placeholder.current;
			return function(e, t) {
				return e ? xf(t.set({ month: Number.parseInt(e) })) : 31;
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
		getAnnouncement: (e, t) => t.placeholder.current ? `${e} - ${t.formatter.fullMonth(gf(t.placeholder.current.set({ month: e })))}` : ""
	},
	year: {
		min: 1,
		max: 9999,
		cycle: 1,
		padZero: !1
	},
	hour: {
		min: (e) => +(e.hourCycle.current === 12),
		max: (e) => e.hourCycle.current === 24 ? 23 : e.hourCycle.current === 12 || rm(e.locale.current) === 12 ? 12 : 23,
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
}, c_ = new rn("DateField.Root"), l_ = class e {
	static create(t, n) {
		return c_.set(new e(t, n));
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
	descriptionId = pa();
	formatter;
	initialSegments;
	#e = Q();
	get segmentValues() {
		return G(this.#e);
	}
	set segmentValues(e) {
		$(this.#e, e, !0);
	}
	announcer;
	#t = Z(() => new Set(this.readonlySegments.current));
	get readonlySegmentsSet() {
		return G(this.#t);
	}
	set readonlySegmentsSet(e) {
		$(this.#t, e);
	}
	segmentStates = hp();
	#n = Q(null);
	#r = Q(null);
	#i = Q(null);
	get descriptionNode() {
		return G(this.#i);
	}
	set descriptionNode(e) {
		$(this.#i, e, !0);
	}
	#a = Q(null);
	get validationNode() {
		return G(this.#a);
	}
	set validationNode(e) {
		$(this.#a, e, !0);
	}
	states = hp();
	#o = !1;
	#s = Q(null);
	get dayPeriodNode() {
		return G(this.#s);
	}
	set dayPeriodNode(e) {
		$(this.#s, e, !0);
	}
	hourInputDayPeriodHint = null;
	rangeRoot = void 0;
	#c = Q("");
	get name() {
		return G(this.#c);
	}
	set name(e) {
		$(this.#c, e, !0);
	}
	domContext = new M(() => null);
	constructor(e, t) {
		this.rangeRoot = t, this.value = e.value, this.placeholder = t ? t.opts.placeholder : e.placeholder, this.validate = t ? gi(void 0) : e.validate, this.minValue = t ? t.opts.minValue : e.minValue, this.maxValue = t ? t.opts.maxValue : e.maxValue, this.disabled = t ? t.opts.disabled : e.disabled, this.readonly = t ? t.opts.readonly : e.readonly, this.granularity = t ? t.opts.granularity : e.granularity, this.readonlySegments = t ? t.opts.readonlySegments : e.readonlySegments, this.hourCycle = t ? t.opts.hourCycle : e.hourCycle, this.locale = t ? t.opts.locale : e.locale, this.hideTimeZone = t ? t.opts.hideTimeZone : e.hideTimeZone, this.required = t ? t.opts.required : e.required, this.onInvalid = t ? t.opts.onInvalid : e.onInvalid, this.errorMessageId = t ? t.opts.errorMessageId : e.errorMessageId, this.isInvalidProp = e.isInvalidProp, this.formatter = pm({
			initialLocale: this.locale.current,
			monthFormat: F(() => "long"),
			yearFormat: F(() => "numeric")
		}), this.initialSegments = up(this.inferredGranularity), this.segmentValues = this.initialSegments, this.announcer = ff(null), this.getFieldNode = this.getFieldNode.bind(this), this.updateSegment = this.updateSegment.bind(this), this.handleSegmentClick = this.handleSegmentClick.bind(this), this.getBaseSegmentAttrs = this.getBaseSegmentAttrs.bind(this), ts(() => {
			To(() => {
				this.initialSegments = up(this.inferredGranularity);
			});
		}), Co(() => {
			this.announcer = ff(this.domContext.getDocument());
		}), en(() => {
			t || tm(this.descriptionId, this.domContext.getDocument());
		}), ts(() => {
			this.formatter.getLocale() !== this.locale.current && this.formatter.setLocale(this.locale.current);
		}), ts(() => {
			if (t) return;
			this.value.current && em({
				id: To(() => this.descriptionId),
				formatter: this.formatter,
				value: this.value.current,
				doc: this.domContext.getDocument()
			});
			let e = To(() => this.placeholder.current);
			this.value.current && e !== this.value.current && To(() => {
				this.value.current && (this.placeholder.current = this.value.current);
			});
		}), this.value.current && this.syncSegmentValues(this.value.current), ts(() => {
			this.locale.current, this.value.current && this.syncSegmentValues(this.value.current), this.#l();
		}), ts(() => {
			if (this.value.current === void 0) {
				if (this.#o) {
					this.#o = !1;
					return;
				}
				this.segmentValues = up(this.inferredGranularity);
			}
		}), xt(() => this.validationStatus, () => {
			this.validationStatus !== !1 && this.onInvalid.current?.(this.validationStatus.reason, this.validationStatus.message);
		});
	}
	setName(e) {
		this.name = e;
	}
	setFieldNode(e) {
		$(this.#n, e, !0);
	}
	getFieldNode() {
		return this.rangeRoot ? this.rangeRoot.fieldNode : G(this.#n);
	}
	setLabelNode(e) {
		$(this.#r, e, !0);
	}
	getLabelNode() {
		return this.rangeRoot ? this.rangeRoot.labelNode : G(this.#r);
	}
	#l() {
		this.states.day.updating = null, this.states.month.updating = null, this.states.year.updating = null, this.states.hour.updating = null, this.states.minute.updating = null, this.states.dayPeriod.updating = null;
	}
	setValue(e) {
		this.value.current = e;
	}
	syncSegmentValues(e) {
		let t = Tf.map((t) => {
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
			let n = Ef.map((t) => {
				if (t === "dayPeriod") return this.states.dayPeriod.updating ? [t, this.states.dayPeriod.updating] : [t, this.formatter.dayPeriod(gf(e))];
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
	#u = Z(() => {
		let e = this.value.current;
		if (!e) return !1;
		let t = this.validate.current?.(e);
		if (t) return {
			reason: "custom",
			message: t
		};
		let n = this.minValue.current;
		if (n && Sf(e, n)) return { reason: "min" };
		let r = this.maxValue.current;
		return r && Sf(r, e) ? { reason: "max" } : !1;
	});
	get validationStatus() {
		return G(this.#u);
	}
	set validationStatus(e) {
		$(this.#u, e);
	}
	#d = Z(() => this.validationStatus !== !1 && (this.isInvalidProp.current, !0));
	get isInvalid() {
		return G(this.#d);
	}
	set isInvalid(e) {
		$(this.#d, e);
	}
	#f = Z(() => this.granularity.current || wp(this.placeholder.current, this.granularity.current));
	get inferredGranularity() {
		return G(this.#f);
	}
	set inferredGranularity(e) {
		$(this.#f, e);
	}
	#p = Z(() => this.value.current === void 0 ? this.placeholder.current : this.value.current);
	get dateRef() {
		return G(this.#p);
	}
	set dateRef(e) {
		$(this.#p, e);
	}
	#m = Z(() => pp({
		segmentValues: this.segmentValues,
		formatter: this.formatter,
		locale: this.locale.current,
		granularity: this.inferredGranularity,
		dateRef: this.dateRef,
		hideTimeZone: this.hideTimeZone.current,
		hourCycle: this.hourCycle.current
	}));
	get allSegmentContent() {
		return G(this.#m);
	}
	set allSegmentContent(e) {
		$(this.#m, e);
	}
	#h = Z(() => this.allSegmentContent.arr);
	get segmentContents() {
		return G(this.#h);
	}
	set segmentContents(e) {
		$(this.#h, e);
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
		if (Cp(a)) {
			let n = a[e], r = t;
			if (e === "month") {
				let t = r(n);
				if (this.states.month.updating = t, t !== null && a.day !== null) {
					let e = xf(gf(s.set({ month: Number.parseInt(t) })));
					Number.parseInt(a.day) > e && (a.day = `${e}`);
				}
				o = {
					...a,
					[e]: t
				};
			} else if (e === "dayPeriod") {
				let t = r(n);
				this.states.dayPeriod.updating = t;
				let i = this.value.current;
				if (i && "hour" in i) {
					let e = i.hour;
					t === "AM" ? e >= 12 && (a.hour = `${e - 12}`) : t === "PM" && e < 12 && (a.hour = `${e + 12}`);
				}
				o = {
					...a,
					[e]: t
				};
			} else if (e === "hour") {
				let t = this.hourInputDayPeriodHint, i = r(t === null ? n : am(a.hour)), c = i !== null && t !== null ? im(i, t) : i;
				if (this.states.hour.updating = c, c !== null && a.dayPeriod !== null) {
					if (t !== null) a.dayPeriod = t;
					else {
						let e = this.formatter.dayPeriod(gf(s.set({ hour: Number.parseInt(c) })), this.hourCycle.current);
						(e === "AM" || e === "PM") && (a.dayPeriod = e);
					}
				}
				o = {
					...a,
					[e]: c
				};
			} else if (e === "minute") {
				let t = r(n);
				this.states.minute.updating = t, o = {
					...a,
					[e]: t
				};
			} else if (e === "second") {
				let t = r(n);
				this.states.second.updating = t, o = {
					...a,
					[e]: t
				};
			} else if (e === "year") {
				let t = r(n);
				this.states.year.updating = t, o = {
					...a,
					[e]: t
				};
			} else if (e === "day") {
				let t = r(n);
				this.states.day.updating = t, o = {
					...a,
					[e]: t
				};
			} else {
				let t = r(n);
				o = {
					...a,
					[e]: t
				};
			}
		} else if (gp(e)) {
			let n = a[e], r = t, i = r(n);
			if (e === "month" && i !== null && a.day !== null) {
				this.states.month.updating = i;
				let t = xf(gf(s.set({ month: Number.parseInt(i) })));
				Number.parseInt(a.day) > t && (a.day = `${t}`), o = {
					...a,
					[e]: i
				};
			} else if (e === "year") {
				let t = r(n);
				this.states.year.updating = t, o = {
					...a,
					[e]: t
				};
			} else if (e === "day") {
				let t = r(n);
				this.states.day.updating = t, o = {
					...a,
					[e]: t
				};
			} else o = {
				...a,
				[e]: i
			};
		}
		this.segmentValues = o, Sp(o, G(this.#n)) ? this.setValue(xp({
			segmentObj: o,
			fieldNode: G(this.#n),
			dateRef: this.placeholder.current
		})) : (this.value.current !== void 0 && (this.#o = !0), this.setValue(void 0), this.segmentValues = o);
	}
	handleSegmentClick(e) {
		this.disabled.current && e.preventDefault();
	}
	getBaseSegmentAttrs(e, t) {
		let n = this.readonlySegmentsSet.has(e), r = {
			"aria-invalid": c(this.isInvalid),
			"aria-disabled": ya(this.disabled.current),
			"aria-readonly": ya(this.readonly.current || n),
			"data-invalid": rt(this.isInvalid),
			"data-disabled": rt(this.disabled.current),
			"data-readonly": rt(this.readonly.current || n),
			"data-segment": `${e}`,
			[o_.segment]: ""
		};
		if (e === "literal") return r;
		let i = this.descriptionNode?.id, a = Ep(t, G(this.#n)) && i, o = this.errorMessageId?.current, s = a ? `${i} ${this.isInvalid && o ? o : ""}` : void 0, l = !(this.readonly.current || n || this.disabled.current);
		return {
			...r,
			"aria-labelledby": this.#g(t),
			contenteditable: l ? "true" : void 0,
			"aria-describedby": s,
			tabindex: this.disabled.current ? void 0 : 0
		};
	}
}, u_ = class e {
	static create(t) {
		return new e(t, c_.get());
	}
	opts;
	root;
	domContext;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.domContext = new M(e.ref), this.root.domContext = this.domContext, this.attachment = E(e.ref, (e) => this.root.setFieldNode(e)), xt(() => this.opts.name.current, (e) => {
			this.root.setName(e);
		});
	}
	#e = Z(() => {
		if (be && this.domContext.getElementById(this.root.descriptionId)) return this.root.descriptionId;
	});
	#t = Z(() => ({
		id: this.opts.id.current,
		role: "group",
		"aria-labelledby": this.root.getLabelNode()?.id ?? void 0,
		"aria-describedby": G(this.#e),
		"aria-disabled": ya(this.root.disabled.current),
		"data-invalid": this.root.isInvalid ? "" : void 0,
		"data-disabled": rt(this.root.disabled.current),
		[o_.input]: "",
		...this.attachment
	}));
	get props() {
		return G(this.#t);
	}
	set props(e) {
		$(this.#t, e);
	}
}, d_ = class e {
	static create() {
		return new e(c_.get());
	}
	root;
	#e = Z(() => this.root.name !== "");
	get shouldRender() {
		return G(this.#e);
	}
	set shouldRender(e) {
		$(this.#e, e);
	}
	#t = Z(() => this.root.value.current ? this.root.value.current.toString() : "");
	get isoValue() {
		return G(this.#t);
	}
	set isoValue(e) {
		$(this.#t, e);
	}
	constructor(e) {
		this.root = e;
	}
	#n = Z(() => ({
		name: this.root.name,
		value: this.isoValue,
		required: this.root.required.current
	}));
	get props() {
		return G(this.#n);
	}
	set props(e) {
		$(this.#n, e);
	}
}, f_ = class {
	opts;
	root;
	announcer;
	part;
	config;
	attachment;
	constructor(e, t, n, r) {
		this.opts = e, this.root = t, this.part = n, this.config = r, this.announcer = t.announcer, this.onkeydown = this.onkeydown.bind(this), this.onfocusout = this.onfocusout.bind(this), this.attachment = E(e.ref);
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
		e.ctrlKey || e.metaKey || this.root.disabled.current || (this.part !== "hour" && this.part !== "minute" && this.part !== "second" || this.part in t) && (e.key !== "Tab" && e.preventDefault(), Tp(e.key) && (w_(e.key) ? this.#i(t) : T_(e.key) ? this.#a(t) : gr(e.key) ? this.#o(e) : E_(e.key) ? this.#s(e) : um(e.key) && om(e, this.root.getFieldNode())));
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
		}), n && cm(e, this.root.getFieldNode());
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
		}), n && lm(e, this.root.getFieldNode());
	}
	onfocusout(e) {
		let t = this.part;
		t in this.root.states && (this.root.states[t].hasLeftFocus = !0), this.config.padZero && this.root.updateSegment(this.part, (e) => e && e.length === 1 ? `0${e}` : e);
	}
	getSegmentProps() {
		let e = this.root.segmentValues, t = this.root.placeholder.current, n = e[this.part] === null, r = gp(this.part) ? nm(this.part, t, e) : t;
		e[this.part] && (r = r.set({ [this.part]: Number.parseInt(e[this.part]) }));
		let a = r[this.part];
		if (this.part === "day" && !i(e.day) && i(e.month)) {
			let t = Number.parseInt(e.day);
			t >= 1 && t <= 31 && (a = t);
		}
		let o = this.#t(), s = this.#e(), c = n ? "Empty" : `${a}`;
		return this.part === "hour" && "dayPeriod" in e && e.dayPeriod && (c = n ? "Empty" : `${a} ${e.dayPeriod}`), {
			"aria-label": `${this.part}, `,
			"aria-valuemin": o,
			"aria-valuemax": s,
			"aria-valuenow": a,
			"aria-valuetext": c
		};
	}
	#c = Z(() => ({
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
		return G(this.#c);
	}
	set props(e) {
		$(this.#c, e);
	}
}, p_ = class extends f_ {
	#e = [];
	#t = 0;
	constructor(e, t) {
		super(e, t, "year", s_.year);
	}
	onkeydown(e) {
		e.ctrlKey || e.metaKey || this.root.disabled.current || (e.key !== "Tab" && e.preventDefault(), Tp(e.key) && (w_(e.key) || T_(e.key) ? (this.#n(), super.onkeydown(e)) : gr(e.key) ? this.#i(e) : E_(e.key) ? this.#a(e) : um(e.key) && om(e, this.root.getFieldNode())));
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
			if (String(i).length < 4) return this.#t > 0 && this.#e.length <= this.#t && r.length <= 4 ? (this.announcer.announce(i), r.length === 4 && (t = !0), r) : (this.announcer.announce(i), e1(i));
			this.announcer.announce(i), t = !0;
			let a = `${i}`;
			return a.length > 4 ? a.slice(0, 4) : a;
		}), this.#e.length === 4 && (t = !0), t && cm(e, this.root.getFieldNode());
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
		}), t && lm(e, this.root.getFieldNode());
	}
	onfocusout(e) {
		this.root.states.year.hasLeftFocus = !0, this.#e = [], this.#n(), this.root.updateSegment("year", (e) => e && e.length !== 4 ? e1(Number.parseInt(e)) : e);
	}
}, m_ = class extends f_ {
	constructor(e, t) {
		super(e, t, "day", s_.day);
	}
}, h_ = class extends f_ {
	constructor(e, t) {
		super(e, t, "month", s_.month);
	}
}, g_ = class extends f_ {
	constructor(e, t) {
		super(e, t, "hour", s_.hour);
	}
	onkeydown(e) {
		let t = this.root.segmentValues;
		(gr(e.key) || E_(e.key)) && this.root.dayPeriodNode && Cp(t) && (this.root.hourInputDayPeriodHint = t.dayPeriod), super.onkeydown(e), this.root.hourInputDayPeriodHint = null;
	}
}, __ = class extends f_ {
	constructor(e, t) {
		super(e, t, "minute", s_.minute);
	}
}, v_ = class extends f_ {
	constructor(e, t) {
		super(e, t, "second", s_.second);
	}
}, y_ = class e {
	static create(t) {
		return new e(t, c_.get());
	}
	opts;
	root;
	attachment;
	#e;
	constructor(e, t) {
		this.opts = e, this.root = t, this.#e = this.root.announcer, this.onkeydown = this.onkeydown.bind(this), this.attachment = E(e.ref, (e) => this.root.dayPeriodNode = e);
	}
	onkeydown(e) {
		!(e.ctrlKey || e.metaKey || this.root.disabled.current) && (e.key !== "Tab" && e.preventDefault(), C_(e.key)) && (w_(e.key) || T_(e.key) ? this.root.updateSegment("dayPeriod", (e) => e === "AM" ? (this.#e.announce("PM"), "PM") : (this.#e.announce("AM"), "AM")) : (E_(e.key) && (this.root.states.dayPeriod.hasLeftFocus = !1, this.root.updateSegment("dayPeriod", () => (this.#e.announce("AM"), "AM"))), e.key === "A" || e.key, this.root.updateSegment("dayPeriod", () => {
			let t = e.key === "A" || e.key === "a" ? "AM" : "PM";
			return this.#e.announce(t), t;
		}), um(e.key) && om(e, this.root.getFieldNode())));
	}
	#t = Z(() => {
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
		return G(this.#t);
	}
	set props(e) {
		$(this.#t, e);
	}
}, b_ = class e {
	static create(t) {
		return new e(t, c_.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = E(e.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"aria-hidden": c(!0),
		...this.root.getBaseSegmentAttrs("literal", this.opts.id.current),
		...this.attachment
	}));
	get props() {
		return G(this.#e);
	}
	set props(e) {
		$(this.#e, e);
	}
}, x_ = class e {
	static create(t) {
		return new e(t, c_.get());
	}
	opts;
	root;
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.onkeydown = this.onkeydown.bind(this), this.attachment = E(e.ref);
	}
	onkeydown(e) {
		e.key !== "Tab" && e.preventDefault(), this.root.disabled.current || um(e.key) && om(e, this.root.getFieldNode());
	}
	#e = Z(() => ({
		role: "textbox",
		id: this.opts.id.current,
		"aria-label": "timezone, ",
		style: { caretColor: "transparent" },
		onkeydown: this.onkeydown,
		...this.root.getBaseSegmentAttrs("timeZoneName", this.opts.id.current),
		"data-readonly": rt(!0),
		...this.attachment
	}));
	get props() {
		return G(this.#e);
	}
	set props(e) {
		$(this.#e, e);
	}
}, S_ = class {
	static create(e, t) {
		let n = c_.get();
		switch (e) {
			case "day": return new m_(t, n);
			case "month": return new h_(t, n);
			case "year": return new p_(t, n);
			case "hour": return new g_(t, n);
			case "minute": return new __(t, n);
			case "second": return new v_(t, n);
			case "dayPeriod": return new y_(t, n);
			case "literal": return new b_(t, n);
			case "timeZoneName": return new x_(t, n);
		}
	}
};
function C_(e) {
	return Tp(e) || e === "A" || e === "P" || e === "a" || e === "p";
}
function w_(e) {
	return e === C;
}
function T_(e) {
	return e === he;
}
function E_(e) {
	return e === ne;
}
function e1(e) {
	let t = 4 - String(e).length;
	return `${"0".repeat(t)}${e}`;
}
function t1(e, t) {
	Ca(t, !0);
	let n = d_.create();
	var r = Y(), i = q(r), a = (e) => {
		aa(e, po(() => n.props));
	};
	H(i, (e) => {
		n.shouldRender && e(a);
	}), z(e, r), So();
}
var n1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"name",
	"children",
	"child"
]), r1 = R("<div><!></div>"), i1 = R("<!> <!>", 1);
function a1(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "id", 19, () => ct(n)), i = X(t, "ref", 15, null), a = X(t, "name", 3, ""), o = xo(t, n1), s = u_.create({
		id: F(() => r()),
		ref: F(() => i(), (e) => i(e)),
		name: F(() => a())
	}), c = Z(() => tr(o, s.props));
	var l = i1(), u = q(l), d = (e) => {
		var n = Y(), r = q(n);
		to(r, () => t.child, () => ({
			props: G(c),
			segments: s.root.segmentContents
		})), z(e, n);
	}, f = (e) => {
		var n = r1();
		rs(n, () => ({ ...G(c) }));
		var r = J(n);
		to(r, () => t.children ?? no, () => ({ segments: s.root.segmentContents })), B(n), z(e, n);
	};
	H(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), t1(U(u, 2), {}), z(e, l), So();
}
var o1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"id",
	"ref",
	"children",
	"child",
	"part"
]), s1 = R("<span><!></span>");
function c1(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "id", 19, () => ct(n)), i = X(t, "ref", 15, null), a = xo(t, o1), o = S_.create(To(() => t.part), {
		id: F(() => r()),
		ref: F(() => i(), (e) => i(e))
	}), s = Z(() => tr(a, o.props));
	var c = Y(), l = q(c), u = (e) => {
		var n = Y(), r = q(n);
		to(r, () => t.child, () => ({ props: G(s) })), z(e, n);
	}, d = (e) => {
		var n = s1();
		rs(n, () => ({ ...G(s) }));
		var r = J(n);
		to(r, () => t.children ?? no), B(n), z(e, n);
	};
	H(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), z(e, c), So();
}
var l1 = new rn("DatePicker.Root"), u1 = class e {
	static create(t) {
		return l1.set(new e(t));
	}
	opts;
	constructor(e) {
		this.opts = e;
	}
};
function d1(e, t) {
	Ca(t, !0);
	let n = X(t, "open", 15, !1), r = X(t, "onOpenChange", 3, v), i = X(t, "onOpenChangeComplete", 3, v), a = X(t, "value", 15), o = X(t, "onValueChange", 3, v), s = X(t, "placeholder", 15), c = X(t, "onPlaceholderChange", 3, v), l = X(t, "isDateUnavailable", 3, () => !1), u = X(t, "validate", 3, v), f = X(t, "onInvalid", 3, v), p = X(t, "disabled", 3, !1), m = X(t, "readonly", 3, !1), h = X(t, "readonlySegments", 19, () => []), g = X(t, "hideTimeZone", 3, !1), _ = X(t, "required", 3, !1), y = X(t, "calendarLabel", 3, "Event"), b = X(t, "disableDaysOutsideMonth", 3, !0), x = X(t, "preventDeselect", 3, !1), S = X(t, "pagedNavigation", 3, !1), C = X(t, "weekdayFormat", 3, "narrow"), w = X(t, "isDateDisabled", 3, () => !1), T = X(t, "fixedWeeks", 3, !1), E = X(t, "numberOfMonths", 3, 1), D = X(t, "closeOnDateSelect", 3, !0), O = X(t, "initialFocus", 3, !1), ee = X(t, "monthFormat", 3, "long"), k = X(t, "yearFormat", 3, "numeric"), A = To(() => mf({
		granularity: t.granularity,
		defaultValue: a(),
		minValue: t.minValue,
		maxValue: t.maxValue
	}));
	function te() {
		s() === void 0 && s(A);
	}
	te(), xt.pre(() => s(), () => {
		te();
	});
	function j() {
		D() && n(!1);
	}
	let ne = u1.create({
		open: F(() => n(), (e) => {
			n(e), r()(e);
		}),
		value: F(() => a(), (e) => {
			a(e), o()(e);
		}),
		placeholder: F(() => s() ?? A, (e) => {
			s(e), c()(e);
		}),
		isDateUnavailable: F(() => l()),
		minValue: F(() => t.minValue),
		maxValue: F(() => t.maxValue),
		disabled: F(() => p()),
		readonly: F(() => m()),
		granularity: F(() => t.granularity),
		readonlySegments: F(() => h()),
		hourCycle: F(() => t.hourCycle),
		locale: d(() => t.locale),
		hideTimeZone: F(() => g()),
		required: F(() => _()),
		calendarLabel: F(() => y()),
		disableDaysOutsideMonth: F(() => b()),
		preventDeselect: F(() => x()),
		pagedNavigation: F(() => S()),
		weekStartsOn: F(() => t.weekStartsOn),
		weekdayFormat: F(() => C()),
		isDateDisabled: F(() => w()),
		fixedWeeks: F(() => T()),
		numberOfMonths: F(() => E()),
		initialFocus: F(() => O()),
		onDateSelect: F(() => j),
		defaultPlaceholder: A,
		monthFormat: F(() => ee()),
		yearFormat: F(() => k())
	});
	yn.create({
		open: ne.opts.open,
		onOpenChangeComplete: F(() => i())
	}), l_.create({
		value: ne.opts.value,
		disabled: ne.opts.disabled,
		readonly: ne.opts.readonly,
		readonlySegments: ne.opts.readonlySegments,
		validate: F(() => u()),
		onInvalid: F(() => f()),
		minValue: ne.opts.minValue,
		maxValue: ne.opts.maxValue,
		granularity: ne.opts.granularity,
		hideTimeZone: ne.opts.hideTimeZone,
		hourCycle: ne.opts.hourCycle,
		locale: ne.opts.locale,
		required: ne.opts.required,
		placeholder: ne.opts.placeholder,
		errorMessageId: F(() => t.errorMessageId),
		isInvalidProp: F(() => void 0)
	});
	var re = Y(), ie = q(re);
	L(ie, () => ln, (e, n) => {
		n(e, {
			children: (e, n) => {
				var r = Y(), i = q(r);
				to(i, () => t.children ?? no), z(e, r);
			},
			$$slots: { default: !0 }
		});
	}), z(e, re), So();
}
var f1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref"
]), p1 = R("<div><!></div>");
function m1(e, t) {
	let n = lo();
	Ca(t, !0);
	let r = X(t, "id", 19, () => ct(n)), i = X(t, "ref", 15, null), a = xo(t, f1), o = l1.get(), s = mh.create({
		id: F(() => r()),
		ref: F(() => i(), (e) => i(e)),
		calendarLabel: o.opts.calendarLabel,
		fixedWeeks: o.opts.fixedWeeks,
		isDateDisabled: o.opts.isDateDisabled,
		isDateUnavailable: o.opts.isDateUnavailable,
		locale: o.opts.locale,
		numberOfMonths: o.opts.numberOfMonths,
		pagedNavigation: o.opts.pagedNavigation,
		preventDeselect: o.opts.preventDeselect,
		readonly: o.opts.readonly,
		type: F(() => "single"),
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
		maxDays: F(() => void 0),
		monthFormat: o.opts.monthFormat,
		yearFormat: o.opts.yearFormat
	}), c = Z(() => tr(a, s.props));
	var l = Y(), u = q(l), d = (e) => {
		var n = Y(), r = q(n);
		{
			let e = Z(() => ({
				props: G(c),
				...s.snippetProps
			}));
			to(r, () => t.child, () => G(e));
		}
		z(e, n);
	}, f = (e) => {
		var n = p1();
		rs(n, () => ({ ...G(c) }));
		var r = J(n);
		to(r, () => t.children ?? no, () => s.snippetProps), B(n), z(e, n);
	};
	H(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), z(e, l), So();
}
var h1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"onOpenAutoFocus"
]);
function g1(e, t) {
	Ca(t, !0);
	let n = X(t, "ref", 15, null), r = xo(t, h1), i = Z(() => tr({ onOpenAutoFocus: t.onOpenAutoFocus }, { onOpenAutoFocus: oh }));
	yi(e, po(() => G(i), () => r, {
		get ref() {
			return n();
		},
		set ref(e) {
			n(e);
		}
	})), So();
}
var _1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"onkeydown"
]);
function v1(e, t) {
	Ca(t, !0);
	let n = X(t, "ref", 15, null), r = xo(t, _1);
	function i(e) {
		if (um(e.key)) {
			let t = e.currentTarget.closest(o_.selector("input"));
			if (!t) return;
			om(e, t);
		}
	}
	let a = Z(() => tr({ onkeydown: t.onkeydown }, { onkeydown: i }));
	ii(e, po(() => r, { "data-segment": "trigger" }, () => G(a), {
		get ref() {
			return n();
		},
		set ref(e) {
			n(e);
		}
	})), So();
}
var y1 = R("<div class=\"post-history-channel-row svelte-9wiq8c\"><span class=\"channel-icon svg-icon svelte-9wiq8c\" aria-hidden=\"true\"></span> <span class=\"channel-label svelte-9wiq8c\"> </span> <span class=\"channel-name svelte-9wiq8c\"> </span></div>"), b1 = R("<span class=\"deleted-badge svelte-9wiq8c\"> </span>"), x1 = R("<span class=\"delete-failed svelte-9wiq8c\"> </span>"), S1 = R("<div class=\"post-meta-inline svelte-9wiq8c\"><!> <!></div>"), C1 = R("<div class=\"more-icon svg-icon\"></div>"), w1 = R("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), T1 = R("<!> <!>", 1), E1 = R("<div class=\"post-history-menu-body\"><div class=\"post-history-menu-timestamp\"> </div> <!> <!> <!></div>"), e0 = R("<span class=\"svelte-9wiq8c\"> </span> <!>", 1), t0 = R("<div class=\"post-preview-header svelte-9wiq8c\"><!> <div class=\"post-preview-header-right svelte-9wiq8c\"><!> <!></div></div>"), n0 = {
	hash: "svelte-9wiq8c",
	code: ".post-preview-header.svelte-9wiq8c {display:flex;align-items:center;justify-content:space-between;gap:8px;color:var(--text-muted);font-size:0.875rem;line-height:1.3;}.post-preview-header-right.svelte-9wiq8c {display:flex;align-items:center;gap:2px;flex-shrink:0;margin-inline-start:auto;}.post-preview-header-right.svelte-9wiq8c > span:where(.svelte-9wiq8c) {white-space:nowrap;}.post-history-channel-row.svelte-9wiq8c {display:flex;align-items:center;gap:6px;min-width:0;color:var(--text-muted);font-size:0.875rem;line-height:1.3;}.channel-icon.svelte-9wiq8c {width:18px;height:18px;flex-shrink:0;mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.channel-label.svelte-9wiq8c {flex-shrink:0;}.channel-name.svelte-9wiq8c {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.post-meta-inline.svelte-9wiq8c {margin-inline-start:auto;display:flex;align-items:center;gap:6px;}.deleted-badge.svelte-9wiq8c {padding:2px 6px;border-radius:999px;background:color-mix(in srgb, var(--danger), transparent 82%);color:var(--danger);font-weight:600;}.delete-failed.svelte-9wiq8c {color:var(--danger);}.post-history-item-deleted .post-meta-inline.svelte-9wiq8c > :where(.svelte-9wiq8c):not(.deleted-badge) {opacity:0.65;}"
};
function r0(e, t) {
	Ca(t, !0), ro(e, n0);
	let n = () => Eo(wt, "$_", i), r = () => Eo(yt, "$locale", i), [i, a] = wo(), o = is().overlayTarget;
	var s = t0(), c = J(s), l = (e) => {
		var r = y1(), i = U(J(r), 2), a = W(i, !0), o = U(i, 2), s = W(o, !0);
		B(r), K((e) => {
			V(a, e), V(s, t.channelText);
		}, [() => n()("postHistory.channel")]), z(e, r);
	};
	H(c, (e) => {
		t.post.kind === 42 && e(l);
	});
	var u = U(c, 2), d = J(u), f = (e) => {
		var r = S1(), i = J(r), a = (e) => {
			var t = b1(), r = W(t, !0);
			K((e) => V(r, e), [() => n()("postHistory.deletedBadge")]), z(e, t);
		};
		H(i, (e) => {
			t.post.deletedAt && e(a);
		});
		var o = U(i, 2), s = (e) => {
			var t = x1(), r = W(t, !0);
			K((e) => V(r, e), [() => n()("postHistory.deleteFailed")]), z(e, t);
		};
		H(o, (e) => {
			t.deletionFailed && e(s);
		}), B(r), z(e, r);
	};
	H(d, (e) => {
		(t.post.deletedAt || t.deletionFailed) && e(f);
	});
	var p = U(d, 2), m = (e) => {
		var i = e0(), a = q(i), s = W(a, !0), c = U(a, 2);
		L(c, () => ti, (e, i) => {
			i(e, {
				get open() {
					return t.menuOpen;
				},
				get onOpenChange() {
					return t.onMenuOpenChange;
				},
				children: (e, i) => {
					var a = T1(), s = q(a);
					{
						let e = Z(() => n()("common.showActions"));
						L(s, () => En, (t, n) => {
							n(t, {
								class: "menu-trigger post-history-menu-trigger",
								get "aria-label"() {
									return G(e);
								},
								children: (e, t) => {
									var n = C1();
									z(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var c = U(s, 2);
					L(c, () => it, (e, i) => {
						i(e, {
							get to() {
								return o;
							},
							children: (e, i) => {
								var a = Y(), o = q(a);
								L(o, () => Si, (e, i) => {
									i(e, {
										side: "bottom",
										align: "start",
										sideOffset: 8,
										class: "post-history-menu-content",
										trapFocus: !1,
										preventScroll: !1,
										onCloseAutoFocus: (e) => e.preventDefault(),
										children: (e, i) => {
											let a = Z(() => t.getActionItems());
											var o = E1(), s = J(o), c = W(s, !0), l = U(s, 2);
											L(l, () => fc, (e, t) => {
												t(e, { class: "post-history-menu-separator" });
											});
											var u = U(l, 2), d = (e) => {
												var r = T1(), i = q(r);
												L(i, () => Cr, (e, r) => {
													r(e, {
														class: "menu-action-button",
														get onSelect() {
															return t.onShowSurroundingPosts;
														},
														children: (e, t) => {
															var r = w1(), i = U(q(r), 2), a = W(i, !0);
															K((e) => V(a, e), [() => n()("postHistory.showSurroundingPosts")]), z(e, r);
														},
														$$slots: { default: !0 }
													});
												});
												var a = U(i, 2);
												L(a, () => fc, (e, t) => {
													t(e, { class: "post-history-menu-separator" });
												}), z(e, r);
											};
											H(u, (e) => {
												t.showSurroundingPostsAction && e(d);
											});
											var f = U(u, 2);
											Ts(f, po({
												order: "standard",
												showDeleteSeparator: !1
											}, () => G(a))), B(o), K((e) => V(c, e), [() => mr(t.post.postedAt, r())]), z(e, o);
										},
										$$slots: { default: !0 }
									});
								}), z(e, a);
							},
							$$slots: { default: !0 }
						});
					}), z(e, a);
				},
				$$slots: { default: !0 }
			});
		}), K((e) => V(s, e), [() => ni(t.post.postedAt)]), z(e, i);
	};
	H(p, (e) => {
		t.showTimestampMenu && e(m);
	}), B(u), B(s), z(e, s), So(), a();
}
var i0 = R("<div class=\"post-preview-quotes svelte-6zjobi\"></div>"), a0 = {
	hash: "svelte-6zjobi",
	code: ".post-preview-quotes.svelte-6zjobi {display:flex;flex-direction:column;gap:4px;min-width:0;}.post-preview-body .post-preview-quotes.svelte-6zjobi {margin-inline-start:-0.5rem;}\n\n    /* A quote of a quote sits inside the quoted card's own padding. */.post-history-related-card .post-preview-quotes.svelte-6zjobi {margin-inline-start:0;}"
};
function o0(e, t) {
	Ca(t, !0), ro(e, a0);
	let n = () => Eo(wt, "$_", i), r = () => Eo(yt, "$locale", i), [i, a] = wo(), o = X(t, "getNestedPreviews", 3, void 0), s = X(t, "getNestedModel", 3, void 0);
	var c = Y(), l = q(c), u = (e) => {
		var i = i0();
		so(i, 21, () => t.previews, (e) => e.eventId, (e, i) => {
			let a = (e) => {
				var n = Y(), r = q(n), a = (e) => {
					{
						let n = Z(() => `${t.parentEventId}:${G(i).event.id}`), r = Z(() => o()(G(i).event.id)), a = Z(() => s() ?? t.getModel);
						o0(e, {
							get parentEventId() {
								return G(n);
							},
							get previews() {
								return G(r);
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
								return G(a);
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
				H(r, (e) => {
					G(i).status === "resolved" && o() && e(a);
				}), z(e, n);
			};
			{
				let s = (e) => {
					var n = Y(), r = q(n), a = (e) => {
						let n = Z(() => t.buildRecord(G(i).event));
						nc(e, {
							get post() {
								return G(n);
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
								let n = Z(() => t.getReactionReadModel(G(i).event.id));
								var r = Y(), a = q(r), o = (e) => {
									{
										let r = Z(() => t.isReactionExpanded(G(i).event.id)), a = Z(() => t.getReactionLabel(G(i).event.id));
										ws(e, {
											get count() {
												return G(n).totalCount;
											},
											get expanded() {
												return G(r);
											},
											get ariaLabel() {
												return G(a);
											},
											onToggle: () => t.onToggleReaction(G(i).event.id)
										});
									}
								};
								H(a, (e) => {
									G(n) && G(n).totalCount > 0 && e(o);
								}), z(e, r);
							},
							$$slots: { reactionExtras: !0 }
						});
					};
					H(r, (e) => {
						G(i).status === "resolved" && e(a);
					}), z(e, n);
				}, c = (e) => {
					var n = Y(), r = q(n), a = (e) => {
						let n = Z(() => t.getReactionReadModel(G(i).event.id));
						var r = Y(), a = q(r), o = (e) => {
							ic(e, {
								get readModel() {
									return G(n);
								},
								get emojiLoadStateByUrl() {
									return t.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return t.emojiImageMetaByUrl;
								}
							});
						}, s = Z(() => G(n) && G(n).totalCount > 0 && t.isReactionExpanded(G(i).event.id));
						H(a, (e) => {
							G(s) && e(o);
						}), z(e, r);
					};
					H(r, (e) => {
						G(i).status === "resolved" && e(a);
					}), z(e, n);
				}, l = (e) => {
					var a = Y(), o = q(a), s = (e) => {
						let a = Z(() => t.buildRecord(G(i).event)), o = Z(() => t.buildMenuKey(t.parentEventId, G(a).eventId)), s = Z(() => n()("common.showActions"));
						{
							let n = (e) => {
								{
									let n = Z(() => t.getActionItems(G(a)));
									Ts(e, po({
										order: "standard",
										showDeleteSeparator: !0
									}, () => G(n)));
								}
							}, i = Z(() => t.isMenuOpen(G(o))), c = Z(() => mr(G(a).postedAt, r()));
							sc(e, {
								get open() {
									return G(i);
								},
								onOpenChange: (e) => t.onMenuOpenChange(G(o), e),
								get triggerAriaLabel() {
									return G(s);
								},
								get tooltipContent() {
									return G(s);
								},
								enableTooltip: !0,
								get timestamp() {
									return G(c);
								},
								items: n,
								$$slots: { items: !0 }
							});
						}
					};
					H(o, (e) => {
						G(i).status === "resolved" && e(s);
					}), z(e, a);
				}, u = Z(() => G(i).status === "resolved" ? t.getSensitiveBodyLoader(G(i).event) : void 0), d = Z(() => G(i).status === "resolved" ? t.getModel(G(i).event.id) : void 0), f = Z(() => G(i).status === "resolved" && (o()?.(G(i).event.id).length ?? 0) > 0 ? a : void 0);
				xr(e, {
					get preview() {
						return G(i);
					},
					get loadSensitiveBody() {
						return G(u);
					},
					get model() {
						return G(d);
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
					onRetry: () => t.onRetry(G(i).eventId),
					get afterContent() {
						return G(f);
					},
					footerActions: s,
					footerDetails: c,
					footerMenu: l,
					$$slots: {
						footerActions: !0,
						footerDetails: !0,
						footerMenu: !0
					}
				});
			}
		}), B(i), z(e, i);
	};
	H(l, (e) => {
		t.previews.length > 0 && e(u);
	}), z(e, c), So(), a();
}
var s0 = R("<span> </span>"), c0 = {
	hash: "svelte-1uufmpv",
	code: ".post-history-status-pill.svelte-1uufmpv {display:inline-flex;align-items:center;justify-content:center;min-height:18px;padding:0 8px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:999px;background:color-mix(in srgb, currentColor 8%, transparent);font-size:0.72rem;line-height:1;white-space:nowrap;}.post-history-status-pill-muted.svelte-1uufmpv {color:var(--text-muted, currentColor);}.post-history-status-pill-danger.svelte-1uufmpv {color:var(--destructive-fg, currentColor);}"
};
function l0(e, t) {
	Ca(t, !0), ro(e, c0);
	let n = X(t, "className", 3, "");
	var r = s0(), i = W(r, !0);
	K((e) => {
		Ea(r, 1, e, "svelte-1uufmpv"), ns(r, "aria-label", t.label), ns(r, "title", t.label), V(i, t.label);
	}, [() => ao(`post-history-status-pill post-history-status-pill-${t.tone} ${n()}`.trim())]), z(e, r), So();
}
function u0(e, t) {
	Ca(t, !0);
	let n = () => Eo(wt, "$_", r), [r, i] = wo(), a = Z(() => {
		if (t.eventId) return or[t.eventId];
	}), o = Z(() => {
		var e = G(a);
		return e === "pending" || e === "processing" ? n()("postHistory.deleteSending") : e === "failed" ? n()("postHistory.deleteFailed") : null;
	});
	var s = Y(), c = q(s), l = (e) => {
		{
			let t = Z(() => G(a) === "failed" ? "danger" : "muted"), n = Z(() => `post-history-deletion-lifecycle-status ${G(a) ?? ""}`.trim());
			l0(e, {
				get label() {
					return G(o);
				},
				get tone() {
					return G(t);
				},
				get className() {
					return G(n);
				}
			});
		}
	};
	H(c, (e) => {
		G(o) && e(l);
	}), z(e, s), So(), i();
}
function d0(e, t) {
	Ca(t, !0);
	let n = X(t, "model", 3, void 0), r = X(t, "loadSensitiveBody", 3, void 0), i = X(t, "emojiLoadStateByUrl", 19, () => ({})), a = X(t, "emojiImageMetaByUrl", 19, () => ({})), s = X(t, "scrollRoot", 3, null), c = X(t, "onImageOpen", 3, void 0), l = X(t, "topActions", 3, void 0), u = X(t, "footerLeftExtras", 3, void 0), d = X(t, "footerActions", 3, void 0), f = X(t, "footerDetails", 3, void 0), p = X(t, "footerMenu", 3, void 0), m = X(t, "afterContent", 3, void 0);
	o(e, {
		get event() {
			return t.node.event;
		},
		get profile() {
			return t.node.profile;
		},
		get model() {
			return n();
		},
		get loadSensitiveBody() {
			return r();
		},
		get emojiLoadStateByUrl() {
			return i();
		},
		get emojiImageMetaByUrl() {
			return a();
		},
		get scrollRoot() {
			return s();
		},
		get onImageOpen() {
			return c();
		},
		get topActions() {
			return l();
		},
		get footerLeftExtras() {
			return u();
		},
		get footerActions() {
			return d();
		},
		get footerDetails() {
			return f();
		},
		get footerMenu() {
			return p();
		},
		get afterContent() {
			return m();
		}
	}), So();
}
var f0 = R("<span class=\"post-history-context-deleted-label svelte-1kez5et\"> </span>"), p0 = R("<p class=\"post-history-context-message svelte-1kez5et\"> </p>"), m0 = R("<p class=\"post-history-context-message post-history-context-error svelte-1kez5et\"> </p> <!>", 1), h0 = R("<div class=\"post-history-thread-node-parent svelte-1kez5et\"><!></div>"), g0 = R("<div class=\"post-history-thread-node-top-actions svelte-1kez5et\"><!></div>"), _0 = R("<div class=\"find_in_page-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), v0 = R("<p role=\"status\"> </p>"), y0 = R("<div class=\"post-history-thread-node-children svelte-1kez5et\"></div>"), b0 = R("<div class=\"post-history-thread-node-view svelte-1kez5et\"><!> <div class=\"post-history-thread-node-anchor svelte-1kez5et\"><!></div> <!> <!></div>"), x0 = {
	hash: "svelte-1kez5et",
	code: ".post-history-thread-node-top-actions.svelte-1kez5et {width:100%;height:28px;}.post-history-thread-node-view.svelte-1kez5et {display:grid;gap:1px;}.post-history-thread-node-parent.svelte-1kez5et,\n    .post-history-thread-node-children.svelte-1kez5et {display:grid;gap:2px;}.post-history-thread-node-parent.svelte-1kez5et {padding-inline-start:0;}.post-history-thread-node-anchor.svelte-1kez5et {display:grid;min-width:0;margin-inline-start:min(var(--thread-context-indent), 12%);}.post-history-thread-node-children.svelte-1kez5et {padding-inline-start:0;}.post-history-context-button {min-height:28px;padding:2px 6px;color:var(--text-muted);background:var(--btn-bg);font-size:0.82rem;}.post-history-context-message.svelte-1kez5et {margin:0;color:var(--text-muted);font-size:0.82rem;}.post-history-context-deleted-label.svelte-1kez5et {width:fit-content;min-height:28px;padding:2px 6px;color:var(--text-muted);background-color:transparent;border:1px solid var(--btn-border);font-size:0.82rem;font-weight:normal;cursor:default;user-select:none;display:flex;align-items:center;}.post-history-context-error.svelte-1kez5et {color:var(--danger);}"
};
function S0(e, t) {
	Ca(t, !0), ro(e, x0);
	let n = () => Eo(wt, "$_", r), [r, i] = wo(), a = (e) => {
		var n = Y(), r = q(n);
		to(r, () => s() ?? no, () => t.state.node.event), z(e, n);
	}, o = X(t, "previewModelByEventId", 19, () => ({})), s = X(t, "nodeQuotes", 3, void 0), c = X(t, "hasNodeQuotes", 3, void 0), l = X(t, "getSensitiveBodyLoader", 3, void 0), u = X(t, "emojiLoadStateByUrl", 19, () => ({})), d = X(t, "emojiImageMetaByUrl", 19, () => ({})), f = X(t, "scrollRoot", 3, null), p = X(t, "onImageOpen", 3, void 0), m = X(t, "buildPostRecordForNode", 3, void 0), h = X(t, "onReplyPost", 3, void 0), g = X(t, "onQuotePost", 3, void 0), _ = X(t, "onReactionPost", 3, void 0), v = X(t, "onZapPost", 3, void 0), y = X(t, "getReactionReadModel", 3, void 0), b = X(t, "isReactionExpanded", 3, void 0), x = X(t, "getReactionLabel", 3, void 0), S = X(t, "onToggleReaction", 3, void 0), C = X(t, "onToggleParent", 3, void 0), w = X(t, "onRetryParent", 3, void 0), T = X(t, "onRefreshRelatedEvents", 3, void 0), E = X(t, "onToggleChildren", 3, void 0), D = X(t, "onRetryChildren", 3, void 0), O = Z(() => mr(t.state.node.event.created_at * 1e3)), ee = Z(() => `${ma(t.state.depthFromAnchor)}rem`), k = Z(() => t.state.repliesActionState.status === "loaded" && t.state.repliesActionState.replyCount > 0);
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
		e.status === "failed" || e.status === "loaded" && e.replyCount === 0 ? D()?.(t.state.node.eventId) : E()?.(t.state.node.eventId);
	}
	var j = b0(), ne = J(j), re = (e) => {
		var r = h0(), i = J(r), a = (e) => {
			S0(e, {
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
					return D();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}, O = (e) => {
			var t = f0(), r = W(t, !0);
			K((e) => V(r, e), [() => n()("postHistory.replyTargetDeleted")]), z(e, t);
		}, ee = (e) => {
			var t = p0(), r = W(t, !0);
			K((e) => V(r, e), [() => n()("postHistory.contextNotFound")]), z(e, t);
		}, k = (e) => {
			var r = m0(), i = q(r), a = W(i, !0), o = U(i, 2);
			pt(o, {
				type: "button",
				className: "post-history-context-button post-history-context-retry-button",
				onClick: () => w()?.(t.state.node.eventId),
				children: (e, t) => {
					io();
					var r = uo();
					K((e) => V(r, e), [() => n()("postHistory.contextRetry")]), z(e, r);
				},
				$$slots: { default: !0 }
			}), K((e) => V(a, e), [() => n()("postHistory.contextFetchFailed")]), z(e, r);
		};
		H(i, (e) => {
			t.state.parentExpansion.visibleParent && t.state.parentNodeState ? e(a) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted ? e(O, 1) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentMissing ? e(ee, 2) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentError && e(k, 3);
		}), B(r), z(e, r);
	};
	H(ne, (e) => {
		t.state.parentTargetId && e(re);
	});
	var ie = U(ne, 2);
	let ae;
	var oe = J(ie);
	{
		let e = (e) => {
			var n = Y(), r = q(n), i = (e) => {
				var n = g0(), r = J(n);
				{
					let e = Z(() => t.state.parentExpansion.visibleParent && t.state.parentExpansion.showParentLoadingIndicator);
					as(r, {
						get expanded() {
							return t.state.parentExpansion.visibleParent;
						},
						get loading() {
							return G(e);
						},
						onClick: () => C()?.(t.state.node.eventId)
					});
				}
				B(n), z(e, n);
			};
			H(r, (e) => {
				t.state.parentTargetId && !t.state.parentAlreadyInPath && !(t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted) && e(i);
			}), z(e, n);
		}, r = (e) => {
			u0(e, { get eventId() {
				return t.state.node.eventId;
			} });
		}, i = (e) => {
			var n = Y(), r = q(n), i = (e) => {
				{
					let n = (e) => {
						var n = Y(), r = q(n), i = (e) => {
							{
								let n = Z(A), r = Z(A);
								hs(e, {
									get count() {
										return t.state.repliesActionState.replyCount;
									},
									get selected() {
										return t.state.repliesActionState.visible;
									},
									get ariaLabel() {
										return G(n);
									},
									get tooltipContent() {
										return G(r);
									},
									onClick: te
								});
							}
						};
						H(r, (e) => {
							G(k) && e(i);
						}), z(e, n);
					}, r = (e) => {
						let n = Z(() => y()?.(t.state.node.eventId));
						var r = Y(), i = q(r), a = (e) => {
							{
								let r = Z(() => b()?.(t.state.node.eventId) ?? !1), i = Z(() => x()?.(t.state.node.eventId) ?? "");
								ws(e, {
									get count() {
										return G(n).totalCount;
									},
									get expanded() {
										return G(r);
									},
									get ariaLabel() {
										return G(i);
									},
									onToggle: () => S()?.(t.state.node.eventId)
								});
							}
						};
						H(i, (e) => {
							G(n) && G(n).totalCount > 0 && e(a);
						}), z(e, r);
					}, i = Z(() => m()(t.state));
					nc(e, {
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
							return G(i);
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
			H(r, (e) => {
				m() && e(i);
			}), z(e, n);
		}, w = (e) => {
			let n = Z(() => y()?.(t.state.node.eventId));
			var r = Y(), i = q(r), a = (e) => {
				ic(e, {
					get readModel() {
						return G(n);
					},
					get emojiLoadStateByUrl() {
						return u();
					},
					get emojiImageMetaByUrl() {
						return d();
					}
				});
			}, o = Z(() => G(n) && G(n).totalCount > 0 && (b()?.(t.state.node.eventId) ?? !1));
			H(i, (e) => {
				G(o) && e(a);
			}), z(e, r);
		}, E = (e) => {
			let r = Z(() => n()("common.showActions"));
			sc(e, {
				get triggerAriaLabel() {
					return G(r);
				},
				get tooltipContent() {
					return G(r);
				},
				enableTooltip: !0,
				get timestamp() {
					return G(O);
				},
				items: (e) => {
					{
						let r = (e) => {
							var r = Y(), i = q(r);
							{
								let e = Z(() => t.state.relatedEventsStatus === "loading");
								L(i, () => Cr, (r, i) => {
									i(r, {
										class: "menu-action-button",
										get disabled() {
											return G(e);
										},
										onSelect: () => T()?.(t.state.node.eventId),
										children: (e, t) => {
											var r = _0(), i = U(q(r), 2), a = W(i, !0);
											K((e) => V(a, e), [() => n()("postHistory.checkRelatedEvents")]), z(e, r);
										},
										$$slots: { default: !0 }
									});
								});
							}
							z(e, r);
						}, i = Z(() => t.getActionItems(t.state));
						Ts(e, po({
							order: "raw-json-first",
							showDeleteSeparator: !0
						}, () => G(i), {
							afterExternalClient: r,
							$$slots: { afterExternalClient: !0 }
						}));
					}
				},
				$$slots: { items: !0 }
			});
		}, D = Z(() => l()?.(t.state.node.event)), ee = Z(() => s() && c()?.(t.state.node.eventId) ? a : void 0);
		d0(oe, {
			get node() {
				return t.state.node;
			},
			get model() {
				return o()[t.state.node.eventId];
			},
			get loadSensitiveBody() {
				return G(D);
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
				return G(ee);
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
		});
	}
	B(ie);
	var se = U(ie, 2), ce = (e) => {
		var t = v0(), r = W(t, !0);
		K((e) => V(r, e), [() => n()("postHistory.relatedEventsFailed")]), z(e, t);
	};
	H(se, (e) => {
		t.state.relatedEventsStatus === "failed" && e(ce);
	});
	var le = U(se, 2), ue = (e) => {
		var n = y0();
		so(n, 21, () => t.state.replyNodeStates, (e) => e.node.eventId, (e, n) => {
			S0(e, {
				get state() {
					return G(n);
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
					return D();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}), B(n), z(e, n);
	};
	H(le, (e) => {
		t.state.repliesActionState.visible && t.state.replyNodeStates.length > 0 && e(ue);
	}), B(j), K(() => {
		ns(ie, "data-post-history-thread-anchor-scope-id", t.state.anchorEventId), ns(ie, "data-post-history-thread-anchor-event-id", t.state.node.eventId), ae = eo(ie, "", ae, { "--thread-context-indent": G(ee) });
	}), z(e, j), So(), i();
}
var C0 = R("<span class=\"post-history-context-deleted-label post-history-thread-direct-parent-context svelte-nb00ha\"> </span>"), w0 = R("<p class=\"post-history-context-message post-history-thread-direct-parent-context svelte-nb00ha\"> </p>"), T0 = R("<p class=\"post-history-context-message post-history-context-error post-history-thread-direct-parent-context svelte-nb00ha\"> </p> <!>", 1), E0 = R("<div class=\"post-history-thread-parent-panel svelte-nb00ha\"><!> <div class=\"post-history-context-actions svelte-nb00ha\"><!></div></div>"), ev = R("<div class=\"post-history-thread-replies-panel svelte-nb00ha\"><div class=\"post-history-thread-replies-list svelte-nb00ha\"></div></div>"), tv = {
	hash: "svelte-nb00ha",
	code: ".post-history-thread-parent-panel.svelte-nb00ha,\n    .post-history-thread-replies-panel.svelte-nb00ha {display:grid;gap:6px;}.post-history-thread-parent-panel.svelte-nb00ha {padding-bottom:4px;}.post-history-thread-replies-list.svelte-nb00ha {display:grid;}.post-history-context-actions.svelte-nb00ha {display:flex;flex-wrap:wrap;gap:6px;}.post-history-thread-direct-parent-context {margin-inline-start:var(--thread-direct-parent-indent);}.post-history-context-button {min-height:28px;padding:2px 6px;color:var(--text-muted);background:transparent;font-size:0.82rem;}\n\n    @media (hover: hover) and (pointer: fine) {.post-history-context-button:hover:not(:disabled) {color:var(--theme);background:color-mix(in srgb, var(--theme) 10%, transparent);}\n    }.post-history-context-message.svelte-nb00ha {margin:0;color:var(--text-muted);font-size:0.82rem;}.post-history-context-deleted-label.svelte-nb00ha {width:fit-content;min-height:28px;padding:2px 6px;color:var(--text-muted);background-color:transparent;border:1px solid var(--btn-border);font-size:0.82rem;font-weight:normal;cursor:default;user-select:none;display:flex;align-items:center;}.post-history-context-error.svelte-nb00ha {color:var(--danger);}"
};
function nv(e, t) {
	Ca(t, !0), ro(e, tv);
	let n = () => Eo(wt, "$_", r), [r, i] = wo(), a = X(t, "previewModelByEventId", 19, () => ({})), o = X(t, "nodeQuotes", 3, void 0), s = X(t, "hasNodeQuotes", 3, void 0), c = X(t, "getSensitiveBodyLoader", 3, void 0), l = X(t, "emojiLoadStateByUrl", 19, () => ({})), u = X(t, "emojiImageMetaByUrl", 19, () => ({})), d = X(t, "scrollRoot", 3, null), f = X(t, "onImageOpen", 3, void 0), p = X(t, "buildPostRecordForNode", 3, void 0), m = X(t, "onReplyPost", 3, void 0), h = X(t, "onQuotePost", 3, void 0), g = X(t, "onReactionPost", 3, void 0), _ = X(t, "onZapPost", 3, void 0), v = X(t, "getReactionReadModel", 3, void 0), y = X(t, "isReactionExpanded", 3, void 0), b = X(t, "getReactionLabel", 3, void 0), x = X(t, "onToggleReaction", 3, void 0), S = X(t, "onToggleParent", 3, void 0), C = X(t, "onRetryParent", 3, void 0), w = X(t, "onToggleNodeParent", 3, void 0), T = X(t, "onRetryNodeParent", 3, void 0), E = X(t, "onRefreshRelatedEvents", 3, void 0), D = X(t, "onToggleNodeChildren", 3, void 0), O = X(t, "onRetryNodeChildren", 3, void 0), ee = `${ma(-1)}rem`, k = Z(() => t.state.parentNode ? {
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
	var A = Y(), te = q(A), j = (e) => {
		var r = E0(), i = J(r), A = (e) => {
			S0(e, {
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
					return D();
				},
				get onRetryChildren() {
					return O();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}, te = (e) => {
			S0(e, {
				get state() {
					return G(k);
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
					return D();
				},
				get onRetryChildren() {
					return O();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}, j = (e) => {
			var t = C0(), r = W(t, !0);
			K((e) => V(r, e), [() => n()("postHistory.replyTargetDeleted")]), z(e, t);
		}, ne = (e) => {
			var t = w0(), r = W(t, !0);
			K((e) => V(r, e), [() => n()("postHistory.contextNotFound")]), z(e, t);
		}, re = (e) => {
			var t = T0(), r = q(t), i = W(r, !0), a = U(r, 2);
			pt(a, {
				type: "button",
				className: "post-history-context-button post-history-context-retry-button",
				onClick: () => C()?.(),
				children: (e, t) => {
					io();
					var r = uo();
					K((e) => V(r, e), [() => n()("postHistory.contextRetry")]), z(e, r);
				},
				$$slots: { default: !0 }
			}), K((e) => V(i, e), [() => n()("postHistory.contextFetchFailed")]), z(e, t);
		};
		H(i, (e) => {
			t.state.parentExpansion.visibleParent && t.state.parentNodeState ? e(A) : t.state.parentExpansion.visibleParent && G(k) ? e(te, 1) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted ? e(j, 2) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentMissing ? e(ne, 3) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentError && e(re, 4);
		});
		var ie = U(i, 2), ae = J(ie), oe = (e) => {
			{
				let n = Z(() => t.state.parentExpansion.visibleParent && t.state.parentExpansion.showParentLoadingIndicator);
				as(e, {
					get expanded() {
						return t.state.parentExpansion.visibleParent;
					},
					get loading() {
						return G(n);
					},
					onClick: () => S()?.()
				});
			}
		};
		H(ae, (e) => {
			t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted || e(oe);
		}), B(ie), B(r), K(() => eo(r, `--thread-direct-parent-indent: ${ee}`)), z(e, r);
	}, ne = (e) => {
		var n = ev(), r = J(n);
		so(r, 21, () => t.state.replyNodeStates, (e) => e.node.eventId, (e, n) => {
			S0(e, {
				get state() {
					return G(n);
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
					return D();
				},
				get onRetryChildren() {
					return O();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}), B(r), B(n), z(e, n);
	};
	H(te, (e) => {
		t.section === "parent" && t.state.parentTargetId ? e(j) : t.section === "children" && t.state.repliesActionState.visible && t.state.replyNodeStates.length > 0 && e(ne, 1);
	}), z(e, A), So(), i();
}
var rv = R("<div class=\"open-in-new-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), iv = R("<div class=\"find_in_page-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), av = R("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), ov = R("<!> <!> <!> <!> <!>", 1), sv = R("<p role=\"status\"> </p>"), cv = R("<!> <!> <!> <!>", 1);
function lv(e, t) {
	Ca(t, !0);
	let n = () => Eo(wt, "$_", i), r = () => Eo(yt, "$locale", i), [i, a] = wo(), o = (e, t = no) => {
		var n = Y(), r = q(n), i = (e) => {
			Ss(e, {
				get totalMsat() {
					return s().totalMsat;
				},
				get count() {
					return s().count;
				},
				get expanded() {
					return c();
				},
				get onToggle() {
					return l();
				}
			});
		};
		H(r, (e) => {
			s() && l() && e(i);
		}), z(e, n);
	}, s = X(t, "zapReadModel", 3, null), c = X(t, "zapsExpanded", 3, !1), l = X(t, "onToggleZaps", 3, void 0), u = X(t, "rxNostr", 3, void 0), d = Z(() => !!s() && s().count > 0);
	var f = cv(), p = q(f);
	{
		let e = (e) => {
			{
				let n = (e) => {
					var n = Y(), r = q(n), i = (e) => {
						hs(e, {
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
					H(r, (e) => {
						t.graphState.repliesActionState.status === "loaded" && t.graphState.repliesActionState.replyCount > 0 && e(i);
					}), z(e, n);
				}, r = (e) => {
					var n = Y(), r = q(n), i = (e) => {
						ws(e, {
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
					H(r, (e) => {
						t.graphState.reactionSummary.totalCount > 0 && e(i);
					}), z(e, n);
				}, i = Z(() => G(d) && l() ? o : void 0);
				nc(e, {
					get onReactionPost() {
						return t.onReactionPost;
					},
					get onZapPost() {
						return t.onZapPost;
					},
					get zapExtras() {
						return G(i);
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
			let i = Z(() => n()("common.showActions"));
			var a = Y(), o = q(a), s = (e) => {
				{
					let a = (e) => {
						var r = ov(), i = q(r);
						L(i, () => Cr, (e, n) => {
							n(e, {
								class: "menu-action-button",
								get onSelect() {
									return t.onOpenExternalClient;
								},
								children: (e, n) => {
									var r = rv(), i = U(q(r), 2), a = W(i, !0);
									K(() => V(a, t.externalClientLabel)), z(e, r);
								},
								$$slots: { default: !0 }
							});
						});
						var a = U(i, 2);
						L(a, () => fc, (e, t) => {
							t(e, { class: "post-history-menu-separator" });
						});
						var o = U(a, 2);
						{
							let e = Z(() => t.graphState.relatedEventsStatus === "loading");
							L(o, () => Cr, (r, i) => {
								i(r, {
									class: "menu-action-button",
									get disabled() {
										return G(e);
									},
									get onSelect() {
										return t.onRefreshRelatedEvents;
									},
									children: (e, t) => {
										var r = iv(), i = U(q(r), 2), a = W(i, !0);
										K((e) => V(a, e), [() => n()("postHistory.checkRelatedEvents")]), z(e, r);
									},
									$$slots: { default: !0 }
								});
							});
						}
						var s = U(o, 2), c = (e) => {
							var r = Y(), i = q(r);
							L(i, () => Cr, (e, r) => {
								r(e, {
									class: "menu-action-button",
									get onSelect() {
										return t.onShowSurroundingPosts;
									},
									children: (e, t) => {
										var r = av(), i = U(q(r), 2), a = W(i, !0);
										K((e) => V(a, e), [() => n()("postHistory.showSurroundingPosts")]), z(e, r);
									},
									$$slots: { default: !0 }
								});
							}), z(e, r);
						};
						H(s, (e) => {
							t.isSearchMode && e(c);
						});
						var l = U(s, 2);
						{
							let e = Z(() => !!(t.onReplyPost || t.onQuotePost)), n = Z(() => t.getActionItems());
							Ts(l, po({
								order: "standard",
								get showDeleteSeparator() {
									return G(e);
								}
							}, () => G(n)));
						}
						z(e, r);
					}, o = Z(() => mr(t.post.postedAt, r()));
					sc(e, {
						lazy: !0,
						get open() {
							return t.menuOpen;
						},
						get onOpenChange() {
							return t.onMenuOpenChange;
						},
						get triggerAriaLabel() {
							return G(i);
						},
						get tooltipContent() {
							return G(i);
						},
						enableTooltip: !0,
						get timestamp() {
							return G(o);
						},
						items: a,
						$$slots: { items: !0 }
					});
				}
			};
			H(o, (e) => {
				t.showTimestampMenu && e(s);
			}), z(e, a);
		}, a = Z(() => t.showTimestampMenu ? hi(t.post.postedAt) : ""), s = Z(() => !!t.post.deletedAt);
		re(p, {
			get formattedDate() {
				return G(a);
			},
			get dimmed() {
				return G(s);
			},
			actions: e,
			trailing: i,
			$$slots: {
				actions: !0,
				trailing: !0
			}
		});
	}
	var m = U(p, 2), h = (e) => {
		var t = sv(), r = W(t, !0);
		K((e) => V(r, e), [() => n()("postHistory.relatedEventsFailed")]), z(e, t);
	};
	H(m, (e) => {
		t.graphState.relatedEventsStatus === "failed" && e(h);
	});
	var g = U(m, 2), _ = (e) => {
		ic(e, {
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
	H(g, (e) => {
		t.graphState.reactionSummary.totalCount > 0 && t.reactionsExpanded && e(_);
	});
	var v = U(g, 2), y = (e) => {
		ms(e, {
			get readModel() {
				return s();
			},
			get rxNostr() {
				return u();
			}
		});
	};
	H(v, (e) => {
		G(d) && s() && c() && e(y);
	}), z(e, f), So(), a();
}
var uv = function() {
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
}();
function dv(e, t, r) {
	return e?.schemaVersion === 1 && e.source === "citrine-backup" && e.ownerPubkeyHex === t && e.kindsKey === r && Array.isArray(e.ranges) ? n(e.ranges) : [];
}
var fv = "postHistoryImportedRanges:", pv = new class {
	db;
	now;
	constructor(e = ea, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e, t) {
		return this.db.transaction("r", this.db.postHistoryCitrineRanges, this.db.postHistoryWriteGeneration, async () => {
			let n = await Sr(this.db, e), r = (await this.db.postHistoryCitrineRanges.get(`${fv}${e}:${t}`))?.value, i = dv(r, e, t);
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
			await vi(this.db, e);
			let t = await this.get(e.ownerPubkeyHex, e.kindsKey), r = n([...t.ranges, e.range]);
			if (JSON.stringify(r) === JSON.stringify(t.ranges)) return !1;
			let i = await Sr(this.db, e.ownerPubkeyHex);
			return await this.db.postHistoryCitrineRanges.put({
				id: `${fv}${e.ownerPubkeyHex}:${e.kindsKey}`,
				ownerPubkeyHex: e.ownerPubkeyHex,
				value: {
					schemaVersion: 1,
					source: "citrine-backup",
					ownerPubkeyHex: e.ownerPubkeyHex,
					kindsKey: e.kindsKey,
					localRevision: i,
					ranges: r
				},
				updatedAt: this.now()
			}), await vi(this.db, e), !0;
		});
	}
}(), mv = 250;
function hv() {
	return {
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
	};
}
function gv(e) {
	return { ...e };
}
function _v(e) {
	return e.tags.filter((e) => e[0] === "e" && bc(e[1])).length;
}
var vv = new class {
	verificationSessionFactory;
	getLocalRevision;
	importedRangesRepository;
	postHistoryRepository;
	deletionRequestsRepository;
	sensitivePayloadRepository;
	constructor(e = {}) {
		this.verificationSessionFactory = e.verificationSessionFactory ?? sr, this.getLocalRevision = e.getLocalRevision ?? ((e) => Sr(ea, e)), this.importedRangesRepository = e.importedRangesRepository ?? pv, this.postHistoryRepository = e.postHistoryRepository ?? wr, this.deletionRequestsRepository = e.deletionRequestsRepository ?? bi, this.sensitivePayloadRepository = e.sensitivePayloadRepository ?? bn;
	}
	async importFile(e) {
		let t = hv(), n = /* @__PURE__ */ new Set(), r = [], i = !1, a = !1, o = !1, s = null, c = null, l = !0, u = 0, d = /^citrine-([1-9]\d*)\.jsonl$/.exec(e.file.name ?? "")?.[1], f = d !== void 0 && Number.isSafeInteger(Number(d)) && Number(d) <= 864e13, p = Math.floor(Math.min(Number(d), Date.now()) / 1e3), m = null, h = Number.isFinite(e.file.size) && e.file.size > 0 ? e.file.size : 0, g = 0, _ = () => t.invalidJsonCount > 0 || t.invalidStructureCount > 0 || t.invalidIdOrSignatureCount > 0, v = () => e.signal?.aborted ? "cancelled" : e.getCurrentPubkeyHex() === e.ownerPubkeyHex ? o ? t.nonEmptyLineCount > 0 ? "partial" : "failed" : a ? "cancelled" : null : "account-changed", y = (n = !1) => {
			if (!e.onProgress) return;
			let r = performance.now();
			!n && m !== null && r - m < mv || (m = r, e.onProgress({
				result: gv(t),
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
					if (e instanceof ri) return a = !0, v();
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
					if (e instanceof ri) return a = !0, v();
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
						if (e instanceof ri) return a = !0, v();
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
				if (!Sc(n)) return Promise.resolve({
					type: "rejected",
					counter: "invalidStructureCount"
				});
				let r = n;
				return r.pubkey === e.ownerPubkeyHex ? !le(r.kind) && ![36, 5].includes(r.kind) ? Promise.resolve({
					type: "rejected",
					counter: "unsupportedKindCount"
				}) : d.verify(r).then((e) => ({
					type: "verified",
					verified: e
				}), () => ({ type: "fatal" })) : Promise.resolve({
					type: "rejected",
					counter: "otherAccountCount"
				});
			}, D = [], O = () => {
				let e = v();
				if (e) throw Error(e);
				if (S) throw S;
			}, ee = async (e = !1) => {
				O();
				let i = await D.shift();
				if (e && await g(), O(), i.type === "fatal") throw Error("post_history_import_worker_failed");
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
					else if (le(o.kind)) t.uniquePostEventCount += 1, !Number.isSafeInteger(o.created_at) || o.created_at < 0 || o.created_at >= 2 ** 53 - 1 ? l = !1 : o.created_at <= p && (s = Math.min(s ?? o.created_at, o.created_at), c = Math.max(c ?? o.created_at, o.created_at)), r.push({
						type: "post",
						...a
					});
					else if (o.kind === 5) {
						t.uniqueDeletionEventCount += 1;
						let e = _v(o);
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
				D.length >= 32 && await ee(), O(), D.push(e()), performance.now() - k >= 8 && (await new Promise((e) => setTimeout(e, 0)), k = performance.now(), O());
			}, te = async (e = !1) => {
				for (; D.length;) await ee(e);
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
					O();
					let e;
					try {
						e = await x.read();
					} catch (e) {
						throw ie = !0, e;
					}
					if (O(), e.done) {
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
				D.length = 0;
				let e = v();
				if (e) return t.status = e, r.length = 0, y(!0), t;
				let n = await T();
				return n ? (t.status = n, y(!0), t) : (t.status = "partial", y(!0), t);
			} finally {
				e.signal?.removeEventListener("abort", w), x.releaseLock();
			}
			let oe = await T();
			if (oe) return t.status = oe, y(!0), t;
			if (S) return t.status = "partial", y(!0), t;
			if (t.status = i || _() ? "partial" : "completed", f && t.status === "completed" && u === h && l && s !== null && c !== null && t.insertedPostCount + t.updatedPostCount + t.unchangedPostCount === t.uniquePostEventCount) try {
				t.restoredRangeChanged = await this.importedRangesRepository.record({
					...m,
					kindsKey: j([...di]),
					isActive: () => m.isActive() && !S,
					range: {
						since: s,
						until: c
					}
				});
			} catch (e) {
				S && !v() ? t.status = "partial" : e instanceof ri ? (a = !0, t.status = v()) : (t.status = "partial", t.restoredRangeSaveFailed = !0);
			}
			return y(!0), t;
		} finally {
			w(), C?.dispose();
		}
	}
}(), yv = R("<div class=\"xmark-icon svg-icon svelte-1qfqhib\" aria-hidden=\"true\"></div>"), bv = R("<span class=\"import-icon svg-icon svelte-1qfqhib\" aria-hidden=\"true\"></span> <span> </span>", 1), xv = R("<div aria-live=\"polite\"> </div>"), Sv = R("<div class=\"import-progress-indicator\"></div>"), Cv = R("<div class=\"import-progress svelte-1qfqhib\"><!> <div class=\"import-progress-summary svelte-1qfqhib\"><span class=\"import-progress-metric svelte-1qfqhib\"><span> </span> <span class=\"import-progress-number svelte-1qfqhib\"> </span></span> <span class=\"import-progress-metric svelte-1qfqhib\"><span> </span> <span class=\"import-progress-number svelte-1qfqhib\"> </span></span> <span class=\"import-progress-metric svelte-1qfqhib\"><span> </span> <span class=\"import-progress-number svelte-1qfqhib\"> </span></span></div> <!></div>"), wv = R("<div class=\"import-results svelte-1qfqhib\"><section aria-labelledby=\"post-history-import-input-heading\" class=\"svelte-1qfqhib\"><h3 id=\"post-history-import-input-heading\" class=\"svelte-1qfqhib\"> </h3> <dl class=\"svelte-1qfqhib\"><div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div></dl></section> <section aria-labelledby=\"post-history-import-post-heading\" class=\"svelte-1qfqhib\"><h3 id=\"post-history-import-post-heading\" class=\"svelte-1qfqhib\"> </h3> <dl class=\"svelte-1qfqhib\"><div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div></dl></section> <section aria-labelledby=\"post-history-import-deletion-heading\" class=\"svelte-1qfqhib\"><h3 id=\"post-history-import-deletion-heading\" class=\"svelte-1qfqhib\"> </h3> <dl class=\"svelte-1qfqhib\"><div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div></dl></section></div>"), Tv = R("<div class=\"import-heading svelte-1qfqhib\"><h2 class=\"svelte-1qfqhib\"> </h2> <p class=\"svelte-1qfqhib\"> </p></div> <input class=\"visually-hidden import-file-input\" type=\"file\"/> <div role=\"presentation\"><!> <p class=\"import-drop-hint svelte-1qfqhib\"> </p></div> <!> <!>", 1), Ev = {
	hash: "svelte-1qfqhib",
	code: ".import-heading.svelte-1qfqhib {width:100%;text-align:left;}.import-heading.svelte-1qfqhib h2:where(.svelte-1qfqhib),\n    .import-heading.svelte-1qfqhib p:where(.svelte-1qfqhib) {margin:0;}.import-heading.svelte-1qfqhib h2:where(.svelte-1qfqhib) {font-size:1.1rem;}.import-heading.svelte-1qfqhib p:where(.svelte-1qfqhib) {margin-top:6px;color:var(--text-muted);font-size:0.88rem;line-height:1.5;}.post-history-import-file-button {margin-top:0;}.import-drop-zone.svelte-1qfqhib {width:100%;margin-top:16px;padding:0;border:1px dashed transparent;border-radius:var(--radius);text-align:center;transition:background-color 120ms ease, border-color 120ms ease;}.import-drop-zone-active.svelte-1qfqhib {border-color:var(--accent-color);background:color-mix(in srgb, var(--accent-color), transparent 90%);}.import-drop-hint.svelte-1qfqhib {display:none;margin:8px 0 0;color:var(--text-muted);font-size:0.8rem;}\n\n    @media (hover: hover) and (pointer: fine) {.import-drop-zone.svelte-1qfqhib {min-height:136px;box-sizing:border-box;padding:20px 16px 28px;}.import-drop-hint.svelte-1qfqhib {display:block;}\n    }.import-icon.svelte-1qfqhib {mask-image:var(--ehagaki-icon-636c6f75645f646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.xmark-icon.svelte-1qfqhib {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.import-progress.svelte-1qfqhib {width:100%;margin-top:12px;}.import-progress-status.svelte-1qfqhib {margin-bottom:8px;color:var(--text);font-size:0.9rem;}.import-progress-status-error.svelte-1qfqhib {color:var(--error-color, #d32f2f);}.import-progress-summary.svelte-1qfqhib {display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;margin-bottom:8px;color:var(--text-muted);font-size:0.82rem;font-variant-numeric:tabular-nums;}.import-progress-metric.svelte-1qfqhib {display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;}.import-progress-number.svelte-1qfqhib {color:var(--text);text-align:center;}.import-progress-root {width:100%;height:12px;border-radius:999px;background-color:color-mix(in srgb, var(--text) 12%, transparent);overflow:hidden;}.import-progress-indicator {width:100%;height:100%;border-radius:inherit;background-color:var(--theme);transition:translate 0.3s ease;}\n\n    @media (prefers-reduced-motion: reduce) {.import-progress-indicator {transition:none;}\n    }.import-results.svelte-1qfqhib {display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;width:100%;margin-top:12px;}.import-results.svelte-1qfqhib section:where(.svelte-1qfqhib) {min-width:0;padding:10px;border:1px solid var(--border-hr);border-radius:var(--radius);}.import-results.svelte-1qfqhib h3:where(.svelte-1qfqhib) {margin:0 0 8px;font-size:0.9rem;}.import-results.svelte-1qfqhib dl:where(.svelte-1qfqhib),\n    .import-results.svelte-1qfqhib dl:where(.svelte-1qfqhib) div:where(.svelte-1qfqhib) {margin:0;}.import-results.svelte-1qfqhib dl:where(.svelte-1qfqhib) div:where(.svelte-1qfqhib) {display:flex;justify-content:space-between;gap:8px;padding-block:3px;font-size:0.8rem;}.import-results.svelte-1qfqhib dt:where(.svelte-1qfqhib) {min-width:0;color:var(--text-muted);}.import-results.svelte-1qfqhib dd:where(.svelte-1qfqhib) {flex:0 0 auto;font-variant-numeric:tabular-nums;}.post-history-import-dialog {max-width:min(760px, calc(100% - 10px));}\n\n    @media (max-width: 680px) {.import-progress-summary.svelte-1qfqhib {grid-template-columns:1fr;}.import-progress-metric.svelte-1qfqhib {flex-direction:row;justify-content:space-between;gap:6px;}.import-progress-number.svelte-1qfqhib {text-align:right;}.import-results.svelte-1qfqhib {grid-template-columns:1fr;}\n    }"
};
function ey(e, t) {
	Ca(t, !0), ro(e, Ev);
	let n = () => Eo(wt, "$_", r), [r, i] = wo(), a = X(t, "open", 15, !1), o = X(t, "onOpenChange", 3, void 0), s = X(t, "onImported", 3, void 0), c = Q(null), l = Q(!1), u = Q(null), d = Q(null), f = Q(0), p = Q(0), m = Q(0), h = Q(fo([])), g = Q(0), _ = null, v = null, y = null, b = 0, x = null, S = !1, C = null, w = Z(() => G(d)?.processedBytes ?? G(f)), T = Z(() => G(d)?.totalBytes ?? G(p)), E = Z(() => G(T) <= 0 ? 0 : Math.min(100, Math.max(0, Math.round(G(w) / G(T) * 100)))), D = Z(() => {
		let e = G(h)[0], t = G(h).at(-1);
		if (!e || !t || G(h).length < 3 || t.elapsedMs - e.elapsedMs < 2e3 || G(m) - t.elapsedMs > 1e4 || G(w) <= 0 || G(T) <= 0 || G(w) >= G(T) || G(m) <= e.elapsedMs) return null;
		let n = (t.bytes - e.bytes) / (G(m) - e.elapsedMs), r = (G(T) - G(w)) / n;
		return Number.isFinite(r) && r >= 0 ? r : null;
	}), O = Z(() => G(l) ? G(D) === null ? n()("postHistory.importRemainingTimeCalculating") : ee(G(D)) : G(u)?.status === "completed" || G(u)?.status === "partial" ? ee(0) : n()("postHistory.importRemainingTimeUnavailable"));
	function ee(e) {
		let t = Math.max(0, Math.floor(e / 1e3)), n = String(t % 60).padStart(2, "0"), r = Math.floor(t / 60), i = r % 60;
		return r < 60 ? `${i}:${n}` : `${Math.floor(r / 60)}:${String(i).padStart(2, "0")}:${n}`;
	}
	function k() {
		y !== null && $(m, Math.max(0, performance.now() - y), !0);
	}
	function A() {
		v !== null && (clearInterval(v), v = null), y = null;
	}
	function te() {
		A(), $(d, null), $(f, 0), $(p, 0), $(m, 0), $(h, [], !0);
	}
	function j(e) {
		if (e.result.insertedPostCount + e.result.updatedPostCount + e.result.unchangedPostCount + e.result.insertedDeletionRequestCount + e.result.updatedDeletionRequestCount + e.result.unchangedDeletionRequestCount + e.result.savedPayloadCandidateCount === 0 || (G(h).at(-1)?.elapsedMs ?? -1) >= G(m)) return;
		let t = [...G(h), {
			elapsedMs: G(m),
			bytes: e.processedBytes
		}];
		for (; t.length > 1 && t[1].elapsedMs <= G(m) - 1e4;) t.shift();
		$(h, t, !0);
	}
	function ne(e) {
		return `translate: -${100 - e}% 0;`;
	}
	let re = Z(() => G(l) ? "postHistory.importReading" : G(u) ? G(u).status === "completed" ? "postHistory.importComplete" : G(u).status === "partial" ? G(u).restoredRangeSaveFailed ? "postHistory.importBackupRangeFailed" : "postHistory.importPartial" : G(u).status === "account-changed" ? "postHistory.importAccountChanged" : G(u).status === "cancelled" ? "postHistory.importCancelled" : "postHistory.importFailed" : null);
	function ie() {
		C?.(), C = null, b += 1, _?.abort(), _ = null, $(l, !1), te(), $(g, 0);
	}
	function ae() {
		!G(l) && t.ownerPubkeyHex && G(c)?.click();
	}
	function oe(e) {
		return e ? Array.from(e.types).includes("Files") || e.files.length > 0 : !1;
	}
	function se(e) {
		oe(e.dataTransfer) && (e.preventDefault(), $(g, G(g) + 1));
	}
	function ce(e) {
		e.preventDefault(), oe(e.dataTransfer);
	}
	function le(e) {
		(G(g) !== 0 || oe(e.dataTransfer)) && $(g, Math.max(0, G(g) - 1), !0);
	}
	function ue(e) {
		if (e.preventDefault(), !oe(e.dataTransfer)) return;
		$(g, 0);
		let t = e.dataTransfer?.files[0];
		t && M(t);
	}
	async function M(e) {
		if (G(l) || !t.ownerPubkeyHex) return;
		let n = ++b, r = t.ownerPubkeyHex;
		x = r;
		let i = new AbortController();
		_ = i, $(l, !0), $(u, null), $(d, null), $(f, 0), $(p, Number.isFinite(e.size) && e.size > 0 ? e.size : 0, !0), $(h, [], !0), A(), $(m, 0), y = performance.now(), v = setInterval(k, 1e3);
		let o = uv.acquire();
		C = o;
		try {
			let o = await vv.importFile({
				file: e,
				ownerPubkeyHex: r,
				getCurrentPubkeyHex: t.getCurrentPubkeyHex,
				signal: i.signal,
				onProgress: (e) => {
					n === b && a() && ($(d, {
						result: { ...e.result },
						processedBytes: e.processedBytes,
						totalBytes: e.totalBytes
					}, !0), $(f, e.processedBytes, !0), $(p, e.totalBytes, !0), $(u, { ...e.result }, !0), k(), j(e));
				}
			});
			if (n !== b || !a() || ($(u, o, !0), t.getCurrentPubkeyHex() !== r || t.ownerPubkeyHex !== r)) return;
			if (o.localRevision !== void 0) try {
				if (await Sr(ea, r) !== o.localRevision) return;
			} catch {
				return;
			}
			if (n !== b || !a() || t.getCurrentPubkeyHex() !== r) return;
			(o.insertedPostCount + o.updatedPostCount + o.appliedDeletionPostCount > 0 || o.restoredRangeChanged) && await s()?.(o);
		} finally {
			o(), C === o && (C = null), n === b && ($(l, !1), A(), _ = null);
		}
	}
	async function de(e) {
		let t = e.currentTarget, n = t.files?.[0];
		t.value = "", n && await M(n);
	}
	ts(() => {
		G(l) && t.ownerPubkeyHex !== x && ie();
	}), ts(() => {
		a() && !S ? ($(u, null), $(l, !1), te(), $(g, 0), _ = null, G(c) && (G(c).value = "")) : !a() && S && ie(), S = a();
	}), es(() => {
		C?.(), C = null, b += 1, _?.abort(), A();
	});
	{
		let r = (e) => {
			var t = Y(), r = q(t);
			{
				let e = (e, t) => {
					let r = () => (t?.()).props;
					{
						let t = Z(() => n()("global.close"));
						pt(e, po(r, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return G(t);
							},
							children: (e, t) => {
								var n = yv();
								z(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				L(r, () => pr, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			z(e, t);
		}, i = Z(() => n()("postHistory.importTitle")), s = Z(() => n()("postHistory.importDescription"));
		ba(e, {
			onOpenChange: function(e) {
				e || ie(), o()?.(e);
			},
			get title() {
				return G(i);
			},
			get description() {
				return G(s);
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
				var i = Tv(), a = q(i), o = J(a), s = W(o, !0), d = U(o, 2), f = W(d, !0);
				B(a);
				var p = U(a, 2);
				vo(p, (e) => $(c, e), () => G(c));
				var h = U(p, 2);
				let _;
				var v = J(h);
				{
					let e = Z(() => G(l) || !t.ownerPubkeyHex), r = Z(() => n()("postHistory.importChooseFile"));
					pt(v, {
						className: "post-history-import-file-button",
						variant: "default",
						shape: "rounded",
						get disabled() {
							return G(e);
						},
						get ariaLabel() {
							return G(r);
						},
						onClick: ae,
						children: (e, t) => {
							var r = bv(), i = U(q(r), 2), a = W(i, !0);
							K((e) => V(a, e), [() => n()("postHistory.importChooseFile")]), z(e, r);
						},
						$$slots: { default: !0 }
					});
				}
				var y = U(v, 2), b = W(y, !0);
				B(h);
				var x = U(h, 2), S = (e) => {
					var t = Cv(), r = J(t), i = (e) => {
						var t = xv();
						let r;
						var i = W(t, !0);
						K((e) => {
							r = Ea(t, 1, "import-progress-status svelte-1qfqhib", null, r, { "import-progress-status-error": G(u)?.status === "failed" }), V(i, e);
						}, [() => n()(G(re))]), z(e, t);
					};
					H(r, (e) => {
						G(re) && e(i);
					});
					var a = U(r, 2), o = J(a), s = J(o), c = W(s, !0), l = U(s, 2), d = W(l);
					B(o);
					var f = U(o, 2), p = J(f), h = W(p, !0), g = U(p, 2), _ = W(g, !0);
					B(f);
					var v = U(f, 2), y = J(v), b = W(y, !0), x = U(y, 2), S = W(x, !0);
					B(v), B(a);
					var C = U(a, 2);
					{
						let e = Z(() => n()("postHistory.importProgressBarLabel")), t = Z(() => `${G(E)}%`);
						L(C, () => we, (n, r) => {
							r(n, {
								get value() {
									return G(E);
								},
								max: 100,
								get "aria-label"() {
									return G(e);
								},
								get "aria-valuetext"() {
									return G(t);
								},
								class: "import-progress-root",
								children: (e, t) => {
									var n = Sv();
									K((e) => eo(n, e), [() => ne(G(E))]), z(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					B(t), K((e, n, r, i, a) => {
						ns(t, "aria-label", e), V(c, n), V(d, `${G(E) ?? ""}%`), V(h, r), V(_, i), V(b, a), V(S, G(O));
					}, [
						() => n()("postHistory.importProgress"),
						() => n()("postHistory.importProgress"),
						() => n()("postHistory.importElapsedTime"),
						() => ee(G(m)),
						() => n()("postHistory.importEstimatedRemainingTime")
					]), z(e, t);
				};
				H(x, (e) => {
					(G(l) || G(u)) && e(S);
				});
				var C = U(x, 2), w = (e) => {
					var t = wv(), r = J(t), i = J(r), a = W(i, !0), o = U(i, 2), s = J(o), c = J(s), l = W(c, !0), d = U(c), f = W(d, !0);
					B(s);
					var p = U(s, 2), m = J(p), h = W(m, !0), g = U(m), _ = W(g, !0);
					B(p);
					var v = U(p, 2), y = J(v), b = W(y, !0), x = U(y), S = W(x, !0);
					B(v);
					var C = U(v, 2), w = J(C), T = W(w, !0), E = U(w), D = W(E, !0);
					B(C);
					var O = U(C, 2), ee = J(O), k = W(ee, !0), A = U(ee), te = W(A, !0);
					B(O);
					var j = U(O, 2), ne = J(j), re = W(ne, !0), ie = U(ne), ae = W(ie, !0);
					B(j);
					var oe = U(j, 2), se = J(oe), ce = W(se, !0), le = U(se), ue = W(le, !0);
					B(oe), B(o), B(r);
					var M = U(r, 2), de = J(M), N = W(de, !0), fe = U(de, 2), pe = J(fe), me = J(pe), he = W(me, !0), ge = U(me), _e = W(ge, !0);
					B(pe);
					var ve = U(pe, 2), P = J(ve), ye = W(P, !0), be = U(P), xe = W(be, !0);
					B(ve);
					var Se = U(ve, 2), Ce = J(Se), we = W(Ce, !0), Te = U(Ce), Ee = W(Te, !0);
					B(Se);
					var et = U(Se, 2), tt = J(et), nt = W(tt, !0), rt = U(tt), it = W(rt, !0);
					B(et);
					var at = U(et, 2), ot = J(at), st = W(ot, !0), ct = U(ot), lt = W(ct, !0);
					B(at);
					var ut = U(at, 2), dt = J(ut), ft = W(dt, !0), pt = U(dt), mt = W(pt, !0);
					B(ut), B(fe), B(M);
					var ht = U(M, 2), gt = J(ht), _t = W(gt, !0), vt = U(gt, 2), yt = J(vt), bt = J(yt), xt = W(bt, !0), St = U(bt), Ct = W(St, !0);
					B(yt);
					var wt = U(yt, 2), Tt = J(wt), Et = W(Tt, !0), en = U(Tt), tn = W(en, !0);
					B(wt);
					var nn = U(wt, 2), rn = J(nn), an = W(rn, !0), on = U(rn), sn = W(on, !0);
					B(nn);
					var cn = U(nn, 2), ln = J(cn), un = W(ln, !0), dn = U(ln), fn = W(dn, !0);
					B(cn);
					var pn = U(cn, 2), mn = J(pn), hn = W(mn, !0), gn = U(mn), _n = W(gn, !0);
					B(pn);
					var vn = U(pn, 2), yn = J(vn), bn = W(yn, !0), xn = U(yn), Sn = W(xn, !0);
					B(vn);
					var Cn = U(vn, 2), wn = J(Cn), Tn = W(wn, !0), En = U(wn), er = W(En, !0);
					B(Cn), B(vt), B(ht), B(t), K((e, t, n, r, i, o, s, c, d, p, m, g, v, y, x, C, w, E, O, ee, A, j, ne) => {
						V(a, e), V(l, t), V(f, G(u).nonEmptyLineCount), V(h, n), V(_, G(u).fileDuplicateCount), V(b, r), V(S, G(u).otherAccountCount), V(T, i), V(D, G(u).unsupportedKindCount), V(k, o), V(te, G(u).invalidJsonCount), V(re, s), V(ae, G(u).invalidStructureCount), V(ce, c), V(ue, G(u).invalidIdOrSignatureCount), V(N, d), V(he, p), V(_e, G(u).uniquePostEventCount), V(ye, m), V(xe, G(u).insertedPostCount), V(we, g), V(Ee, G(u).updatedPostCount), V(nt, v), V(it, G(u).unchangedPostCount), V(st, y), V(lt, G(u).failedPostEventCount), V(ft, x), V(mt, G(u).appliedDeletionPostCount), V(_t, C), V(xt, w), V(Ct, G(u).uniqueDeletionEventCount), V(Et, E), V(tn, G(u).validDeletionETagCount), V(an, O), V(sn, G(u).insertedDeletionRequestCount), V(un, ee), V(fn, G(u).updatedDeletionRequestCount), V(hn, A), V(_n, G(u).unchangedDeletionRequestCount), V(bn, j), V(Sn, G(u).unsupportedDeletionEventCount), V(Tn, ne), V(er, G(u).failedDeletionEventCount);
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
					]), z(e, t);
				};
				H(C, (e) => {
					G(u) && e(w);
				}), K((e, t, n, r) => {
					V(s, e), V(f, t), ns(p, "aria-label", n), _ = Ea(h, 1, "import-drop-zone svelte-1qfqhib", null, _, { "import-drop-zone-active": G(g) > 0 }), V(b, r);
				}, [
					() => n()("postHistory.importTitle"),
					() => n()("postHistory.importDescription"),
					() => n()("postHistory.importChooseFile"),
					() => G(g) > 0 ? n()("postHistory.importDropActive") : n()("postHistory.importDropHint")
				]), xa("change", p, de), _o("dragenter", h, se), _o("dragover", h, ce), _o("dragleave", h, le), _o("drop", h, ue), z(e, i);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	So(), i();
}
oo(["change"]);
function ty(e, t, n = Date.now) {
	let r = !1, i = new Map(t.map((e) => [e, {
		ids: /* @__PURE__ */ new Set(),
		successAt: null,
		rejected: !1,
		listeners: /* @__PURE__ */ new Set()
	}])), a = (e) => i.get(wc.normalizeExternalRelayUrl(e) ?? ""), o = (e) => {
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
function ny(e) {
	let t = Object.entries(e.issueCounts).filter(([, e]) => (e ?? 0) > 0);
	return t.length === 1 && t[0][0] === "ambiguous";
}
var ry = {
	windowSeconds: 2592e3,
	limit: 250,
	concurrency: 4,
	pageTimeoutMs: D,
	authTimeoutMs: 3e4,
	relayTimeoutMs: 18e5,
	operationTimeoutMs: 72e5,
	maxRequests: 1e4,
	maxBoundaryIds: 1e3
}, iy = 100, ay = 500;
function oy(e) {
	let t = e.relayOutcomes?.[0];
	return e.status === "success" && t?.termination === "eose" && t.eoseReceived && t.verificationDrained && !e.errorRelayUrls.length && !e.downRelayUrls.length && !e.page?.bufferLimited;
}
var sy = new class {
	deps;
	activeRuntimes = /* @__PURE__ */ new WeakSet();
	constructor(e = {}) {
		this.deps = e;
	}
	start(e) {
		if (this.activeRuntimes.has(e.rxNostr)) throw Error("A post-history full scan is already running");
		this.activeRuntimes.add(e.rxNostr);
		let t = this.deps.now ?? Date.now, n = {
			...ry,
			...this.deps.options
		}, r = t(), i = Math.max(0, Math.floor(r / 1e3)), a = xi(e.relayConfig), o = wn(e.relayConfig), c = [...di], l = new AbortController(), u = /* @__PURE__ */ new Set(), d = null, f = !1, p = !1, m = !1, h = 0, g = a.map((e) => ({
			relayUrl: e,
			status: "running",
			phase: "pending",
			receivedCount: 0,
			requestCount: 0,
			issueCounts: {},
			rangeSamples: []
		})), _ = {
			phase: "fetching",
			elapsedMs: 0,
			receivedCount: 0,
			insertedCount: 0,
			updatedCount: 0,
			finishedRelayCount: 0,
			targetRelayCount: a.length,
			relays: []
		}, v = () => {
			_.phase = g.some((e) => e.status === "running" && e.phase === "auth") ? "auth" : "fetching", _.elapsedMs = Math.max(0, t() - r), _.finishedRelayCount = g.filter((e) => e.status !== "running").length, _.relays = g.map(({ relayUrl: e, status: t, phase: n, receivedCount: r, hasMatchedLocalEvents: i, issueCounts: a }) => ({
				relayUrl: e,
				status: t,
				phase: n,
				receivedCount: r,
				hasMatchedLocalEvents: i,
				issueCounts: { ...a }
			})), e.onProgress?.({ ..._ });
		}, y = (e = !1) => {
			d = e ? "stale-cancelled" : d ?? "cancelled", l.abort(), u.forEach((e) => e.cancel());
		}, b = () => {
			let t = e.getCurrentScope(), n = t.ownerPubkeyHex === e.ownerPubkeyHex && t.rxNostr === e.rxNostr && wn(t.relayConfig) === o;
			return n || y(!0), n && !l.signal.aborted;
		}, x = () => y();
		e.signal?.addEventListener("abort", x, { once: !0 }), e.signal?.aborted && y();
		let S = ty(e.rxNostr, a, t), C = (e, t, n) => {
			e.issueCounts[t] = (e.issueCounts[t] ?? 0) + 1, e.rangeSamples.length < 16 && e.rangeSamples.push({
				since: n.since,
				until: n.until
			});
		};
		return v(), {
			promise: (async () => {
				try {
					let a = await (this.deps.createScope ?? ge)({
						ownerPubkeyHex: e.ownerPubkeyHex,
						rxNostr: e.rxNostr,
						relayConfig: e.relayConfig,
						kinds: c,
						getRelayConfig: () => e.getCurrentScope().relayConfig,
						isActive: b
					});
					h = a.expectedRevision;
					let o = this.deps.persistBatch ?? Se, x = this.deps.fetchRelayPage ?? de.fetchRelayPage.bind(de), w = async (e, t, n) => {
						if (!b() || f) return;
						let r = await o(e, t, n, a);
						r.applied === !1 ? !d && !f && y(!0) : (p = !0, _.insertedCount += r.insertedCount, _.updatedCount += r.updatedCount, v());
					}, T = (e, t) => w(e.events, e.fetchedAt, t), E = async () => {
						let e = await o([], t(), [], a);
						return e.applied === !1 && !d && !f && y(!0), b() && e.applied !== !1;
					}, D = async () => {
						try {
							let t = await this.deps.loadNegentropy?.();
							if (!t || !b()) return null;
							let n = await t.readPostHistoryNegentropySeeds({
								owner: e.ownerPubkeyHex,
								kinds: c,
								until: i,
								isActive: b
							});
							return {
								transport: t,
								seeds: n,
								seedsById: new Map(n.map((e) => [e.id, e]))
							};
						} catch {
							return null;
						}
					}, O, ee = async (a) => {
						let o = t() + n.relayTimeoutMs, p = () => Math.min(o, r + n.operationTimeoutMs) - t(), h = async (t, r) => {
							a.requestCount += 1, a.phase = "fetching", v();
							let i = x(e.rxNostr, {
								relayUrl: a.relayUrl,
								pubkeyHex: e.ownerPubkeyHex,
								kinds: c,
								limit: r?.length ?? n.limit,
								since: t.since,
								until: t.until,
								timeoutMs: Math.max(1, Math.min(n.pageTimeoutMs, p())),
								...r ? { ids: r } : {}
							}), o;
							u.add(i);
							try {
								o = await i.promise;
							} finally {
								u.delete(i);
							}
							return !b() || f ? null : (a.requestCount += Math.max(0, (o.page?.requestCount ?? 1) - 1), _.receivedCount += o.rawCount, a.receivedCount += o.rawCount, v(), m ||= o.events.length > 0 || o.eoseRelayUrls.length > 0, o);
						}, g = async () => {
							if (!this.deps.loadNegentropy || !b()) return !1;
							a.phase = "fetching", v();
							let r = await (O ??= D());
							if (!r || !b() || p() <= 0 || !await E()) return !1;
							let o = {
								since: 0,
								until: i
							}, s = await r.transport.reconcilePostHistoryRelay({
								relayUrl: a.relayUrl,
								filter: {
									authors: [e.ownerPubkeyHex],
									kinds: c,
									...o
								},
								seed: r.seeds,
								timeoutMs: Math.min(n.pageTimeoutMs, p()),
								signal: l.signal
							});
							if (!s || !b() || !await E()) return !1;
							let u = xn.get(a.relayUrl)?.limitation?.max_limit, d = u && Number.isSafeInteger(u) && u > 0 ? Math.min(iy, u) : iy;
							for (let e = 0; e < s.ids.length; e += d) {
								if (!b() || p() <= 0 || a.requestCount >= n.maxRequests) return !1;
								let t = s.ids.slice(e, e + d), r;
								try {
									r = await h(o, t);
								} catch {
									return !1;
								}
								if (!r || (r.events.length && await T(r, []), !oy(r) || r.closedRelayUrls.length || r.page?.hints.includes("auth") || a.requestCount > n.maxRequests)) return !1;
								let i = new Set(r.events.map(({ event: e }) => e.id));
								if (!t.every((e) => i.has(e))) return !1;
							}
							let f = s.matchedIds.filter((e) => r.seedsById.get(e)?.fetchedRelays.has(a.relayUrl) === !1);
							for (let n = 0; n < f.length; n += ay) {
								if (!b() || p() <= 0) return !1;
								let o = await r.transport.readPostHistoryNegentropyMatchedEvents({
									owner: e.ownerPubkeyHex,
									kinds: c,
									until: i,
									relayUrl: a.relayUrl,
									ids: f.slice(n, n + ay)
								});
								if (!b()) return !1;
								o.length && await w(o, t(), []);
							}
							return !b() || p() <= 0 || (await w([], t(), [{
								relayUrl: a.relayUrl,
								ranges: [o]
							}]), !b()) ? !1 : (a.hasMatchedLocalEvents = s.hasMatchedLocalEvents, m = !0, !0);
						}, y = async (e) => {
							for (let t = 0; t < 2 && b() && !f; t++) {
								if (p() <= 0 || a.requestCount >= n.maxRequests) return C(a, "safety-limit", e), null;
								let r;
								try {
									r = await h(e);
								} catch {
									if (t === 1) return C(a, "error", e), null;
									continue;
								}
								if (!r) return null;
								if (a.requestCount > n.maxRequests) return await T(r, []), C(a, "safety-limit", e), null;
								if (oy(r)) return r;
								if (await T(r, []), r.page?.bufferLimited) return C(a, "safety-limit", e), null;
								if (r.page?.authRequired) return C(a, "auth-unresolved", e), null;
								if (t === 1) return C(a, r.status === "timeout" || !r.eoseRelayUrls.length && !r.allRelaysFailed ? "timeout" : "error", e), null;
							}
							return null;
						};
						try {
							if (await g()) {
								a.status = "completed";
								return;
							}
							for (let r = i; r >= 0 && b() && !f;) {
								let i = Math.max(0, r - n.windowSeconds + 1), o = [{
									since: i,
									until: r,
									authRetried: !1
								}];
								for (; o.length && b() && !f;) {
									let r = o.pop(), i = -1, c = /* @__PURE__ */ new Set();
									for (; b() && !f;) {
										let u = await y(r);
										if (!u) {
											a.status = d ? "cancelled" : "partial";
											return;
										}
										if (u.page?.authAutoResent && (r.authRetried = !0), u.page?.hints.includes("auth")) {
											let i = Math.min(Math.min(t(), u.page.eoseReceivedAt ?? t()) + n.authTimeoutMs, t() + p());
											if (await T(u, []), !b()) return;
											if (r.authRetried) {
												C(a, "auth-unresolved", r), a.status = "partial";
												return;
											}
											u = null, a.phase = "auth", v(), s(e.rxNostr, a.relayUrl);
											let o = await S.wait(a.relayUrl, n.authTimeoutMs, l.signal, i);
											if (!b()) return;
											if (o !== "success") {
												C(a, o === "rejected" ? "auth-rejected" : "auth-timeout", r), a.status = "partial";
												return;
											}
											if (r.authRetried = !0, !(u = await y(r))) {
												a.status = d ? "cancelled" : "partial";
												return;
											}
											if (u.page?.hints.includes("auth")) {
												await T(u, []), C(a, "auth-unresolved", r), a.status = "partial";
												return;
											}
										}
										let f = u.page?.hints.includes("more") === !0, m = !f && u.page?.hints.includes("finish") === !0, h = !f && u.rawCount === 0, g = u.oldestCreatedAt, _ = St({
											since: r.since,
											until: r.until,
											oldestCreatedAt: g,
											cancelled: !1,
											outcomes: (u.relayOutcomes ?? []).map((e) => ({
												...e,
												relayUrl: a.relayUrl,
												oldestCreatedAt: g,
												saturated: e.saturated || !m && !h
											}))
										});
										if (await T(u, _), !b()) return;
										if (m || h) break;
										if (g !== null && g < r.until) {
											r = {
												...r,
												until: g
											}, i = g, c.clear(), u.events.filter(({ event: e }) => e.created_at === g).forEach(({ event: e }) => c.add(e.id));
											continue;
										}
										i !== r.until && (i = r.until, c.clear());
										let x = 0;
										for (let { event: e } of u.events) if (c.has(e.id) || (x++, c.add(e.id)), c.size >= n.maxBoundaryIds) break;
										if (!(x > 0 && c.size < n.maxBoundaryIds)) {
											if (r.since < r.until) {
												let e = r.since + Math.floor((r.until - r.since) / 2);
												o.push({
													...r,
													until: e
												}, {
													...r,
													since: e + 1
												});
											} else C(a, "ambiguous", r);
											break;
										}
									}
								}
								r = i - 1;
							}
							a.status = l.signal.aborted ? "cancelled" : Object.keys(a.issueCounts).length && !ny(a) ? "partial" : "completed";
						} catch {
							l.signal.aborted || (C(a, "storage", {
								since: 0,
								until: i
							}), f = !0, l.abort(), u.forEach((e) => e.cancel())), a.status = d ? "cancelled" : "partial";
						} finally {
							v();
						}
					}, k = 0;
					await Promise.all(Array.from({ length: Math.min(n.concurrency, g.length) }, async () => {
						for (; k < g.length && b() && !f;) await ee(g[k++]);
					})), a.isActive() || d || f || y(!0), !d && !f && await E();
				} catch {
					f = !0;
					let e = g.find((e) => e.status === "running") ?? g[0];
					e && (C(e, "storage", {
						since: 0,
						until: i
					}), e.status = "partial");
				} finally {
					u.forEach((e) => e.cancel()), S.dispose(), e.signal?.removeEventListener("abort", x), this.activeRuntimes.delete(e.rxNostr);
				}
				g.forEach((e) => {
					e.status === "running" && (e.status = d ? "cancelled" : "partial");
				}), v();
				let a = d ?? (g.length && !f && g.every((e) => e.status === "completed") ? "completed" : (f ? p : m || _.insertedCount > 0) ? "partial" : "failed");
				return {
					..._,
					status: a,
					ownerPubkeyHex: e.ownerPubkeyHex,
					localRevision: h,
					upperBound: i,
					relays: g
				};
			})(),
			cancel: y
		};
	}
}({ loadNegentropy: () => import("./postHistoryFullScanNegentropy-CUBaU5BI.js") }), cy = R("<span class=\"close-icon svg-icon svelte-3dbqmx\" aria-hidden=\"true\"></span>"), ly = R("<!> <!>", 1), uy = R("<div class=\"scan-status svelte-3dbqmx\" role=\"status\"><!> <span> </span></div>"), dy = R("<div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div>"), fy = R("<div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <!>", 1), py = R("<div class=\"scan-relay-ambiguity-popover svelte-3dbqmx\"><h3 class=\"svelte-3dbqmx\"> </h3> <p class=\"svelte-3dbqmx\"> </p> <p class=\"svelte-3dbqmx\"> </p> <p class=\"svelte-3dbqmx\"> </p></div>"), my = R("<span class=\"scan-relay-reason svelte-3dbqmx\"> </span>"), hy = R("<tr class=\"scan-relay-row svelte-3dbqmx\"><td class=\"svelte-3dbqmx\"><span class=\"scan-relay-host svelte-3dbqmx\"> </span></td><td class=\"scan-relay-state svelte-3dbqmx\"><div class=\"scan-relay-state-line svelte-3dbqmx\"><span class=\"svelte-3dbqmx\"> </span> <!></div> <!></td><td class=\"scan-relay-count svelte-3dbqmx\"> </td></tr>"), gy = R("<div class=\"scan-results svelte-3dbqmx\"><section class=\"svelte-3dbqmx\"><h3 class=\"svelte-3dbqmx\"> </h3> <dl class=\"svelte-3dbqmx\"><div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div></dl></section> <section class=\"svelte-3dbqmx\"><h3 class=\"svelte-3dbqmx\"> </h3> <dl class=\"svelte-3dbqmx\"><div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <!></dl></section></div> <section class=\"scan-relays svelte-3dbqmx\"><table class=\"svelte-3dbqmx\"><caption class=\"svelte-3dbqmx\"> </caption><thead><tr><th scope=\"col\" class=\"svelte-3dbqmx\"> </th><th scope=\"col\" class=\"svelte-3dbqmx\"> </th><th scope=\"col\" class=\"svelte-3dbqmx\"> </th></tr></thead><tbody></tbody></table></section>", 1), _y = R("<div class=\"scan-heading svelte-3dbqmx\"><h2 class=\"svelte-3dbqmx\"> </h2> <p class=\"svelte-3dbqmx\"> </p></div> <div class=\"scan-actions svelte-3dbqmx\"><!></div> <!> <!>", 1), vy = {
	hash: "svelte-3dbqmx",
	code: ".scan-heading.svelte-3dbqmx, .scan-status.svelte-3dbqmx, .scan-results.svelte-3dbqmx {width:100%;}.scan-heading.svelte-3dbqmx {text-align:center;}.scan-heading.svelte-3dbqmx h2:where(.svelte-3dbqmx), .scan-heading.svelte-3dbqmx p:where(.svelte-3dbqmx) {margin:0;}.scan-heading.svelte-3dbqmx h2:where(.svelte-3dbqmx) {font-size:1.25rem;}.scan-heading.svelte-3dbqmx p:where(.svelte-3dbqmx) {margin-top:16px;font-size:0.88rem;line-height:1.5;white-space:pre-line;}.scan-actions.svelte-3dbqmx {box-sizing:border-box;display:flex;flex:0 0 50px;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;height:50px;margin-top:16px;}.scan-status.svelte-3dbqmx {display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;font-size:0.9rem;}.post-history-full-scan-dialog .scan-action {box-sizing:border-box;min-width:50px;min-height:50px;padding:8px 12px;}.post-history-full-scan-dialog .scan-close-action {box-sizing:border-box;min-width:50px;min-height:50px;}.post-history-full-scan-dialog .scan-status .loading-placeholder {width:auto;flex:0 0 auto;justify-content:flex-start;}.close-icon.svelte-3dbqmx {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.scan-results.svelte-3dbqmx {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:8px;margin-top:12px;}.scan-results.svelte-3dbqmx section:where(.svelte-3dbqmx) {min-width:0;padding:10px;border:1px solid var(--border-hr);border-radius:var(--radius);}.scan-results.svelte-3dbqmx h3:where(.svelte-3dbqmx) {margin:0 0 8px;font-size:0.9rem;}.scan-results.svelte-3dbqmx dl:where(.svelte-3dbqmx), .scan-results.svelte-3dbqmx dl:where(.svelte-3dbqmx) div:where(.svelte-3dbqmx) {margin:0;}.scan-results.svelte-3dbqmx dl:where(.svelte-3dbqmx) div:where(.svelte-3dbqmx) {display:flex;justify-content:space-between;gap:8px;padding-block:3px;font-size:0.8rem;}.scan-results.svelte-3dbqmx dt:where(.svelte-3dbqmx) {min-width:0;color:var(--text-muted);overflow-wrap:anywhere;}.scan-results.svelte-3dbqmx dd:where(.svelte-3dbqmx) {margin:0;flex:0 0 auto;font-variant-numeric:tabular-nums;}.scan-relays.svelte-3dbqmx {width:100%;min-width:0;box-sizing:border-box;margin-top:12px;padding:10px;border:1px solid var(--border-hr);border-radius:var(--radius);}.scan-relays.svelte-3dbqmx table:where(.svelte-3dbqmx) {width:100%;table-layout:fixed;border-collapse:collapse;font-size:0.8rem;}.scan-relays.svelte-3dbqmx caption:where(.svelte-3dbqmx) {margin-bottom:8px;text-align:left;font-size:0.9rem;font-weight:600;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx), .scan-relays.svelte-3dbqmx td:where(.svelte-3dbqmx) {padding:0 4px;text-align:left;overflow-wrap:anywhere;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx) {color:var(--text-muted);font-weight:500;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx):first-child {width:45%;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx):nth-child(2) {width:28%;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx):last-child, .scan-relays.svelte-3dbqmx td:where(.svelte-3dbqmx):last-child {text-align:right;}.scan-relay-row.svelte-3dbqmx {border-top:1px solid var(--border-hr);}.scan-relay-host.svelte-3dbqmx {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.scan-relay-state-line.svelte-3dbqmx {display:flex;align-items:center;flex-wrap:wrap;gap:2px;min-width:0;min-height:44px;box-sizing:border-box;}.scan-relay-state-line.svelte-3dbqmx > span:where(.svelte-3dbqmx) {min-width:0;overflow-wrap:anywhere;}.scan-relay-count.svelte-3dbqmx {font-variant-numeric:tabular-nums;}.scan-relay-reason.svelte-3dbqmx {display:block;margin-top:4px;color:var(--text-muted);font-size:0.75rem;}.popover-content:has(.scan-relay-ambiguity-popover) {box-sizing:border-box;inline-size:min(320px, calc(100vw - 24px));max-inline-size:calc(100vw - 24px);max-block-size:min(var(--bits-popover-content-available-height, calc(100vh - 24px)), calc(100vh - 24px));overflow:auto;}.scan-relay-ambiguity-popover.svelte-3dbqmx {overflow-wrap:anywhere;}.scan-relay-ambiguity-popover.svelte-3dbqmx h3:where(.svelte-3dbqmx) {margin:0 0 8px;font-size:1rem;}.scan-relay-ambiguity-popover.svelte-3dbqmx p:where(.svelte-3dbqmx) {margin:0 0 8px;}.scan-relay-ambiguity-popover.svelte-3dbqmx p:where(.svelte-3dbqmx):last-child {margin-bottom:0;}.post-history-full-scan-dialog {max-width:min(760px, calc(100% - 10px));}\n    @media (max-width: 680px) {.scan-results.svelte-3dbqmx {grid-template-columns:1fr;} }"
};
function yy(e, t) {
	Ca(t, !0), ro(e, vy);
	let n = () => Eo(wt, "$_", r), [r, i] = wo(), a = X(t, "open", 15), o = Z(() => t.result ?? t.progress), s = Z(() => t.running ? `postHistory.fullScanPhase.${t.progress?.phase ?? "fetching"}` : t.result ? `postHistory.fullScanStatus.${t.result.status}` : null), c = Z(() => {
		let e = {};
		for (let n of t.result?.relays ?? []) if (!(n.status === "completed" && ny(n))) for (let [t, r] of Object.entries(n.issueCounts)) e[t] = (e[t] ?? 0) + (r ?? 0);
		return Object.entries(e);
	});
	function l(e) {
		if (e.status === "running") return e.phase;
		if (e.status === "completed") return e.receivedCount === 0 && !e.hasMatchedLocalEvents && !ny(e) ? "empty" : "completed";
		if (e.status === "cancelled") return "cancelled";
		let t = Object.entries(e.issueCounts).filter(([, e]) => (e ?? 0) > 0).map(([e]) => e);
		return t.length && t.every((e) => e === "timeout" || e === "auth-timeout") ? "timeout" : t.length === 1 && t[0] === "error" ? "error" : "partial";
	}
	function u(e) {
		if (e.status !== "partial" || l(e) !== "partial") return null;
		let t = Object.entries(e.issueCounts).filter(([, e]) => (e ?? 0) > 0);
		return t.length === 1 ? t[0][0] : null;
	}
	{
		let r = (e) => {
			var t = Y(), r = q(t);
			{
				let e = (e, t) => {
					let r = () => (t?.()).props;
					{
						let t = Z(() => n()("global.close"));
						pt(e, po(r, {
							className: "modal-close scan-close-action",
							shape: "square",
							get ariaLabel() {
								return G(t);
							},
							children: (e, t) => {
								var n = cy();
								z(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				L(r, () => pr, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			z(e, t);
		}, i = Z(() => n()("postHistory.fullScanTitle")), d = Z(() => n()("postHistory.fullScanDescription"));
		ba(e, {
			get onOpenChange() {
				return t.onOpenChange;
			},
			get title() {
				return G(i);
			},
			get description() {
				return G(d);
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
				var i = _y(), a = q(i), d = J(a), f = W(d, !0), p = U(d, 2), m = W(p, !0);
				B(a);
				var h = U(a, 2), g = J(h), _ = (e) => {
					var r = ly(), i = q(r), a = (e) => {
						{
							let r = Z(() => !t.canStart);
							pt(e, {
								variant: "primary",
								shape: "square",
								className: "scan-action",
								get disabled() {
									return G(r);
								},
								get onClick() {
									return t.onStart;
								},
								children: (e, t) => {
									io();
									var r = uo();
									K((e) => V(r, e), [() => n()("postHistory.fullScanStart")]), z(e, r);
								},
								$$slots: { default: !0 }
							});
						}
					};
					H(i, (e) => {
						t.running || e(a);
					});
					var o = U(i, 2), s = (e) => {
						pt(e, {
							variant: "default",
							shape: "square",
							className: "scan-action",
							get onClick() {
								return t.onCancel;
							},
							children: (e, t) => {
								io();
								var r = uo();
								K((e) => V(r, e), [() => n()("postHistory.fullScanCancel")]), z(e, r);
							},
							$$slots: { default: !0 }
						});
					};
					H(o, (e) => {
						t.running && e(s);
					}), z(e, r);
				};
				H(g, (e) => {
					t.result || e(_);
				}), B(h);
				var v = U(h, 2), y = (e) => {
					var r = uy(), i = J(r), a = (e) => {
						sn(e, {
							showLoader: !0,
							loaderSize: 20
						});
					};
					H(i, (e) => {
						t.running && e(a);
					});
					var o = U(i, 2), c = W(o, !0);
					B(r), K((e) => V(c, e), [() => n()(G(s))]), z(e, r);
				};
				H(v, (e) => {
					G(s) && e(y);
				});
				var b = U(v, 2), x = (e) => {
					var r = gy(), i = q(r), a = J(i), s = J(a), d = W(s, !0), f = U(s, 2), p = J(f), m = J(p), h = W(m, !0), g = U(m), _ = W(g);
					B(p);
					var v = U(p, 2), y = J(v), b = W(y, !0), x = U(y), S = W(x, !0);
					B(v);
					var C = U(v, 2), w = J(C), T = W(w, !0), E = U(w), D = W(E, !0);
					B(C), B(f), B(a);
					var O = U(a, 2), ee = J(O), k = W(ee, !0), A = U(ee, 2), te = J(A), j = J(te), ne = W(j, !0), re = U(j), ie = W(re, !0);
					B(te);
					var ae = U(te, 2), oe = J(ae), se = W(oe, !0), ce = U(oe), le = W(ce, !0);
					B(ae);
					var ue = U(ae, 2), M = (e) => {
						var r = fy(), i = q(r), a = J(i), o = W(a, !0), s = U(a), l = W(s, !0);
						B(i);
						var u = U(i, 2), d = J(u), f = W(d, !0), p = U(d), m = W(p, !0);
						B(u);
						var h = U(u, 2);
						so(h, 17, () => G(c), ([e, t]) => e, (e, t) => {
							var r = Z(() => co(G(t), 2));
							let i = () => G(r)[0], a = () => G(r)[1];
							var o = dy(), s = J(o), c = W(s, !0), l = U(s), u = W(l, !0);
							B(o), K((e) => {
								V(c, e), V(u, a());
							}, [() => n()(`postHistory.fullScanIssue.${i()}`)]), z(e, o);
						}), K((e, t, n, r) => {
							V(o, e), V(l, t), V(f, n), V(m, r);
						}, [
							() => n()("postHistory.fullScanCompletedRelays"),
							() => t.result.relays.filter((e) => e.status === "completed").length,
							() => n()("postHistory.fullScanIncompleteRelays"),
							() => t.result.relays.filter((e) => e.status !== "completed").length
						]), z(e, r);
					};
					H(ue, (e) => {
						t.result && e(M);
					}), B(A), B(O), B(i);
					var de = U(i, 2), N = J(de), fe = J(N), pe = W(fe, !0), me = U(fe), he = J(me), ge = J(he), _e = W(ge, !0), ve = U(ge), P = W(ve, !0), ye = U(ve), be = W(ye, !0);
					B(he), B(me);
					var xe = U(me);
					so(xe, 21, () => G(o).relays, (e) => e.relayUrl, (e, t) => {
						let r = Z(() => u(G(t))), i = Z(() => G(t).status === "completed" && ny(G(t)));
						var a = hy(), o = J(a), s = J(o), c = W(s, !0);
						B(o);
						var d = U(o), f = J(d), p = J(f), m = W(p, !0), h = U(p, 2), g = (e) => {
							{
								let t = Z(() => n()("postHistory.fullScanAmbiguityInfo.label"));
								Cc(e, {
									side: "top",
									sideOffset: 4,
									get ariaLabel() {
										return G(t);
									},
									children: (e, t) => {
										var r = py(), i = J(r), a = W(i, !0), o = U(i, 2), s = W(o, !0), c = U(o, 2), l = W(c, !0), u = U(c, 2), d = W(u, !0);
										B(r), K((e, t, n, r) => {
											V(a, e), V(s, t), V(l, n), V(d, r);
										}, [
											() => n()("postHistory.fullScanAmbiguityInfo.title"),
											() => n()("postHistory.fullScanAmbiguityInfo.bodyCompletion"),
											() => n()("postHistory.fullScanAmbiguityInfo.bodyEose"),
											() => n()("postHistory.fullScanAmbiguityInfo.bodyStatus")
										]), z(e, r);
									},
									$$slots: { default: !0 }
								});
							}
						};
						H(h, (e) => {
							G(i) && e(g);
						}), B(f);
						var _ = U(f, 2), v = (e) => {
							var t = my(), i = W(t, !0);
							K((e) => V(i, e), [() => n()(`postHistory.fullScanIssue.${G(r)}`)]), z(e, t);
						};
						H(_, (e) => {
							G(r) && e(v);
						}), B(d);
						var y = U(d), b = W(y, !0);
						B(a), K((e, n) => {
							ns(a, "data-relay-url", G(t).relayUrl), ns(s, "title", G(t).relayUrl), V(c, e), V(m, n), V(b, G(t).receivedCount);
						}, [() => function(e) {
							try {
								return new URL(e).host;
							} catch {
								return e;
							}
						}(G(t).relayUrl), () => n()(`postHistory.fullScanRelayStatus.${l(G(t))}`)]), z(e, a);
					}), B(xe), B(N), B(de), K((e, t, n, r, i, a, s, c, l, u, f, p) => {
						V(d, e), V(h, t), V(_, `${G(o).finishedRelayCount ?? ""} / ${G(o).targetRelayCount ?? ""}`), V(b, n), V(S, G(o).receivedCount), V(T, r), V(D, i), V(k, a), V(ne, s), V(ie, G(o).insertedCount), V(se, c), V(le, G(o).updatedCount), V(pe, l), V(_e, u), V(P, f), V(be, p);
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
					]), z(e, r);
				};
				H(b, (e) => {
					G(o) && e(x);
				}), K((e, t) => {
					V(f, e), V(m, t);
				}, [() => n()("postHistory.fullScanTitle"), () => n()("postHistory.fullScanDescription")]), z(e, i);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	So(), i();
}
function by(e) {
	let t = fo({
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
		return !!r && r.ownerPubkeyHex === t.ownerPubkeyHex && r.rxNostr === t.rxNostr && i === wn(t.relayConfig);
	};
	return ts(() => {
		let a = e.getShow(), o = e.getScope(), s = wn(o.relayConfig);
		To(() => {
			n && r && (o.ownerPubkeyHex !== r.ownerPubkeyHex || o.rxNostr !== r.rxNostr || s !== i) && u(!0), !a && n ? c() : a || (t.open = !1);
		});
	}), es(() => {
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
			r = c, i = wn(c.relayConfig), t.running = !0, t.result = null, t.progress = null, t.elapsedMs = 0;
			let f = performance.now(), p = setInterval(() => {
				u === o && e.getShow() && (t.elapsedMs = performance.now() - f);
			}, 1e3);
			s = p;
			let m = uv.acquire();
			l = m;
			try {
				let r = sy.start({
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
}
var xy = R("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div>"), Sy = R("<span class=\"post-history-date-picker-nav-icon post-history-date-picker-nav-icon-left svg-icon\" aria-hidden=\"true\"></span>"), Cy = R("<span class=\"post-history-date-picker-nav-icon post-history-date-picker-nav-icon-right svg-icon\" aria-hidden=\"true\"></span>"), wy = R("<button type=\"button\" class=\"post-history-date-picker-year-nav\" aria-label=\"Previous year\"><span class=\"post-history-date-picker-year-nav-icon post-history-date-picker-year-nav-icon-left svg-icon\" aria-hidden=\"true\"></span></button> <!> <!> <!> <button type=\"button\" class=\"post-history-date-picker-year-nav\" aria-label=\"Next year\"><span class=\"post-history-date-picker-year-nav-icon post-history-date-picker-year-nav-icon-right svg-icon\" aria-hidden=\"true\"></span></button>", 1), Ty = R("<!> <!>", 1), Ey = R("<!> <!> <!>", 1), e2 = R("<div class=\"jump-icon svg-icon svelte-jfmj5a\" aria-hidden=\"true\"></div>"), t2 = R("<div class=\"xmark-icon svg-icon svelte-jfmj5a\" aria-hidden=\"true\"></div>"), n2 = R("<div class=\"post-history-utility-panel svelte-jfmj5a\"><div class=\"post-history-utility-label svelte-jfmj5a\" id=\"post-history-jump-date-label\"> </div> <div class=\"post-history-utility-controls svelte-jfmj5a\"><!> <!> <!></div></div>"), r2 = {
	hash: "svelte-jfmj5a",
	code: ".post-history-utility-panel.svelte-jfmj5a {display:flex;flex-direction:column;padding:6px 16px 6px;border-bottom:1px solid var(--border-hr);gap:2px;}.post-history-utility-label.svelte-jfmj5a {color:var(--text-muted);font-size:0.82rem;}.post-history-utility-controls.svelte-jfmj5a {display:flex;flex-wrap:wrap;gap:4px;align-items:center;}.post-history-date-picker-input {display:inline-flex;align-items:stretch;gap:2px;min-width:0;padding:6px;height:40px;border:1px solid var(--border-hr);background:var(--background);color:var(--text);font:inherit;}.post-history-date-picker-segment {display:inline-flex;align-items:center;justify-content:center;min-width:1ch;height:auto;color:var(--text-muted);&[role=\"spinbutton\"] {min-width:3ch;}&[data-segment=\"year\"] {min-width:5ch;}}.post-history-date-picker-trigger {flex:0 0 auto;min-width:40px;min-height:40px;padding:0;}.post-history-date-picker-trigger .svg-icon {mask-image:var(--ehagaki-icon-63616c656e6461725f746f6461795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;}.post-history-date-picker-content {z-index:110;background-color:var(--dialog-bg2);border:1px solid var(--border-soft);border-radius:var(--radius);padding:8px;}.post-history-date-picker-calendar {display:flex;flex-direction:column;gap:6px;}.post-history-date-picker-header {display:flex;align-items:center;justify-content:space-between;gap:8px;}.post-history-date-picker-heading {flex:1 1 auto;text-align:center;font-size:0.9rem;font-weight:600;}.post-history-date-picker-nav,\n    .post-history-date-picker-year-nav {display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border:1px solid var(--border-soft);border-radius:var(--radius);background-color:var(--btn-bg2);color:var(--text);}.post-history-date-picker-nav-icon,\n    .post-history-date-picker-year-nav-icon {width:24px;height:24px;background-color:currentColor;}.post-history-date-picker-nav-icon-left {margin-inline-end:1px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-nav-icon-right {margin-inline-start:1px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-year-nav-icon-left {mask-image:var(--ehagaki-icon-6b6579626f6172645f646f75626c655f6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-year-nav-icon-right {mask-image:var(--ehagaki-icon-6b6579626f6172645f646f75626c655f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-grid {border-collapse:separate;border-spacing:2px;}.post-history-date-picker-weekday {color:var(--text-muted);font-size:0.74rem;font-weight:500;text-align:center;}.post-history-date-picker-day {display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:var(--radius);font-size:0.86rem;}.post-history-date-picker-day[data-selected] {background:color-mix(in srgb, var(--theme), white 10%);color:white;}.post-history-date-picker-day[data-disabled] {opacity:0.45;}.post-history-utility-button {height:auto;min-height:40px;white-space:nowrap;}.post-history-utility-button.post-history-utility-submit-button,\n    .post-history-utility-button.post-history-utility-close-button {min-width:70px;min-height:40px;}.jump-icon.svelte-jfmj5a {mask-image:var(--ehagaki-icon-6b6579626f6172645f7461625f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-utility-close-button .xmark-icon.svelte-jfmj5a {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function i2(e, t) {
	Ca(t, !0), ro(e, r2);
	let n = () => Eo(wt, "$_", i), r = () => Eo(yt, "$locale", i), [i, a] = wo(), o = X(t, "value", 15), s = X(t, "placeholder", 15), c = X(t, "open", 15), l = X(t, "loading", 3, !1), u = is().overlayTarget, d = Q(null), f = ta(() => G(d));
	function p(e) {
		let t = s() ?? o();
		t && e !== 0 && s(t.add({ years: e }));
	}
	var m = n2();
	_o("pointerdown", yo, function(...e) {
		f.rememberPressedTarget?.apply(this, e);
	}, !0);
	var h = J(m), g = W(h, !0), _ = U(h, 2), v = J(_);
	{
		let e = Z(() => r() ?? void 0), t = Z(() => n()("postHistory.jumpToDateLabel"));
		L(v, () => d1, (r, i) => {
			i(r, {
				get locale() {
					return G(e);
				},
				get calendarLabel() {
					return G(t);
				},
				get value() {
					return o();
				},
				set value(e) {
					o(e);
				},
				get placeholder() {
					return s();
				},
				set placeholder(e) {
					s(e);
				},
				get open() {
					return c();
				},
				set open(e) {
					c(e);
				},
				children: (e, t) => {
					var r = Ey(), i = q(r);
					{
						let e = (e, t) => {
							let n = () => (t?.()).segments;
							var r = Y(), i = q(r);
							so(i, 19, n, (e, t) => `${e.part}-${t}`, (e, t) => {
								var n = Y(), r = q(n);
								L(r, () => c1, (e, n) => {
									n(e, {
										class: "post-history-date-picker-segment",
										get part() {
											return G(t).part;
										},
										children: (e, n) => {
											io();
											var r = uo();
											K(() => V(r, G(t).value)), z(e, r);
										},
										$$slots: { default: !0 }
									});
								}), z(e, n);
							}), z(e, r);
						};
						L(i, () => a1, (t, n) => {
							n(t, {
								"aria-labelledby": "post-history-jump-date-label",
								class: "post-history-date-picker-input",
								children: e,
								$$slots: { default: !0 }
							});
						});
					}
					var a = U(i, 2);
					{
						let e = Z(() => n()("postHistory.jumpToDate"));
						L(a, () => v1, (t, n) => {
							n(t, {
								class: "post-history-date-picker-trigger",
								get "aria-label"() {
									return G(e);
								},
								get ref() {
									return G(d);
								},
								set ref(e) {
									$(d, e, !0);
								},
								children: (e, t) => {
									var n = xy();
									z(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var o = U(a, 2);
					L(o, () => it, (e, t) => {
						t(e, {
							get to() {
								return u;
							},
							children: (e, t) => {
								var n = Y(), r = q(n);
								L(r, () => g1, (e, t) => {
									t(e, {
										sideOffset: 8,
										class: "post-history-date-picker-content",
										get onInteractOutside() {
											return f.ignoreTriggerPress;
										},
										children: (e, t) => {
											var n = Y(), r = q(n);
											{
												let e = (e, t) => {
													let n = () => (t?.()).months, r = () => (t?.()).weekdays;
													var i = Ty(), a = q(i);
													L(a, () => Cg, (e, t) => {
														t(e, {
															class: "post-history-date-picker-header",
															children: (e, t) => {
																var n = wy(), r = q(n), i = U(r, 2);
																L(i, () => a_, (e, t) => {
																	t(e, {
																		class: "post-history-date-picker-nav",
																		"aria-label": "Previous month",
																		children: (e, t) => {
																			var n = Sy();
																			z(e, n);
																		},
																		$$slots: { default: !0 }
																	});
																});
																var a = U(i, 2);
																L(a, () => Eg, (e, t) => {
																	t(e, { class: "post-history-date-picker-heading" });
																});
																var o = U(a, 2);
																L(o, () => n_, (e, t) => {
																	t(e, {
																		class: "post-history-date-picker-nav",
																		"aria-label": "Next month",
																		children: (e, t) => {
																			var n = Cy();
																			z(e, n);
																		},
																		$$slots: { default: !0 }
																	});
																});
																var s = U(o, 2);
																xa("click", r, () => p(-1)), xa("click", s, () => p(1)), z(e, n);
															},
															$$slots: { default: !0 }
														});
													});
													var o = U(a, 2);
													so(o, 19, n, (e, t) => `${e.value.toString()}-${t}`, (e, t) => {
														var n = Y(), i = q(n);
														L(i, () => ag, (e, n) => {
															n(e, {
																class: "post-history-date-picker-grid",
																children: (e, n) => {
																	var i = Ty(), a = q(i);
																	L(a, () => mg, (e, t) => {
																		t(e, {
																			children: (e, t) => {
																				var n = Y(), i = q(n);
																				L(i, () => bg, (e, t) => {
																					t(e, {
																						children: (e, t) => {
																							var n = Y(), i = q(n);
																							so(i, 19, r, (e, t) => `${e}-${t}`, (e, t) => {
																								var n = Y(), r = q(n);
																								L(r, () => _g, (e, n) => {
																									n(e, {
																										class: "post-history-date-picker-weekday",
																										children: (e, n) => {
																											io();
																											var r = uo();
																											K(() => V(r, G(t))), z(e, r);
																										},
																										$$slots: { default: !0 }
																									});
																								}), z(e, n);
																							}), z(e, n);
																						},
																						$$slots: { default: !0 }
																					});
																				}), z(e, n);
																			},
																			$$slots: { default: !0 }
																		});
																	});
																	var o = U(a, 2);
																	L(o, () => cg, (e, n) => {
																		n(e, {
																			children: (e, n) => {
																				var r = Y(), i = q(r);
																				so(i, 19, () => G(t).weeks, (e, n) => `${G(t).value.toString()}-week-${n}`, (e, n) => {
																					var r = Y(), i = q(r);
																					L(i, () => bg, (e, r) => {
																						r(e, {
																							children: (e, r) => {
																								var i = Y(), a = q(i);
																								so(a, 19, () => G(n), (e, t) => `${e.toString()}-${t}`, (e, n) => {
																									var r = Y(), i = q(r);
																									L(i, () => dg, (e, r) => {
																										r(e, {
																											get date() {
																												return G(n);
																											},
																											get month() {
																												return G(t).value;
																											},
																											children: (e, t) => {
																												var r = Y(), i = q(r);
																												L(i, () => ng, (e, t) => {
																													t(e, {
																														class: "post-history-date-picker-day",
																														children: (e, t) => {
																															io();
																															var r = uo();
																															K(() => V(r, G(n).day)), z(e, r);
																														},
																														$$slots: { default: !0 }
																													});
																												}), z(e, r);
																											},
																											$$slots: { default: !0 }
																										});
																									}), z(e, r);
																								}), z(e, i);
																							},
																							$$slots: { default: !0 }
																						});
																					}), z(e, r);
																				}), z(e, r);
																			},
																			$$slots: { default: !0 }
																		});
																	}), z(e, i);
																},
																$$slots: { default: !0 }
															});
														}), z(e, n);
													}), z(e, i);
												};
												L(r, () => m1, (t, n) => {
													n(t, {
														class: "post-history-date-picker-calendar",
														children: e,
														$$slots: { default: !0 }
													});
												});
											}
											z(e, n);
										},
										$$slots: { default: !0 }
									});
								}), z(e, n);
							},
							$$slots: { default: !0 }
						});
					}), z(e, r);
				},
				$$slots: { default: !0 }
			});
		});
	}
	var y = U(v, 2);
	{
		let e = Z(() => n()("postHistory.jumpToDateSubmit")), r = Z(() => `post-history-utility-button post-history-utility-submit-button${l() ? " loading" : ""}`);
		pt(y, {
			type: "button",
			variant: "primary",
			contentLayout: "icon",
			shape: "square",
			get ariaLabel() {
				return G(e);
			},
			get "aria-busy"() {
				return l();
			},
			get disabled() {
				return l();
			},
			get className() {
				return G(r);
			},
			get onClick() {
				return t.onSubmit;
			},
			children: (e, t) => {
				var n = Y(), r = q(n), i = (e) => {
					sn(e, {
						variant: "spinner",
						showLoader: !0,
						loaderSize: 24,
						ariaHidden: !0
					});
				}, a = (e) => {
					var t = e2();
					z(e, t);
				};
				H(r, (e) => {
					l() ? e(i) : e(a, -1);
				}), z(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var b = U(y, 2);
	{
		let e = Z(() => n()("postHistory.hideJumpToDate"));
		pt(b, {
			type: "button",
			variant: "default",
			contentLayout: "icon",
			shape: "square",
			get ariaLabel() {
				return G(e);
			},
			className: "post-history-utility-button post-history-utility-close-button",
			get onClick() {
				return t.onClose;
			},
			children: (e, t) => {
				var n = t2();
				z(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	B(_), B(m), K((e) => V(g, e), [() => n()("postHistory.jumpToDateLabel")]), z(e, m), So(), a();
}
oo(["click"]);
var a2 = (e, t) => e === t, o2 = {
	url: a2,
	mimeType: a2,
	alt: a2,
	blurhash: a2,
	dim: a2,
	size: a2,
	uploadProtocol: a2
};
function s2(e, t) {
	return e?.status === t?.status && e?.ruleVersion === t?.ruleVersion;
}
var c2 = {
	rawEvent: (e, t) => gc(e, t),
	rawEventVerification: s2,
	relayHints: ci
}, l2 = {
	id: a2,
	eventId: a2,
	pubkeyHex: a2,
	kind: a2,
	content: a2,
	tags: function(e, t) {
		return e.length === t.length && e.every((e, n) => ci(e, t[n]));
	},
	createdAt: a2,
	postedAt: a2,
	relayHints: ci,
	acceptedRelays: ci,
	fetchedRelays: ci,
	media: function(e, t) {
		return e.length === t.length && e.every((e, n) => u2(o2, e, t[n]));
	},
	rawEvent: function(e, t) {
		return vc(e) && vc(t) ? gc(e, t) : !e || !t || typeof e != "object" || typeof t != "object" ? e === t : Object.keys(e).length === 0 && Object.keys(t).length === 0;
	},
	repostTarget: (e, t) => !e || !t ? e === t : u2(c2, e, t),
	rawEventVerification: s2,
	fetchedAt: a2,
	lastSeenAt: a2,
	channelEventId: a2,
	channelRelayHints: ci,
	deletedAt: a2,
	deletionEventId: a2,
	updatedAt: a2,
	schemaVersion: a2
};
function u2(e, t, n) {
	for (let r of Object.keys(e)) if (!(0, e[r])(t[r], n[r])) return !1;
	return !0;
}
function d2(e, t) {
	if (e.length === 0) return t;
	let n = /* @__PURE__ */ new Map();
	e.forEach((e, t) => n.set(e.eventId, {
		index: t,
		record: e
	}));
	let r = t.length === e.length, i = t.map((e, t) => {
		let i = n.get(e.eventId);
		return !i || !function(e, t) {
			return e === t || u2(l2, e, t);
		}(i.record, e) ? (r = !1, e) : (i.index !== t && (r = !1), i.record);
	});
	return r ? e : i;
}
function f2(e, t, r = []) {
	return n([
		...e,
		...t,
		...r
	]);
}
function p2(e, t, r, i = null) {
	let a = n(e), o = a.find((e) => e.since <= t && e.until >= t), s = o ? o.since - 1 : t;
	if (s < 0) return null;
	let c = a.filter((e) => e.until < s).at(-1), l = i !== null && i <= s ? i : Math.max(0, s - r);
	return {
		since: Math.max(l, c ? c.until + 1 : 0),
		until: s
	};
}
var m2 = {
	currentPage: 1,
	searchPage: 1,
	searchInput: "",
	searchQuery: ""
}, h2 = /* @__PURE__ */ new Map();
function g2(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length > 0 ? t : null;
}
function _2(e) {
	return typeof e != "number" || !Number.isFinite(e) ? 1 : Math.max(1, Math.trunc(e));
}
function v2(e) {
	return {
		currentPage: e.currentPage,
		searchPage: e.searchPage,
		searchInput: e.searchInput,
		searchQuery: e.searchQuery
	};
}
function y2(e, t) {
	let n = g2(e);
	if (!n) return v2(m2);
	let r = h2.get(n) ?? m2, i = {
		currentPage: _2(t.currentPage ?? r.currentPage),
		searchPage: _2(t.searchPage ?? r.searchPage),
		searchInput: t.searchInput ?? r.searchInput,
		searchQuery: t.searchQuery ?? r.searchQuery
	};
	return h2.set(n, i), v2(i);
}
function b2(e) {
	let t = g2(e);
	t && h2.delete(t);
}
function x2(e) {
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
var S2 = 250, C2 = 2e3, w2 = 8, T2 = 5e3, E2 = 1e4, e4 = 512;
function t4(e) {
	return Number.isFinite(e) ? Math.max(1, Math.trunc(e)) : 1;
}
function n4(e) {
	return Number.isFinite(e) ? Math.max(1, Math.trunc(e)) : 50;
}
function r4(e) {
	return e.trim().toLowerCase().split(/\s+/).filter(Boolean);
}
function i4(e) {
	return e.join(" ");
}
function a4(e) {
	return {
		postHistory: ur(e),
		channelMetadata: Tr()
	};
}
function o4(e, t) {
	return e.postHistory === t.postHistory && e.channelMetadata === t.channelMetadata;
}
function s4(e, t) {
	return e.length !== 0 && e.every((e) => t.some((t) => t.includes(e)));
}
function c4(e) {
	return Array.from(new Set(e)).sort((e, t) => t.length - e.length);
}
function l4(e) {
	if (!_a(e.kind) || !e.repostTarget) return null;
	let t = e.repostTarget.rawEvent;
	return !vc(t) || _a(t.kind) ? null : un(e.kind, t.kind) === "supported" ? t : null;
}
function u4(e, t) {
	let n = oa(e);
	if (!n || t.id !== n.eventId || !lt(t, n)) return null;
	let r = ua(e.repostTarget?.rawEvent, n)?.event ?? null;
	return r && !_a(r.kind) ? r : null;
}
function d4(e, t, n, r) {
	if (_4(e.eventId, n) || t.includes(n) || v4(e.tags, n)) return !0;
	if (e.media.length > 0) for (let t = 0; t < e.media.length; t += 1) {
		let r = e.media[t];
		if (_4(r.url, n) || r.alt && _4(r.alt, n)) return !0;
	}
	return y4(e.relayHints, n, r) || y4(e.acceptedRelays, n, r) || y4(e.fetchedRelays, n, r);
}
function f4(e, t, n, r) {
	return e.content.length > 0 && (r.contentLower === void 0 && (r.contentLower = T(e).toLowerCase()), r.contentLower.includes(t)) ? !0 : _4(e.id, t) || _4(e.pubkey, t) || v4(e.tags, t) || n !== void 0 && _4(n, t);
}
function p4(e, t, n) {
	if (n.media === void 0 && (n.media = !ue(e.kind) && (e.content.includes("://") || e.tags.some((e) => e[0] === "imeta")) ? h(e) : null), !n.media) return !1;
	for (let e = 0; e < n.media.length; e += 1) {
		let r = n.media[e];
		if (_4(r.url, t) || r.alt && _4(r.alt, t)) return !0;
	}
	return !1;
}
function m4(e, t, n, r, i, a) {
	let o = String(e.kind), s = mc(t).channelEventId, c = s !== void 0 && !r.has(s), l = s === void 0 ? null : r.get(s) ?? null, u = {}, d, f = !0;
	for (let r = 0; r < n.length; r += 1) {
		let a = n[r];
		if (!d4(e, o, a, i) && (f = !1, !f4(t, a, s, u) && (l === null || !l.nameLower.includes(a) && !l.aboutLower.includes(a)) && !p4(t, a, u))) return c || (d ??= ve(t) !== null && pc(e.rawEvent, e)) ? "verify-for-external" : "skip";
	}
	return f ? a ? "verify-for-search-text" : "match-outer-only" : "verify-for-match";
}
function h4(e, t) {
	return _a(e.kind) ? t ? mc(t).channelEventId : void 0 : e.channelEventId;
}
function g4(e) {
	return {
		name: e.name,
		about: e.about,
		nameLower: (e.name ?? "").toLowerCase(),
		aboutLower: (e.about ?? "").toLowerCase()
	};
}
function _4(e, t) {
	return e.length > 0 && e.toLowerCase().includes(t);
}
function v4(e, t) {
	for (let n = 0; n < e.length; n += 1) {
		let r = e[n];
		for (let e = 0; e < r.length; e += 1) {
			let n = r[e];
			if (n.length > 0 && n.toLowerCase().includes(t)) return !0;
		}
	}
	return !1;
}
function y4(e, t, n) {
	if (!e || e.length === 0) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		if (i.length === 0) continue;
		let a = n.get(i);
		if (a === void 0 && (a = i.toLowerCase(), n.size < e4 && n.set(i, a)), a.includes(t)) return !0;
	}
	return !1;
}
function b4(e, t, n, r, i, a, o) {
	let s = _a(e.kind), c = String(e.kind), l, u, d = {};
	for (let f = 0; f < t.length; f += 1) {
		let p = t[f], m = !1;
		if (!s && e.content.length > 0 && (l === void 0 && (l = e.content.toLowerCase()), l.includes(p) && (m = !0)), !m && i.length > 0 && (u === void 0 && (u = i.toLowerCase()), u.includes(p) && (m = !0)), !m && a ? m = f4(a, p, n, d) : !m && n && _4(n, p) && (m = !0), !(m ||= d4(e, c, p, o)) && r && (r.nameLower.includes(p) || r.aboutLower.includes(p)) && (m = !0), !m && a && (m = p4(a, p, d)), !m) return !1;
	}
	return !0;
}
function x4(e, t, n = "", r = null) {
	return [
		_a(e.kind) ? "" : e.content,
		...r ? [
			T(r),
			r.id,
			r.pubkey,
			r.tags.flat().join(" "),
			...(ue(r.kind) ? [] : h(r)).flatMap((e) => [e.url, e.alt ?? ""])
		] : [],
		n,
		e.eventId,
		String(e.kind),
		e.tags.flat().join(" "),
		...e.media.flatMap((e) => [e.url, e.alt ?? ""]),
		h4(e, r) ?? "",
		e.relayHints.join(" "),
		e.acceptedRelays.join(" "),
		e.fetchedRelays?.join(" ") ?? "",
		t?.name ?? "",
		t?.about ?? ""
	].join("\n").toLowerCase();
}
function S4(e, t) {
	let n = new Map(t.map((e) => [e.id, e])), r = /* @__PURE__ */ new Map();
	for (let { structure: t, payloadId: i, historyEventId: a } of e) {
		let e = n.get(i);
		if (!e || e.deletedAt !== void 0) continue;
		let o = e.rawEvent;
		w(t, o, i) && r.set(a, o.content);
	}
	return r;
}
function C4(e, t) {
	let n = new Set(e.queryTokens), r = c4(t.filter((e) => !n.has(e))), i = [], a = [];
	for (let t = 0; t < e.filteredPosts.length; t += 1) {
		let n = e.searchTexts[t];
		r.every((e) => n.includes(e)) && (i.push(e.filteredPosts[t]), a.push(n));
	}
	return {
		filteredPosts: i,
		searchTexts: a
	};
}
function w4(e) {
	return e.searchTexts !== null;
}
var T4 = new class {
	postHistoryRepositoryImpl;
	channelMetadataRepositoryImpl;
	sensitivePayloadRepositoryImpl;
	resolvedCacheEntries = [];
	cachedChannelMetadataScope = null;
	inFlightEntry = null;
	runtimeCacheToken = 0;
	constructor(e = wr, t = ae, n = bn) {
		this.postHistoryRepositoryImpl = e, this.channelMetadataRepositoryImpl = t, this.sensitivePayloadRepositoryImpl = n;
	}
	clearCache() {
		this.resolvedCacheEntries = [], this.cachedChannelMetadataScope = null, this.inFlightEntry = null, this.runtimeCacheToken += 1;
	}
	pruneResolvedCache(e, t) {
		this.resolvedCacheEntries = this.resolvedCacheEntries.filter((n) => n.pubkeyHex === e && o4(n.revision, t)), this.cachedChannelMetadataScope && (this.cachedChannelMetadataScope.pubkeyHex !== e || !o4(this.cachedChannelMetadataScope.revision, t)) && (this.cachedChannelMetadataScope = null);
	}
	findExactCacheEntry(e, t, n) {
		let r = this.resolvedCacheEntries.findIndex((r) => r.pubkeyHex === e && r.normalizedQueryKey === t && o4(r.revision, n));
		if (r < 0) return null;
		let i = this.resolvedCacheEntries[r];
		return r < this.resolvedCacheEntries.length - 1 && (this.resolvedCacheEntries.splice(r, 1), this.resolvedCacheEntries.push(i)), i;
	}
	findBestSupersetCacheEntry(e, t, n) {
		let r = null;
		for (let i of this.resolvedCacheEntries) i.pubkeyHex === e && o4(i.revision, n) && s4(i.queryTokens, t) && (!r || i.filteredPosts.length < r.filteredPosts.length) && (r = i);
		return r;
	}
	storeResolvedCacheEntry(e) {
		let t = this.resolvedCacheEntries.filter((t) => t.pubkeyHex === e.pubkeyHex && o4(t.revision, e.revision) && t.normalizedQueryKey !== e.normalizedQueryKey);
		for (t.push(e); t.length > w2;) t.shift();
		let n = 0;
		for (let e of t) n += e.searchTexts?.length ?? 0;
		for (let e = 0; e < t.length - 1 && n > E2; e += 1) {
			let r = t[e];
			r.searchTexts &&= (n -= r.searchTexts.length, null);
		}
		this.resolvedCacheEntries = t;
	}
	getChannelMetadataMap(e, t) {
		if (this.cachedChannelMetadataScope && this.cachedChannelMetadataScope.pubkeyHex === e && o4(this.cachedChannelMetadataScope.revision, t)) return this.cachedChannelMetadataScope.byId;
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
			let i = ve(t ?? e);
			i && pc(e.rawEvent, e) && o.push({
				structure: t ?? e.rawEvent,
				payloadId: i.eventId,
				historyEventId: e.eventId
			}), n && !r.has(n) && s.add(n);
		};
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			if (!_a(o.kind)) {
				l(o, null, o.channelEventId);
				continue;
			}
			let s = l4(o);
			if (!s) continue;
			let u = m4(o, s, n, r, i, c);
			if (u === "match-outer-only") continue;
			let d = u === "skip" ? null : u4(o, s);
			(d || u !== "verify-for-search-text") && ((a ??= /* @__PURE__ */ new Map()).set(e, d), d && (u === "verify-for-external" || c) && l(o, d, mc(d).channelEventId));
		}
		let u = Array.from(s), d = null;
		if (o.length > 0 || u.length > 0) {
			let [t, n] = await Promise.all([o.length > 0 ? this.sensitivePayloadRepositoryImpl.getByIds(o.map(({ payloadId: e }) => e)) : Promise.resolve(null), u.length > 0 ? this.channelMetadataRepositoryImpl.getMany(u) : Promise.resolve(null)]);
			if (this.assertBuildActive(e), n !== null) {
				for (let e = 0; e < u.length; e += 1) r.set(u[e], null);
				for (let e = 0; e < n.length; e += 1) {
					let t = n[e];
					r.set(t.channelEventId, g4(t));
				}
			}
			t !== null && t.length > 0 && (d = S4(o, t));
		}
		return this.collectMatches(e, t, n, r, a, d, i);
	}
	collectMatches(e, t, n, r, i, a, o) {
		let s = [], c = e.searchTexts === null ? null : [];
		for (let l = 0; l < t.length; l += 1) {
			let u = i?.get(l);
			if (u === null) continue;
			let d = t[l], f = h4(d, u), p = f ? r.get(f) ?? null : null, m = a?.get(d.eventId) ?? "";
			b4(d, n, f, p, m, u, o) && (s.push(d), c !== null && (e.filteredPosts.length + s.length <= T2 ? c.push(x4(d, p, m, u)) : c = null));
		}
		return {
			matches: s,
			matchSearchTexts: c
		};
	}
	async buildFilteredPosts(e, t, n, r, i) {
		let a = this.getChannelMetadataMap(e.pubkeyHex, e.revision), o = c4(t), s = /* @__PURE__ */ new Map(), c, l = 0, u = [], d = !1, f = null;
		for (;;) {
			if (d) throw f;
			this.assertBuildActive(e);
			let t, p = null, m = !1;
			if (i) {
				let e = Math.min(i.length, l + C2);
				t = i.slice(l, e), l = e, m = l < i.length;
			} else {
				let n = c === void 0 && r ? S2 : C2, i = await this.postHistoryRepositoryImpl.getSearchScanChunk({
					pubkeyHex: e.pubkeyHex,
					cursor: c,
					limit: n
				});
				t = i.items, p = i.nextCursor, m = i.hasMore;
			}
			this.assertBuildActive(e);
			let { matches: h, matchSearchTexts: g } = await this.filterBatch(e, t, o, a, s), _ = o4(e.revision, a4(e.pubkeyHex));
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
				let d = a4(e), f = o4(l, d);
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
		let t = r4(e.query);
		if (!e.pubkeyHex || t.length === 0) return {
			items: [],
			total: 0,
			hasNext: !1
		};
		let n = t4(e.page), r = n4(e.pageSize), i = e.pubkeyHex, a = i4(t), o = a4(i);
		this.inFlightEntry && (this.inFlightEntry.pubkeyHex !== i || this.inFlightEntry.normalizedQueryKey !== a || !o4(this.inFlightEntry.revision, o)) && (this.inFlightEntry = null), this.pruneResolvedCache(i, o);
		let s, c = this.findExactCacheEntry(i, a, o);
		if (c) s = c.filteredPosts;
		else {
			let c = this.findBestSupersetCacheEntry(i, t, o), l = c && c.filteredPosts.length === 0 ? {
				filteredPosts: [],
				searchTexts: []
			} : c && w4(c) ? C4(c, t) : null;
			if (l) this.storeResolvedCacheEntry({
				pubkeyHex: i,
				normalizedQueryKey: a,
				queryTokens: t,
				revision: o,
				...l
			}), s = l.filteredPosts;
			else {
				let l = n === 1 && typeof e.onProgress == "function", u = this.inFlightEntry, d = u && u.runtimeCacheToken === this.runtimeCacheToken && u.pubkeyHex === i && u.normalizedQueryKey === a && o4(u.revision, o) ? u : this.startFilteredPostsBuild(i, a, t, o, l, c?.filteredPosts), f = n === 1 && e.onProgress ? {
					pageSize: r,
					publishedCount: 0,
					onProgress: e.onProgress
				} : null;
				f && d.listeners.add(f);
				try {
					let e = f ? this.dispatchListenerProgress(d, f) : null, [t] = await Promise.all([d.promise, e ?? Promise.resolve()]);
					s = t;
				} finally {
					f && d.listeners.delete(f);
				}
			}
		}
		let l = (n - 1) * r, u = l + r;
		return {
			items: s.slice(l, u),
			total: s.length,
			hasNext: u < s.length
		};
	}
}(), E4 = 12, e3 = 3600, t3 = class extends Error {
	phase;
	phaseStartedAt;
	errorClass;
	constructor(e, t, n) {
		super(e), this.name = "PostHistoryCurrentViewRefetchFailure", this.phase = e, this.phaseStartedAt = n, this.errorClass = t instanceof Error ? t.name : typeof t, this.cause = t;
	}
};
function n3(e, t) {
	return e.status === "timeout" || e.status === "error" || e.status === "cancelled" ? e.status : typeof e.coverageComplete == "boolean" ? e.coverageComplete && !e.coverageSaturated ? "complete" : "partial" : e.hasMore || e.perRelayCounts.some((e) => e.rawCount >= t) ? "partial" : "complete";
}
function r3(e) {
	return e === "partial" || e === "timeout" || e === "error";
}
function i3(e, t) {
	return typeof e.coverageSaturated == "boolean" ? e.coverageSaturated : e.hasMore || e.perRelayCounts.some((e) => e.rawCount >= t);
}
function a3(e) {
	if (!(typeof e.since == "number" && typeof e.until == "number" && e.until - e.since > e3)) return [];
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
var o3 = new class {
	postHistoryRelayFetchService;
	postHistoryRepository;
	setTimeoutFn;
	clearTimeoutFn;
	console;
	now;
	constructor(e = {}) {
		this.postHistoryRelayFetchService = e.postHistoryRelayFetchService ?? de, this.postHistoryRepository = e.postHistoryRepository ?? wr, this.setTimeoutFn = e.setTimeoutFn ?? setTimeout, this.clearTimeoutFn = e.clearTimeoutFn ?? clearTimeout, this.console = e.console ?? (globalThis.console === void 0 ? { debug: () => void 0 } : globalThis.console), this.now = e.now ?? Date.now;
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
					let C = a.shift();
					if (n || (l > 0 && await this.waitBetweenFetches((e) => {
						i = e;
					}), n)) break;
					let w = await ge({
						ownerPubkeyHex: t.pubkeyHex,
						rxNostr: e,
						kinds: C.kinds,
						relayConfig: t.relayConfig,
						getRelayConfig: t.getRelayConfig ?? (() => t.relayConfig),
						isActive: () => !n && t.isActive?.() !== !1
					});
					if (!w.isActive()) {
						n = !0;
						break;
					}
					let T = this.postHistoryRelayFetchService.fetchLatest(e, {
						pubkeyHex: t.pubkeyHex,
						relayConfig: t.relayConfig,
						reason: "repair-visible-range",
						kinds: C.kinds,
						limit: C.limit || 250,
						timeoutMs: D,
						...typeof C.since == "number" ? { since: C.since } : {},
						...typeof C.until == "number" ? { until: C.until } : {}
					});
					r = T;
					let E = this.now(), O;
					try {
						O = await T.promise;
					} catch (e) {
						let t = this.now();
						throw _ += Math.max(0, t - E), new t3("primary-fetch", e, E);
					}
					if (_ += Math.max(0, this.now() - E), r = null, !w.isActive() || O.status === "cancelled") {
						n = !0;
						break;
					}
					l += 1, g += O.events.length, f ||= O.status === "error", p ||= O.status === "timeout";
					let ee = typeof O.coverageComplete == "boolean", k = O.events.length === 0 && (ee ? O.allCoverageRelaysFailed === !0 : !O.hasAnyRelayResponse && (O.allRelaysFailed || O.status === "error"));
					b &&= k;
					let A = 0, te = 0, j = 0;
					if (O.events.length > 0 || O.relayFetchCoverage?.length) {
						let e = this.now(), r;
						y += 1;
						try {
							if (r = await S(O, w, this.postHistoryRepository), r.applied === !1) {
								n = !0;
								break;
							}
						} catch (t) {
							throw v += Math.max(0, this.now() - e), new t3("primary-persist", t, e);
						}
						v += Math.max(0, this.now() - e), A = r.insertedCount, te = r.updatedCount, j = r.unchangedCount, o += A, s += te, c += j, await t.onProgress?.({
							insertedCount: A,
							updatedCount: te,
							unchangedCount: j,
							processedRangeCount: x.length + 1,
							attemptedRangeCount: l,
							addedCount: o,
							totalUpdatedCount: s,
							totalUnchangedCount: c
						});
					}
					let ne = i3(O, C.limit);
					d ||= ne;
					let re = ne ? a3(C) : [], ie = re.length > 0 && x.length + 1 + a.length + re.length <= E4, ae = ne ? "limit" : n3(O, C.limit);
					if (x.push({
						source: "preferred",
						rangeUnit: C.rangeUnit,
						...typeof C.since == "number" ? { since: C.since } : {},
						...typeof C.until == "number" ? { until: C.until } : {},
						requestedRelayUrls: [...O.requestedRelayUrls],
						observedRelayUrls: [...O.observedRelayUrls],
						eventRelayUrls: [...O.eventRelayUrls],
						eoseRelayUrls: [...O.eoseRelayUrls],
						closedRelayUrls: [...O.closedRelayUrls],
						errorRelayUrls: [...O.errorRelayUrls],
						downRelayUrls: [...O.downRelayUrls],
						completedByRxNostr: O.completedByRxNostr,
						completedByLocalTimeout: O.completedByLocalTimeout,
						hasAnyRelayResponse: O.hasAnyRelayResponse,
						allRelaysFailed: O.allRelaysFailed,
						...typeof O.coverageComplete == "boolean" ? {
							coverageRelayUrls: [...O.coverageRelayUrls ?? []],
							coverageEoseRelayUrls: [...O.coverageEoseRelayUrls ?? []],
							bestEffortRelayUrls: [...O.bestEffortRelayUrls ?? []],
							coverageComplete: O.coverageComplete,
							coverageSaturated: O.coverageSaturated ?? !1,
							allCoverageRelaysFailed: O.allCoverageRelaysFailed ?? !1
						} : {},
						status: ae,
						rawCount: O.rawCount,
						uniqueCount: O.uniqueCount,
						duplicateCount: O.duplicateCount,
						insertedCount: A,
						updatedCount: te,
						unchangedCount: j
					}), ne && ie ? (h += re.length, a.unshift(...re)) : ne && (m = !0), (r3(ae) || k || ne && !ie) && (u = !0), n || !w.isActive()) {
						n = !0;
						break;
					}
				}
				let C = !n && l > 0 && g === 0 && b, w = u || m || C, T = {
					status: n ? "cancelled" : w ? "partial" : "success",
					addedCount: o,
					updatedCount: s,
					unchangedCount: c,
					processedRangeCount: x.length,
					attemptedRangeCount: l,
					hadFailures: w,
					limitReached: d,
					hadFetchError: f,
					fetchFailed: C,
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
					processedRangeCount: T.processedRangeCount,
					addedCount: T.addedCount,
					updatedCount: T.updatedCount,
					hadFailures: T.hadFailures,
					limitReached: T.limitReached,
					hadFetchError: T.hadFetchError,
					fetchFailed: T.fetchFailed,
					hadTimeout: T.hadTimeout,
					hadUnfinishedRanges: T.hadUnfinishedRanges,
					splitRetryCount: T.splitRetryCount,
					processedRanges: T.processedRanges
				}), T;
			})(),
			cancel: () => {
				n = !0, i?.(), r?.cancel();
			}
		};
	}
}();
function s3(e) {
	var t = e.error, n = e.errorClass ?? (t instanceof Error ? t.name : t === void 0 ? void 0 : typeof t);
	let r = {
		phase: e.phase,
		durationMs: e.durationMs ?? Math.max(0, (e.finishedAt ?? Date.now()) - e.startedAt),
		...n ? { errorClass: n } : {},
		...e.counts ?? {}
	};
	"errorClass" in r ? console.warn("post_history_manual_repair_phase", r) : console.debug("post_history_manual_repair_phase", r);
}
var c3 = 86400;
function l3(e) {
	let t = e.map((e) => e.createdAt).filter((e) => Number.isFinite(e)).map((e) => Math.trunc(e));
	if (t.length === 0) return [];
	let n = Math.min(...t), r = Math.max(...t);
	return [{
		kinds: [...di],
		rangeUnit: "custom",
		since: Math.max(0, n - c3),
		until: r + c3,
		limit: 250
	}];
}
function u3(e) {
	return {
		processedRangeCount: e.processedRangeCount,
		rawCount: e.processedRanges.reduce((e, t) => e + (t.rawCount ?? 0), 0),
		uniqueCount: e.processedRanges.reduce((e, t) => e + (t.uniqueCount ?? 0), 0),
		requestedRelayCount: e.processedRanges.reduce((e, t) => e + (t.requestedRelayUrls?.length ?? 0), 0),
		eoseRelayCount: e.processedRanges.reduce((e, t) => e + (t.eoseRelayUrls?.length ?? 0), 0)
	};
}
function d3(e, t) {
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
function f3(e, t) {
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
function p3({ error: e, activePhaseStartedAt: t, primaryRefetchReloadCompleted: n }) {
	let r = typeof e == "object" && e ? e.phase : void 0, i = typeof e == "object" && e && typeof e.phaseStartedAt == "number" ? e.phaseStartedAt : t, a = typeof e == "object" && e && typeof e.errorClass == "string" ? e.errorClass : void 0;
	return {
		phase: r === "primary-fetch" || r === "primary-persist" ? r : n ? "relation-repair" : "primary-fetch",
		startedAt: i,
		errorClass: a
	};
}
function m3(e) {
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
			let d = t.searchQuery ? [] : l3(t.loadedPosts);
			if (d.length === 0) return;
			l(), t.currentViewRefetchStatus = "refetching";
			let f = null, p = Date.now();
			try {
				await e.refreshVisibleUntil(s), s3({
					phase: "visible-range-state",
					startedAt: p
				});
			} catch (e) {
				s3({
					phase: "visible-range-state",
					startedAt: p,
					error: e
				}), t.currentViewRefetchStatus = "idle", t.currentViewRefetchMessageKey = "postHistory.repairFetchFailed", t.currentViewRefetchMessageValues = null, u();
				return;
			}
			let m, h = Date.now();
			try {
				m = o3.refetchAroundCurrentView(c, {
					pubkeyHex: s,
					relayConfig: a(),
					preferredRanges: d,
					getRelayConfig: a,
					isActive: () => n() && r() === s && i() === c,
					onProgress: async () => void 0
				});
			} catch (e) {
				s3({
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
				if (s3({
					phase: "primary-fetch",
					startedAt: h,
					durationMs: a.timing?.primaryFetchDurationMs ?? 0,
					counts: u3(a)
				}), (a.timing?.primaryPersistAttemptCount ?? 0) > 0 && s3({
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
					await e.extendVisibleUntilAfterRefetch(s, () => t === o), s3({
						phase: "visible-range-state",
						startedAt: l,
						counts: { processedRangeCount: a.processedRangeCount }
					});
				} catch (e) {
					throw f = "visible-range-state", s3({
						phase: "visible-range-state",
						startedAt: l,
						error: e,
						counts: { processedRangeCount: a.processedRangeCount }
					}), e;
				}
				let d = Date.now();
				_ = d;
				try {
					t.searchQuery ? await e.rebuildSearchResultsThroughPage(t.searchPage, t.searchQuery) : e.isShowingLatestPage() ? await e.loadLatestVisiblePosts({ skipTotalCountRefresh: !0 }) : await e.reloadVisibleWindowFromCurrentNewest({ skipTotalCountRefresh: !0 }), s3({
						phase: "visible-window-reload",
						startedAt: d,
						counts: { processedRangeCount: a.processedRangeCount }
					});
				} catch (e) {
					throw f = "visible-window-reload", s3({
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
					for (let e of d3(p, a)) s3(e);
				}
				if (o !== m || !n() || r() !== s || i() !== c) return;
				t.searchQuery || e.refreshTotalCount({ force: !0 }), o = null, t.currentViewRefetchStatus = "idle";
				let v = f3(a, p?.savedDirectReplyCount ?? 0);
				t.currentViewRefetchMessageKey = v.key, t.currentViewRefetchMessageValues = v.values, u();
			} catch (a) {
				if (o !== m) return;
				if (!f) {
					let e = p3({
						error: a,
						activePhaseStartedAt: _,
						primaryRefetchReloadCompleted: g
					});
					s3({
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
}
var h3 = 3e5;
function g3(e, t, n) {
	let r = new Set(n.map((e) => e.eventId)), i = /* @__PURE__ */ new Map();
	for (let n of t) [
		1,
		42,
		1111
	].includes(n.kind) && n.pubkeyHex === e && r.has(n.eventId) && !i.has(n.eventId) && i.set(n.eventId, n);
	return Array.from(i.values());
}
function _3(e, t, n, r, i = h3) {
	return e.filter((e) => {
		if (n.has(e)) return !1;
		let a = t.get(e);
		return typeof a != "number" || r - a >= i;
	});
}
function v3(e, t) {
	return {
		status: t ? e.status : "cancelled",
		savedDirectReplyCount: e.savedDirectReplyCount
	};
}
function y3({ getShow: e, getPubkeyHex: t, getRxNostr: n, getRelayConfig: r, getLoadedPosts: i, onChildInteractionBadgeRefreshRequested: a, onQuoteVisibleRangeRefreshRequested: o, quoteVisibleRangeRepairExecutor: s, relationRepairService: c = xs, triggerDeletionLifecycle: l = oi, now: u = Date.now }) {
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
		let t = ps(e.source, {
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
			relationKinds: _s,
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
	function D() {
		h += 1, _.forEach((e) => e.cancel()), _.clear(), v.clear(), y.clear();
	}
	function O() {
		E(), D();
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
				if (d === r && (d = null), t.status === "cancelled" || !o) return v3(t, !1);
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
					...v3(t, n()),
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
			let c = g3(a, r, i());
			if (c.length === 0) return;
			let l = c.map((e) => e.eventId);
			if (!o) return;
			let d = () => function(r, i, a) {
				return !g && r === h && e() && t() === i && n() === a;
			}(s, a, o);
			w("listing-older-reveal", l, o, d);
			let f = _3(l, v, y, u()), p = new Set(f), m = c.filter((e) => p.has(e.eventId));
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
		resetOlderRevealRepairContext: D,
		resetAllRepairs: O,
		dispose: function() {
			g = !0, O();
		}
	};
}
function b3(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return Number.isFinite(t.centerCreatedAt) && Number.isFinite(t.radiusSec) && (t.radiusSec ?? 0) > 0 && Number.isFinite(t.fetchedAt);
}
function x3(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.pubkeyHex == "string" && Array.isArray(t.anchors) && t.anchors.every((e) => b3(e));
}
function S3(e, t, n, r) {
	let i = t - Math.max(0, Math.trunc(n));
	return e.filter((e) => Number.isFinite(e.centerCreatedAt) && Number.isFinite(e.radiusSec) && e.radiusSec > 0 && Number.isFinite(e.fetchedAt) && e.fetchedAt >= i).sort((e, t) => t.fetchedAt - e.fetchedAt).slice(0, Math.max(1, Math.trunc(r)));
}
function C3(e, t, n) {
	return e.findIndex((e) => Math.abs(e.centerCreatedAt - t) <= Math.max(e.radiusSec, n));
}
function w3(e, t, n, r) {
	return e && x3(e.value) ? S3(e.value.anchors, t, n, r) : [];
}
var T3 = new class {
	db;
	now;
	constructor(e = ea, t = Date.now) {
		this.db = e, this.now = t;
	}
	async getForPubkey(e, t = {}) {
		let n = t.ttlMs ?? 2592e6, r = t.maxCount ?? 200;
		return w3(await this.db.postHistoryJumpAnchors.get(e), this.now(), n, r);
	}
	async addForPubkey(e) {
		let t = e.ttlMs ?? 2592e6, n = e.maxCount ?? 200, r = Number.isFinite(e.fetchedAt) ? Math.trunc(e.fetchedAt ?? 0) : this.now(), i = Number.isFinite(e.centerCreatedAt) ? Math.trunc(e.centerCreatedAt) : 0, a = Number.isFinite(e.radiusSec) ? Math.max(1, Math.trunc(e.radiusSec ?? 1)) : 1;
		return this.db.transaction("rw", this.db.postHistoryJumpAnchors, this.db.postHistoryWriteGeneration, async () => {
			await vi(this.db, e.localWriteScope);
			let o = await this.db.postHistoryJumpAnchors.get(e.pubkeyHex), s = this.now(), c = w3(o, s, t, n), l = C3(c, i, a), u = [...c];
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
			let d = S3(u, s, t, n);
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
function E3(e) {
	return e.map((e) => e.event?.id).filter((e) => !!e);
}
function e6({ currentPosts: e, olderPosts: t, anchorEventId: n = null, maxVisiblePosts: r, keepAbove: i }) {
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
var t6 = 43200, n6 = [
	43200,
	86400,
	259200,
	604800,
	1209600,
	2592e3
], r6 = 2592e3;
function i6({ status: e, changed: t, didCursorAdvanceOlder: n, hitLimit: r, continuedWithinWindow: i, attemptIndex: a, maxAttempts: o, totalVisibleAdded: s, targetVisibleAdded: c, exploredSeconds: l, maxExploreSeconds: u }) {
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
async function a6({ nextUntil: e, visibleOldestCreatedAt: t, pubkeyHex: n, getOldestCreatedAt: r, getNowSeconds: i = () => Math.floor(Date.now() / 1e3) }) {
	if (typeof e == "number") return e;
	if (typeof t == "number") return t;
	let a = await r(n);
	if (typeof a == "number") return a;
	let o = i();
	return Number.isFinite(o) ? o : null;
}
function o6(e, t) {
	let n = [];
	return e.hasMore && n.push("hasMore"), e.rawCount >= t && n.push("rawCount"), e.perRelayCounts.some((e) => e.rawCount >= t) && n.push("perRelayRawCount"), n;
}
function s6(e) {
	return typeof e.oldestCreatedAt == "number" ? e.oldestCreatedAt : e.events.reduce((e, t) => {
		let n = t.event.created_at;
		return Number.isFinite(n) && (e === null || n < e) ? Math.trunc(n) : e;
	}, null);
}
function c6({ previousVisibleUntil: e, resolvedFetchUntil: t, usingBatchCursor: n, isSparseListing: r }) {
	return typeof e == "number" && !r() ? e : typeof t == "number" ? n ? t : typeof e == "number" ? Math.min(t, e) : t : e;
}
function l6(e) {
	return n6[Math.min(e, n6.length - 1)];
}
function u6(e) {
	return Math.min(e + 1, n6.length - 1);
}
function d6(e, t, n) {
	let r = o6(e, n).length > 0, i = s6(e), a = typeof i == "number" && i > t.since ? i - t.since : 0, o = e.status === "success" && r && typeof i == "number" && i > t.since && a >= 3600, s = t.since > 0 ? t.since : null, c = null;
	return o && typeof i == "number" && (s = i, c = t.since), {
		hitLimit: r,
		canContinueWithinWindow: o,
		nextUntilCursor: s,
		nextContinuationSince: c
	};
}
function f6({ nextUntilCursor: e, effectiveFetchUntil: t, currentVisibleCount: n, clickStartVisibleCount: r, exploredSeconds: i }) {
	return {
		didCursorAdvanceOlder: typeof e == "number" && e < t,
		totalVisibleAdded: Math.max(0, n - (r ?? n)),
		nextExploredSeconds: i + (typeof e == "number" ? Math.max(0, t - e) : Math.max(0, t))
	};
}
function p6({ nextExternalFloor: e, previousVisibleUntil: t, rangesBeforeFetch: n }) {
	return {
		connectedSavedRange: typeof e == "number" && typeof t == "number" && n.some((n) => n.until < t && e <= n.since),
		coverageAdvanced: typeof e == "number" && typeof t == "number" && e < t
	};
}
function m6(e) {
	return e ? {
		eventId: e.eventId,
		postedAt: e.postedAt,
		createdAt: e.createdAt
	} : null;
}
function h6(e, t) {
	return !!e && !!t && e.postedAt === t.postedAt && e.createdAt === t.createdAt && e.eventId === t.eventId;
}
function g6(e, t) {
	return typeof t == "number" ? wr.countVisibleForPubkey(e, t) : wr.countForPubkey(e);
}
function _6(e) {
	let { state: t, olderBackfillSearch: n, getRelayConfig: r } = e;
	async function i(r, i = t.visibleUntil) {
		let a = e.coverage.getVisibleOldestCreatedAt();
		return (!e.coverage.hasLocalBrowsingRanges() || e.coverage.isSparseListingContext(t.visibleUntil)) && typeof a == "number" && (i === null ? t.hasJumpCacheAnchors : a < i) ? a : typeof n.nextUntil == "number" ? n.nextUntil : a6({
			nextUntil: t.nextUntil,
			visibleOldestCreatedAt: a,
			pubkeyHex: r,
			getOldestCreatedAt: (e) => wr.getOldestCreatedAt(e)
		});
	}
	function a(e) {
		if (!Number.isFinite(e)) return null;
		let t = Math.trunc(e) - 1;
		return t < 0 ? null : {
			since: (typeof n.continuationSince == "number" && n.continuationSince <= t ? n.continuationSince : null) ?? Math.max(0, t - n.windowSeconds),
			until: t,
			windowSeconds: n.windowSeconds
		};
	}
	function o(e, r) {
		n.nextUntil = e, n.continuationSince = r, n.exhausted = e === null, t.nextUntil = e, t.hasMoreRemote = e !== null;
	}
	function s(e, t, r) {
		o6(t, r);
		let i = s6(t);
		typeof i == "number" && i - e.since, t.rawCount ?? t.events.length, t.uniqueCount ?? t.events.length, typeof n.nextUntil == "number" && a(n.nextUntil);
	}
	return {
		resetOlderBackfillSearchState: function() {
			n.windowSeconds = t6, n.nextUntil = null, n.consecutiveEmptyCount = 0, n.lastRange = null, n.continuationSince = null, n.exhausted = !1;
		},
		fetchOlderFromRelaysForRequest: async function(a, c, l, u, d, f) {
			let p;
			for (; t.listingMode === "contiguous";) {
				let n = await e.coverage.readExternalVisibleUntil(a);
				if (!u()) return !1;
				let r = m6(t.loadedPosts.at(-1)), i = r ? await wr.hasOlderVisiblePosts({
					pubkeyHex: a,
					visibleUntil: n,
					cursor: r
				}) : !1;
				if (!u()) return !1;
				let o = await e.coverage.readExternalVisibleUntil(a);
				if (!u()) return !1;
				if (t.listingMode !== "contiguous") break;
				if (!(o !== n || r && !h6(r, m6(t.loadedPosts.at(-1))))) {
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
			let m = r6, h = Math.max(1, Math.min(e.pageSize, 30)), g = null, _ = 0, v = 0, y = 0, b = null, x = null, C = !1, w = 0, T = null, E = null;
			for (;;) {
				_ += 1;
				let D = await e.coverage.readExternalVisibleUntil(a), O = b ?? await i(a, D), ee = typeof b == "number", k = _ === 1 && p !== void 0 && p === D ? p : D;
				if (!u()) return C;
				let A = c6({
					previousVisibleUntil: k,
					resolvedFetchUntil: O,
					usingBatchCursor: ee,
					isSparseListing: () => e.coverage.hasLocalBrowsingRanges() ? e.coverage.isSparseListingContext(t.visibleUntil) : e.coverage.isSparseListingContext(k)
				});
				if (typeof A != "number") return C;
				let te = await e.coverage.readExternalContinuity(a);
				if (!u()) return C;
				let j = l6(y), ne = p2(te, Math.trunc(A), j, x);
				if (!ne) return o(null, null), C;
				let re = {
					...ne,
					windowSeconds: j
				}, ie = E?.visibleUntil === k ? E.count : await g6(a, k);
				if (!u()) return C;
				g === null && (g = ie);
				let ae = !1, oe = {
					insertedCount: 0,
					updatedCount: 0,
					unchangedCount: 0,
					appliedDeletionCount: 0
				}, se = await e.createAuthoredScope(a, c, l);
				if (!u() || !se.isActive()) return C;
				let ce = de.fetchLatest(c, {
					pubkeyHex: a,
					relayConfig: r(),
					reason: "older-backfill",
					limit: 150,
					timeoutMs: _t,
					since: re.since,
					until: re.until
				});
				e.fetchSlot.set(ce);
				let le = await ce.promise;
				if (!u() || e.fetchSlot.get() !== ce || (e.fetchSlot.set(null), !se.isActive() || le.status === "cancelled")) return C;
				if (le.events.length > 0 || le.relayFetchCoverage?.length) {
					let e = await S(le, se);
					if (e.applied === !1 || !se.isActive()) return C;
					oe = e, ae = oe.insertedCount + oe.updatedCount > 0;
				}
				if (!u()) return C;
				let ue = e.coverage.getVisibleOldestCreatedAt(), M = typeof ue == "number" && (t.visibleUntil === null ? t.hasJumpCacheAnchors : ue < t.visibleUntil), N = M ? k : await e.coverage.updateVisibleUntilFromFetch(a, le);
				if (!u()) return C;
				let fe = N, pe = await g6(a, fe);
				if (!u()) return C;
				E = {
					visibleUntil: fe,
					count: pe
				};
				let me = !1;
				M || (me = await e.contiguousProgress.reconcileAfterDatabaseChange(a, fe, { preserveReachedVisibleCount: !0 }));
				let he = pe > ie, ge = _ > 1 && !he && !ae && fe === k;
				if (!ge && (await e.reveal.refreshSavedPostsOutsideVisibleRange(a, fe, null, l), !u())) return C;
				let _e = d6(le, re, 150), { hitLimit: ve, canContinueWithinWindow: P, nextContinuationSince: ye } = _e, be = _e.nextUntilCursor;
				n.windowSeconds = j, n.lastRange = {
					...re,
					hitLimit: ve
				}, le.status === "success" && le.events.length === 0 ? n.consecutiveEmptyCount += 1 : le.events.length > 0 && (n.consecutiveEmptyCount = 0);
				let xe = await e.coverage.readExternalVisibleUntil(a);
				if (!u()) return C;
				typeof xe == "number" && !M && (be = xe), o(be, ye), s(re, le, 150);
				let Se = !1, Ce = {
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
					u() && (t.searchQuery ? await e.reveal.rebuildSearchResultsThroughPage(t.searchPage, t.searchQuery) : (e.reveal.refreshTotalCount({ force: ae }), he || ae ? Se = t.sparseSource === "saved" ? await e.reveal.loadOlderSavedPosts(a, e.reveal.getLoadRequestId(), {
						anchorEventId: d.anchorEventId,
						relayFetchViewportCommit: d.viewportCommit
					}) : M ? await e.reveal.loadOlderSparsePosts(a, e.reveal.getLoadRequestId(), {
						anchorEventId: d.anchorEventId,
						relayFetchViewportCommit: d.viewportCommit
					}) : await e.reveal.loadOlderVisiblePosts({
						anchorEventId: d.anchorEventId,
						relayFetchViewportCommit: d.viewportCommit,
						metrics: Ce,
						reason: "normal-older-reveal",
						useContiguousProgress: !1,
						preserveContiguousProgressAfterDatabaseChange: me
					}) : ge || await e.reveal.refreshTimelineAvailability(a)));
				}), !u()) return C;
				let we = Se || he || ae, Te = C || we, Ee = pe, { didCursorAdvanceOlder: et, totalVisibleAdded: tt, nextExploredSeconds: nt } = f6({
					nextUntilCursor: be,
					effectiveFetchUntil: A,
					currentVisibleCount: Ee,
					clickStartVisibleCount: g,
					exploredSeconds: v
				}), rt = i6({
					status: le.status,
					changed: we,
					didCursorAdvanceOlder: et,
					hitLimit: ve,
					continuedWithinWindow: P,
					attemptIndex: _,
					maxAttempts: 6,
					totalVisibleAdded: tt,
					targetVisibleAdded: h,
					exploredSeconds: nt,
					maxExploreSeconds: m
				}), { connectedSavedRange: it, coverageAdvanced: at } = p6({
					nextExternalFloor: xe,
					previousVisibleUntil: k,
					rangesBeforeFetch: te
				}), ot = rt.shouldContinue && at && !t.hasOlderLocal && !it, st = ot ? w + 1 : w;
				if (v = nt, ot) t.latestOlderBackfillUiResult = {
					changed: Te,
					didTrimForOlderAppend: Ce.didTrimForOlderAppend,
					didDeferOlderPosts: Ce.didDeferOlderPosts,
					loadedPostsBeforeLength: Ce.loadedPostsBeforeLength,
					loadedPostsAfterLength: Ce.loadedPostsAfterLength,
					maxVisiblePosts: Ce.maxVisiblePosts,
					autoRetryCount: st,
					autoRetryReason: rt.reason,
					attemptIndex: _,
					maxAttempts: 6,
					clickStartVisibleCount: g ?? Ee,
					currentVisibleCount: Ee,
					totalVisibleAdded: tt,
					targetVisibleAdded: h,
					shouldContinueForSmallBatch: ot,
					exploredSeconds: v,
					maxExploreSeconds: m
				}, w = st, T = rt.reason, C = Te, b = be, x = ye, P || (y = u6(y));
				else return T = rt.reason, C = Te, t.latestOlderBackfillUiResult = {
					changed: C,
					didTrimForOlderAppend: Ce.didTrimForOlderAppend,
					didDeferOlderPosts: Ce.didDeferOlderPosts,
					loadedPostsBeforeLength: Ce.loadedPostsBeforeLength,
					loadedPostsAfterLength: Ce.loadedPostsAfterLength,
					maxVisiblePosts: Ce.maxVisiblePosts,
					autoRetryCount: w,
					autoRetryReason: T,
					attemptIndex: _,
					maxAttempts: 6,
					clickStartVisibleCount: g ?? Ee,
					currentVisibleCount: Ee,
					totalVisibleAdded: tt,
					targetVisibleAdded: h,
					shouldContinueForSmallBatch: ot,
					exploredSeconds: v,
					maxExploreSeconds: m
				}, le.status === "success" ? (f(!0), C) : (f(!1), C);
			}
		}
	};
}
var v6 = 259200, y6 = 100, b6 = 6e3;
function x6(e, t) {
	if (e.length === 0) return !0;
	let n = e[e.length - 1]?.createdAt;
	return !Number.isFinite(n) || (n ?? 0) > t;
}
function S6(e) {
	let { state: t, pageSize: n, maxVisiblePosts: r, getShow: i, getPubkeyHex: a, getRxNostr: o, getRelayConfig: s } = e;
	async function c(n) {
		return e.refreshTotalCount(n.forceTotalCount ? { force: !0 } : void 0), t.listingMode = n.sparse ? "sparse" : "contiguous", t.sparseSource = n.sparse ? "jump" : null, t.loadedPosts = n.posts, e.resetOlderBackfillSearchState(), await e.refreshTimelineAvailability(n.pubkeyHex, n.posts, n.requestId), !0;
	}
	return {
		jumpToCreatedAt: async function(r) {
			e.clearContiguousProgress();
			let l = a();
			if (!l) return !1;
			let u = e.beginLoadRequest(), d = await e.refreshVisibleUntil(l), f = await wr.getVisibleChunkFromCreatedAt({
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
			}), m = () => wr.getVisibleChunkFromCreatedAt({
				pubkeyHex: l,
				visibleUntil: d,
				createdAt: r,
				limit: n,
				query: { contiguous: !1 }
			});
			if (!x6(f, r) || r <= 0) return p();
			let h = await T3.hasNearbyAnchorForPubkey({
				pubkeyHex: l,
				targetCreatedAt: r
			});
			if (!i() || u !== e.getLoadRequestId()) return !1;
			if (h) {
				let t = await m();
				if (!i() || u !== e.getLoadRequestId()) return !1;
				if (!x6(t, r)) return c({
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
			let v = Math.max(0, r - v6), y = r, b = () => (e.isCurrentFetchRequest(_) && (t.syncStatus = "idle"), !1), x = await e.createAuthoredScope(l, g, _);
			if (!x.isActive()) return b();
			let C = de.fetchLatest(g, {
				pubkeyHex: l,
				relayConfig: s(),
				reason: "repair-visible-range",
				limit: y6,
				since: v,
				until: y,
				timeoutMs: b6,
				quorumEarlyStop: !0
			});
			e.setCurrentFetchTask(C);
			let w = await C.promise;
			if (!e.isCurrentFetchRequest(_) || e.getCurrentFetchTask() !== C) return !1;
			if (e.setCurrentFetchTask(null), !x.isActive() || w.status === "cancelled") return t.syncStatus = "idle", !1;
			let T = null;
			if (w.events.length > 0 || w.relayFetchCoverage?.length) {
				if ((await S(w, x)).applied === !1 || !x.isActive()) return b();
				T = T3.addForPubkey({
					pubkeyHex: l,
					centerCreatedAt: r,
					radiusSec: v6,
					fetchedAt: w.fetchedAt,
					localWriteScope: {
						ownerPubkeyHex: l,
						expectedRevision: x.expectedRevision,
						isActive: () => x.isActive()
					}
				}).then(() => {
					t.hasJumpCacheAnchors = !0;
				});
			}
			let E = () => i() && u === e.getLoadRequestId(), [D] = await Promise.all([E() ? m() : null, T]);
			return t.syncStatus = "idle", !D || !E() || x6(D, r) ? !1 : (await c({
				pubkeyHex: l,
				requestId: u,
				posts: D,
				sparse: !0,
				forceTotalCount: w.events.length > 0
			}), e.repairJump({
				ownerPubkeyHex: l,
				rxNostr: g,
				visiblePosts: D,
				isActive: () => i() && a() === l && o() === g && u === e.getLoadRequestId()
			}).catch(() => void 0), !0);
		},
		jumpToEventId: async function(o) {
			e.clearContiguousProgress();
			let s = a();
			if (!s || !o) return !1;
			let c = e.beginLoadRequest(), l = await e.refreshVisibleUntil(s, c), u = (e) => wr.getVisibleChunkAroundEventId({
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
}
function C6(e) {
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
		let f = { items: null }, p = !1, m = await T4.searchLocalPosts({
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
					await mo();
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
				let h = fn(f, r.total, n);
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
				let p = fn(d, r.total, n), m = r.items, h = r;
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
}
var w6 = {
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
}, T6 = /* @__PURE__ */ new Map();
function E6(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length > 0 ? t : null;
}
function eb(e) {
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
function tb(e, t) {
	let n = E6(e);
	n && T6.set(n, eb(t));
}
fa(function() {
	T6.clear();
});
function nb(e, t, n, r) {
	return e.length === 0 || !e.some((e) => e.eventId === t && (e.deletedAt !== n || e.deletionEventId !== r)) ? e : e.map((e) => e.eventId === t ? {
		...e,
		deletedAt: n,
		deletionEventId: r
	} : e);
}
var rb = j([...di]), ib = 5;
function ab({ getShow: t, getSessionOpen: r = t, getPubkeyHex: i, getRxNostr: a, getRelayConfig: o, getSessionScrollState: s = () => null, onSessionScrollStateInvalidated: c = () => {}, onSavedAuthoredPosts: l = () => void 0, onLocalHistoryChanged: d = (e) => e(), prepareLocalPreviews: f, onChildInteractionBadgeRefreshRequested: p = () => void 0, onQuoteVisibleRangeRefreshRequested: m = () => void 0, quoteVisibleRangeRepairExecutor: h = void 0, pageSize: g = 50, searchDebounceMs: _ = 250 }) {
	let v = function(e) {
		let t = g2(e);
		return v2(t ? h2.get(t) ?? m2 : m2);
	}(i()), y = function(e) {
		let t = E6(e);
		return eb(t ? T6.get(t) ?? w6 : w6);
	}(i()), b = y.searchQuery === v.searchQuery && v.searchQuery.length > 0, x = y.totalCountKnown ?? y.totalCount > 0, C = y.totalCountFailed ? "failed" : x ? "ready" : "unknown", w = fo({
		loadedPosts: y.loadedPosts,
		searchPosts: b ? y.searchPosts : [],
		searchInput: v.searchInput,
		searchQuery: v.searchQuery,
		currentPage: 1,
		searchPage: b ? v.searchPage : 1,
		totalCount: y.totalCount,
		totalCountKnown: x,
		totalCountStatus: C,
		searchTotalCount: y.searchTotalCount,
		searchTotalCountKnown: b && (y.searchTotalCountKnown ?? y.searchTotalCount > 0),
		searchHasNext: y.searchHasNext,
		syncStatus: "idle",
		currentViewRefetchStatus: "idle",
		currentViewRefetchMessageKey: null,
		currentViewRefetchMessageValues: null,
		hasMoreRemote: y.hasMoreRemote,
		nextUntil: y.nextUntil,
		lastDialogOpenRefreshAt: y.lastDialogOpenRefreshAt,
		visibleUntil: y.visibleUntil,
		hasJumpCacheAnchors: y.hasJumpCacheAnchors,
		hasOlderLocal: y.hasOlderLocal,
		hasNewerLocal: y.hasNewerLocal,
		listingMode: "contiguous",
		sparseSource: null,
		hasSavedPostsOutsideVisibleRange: !1,
		latestOlderBackfillUiResult: null
	}), T = Q(!1), E = Z(() => w.totalCountStatus === "failed"), D = Q(fo(y.coverageAnchorCreatedAt ?? null)), O = Q(fo([])), ee = Q(fo([])), k = Q(fo([])), te = null, j = null, ne = Q(fo(ai.getSessionGeneration())), re = Z(() => f2(G(O), G(ee))), ae = Z(() => f2(G(O), G(ee), G(k))), oe = null, se, ce = wn(o()), le = i(), ue = a(), M = 0, N = !1, pe = 0, me = !1, he = Q(!1), _e = Q(null), ve = null, P = 0, ye = null, be = 0, xe = Q(!1), Se = Q("idle"), Ce = !1, we = !1, Te = Q(!1), tt = Promise.resolve(), nt = !1, rt = null, it = Q("idle"), at = 0, ot = E6(i()), st = Q(fo(ot)), ct = null, lt = null, ut = null, dt = 0, pt = Q(null), ht = Q(!0), gt = Q(!1), _t = _r.localRelayUrl, vt = a(), yt = ai.getSessionGeneration(), bt = Q(!1), xt = 0, St = Promise.resolve(), Ct = null, wt = Q(!1), Tt = 0, Et = null, en = null, nn = a(), rn = b ? v.searchQuery : "", on = !b, sn = fo({
		windowSeconds: t6,
		nextUntil: null,
		consecutiveEmptyCount: 0,
		lastRange: null,
		continuationSince: null,
		exhausted: !1
	}), cn = Math.max(g * 3, g), { resetOlderBackfillSearchState: ln, fetchOlderFromRelaysForRequest: un } = _6({
		state: w,
		olderBackfillSearch: sn,
		pageSize: g,
		maxVisiblePosts: cn,
		getRelayConfig: o,
		createAuthoredScope: (e, t, n) => ma(e, t, n),
		fetchSlot: {
			get: () => lt,
			set: (e) => {
				lt = e;
			}
		},
		coverage: {
			readExternalVisibleUntil: async function(e) {
				return G(D) === null ? fa(e) : an(await ca(e), G(D));
			},
			readExternalContinuity: ca,
			updateVisibleUntilFromFetch: (e, t) => ga(e, t),
			hasLocalBrowsingRanges: () => G(k).length > 0,
			isSparseListingContext: (e) => wa(e),
			getVisibleOldestCreatedAt: () => G(dr)
		},
		contiguousProgress: {
			clear: si,
			reconcileAfterDatabaseChange: async function(e, n, r) {
				let a = Et;
				if (!a || a.pubkeyHex !== e || G(_n) || w.listingMode !== "contiguous" || w.sparseSource !== null || i() !== e || !r.preserveReachedVisibleCount) return !1;
				let o = m6(w.loadedPosts[w.loadedPosts.length - 1]);
				if (!h6(o, a.oldestCursor)) return !1;
				let s = await _a(e, n);
				return !t() || i() !== e || !h6(o, m6(w.loadedPosts[w.loadedPosts.length - 1])) ? !1 : (Et = {
					...a,
					visibleUntil: n,
					revision: ur(e),
					totalVisibleCount: s
				}, !0);
			}
		},
		reveal: {
			getLoadRequestId: () => pe,
			commitViewport: ni,
			loadOlderVisiblePosts: so,
			loadOlderSavedPosts: V,
			loadOlderSparsePosts: co,
			rebuildSearchResultsThroughPage: (e, t) => mn(e, t),
			refreshTotalCount: (e) => L(e),
			refreshTimelineAvailability: (e) => z(e),
			refreshSavedPostsOutsideVisibleRange: to
		}
	}), dn = y3({
		getShow: t,
		getPubkeyHex: i,
		getRxNostr: a,
		getRelayConfig: o,
		getLoadedPosts: () => w.loadedPosts,
		onChildInteractionBadgeRefreshRequested: p,
		onQuoteVisibleRangeRefreshRequested: m,
		quoteVisibleRangeRepairExecutor: h
	}), { isCurrentSearchLoad: fn, loadSearchPage: pn, rebuildSearchResultsThroughPage: mn } = C6({
		state: w,
		pageSize: g,
		getShow: t,
		getPubkeyHex: i,
		getSearchLoadRequestId: () => be,
		beginSearchLoadRequest: () => ++be,
		setSearchPageLoading: (e) => {
			$(xe, e, !0);
		},
		setSearchResultStatus: (e) => {
			$(Se, e, !0);
		},
		hasCompletedFirstPostPaint: () => me,
		waitForFirstPostPaint: pi
	}), { jumpToCreatedAt: hn, jumpToEventId: gn } = S6({
		state: w,
		pageSize: g,
		maxVisiblePosts: cn,
		getShow: t,
		getPubkeyHex: i,
		getRxNostr: a,
		getRelayConfig: o,
		getLoadRequestId: () => pe,
		beginLoadRequest: () => ++pe,
		beginFetchRequest: () => ++Tt,
		isCurrentFetchRequest: ci,
		getCurrentFetchTask: () => lt,
		setCurrentFetchTask: (e) => {
			lt = e;
		},
		cancelCurrentSync: Er,
		clearContiguousProgress: si,
		refreshVisibleUntil: (e, t) => I(e, t),
		createAuthoredScope: (e, t, n) => ma(e, t, n),
		refreshTotalCount: (e) => L(e),
		resetOlderBackfillSearchState: ln,
		refreshTimelineAvailability: (e, t, n) => z(e, t, n),
		repairJump: (e) => dn.repairJump(e)
	}), _n = Z(() => w.searchQuery.length > 0), { cancelCurrentViewRefetch: vn, clearCurrentViewRefetchFeedback: yn, scheduleCurrentViewRefetchMessageClearIfNeeded: bn, refetchAroundCurrentView: xn } = m3({
		state: w,
		getShow: t,
		getPubkeyHex: i,
		getRxNostr: a,
		getRelayConfig: o,
		canRefetchAroundCurrentView: () => G(yr),
		clearContiguousProgress: si,
		refreshVisibleUntil: (e) => I(e),
		startLocalRepairRead: (e) => ri("repair-visible-range", e),
		extendVisibleUntilAfterRefetch: async function(e, n) {
			let r = M, a = await fa(e);
			return !N && r === M && n() && t() && i() === e && (w.visibleUntil = a), a;
		},
		rebuildSearchResultsThroughPage: (e, t) => mn(e, t),
		isShowingLatestPage: () => w.loadedPosts.length === 0 || !w.hasNewerLocal && w.listingMode === "contiguous" && w.sparseSource === null && w.loadedPosts.length <= g,
		loadLatestVisiblePosts: (e) => ro(e),
		reloadVisibleWindowFromCurrentNewest: (e) => {
			let t = !w.hasNewerLocal && w.sparseSource !== "saved";
			return ni(() => d(() => io({
				...e,
				includeNewer: t
			})));
		},
		repairCurrentViewRelations: (e) => dn.repairCurrentView(e),
		cancelCurrentViewRelationRepair: () => dn.cancelCurrentViewRepair(),
		refreshTotalCount: (e) => L(e)
	}), Cn = Z(() => w.currentViewRefetchStatus === "refetching"), Tn = Z(() => G(_n) ? w.searchPosts : w.loadedPosts), En = Z(() => G(_n) ? w.searchTotalCount : w.totalCount), tr = Z(() => !G(Cn) && G(_n) && w.searchPage > 1), nr = Z(() => G(tr)), ar = Z(() => !G(Cn) && !G(xe) && G(_n) && w.searchHasNext), or = Z(() => !G(Cn) && (G(_n) ? !G(xe) && w.searchHasNext : w.hasOlderLocal)), sr = Z(() => !G(Cn) && !G(_n) && w.hasNewerLocal), lr = Z(() => !G(_n) && !G(Cn) && (w.listingMode === "sparse" || w.hasNewerLocal)), dr = Z(() => G(Tn).length > 0 ? G(Tn)[G(Tn).length - 1]?.createdAt ?? null : null), fr = Z(() => !G(_n) && !G(Cn) && w.hasOlderLocal && (w.listingMode === "sparse" || !(typeof G(dr) == "number" && (w.visibleUntil === null ? w.hasJumpCacheAnchors : G(dr) < w.visibleUntil)))), pr = Z(() => !G(_n) && !!i() && !G(Cn) && (Ct !== null || w.syncStatus !== "syncing" && w.syncStatus !== "older-syncing") && (!!a() && !G(bt) && !sn.exhausted || !!_r.localRelayUrl && G(ne) === ai.getSessionGeneration() && !G(gt) && G(ht) && ai.isConfigured(i()))), mr = Z(() => !G(_n) && w.syncStatus === "older-syncing"), hr = Z(() => !G(_n) && (w.syncStatus === "syncing" || w.syncStatus === "older-syncing")), gr = Z(() => !G(_n) && w.listingMode === "contiguous" && w.loadedPosts.length > 0 && !w.hasOlderLocal && w.syncStatus !== "syncing"), vr = Z(() => !G(_n) && w.syncStatus !== "syncing" && w.listingMode === "contiguous" && typeof w.visibleUntil == "number" && w.loadedPosts.length > 0 && !w.hasOlderLocal && w.hasSavedPostsOutsideVisibleRange), yr = Z(() => !!i() && !!a() && !G(_n) && w.loadedPosts.length > 0 && !G(Cn) && !G(Te) && w.syncStatus !== "syncing" && w.syncStatus !== "older-syncing"), br = Z(() => !G(_n) && w.syncStatus === "failed" ? "postHistory.syncFailed" : null), xr = Z(() => !G(_n) && (G(Te) || w.syncStatus === "syncing" || w.syncStatus === "older-syncing")), Cr = Z(() => G(xr) || G(Cn)), Tr = Z(() => w.currentViewRefetchStatus === "refetching" ? null : w.currentViewRefetchMessageValues);
	function Er() {
		$(Te, !1), $(wt, !1), Ct?.resolve(!1), Ct = null, xt += 1, $(bt, !1), $(gt, !1), dt += 1, ut?.cancel(), ut = null, oe = null, se = void 0, Tt += 1, lt?.cancel(), lt = null, w.syncStatus === "older-syncing" && (w.syncStatus = "idle");
	}
	function ei(e, t, n = !1) {
		$(wt, n, !0), Ct?.resolve(!1);
		let r, i = new Promise((e) => {
			r = e;
		}), a = {
			pending: t,
			succeeded: !1,
			changed: !1,
			resolve: r,
			promise: i
		};
		return Ct = a, w.syncStatus = e, a;
	}
	function ti(e, n, r) {
		--e.pending, e.succeeded ||= n, e.changed ||= n && r, (n || e.pending === 0) && e.resolve(e.changed), Ct === e && !N && t() && (e.succeeded ? w.syncStatus = e.changed ? "synced" : "idle" : e.pending === 0 && (w.syncStatus = "failed"), hi());
	}
	function ni(e) {
		let t = St.then(e);
		return St = t.catch(() => void 0), t;
	}
	function F() {
		dt += 1, ut?.cancel(), ut = null, $(gt, !1), $(k, [], !0), te = null, $(pt, null), $(ht, !0), si();
	}
	function ri(e, n = {}, r = {}) {
		let o = i();
		if (N || !t() || !o || !ai.isConfigured(o)) return null;
		if (ut) return ut;
		if (e === "older-backfill" && !G(ht)) return null;
		let s = ++dt, c = a(), u = _r.localRelayUrl, f = ai.getSessionGeneration(), p = G(pt), m = () => !N && t() && i() === o && a() === c && s === dt && _r.localRelayUrl === u && ai.getSessionGeneration() === f, h = ai.read({
			pubkeyHex: o,
			reason: e,
			...e === "older-backfill" && p === null ? {} : n,
			limit: e === "dialog-open-refresh" ? 30 : e === "repair-visible-range" ? 250 : 150,
			targets: w.loadedPosts.flatMap((e) => vc(e.rawEvent) ? [e.rawEvent] : []),
			isActive: m
		});
		$(gt, !0);
		let _ = {
			cancel: h.cancel,
			promise: h.promise.then(async (t) => {
				if (!t || !m() || t.sessionGeneration !== f || await ir.getLocalRevision(o) !== t.localRevision || !m()) return null;
				e !== "repair-visible-range" && (e !== "dialog-open-refresh" || p === null) && ($(ht, t.hasMore && (e !== "older-backfill" || p === null || t.nextUntil !== null && t.nextUntil < p), !0), t.nextUntil !== null && $(pt, Math.min(G(pt) ?? t.nextUntil, t.nextUntil), !0));
				let n = !1;
				return await ni(() => m() ? d(async () => {
					if (!m() || await ir.getLocalRevision(o) !== t.localRevision || !m()) return;
					te = t.localRevision;
					let i = f2(G(k), t.browsingRanges);
					if ((n = !tn(i, G(k))) && $(k, i, !0), si(), G(D) === null) {
						let e = await wr.getLatestVisibleChunk({
							pubkeyHex: o,
							visibleUntil: null,
							limit: g
						});
						if (!m()) return;
						$(D, e.at(-1)?.createdAt ?? null, !0);
					}
					if (await I(o), m()) {
						if (e === "older-backfill" && w.loadedPosts.length) await so({
							anchorEventId: r.anchorEventId,
							relayFetchViewportCommit: r.viewportCommit,
							useContiguousProgress: !1
						});
						else if (!w.loadedPosts.length || w.loadedPosts.length <= g && !w.hasNewerLocal && w.sparseSource === null) await ro({ forceTotalCount: !0 });
						else {
							let e = await oi(o, w.loadedPosts);
							if (!m()) return;
							ii(e);
						}
						m() && (L({ force: !0 }), await z(o), m() && await to(o, w.visibleUntil));
					}
				}) : Promise.resolve()), !m() || await ir.getLocalRevision(o) !== t.localRevision ? null : (m() && t.eventIds.length && await l(t.eventIds), {
					...t,
					changed: t.changed || n
				});
			}).catch(() => null).finally(() => {
				ut === _ && (ut = null, $(gt, !1));
			})
		};
		return ut = _, _;
	}
	function ii(e) {
		let t = d2(w.loadedPosts, e);
		t !== w.loadedPosts && (w.loadedPosts = t);
	}
	async function oi(e, t) {
		if (t.length === 0) return [];
		if (typeof wr.getByEventIdsForPubkey == "function") {
			let n = await wr.getByEventIdsForPubkey({
				pubkeyHex: e,
				eventIds: t.map((e) => e.eventId)
			}), r = new Map(n.map((e) => [e.eventId, e]));
			return t.flatMap((t) => {
				let n = r.get(t.eventId);
				return n?.pubkeyHex === e ? [n] : [];
			});
		}
		return (await Promise.all(t.map((e) => wr.getByEventId(e.eventId)))).flatMap((t) => t?.pubkeyHex === e ? [t] : []);
	}
	function si() {
		Et = null;
	}
	function ci(e) {
		return e === Tt;
	}
	function li(e, n) {
		return t() && i() === e && n === pe;
	}
	function ui(e, t, n) {
		return li(e, t) && w.loadedPosts === n;
	}
	function fi() {
		me = !1, $(he, !1), $(_e, null), ve = null;
	}
	async function pi(e, t, n) {
		return await mo(), t() ? me ? ($(_e, E6(e), !0), !0) : n() ? (await new Promise((e) => {
			requestAnimationFrame(() => requestAnimationFrame(() => e()));
		}), t() ? (me = !0, $(_e, E6(e), !0), $(he, !0), !0) : !1) : (me = !0, $(_e, E6(e), !0), $(he, !0), !0) : !1;
	}
	function mi() {
		en !== null && (clearTimeout(en), en = null);
	}
	function hi() {
		mi(), (w.syncStatus === "synced" || w.syncStatus === "failed") && (en = setTimeout(() => {
			(w.syncStatus === "synced" || w.syncStatus === "failed") && (w.syncStatus = "idle"), en = null;
		}, 3500));
	}
	function gi() {
		be += 1, $(xe, !1), $(Se, "idle"), T4.clearCache?.(), fi(), w.searchInput = "", w.searchQuery = "", w.searchPage = 1, w.searchPosts = [], w.searchTotalCount = 0, w.searchTotalCountKnown = !1, w.searchHasNext = !1, rn = "", yi(), bi();
	}
	function _i() {
		si(), Ea(), w.loadedPosts = [], Ta({
			known: !1,
			status: "unknown"
		}), w.currentPage = 1, w.syncStatus = "idle", w.hasMoreRemote = !1, w.nextUntil = null, w.lastDialogOpenRefreshAt = null, w.visibleUntil = null, $(D, null), $(O, [], !0), $(ee, [], !0), w.hasJumpCacheAnchors = !1, w.hasOlderLocal = !1, w.hasNewerLocal = !1, w.listingMode = "contiguous", w.sparseSource = null, w.hasSavedPostsOutsideVisibleRange = !1, w.latestOlderBackfillUiResult = null, $(T, !1), gi();
	}
	function vi() {
		let e = E6(i());
		return !!e && e === G(st);
	}
	function yi() {
		vi() && y2(i(), {
			searchInput: w.searchInput,
			searchQuery: w.searchQuery,
			currentPage: w.currentPage,
			searchPage: w.searchPage
		});
	}
	function bi() {
		vi() && tb(i(), {
			loadedPosts: w.loadedPosts,
			searchPosts: w.searchPosts,
			searchQuery: w.searchQuery,
			totalCount: w.totalCount,
			totalCountKnown: w.totalCountKnown,
			totalCountFailed: G(E),
			searchTotalCount: w.searchTotalCount,
			searchTotalCountKnown: w.searchTotalCountKnown,
			searchHasNext: w.searchHasNext,
			hasMoreRemote: w.hasMoreRemote,
			nextUntil: w.nextUntil,
			lastDialogOpenRefreshAt: w.lastDialogOpenRefreshAt,
			visibleUntil: w.visibleUntil,
			coverageAnchorCreatedAt: G(D),
			hasJumpCacheAnchors: w.hasJumpCacheAnchors,
			hasOlderLocal: w.hasOlderLocal,
			hasNewerLocal: w.hasNewerLocal
		});
	}
	function Si() {
		F(), $(D, null), $(O, [], !0), $(ee, [], !0), si(), Ea(), dn.resetOlderRevealRepairContext(), w.loadedPosts = [], w.searchPosts = [], Ta({
			count: 0,
			known: !0,
			status: "ready"
		}), w.searchTotalCount = 0, w.searchTotalCountKnown = !1, w.searchHasNext = !1, w.currentPage = 1, w.searchPage = 1, w.hasMoreRemote = !1, w.nextUntil = null, w.lastDialogOpenRefreshAt = null, w.visibleUntil = null, w.hasJumpCacheAnchors = !1, w.hasOlderLocal = !1, w.hasNewerLocal = !1, w.listingMode = "contiguous", w.sparseSource = null, w.hasSavedPostsOutsideVisibleRange = !1, w.syncStatus = "idle", ln(), yn(), mi(), gi(), Ce = !0;
	}
	function Ci() {
		if (w.listingMode !== "sparse" || w.sparseSource !== "saved" && w.sparseSource !== "jump") return !1;
		let e = i();
		return _i(), ln(), yn(), mi(), b2(e), tb(e, { ...w6 }), !0;
	}
	function wi() {
		si(), pe += 1, be += 1, $(xe, !1), $(Se, "idle");
	}
	function Ti() {
		F(), M += 1, Ci(), Er(), vn(), wi(), Ea(), T4.clearCache?.(), dn.resetOlderRevealRepairContext(), w.syncStatus = "idle", ln(), yn(), mi(), Ce = !1, we = !1, nt = !1, rt = null, at += 1, $(it, "idle"), on = !1;
	}
	function Ei(t) {
		let n = e(t);
		w.hasMoreRemote = n, w.nextUntil = n ? t.nextUntil : null;
	}
	function ta(t) {
		e(t) && w.nextUntil === null && (w.hasMoreRemote = !0, w.nextUntil = t.nextUntil);
	}
	async function ra(e) {
		let t = ia();
		return ea.transaction("r", Sn(ea), async () => {
			let [n, r, i, a] = await Promise.all([
				Sr(ea, e),
				ir.get(e, rb),
				pv.get(e, rb),
				t ? na.get(e, rb, t) : Promise.resolve(null)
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
	function ia() {
		return is().runtimeKind === "standalone" ? ie(_r.localRelayUrl ?? "") : null;
	}
	function aa(e) {
		if (!e || e.localRelayUrl !== ia() || e.localRevision !== j) return;
		let t = f2(te === e.localRevision ? G(k) : [], e.browsingRanges);
		tn(G(k), t) || $(k, t, !0), te = e.localRevision, e.resumeHint && $(pt, G(pt) === null ? e.resumeHint.nextUntil : Math.min(G(pt), e.resumeHint.nextUntil), !0);
	}
	function oa() {
		return te === j && ia() ? G(k) : [];
	}
	async function sa(e) {
		if (N) return null;
		let n = M, r = xi(o()), [a, s, c, l, u] = await ra(e);
		if (c !== s.localRevision || N || n !== M || !t() || i() !== e) return null;
		let d = Ee(a.relays, r);
		tn(G(O), d) || $(O, d, !0), tn(G(ee), s.ranges) || $(ee, s.ranges, !0), j !== null && j !== c && F(), j = c, u === ia() && aa(l);
		let f = f2(d, s.ranges);
		return {
			expectedLocalRevision: c,
			externalContinuity: f,
			browsingContinuity: f2(f, oa()),
			restoredRanges: [...s.ranges]
		};
	}
	async function ca(e) {
		return (await sa(e))?.externalContinuity ?? [];
	}
	async function la(e) {
		let n = M, r = await sa(e);
		if (!r) return null;
		let a = G(D) === null ? await da(e) : an(r.browsingContinuity, G(D));
		return !N && n === M && t() && i() === e && (w.visibleUntil = a), {
			...r,
			visibleUntil: a
		};
	}
	async function ua(e) {
		return f2(await ca(e), oa());
	}
	async function da(e) {
		return (await fe.get(e, rb))?.visibleUntil ?? null;
	}
	async function fa(e) {
		if (G(D) === null) return da(e);
		let t = G(D);
		return an(await ua(e), t);
	}
	async function pa(e) {
		let t = w.loadedPosts[0]?.createdAt;
		if (typeof t == "number") {
			let r = n(await ca(e)).find((e) => e.since <= t && e.until >= t)?.since;
			if (typeof r == "number") return r;
		}
		return Et?.pubkeyHex === e && typeof Et.visibleUntil == "number" ? Et.visibleUntil : I(e);
	}
	async function ma(e, n, r, s = [...di]) {
		let c = o(), l = M;
		return ge({
			ownerPubkeyHex: e,
			rxNostr: n,
			kinds: s,
			relayConfig: c,
			getRelayConfig: o,
			isActive: () => l === M && ci(r) && t() && i() === e && a() === n
		});
	}
	async function I(e, n = null) {
		let r = M, a = await fa(e);
		return !N && r === M && t() && i() === e && (n === null || n === pe) && (w.visibleUntil = a), a;
	}
	async function ha(e, n = null) {
		let r = (await T3.getForPubkey(e, { maxCount: 1 })).length > 0;
		return t() && i() === e && (n === null || n === pe) && (w.hasJumpCacheAnchors = r), r;
	}
	async function ga(e, n) {
		let r = M, a = Tt, o = () => !N && r === M && a === Tt && t() && i() === e;
		if (G(D) === null) {
			let t = await wr.getLatestVisibleChunk({
				pubkeyHex: e,
				visibleUntil: null,
				limit: g
			});
			if (!o()) return null;
			$(D, t.length ? Math.min(...t.map((e) => e.createdAt)) : null, !0);
		}
		let s = await fa(e);
		return o() && (w.visibleUntil = s), s;
	}
	async function _a(e, t) {
		if (typeof t == "number") return wr.countVisibleForPubkey(e, t);
		let n = ye;
		return n?.pubkeyHex === e && (await n.promise, w.totalCountKnown) || w.totalCountKnown ? w.totalCount : wr.countForPubkey(e);
	}
	function va(e, t) {
		return G(_n) || w.listingMode !== "contiguous" || w.sparseSource !== null || i() !== e || w.visibleUntil !== t.visibleUntil ? !1 : h6(m6(w.loadedPosts[w.loadedPosts.length - 1]), t.oldestCursor);
	}
	function ya(e, t) {
		return t.pubkeyHex === e && va(e, t) && ur(e) === t.revision;
	}
	function ba(e, t) {
		return Et === t && ya(e, t);
	}
	async function xa(e, n) {
		let r = Et;
		if (!r || !ya(e, r)) return null;
		let a = await I(e, n);
		if (!t() || i() !== e || n !== pe || !va(e, r)) return null;
		let [o, s] = await Promise.all([Promise.resolve(ur(e)), _a(e, a)]);
		return !va(e, r) || o !== r.revision || s !== r.totalVisibleCount ? null : r;
	}
	async function Sa(e, n, r, a, o) {
		if (si(), r.length === 0 || !t() || i() !== e || n !== pe || w.listingMode !== "contiguous" || w.sparseSource !== null) return !1;
		let s = await _a(e, a), c = w.visibleUntil, l = ur(e);
		if (l !== o || c !== a || !t() || i() !== e || n !== pe || w.listingMode !== "contiguous" || w.sparseSource !== null || w.loadedPosts[0]?.eventId !== r[0]?.eventId || w.loadedPosts[w.loadedPosts.length - 1]?.eventId !== r[r.length - 1]?.eventId) return !1;
		let u = m6(r[r.length - 1]);
		return u ? (Et = {
			pubkeyHex: e,
			visibleUntil: a,
			revision: l,
			totalVisibleCount: s,
			reachedVisibleCount: r.length,
			oldestCursor: u,
			latestEventId: r[0]?.eventId ?? null
		}, !0) : !1;
	}
	async function Ca() {
		si(), await ro({ forceWindowReplacement: !0 });
	}
	function wa(e, t = w.loadedPosts) {
		if (w.listingMode === "sparse" || w.hasJumpCacheAnchors) return !0;
		let n = t.length > 0 ? t[t.length - 1]?.createdAt ?? null : null;
		return typeof n == "number" ? e === null ? w.hasJumpCacheAnchors : n < e : !1;
	}
	function Ta({ count: e, known: t, status: n }) {
		typeof e == "number" && (w.totalCount = e), w.totalCountKnown = t, w.totalCountStatus = n;
	}
	function Ea() {
		P += 1, ye = null, Ta({
			known: w.totalCountKnown,
			status: w.totalCountKnown ? "ready" : "unknown"
		});
	}
	function eo(e, { force: n = !1 } = {}) {
		if (!t() || i() !== e || !n && ye?.pubkeyHex === e) return;
		let r = ++P;
		Ta({
			known: w.totalCountKnown,
			status: w.totalCountKnown ? "refreshing" : "loading"
		}), ye = {
			requestId: r,
			pubkeyHex: e,
			promise: wr.countForPubkey(e).then((n) => {
				r === P && t() && i() === e && Ta({
					count: n,
					known: !0,
					status: "ready"
				});
			}).catch(() => {
				r === P && t() && i() === e && Ta({
					known: w.totalCountKnown,
					status: "failed"
				});
			}).finally(() => {
				ye?.requestId === r && (ye = null);
			})
		};
	}
	function L({ force: e = !1 } = {}) {
		let n = i();
		n && t() && eo(n, { force: e });
	}
	async function to(e, n, r = null, a = null) {
		let o = typeof n == "number" && await wr.hasPostsBeforeCreatedAt(e, n);
		!t() || i() !== e || r !== null && r !== pe || a !== null && !ci(a) || (w.hasSavedPostsOutsideVisibleRange = o);
	}
	function no(e, t) {
		return e.length <= cn ? e : t === "older" ? e.slice(e.length - cn) : e.slice(0, cn);
	}
	function R(e, t, n) {
		return e6({
			currentPosts: e,
			olderPosts: t,
			anchorEventId: n,
			maxVisiblePosts: cn,
			keepAbove: g
		});
	}
	async function z(e, n = w.loadedPosts, r = null, a = {}) {
		let o = M, s = Tt;
		if (N || !t() || a.deferDuringOlderRelayFetch && G(mr)) return;
		if (n.length === 0) {
			t() && i() === e && (r === null || r === pe) && (w.hasOlderLocal = !1, w.hasNewerLocal = !1);
			return;
		}
		let c = m6(n[0]), l = m6(n[n.length - 1]), u = w.visibleUntil, d = w.sparseSource === "saved" && typeof u == "number" ? c ? wr.getSparseChunk({
			pubkeyHex: e,
			visibleUntil: u,
			cursor: c,
			direction: "newer",
			limit: 1
		}) : Promise.resolve([]) : c ? wr.getNewerVisibleChunk({
			pubkeyHex: e,
			visibleUntil: u,
			cursor: c,
			limit: 1
		}) : Promise.resolve([]), f = a.skipOlderCheck ? Promise.resolve([]) : w.sparseSource === "saved" && typeof u == "number" ? l ? wr.getSparseChunk({
			pubkeyHex: e,
			visibleUntil: u,
			cursor: l,
			direction: "older",
			limit: 1
		}) : Promise.resolve([]) : w.sparseSource === "jump" ? l ? wr.getOlderVisibleChunk({
			pubkeyHex: e,
			visibleUntil: null,
			cursor: l,
			limit: 1
		}) : Promise.resolve([]) : l ? wr.getOlderVisibleChunk({
			pubkeyHex: e,
			visibleUntil: u,
			cursor: l,
			limit: 1
		}) : Promise.resolve([]), [p, m] = await Promise.all([d, f]), h = n[0]?.eventId ?? null, g = n[n.length - 1]?.eventId ?? null, _ = w.loadedPosts, v = !N && t() && i() === e, y = r === null || r === pe, b = y ? r : null;
		if (_.length !== n.length || (_[0]?.eventId ?? null) !== h || (_[_.length - 1]?.eventId ?? null) !== g || u !== w.visibleUntil) return a.retried || !v ? void 0 : z(e, _, b, {
			...a,
			retried: !0
		});
		let x = v && y, S = a.deferDuringOlderRelayFetch && (G(mr) || s !== Tt);
		if (o !== M && !a.retried && v && !S) return z(e, w.loadedPosts, b, {
			...a,
			retried: !0
		});
		if (!y && !a.retried && v && !S) return z(e, w.loadedPosts, null, {
			...a,
			retried: !0
		});
		x && o === M && !S && (w.hasNewerLocal = p.length > 0, a.skipOlderCheck || (w.hasOlderLocal = m.length > 0, $(T, !0)));
	}
	async function ro({ forceTotalCount: e = !1, skipTotalCountRefresh: n = !1, skipOlderAvailabilityCheck: r = !1, awaitProgress: a = !1, awaitAvailability: o = !1, forceWindowReplacement: s = !1 } = {}) {
		si();
		let c = i();
		if (!c) {
			$(st, null), _i();
			return;
		}
		let l = ++pe, u = await I(c, l), d = ur(c), p = await wr.getLatestVisibleChunk({
			pubkeyHex: c,
			limit: g,
			visibleUntil: u
		}), m = () => li(c, l), h = f?.(p, m), _ = h && await h.catch(() => void 0);
		if (!m()) return;
		(function(e) {
			$(st, E6(e), !0);
		})(c), w.listingMode = "contiguous", w.sparseSource = null, _?.(), s ? w.loadedPosts = [...d2(w.loadedPosts, p)] : ii(p), w.hasNewerLocal = !1, $(T, !1);
		let v = p.length > 0 ? Math.min(...p.map((e) => e.createdAt)) : null, y = G(D) !== v;
		$(D, v, !0);
		let b = M, x = y ? fa(c).catch(() => void 0) : null;
		if (!await pi(c, () => li(c, l), () => w.loadedPosts.length > 0)) return;
		if (y) {
			let e = M === b && x ? await x : void 0;
			if (!li(c, l)) return;
			if (e !== void 0 && M === b && !N) u = e, w.visibleUntil = e;
			else if (u = await I(c, l), !li(c, l)) return;
		}
		n || L({ force: e }), ha(c, l).catch(() => {});
		let S = Sa(c, l, p, u, d), C = !1;
		a ? C = await S.catch(() => (si(), !1)) : S.catch(() => {
			si();
		});
		let E = r && C && Et !== null;
		r && !E ? w.hasOlderLocal = !1 : E && Et && (w.hasOlderLocal = Et.totalVisibleCount > Et.reachedVisibleCount, $(T, !0));
		let O = to(c, u, l).catch(() => {}), ee = z(c, p, l, { skipOlderCheck: E }).then(() => {
			t() && i() === c && l === pe && _o(c, p);
		}).catch(() => {
			i() === c && l === pe && $(T, !0);
		});
		tt = ee, o && await Promise.all([O, ee]);
	}
	async function io({ skipTotalCountRefresh: e = !1, includeNewer: n = !1 } = {}) {
		si();
		let r = i(), a = w.loadedPosts;
		if (!r || a.length === 0) {
			await ro({ skipTotalCountRefresh: e });
			return;
		}
		let o = a[0], s = m6(o);
		if (!s) {
			await ro({ skipTotalCountRefresh: e });
			return;
		}
		let c = ++pe, l = ur(r), u = await I(r), d = a[a.length - 1]?.createdAt, f = w.listingMode === "sparse" || typeof u == "number" && typeof d == "number" && d < u, p = f ? null : u, m = n ? Math.min(g, Math.max(0, cn - a.length)) : 0, [h, _, v] = await Promise.all([
			oi(r, [o]),
			a.length > 1 ? wr.getOlderVisibleChunk({
				pubkeyHex: r,
				visibleUntil: p,
				cursor: s,
				limit: a.length - 1
			}) : Promise.resolve([]),
			m > 0 ? wr.getNewerVisibleChunk({
				pubkeyHex: r,
				visibleUntil: u,
				cursor: s,
				limit: m
			}) : Promise.resolve([])
		]);
		if (!t() || c !== pe) return;
		let y = h.filter((e) => p === null || e.createdAt >= p), b = [
			...v,
			...y,
			..._
		];
		b.length === 0 ? await ro({ skipTotalCountRefresh: e }) : (ii(b), await pi(r, () => li(r, c), () => w.loadedPosts.length > 0) && (e || L(), m > 0 && !f && v.length < m && (await Sa(r, c, b, u, l), !li(r, c)) || await z(r, b, c)));
	}
	function B(e, t) {
		return !!e && (!t || e.requestedAt > t.savedAt);
	}
	async function ao(e, n) {
		if (si(), B(n, e)) {
			c(), await ro();
			return;
		}
		let r = i(), a = w.loadedPosts, o = m6(a[0]), s = m6(a[a.length - 1]);
		if (!r || !t() || a.length === 0) return;
		let l = ++pe, u = await I(r), [d, f] = await Promise.all([o ? wr.getNewerVisibleChunk({
			pubkeyHex: r,
			visibleUntil: u,
			cursor: o,
			limit: 1
		}) : Promise.resolve([]), s ? wr.getOlderVisibleChunk({
			pubkeyHex: r,
			visibleUntil: u,
			cursor: s,
			limit: 1
		}) : Promise.resolve([])]);
		t() && l === pe && (w.hasNewerLocal = d.length > 0, w.hasOlderLocal = f.length > 0, await pi(r, () => li(r, l), () => w.loadedPosts.length > 0) && (L(), await z(r, w.loadedPosts, l), li(r, l) && _o(r, w.loadedPosts)));
	}
	async function oo(e) {
		si();
		let n = i();
		if (!n || !t()) return !1;
		let r = ++pe, a = await I(n), o = await wr.getVisibleChunkAroundEventId({
			pubkeyHex: n,
			visibleUntil: a,
			eventId: e.anchor.eventId,
			limit: cn,
			keepAbove: g
		});
		if (!t() || r !== pe) return !1;
		if (o.length === 0) return c(), await ro(), !1;
		let s = () => li(n, r), l = f?.(o, s), u = l && await l.catch(() => void 0);
		return !s() || (u?.(), ii(o), !await pi(n, () => li(n, r), () => w.loadedPosts.length > 0)) || (L(), await z(n, o, r), !li(n, r)) ? !1 : (_o(n, o), !0);
	}
	async function so(e = {}) {
		let t = w.loadedPosts, n = e.metrics;
		n && (n.loadedPostsBeforeLength = t.length, n.loadedPostsAfterLength = t.length, n.olderPostsLength = 0, n.visibleOldestBefore = t.length > 0 ? t[t.length - 1]?.createdAt ?? null : null, n.visibleOldestAfter = t.length > 0 ? t[t.length - 1]?.createdAt ?? null : null, n.didTrimForOlderAppend = !1, n.didDeferOlderPosts = !1, n.maxVisiblePosts = cn);
		let r = i(), a = m6(w.loadedPosts[w.loadedPosts.length - 1]);
		if (!r || !a) return await ro(), n && (n.loadedPostsAfterLength = w.loadedPosts.length, n.olderPostsLength = w.loadedPosts.length, n.visibleOldestAfter = w.loadedPosts.length > 0 ? w.loadedPosts[w.loadedPosts.length - 1]?.createdAt ?? null : null), w.loadedPosts.length > 0;
		let o = e.useContiguousProgress !== !1 && Et !== null, s = e.preserveContiguousProgressAfterDatabaseChange ? Et : null, c = ++pe, l = o ? await xa(r, c) : null;
		if (o && !l) return await Ca(), n && (n.loadedPostsAfterLength = w.loadedPosts.length, n.visibleOldestAfter = w.loadedPosts.length > 0 ? w.loadedPosts[w.loadedPosts.length - 1]?.createdAt ?? null : null), !1;
		let u = l?.visibleUntil ?? await I(r, c), d = l ? Math.max(0, l.totalVisibleCount - l.reachedVisibleCount) : g;
		if (l && d === 0) return w.hasOlderLocal = !1, n && (n.loadedPostsAfterLength = w.loadedPosts.length, n.visibleOldestAfter = w.loadedPosts.length > 0 ? w.loadedPosts[w.loadedPosts.length - 1]?.createdAt ?? null : null), await z(r, w.loadedPosts, c, { skipOlderCheck: !0 }), !1;
		let p = Math.min(g, d), m = await wr.getOlderVisibleChunk({
			pubkeyHex: r,
			visibleUntil: u,
			cursor: a,
			limit: p
		}), h = () => li(r, c) && w.loadedPosts === t, _ = f?.(m, h), v = _ && await _.catch(() => void 0);
		if (n && (n.olderPostsLength = m.length), !h()) return !1;
		let y = l && ba(r, l) ? l : null;
		if (l && !y) return await Ca(), !1;
		if (m.length === 0) return l ? await Ca() : w.hasOlderLocal = !1, n && (n.loadedPostsAfterLength = w.loadedPosts.length, n.visibleOldestAfter = w.loadedPosts.length > 0 ? w.loadedPosts[w.loadedPosts.length - 1]?.createdAt ?? null : null), !1;
		let b = e.autoLoadViewportCommit ? e.autoLoadViewportCommit.captureAnchorEventId() : null;
		if (e.autoLoadViewportCommit && !b) return !1;
		let x = e.relayFetchViewportCommit?.captureAnchorEventId(), S = R(t, m, b ?? x ?? e.anchorEventId), C = e.reason === "normal-older-reveal" ? function(e, t) {
			let n = new Set(e.map((e) => e.eventId));
			return t.filter((e) => !n.has(e.eventId));
		}(t, S.posts) : [];
		if (e.autoLoadViewportCommit && (!b || !S.posts.some((e) => e.eventId === b) || C.length === 0) || e.autoLoadViewportCommit && !e.autoLoadViewportCommit.canCommitWindowChange("older", t, S.posts) || !h()) return !1;
		v?.(), w.loadedPosts = S.posts, C.length > 0 && dn.scheduleOlderRevealRepair(C), S.didDeferOlderPosts && (w.hasOlderLocal = !0), S.didTrimForOlderAppend && (w.hasNewerLocal = !0);
		let T = C.length;
		y ? Et = {
			...y,
			reachedVisibleCount: Math.min(y.totalVisibleCount, y.reachedVisibleCount + T),
			oldestCursor: m6(S.posts[S.posts.length - 1]) ?? y.oldestCursor
		} : !o && s && ur(r) === s.revision && (h6(a, s.oldestCursor) ? Et = {
			...s,
			reachedVisibleCount: Math.min(s.totalVisibleCount, s.reachedVisibleCount + T),
			oldestCursor: m6(S.posts[S.posts.length - 1]) ?? s.oldestCursor
		} : si());
		let E = o && y !== null && Et !== null, D = !!Et && Et.reachedVisibleCount >= Et.totalVisibleCount;
		return E && Et && (w.hasOlderLocal = Et.totalVisibleCount > Et.reachedVisibleCount), n && (n.loadedPostsAfterLength = S.posts.length, n.visibleOldestAfter = S.posts.length > 0 ? S.posts[S.posts.length - 1]?.createdAt ?? null : null, n.didTrimForOlderAppend = S.didTrimForOlderAppend, n.didDeferOlderPosts = S.didDeferOlderPosts), e.autoLoadViewportCommit?.onCommitted(), e.relayFetchViewportCommit?.onCommitted(), E ? (S.didTrimForOlderAppend || !w.hasNewerLocal && S.posts[0]?.eventId === Et?.latestEventId || z(r, S.posts, c, { skipOlderCheck: !0 }).catch(() => void 0), !0) : (await z(r, S.posts, c, { skipOlderCheck: o && D }), !0);
	}
	async function co(e, t, n = {}) {
		si();
		let r = w.loadedPosts, i = m6(r[r.length - 1]);
		if (!i) return !1;
		let a = await wr.getOlderVisibleChunk({
			pubkeyHex: e,
			visibleUntil: null,
			cursor: i,
			limit: g
		});
		if (!ui(e, t, r)) return !1;
		if (a.length === 0) return w.hasOlderLocal = !1, !1;
		let o = R(r, a, n.relayFetchViewportCommit?.captureAnchorEventId() ?? n.anchorEventId);
		return w.loadedPosts = o.posts, n.relayFetchViewportCommit && o.didTrimForOlderAppend && (w.hasNewerLocal = !0), n.relayFetchViewportCommit?.onCommitted(), await z(e, o.posts, t), o.didDeferOlderPosts && (w.hasOlderLocal = !0), !0;
	}
	async function V(e, t, n = {}) {
		si();
		let r = w.loadedPosts;
		if (typeof w.visibleUntil != "number") return !1;
		let i = m6(r[r.length - 1]);
		if (!i) return !1;
		let a = await wr.getSparseChunk({
			pubkeyHex: e,
			visibleUntil: w.visibleUntil,
			cursor: i,
			direction: "older",
			limit: g
		});
		if (!ui(e, t, r)) return !1;
		if (a.length === 0) return w.hasOlderLocal = !1, !1;
		let o = R(r, a, n.relayFetchViewportCommit?.captureAnchorEventId() ?? n.anchorEventId);
		return w.loadedPosts = o.posts, n.relayFetchViewportCommit && o.didTrimForOlderAppend && (w.hasNewerLocal = !0), n.relayFetchViewportCommit?.onCommitted(), await z(e, o.posts, t), o.didDeferOlderPosts && (w.hasOlderLocal = !0), !0;
	}
	async function H(e) {
		let n = i(), r = m6(w.loadedPosts[0]);
		if (!n || !r) return !1;
		let a = ++pe, o = Et, s = o ? await xa(n, a) : null;
		if (o && !s) return await Ca(), !1;
		let c = s?.visibleUntil ?? await I(n, a), l = await wr.getNewerVisibleChunk({
			pubkeyHex: n,
			visibleUntil: c,
			cursor: r,
			limit: g
		}), u = w.loadedPosts, d = () => li(n, a) && w.loadedPosts === u, p = f?.(l, d), m = p && await p.catch(() => void 0);
		if (!d()) return !1;
		if (l.length === 0) return w.hasNewerLocal = !1, !1;
		if (s && !ba(n, s)) return await Ca(), !1;
		let h = e?.captureAnchorEventId();
		if (e && !h) return !1;
		let _ = w.loadedPosts, v = no([...l, ..._], "newer");
		if (e && !v.some((e) => e.eventId === h) || e && !e.canCommitWindowChange("newer", _, v) || !d()) return !1;
		m?.(), w.loadedPosts = v;
		let y = Math.max(0, _.length + l.length - v.length);
		return s && (Et = {
			...s,
			reachedVisibleCount: Math.max(0, s.reachedVisibleCount - y),
			oldestCursor: m6(v[v.length - 1]) ?? s.oldestCursor
		}), y > 0 ? w.hasOlderLocal = !0 : s && Et && (w.hasOlderLocal = Et.totalVisibleCount > Et.reachedVisibleCount), e?.onCommitted(), s && v[0]?.eventId === s.latestEventId ? w.hasNewerLocal = !1 : await z(n, v, a, { skipOlderCheck: y > 0 || s !== null }), !(!t() || a !== pe);
	}
	async function lo() {
		si();
		let e = i(), n = a();
		if (!e || !n) return;
		Er();
		let r = ++Tt, s = ri("bootstrap"), c = ei("syncing", s ? 2 : 1, !0);
		s && s.promise.then((e) => ti(c, !!e, e?.changed ?? !1));
		let u = ++xt;
		$(bt, !0);
		let d = !1, f = !1;
		try {
			let a = await I(e);
			if (!ci(r) || !t() || i() !== e) return;
			let s = await ma(e, n, r);
			if (!s.isActive()) return;
			let c = de.fetchLatest(n, {
				pubkeyHex: e,
				relayConfig: o(),
				reason: "bootstrap",
				limit: 150,
				timeoutMs: mt
			});
			lt = c;
			let u = await c.promise, p = {
				insertedCount: 0,
				updatedCount: 0,
				unchangedCount: 0,
				appliedDeletionCount: 0
			};
			if (!ci(r) || lt !== c || (lt = null, !s.isActive() || u.status === "cancelled")) return;
			if (u.events.length > 0 || u.relayFetchCoverage?.length) {
				let e = await S(u, s);
				if (e.applied === !1 || !s.isActive()) return;
				p = e;
				let t = E3(u.events);
				t.length > 0 && await l(t);
			}
			if (!ci(r) || !t()) return;
			let m = await ga(e, u);
			if (!ci(r) || !t()) return;
			let h = m !== a;
			Ei(u), await ni(async () => {
				s.isActive() && (w.searchQuery ? await mn(w.searchPage, w.searchQuery) : w.loadedPosts.length === 0 || !w.hasNewerLocal && (!G(k).length || w.loadedPosts.length <= g) ? await ro({ forceTotalCount: p.insertedCount + p.updatedCount > 0 }) : (L({ force: p.insertedCount + p.updatedCount > 0 }), await z(e)));
			}), d = u.status === "success" && s.isActive(), f = p.insertedCount + p.updatedCount > 0 || h;
		} finally {
			u === xt && $(bt, !1), ti(c, d, f);
		}
	}
	function uo(e, t) {
		return t === null ? e.at(-1) : e.find((e) => e.since <= t && e.until >= t) ?? e.filter((e) => e.until < t).at(-1) ?? e.at(-1);
	}
	function po() {
		if (oe === null || se === void 0 && lt === null) return !1;
		let e = uo(G(re), G(D));
		return e !== void 0 && G(ee).some((t) => t.since <= e.until && t.until >= e.until) && (se === void 0 || e.until + 1 > se);
	}
	async function ho() {
		let e = i(), n = a();
		if (!e || !n) return;
		Er();
		let r = ++Tt;
		oe = r;
		let s = ri("dialog-open-refresh"), c = ei("syncing", s ? 2 : 1, !0);
		s && s.promise.then((e) => ti(c, !!e, e?.changed ?? !1));
		let d = ++xt;
		$(bt, !0);
		let f = !1, p = !1;
		try {
			w.lastDialogOpenRefreshAt = Date.now();
			let s = Math.floor(w.lastDialogOpenRefreshAt / 1e3), c = M, d = o(), m = () => !N && c === M && ci(r) && t() && i() === e && a() === n, h = await la(e);
			if (!m() || !h) return;
			let _ = h.expectedLocalRevision, v = h.visibleUntil, y = h.externalContinuity, b = h.restoredRanges, x = G(D), S = uo(y, x), C = S && G(ee).some((e) => e.since <= S.until && e.until >= S.until), T = S ? Math.min(S.until, s) + +!!C : void 0;
			if (se = T, !m()) return;
			if (T !== void 0 && T > s) {
				f = !0, oe = null;
				return;
			}
			let E = s, te = s + 1, j = !1, ne, re = {
				insertedCount: 0,
				updatedCount: 0
			};
			for (;;) {
				let t = u.runAuthored(n, {
					ownerPubkeyHex: e,
					relayConfig: d,
					getRelayConfig: o,
					isActive: m,
					expectedLocalRevision: _,
					reason: j ? "dialog-open-catchup" : "dialog-open-refresh",
					...T === void 0 ? {} : { since: T },
					until: E,
					limit: j ? 150 : 30,
					timeoutMs: A,
					onSavedSelfPosts: l
				});
				lt = t;
				let r = await t.promise;
				if (!m() || lt !== t) return;
				if (lt = null, ne = r.fetchResult, ne.status === "cancelled") {
					oe = null;
					return;
				}
				if (re.insertedCount += r.upsertSummary.insertedCount, re.updatedCount += r.upsertSummary.updatedCount, T === void 0) break;
				let i = await ca(e);
				if (!m()) return;
				let a = i.find((e) => e.since <= s && e.until >= s)?.since ?? s + 1;
				if (a <= T || j && a >= te) break;
				te = a, E = Math.min(s, te - 1), j = !0;
			}
			let ie = await ga(e, ne);
			if (!ci(r) || !t()) return;
			let ae = x === null ? ie : an(f2(G(O), b), x), ce = x2({
				insertedCount: re.insertedCount,
				updatedCount: re.updatedCount,
				previousVisibleUntil: v,
				nextVisibleUntil: ae,
				searchQuery: w.searchQuery,
				loadedPostsLength: w.loadedPosts.length,
				hasNewerLocal: w.hasNewerLocal
			});
			if (ta(ne), await ni(async () => {
				if (m()) {
					if (G(k).length && (w.loadedPosts.length > g || w.hasNewerLocal)) si(), L({ force: ce.didMateriallyChange }), await z(e);
					else if (ce.applyAction === "reload-search-page") await mn(w.searchPage, w.searchQuery);
					else if (ce.applyAction === "load-latest-visible-posts") {
						let e = ce.didMateriallyChange && !ce.didVisibleMateriallyChange;
						await ro({
							forceTotalCount: ce.didMateriallyChange,
							skipOlderAvailabilityCheck: e,
							awaitProgress: e,
							awaitAvailability: !0
						});
					} else ce.applyAction === "refresh-count-and-availability" && (ce.didMateriallyChange ? await ro({
						forceTotalCount: ce.didMateriallyChange,
						skipOlderAvailabilityCheck: !ce.didVisibleMateriallyChange,
						awaitProgress: !ce.didVisibleMateriallyChange,
						awaitAvailability: !0
					}) : (si(), L({ force: ce.didMateriallyChange }), await z(e)));
				}
			}), !m()) return;
			f = ne.status === "success", p = ce.didMateriallyChange, oe = null;
		} finally {
			d === xt && $(bt, !1), ti(c, f, p);
		}
	}
	function go() {
		return typeof w.lastDialogOpenRefreshAt != "number" || Date.now() - w.lastDialogOpenRefreshAt >= ft;
	}
	function _o(e, n) {
		if ($(Te, !1), Ce || !t() || i() !== e || !a()) return;
		if (Ce = !0, n.length === 0) {
			lo();
			return;
		}
		let r = G(re).at(-1)?.until, o = G(D), s = r !== void 0 && n.some((e) => e.createdAt > r) || o !== null && !G(re).some((e) => e.since <= o && e.until >= o);
		if (we || s || go()) we = !1, ho();
		else {
			let e = ri("dialog-open-refresh");
			if (e) {
				let t = ei("syncing", 1, !0);
				e.promise.then((e) => ti(t, !!e, e?.changed ?? !1));
			}
		}
	}
	async function vo() {
		if (!G(_n) || !G(ar)) return !1;
		let e = w.searchPage + 1;
		return pn(e, w.searchQuery);
	}
	async function yo(e) {
		if (G(_n)) return vo();
		if (w.sparseSource === "saved") {
			let e = i();
			return e ? V(e, ++pe, { reason: "normal-older-reveal" }) : !1;
		}
		if (w.sparseSource === "jump") {
			let e = i();
			return e ? co(e, ++pe, { reason: "normal-older-reveal" }) : !1;
		}
		return so({
			reason: "normal-older-reveal",
			autoLoadViewportCommit: e
		});
	}
	async function bo() {
		si();
		let e = i(), t = w.loadedPosts, n = m6(t[0]);
		if (!e || !n || typeof w.visibleUntil != "number") return !1;
		let r = ++pe, a = await wr.getSparseChunk({
			pubkeyHex: e,
			visibleUntil: w.visibleUntil,
			cursor: n,
			direction: "newer",
			limit: g
		});
		if (!ui(e, r, t)) return !1;
		if (a.length === 0) return w.hasNewerLocal = !1, !1;
		let o = no([...a, ...t], "newer");
		return w.loadedPosts = o, await z(e, o, r), !0;
	}
	async function U() {
		if (si(), i()) {
			if (w.searchQuery) await mn(w.searchPage, w.searchQuery);
			else if (w.sparseSource === "saved") {
				let e = i();
				if (!e) return;
				let t = await I(e);
				L({ force: !0 }), await z(e), await to(e, t);
			} else await ro({ forceTotalCount: !0 });
		}
	}
	function W(e) {
		let n = i(), r = E6(n);
		if (!n || !r) return;
		let o = ++at, s = M;
		$(it, "loading"), tt = Promise.resolve(), $(Te, To(() => !Ce && !!a() && (we || go() || ai.isConfigured(n))), !0), e().then(() => {
			if (t() && i() === n && rt === r && o === at) {
				if (M !== s && w.loadedPosts.length === 0) {
					W(e);
					return;
				}
				$(it, "ready");
			}
		}).catch(() => {
			t() && i() === n && rt === r && o === at && $(it, "failed");
		}).then(() => tt).then(() => {
			o === at && $(Te, !1);
		});
	}
	return ts(() => {
		let e = wn(o()), n = i(), r = a(), s = ia();
		if ((e !== ce || n !== le || r !== ue) && (ce = e, le = n, ue = r, M += 1, To(() => {
			Er(), vn(), wi(), w.syncStatus === "syncing" && (w.syncStatus = "idle");
		})), !t() || !n) return;
		let c = M, l = xi(o()), u = rr(async () => await ra(n)).subscribe({
			next: async ([e, r, a, o, u]) => {
				if (a !== r.localRevision || j !== null && a < j || N || c !== M || !t() || i() !== n || u !== s || u !== ia()) return;
				let d = Ee(e.relays, l);
				if (tn(G(O), d) || $(O, d, !0), tn(G(ee), r.ranges) || $(ee, r.ranges, !0), j !== null && j !== a && F(), j = a, aa(o), po() && ho(), G(D) === null) return;
				let f = an(G(ae), G(D));
				f !== w.visibleUntil && (w.visibleUntil = f, si(), me && z(n, w.loadedPosts, null, { deferDuringOlderRelayFetch: !0 }));
			},
			error: () => {}
		});
		return () => u.unsubscribe();
	}), ts(() => {
		let e = E6(i());
		e !== ot && (ot = e, fi(), F(), $(st, null), ct = e, Er(), vn(), wi(), _i(), yn(), mi(), ln(), dn.resetOlderRevealRepairContext(), Ce = !1, we = !1, nt = !1, rt = null, at += 1, $(it, "idle"));
	}), ts(() => {
		let e = a();
		e !== nn && (nn = e, dn.resetOlderRevealRepairContext());
	}), ts(() => {
		yi();
	}), ts(() => {
		bi();
	}), ts(() => {
		r() || To(Ti);
	}), ts(() => {
		let e = _r.localRelayUrl, n = a();
		if (!t()) return;
		To(() => {
			let t = ai.getSessionGeneration();
			(e !== _t || n !== vt || t !== yt) && F(), _t = e, vt = n, yt = t, $(ne, t, !0);
		});
		let o = ai.onSessionInvalidated(() => {
			let r = te !== null || ut !== null;
			F(), $(ne, ai.getSessionGeneration(), !0), yt = G(ne);
			let o = i(), s = M, c = () => !N && t() && M === s && i() === o && a() === n && _r.localRelayUrl === e;
			r && c() && o && I(o).then(() => {
				if (c()) return z(o);
			}).catch(() => void 0);
		});
		return () => {
			o(), To(() => {
				dt++, ut?.cancel(), ut = null, $(gt, !1), r() || F();
			});
		};
	}), ts(() => {
		if (t()) return () => {
			Er();
		};
	}), ts(() => () => {
		dn.dispose();
	}), ts(() => {
		if (!t()) mi();
		else return hi(), () => {
			mi();
		};
	}), ts(() => {
		if (!t()) return;
		let e = w.searchInput.trim();
		e !== w.searchQuery && $(Se, "loading");
		let n = setTimeout(() => {
			w.searchQuery = e;
		}, _);
		return () => {
			clearTimeout(n);
		};
	}), ts(() => {
		if (!t() || G(_n)) return;
		let e = E6(i()) ?? "";
		if (nt && rt === e) return;
		if (nt = !0, rt = e, ct === e) {
			ct = null, W(ro);
			return;
		}
		let n = function() {
			let e = s();
			return !e || e.mode !== "normal" || e.pubkeyHex !== i() ? null : e;
		}(), r = cr(i());
		B(r, n) ? (we = !0, c(), W(ro)) : function(e) {
			return G(_n) || w.loadedPosts.length === 0 || !e ? !1 : w.loadedPosts.some((t) => t.eventId === e.anchor.eventId);
		}(n) ? W(() => ao(n, r)) : W(n ? () => oo(n) : ro);
	}), ts(() => {
		t() || fi();
	}), ts(() => {
		if (!t() || !G(he) || G(_e) !== E6(i())) return;
		let e = G(Tn);
		if (e.length === 0 || !et.canUsePersistentCache()) return;
		let n = er(e);
		if (n.length === 0) return;
		let r = [...n].sort().join("\0");
		r !== ve && (ve = r, Promise.resolve(et.prefetchCachedMediaDescriptors(n)).catch(() => {}));
	}), es(() => {
		N = !0, F(), M += 1, Er(), vn(), pe += 1, be += 1, at += 1, T4.clearCache?.(), $(it, "idle"), $(_e, null), $(he, !1);
	}), ts(() => {
		if (t()) {
			if (!w.searchQuery) {
				let e = rn !== "";
				if (fi(), be += 1, $(xe, !1), $(Se, "idle"), T4.clearCache?.(), rn = "", on = !1, w.searchPage !== 1) {
					if (w.searchPage = 1, e) {
						let e = i();
						e && pi(e, () => li(e, pe), () => w.loadedPosts.length > 0);
					}
					return;
				}
				if (w.searchPosts = [], w.searchTotalCount = 0, w.searchTotalCountKnown = !1, w.searchHasNext = !1, e) {
					let e = i();
					e && pi(e, () => li(e, pe), () => w.loadedPosts.length > 0);
				}
			} else if (w.searchQuery !== rn) fi(), rn === "" && w.searchPosts.length === 0 && (w.searchPosts = w.loadedPosts), rn = w.searchQuery, w.searchPage = 1, on = !0, pn(1, w.searchQuery);
			else if (rn = w.searchQuery, !on) {
				on = !0;
				let e = i(), t = w.searchQuery, n = ++be, r = w.searchPosts.length > 0;
				e && r && pi(e, () => fn(n, t, e), () => w.searchPosts.length > 0), mn(w.searchPage, t, n);
			}
		}
	}), {
		state: w,
		get isSearchMode() {
			return G(_n);
		},
		get posts() {
			return G(Tn);
		},
		get displayTotalCount() {
			return G(En);
		},
		get displayTotalCountKnown() {
			return G(_n) ? w.searchTotalCountKnown : w.totalCountKnown;
		},
		get displayTotalCountStatus() {
			return G(_n) ? w.searchTotalCountKnown ? "ready" : G(Se) === "failed" ? "failed" : "loading" : w.totalCountStatus;
		},
		get canLoadOlder() {
			return G(or);
		},
		get canLoadNewer() {
			return G(sr);
		},
		get canReturnToLatest() {
			return G(lr);
		},
		get canJumpToOldest() {
			return G(fr);
		},
		get canFetchOlderFromRelays() {
			return G(pr);
		},
		get isFetchingOlderFromRelays() {
			return G(mr);
		},
		get isFetchingFromRelays() {
			return G(hr);
		},
		get isRefetchingAroundCurrentView() {
			return G(Cn);
		},
		get showLocalExhaustedState() {
			return G(gr);
		},
		get isOlderLocalAvailabilityKnown() {
			return G(T);
		},
		get showSavedPostsBoundary() {
			return G(vr);
		},
		get isShowingSavedOlderPosts() {
			return w.listingMode === "sparse" && w.sparseSource === "saved";
		},
		get latestOlderBackfillUiResult() {
			return w.latestOlderBackfillUiResult;
		},
		get syncStatus() {
			return w.syncStatus;
		},
		get syncStatusMessageKey() {
			return G(br);
		},
		get showStatusLoader() {
			return G(Cr);
		},
		get isSearchPageLoading() {
			return G(xe);
		},
		get searchResultStatus() {
			return G(Se);
		},
		get initialLocalLoadStatus() {
			return G(it);
		},
		get canRefetchAroundCurrentView() {
			return G(yr);
		},
		get currentViewRefetchStatusMessageKey() {
			return w.currentViewRefetchMessageKey;
		},
		get currentViewRefetchStatusMessageValues() {
			return G(Tr);
		},
		prepareForClose: function() {
			F(), M += 1;
			let e = Ci();
			return Er(), vn(), wi(), Ea(), T4.clearCache?.(), dn.resetOlderRevealRepairContext(), e;
		},
		suspend: function() {
			M++, Er(), vn(), wi(), Ea(), at++, G(it) === "loading" && ($(it, "idle"), nt = !1), w.syncStatus = "idle", yn(), mi(), dn.resetOlderRevealRepairContext();
		},
		loadOlder: async function(e) {
			if (!G(_n) && G(k).length) {
				let n = !1, r = i();
				return await ni(async () => {
					!N && t() && i() === r && (n = await yo(e));
				}), n;
			}
			return yo(e);
		},
		loadNewer: async function(e) {
			return G(_n) ? Promise.resolve(!G(_n) || !G(tr) ? !1 : (--w.searchPage, !0)) : w.sparseSource === "saved" ? bo() : H(e);
		},
		returnToLatest: async function() {
			return G(_n) ? Promise.resolve(!G(_n) || !G(nr) ? !1 : (w.searchPage = 1, !0)) : (await ro(), !0);
		},
		showSavedSelfPosts: async function(e) {
			let n = i();
			for (let r = 0; r < ib; r += 1) {
				if (r > 0 || G(lr)) {
					let a = w.loadedPosts, o = m6(a[0]);
					if (!n || !o || w.listingMode !== "contiguous") return;
					let s = await wr.getNewerVisibleChunk({
						pubkeyHex: n,
						visibleUntil: w.visibleUntil,
						cursor: o,
						limit: e.length + 1
					});
					if (N || !t() || G(_n) || i() !== n) return;
					if (w.loadedPosts !== a) continue;
					if (r > 0 && s.length === 0 || s.some((t) => !e.includes(t.eventId))) return;
				}
				await ro();
			}
		},
		showSavedOlderPosts: async function() {
			let e = i();
			if (!e) return !1;
			let n = await pa(e);
			if (typeof n != "number") return !1;
			let r = ++pe, a = await wr.getSparseChunk({
				pubkeyHex: e,
				visibleUntil: n,
				direction: "latest",
				limit: g
			});
			return !t() || i() !== e || r !== pe ? !1 : a.length === 0 ? (w.hasSavedPostsOutsideVisibleRange = !1, !1) : (w.listingMode = "sparse", w.sparseSource = "saved", ii(a), L(), await z(e, a, r), await to(e, n, r), !0);
		},
		jumpToOldest: async function() {
			if (G(_n) || !G(fr)) return !1;
			if (w.listingMode === "sparse") {
				si();
				let e = i();
				if (!e) return !1;
				let n = ++pe, r = await wr.getOldestVisibleChunk({
					pubkeyHex: e,
					visibleUntil: w.visibleUntil,
					limit: g,
					query: { contiguous: !1 }
				});
				return !t() || n !== pe || r.length === 0 ? !1 : (L(), w.loadedPosts = r, ln(), w.hasOlderLocal = !1, await z(e, r, n, { skipOlderCheck: !0 }), !0);
			}
			si();
			let e = i();
			if (!e) return !1;
			let n = ++pe, r = await I(e, n), a = await wr.getOldestVisibleChunk({
				pubkeyHex: e,
				visibleUntil: r,
				limit: g
			});
			return !t() || n !== pe ? !1 : a.length === 0 ? (L(), w.loadedPosts = [], w.hasOlderLocal = !1, w.hasNewerLocal = !1, !1) : (L(), w.listingMode = "contiguous", w.sparseSource = null, w.loadedPosts = a, ln(), w.hasOlderLocal = !1, await z(e, a, n, { skipOlderCheck: !0 }), !0);
		},
		jumpToCreatedAt: hn,
		jumpToEventId: gn,
		fetchOlderFromRelays: async function(e = {}) {
			let n = i(), r = a();
			if (!t() || !n || !G(pr)) return !1;
			let s = !!r && !G(bt) && !sn.exhausted, c = !G(gt) && G(ht) && ai.isConfigured(n);
			if (!s && !c) return !1;
			let l = ei("older-syncing", Number(s) + Number(c)), u = s ? ++Tt : Tt, d = M, f = wn(o()), p = () => !N && d === M && ci(u) && t() && i() === n && a() === r && wn(o()) === f, m = c ? ri("older-backfill", { until: G(pt) ?? Math.floor(Date.now() / 1e3) }, e) : null;
			if (c && (m?.promise ?? Promise.resolve(null)).then((e) => ti(l, !!e, e?.changed ?? !1)), s && r) {
				let t = ++xt;
				$(bt, !0);
				let i = !0;
				un(n, r, u, p, e, (e) => {
					i = e;
				}).then((e) => ti(l, i && p(), e)).catch(() => ti(l, !1, !1)).finally(() => {
					t === xt && $(bt, !1);
				});
			}
			return l.promise;
		},
		refetchAroundCurrentView: xn,
		resetSearchState: gi,
		refreshAfterLocalImport: async function(e) {
			let n = i();
			if (!n || !t()) return;
			let r = M;
			if (e?.localRevision !== void 0 && await ir.getLocalRevision(n) !== e.localRevision || N || r !== M || i() !== n || !t() || (e?.restoredRangeChanged && await ua(n), N || r !== M || i() !== n || !t())) return;
			let a = e?.restoredRangeChanged === !0 && po();
			if (a && (Er(), w.syncStatus = "idle"), wi(), e?.restoredRangeChanged && e.insertedPostCount + e.updatedPostCount + e.appliedDeletionPostCount === 0 ? (await I(n), await z(n)) : await U(), e?.localRevision !== void 0 && await ir.getLocalRevision(n) !== e.localRevision) return;
			let o = w.loadedPosts[0]?.createdAt, s = o === void 0 ? void 0 : G(re).find((e) => e.since <= o && e.until >= o), c = !G(_n) && w.listingMode === "contiguous" && o !== void 0 && G(D) !== null && (!s || s.since > G(D));
			e?.restoredRangeChanged && (a || c && oe === null) && !N && r === M && i() === n && t() && ho();
		},
		refreshAfterRelayScan: async function(e) {
			let n = i(), r = M, a = pe, o = () => !N && t() && i() === n && r === M && a === pe;
			if (!n || n !== e.ownerPubkeyHex || !o() || await ir.getLocalRevision(n) !== e.localRevision || !o()) return;
			if (wi(), si(), a = pe, w.searchQuery) {
				await mn(w.searchPage, w.searchQuery);
				return;
			}
			let s = w.loadedPosts, c = await oi(n, s);
			if (!o() || w.loadedPosts !== s) return;
			if (ii(c), !s.length) {
				await ro({ forceTotalCount: !0 });
				return;
			}
			let l = await I(n);
			o() && (L({ force: !0 }), await z(n, w.loadedPosts, a), o() && await to(n, l, a));
		},
		deleteLocalHistory: async function() {
			let e = i();
			if (!e) return !1;
			Er(), vn(), wi();
			let n = M, r = () => !N && t() && i() === e && n === M;
			return u.cancelOwnerTasks(e), (await Promise.allSettled([wr.deleteLocalHistoryForPubkey(e)])).some((e) => e.status === "rejected") ? (r() && (t() && i() === e && (Ea(), Ta({
				known: w.totalCountKnown,
				status: "failed"
			})), yn(), w.currentViewRefetchMessageKey = "postHistory.deleteLocalHistoryFailed", w.currentViewRefetchMessageValues = null), !1) : (function(e) {
				b2(e), function(e) {
					let t = E6(e);
					t && T6.delete(t);
				}(e);
			}(e), r() && (wi(), Si(), w.currentViewRefetchMessageKey = "postHistory.deleteLocalHistorySuccess", w.currentViewRefetchMessageValues = null, function(e) {
				y2(e, {
					currentPage: 1,
					searchPage: 1,
					searchInput: "",
					searchQuery: ""
				}), tb(e, {
					...w6,
					totalCount: 0,
					totalCountKnown: !0,
					totalCountFailed: !1
				});
			}(e)), !0);
		},
		patchDeletedPost: function(e, t, n) {
			let r = (r) => nb(r, e, t, n), i = r(w.loadedPosts);
			i !== w.loadedPosts && (w.loadedPosts = i);
			let a = r(w.searchPosts);
			a !== w.searchPosts && (w.searchPosts = a);
		}
	};
}
var ob = /* @__PURE__ */ new Map();
function sb(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length > 0 ? t : null;
}
function cb(e) {
	return typeof e == "string" ? e.trim() : "";
}
function lb(e) {
	let t = sb(e.pubkeyHex);
	if (!t) return null;
	let n = e.mode === "search" ? cb(e.searchQuery) : "";
	return `${t}:${e.mode}:${n}`;
}
function ub(e) {
	let t = lb(e);
	if (!t) return null;
	let n = ob.get(t);
	return n ? {
		...n,
		anchor: { ...n.anchor }
	} : null;
}
function db(e) {
	let t = sb(e.pubkeyHex);
	if (t) {
		if (e.mode) {
			let n = lb({
				pubkeyHex: t,
				mode: e.mode,
				searchQuery: e.searchQuery
			});
			n && ob.delete(n);
		} else for (let e of ob.keys()) e.startsWith(`${t}:`) && ob.delete(e);
	}
}
var fb = 1, pb = 2, mb = 12, hb = 48;
function gb(e) {
	let t = e.closest(".dialog")?.getBoundingClientRect().top ?? 0;
	return e.getBoundingClientRect().top - t;
}
function _b(e, t, n, r) {
	return (e === "older" ? t : n) + pb >= r;
}
function vb({ getShow: e, getPubkeyHex: t, getPosts: n, getLocale: r, getContainer: i, getIsSearchMode: a, getSearchQuery: o }) {
	let s = 0, c = !1, l = null, u = null, d = () => {
		let t = s;
		return () => e() && t === s;
	};
	function f() {
		s++, l = null, u = null, ee();
	}
	es(f);
	let p = Q(null), m = Q(!0), h = Q(!0), g = null, _ = Q(null), v = !1, y = null;
	function b() {
		return a() ? "search" : "normal";
	}
	function x() {
		return a() ? o() : "";
	}
	function S() {
		return ub({
			pubkeyHex: t(),
			mode: b(),
			searchQuery: x()
		});
	}
	function C() {
		u = null;
		let e = i();
		e && (e.scrollTop = 0, T(), E(), ee(), O());
	}
	function w() {
		u = null;
		let e = i();
		e && (e.scrollTop = e.scrollHeight, T(), E(), ee(), O());
	}
	function T() {
		let e = i();
		e ? $(m, e.scrollTop <= fb) : $(m, !0);
	}
	function E() {
		let e = i();
		if (!e) {
			$(h, !0);
			return;
		}
		let t = e.scrollHeight - e.clientHeight - e.scrollTop;
		$(h, t <= pb);
	}
	function D() {
		let e = i();
		if (!e) return null;
		let t = e.getBoundingClientRect(), n = t.top + mb, r = Array.from(e.querySelectorAll("[data-post-history-event-id]")), a = 0, o = r.length, s = t.top + fb;
		for (; a < o;) {
			let e = Math.floor((a + o) / 2);
			r[e].getBoundingClientRect().bottom > s ? o = e : a = e + 1;
		}
		let c = null;
		for (let e = a; e < r.length; e += 1) {
			let i = r[e], a = i.getBoundingClientRect();
			if (a.top >= t.bottom - fb) break;
			let o = Number(i.dataset.postHistoryPostedAt);
			if (Number.isFinite(o)) {
				if (a.top <= n && a.bottom > n) return o;
				c === null && (c = o);
			}
		}
		return c;
	}
	function O() {
		if (!e() || n().length === 0) {
			$(p, null);
			return;
		}
		let t = D();
		$(p, t === null ? null : Ci(t, r()), !0);
	}
	function ee() {
		g !== null && (cancelAnimationFrame(g), g = null);
	}
	function k() {
		e() && (ee(), g = requestAnimationFrame(() => {
			g = null, O();
		}));
	}
	function A(e, t) {
		return Array.from(e.querySelectorAll("[data-post-history-event-id]")).find((e) => e.dataset.postHistoryEventId === t) ?? null;
	}
	function te() {
		let e = i();
		if (!e) return null;
		let t = e.getBoundingClientRect(), n = Array.from(e.querySelectorAll("[data-post-history-event-id]"));
		for (let e of n) {
			let n = e.dataset.postHistoryEventId;
			if (!n) continue;
			let r = e.getBoundingClientRect();
			if (r.bottom > t.top + fb && r.top < t.bottom - fb) return {
				eventId: n,
				offsetTop: r.top - t.top
			};
		}
		return null;
	}
	function j(t, n = {}) {
		let r = i();
		if (!t || !e() || !r) return !1;
		n.flushUpdates !== !1 && Ta();
		let a = A(r, t.eventId);
		if (!a) return !1;
		let o = r.getBoundingClientRect(), s = a.getBoundingClientRect().top - o.top;
		return r.scrollTop += s - t.offsetTop, k(), !0;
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
			top: gb(n)
		} : null;
	}
	function ie(t, n = !0) {
		let r = i();
		if (!t || !e() || !r) return !1;
		n && Ta();
		let a = ne(t.scopeEventId, t.eventId);
		if (!a) return !1;
		let o = gb(a) - t.top;
		return Math.abs(o) < .5 || (r.scrollTop += o, k(), T(), E()), !0;
	}
	return ts(() => {
		e() ? v || (v = !0, $(_, S(), !0), y = null) : (v = !1, $(_, null), y = null, $(p, null), ee());
	}), ts(() => {
		if (!e() || !function(e) {
			return !!e && n().some((t) => t.eventId === e.anchor.eventId);
		}(G(_))) return;
		let t = G(_), r = `${t.pubkeyHex}:${t.mode}:${t.searchQuery}:${t.anchor.eventId}:${t.savedAt}`;
		if (y === r) return;
		let i = d();
		mo().then(() => {
			i() && G(_) === t && (j(t.anchor), y = r, $(_, null));
		});
	}), ts(() => {
		if (!e()) {
			$(p, null), ee();
			return;
		}
		i(), n(), r();
		let t = d();
		return mo().then(() => {
			t() && (u === "top" ? C() : u === "bottom" ? w() : (O(), T(), E()));
		}), () => {
			ee();
		};
	}), {
		suspend: f,
		get currentMonthLabel() {
			return G(p);
		},
		get isHistoryScrolledToTop() {
			return G(m);
		},
		get isHistoryScrolledToBottom() {
			return G(h);
		},
		readCurrentSessionScrollState: S,
		saveCurrentSessionScrollAnchor: function() {
			let e = te();
			e && function(e) {
				let t = lb(e), n = sb(e.pubkeyHex);
				t && n && ob.set(t, {
					pubkeyHex: n,
					mode: e.mode,
					searchQuery: e.mode === "search" ? cb(e.searchQuery) : "",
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
			db({
				pubkeyHex: t(),
				mode: b(),
				searchQuery: x()
			}), $(_, null), y = null;
		},
		clearAllSessionScrollAnchorsForCurrentPubkey: function() {
			db({ pubkeyHex: t() }), $(_, null), y = null;
		},
		handleHistoryScroll: function() {
			T(), E(), G(h) ? (ee(), O(), Ta()) : k();
		},
		resetHistoryScrollSoon: function() {
			u = "top";
			let e = d();
			mo().then(() => {
				e() && u === "top" && C();
			});
		},
		resetHistoryScrollToBottomSoon: function() {
			u = "bottom";
			let e = d();
			mo().then(() => {
				e() && u === "bottom" && w();
			});
		},
		captureHistoryEventPanelTop: function(e) {
			let t = i();
			if (!t) return null;
			let n = A(t, e);
			return n ? gb(n) : null;
		},
		scrollHistoryEventToPanelTopSoon: function(e, t = null) {
			u = null;
			let n = d();
			mo().then(() => {
				if (!n()) return;
				let r = i();
				r && j({
					eventId: e,
					offsetTop: t === null ? 0 : Math.min(Math.max(t - gb(r), 0), Math.max(r.clientHeight - hb, 0))
				});
			});
		},
		captureHistoryScrollAnchor: te,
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
				return _b("older", r.scrollTop, 0, o);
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
			return _b("newer", 0, r.scrollHeight - r.clientHeight - r.scrollTop, f);
		},
		restoreHistoryScrollAnchor: j,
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
				await mo(), a() && l === s && i() === r && (ie(o), s.scrollTop = r.scrollTop), await e;
			} finally {
				await mo(), l === s && (l = null);
			}
		},
		preserveRelatedLayoutScroll: function(e) {
			let t = i();
			if (!t || c || l?.scrollTop === null) return;
			let n = d(), r = t.scrollTop, a = l, o = a?.container === t && a.scrollTop === r ? re(a.scopeEventId, a.eventId) : null, s = o ? null : te();
			(o || s) && (c = !0, mo().then(() => {
				c = !1, n() && e() && i() === t && (t.scrollHeight, Math.abs(t.scrollTop - r) >= .5 || (o ? ie(o, !1) : j(s, { flushUpdates: !1 })));
			}));
		}
	};
}
function yb(e) {
	let t = Q(null), n = Q(0), r = null, i = null, a = 0;
	return ts(() => {
		let o = e.getRoot();
		if (!o) {
			r = null, i = null, $(t, null);
			return;
		}
		let s = () => {
			let e = Math.max(0, o.clientHeight);
			r === o ? i !== e && (i = e, $(t, e, !0), a += 1, $(n, a, !0)) : (r = o, i = e, $(t, e, !0));
		};
		if (s(), typeof ResizeObserver > "u") return;
		let c = new ResizeObserver(s);
		return c.observe(o), () => {
			c.disconnect(), r === o && (r = null, i = null, $(t, null));
		};
	}), {
		get height() {
			return G(t);
		},
		get resizeGeneration() {
			return G(n);
		}
	};
}
var bb = 2, xb = 5;
function Sb(e) {
	let { direction: t, root: n, sentinel: r, rootHeight: i, resizeGeneration: a, previousContext: o } = e, s = o?.scrollTop, c = o?.root === n && o.sentinel === r && o.resizeGeneration !== a, l = !0, u = !1, d = !1, f = n.scrollTop, p = () => {
		e.setSentinelIntersecting(!1), e.clearAwaitingExit(), u = !1, d = !1;
	}, m = () => {
		l && !u && (t === "newer" && e.isAwaitingExit() || e.canAutoLoad() && (e.isAutoLoading() ? d = !0 : t === "older" && e.isAwaitingExit() || (d = !1, e.load())));
	}, h = () => typeof s == "number" && (t === "older" ? n.scrollTop <= s : n.scrollTop >= s), g = Ec({
		root: n,
		sentinel: r,
		edge: t === "older" ? "bottom" : "top",
		prefetchDistance: i * bb,
		scrollPrefetchDistance: i * (t === "older" ? xb : bb),
		onLeaveRegion: p,
		onScrollApproach: () => {
			u = !1, e.setSentinelIntersecting(!0), m();
		},
		onIntersection: (t, n) => {
			t ? (e.setSentinelIntersecting(!0), u = n && c && h(), m()) : p();
		}
	});
	return {
		context: {
			root: n,
			sentinel: r,
			resizeGeneration: a,
			scrollTop: f,
			reconcileAfterCommit: () => {
				l && (g.syncScrollPosition(), g.isInRegion() || p());
			},
			resumeAfterLoad: () => {
				l && d && (d = !1, g.isInRegion() ? m() : p());
			},
			reconcileAfterWindowChange: () => {
				l && g.hasReceivedEntry() && !u && (g.isInRegion() ? (e.setSentinelIntersecting(!0), m()) : p());
			}
		},
		dispose: () => {
			l = !1, u = !1, d = !1, g.dispose();
		}
	};
}
function Cb(e, t) {
	let n = t.relayConfig, i = [...t.relayHints, ...t.knownChildren.flatMap((e) => e.relayUrls)], a = n ? [...wc.extractReadRelays(n), ...wc.extractWriteRelays(n)] : [], o = wc.sanitizeExternalRelayUrls([...i, ...a], { limit: 8 }), s = wc.sanitizeExternalRelayUrls(mi(i, 8) ?? (o.length ? o : ei), { limit: 8 }), c = {
		eventId: t.event.id,
		targetAuthorPubkey: t.event.pubkey,
		targetKind: t.event.kind
	}, l = ye({ event: t.event }), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), p = !1, m = Date.now(), h = new Ei(3e3, () => {
		[...f].forEach((e) => e());
	}), g = (e, t) => {
		let n = e.get(t.event.id);
		(!n || gc(n.event, t.event)) && e.set(t.event.id, {
			event: t.event,
			relayUrls: [.../* @__PURE__ */ new Set([...n?.relayUrls ?? [], ...t.relayUrls])]
		});
	}, _ = (e) => {
		if (hr(e.kind)) {
			let t = me(e).reference;
			return !!t && gt(t, c);
		}
		return !!l && r({
			child: e,
			parent: l
		}).valid;
	}, v = (n) => new Promise((r) => {
		let i = `related-${Date.now()}-${Math.random().toString(36).slice(2)}`, a = nr(i), o, c = /* @__PURE__ */ new Map(), l = !1, d, p, v = (e) => {
			l || (l = !0, d?.unsubscribe(), p?.unsubscribe(), f.delete(y), r(e));
		}, y = () => v("cancelled");
		f.add(y);
		try {
			if (p = e.createAllMessageObservable().subscribe((e) => {
				Array.isArray(e.message) && e.message[1] === `${i}:0` && e.message[0] === "EVENT" && c.set(e.from, (c.get(e.from) ?? 0) + 1);
			}), d = pi(e, a, { on: { relays: s } }, {
				operation: h,
				deadlineAt: m + 2e3,
				quorum: !1,
				source: (t, n) => cn(e, t, n),
				onEnd: (e) => {
					o = e;
				}
			}).subscribe({
				next: (e) => {
					!l && _(e.event) && g(u, {
						event: e.event,
						relayUrls: [e.from]
					});
				},
				complete: () => v(o?.complete && [...c.values()].every((e) => e < 100) ? "success" : "partial"),
				error: () => v("failed")
			}), l) {
				d.unsubscribe();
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
		if (p) return "cancelled";
		let i = ut.fetchDeletionRequests(e, {
			targets: t.map((e) => ({ event: e })),
			relayHints: s,
			relayConfig: n,
			requireRelayEose: !0,
			timeoutMs: Math.max(1, r),
			operation: h,
			deadlineAt: Date.now() + r
		});
		f.add(i.cancel);
		let a = await i.promise;
		return f.delete(i.cancel), a.events.forEach((e) => g(d, e)), a.status === "success" ? "success" : a.status === "cancelled" ? "cancelled" : "partial";
	};
	return {
		promise: (async () => {
			let e = [t.event, ...t.knownChildren.filter((e) => _(e.event)).map((e) => e.event)], n = t.event.kind === 42 ? [42] : t.event.kind === 1111 ? [1111] : [1, 1111], r = await Promise.all([
				v(n),
				v([7]),
				y(e, Math.max(0, 2e3 - (Date.now() - m))),
				tt(t.event.kind) ? v([mn]) : Promise.resolve("success")
			]), i = new Set(e.map((e) => e.id)), a = [...u.values()].map((e) => e.event).filter((e) => !i.has(e.id));
			return p || r.push(await y(a, Math.min(1e3, Math.max(0, 3e3 - (Date.now() - m))))), h.finish(), {
				status: p ? "cancelled" : r[0] === "failed" && r[1] === "failed" && !u.size && !d.size ? "failed" : r.every((e) => e === "success") ? "success" : "partial",
				events: [...u.values()],
				deletions: [...d.values()],
				targets: [...e, ...a],
				fetchedAt: Date.now(),
				repliesComplete: r[0] === "success"
			};
		})(),
		cancel() {
			p = !0, [...f].forEach((e) => e()), h.finish("cancelled");
		}
	};
}
var wb = 86400, Tb = 6e3, Eb = 8;
function e8(e) {
	return Number.isFinite(e) ? Math.max(1, Math.trunc(e ?? 100)) : 100;
}
function t8(e) {
	return Array.from(e.values()).map((e) => ({
		parentEventId: e.parentEventId,
		event: e.event,
		relayUrls: Array.from(e.relayUrls).sort((e, t) => e.localeCompare(t))
	})).sort((e, t) => e.event.created_at === t.event.created_at ? e.event.id.localeCompare(t.event.id) : e.event.created_at - t.event.created_at);
}
function n8(e) {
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
}
var r8 = new class {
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
		let n = nr(), r = n8(t), i = new Map(r.map((e) => [e.eventId, e])), a = r.map((e) => e.eventId), o = this.resolveRelayUrls([...t.relayHints ?? [], ...r.flatMap((e) => e.relayHints)], t.relayConfig, t.relayLimit), s = e8(t.limit), c = Math.max(0, Math.trunc(Math.min(...r.map((e) => e.createdAt))) - wb), l = /* @__PURE__ */ new Map(), u = !1, d, f, p, m = () => {
			f?.unsubscribe?.(), f = void 0;
		}, h = (e) => ({
			status: e === "failed" && l.size > 0 ? "partial" : e,
			events: t8(l),
			fetchedAt: this.now(),
			relayUrls: o
		}), g = (e) => (t) => {
			u || (u = !0, m(), e(h(t)));
		};
		return {
			promise: new Promise((u) => {
				let m = g(u);
				p = m;
				try {
					if (a.length === 0) {
						m("success");
						return;
					}
					f = pi(e, n, { on: o.length > 0 ? { relays: o } : { defaultReadRelays: !0 } }, {
						timeoutMs: Math.min(6e3, t.timeoutMs ?? Tb),
						quorum: !0,
						source: (t, n) => cn(e, t, n),
						setTimeoutFn: this.setTimeoutFn,
						clearTimeoutFn: this.clearTimeoutFn,
						onEnd: (e) => {
							d = e;
						}
					}).subscribe({
						next: (e) => {
							this.handlePacket(l, i, e);
						},
						complete: () => m(d && !d.complete ? "failed" : "success"),
						error: (e) => {
							this.console.error("post_history_reply_fetch_error", e), m("failed");
						}
					});
					let u = Array.from(new Set(r.flatMap((e) => e.eventKind === 42 ? [42] : e.eventKind === 1 ? [1, 1111] : e.eventKind === 1111 ? [1111] : []))).sort();
					n.emit({
						kinds: u,
						"#e": a,
						since: c,
						limit: s
					}), n.over();
				} catch (e) {
					this.console.error("post_history_reply_fetch_request_error", e), m("failed");
				}
			}),
			cancel: () => {
				p?.("cancelled");
			}
		};
	}
	handlePacket(e, t, n) {
		let i = n.event;
		if (!i?.id || ![
			1,
			42,
			1111
		].includes(i.kind)) return;
		let a = yc(i).parentId, o = a ? t.get(a) : null;
		if (!o || !r({
			child: i,
			parent: o
		}).valid) return;
		let s = wc.sanitizeExternalRelayUrls(typeof n.from == "string" ? [n.from] : [], { limit: 1 })[0], c = e.get(i.id);
		c ? gc(c.event, i) ? s && c.relayUrls.add(s) : this.console.warn("post_history_reply_fetch_packet_conflict", i.id) : e.set(i.id, {
			parentEventId: o.eventId,
			event: i,
			relayUrls: new Set(s ? [s] : [])
		});
	}
	resolveRelayUrls(e, t, n) {
		let r = Number.isFinite(n) ? Math.max(1, Math.trunc(n ?? Eb)) : Eb, i = mi(e, r);
		if (i) return i;
		let a = t ? [...wc.extractReadRelays(t), ...wc.extractWriteRelays(t)] : [], o = wc.sanitizeExternalRelayUrls([...e ?? [], ...a], { limit: r });
		return o.length > 0 ? o : wc.sanitizeExternalRelayUrls(ei, { limit: r });
	}
}();
function i8(e) {
	return typeof e == "number" && Number.isFinite(e);
}
function a8(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.parentEventId == "string" && (t.completeness === "complete" || t.completeness === "partial") && i8(t.fetchedAt) && i8(t.requestStartedAt) && t.schemaVersion === 1;
}
function o8(e, t) {
	return e ? e.requestStartedAt > t.requestStartedAt || e.requestStartedAt === t.requestStartedAt && e.completeness === "complete" && t.completeness === "partial" : !1;
}
var s8 = new class {
	db;
	now;
	constructor(e = ea, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e) {
		if (!e) return null;
		let t = await this.db.postHistoryDirectReplyFetchMeta.get(e);
		return !t || !a8(t.value) ? null : {
			...t.value,
			updatedAt: t.updatedAt
		};
	}
	async getForParentEventIds(e) {
		let t = Array.from(new Set(e.filter((e) => !!e)));
		return t.length === 0 ? [] : (await this.db.postHistoryDirectReplyFetchMeta.bulkGet(t)).flatMap((e) => !e || !a8(e.value) ? [] : [{
			...e.value,
			updatedAt: e.updatedAt
		}]);
	}
	async save(e) {
		return !e.parentEventId || !i8(e.fetchedAt) || !i8(e.requestStartedAt) ? null : this.db.transaction("rw", this.db.postHistoryDirectReplyFetchMeta, async () => {
			let t = await this.get(e.parentEventId);
			if (o8(t, e)) return t;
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
}(), c8 = {
	totalCount: 0,
	groups: []
};
function l8(e) {
	if (!l(e.content)) return;
	let t = la(e.content);
	if (t) return ha(e.tags ?? []).get(t)?.url;
}
function u8(e) {
	if (e.length === 0) return c8;
	let t = [], n = /* @__PURE__ */ new Map(), r = 0;
	for (let i of e) {
		if (i.kind !== 7) continue;
		r += 1;
		let e = l8(i), a = n.get(i.content);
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
	return r === 0 ? c8 : {
		totalCount: r,
		groups: t
	};
}
function d8(e, t, n) {
	return !t || !n ? !1 : !!e[t]?.[n];
}
function f8(e, t) {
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
}
function p8(e, t) {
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
function m8(e) {
	let t = /* @__PURE__ */ new Set();
	for (let [n, r] of Object.entries(e.parentByChildId)) {
		if (r !== e.eventId) continue;
		let i = e.nodesById[e.eventId];
		e.authorPubkey && i && i.authorPubkey !== e.authorPubkey || t.add(n);
	}
	return t;
}
function h8(e, t, n) {
	let r = [];
	for (let i of e) t.has(n(i)) && r.push(i);
	return r;
}
function g8(e, t) {
	return {
		...e,
		loadingChildren: t.showInitialLoading,
		revalidatingChildren: !t.showInitialLoading,
		visibleChildren: t.prefetchOnly ? e.visibleChildren : e.visibleChildren || t.showInitialLoading,
		childrenError: null
	};
}
function _8(e, t = {}) {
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
function v8(e, t) {
	return {
		...e,
		loadingChildren: !1,
		revalidatingChildren: !1,
		visibleChildren: e.visibleChildren,
		childrenError: t.nextError
	};
}
function y8(e) {
	return wc.sanitizeExternalRelayUrls(e, { limit: 8 });
}
function b8(e) {
	return Array.from(new Set(e));
}
function x8(e) {
	return e?.completeness === "complete" ? e.fetchedAt : null;
}
function S8(e) {
	let t = e.map((e) => e.fetchedAt).filter((e) => Number.isFinite(e));
	return t.length > 0 ? Math.max(...t) : null;
}
function C8(e, t) {
	let n = new Set(t), r = /* @__PURE__ */ new Map();
	for (let t of e) {
		if (!n.has(t.parentEventId)) continue;
		let e = r.get(t.parentEventId) ?? [];
		e.push(t), r.set(t.parentEventId, e);
	}
	for (let e of r.values()) e.sort((e, t) => e.createdAt === t.createdAt ? e.eventId.localeCompare(t.eventId) : e.createdAt - t.createdAt);
	return r;
}
function w8(e) {
	let t = ye({
		event: e.parentNode.event,
		relayHints: e.parentNode.relayUrls
	});
	return !!t && r({
		child: da(e.record),
		parent: t
	}).valid;
}
function T8(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), o = (e, t) => {
		a.set(e, y8([...a.get(e) ?? [], ...t]));
	};
	for (let a of e.parentEventIds) {
		let s = e.anchorNodesByParentId.get(a);
		if (!s) continue;
		let c = P(s.event);
		c && o(c, s.relayUrls);
		let l = [], u = [];
		for (let t of e.visibleRecordsByParentId.get(a) ?? []) t.kind === 7 ? (l.push(t), t.authorPubkey && (i.add(t.authorPubkey), o(t.authorPubkey, s.relayUrls))) : [
			1,
			42,
			1111
		].includes(t.kind) && (w8({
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
}
function E8(e, t) {
	let n = (t) => {
		let n = e.nodesById[t];
		return n ? d8(e.deletedEventIdsByPubkey, n.authorPubkey, t) : !1;
	}, r = { ...e.nodesById }, i = { ...e.parentByChildId }, a = { ...e.childrenByParentId }, o = { ...e.expansionByAnchorNodeKey }, s = { ...e.reactionSummaryByParentId }, c = { ...e.reactionRecordsByParentId }, l = { ...e.reactionProfilesByPubkey }, u = { ...e.reactionReadModelByParentId }, d = !1, f = !1, p = !1, m = !1, h = /* @__PURE__ */ new Map(), g = (e) => {
		let t = _n(r[e.eventId], e);
		return r[t.eventId] = t, d = !0, t;
	}, _ = (e, t) => {
		t && (i[e] = t, f = !0);
	};
	for (let e of t.targetParentIds) {
		let n = t.anchorNodesByParentId.get(e);
		if (!n) continue;
		let r = g(n);
		_(r.eventId, r.parentEventId);
		let i = t.reactionRecordsByParentId.get(e) ?? [];
		s[e] = u8(i), c[e] = i;
	}
	for (let [e, n] of Object.entries(t.cachedReactionProfilesByPubkey)) l[e] = n;
	for (let n of t.targetParentIds) {
		if (!t.anchorNodesByParentId.get(n)) continue;
		let r = [], i = [];
		for (let a of t.directReplyRecordsByParentId.get(n) ?? []) {
			let t = da(a);
			if (d8(e.deletedEventIdsByPubkey, t.pubkey, t.id)) continue;
			let o = g(va({
				event: t,
				relayUrls: y8(a.relayUrls),
				sources: ["reply-db", "inbound-sync"]
			}));
			o.eventId !== n && (_(o.eventId, n), i.push(o.eventId), r.push(a));
		}
		h.set(n, i);
		let a = t.metadataByParentId.get(n) ?? null, s = t.metadataReadFailedParentIds.has(n);
		if (r.length === 0 && !a) continue;
		let c = t.postsByParentId.get(n);
		if (!c) continue;
		let l = dn(c.eventId, n), u = o[l] ?? sa();
		o[l] = a?.completeness === "partial" && r.length === 0 ? {
			...u,
			loadedChildren: !1,
			loadingChildren: !1,
			revalidatingChildren: !1,
			childrenError: null,
			lastFetchedChildrenAt: null
		} : _8(u, { lastFetchedChildrenAt: s ? null : a ? x8(a) : S8(r) }), m = !0;
	}
	for (let [e, t] of h) {
		let i = a[e] ?? [];
		a[e] = ot(b8([...i, ...t]).filter((t) => t !== e && !n(t)), r), p = !0;
	}
	for (let [e, n] of t.knownNodeProfilesByPubkey) if (n) for (let [t, i] of Object.entries(r)) P(i.event) === e && (r[t] = _n(i, {
		...i,
		profile: n
	}), d = !0);
	for (let e of t.targetParentIds) u[e] = ec(c[e] ?? [], l);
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
}
function ex(e) {
	return {
		eventId: e.batchEventIds[0] ?? "",
		eventIds: e.batchEventIds,
		createdAt: Math.min(...e.batchNodes.map((e) => e.event.created_at)),
		relayHints: e.relayHints,
		parents: e.batchNodes.map((e) => ye({
			event: e.event,
			relayHints: [...e.relayUrls, ...yc(e.event).relayHints]
		})).filter((e) => e !== null),
		relayConfig: e.relayConfig
	};
}
function tx(e) {
	let t = new Set(e.batchEventIds), n = /* @__PURE__ */ new Map(), r = new Map(e.directReplyItems.map((e) => [e.event.id, e.parentEventId]));
	for (let i of e.visibleItems) {
		let e = r.get(i.event.id);
		if (!e || !t.has(e)) continue;
		let a = n.get(e) ?? [];
		a.push(i), n.set(e, a);
	}
	return n;
}
function nx(e) {
	return e.effectiveFetchedAt !== null || e.visibleChildCount > 0;
}
function rx() {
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
}
function ix(e = {}) {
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
function ax(e, t = {}) {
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
function ox(e) {
	return {
		deleted: () => {
			e.snapshot.authorPubkey && (e.hideEvent(e.snapshot.authorPubkey, e.parentEventId), e.markParentDeletedForEvent(e.parentEventId, e.snapshot.authorPubkey, { revealKnownParent: !0 })), e.setParentDeleted();
		},
		"not-found": () => {
			e.updateExpansion((t) => ({ ...ax(t, {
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
			e.upsertParentEdge(t.eventId, t.parentEventId), e.updateExpansion((t) => ({ ...ax(t, {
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
}
function sx(e) {
	e.updateExpansion((t) => ({ ...v8(t, { nextError: e.showInitialLoading && !e.prefetchOnly ? e.errorCode ?? "fetch_failed" : t.childrenError }) }));
}
function cx(e) {
	return typeof e.lastFetchedAt != "number" || (e.now ?? Date.now()) - e.lastFetchedAt >= e.ttlMs;
}
function lx(e) {
	return e.hasVisibleData ? cx({
		lastFetchedAt: e.lastFetchedAt,
		ttlMs: e.ttlMs,
		now: e.now
	}) : !1;
}
async function ux(e) {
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
async function dx(e) {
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
async function fx(e) {
	let t = e.strategies[e.status] ?? e.fallback;
	t && await t();
}
async function px(e) {
	if (e.skipRevalidate) return;
	let t = e.runRevalidate({ showInitialLoading: e.shouldShowInitialLoading });
	e.awaitWhenInitialLoading && e.shouldShowInitialLoading && await t;
}
async function mx(e) {
	var t = !e.displayedCached || e.force ? !1 : !cx({
		lastFetchedAt: e.lastFetchedAt,
		ttlMs: e.ttlMs,
		now: e.now
	});
	let n = {
		skipRevalidate: t,
		shouldShowInitialLoading: !e.displayedCached,
		shouldPrefetchReplyCountsOnSkip: t && !e.prefetchOnly
	};
	return n.shouldPrefetchReplyCountsOnSkip && e.onSkipPrefetchReplyCounts?.(), await px({
		skipRevalidate: n.skipRevalidate,
		shouldShowInitialLoading: n.shouldShowInitialLoading,
		awaitWhenInitialLoading: e.awaitWhenInitialLoading,
		runRevalidate: e.runRevalidate
	}), n;
}
async function hx(e) {
	var t;
	if (((t = {
		loading: e.loading,
		revalidating: e.revalidating,
		onInFlight: e.onInFlight,
		onLoadingInFlight: e.onLoadingInFlight
	}).loading || t.revalidating) && (t.onInFlight(), t.loading && t.onLoadingInFlight?.(), 1) || e.shouldHandleLoadedState && await e.handleLoadedState()) return;
	e.prepareFreshLoadState();
	let n = await e.displayCachedForFreshLoad();
	await mx({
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
var gx = 20, _x = 12, vx = 2, yx = 4, bx = 4, xx = 3e5, Sx = class extends Error {};
function Cx(e) {
	if (e === "failed") throw Error("post_history_reply_fetch_failed");
	if (e === "cancelled") throw new Sx();
}
function wx(e) {
	return e === "partial" ? "partial" : "complete";
}
var Tx = 3e5, Ex = 0;
function e5(e) {
	if (!e.parentNode) return null;
	let t = vr({
		event: e.parentNode.event,
		relayHints: e.parentNode.relayUrls
	});
	return t && r({
		child: e.childNode.event,
		parent: t
	}).valid ? e.parentNode : null;
}
function t5({ onRelatedEventsRefreshed: e, onDeletedPost: t, relatedEventsFetch: n = Cb, getShow: i, getSessionOpen: o = i, getPubkeyHex: s, getRxNostr: c, getRelayConfig: l, postHistoryRepositoryImpl: u = wr, directReplyRecordsAdapterImpl: d = I, reactionRecordsAdapterImpl: m = pn, childInteractionsRepositoryImpl: h = p, deletionRequestsRepositoryImpl: _ = bi, directReplyFetchMetadataRepositoryImpl: v = s8, profileSyncCoordinator: y = void 0, contextFetchService: b = x, replyFetchService: S = r8, deletionFetchService: C = ut, relatedTargetResolver: w = void 0 }) {
	let T = y ?? dt({
		getShow: i,
		getRxNostr: c
	}), E = !y, D = w ?? dr({
		getShow: i,
		getRxNostr: c,
		getRelayConfig: l,
		postHistoryRepositoryImpl: u,
		contextFetchService: b,
		deletionRequestsRepositoryImpl: _,
		deletionFetchService: C,
		profileSyncCoordinator: T
	}), O = !w, ee = `post-history-thread-graph-parent:${++Ex}`, k = Q({}), A = Q({}), te = Q({}), j = Q({}), ne = Q({}), re = Q(0), ie = ix(), ae = /* @__PURE__ */ new Set(), oe = /* @__PURE__ */ new Set(), se = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Set(), le = Q({}), ue = Q({}), M = Q({}), de = Q({}), N = rx(), fe = Q(fo({})), pe = /* @__PURE__ */ new Map(), me = /* @__PURE__ */ new Map();
	function he(e) {
		let t = G(ue)[e] ?? [];
		$(de, {
			...G(de),
			[e]: ec(t, G(M))
		});
	}
	function ge(e, t) {
		return G(j)[dn(e, t)] ?? sa();
	}
	function _e(e, t, n) {
		let r = dn(e, t);
		$(j, {
			...G(j),
			[r]: n(G(j)[r] ?? sa())
		});
	}
	function ve(e) {
		let t = va(e), n = _n(G(k)[t.eventId], t);
		return $(k, {
			...G(k),
			[n.eventId]: n
		}), n;
	}
	function be(e, t) {
		t && $(A, {
			...G(A),
			[e]: t
		});
	}
	function xe(e, t) {
		let n = G(te)[e] ?? [], r = ot(b8([...n, ...t]).filter((t) => t !== e && !function(e) {
			let t = G(k)[e];
			return t ? ht(t.authorPubkey, e) : !1;
		}(t)), G(k));
		$(te, {
			...G(te),
			[e]: r
		});
	}
	function Se(e) {
		let t = f(e);
		return va({
			event: t,
			relayUrls: y8([
				...e.relayHints,
				...e.acceptedRelays,
				...e.fetchedRelays ?? []
			]),
			sources: ["anchor", "history-record"]
		});
	}
	function Ce(e) {
		let t = Se(e), n = ve({
			event: t.event,
			relayUrls: t.relayUrls,
			sources: t.sources
		});
		return be(n.eventId, n.parentEventId), et(n.event, n.relayUrls), n;
	}
	function we(e, t) {
		if (!e || !t) return;
		let n = !1, r = { ...G(k) };
		for (let [i, a] of Object.entries(G(k))) P(a.event) === e && (r[i] = _n(a, {
			...a,
			profile: t
		}), n = !0);
		n && $(k, r);
	}
	function Ee(e, t = []) {
		we(e, T.ensureProfile(e, t));
	}
	function et(e, t = []) {
		if (ca(e.kind)) {
			let n = g(e);
			if (!n) return;
			let r = y8([...t, ...n.relayHints]);
			Ee(n.senderPubkey, r), T.ensureProfile(n.recipientPubkey, r);
		} else Ee(e.pubkey, t);
	}
	let tt = T.subscribe((e, t) => {
		i() && (we(e, t), function(e, t) {
			$(M, {
				...G(M),
				[e]: t
			});
			for (let [t, n] of Object.entries(G(ue))) n.some((t) => t.authorPubkey === e) && he(t);
		}(e, t));
	});
	async function nt(e) {
		let t = y8(e.relayUrls ?? []), n = ve({
			...e,
			relayUrls: t
		});
		return et(e.event, t), n;
	}
	function rt(e) {
		if (!e) return null;
		let t = D.getTargetSnapshot(e.eventId);
		if (t?.status !== "resolved" || !t.event) return e;
		let n = y8([...e.relayUrls, ...t.relayHints]), r = t.profile ?? e.profile ?? null;
		return e.event === t.event && e.profile === r && ci(e.relayUrls, n) ? e : _n(e, {
			...e,
			event: t.event,
			relayUrls: n,
			profile: r
		});
	}
	function it(e, t) {
		let n = yc(t.event);
		return y8([
			...t.relayUrls,
			...n.relayHints,
			...e.relayHints,
			...e.acceptedRelays,
			...e.fetchedRelays ?? []
		]);
	}
	function at(e) {
		ie.clear(e);
	}
	function st(e, t) {
		let n = dn(e, t);
		ie.schedule(n, () => {
			let n = ge(e, t);
			n.loadingParent && n.visibleParent && _e(e, t, (e) => ({
				...e,
				showParentLoadingIndicator: !0
			}));
		});
	}
	function ct(e, t) {
		return (G(te)[e] ?? []).map((e) => rt(G(k)[e])).filter((e) => !!e).filter((e) => !ht(e.authorPubkey, e.eventId)).map((e) => ({
			event: e.event,
			profile: e.profile,
			relayUrls: [...e.relayUrls],
			isOwnReply: e.authorPubkey === t
		}));
	}
	function lt(e) {
		return (G(te)[e] ?? []).filter((e) => {
			let t = G(k)[e];
			return t && !ht(t.authorPubkey, t.eventId);
		});
	}
	function ft(e, t, n) {
		return lt(e).filter((e) => !t.includes(e) && !n.has(e));
	}
	function pt(e, t, n, r = [], i = 0, a = /* @__PURE__ */ new Set()) {
		let o = rt(G(k)[t]);
		if (!o || ht(o.authorPubkey, o.eventId) || r.includes(t) || a.has(t)) return null;
		a.add(t);
		let s = [...r, t], c = ge(e, t), l = o.parentEventId, u = l ? r.includes(l) : !1, d = l ? e5({
			childNode: o,
			parentNode: rt(G(k)[l] ?? null)
		}) : null, f = c.visibleParent && d && !u && i > -20 ? pt(e, d.eventId, n, s, i - 1, a) : null, p = i < gx ? ft(t, s, a) : [], m = p.length, h = c.visibleChildren && m > 0, g = h ? p.map((t) => pt(e, t, n, s, i + 1, a)).filter((e) => e !== null) : [];
		return {
			relatedEventsStatus: G(fe)[t],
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
	function mt(e) {
		G(re);
		let t = rt(G(k)[e.eventId]) ?? Se(e), n = ge(e.eventId, e.eventId), r = s() ?? e.pubkeyHex, i = /* @__PURE__ */ new Set([e.eventId]), a = t.parentEventId, o = a ? rt(G(k)[a] ?? null) : null, c = o && !ht(o.authorPubkey, o.eventId) ? e5({
			childNode: t,
			parentNode: o
		}) : null, l = c && n.visibleParent ? pt(e.eventId, c.eventId, r, [e.eventId], -1, i) : null, u = ft(e.eventId, [e.eventId], i), d = new Set(u), f = ct(e.eventId, r).filter((e) => d.has(e.event.id)), p = u.length, m = n.visibleChildren && p > 0, h = m ? u.map((t) => pt(e.eventId, t, r, [e.eventId], 1, i)).filter((e) => e !== null) : [];
		return {
			relatedEventsStatus: G(fe)[e.eventId],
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
				return G(le)[e] ?? c8;
			}(e.eventId),
			reactionReadModel: function(e) {
				return G(de)[e] ?? dc;
			}(e.eventId),
			replyItems: f,
			replyNodeStates: h
		};
	}
	function ht(e, t) {
		return d8(G(ne), e, t);
	}
	function gt(e, t) {
		e && t && !ht(e, t) && $(ne, {
			...G(ne),
			[e]: {
				...G(ne)[e] ?? {},
				[t]: !0
			}
		});
	}
	function _t(e, t, n = {}) {
		let r = m8({
			parentByChildId: G(A),
			nodesById: G(k),
			eventId: e,
			authorPubkey: t
		});
		if (r.size !== 0) for (let [e, t] of Object.entries(G(j))) {
			let i = e.indexOf(":");
			if (i < 0) continue;
			let a = e.slice(0, i), o = e.slice(i + 1);
			r.has(o) && (t?.loadedParent || t?.visibleParent) && _e(a, o, (e) => ax(e, {
				visibleParent: n.revealKnownParent ? !0 : e.visibleParent,
				parentDeleted: !0,
				lastFetchedParentAt: Date.now()
			}));
		}
	}
	function vt(e, t = {}) {
		for (let [n, r] of e.entries()) for (let e of r) _t(e, n, t);
	}
	function yt(e) {
		let t = function(e, t) {
			return p8(e, /* @__PURE__ */ new Set([t]));
		}({
			childrenByParentId: G(te),
			parentByChildId: G(A)
		}, e);
		t.childrenByParentId !== G(te) && $(te, t.childrenByParentId), t.parentByChildId !== G(A) && $(A, t.parentByChildId);
	}
	function bt(e) {
		if (e.size === 0) return;
		let t = p8({
			childrenByParentId: G(te),
			parentByChildId: G(A)
		}, e);
		t.childrenByParentId !== G(te) && $(te, t.childrenByParentId), t.parentByChildId !== G(A) && $(A, t.parentByChildId);
	}
	async function xt(e, t = {}) {
		if (!e?.id || ht(e.pubkey, e.id)) return !0;
		if (t.checkPostHistoryRepository === !1) return !1;
		try {
			if (typeof (await u.getByEventId(e.id))?.deletedAt == "number") return gt(e.pubkey, e.id), yt(e.id), !0;
		} catch {}
		return !1;
	}
	async function St(e) {
		{
			let t = e, n = f8(G(ne), t);
			n !== G(ne) && ($(ne, n), vt(t));
		}
		let t = /* @__PURE__ */ new Set();
		for (let n of e.values()) for (let e of n) t.add(e);
		t.size !== 0 && (bt(t), await ia(h, t));
	}
	async function Ct(e) {
		await St(await _.getDeletedTargets(e.map((e) => ({
			targetAuthorPubkey: e.pubkey,
			targetEventId: e.id
		}))));
	}
	async function wt(e, t, n, r = "default") {
		if (t.length === 0) return;
		let a = c();
		if (!a) return;
		let o = t.filter((e) => !ht(e.pubkey, e.id));
		if (o.length === 0) return;
		let u = `${e}:deletions:${r}`, d = s(), f = N.getRequestId(), p = () => i() && N.getRequestId() === f && s() === d && c() === a, m = d ? Sr(ea, d) : Promise.resolve(0), h = C.fetchDeletionRequests(a, {
			targets: o.map((e) => ({
				event: e,
				relayUrls: G(k)[e.id]?.relayUrls ?? []
			})),
			relayHints: n,
			relayConfig: l()
		});
		N.replaceDeletionFetchTask(u, h);
		try {
			let e = await h.promise;
			if (!p() || (await _.upsertValidDeletionRequests({
				targetEvents: o,
				deletionEvents: e.events,
				fetchedAt: e.fetchedAt
			}), !p())) return;
			d && e.events.length && ai.archiveAdoptedAuthored(o.map((e) => ({ event: e })), {
				ownerPubkeyHex: d,
				expectedRevision: await m,
				isActive: p
			});
		} catch {
			return;
		} finally {
			p() && N.deleteDeletionFetchTask(u);
		}
		p() && await Ct(o);
	}
	async function Et(e) {
		if (e.length === 0) return /* @__PURE__ */ new Set();
		if (u.getDeletedEventIds) try {
			return await u.getDeletedEventIds(e);
		} catch {
			return /* @__PURE__ */ new Set();
		}
		let t = /* @__PURE__ */ new Set();
		for (let n of e) try {
			typeof (await u.getByEventId(n))?.deletedAt == "number" && t.add(n);
		} catch {}
		return t;
	}
	async function en(e) {
		if (e.length === 0) return [];
		await Ct(e);
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) r?.id && (ht(r.pubkey, r.id) ? n.add(r.id) : t.push(r));
		let r = await Et(t.map((e) => e.id)), i = [];
		for (let e of t) r.has(e.id) ? (gt(e.pubkey, e.id), n.add(e.id)) : i.push(e);
		return bt(r), await ia(h, n), i;
	}
	async function tn(e) {
		let t = await en(e.map((e) => da(e)));
		return h8(e, new Set(t.map((e) => e.id)), (e) => e.eventId);
	}
	async function nn(e) {
		let t = await en(e.map((e) => e.event));
		return h8(e, new Set(t.map((e) => e.id)), (e) => e.event.id);
	}
	async function rn(e) {
		return await Ct([e.event]), !await xt(e.event, { checkPostHistoryRepository: e.checkPostHistoryRepository }) && (wt(e.anchorEventId, [e.event], e.relayHints), !0);
	}
	function an(e, t = e) {
		at(dn(e, t)), _e(e, t, (e) => ({ ...ax(e, {
			visibleParent: !0,
			parentDeleted: !0,
			lastFetchedParentAt: Date.now()
		}) }));
	}
	function on(e, t) {
		at(dn(e, t)), _e(e, t, (e) => ({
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
	async function sn(e, t, n) {
		let a = n.parentEventId;
		if (!a) return !1;
		let o = D.getTargetSnapshot(a);
		if (o?.status === "deleted") return o.authorPubkey && (gt(o.authorPubkey, a), _t(a, o.authorPubkey, { revealKnownParent: !0 })), an(e.eventId, t), !0;
		let c = rt(G(k)[a] ?? null);
		if (c) {
			let a = vr({
				event: c.event,
				relayHints: c.relayUrls
			});
			if (!a || !r({
				child: n.event,
				parent: a
			}).valid) return on(e.eventId, t), !1;
			let l = y8([...c.relayUrls, ...function(e, t) {
				return Er.getRelayHints(e, t);
			}(e, n)]), u = await rn({
				anchorEventId: e.eventId,
				event: c.event,
				relayHints: l,
				checkPostHistoryRepository: c.authorPubkey === s()
			});
			return i() ? u ? (_e(e.eventId, t, (e) => ({ ...ax(e, {
				parentDeleted: e.parentDeleted,
				lastFetchedParentAt: o?.updatedAt ?? e.lastFetchedParentAt
			}) })), !0) : (an(e.eventId, t), !0) : !1;
		}
		if (!o) return !1;
		if (o.authorPubkey && ht(o.authorPubkey, a)) return an(e.eventId, t), !0;
		if (o.status === "resolved" && o.event) {
			let i = vr({
				event: o.event,
				relayHints: o.relayHints
			});
			if (!i || !r({
				child: n.event,
				parent: i
			}).valid) return on(e.eventId, t), !1;
			let a = ve({
				event: o.event,
				relayUrls: o.relayHints,
				sources: ["fetched-parent"],
				profile: o.profile
			});
			return be(a.eventId, a.parentEventId), _e(e.eventId, t, (e) => ({ ...ax(e, {
				parentDeleted: !1,
				lastFetchedParentAt: o.updatedAt ?? e.lastFetchedParentAt
			}) })), !0;
		}
		return o.status === "not-found" && (_e(e.eventId, t, (e) => ({ ...ax(e, {
			parentMissing: !0,
			parentDeleted: !1,
			lastFetchedParentAt: o.updatedAt ?? e.lastFetchedParentAt
		}) })), !0);
	}
	async function cn(e, t, n, a = {}) {
		let o = n.parentEventId;
		if (!o) return;
		let s = dn(e.eventId, t), c = N.getRequestId(), l = N.createParentRequestToken(s);
		_e(e.eventId, t, (e) => ({ ...function(e, t) {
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
		}(e, { showInitialLoading: !!a.showInitialLoading }) })), a.showInitialLoading && st(e.eventId, t), await ux({
			isActive: () => c === N.getRequestId() && l === N.getParentRequestToken(s) && i(),
			cleanup: () => {
				l === N.getParentRequestToken(s) && (at(s), N.deleteParentRequestToken(s, l));
			},
			onError: () => {
				{
					let n = {
						updateExpansion: (n) => _e(e.eventId, t, n),
						showInitialLoading: !!a.showInitialLoading,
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
			run: async ({ ensureActive: i }) => {
				let c = function(e, t, n) {
					let r = Er.buildContext(e, t, n);
					return r ? Er.toDescriptor(r, ee) : null;
				}(e, t, n);
				if (!c) return;
				let l = await D.ensureTarget(c, {
					force: !0,
					background: !a.showInitialLoading
				});
				if (!(!i() || (at(s), !l))) {
					if (l.status === "resolved" && l.event) {
						let i = vr({
							event: l.event,
							relayHints: l.relayHints
						});
						if (!i || !r({
							child: n.event,
							parent: i
						}).valid) {
							on(e.eventId, t);
							return;
						}
					}
					await fx({
						status: l.status === "deleted" ? "deleted" : l.status === "not-found" ? "not-found" : l.status === "resolved" && l.event ? "resolved" : "failed",
						strategies: ox({
							snapshot: l,
							parentEventId: o,
							showInitialLoading: !!a.showInitialLoading,
							updateExpansion: (n) => {
								_e(e.eventId, t, n);
							},
							hideEvent: gt,
							markParentDeletedForEvent: _t,
							setParentDeleted: () => {
								an(e.eventId, t);
							},
							isDeletedEvent: ht,
							upsertNode: () => ve({
								event: l.event,
								relayUrls: l.relayHints,
								sources: ["fetched-parent"],
								profile: l.profile
							}),
							upsertParentEdge: be
						})
					});
				}
			}
		});
	}
	async function ln(e, t, n = {}) {
		let r = t === e.eventId ? Ce(e) : G(k)[t];
		if (!r?.parentEventId) return;
		let i = ge(e.eventId, t);
		await hx({
			loading: i.loadingParent,
			revalidating: i.revalidatingParent,
			onInFlight: () => {
				_e(e.eventId, t, (e) => ({
					...e,
					visibleParent: !0,
					showParentLoadingIndicator: !1
				}));
			},
			onLoadingInFlight: () => {
				st(e.eventId, t);
			},
			shouldHandleLoadedState: !n.force && i.loadedParent,
			handleLoadedState: async () => i.parentDeleted ? (an(e.eventId, t), !0) : (_e(e.eventId, t, (e) => ({
				...e,
				visibleParent: !0,
				showParentLoadingIndicator: !1
			})), lx({
				hasVisibleData: await sn(e, t, r),
				lastFetchedAt: i.lastFetchedParentAt,
				ttlMs: Tx
			}) && cn(e, t, r), !0),
			prepareFreshLoadState: () => {
				_e(e.eventId, t, (e) => ({
					...e,
					visibleParent: !0,
					loadingParent: !0,
					parentError: null,
					parentMissing: !1,
					parentDeleted: !1,
					showParentLoadingIndicator: !1
				})), st(e.eventId, t);
			},
			displayCachedForFreshLoad: async () => ({
				displayedCached: await sn(e, t, r),
				lastFetchedAt: ge(e.eventId, t).lastFetchedParentAt
			}),
			force: !!n.force,
			ttlMs: Tx,
			awaitWhenInitialLoading: !0,
			runRevalidate: ({ showInitialLoading: n }) => cn(e, t, r, { showInitialLoading: n })
		});
	}
	async function un(e, t = {}) {
		await ln(e, e.eventId, t);
	}
	function fn(e, t) {
		at(dn(e, t)), _e(e, t, (e) => ({
			...e,
			visibleParent: !1,
			showParentLoadingIndicator: !1
		}));
	}
	async function mn(e) {
		try {
			return {
				metadata: await v.get(e),
				readFailed: !1
			};
		} catch {
			return {
				metadata: null,
				readFailed: !0
			};
		}
	}
	async function hn(e, t) {
		let { metadata: n, readFailed: r } = await mn(e);
		return r ? null : n ? n.completeness === "complete" ? n.fetchedAt : null : S8(t);
	}
	async function gn(e, t, n, r = {}) {
		let a = await d.getDirectReplyRecords(t);
		wt(e.eventId, a.map((e) => da(e)), it(e, n));
		let o = await tn(a);
		if (!i() || o.length === 0) return !1;
		let s = await lr(n, o, ["reply-db"], { resolveProfiles: !r.prefetchOnly });
		if (!i() || s.length === 0) return !1;
		if (!i()) return !0;
		let c = await hn(t, s);
		return i() && _e(e.eventId, t, (e) => ({ ..._8(e, {
			visibleChildren: !r.prefetchOnly || e.visibleChildren,
			lastFetchedChildrenAt: c
		}) })), !0;
	}
	async function yn(e, t, n, r = {}) {
		let a = dn(e.eventId, t), o = N.getRequestId(), s = N.createChildRequestToken(a), u = Date.now();
		_e(e.eventId, t, (e) => ({ ...g8(e, {
			showInitialLoading: !!r.showInitialLoading,
			prefetchOnly: !!r.prefetchOnly
		}) })), await ux({
			isActive: () => o === N.getRequestId() && N.getChildRequestToken(a) === s && i(),
			cleanup: () => {
				N.deleteChildrenFetchTask(a), N.deleteChildRequestToken(a), Cn(e.eventId, t);
			},
			onError: function(e) {
				return (t) => {
					t instanceof Sx ? e.updateExpansion((e) => ({ ...v8(e, { nextError: e.childrenError }) })) : sx({
						...e,
						errorCode: "fetch_failed"
					});
				};
			}({
				updateExpansion: (n) => _e(e.eventId, t, n),
				showInitialLoading: !!r.showInitialLoading,
				prefetchOnly: !!r.prefetchOnly
			}),
			run: async ({ ensureActive: i }) => {
				var o, s;
				if (!i()) return;
				let f = c();
				if (!f) {
					_e(e.eventId, t, (e) => ({ ...v8(e, { nextError: r.showInitialLoading && !r.prefetchOnly ? "nostr_not_ready" : null }) }));
					return;
				}
				let p = vn(ea), m = S.fetchDirectReplies(f, {
					eventId: t,
					createdAt: n.event.created_at,
					relayHints: it(e, n),
					parents: [ye({
						event: n.event,
						relayHints: it(e, n)
					})].filter((e) => e !== null),
					relayConfig: l()
				});
				N.replaceChildrenFetchTask(a, m);
				let g = await m.promise;
				if (N.deleteChildrenFetchTask(a), !i()) return;
				Cx(g.status), wt(e.eventId, g.events.map((e) => e.event), [...it(e, n), ...g.relayUrls]);
				let _ = await nn(g.events);
				g.events.length > 0 && await h.upsertChildInteractions({
					parentEventId: t,
					events: _,
					fetchedAt: g.status === "partial" ? null : g.fetchedAt,
					expectedChildGeneration: await p
				});
				let y = x8(await v.save({
					parentEventId: t,
					completeness: wx(g.status),
					fetchedAt: g.fetchedAt,
					requestStartedAt: u
				})), b = await tn(await d.getDirectReplyRecords(t));
				i() && (b.length > 0 && await lr(n, b, ["reply-db", "fetched-child"], { resolveProfiles: !r.prefetchOnly }), await fx({
					status: (o = {
						nextRecordsLength: b.length,
						resultEventsLength: g.events.length
					}).nextRecordsLength > 0 ? "resolved" : o.resultEventsLength > 0 ? "deleted" : "not-found",
					strategies: function(e) {
						let t = () => {
							e.updateExpansion((t) => ({ ..._8(t, {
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
						fetchedAt: y,
						prefetchOnly: !!r.prefetchOnly,
						updateExpansion: (n) => {
							_e(e.eventId, t, n);
						},
						prefetchChildReplyCounts: () => {
							rr(e, t);
						}
					})
				}), (s = {
					anchorEventId: e.eventId,
					nodeEventId: t,
					effectiveFetchedAt: y,
					replyCount: b.length
				}).effectiveFetchedAt !== null || s.replyCount > 0 || _e(s.anchorEventId, s.nodeEventId, (e) => ({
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
	function bn(e, t) {
		se.add(dn(e, t));
	}
	function xn(e, t) {
		se.delete(dn(e, t));
	}
	function Sn(e, t) {
		return se.has(dn(e, t));
	}
	function Cn(e, t) {
		ce.delete(dn(e, t));
	}
	function wn(e, t) {
		return ce.has(dn(e, t));
	}
	function Tn(e, t) {
		if (!wn(e.eventId, t)) return;
		let n = dn(e.eventId, t);
		if (N.getChildRequestToken(n) !== void 0) return;
		let r = ge(e.eventId, t);
		Cn(e.eventId, t), i() && r.visibleChildren && tr(e, t, { force: !0 });
	}
	function En(e, t, n) {
		let r = dn(e.eventId, t);
		return N.getChildRequestToken(r) === void 0 && !Sn(e.eventId, t) ? !1 : (n || (function(e, t) {
			ce.add(dn(e, t));
		}(e.eventId, t), _e(e.eventId, t, (e) => ({
			...e,
			visibleChildren: !0
		}))), !0);
	}
	function er(e, t) {
		return t === e.eventId ? Ce(e) : G(k)[t];
	}
	async function tr(e, t, n = {}) {
		let r = er(e, t);
		if (!r || En(e, t, !!n.prefetchOnly)) return;
		let i = ge(e.eventId, t);
		await hx({
			loading: i.loadingChildren,
			revalidating: i.revalidatingChildren,
			onInFlight: n.prefetchOnly ? () => void 0 : () => {
				_e(e.eventId, t, (e) => ({
					...e,
					visibleChildren: !0
				}));
			},
			shouldHandleLoadedState: !n.force && i.loadedChildren,
			handleLoadedState: async () => {
				if (n.prefetchOnly) return !0;
				let a = lt(t).length > 0;
				return _e(e.eventId, t, (e) => ({
					...e,
					visibleChildren: a
				})), a && rr(e, t), lx({
					hasVisibleData: !0,
					lastFetchedAt: i.lastFetchedChildrenAt,
					ttlMs: Tx
				}) && yn(e, t, r), !0;
			},
			prepareFreshLoadState: () => void 0,
			displayCachedForFreshLoad: async () => ({
				displayedCached: await gn(e, t, r, n),
				lastFetchedAt: ge(e.eventId, t).lastFetchedChildrenAt
			}),
			force: !!n.force,
			ttlMs: Tx,
			prefetchOnly: !!n.prefetchOnly,
			awaitWhenInitialLoading: !1,
			onSkipPrefetchReplyCounts: () => {
				rr(e, t);
			},
			runRevalidate: ({ showInitialLoading: i }) => yn(e, t, r, {
				prefetchOnly: n.prefetchOnly,
				showInitialLoading: i
			})
		});
	}
	async function nr(e, t = {}) {
		await tr(e, e.eventId, t);
	}
	async function rr(e, t) {
		let n = dn(e.eventId, t);
		if (!oe.has(n)) {
			oe.add(n);
			try {
				await ir(e, t);
			} finally {
				oe.delete(n);
			}
		}
	}
	async function ir(e, t) {
		let n = Date.now(), r = N.getRequestId(), a = lt(t).filter((t) => {
			let r = ge(e.eventId, t), i = typeof r.lastFetchedChildrenAt == "number" && n - r.lastFetchedChildrenAt < xx;
			return !r.loadedChildren && !r.loadingChildren && !r.revalidatingChildren && !i;
		});
		if (a.length === 0) return;
		for (let t of a) bn(e.eventId, t);
		let o = [];
		if (await Promise.all(a.map(async (t) => {
			try {
				if (!i()) {
					xn(e.eventId, t);
					return;
				}
				let n = await ar(e, t), a = ge(e.eventId, t), s = typeof a.lastFetchedChildrenAt == "number" && Date.now() - a.lastFetchedChildrenAt < xx, c = !n || a.lastFetchedChildrenAt === null;
				c && r === N.getRequestId() && i() && Sn(e.eventId, t) && N.getChildRequestToken(dn(e.eventId, t)) === void 0 && !a.loadingChildren && !a.revalidatingChildren && (!a.loadedChildren || a.lastFetchedChildrenAt === null) && !s ? o.push(t) : (xn(e.eventId, t), c ? Tn(e, t) : Cn(e.eventId, t));
			} catch {
				xn(e.eventId, t), Tn(e, t);
			}
		})), o.sort((t, n) => Number(wn(e.eventId, n)) - Number(wn(e.eventId, t))), o.splice(_x).forEach((t) => {
			xn(e.eventId, t), Tn(e, t);
		}), !i() || o.length === 0) {
			o.forEach((t) => {
				xn(e.eventId, t), Tn(e, t);
			});
			return;
		}
		let s = Tt(o, yx), c = 0, l = Math.min(vx, s.length), u = async () => {
			for (; i();) {
				let t = c;
				c += 1;
				let n = s[t];
				if (!n) return;
				await cr(e, n);
			}
		};
		try {
			await Promise.all(Array.from({ length: l }, () => u()));
		} finally {
			a.forEach((t) => xn(e.eventId, t));
		}
	}
	async function ar(e, t) {
		let n = await d.getDirectReplyRecords(t), { metadata: r, readFailed: a } = await mn(t);
		if (!i()) return !1;
		let o = await tn(n), s = G(k)[t];
		if (!i() || !s || o.length === 0 && !r) return !1;
		let c = await lr(s, o, ["reply-db"], { resolveProfiles: !1 });
		if (!i() || c.length === 0 && !r) return !1;
		let l = a ? null : r ? r.completeness === "complete" ? r.fetchedAt : null : S8(c);
		return i() && _e(e.eventId, t, (e) => ({ ..._8(e, { lastFetchedChildrenAt: l }) })), !0;
	}
	function or(e) {
		let t = E8({
			nodesById: G(k),
			parentByChildId: G(A),
			childrenByParentId: G(te),
			expansionByAnchorNodeKey: G(j),
			reactionSummaryByParentId: G(le),
			reactionRecordsByParentId: G(ue),
			reactionProfilesByPubkey: G(M),
			reactionReadModelByParentId: G(de),
			deletedEventIdsByPubkey: G(ne)
		}, e);
		t.nodesById !== G(k) && $(k, t.nodesById), t.parentByChildId !== G(A) && $(A, t.parentByChildId), t.childrenByParentId !== G(te) && $(te, t.childrenByParentId), t.expansionByAnchorNodeKey !== G(j) && $(j, t.expansionByAnchorNodeKey), $(le, t.reactionSummaryByParentId), $(ue, t.reactionRecordsByParentId), $(M, t.reactionProfilesByPubkey), $(de, t.reactionReadModelByParentId);
	}
	async function sr(e, t, n = () => !0) {
		if (!i() || e.length === 0) return;
		let r = function(e, t) {
			let n = new Set(e.map((e) => e.eventId));
			return (t && t.length > 0 ? Array.from(new Set(t)) : Array.from(n)).filter((e) => n.has(e));
		}(e, t);
		if (r.length === 0) return;
		let a = N.getRequestId(), o = !!t?.length, s = new Map(e.map((e) => [e.eventId, e]));
		await dx({
			items: r,
			isActive: () => a === N.getRequestId() && i() && n(),
			run: async ({ ensureActive: e }) => {
				let t = r.flatMap((t) => {
					let n = s.get(t);
					if (!n || !e()) return [];
					let r = dn(n.eventId, t), i = ge(n.eventId, t);
					return !o && (ae.has(r) || i.loadedChildren || i.loadingChildren || i.revalidatingChildren) ? (ae.add(r), []) : (ae.add(r), [{
						parentEventId: t,
						post: n
					}]);
				});
				if (t.length === 0 || !e()) return;
				let n = t.map(({ parentEventId: e }) => e), i = h.getChildInteractionsForParents ? await h.getChildInteractionsForParents(n) : (await Promise.all(n.map(async (e) => {
					let [t, n] = await Promise.all([tc(e, m), d.getDirectReplyRecords(e)]);
					return [...t, ...n];
				}))).flat();
				if (!e()) return;
				let a = [], c = /* @__PURE__ */ new Set();
				try {
					a = v.getForParentEventIds ? await v.getForParentEventIds(n) : (await Promise.all(n.map((e) => mn(e)))).flatMap(({ metadata: e, readFailed: t }, r) => t ? (c.add(n[r]), []) : e ? [e] : []);
				} catch {
					for (let e of n) c.add(e);
				}
				if (!e()) return;
				let l = C8(await tn(i), n);
				if (!e()) return;
				let u = new Map(t.map(({ parentEventId: e, post: t }) => [e, Se(t)])), { reactionRecordsByParentId: f, directReplyRecordsByParentId: p, invalidDirectReplyRecordIds: g, reactionAuthorPubkeys: _, profileRelayUrlsByPubkey: y } = T8({
					parentEventIds: n,
					anchorNodesByParentId: u,
					visibleRecordsByParentId: l
				});
				if (g.length > 0 && (await ia(h, g), !e())) return;
				let b = _.size > 0 ? await Te.getProfiles(Array.from(_), { allowBackgroundRefresh: !1 }) : {};
				if (!e()) return;
				let x = /* @__PURE__ */ new Map();
				for (let [e, t] of y) x.set(e, T.ensureProfile(e, t));
				or({
					postsByParentId: s,
					targetParentIds: n,
					anchorNodesByParentId: u,
					reactionRecordsByParentId: f,
					directReplyRecordsByParentId: p,
					metadataByParentId: new Map(a.map((e) => [e.parentEventId, e])),
					metadataReadFailedParentIds: c,
					cachedReactionProfilesByPubkey: b,
					knownNodeProfilesByPubkey: x
				});
			}
		});
	}
	async function cr(e, t) {
		let n = t.map((e) => G(k)[e]).filter((e) => !!e);
		if (n.length === 0) return;
		let r = N.getRequestId(), a = Date.now(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), u = !1, f = !1, p = `${e.eventId}:children-prefetch:${t.join(",")}`, m = () => u || r !== N.getRequestId() || !i() ? !1 : t.every((t) => Sn(e.eventId, t) && N.getChildRequestToken(dn(e.eventId, t)) === o.get(t)), g = (n) => {
			for (let r of t) sx({
				updateExpansion: (t) => _e(e.eventId, r, t),
				showInitialLoading: !1,
				prefetchOnly: !0,
				errorCode: n
			});
		};
		await dx({
			items: t,
			isActive: m,
			prepareItem: (t) => {
				let n = dn(e.eventId, t), r = N.createChildRequestToken(n);
				return o.set(t, r), _e(e.eventId, t, (e) => ({ ...g8(e, {
					showInitialLoading: !1,
					prefetchOnly: !0
				}) })), r;
			},
			completeBatch: (n) => {
				if (n && m()) for (let r of t) _e(e.eventId, r, (e) => ({ ..._8(e, {
					loadedChildren: n && nx({
						effectiveFetchedAt: s.get(r) ?? null,
						visibleChildCount: lt(r).length
					}),
					revalidatingChildren: !1,
					lastFetchedChildrenAt: s.get(r) ?? null
				}) }));
			},
			cleanupItem: (t, n) => {
				let r = dn(e.eventId, t);
				N.getChildRequestToken(r) === n && N.deleteChildRequestToken(r), xn(e.eventId, t), f || u ? Cn(e.eventId, t) : Tn(e, t);
			},
			cleanup: () => {
				N.deleteChildrenFetchTask(p);
			},
			onError: () => {
				g("fetch_failed");
			},
			run: async ({ ensureActive: r }) => {
				if (!r()) return;
				let i = c();
				if (!i) {
					g("nostr_not_ready");
					return;
				}
				let o = vn(ea), m = function(e, t) {
					return wc.sanitizeExternalRelayUrls([
						...t.flatMap((e) => {
							let t = yc(e.event);
							return [...e.relayUrls, ...t.relayHints];
						}),
						...e.relayHints,
						...e.acceptedRelays,
						...e.fetchedRelays ?? []
					], { limit: bx });
				}(e, n), _ = S.fetchDirectReplies(i, ex({
					batchEventIds: t,
					batchNodes: n,
					relayHints: m,
					relayConfig: l()
				}));
				N.replaceChildrenFetchTask(p, _);
				let y = await _.promise;
				if (N.deleteChildrenFetchTask(p), !r()) return;
				if (y.status === "cancelled") {
					u = !0;
					for (let n of t) _e(e.eventId, n, (e) => ({ ...v8(e, { nextError: e.childrenError }) }));
					return;
				}
				Cx(y.status);
				let b = function(e, t) {
					let n = new Set(t);
					return e.filter((e) => n.has(e.parentEventId) && e.event.id !== e.parentEventId);
				}(y.events, t);
				b.length > 0 && await wt(e.eventId, b.map((e) => e.event), [...m, ...y.relayUrls], `children-prefetch:${t.join(",")}`);
				let x = await nn(b);
				if (!r()) return;
				let C = tx({
					batchEventIds: t,
					directReplyItems: b,
					visibleItems: x
				});
				for (let e of t) {
					let t = C.get(e) ?? [];
					if (t.length > 0 && await h.upsertChildInteractions({
						parentEventId: e,
						events: t,
						fetchedAt: y.status === "partial" ? null : y.fetchedAt,
						expectedChildGeneration: await o
					}), !r()) return;
					let n = await v.save({
						parentEventId: e,
						completeness: wx(y.status),
						fetchedAt: y.fetchedAt,
						requestStartedAt: a
					});
					s.set(e, x8(n));
					let i = await tn(await d.getDirectReplyRecords(e)), c = G(k)[e];
					c && await lr(c, i, ["reply-db", "fetched-child"], { resolveProfiles: !1 });
				}
				r() && (f = !0);
			}
		});
	}
	async function lr(e, t, n, r = {}) {
		let i = e.eventId, a = [], o = [], s = r.resolveProfiles !== !1;
		for (let r of t) {
			let t = da(r);
			if (!w8({
				parentNode: e,
				record: r
			})) {
				await h.deleteChildInteractionByEventId(r.eventId);
				continue;
			}
			if (ht(t.pubkey, t.id)) continue;
			let c = s ? await nt({
				event: t,
				relayUrls: r.relayUrls,
				sources: n
			}) : ve({
				event: t,
				relayUrls: y8(r.relayUrls),
				sources: n
			});
			s || et(t, y8(r.relayUrls)), c.eventId !== i && (be(c.eventId, i), a.push(c.eventId), o.push(r));
		}
		return xe(i, a), o;
	}
	function ur(e, t) {
		Cn(e, t), _e(e, t, (e) => ({
			...e,
			visibleChildren: !1
		}));
	}
	ts(() => {
		i() && $(re, D.getScopeRevision(ee), !0);
	}), ts(() => {
		if (i()) {
			G(re);
			for (let e of Object.keys(G(j))) {
				let [t, n] = e.split(":"), r = G(k)[n]?.parentEventId;
				if (!r) continue;
				let i = D.getTargetSnapshot(r);
				i?.status === "deleted" && (ge(t, n).parentDeleted || (i.authorPubkey && (gt(i.authorPubkey, r), _t(r, i.authorPubkey, { revealKnownParent: !0 })), an(t, n)));
			}
		}
	});
	function fr() {
		pe.forEach((e) => e.cancel()), pe.clear(), $(fe, {}, !0), N.incrementRequestId(), D.invalidateScope(ee), N.cancelAndClearFetchTasks(), N.clearChildRequestTokens(), N.clearParentRequestTokens(), se.clear(), ce.clear(), E && T.reset(), ie.clearAll(), $(j, Object.fromEntries(Object.entries(G(j)).map(([e, t]) => [e, {
			...t,
			loadingParent: !1,
			loadingChildren: !1,
			revalidatingParent: !1,
			revalidatingChildren: !1,
			showParentLoadingIndicator: !1
		}])));
	}
	ts(() => (s(), c(), () => {
		pe.forEach((e) => e.cancel()), pe.clear(), $(fe, {}, !0);
	}));
	function pr() {
		fr(), O && D.reset(), N.incrementRequestId(), me.clear(), $(k, {}), $(A, {}), $(te, {}), $(j, {}), $(ne, {}), $(le, {}), $(ue, {}), $(M, {}), $(de, {}), ae.clear(), oe.clear();
	}
	return ts(() => {
		o() || To(pr);
	}), ts(() => {
		if (i()) return () => {
			fr();
		};
	}), es(() => {
		D.invalidateScope(ee), fr(), tt(), O && D.reset(), E && T.dispose();
	}), {
		getAnchorState: function(e) {
			let t = function(e, t) {
				return ds(e, t);
			}(me.get(e.eventId), mt(e));
			return me.set(e.eventId, t), t;
		},
		refreshRelatedEvents: function(r, o = r.eventId) {
			let f = pe.get(o);
			if (f) return f.promise;
			let p = er(r, o), g = c();
			if (!p || !g) return $(fe, {
				...G(fe),
				[o]: "failed"
			}, !0), Promise.resolve();
			let y = s(), b = N.getRequestId(), x = !1, S, C = () => !x && i() && y === s() && g === c() && b === N.getRequestId();
			$(fe, {
				...G(fe),
				[o]: "loading"
			}, !0);
			let w = Date.now(), T = {
				cancel() {
					x = !0, S?.cancel();
				},
				promise: Promise.resolve()
			};
			return pe.set(o, T), T.promise = (async () => {
				try {
					let i = await vn(ea), [s, c] = await Promise.all([d.getDirectReplyRecords(o), tc(o, m)]);
					if (!C()) return;
					S = n(g, {
						event: p.event,
						knownChildren: [...s, ...c].map((e) => ({
							event: da(e),
							relayUrls: e.relayUrls
						})),
						relayHints: it(r, p),
						relayConfig: l()
					});
					let f = await S.promise;
					if (!C() || f.status === "cancelled" || (await _.upsertValidDeletionRequests({
						targetEvents: f.targets,
						deletionEvents: f.deletions,
						fetchedAt: f.fetchedAt
					}), !C()) || (await Ct(f.targets), !C())) return;
					for (let e of f.targets) {
						let n = f.deletions.find((t) => a(t.event, e));
						if (n) {
							if (await u.markDeleted(e.id, n.event.id, n.event.created_at * 1e3), !C()) return;
							t?.(e.id, n.event.created_at * 1e3, n.event.id);
						}
					}
					let y = f.events.filter((e) => !ht(e.event.pubkey, e.event.id));
					if (y.length > 0 && await h.upsertChildInteractions({
						parentEventId: o,
						events: y,
						reactionTarget: {
							eventId: o,
							targetAuthorPubkey: p.event.pubkey,
							targetKind: p.event.kind
						},
						fetchedAt: f.repliesComplete ? f.fetchedAt : null,
						expectedChildGeneration: i
					}), !C() || (await v.save({
						parentEventId: o,
						completeness: f.repliesComplete ? "complete" : "partial",
						fetchedAt: f.fetchedAt,
						requestStartedAt: w
					}), !C()) || (await sr([{
						...r,
						id: o,
						eventId: o,
						pubkeyHex: p.event.pubkey,
						kind: p.event.kind,
						content: p.event.content,
						tags: p.event.tags,
						createdAt: p.event.created_at,
						postedAt: p.event.created_at * 1e3,
						rawEvent: p.event
					}], [o], C), !C())) return;
					let b = await tn(await d.getDirectReplyRecords(o));
					if (!C() || (await lr(p, b, ["reply-db"], { resolveProfiles: !1 }), !C())) return;
					_e(r.eventId, o, (e) => _8(e, {
						visibleChildren: !0,
						lastFetchedChildrenAt: f.repliesComplete ? f.fetchedAt : null
					})), $(fe, {
						...G(fe),
						[o]: f.status
					}, !0), e?.(f.status);
				} catch {
					C() && $(fe, {
						...G(fe),
						[o]: "failed"
					}, !0);
				} finally {
					pe.get(o) === T && pe.delete(o);
				}
			})(), T.promise;
		},
		toggleParent: async function(e) {
			ge(e.eventId, e.eventId).visibleParent ? function(e) {
				fn(e.eventId, e.eventId);
			}(e) : await un(e);
		},
		retryParent: function(e) {
			un(e, { force: !0 });
		},
		toggleNodeParent: async function(e, t) {
			ge(e.eventId, t).visibleParent ? fn(e.eventId, t) : await ln(e, t);
		},
		retryNodeParent: function(e, t) {
			ln(e, t, { force: !0 });
		},
		toggleChildren: function(e) {
			ge(e.eventId, e.eventId).visibleChildren ? function(e) {
				ur(e.eventId, e.eventId);
			}(e) : nr(e);
		},
		retryChildren: function(e) {
			nr(e, { force: !0 });
		},
		toggleNodeChildren: function(e, t) {
			ge(e.eventId, t).visibleChildren ? ur(e.eventId, t) : tr(e, t);
		},
		retryNodeChildren: function(e, t) {
			tr(e, t, { force: !0 });
		},
		recordPostedReply: async function(e, t = []) {
			if (!e?.id || ![
				1,
				42,
				1111
			].includes(e.kind)) return !0;
			let n = yc(e), a = n.parentId;
			if (!a) return !0;
			let o = t.find((e) => e.eventId === a) ?? null, s = Object.keys(G(j)).filter((e) => e.endsWith(`:${a}`));
			if (!o && s.length === 0) return !1;
			let c = D.getTargetSnapshot(a), l = o ? G(k)[a] ?? va({
				event: f(o),
				relayUrls: y8([
					...o.relayHints,
					...o.acceptedRelays,
					...o.fetchedRelays ?? []
				]),
				sources: ["history-record"]
			}) : G(k)[a] ?? (c?.status === "resolved" && c.event ? va({
				event: c.event,
				relayUrls: c.relayHints,
				sources: ["fetched-parent"]
			}) : null);
			if (!l) return !1;
			let u = vr({
				event: l.event,
				relayHints: l.relayUrls
			});
			if (!u || !r({
				child: e,
				parent: u
			}).valid) return !1;
			let p = await vn(ea);
			if ((await en([e])).length === 0) return !1;
			await h.upsertChildInteractions({
				parentEventId: a,
				expectedChildGeneration: p,
				events: [{
					event: e,
					relayUrls: n.relayHints
				}]
			});
			let m = await tn(await d.getDirectReplyRecords(a));
			if (!i()) return !1;
			await lr(l, m, ["reply-db", "posted-reply"]);
			let g = (e, t) => {
				_e(e, t, (e) => ({
					...e,
					loadedChildren: !0,
					loadingChildren: !1,
					childrenError: null
				}));
			};
			o && g(o.eventId, o.eventId);
			for (let e of s) {
				let t = e.indexOf(":");
				t < 0 || g(e.slice(0, t), e.slice(t + 1));
			}
			return !0;
		},
		recordDeletedEvent: async function(e) {
			e.eventId && e.authorPubkey && (function(e) {
				for (let t of ce) t.endsWith(`:${e}`) && ce.delete(t);
			}(e.eventId), gt(e.authorPubkey, e.eventId), yt(e.eventId), _t(e.eventId, e.authorPubkey, { revealKnownParent: !0 }), e.deletionEvent && await _.upsertValidDeletionRequests({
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
			}), await h.deleteChildInteractionByEventId(e.eventId));
		},
		loadCachedChildInteractionStateForPosts: sr,
		cancelCurrentGraphFetches: fr,
		resetState: pr
	};
}
function n5(e) {
	return !!e && typeof e.use == "function";
}
function r5({ getShow: e, getPubkeyHex: t, getRxNostr: n, getRelayConfig: r, getPosts: i, onSavedInboundInteractions: a = () => void 0, reconcileDirectReplyCandidates: o }) {
	let s = fo({
		status: "idle",
		activePubkeyHex: null,
		hasStartedInitialDialogBootstrap: !1
	}), c = null, l = 0;
	function d() {
		l += 1, c?.cancel(), c = null, s.status = "idle";
	}
	async function f(f) {
		let p = t(), m = n(), h = l, g = () => e() && h === l && t() === p && n() === m;
		if (!e() || !p || !n5(m) || i().length === 0) return;
		if (f === "dialog-open-refresh") {
			let e = await _.get(p);
			if (typeof e?.lastDialogRefreshAt == "number" && Date.now() - e.lastDialogRefreshAt < 6e4) return;
		}
		if (!g()) return;
		d();
		let v = ++l;
		s.status = "syncing";
		let y = f === "dialog-open-refresh" ? u.runInbound(m, {
			ownerPubkeyHex: p,
			relayConfig: r(),
			reason: f,
			reconcileDirectReplyCandidates: o
		}) : {
			...st.syncRecent(m, {
				ownerPubkeyHex: p,
				relayConfig: r(),
				reason: f,
				reconcileDirectReplyCandidates: o
			}),
			joinedExisting: !1
		};
		c = y;
		let b = await y.promise;
		v === l && c === y && e() && t() === p && (c = null, s.status = "idle", y.joinedExisting || b.status === "cancelled" || b.changedParentEventIds.length === 0 || (await a(b.changedParentEventIds), v === l && e() && t() === p && n() === m && oi({
			source: "dialog-inbound-sync",
			parentEventIds: b.changedParentEventIds,
			rxNostr: m,
			relayConfig: r(),
			isActive: () => e() && v === l && t() === p && n() === m
		}).then((r) => {
			if (!(r.status === "cancelled" || r.deletedReactionEventIds.length === 0 && r.deletedReplyEventIds.length === 0 || v !== l || !e() || t() !== p || n() !== m)) return Promise.resolve(a(b.changedParentEventIds)).catch(() => void 0);
		}).catch(() => void 0)));
	}
	async function p() {
		let r = t();
		if (!r) return;
		let i = l, a = n(), o = await _.get(r);
		i === l && e() && t() === r && n() === a && await f(o?.lastSyncedAt ? "dialog-open-refresh" : "initial-dialog-bootstrap");
	}
	return ts(() => {
		let e = t() ?? null;
		e !== s.activePubkeyHex && (d(), s.activePubkeyHex = e, s.hasStartedInitialDialogBootstrap = !1);
	}), ts(() => {
		e() ? t() && n5(n()) && i().length !== 0 && (s.hasStartedInitialDialogBootstrap || (s.hasStartedInitialDialogBootstrap = !0, p())) : (d(), s.hasStartedInitialDialogBootstrap = !1);
	}), {
		state: s,
		cancelCurrentSync: d,
		runSync: f
	};
}
var i5 = {
	status: "valid",
	ruleVersion: 1
}, a5 = {
	status: "invalid",
	ruleVersion: 1
};
function o5(e) {
	return e?.status === "valid" && e.ruleVersion === 1;
}
function s5(e) {
	if (vc(e)) try {
		return `nostr:${nt(e)} ${e.id} ${e.sig}`;
	} catch {}
	try {
		return `raw:${JSON.stringify(e)}`;
	} catch {
		return "raw:unserializable";
	}
}
function c5(e) {
	if (!vc(e)) return { ...a5 };
	try {
		let t = hc(e);
		return Sc(t) && nt(t) === t.id && xc(t) ? { ...i5 } : { ...a5 };
	} catch {
		return { ...a5 };
	}
}
async function l5(e, t) {
	for (let { id: n, fingerprint: r, verification: i } of e) {
		let e = await t.get(n);
		e && s5(e.rawEvent) === r && await t.update(n, { rawEventVerification: i });
	}
}
function u5(e, t) {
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
}
async function d5(e, t, n, r) {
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
			await (n.transaction?.post ?? (async (e) => e()))(() => l5(e, n.post));
		}
		if (l.length > 0) {
			let e = l.splice(0);
			await (n.transaction?.deletion ?? (async (e) => e()))(() => l5(e, n.deletion));
		}
	}
	r?.({
		phase: "verifying",
		processed: o,
		total: a
	});
	for (let e of i) {
		let t = s5(e.record.rawEvent), n = s.get(t) ?? c5(e.record.rawEvent);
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
function f5(e, t) {
	if (!vc(e) || e.kind !== t) return !1;
	try {
		return Sc(e) && nt(e) === e.id;
	} catch {
		return !1;
	}
}
function p5(e, t) {
	return e.created_at === t.created_at ? e.id === t.id ? 0 : e.id < t.id ? -1 : 1 : e.created_at - t.created_at;
}
function m5(e) {
	return e.rawEvent !== null && e.rawEvent !== void 0;
}
function h5(e, t, n) {
	return !o5(e.rawEventVerification) || !f5(t, 5) || t.pubkey !== n || e.targetAuthorPubkey !== n || e.deletionEventPubkey !== n || t.id !== e.deletionEventId ? !1 : br(t).includes(e.targetEventId);
}
function g5(e, t) {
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
}
async function _5(e, t, n, r = {}) {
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
	}, a = [], o = [], s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = t.filter((t) => t.pubkeyHex === e), d = n.filter((t) => t.targetAuthorPubkey === e), f = new Map((r.sensitivePayloadRecords ?? []).filter((t) => t.pubkeyHex === e && t.deletedAt === void 0).map((e) => [e.id, e])), p = /* @__PURE__ */ new Set();
	for (let e of u) {
		if (!le(e.kind)) continue;
		if (!o5(e.rawEventVerification) || !pc(e.rawEvent, e) || !f5(e.rawEvent, e.kind)) {
			i.skippedPostCount += 1;
			continue;
		}
		a.push(hc(e.rawEvent)), s.add(e.eventId), i.exportedPostEventCount += 1;
		let t = e.rawEvent, n = ve(t);
		if (!n) continue;
		let r = f.get(n.eventId)?.rawEvent;
		!r || !w(t, r, n.eventId) ? i.missingPayloadEventCount += 1 : p.has(r.id) || (p.add(r.id), a.push(hc(r)), i.exportedPayloadEventCount += 1);
	}
	let m = /* @__PURE__ */ new Map();
	for (let e of d) {
		let t = m.get(e.deletionEventId) ?? [];
		t.push(e), m.set(e.deletionEventId, t);
	}
	for (let t of m.values()) {
		let n = t.find((t) => h5(t, t.rawEvent, e));
		if (n) {
			let e = hc(n.rawEvent);
			o.push(e);
			for (let t of br(e)) c.add(t);
			i.exportedDeletionEventCount += 1;
		} else {
			for (let e of t) l.add(e.targetEventId);
			t.every((e) => !m5(e)) ? i.missingDeletionRawEventCount += 1 : i.invalidDeletionRawEventCount += 1;
		}
	}
	let h = /* @__PURE__ */ new Set();
	for (let e of u) le(e.kind) && e.deletedAt !== void 0 && s.has(e.eventId) && !c.has(e.eventId) && !l.has(e.eventId) && h.add(e.eventId);
	i.missingDeletionRawEventCount += h.size, a.sort(p5), o.sort(p5);
	let g = [...a, ...o];
	return i.exportedEventCount = g.length, i.isPartial = i.skippedPostCount > 0 || i.missingDeletionRawEventCount > 0 || i.invalidDeletionRawEventCount > 0 || i.missingPayloadEventCount > 0, r.onProgress?.({ phase: "creating" }), {
		result: i,
		...g5(g, r.includeJsonl === !0)
	};
}
async function v5(e) {
	let t = e.postRecords.filter((t) => t.pubkeyHex === e.pubkeyHex), n = e.deletionRecords.filter((t) => t.targetAuthorPubkey === e.pubkeyHex);
	return await d5(t, n, e.verificationStores ?? u5(t, n), e.onProgress), _5(e.pubkeyHex, t, n, e);
}
function y5() {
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
var b5 = new class {
	postHistoryRepository;
	deletionRequestsRepository;
	workerFactory;
	sensitivePayloadRepository;
	constructor(e = {}) {
		this.postHistoryRepository = e.postHistoryRepository ?? wr, this.deletionRequestsRepository = e.deletionRequestsRepository ?? bi, this.workerFactory = e.workerFactory ?? (() => new Worker(new URL(
			/* @vite-ignore */
			new URL("postHistoryJsonlExportWorker-9zve7o_7.js", import.meta.url).href,
			"" + import.meta.url
		), { type: "module" })), this.sensitivePayloadRepository = e.sensitivePayloadRepository ?? bn;
	}
	exportForPubkeyInWorker(e, t = {}) {
		if (!e) {
			let { jsonl: e, ...t } = y5();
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
		if (!e) return y5();
		let [t, n, r] = await Promise.all([
			this.postHistoryRepository.getAll({ pubkeyHex: e }),
			this.deletionRequestsRepository.getAllForTargetAuthorPubkey(e),
			this.sensitivePayloadRepository.getAllForPubkey(e)
		]), i = await v5({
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
}(), x5 = 5e3;
function S5() {
	let e = /* @__PURE__ */ new Date();
	return [
		String(e.getFullYear()).padStart(4, "0"),
		String(e.getMonth() + 1).padStart(2, "0"),
		String(e.getDate()).padStart(2, "0")
	].join("-");
}
function C5(e) {
	let t = Q(!1), n = Q(fo({ phase: "loading" })), r, i, a = Q(!1), o = Q("postHistory.exportComplete"), s = Q(fo({})), c;
	function l() {
		c &&= (clearTimeout(c), void 0), $(a, !1);
	}
	function u(e) {
		l(), $(o, e.isPartial ? "postHistory.exportPartial" : "postHistory.exportComplete", !0), $(s, {
			exported: e.exportedEventCount,
			skipped: e.skippedPostCount + e.missingDeletionRawEventCount + e.invalidDeletionRawEventCount
		}, !0), $(a, !0), c = setTimeout(() => {
			$(a, !1), c = void 0;
		}, x5);
	}
	return {
		get running() {
			return G(t);
		},
		get progress() {
			return G(n);
		},
		get ownerPubkeyHex() {
			return i;
		},
		get showMessage() {
			return G(a);
		},
		get messageKey() {
			return G(o);
		},
		get messageValues() {
			return G(s);
		},
		start: async function() {
			let d = e.getPubkeyHex();
			if (!d || G(t)) return;
			$(t, !0), $(n, { phase: "loading" }, !0);
			let f = new AbortController();
			r = f, i = d, e.onStart?.(), l();
			try {
				let { result: t, blob: i } = await b5.exportForPubkeyInWorker(d, {
					signal: f.signal,
					onProgress: (t) => {
						!f.signal.aborted && e.getShow() && r === f && $(n, t, !0);
					}
				});
				if (f.signal.aborted) return;
				let a = URL.createObjectURL(i), o = document.createElement("a");
				o.href = a, o.download = `ehagaki-post-history-${S5()}.jsonl`, o.style.display = "none", e.downloadContainer.appendChild(o), o.click(), setTimeout(() => {
					o.remove(), URL.revokeObjectURL?.(a);
				}, 1e3), u(t);
			} catch (e) {
				if (f.signal.aborted || e instanceof DOMException && e.name === "AbortError") return;
				$(o, "postHistory.exportFailed"), $(s, {}, !0), $(a, !0), c = setTimeout(() => {
					$(a, !1), c = void 0;
				}, x5);
			} finally {
				r === f && (r = void 0, i = void 0, $(t, !1));
			}
		},
		cancel: function() {
			r?.abort();
		},
		hideMessage: l
	};
}
var w5 = R("<div> </div>"), T5 = R("<p role=\"status\"> </p>"), E5 = R("<h3 class=\"post-history-current-month-heading svelte-9hvdbo\"><span class=\"post-history-current-month svelte-9hvdbo\"> </span></h3>"), e7 = R("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div>"), t7 = R("<div class=\"repair-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div>"), n7 = R("<div class=\"search-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div>"), r7 = R("<div class=\"more-icon svg-icon\"></div>"), i7 = R("<div class=\"post-history-menu-summary\" role=\"presentation\"><span class=\"post-history-summary-line post-history-summary-count svelte-9hvdbo\"> </span></div> <!>", 1), a7 = R("<div class=\"return-to-latest-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), o7 = R("<div class=\"jump-to-oldest-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), s7 = R("<div class=\"export-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), c7 = R("<div class=\"import-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div> <span> </span>", 1), l7 = R("<div class=\"trash-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), u7 = R("<div class=\"post-history-menu-body\"><!> <!> <!> <!> <!> <!> <!> <!> <!></div>"), d7 = R("<!> <!>", 1), f7 = R("<div class=\"search-icon svg-icon svelte-9hvdbo\"></div>"), p7 = R("<div class=\"xmark-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div>"), m7 = R("<div class=\"post-history-search-row svelte-9hvdbo\"><div><div class=\"post-history-search-leading svelte-9hvdbo\" aria-hidden=\"true\"><!></div> <input class=\"post-history-search-input svelte-9hvdbo\" type=\"search\"/></div> <!></div>"), h7 = R("<div class=\"post-history-list-loading svelte-9hvdbo\" aria-hidden=\"true\"><!></div>"), g7 = R("<span class=\"empty-history-icon svg-icon svelte-9hvdbo\"></span>"), _7 = R("<div class=\"empty-message svelte-9hvdbo\"> </div>"), v7 = R("<div class=\"empty-state svelte-9hvdbo\"><!></div>"), y7 = R("<div class=\"keyboard-arrow-up-icon svg-icon\" aria-hidden=\"true\"></div> ", 1), b7 = R("<div class=\"post-history-nav-row post-history-nav-row-top svelte-9hvdbo\"><!></div>"), x7 = R("<div class=\"post-history-auto-load-sentinel post-history-auto-load-newer-sentinel svelte-9hvdbo\"><!></div>"), S7 = R("<div aria-hidden=\"true\"><!></div>"), C7 = R("<!> <!> <div class=\"post-history-thread-anchor-post svelte-9hvdbo\"><div class=\"post-preview-body svelte-9hvdbo\"><!></div> <!> <!></div>", 1), w7 = R("<li><div class=\"post-history-main svelte-9hvdbo\"><div class=\"post-preview svelte-9hvdbo\"><!></div></div></li>"), T7 = R("<div class=\"post-history-auto-load-sentinel svelte-9hvdbo\"><!></div>"), E7 = R("<div class=\"post-history-auto-load-slot svelte-9hvdbo\" aria-hidden=\"true\"><!></div>"), e9 = R("<div class=\"post-history-sparse-state svelte-9hvdbo\" role=\"status\"><p class=\"svelte-9hvdbo\"> </p> <p class=\"svelte-9hvdbo\"> </p></div>"), t9 = R("<div class=\"cloud-download-icon svg-icon\" aria-hidden=\"true\"></div> ", 1), n9 = R("<div class=\"keyboard-arrow-down-icon svg-icon\" aria-hidden=\"true\"></div> ", 1), r9 = R("<div class=\"post-history-saved-boundary svelte-9hvdbo\" role=\"status\"><div class=\"post-history-saved-boundary-actions svelte-9hvdbo\"><!> <!></div></div>"), i9 = R("<div class=\"post-history-auto-load-slot svelte-9hvdbo\" aria-hidden=\"true\"><!></div> <div class=\"post-history-search-bottom-spacer svelte-9hvdbo\" aria-hidden=\"true\"></div>", 1), a9 = R("<div class=\"post-history-nav-row post-history-nav-row-bottom svelte-9hvdbo\"><!></div>"), o9 = R("<div class=\"post-history-auto-relay-fetch-status svelte-9hvdbo\" role=\"status\"><!></div>"), s9 = R("<div class=\"post-history-exhausted-state svelte-9hvdbo\"><!></div>"), c9 = R("<div class=\"post-history-search-bottom-spacer svelte-9hvdbo\" aria-hidden=\"true\"></div>"), l9 = R("<!> <!> <ul class=\"post-history-list svelte-9hvdbo\"></ul> <!> <!> <!>", 1), u9 = R("<div class=\"post-history-nav-row post-history-sync-footer svelte-9hvdbo\" role=\"status\"><!></div>"), d9 = R("<div class=\"vertical-align-top-icon svg-icon\" aria-hidden=\"true\"></div>"), f9 = R("<div class=\"post-history-latest-row svelte-9hvdbo\"><!></div>"), p9 = R("<div class=\"delete-confirm-body svelte-9hvdbo\"><p class=\"delete-confirm-description svelte-9hvdbo\"> </p> <p class=\"delete-confirm-warning svelte-9hvdbo\"> </p></div>"), m9 = R("<div class=\"delete-confirm-body svelte-9hvdbo\"><p class=\"delete-confirm-description svelte-9hvdbo\"> </p></div>"), h9 = R("<div class=\"post-history-tab-content svelte-9hvdbo\"><!> <!> <div class=\"post-history-heading svelte-9hvdbo\"><div class=\"post-history-heading-main svelte-9hvdbo\"><!> <!></div> <div class=\"post-history-heading-actions svelte-9hvdbo\"><!> <!> <!> <!></div></div> <!> <!> <div><!> <!></div> <!> <!> <!> <!> <!></div> <!> <!> <!> <!> <!> <!> <!>", 1), g9 = {
	hash: "svelte-9hvdbo",
	code: ".post-history-tab-content.svelte-9hvdbo {position:relative;display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden;width:100%;}.post-history-heading.svelte-9hvdbo {display:flex;align-items:stretch;justify-content:space-between;width:100%;height:48px;min-height:48px;flex:0 0 48px;overflow:hidden;padding:0;border-bottom:1px solid var(--border-hr);}.post-history-heading-main.svelte-9hvdbo {display:flex;align-items:center;flex:1 1 auto;min-width:0;align-self:stretch;gap:4px;}.post-history-current-month-heading.svelte-9hvdbo {display:flex;align-items:center;flex:0 1 auto;min-width:0;height:100%;margin:0;}.post-history-current-month.svelte-9hvdbo {display:block;color:var(--text-light);font-size:1.75rem;line-height:1.05;font-weight:600;letter-spacing:-0.04em;min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-left:12px;}.post-history-heading-action-button {width:50px;height:50px;min-width:50px;min-height:50px;flex:0 0 50px;padding:0;border:0;color:var(--text-muted);background-color:var(--dialog-bg);--btn-bg: var(--dialog-bg);}.post-history-heading-action-button .svg-icon {width:22px;height:22px;background-color:currentColor;--svg: currentColor;}\n            .post-history-heading-refetch-button .svg-icon,\n            .post-history-heading-search-button .svg-icon\n         {width:24px;height:24px;}.post-history-heading-calendar-button .calendar-icon {mask-image:var(--ehagaki-icon-63616c656e6461725f746f6461795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-heading-refetch-button:disabled:not(.loading) {opacity:0.45;}.post-history-heading-actions.svelte-9hvdbo {display:flex;align-items:center;justify-content:flex-end;align-self:stretch;flex:0 0 auto;min-width:0;gap:0;white-space:nowrap;}.post-history-action-button {color:var(--btn-post-preview-action);}.post-history-action-button .svg-icon {--svg: currentColor;}.post-history-menu-summary {padding:8px 12px 4px;color:var(--text-muted);font-size:0.875rem;line-height:1.35;user-select:text;}.post-history-summary-line.svelte-9hvdbo {overflow-wrap:anywhere;}.post-history-summary-count.svelte-9hvdbo {flex:0 0 auto;white-space:nowrap;text-align:end;}.post-history-repair-button {white-space:nowrap;padding:6px 10px;font-size:0.82rem;}.post-history-search-row.svelte-9hvdbo {display:flex;align-items:center;width:100%;}.post-history-search-input-wrapper.svelte-9hvdbo {position:relative;flex:1 1 auto;min-width:0;border:1px solid var(--border-soft);background:var(--background);color:var(--text);font:inherit;border-bottom:1px solid var(--border-hr);}.post-history-search-leading.svelte-9hvdbo {display:flex;position:absolute;inset:0 auto 0 0;width:40px;align-items:center;justify-content:center;color:var(--text-muted);pointer-events:none;}.post-history-search-leading .search-icon,\n    .post-history-search-leading .inline-spinner {width:24px;height:24px;}.post-history-search-leading .loading-placeholder {width:24px;height:24px;flex:0 0 24px;}.post-history-search-active.svelte-9hvdbo {border-bottom-color:color-mix(\n            in srgb,\n            var(--theme),\n            var(--border-hr) 55%\n        );}.post-history-search-input.svelte-9hvdbo {display:block;width:100%;min-width:0;padding:10px 12px 10px 40px;border:0;background:transparent;color:inherit;font:inherit;}.post-history-search-close.square {flex:0 0 auto;min-height:40px;aspect-ratio:1;padding:0;background:var(--btn-bg);.svg-icon {width:28px;height:28px;}}.post-history-search-input.svelte-9hvdbo::placeholder {color:var(--text-muted);}.post-history-nav-row.svelte-9hvdbo {display:flex;justify-content:center;width:100%;padding:8px 16px;}.post-history-nav-row-top.svelte-9hvdbo {padding-bottom:0;}.post-history-nav-row-bottom.svelte-9hvdbo {padding-top:0;}.post-history-search-bottom-spacer.svelte-9hvdbo {\n        /* Clear the 50px return-to-latest button and its 12px bottom inset. */height:62px;}.post-history-auto-load-sentinel.svelte-9hvdbo {display:grid;width:100%;min-height:24px;place-items:center;}.post-history-auto-load-slot.svelte-9hvdbo {display:grid;height:24px;min-height:24px;place-items:center;}.post-history-auto-load-newer-slot.svelte-9hvdbo:not(.post-history-auto-load-newer-slot-reserved) {height:0;min-height:0;}.post-history-nav-button.primary {opacity:1;}.post-history-nav-button:not(.primary) {min-height:50px;white-space:nowrap;gap:4px;}.post-history-exhausted-state.svelte-9hvdbo {display:flex;flex-direction:column;gap:10px;align-items:center;padding:0 16px 8px 16px;}\n\n    /* Match the button height so switching to manual fetch does not shift rows. */.post-history-auto-relay-fetch-status.svelte-9hvdbo {display:flex;align-items:center;justify-content:center;min-height:50px;max-width:100%;}.post-history-latest-row.svelte-9hvdbo {position:absolute;inset:auto 16px 12px auto;display:flex;justify-content:flex-end;width:auto;margin:0;padding:0;z-index:3;.post-history-latest-button {min-width:50px;min-height:50px;background-color:color-mix(in srgb, var(--theme) 15%, transparent);backdrop-filter:blur(1px);.vertical-align-top-icon {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f746f705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;opacity:0.6;}}}.post-history-container.svelte-9hvdbo {flex:1 1 auto;min-height:0;width:100%;overflow-y:auto;}.post-history-container.post-history-auto-load-enabled.svelte-9hvdbo {overflow-anchor:none;}.empty-state.svelte-9hvdbo {display:grid;gap:8px;min-height:100px;align-content:center;}.post-history-list-loading.svelte-9hvdbo {display:grid;min-height:100px;place-items:center;}.empty-message.svelte-9hvdbo {font-size:1rem;}.empty-history-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-686973746f72795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.status-loading-placeholder {justify-content:flex-end;width:auto;max-width:min(38vw, 240px);min-width:0;overflow:hidden;flex:0 1 auto;white-space:nowrap;column-gap:0;color:var(--text-muted);font-size:0.8rem;line-height:1.3;height:auto;}.post-history-heading-status-placeholder {color:var(--svg);}.status-loading-placeholder .loader-container {.square {background:currentColor;}}.status-loading-placeholder .placeholder-text {color:inherit;font-size:inherit;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.status-error {color:var(--danger);}.post-history-heading-status-placeholder.status-error {color:var(--svg);}.status-loading-placeholder.status-error .square {background-color:var(--danger);}.post-history-list.svelte-9hvdbo {width:100%;margin:0;padding:0;list-style:none;}.post-history-item.svelte-9hvdbo {display:flex;align-items:center;border-bottom:1px solid var(--border-hr-light);padding:6px;}.post-history-item.svelte-9hvdbo:last-child {border-bottom:none;}.post-history-item-focused.svelte-9hvdbo {\n        /* Opaque, so the footer can reuse it as the surface its buttons and badges cut out of. */--post-history-focused-bg: color-mix(in srgb, var(--theme) 14%, var(--dialog-bg));background-color:var(--post-history-focused-bg);box-shadow:inset 3px 0 0 var(--theme);}.post-history-item-focused.svelte-9hvdbo .post-preview-footer.post-preview-footer-regular {--post-history-preview-footer-surface: var(--post-history-focused-bg);}.post-history-item-deleted.svelte-9hvdbo .post-preview-body:where(.svelte-9hvdbo) {opacity:0.65;}.post-history-main.svelte-9hvdbo {display:flex;flex-direction:column;flex:1 1 0;min-width:0;gap:2px;}.post-history-menu-content .menu-action-button .calendar-icon {mask-image:var(--ehagaki-icon-63616c656e6461725f746f6461795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .find_in_page-icon {mask-image:var(--ehagaki-icon-66696e645f696e5f706167655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .broadcast-icon {mask-image:var(--ehagaki-icon-63656c6c5f746f7765725f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .raw-json-icon {mask-image:var(--ehagaki-icon-646174615f6f626a6563745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .export-icon {mask-image:var(--ehagaki-icon-75706c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .import-icon {mask-image:var(--ehagaki-icon-646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}\n            .post-history-menu-content\n                .menu-action-button\n                .collapse-content-icon\n         {mask-image:var(--ehagaki-icon-636f6c6c617073655f636f6e74656e745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;width:24px;height:24px;}\n            .post-history-menu-content\n                .menu-action-button\n                .return-to-latest-icon\n         {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f746f705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}\n            .post-history-menu-content .menu-action-button .jump-to-oldest-icon\n         {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f626f74746f6d5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-nav-button .keyboard-arrow-up-icon {mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f75705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:28px;height:28px;}.post-history-nav-button .keyboard-arrow-down-icon {mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f646f776e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:28px;height:28px;}.post-history-nav-button .cloud-download-icon {mask-image:var(--ehagaki-icon-636c6f75645f646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:28px;height:28px;}.post-history-nav-loading-placeholder .loader-container .square {background-color:currentColor;}.post-preview.svelte-9hvdbo {display:flex;flex-direction:column;min-width:0;color:var(--text);font-size:1rem;}.post-history-thread-anchor-post.svelte-9hvdbo {display:flex;flex-direction:column;min-width:0;}.post-preview-body.svelte-9hvdbo {display:flex;flex-direction:column;padding-inline-start:1rem;gap:4px;}.delete-confirm-body.svelte-9hvdbo {display:flex;flex-direction:column;justify-content:center;gap:0.5rem;margin:10px 0 30px 0;margin-inline:auto;text-align:start;}.delete-confirm-description.svelte-9hvdbo,\n    .delete-confirm-warning.svelte-9hvdbo {line-height:1.5;margin:0;}.delete-confirm-warning.svelte-9hvdbo {color:var(--text-light);font-size:0.875rem;}.copy-icon {mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.search-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-7365617263685f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-search-close .xmark-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.repair-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-726566726573685f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-saved-boundary.svelte-9hvdbo,\n    .post-history-sparse-state.svelte-9hvdbo {display:grid;gap:8px;margin:16px 0;padding:12px;border:1px solid var(--border-hr);border-radius:var(--radius);color:var(--text-muted);background:color-mix(in srgb, var(--bg-input) 72%, transparent);}.post-history-saved-boundary.svelte-9hvdbo {padding:0;border:0;border-radius:0;background:transparent;}.post-history-saved-boundary.svelte-9hvdbo p:where(.svelte-9hvdbo),\n    .post-history-sparse-state.svelte-9hvdbo p:where(.svelte-9hvdbo) {margin:0;}.post-history-saved-boundary-actions.svelte-9hvdbo {display:flex;width:fit-content;max-width:100%;box-sizing:border-box;justify-self:center;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:8px;}.post-history-saved-boundary-actions .post-history-nav-button {height:52px;}\n\n    @media (max-width: 600px) {.post-history-saved-boundary-actions.svelte-9hvdbo {width:min(100%, 320px);flex-direction:column;align-items:center;}.post-history-saved-boundary-actions .post-history-nav-button {width:100%;flex:0 0 52px;}\n    }.import-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-636c6f75645f646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.trash-icon {mask-image:var(--ehagaki-icon-64656c6574655f666f72657665725f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function _9(e, t) {
	Ca(t, !0), ro(e, g9);
	let n = () => Eo(wt, "$_", i), r = () => Eo(yt, "$locale", i), [i, a] = wo(), o = (e, t = no) => {
		{
			let n = Z(() => rt.getQuotePreviewsByEventId(t())), r = Z(() => S() ? _u : void 0), i = Z(() => v() ? vu : void 0), a = Z(() => x() ? yu : void 0);
			o0(e, {
				get parentEventId() {
					return t();
				},
				get previews() {
					return G(n);
				},
				get emojiLoadStateByUrl() {
					return va.emojiLoadStateByUrl;
				},
				get emojiImageMetaByUrl() {
					return va.emojiImageMetaByUrl;
				},
				get scrollRoot() {
					return G(ci);
				},
				getSensitiveBodyLoader: eo,
				getModel: (e) => G(ps)[e],
				getNestedPreviews: (e) => rt.getNestedQuotePreviews(e),
				getNestedModel: (e) => G(_s)[e],
				onImageOpen: ld,
				onRetry: (e) => rt.retryQuotePreview(e),
				get onReactionPost() {
					return G(r);
				},
				get onZapPost() {
					return C();
				},
				get onReplyPost() {
					return G(i);
				},
				get onQuotePost() {
					return G(a);
				},
				getReactionReadModel: Cl,
				isReactionExpanded: xl,
				getReactionLabel: wl,
				onToggleReaction: Sl,
				get buildRecord() {
					return _c;
				},
				buildMenuKey: lu,
				isMenuOpen: (e) => tn.isPostMenuOpen(e),
				onMenuOpenChange: uu,
				getActionItems: (e) => Ee(e, { externalClient: !0 })
			});
		}
	}, s = (e, t = no) => {
		o(e, () => t().eventId);
	}, c = (e, t = no) => {
		o(e, () => t().id);
	}, l = (e, t = no) => {
		let n = Z(() => Cl(t().eventId));
		var r = Y(), i = q(r), a = (e) => {
			{
				let r = Z(() => xl(t().eventId)), i = Z(() => wl(t().eventId));
				ws(e, {
					get count() {
						return G(n).totalCount;
					},
					get expanded() {
						return G(r);
					},
					get ariaLabel() {
						return G(i);
					},
					onToggle: () => Sl(t().eventId)
				});
			}
		};
		H(i, (e) => {
			G(n) && G(n).totalCount > 0 && e(a);
		}), z(e, r);
	}, u = (e, t = no) => {
		let n = Z(() => Cl(t().eventId));
		var r = Y(), i = q(r), a = (e) => {
			ic(e, {
				get readModel() {
					return G(n);
				},
				get emojiLoadStateByUrl() {
					return va.emojiLoadStateByUrl;
				},
				get emojiImageMetaByUrl() {
					return va.emojiImageMetaByUrl;
				}
			});
		}, o = Z(() => G(n) && G(n).totalCount > 0 && xl(t().eventId));
		H(i, (e) => {
			G(o) && e(a);
		}), z(e, r);
	}, d = (e, t = no, r = no) => {
		{
			let i = Z(() => tn.isPostMenuOpen(r())), a = Z(() => n()(r().startsWith("repost-target:") ? "repost.targetActions" : "repost.outerActions"));
			cs(e, {
				get readOnly() {
					return _();
				},
				get open() {
					return G(i);
				},
				onOpenChange: (e) => uu(r(), e),
				get post() {
					return t();
				},
				get owner() {
					return k();
				},
				get rxNostr() {
					return A();
				},
				get relayConfig() {
					return j();
				},
				get operations() {
					return gl;
				},
				active: () => G(ue) && !fe,
				get triggerLabel() {
					return G(a);
				},
				onDelete: () => nu(t()),
				onRequestRepost: () => void tt(t()),
				onRefresh: () => st.refreshRelatedEvents(t()),
				onBroadcastPointerDown: (e) => au(t(), e),
				onBroadcastPost: (e) => void ru(t(), e),
				get onRepost() {
					return w();
				},
				get repostPending() {
					return T();
				}
			});
		}
	}, f = is().overlayTarget, p = X(t, "show", 3, !1), h = X(t, "sessionOpen", 3, void 0), g = X(t, "onInitialReady", 3, void 0), _ = X(t, "readOnly", 3, !1), v = X(t, "onReplyPost", 3, void 0), x = X(t, "onQuotePost", 3, void 0), S = X(t, "onReactionPost", 3, void 0), C = X(t, "onZapPost", 3, void 0), w = X(t, "onRepostPost", 3, void 0), T = X(t, "repostPending", 3, !1), E = X(t, "onRetryRepostSave", 3, void 0), D = X(t, "repostSaveFailure", 3, null), k = X(t, "pubkeyHex", 3, null), A = X(t, "rxNostr", 3, void 0), j = X(t, "relayConfig", 3, null), ne = X(t, "latestPostedEvent", 3, null), re = X(t, "inboundInteractionSave", 3, null), ie = X(t, "authoredSelfPostSave", 3, null), ae = X(t, "reconcileInboundDirectReplyCandidates", 3, void 0), ce = X(t, "notifySavedAuthoredPosts", 3, void 0), le = Q(!1), ue = Z(() => p() && !G(le)), M = Z(() => _() || !!(v() || x())), de = 0, fe = !1, pe = !1;
	function me() {
		pe = !1, $(le, !1);
	}
	function he() {
		G(le) || (pe || I.saveCurrentSessionScrollAnchor(), $(le, !0), G(ci)?.querySelectorAll("audio, video").forEach((e) => e.pause()), de++, dn++, Te++, P.suspend(), I.suspend(), ma.suspend(), nt.cancelCurrentChannelResolution(), st.cancelCurrentGraphFetches(), Tt.suspend(), en.cancelCurrentSync(), _e.reset(), ve.invalidateScope("post-history-listing-quote-visible-range-repair"), rt.suspend(), ye.suspend(), ve.invalidateScope("post-history-repost-operation"), va.suspend(), tn.resetDeleteConfirmation(), tn.closeAllPostItemMenus(), $(Sn, !1), wn.suspend(), $(cr, !1), $(ur, null), $(cn, !1), $(xn, !1), $(hn, !1), vn += 1, $(_n, !1), rn.resetState(), iu(), er.hideMessage(), ir(), er.cancel(), $(ii, !1), $(F, [], !0), $(ri, -1), $(gr, {}, !0), $(hr, {}, !0), $(di, !1), $(vi, !1), Ei = !1, ea = !1, $(pi, !1), $(mi, !1));
	}
	ts(() => {
		let e = p();
		To(() => e ? me() : he());
	});
	function ge() {
		let e = de, t = k(), n = A();
		return () => e === de && G(ue) && t === k() && n === A();
	}
	let _e = dt({
		getShow: () => !fe && G(ue),
		getRxNostr: () => fe ? void 0 : A()
	}), ve = dr({
		loadRepostTarget: ra,
		getOwner: () => k(),
		getShow: () => !fe && G(ue),
		getRxNostr: () => fe ? void 0 : A(),
		getRelayConfig: () => fe ? null : j(),
		profileSyncCoordinator: _e
	}), P = ab({
		getShow: () => !fe && G(ue),
		getSessionOpen: () => h() ?? p(),
		getPubkeyHex: () => fe ? null : k(),
		getRxNostr: () => fe ? void 0 : A(),
		getRelayConfig: () => fe ? null : j(),
		getSessionScrollState: () => I.readCurrentSessionScrollState(),
		onSessionScrollStateInvalidated: () => I.clearAllSessionScrollAnchorsForCurrentPubkey(),
		onSavedAuthoredPosts: async (e) => {
			await ce()?.(e);
		},
		onLocalHistoryChanged: id,
		prepareLocalPreviews: (e, t) => {
			let n = ge(), r = [...rt.collectLocalDescriptors(e), ...ye.collectLocalDescriptors(e)];
			if (r.length > 0) return ve.prepareLocalTargets(r, () => n() && t());
		},
		onChildInteractionBadgeRefreshRequested: (e, t) => st.loadCachedChildInteractionStateForPosts(e, t),
		onQuoteVisibleRangeRefreshRequested: (e) => rt.refreshQuotePreviews(e),
		quoteVisibleRangeRepairExecutor: async (e, t) => {
			let n = function(e) {
				let t = li.buildIndex(e);
				return Object.values(t.contextsByEventId).map((e) => li.toDescriptor(e, "post-history-listing-quote-visible-range-repair"));
			}(t.visiblePosts);
			n.length !== 0 && await ve.ensureTargets(n);
		},
		pageSize: 50
	}), ye = Cn({
		getShow: () => !fe && G(ue),
		getPubkey: () => fe ? null : k(),
		getPosts: () => P.posts,
		resolver: ve
	}), be = Z(() => new Map(P.posts.flatMap((e) => _a(e.kind) ? [[e.eventId, ye.getPreview(e)]] : [])));
	function Se(e) {
		return e === 6 ? n()("repost.entry") : e === 16 ? n()("composerTarget.genericRepost") : null;
	}
	function Ce(e) {
		return G(be).get(e.eventId) ?? ye.getPreview(e);
	}
	let we = Q(null), Te = 0;
	ts(() => (G(ue), k(), Te++, $(we, null), () => ve.invalidateScope("post-history-repost-operation")));
	function Ee(e, t) {
		return {
			onRepost: et(e) ? () => void tt(e) : void 0,
			repostPending: T(),
			kind: e.kind,
			copyFailed: rn.copyState[e.eventId] === "failed",
			showBroadcast: !_() && function(e) {
				return cc(e) !== null;
			}(e),
			broadcastSending: hl(e),
			showDelete: tu(e),
			deletionSending: pl(e),
			onCopyPointerDown: (t) => rn.captureCopyPointerPosition(e, t),
			onCopyNevent: (t) => void rn.handleCopyNevent(e, t),
			...t.externalClient ? {
				externalClientLabel: hu(),
				onOpenExternalClient: () => gu(e)
			} : {},
			onShowRawJson: () => du(e.rawEvent, [
				...e.relayHints,
				...e.acceptedRelays,
				...e.fetchedRelays ?? []
			]),
			onBroadcastPointerDown: (t) => au(e, t),
			onBroadcastPost: (t) => void ru(e, t),
			onOpenDeleteConfirm: () => nu(e)
		};
	}
	function et(e) {
		return !!w() && gn(e.kind) && e.deletedAt === void 0 && pc(e.rawEvent, e);
	}
	async function tt(e) {
		if (!w() || T() || !et(e)) return;
		$(we, null);
		let t = Te, n = ge(), r = await w()(e, (e, t) => {
			if (!n()) throw new DOMException("History tab suspended", "AbortError");
			return ve.prepareRepostTarget({
				relationKind: "repost",
				scopeKey: "post-history-repost-operation",
				targetEventId: e.id,
				authorHint: e.pubkey,
				relayHints: t
			}, e);
		});
		t === Te && G(ue) && $(we, r, !0);
	}
	let nt = gs({
		getShow: () => !fe && G(ue),
		getSessionOpen: () => h() ?? p(),
		getPosts: () => [...P.posts, ...P.posts.flatMap((e) => {
			if (!_a(e.kind)) return [];
			let t = Ce(e);
			return t.status === "resolved" && t.event?.kind === 42 ? [at(t.event, t.relayHints)] : [];
		})],
		getRxNostr: () => fe ? void 0 : A(),
		getRelayConfig: () => fe ? null : j(),
		getIsSearchMode: () => P.isSearchMode
	}), rt = ar({
		getShow: () => !fe && G(ue),
		getPosts: () => P.posts,
		getSourceEvents: () => G(gt),
		getRxNostr: () => fe ? void 0 : A(),
		getRelayConfig: () => fe ? null : j(),
		relatedTargetResolver: ve,
		profileSyncCoordinator: _e
	});
	function ot(e) {
		let t = Ce(e);
		return t.status === "resolved" && t.event?.kind === 42 ? nt.getChannelText(at(t.event, t.relayHints), n()) : null;
	}
	let st = t5({
		onRelatedEventsRefreshed: (e) => {
			(e === "success" || e === "partial") && or();
		},
		onDeletedPost: (e, t, n) => P.patchDeletedPost(e, t, n),
		getShow: () => !fe && G(ue),
		getSessionOpen: () => h() ?? p(),
		getPubkeyHex: () => fe ? null : k(),
		getRxNostr: () => fe ? void 0 : A(),
		getRelayConfig: () => fe ? null : j(),
		relatedTargetResolver: ve,
		profileSyncCoordinator: _e
	}), ct = Z(() => new Map(P.posts.map((e) => [e.eventId, e]))), lt = Z(() => new Map(P.posts.map((e) => [e.eventId, st.getAnchorState(e)])));
	function ut(e) {
		return G(lt).get(e.eventId) ?? st.getAnchorState(e);
	}
	function ft(e) {
		if (_a(e.kind)) {
			let t = Ce(e);
			return t.status === "resolved" && t.event && !_a(t.event.kind) ? [{
				event: t.event,
				relayHints: t.relayHints
			}] : [];
		}
		let t = [], n = /* @__PURE__ */ new Set(), r = (e) => !n.has(e.eventId) && (n.add(e.eventId), t.push({
			event: e.event,
			relayHints: e.relayUrls
		}), !0), i = (e) => {
			e && r(e.node) && (i(e.parentNodeState), e.replyNodeStates.forEach(i));
		}, a = ut(e);
		return i(a.parentNodeState), a.parentNode && r(a.parentNode), a.replyNodeStates.forEach(i), t;
	}
	let mt = Z(() => new Map(P.posts.map((e) => [e.eventId, ft(e)]))), gt = Z(() => [...G(mt).values()].flat());
	function _t(e) {
		return rt.getQuotePreviewsByEventId(e).length > 0;
	}
	function xt(e) {
		let t = [], n = [e.eventId, ...(G(mt).get(e.eventId) ?? []).map((e) => e.event.id)];
		for (let e of n) for (let n of rt.getQuotePreviewsByEventId(e)) t.push(n), n.status === "resolved" && t.push(...rt.getNestedQuotePreviews(n.event.id));
		return t;
	}
	let St = Z(function() {
		let e = /* @__PURE__ */ new Map(), t = new Set(P.posts.filter((e) => ![6, 16].includes(e.kind)).map((e) => e.eventId)), n = (n, r) => {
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
		for (let e of P.posts) {
			let t = [6, 16].includes(e.kind) ? b(e.rawEvent) : null;
			t && n(t.event, [
				...e.fetchedRelays ?? [],
				...e.acceptedRelays,
				...e.relayHints
			]);
			let i = _a(e.kind) ? Ce(e) : null;
			i?.status === "resolved" && i.event && n(i.event, i.relayHints);
			let a = ut(e);
			r(a.parentNodeState), a.replyNodeStates.forEach(r);
			for (let t of xt(e)) t.status === "resolved" && n(t.event, t.relayHints);
		}
		return Array.from(e.values());
	}), Tt = vs({
		getShow: () => !fe && G(ue),
		getSessionOpen: () => h() ?? p(),
		getPubkeyHex: () => fe ? null : k(),
		getRxNostr: () => fe ? void 0 : A(),
		getRelayConfig: () => fe ? null : j(),
		getTargets: () => G(St),
		profileSync: _e
	}), en = r5({
		getShow: () => !fe && G(ue),
		getPubkeyHex: () => fe ? null : k(),
		getRxNostr: () => fe ? void 0 : A(),
		getRelayConfig: () => fe ? null : j(),
		getPosts: () => P.posts,
		onSavedInboundInteractions: (e) => st.loadCachedChildInteractionStateForPosts(P.posts, e),
		reconcileDirectReplyCandidates: (e) => ae()?.(e) ?? Promise.resolve({
			changedParentEventIds: [],
			savedDirectReplyCount: 0,
			unresolvedParentEventIds: e.map((e) => e.classification.parentEventId).filter((e) => !!e)
		})
	}), tn = Cs(), rn = uc();
	function an() {
		let e = /* @__PURE__ */ new Date();
		return fd(`${e.getFullYear()}-${`${e.getMonth() + 1}`.padStart(2, "0")}-${`${e.getDate()}`.padStart(2, "0")}`);
	}
	let cn = Q(!1), ln = Q("none"), un = Q(!1), dn = 0, fn = Q(null);
	ts(() => {
		P.isSearchMode && $(fn, null);
	});
	let pn = Q(fo(an())), mn = Q(fo(an())), hn = Q(!1), _n = Q(!1), vn = 0, yn = Z(() => P.showStatusLoader && !G(_n)), bn = null, xn = Q(!1), Sn = Q(!1), wn = by({
		getShow: () => !fe && G(ue),
		getScope: () => ({
			ownerPubkeyHex: k(),
			rxNostr: A(),
			relayConfig: j()
		}),
		onSettled: async function(e) {
			let t = ge();
			if (!t()) return;
			let n = k(), r = dn, i = I.captureHistoryScrollAnchor(), a = G(ci)?.scrollTop ?? null;
			await P.refreshAfterRelayScan(e), await mo(), t() && G(ue) && k() === n && r === dn && G(ci) && !I.restoreHistoryScrollAnchor(i) && a !== null && (G(ci).scrollTop = a);
		}
	}), er = C5({
		getShow: () => G(ue),
		getPubkeyHex: () => k(),
		downloadContainer: f,
		onStart: () => {
			$(xn, !1);
		}
	}), tr = Q(!1), nr = Q("postHistory.relatedEventsApplied"), rr;
	function ir() {
		rr !== void 0 && (clearTimeout(rr), rr = void 0), $(tr, !1);
	}
	function or(e = "postHistory.relatedEventsApplied") {
		ir(), $(nr, e, !0), $(tr, !0), e === "postHistory.relatedEventsApplied" && (rr = setTimeout(ir, 1800));
	}
	async function sr(e, t = e.eventId) {
		let n = ge();
		or("postHistory.relatedEventsChecking");
		try {
			await st.refreshRelatedEvents(e, t);
		} finally {
			n() && G(nr) === "postHistory.relatedEventsChecking" && ir();
		}
	}
	let cr = Q(!1), ur = Q(null), pr = Q(fo([])), mr = Q(0), hr = Q(fo({})), gr = Q(fo({})), vr = Q(!1), yr = Q(0), br = Q(0), xr = Q("postHistory.broadcastSent"), Sr, wr = Q(void 0), Tr = Q(fo({})), Er = Q(fo({})), ei = ys({
		getShow: () => !fe && G(ue),
		getOwnerPubkey: () => fe ? null : k(),
		getTargets: () => P.posts,
		getRxNostr: () => A()
	});
	function ni(e) {
		$(Er, {
			...G(Er),
			[e]: !G(Er)[e]
		}, !0);
	}
	let F = Q(fo([])), ri = Q(-1), ii = Q(!1), ai = Q(null), ci = Q(null), ui = Q(null), di = Q(!1), pi = Q(!1), mi = Q(!1), hi = Q(fo(typeof navigator > "u" || navigator.onLine !== !1)), gi = Q(!1), vi = Q(!1), yi = Q(!1), bi = 0, xi = Q(0), Ci = Q(null), wi = 0, Ei = !1, ea = !1, ta = !1, na = !1, ia = null, aa = null, sa = typeof IntersectionObserver < "u", ca = Z(() => sa && G(hi) && !G(mi));
	ts(() => {
		if (typeof window > "u") return;
		let e = () => {
			$(hi, navigator.onLine !== !1);
		};
		return e(), window.addEventListener("online", e), window.addEventListener("offline", e), () => {
			window.removeEventListener("online", e), window.removeEventListener("offline", e);
		};
	}), ts(() => {
		k(), A(), To(() => {
			$(di, !1), $(pi, !1), Ei = !1, $(mi, !1);
		});
	}), ts(() => {
		P.state.hasOlderLocal && To(() => {
			$(mi, !1);
		});
	});
	let la = Q(!1), ua = null, da = Q(null), fa = Q(!1), pa = Q(!1), ma = oc({
		getShow: () => !fe && G(ue),
		getSessionOpen: () => h() ?? p(),
		getPosts: () => P.posts.map((e) => ({
			eventId: e.eventId,
			content: nn(e.content, e.tags)
		})),
		getContainer: () => G(ci)
	}), I = vb({
		getShow: () => !fe && G(ue),
		getPubkeyHex: () => fe ? null : k(),
		getPosts: () => P.posts,
		getLocale: () => r(),
		getContainer: () => G(ci),
		getIsSearchMode: () => P.isSearchMode,
		getSearchQuery: () => P.state.searchQuery
	});
	function ha(e) {
		let t = e.parentExpansion;
		return [t.visibleParent && [
			e.parentNodeState?.node.eventId ?? ("parentNode" in e ? e.parentNode?.eventId : null),
			t.parentDeleted,
			t.parentMissing,
			t.parentError,
			e.parentNodeState && ha(e.parentNodeState)
		], e.repliesActionState.visible && e.replyNodeStates.map((e) => [e.node.eventId, ha(e)])];
	}
	let ga = null;
	go(() => {
		if (!G(ue) || !G(ci)) {
			ga = null;
			return;
		}
		let e = P.posts, t = JSON.stringify(e.map((e) => {
			let t = xt(e).map((e) => [e.eventId, e.status === "idle" ? "loading" : e.status]);
			if (_a(e.kind)) {
				let n = Ce(e);
				return [
					n.status,
					n.event?.id,
					n.saveFailed,
					n.event?.kind === 42 ? ot(e) : null,
					t
				];
			}
			return [t, ha(ut(e))];
		})), n = ga;
		ga = {
			posts: e,
			key: t
		}, n?.posts === e && n.key !== t && To(() => {
			let t = ge();
			I.preserveRelatedLayoutScroll(() => t() && P.posts === e);
		});
	});
	let va = Ti({
		getShow: () => !fe && G(ue),
		getSessionOpen: () => h() ?? p(),
		getEmojiUrls: () => G(xs),
		onStateChanged: (e) => {
			let t = os(G(R), e);
			t.size > 0 && ma.remeasure(t);
		}
	}), ya = /* @__PURE__ */ new WeakMap();
	function ba(e) {
		let t = ya.get(e);
		if (t) return t;
		let n = _a(e.kind) ? "" : nn(e.content, e.tags), r = Et({
			content: n,
			tags: e.tags
		}), i = bt({
			kind: e.kind,
			sourceContent: n,
			displayContent: r,
			tags: e.tags,
			media: xe(n, e.media)
		});
		return ya.set(e, i), i;
	}
	let xa = ss();
	function eo(e) {
		return xa.get(e, {
			ownerPubkey: k(),
			rxNostr: A(),
			relayConfig: j()
		});
	}
	let to = Z(() => {
		let e = {};
		for (let t of P.posts) e[t.eventId] = ba(t);
		return e;
	}), R = Z(() => ls(Object.entries(G(to)).map(([e, t]) => ({
		eventId: e,
		emojiUrls: t.previewContent.emojiUrls
	})))), ao = Z(() => P.isRefetchingAroundCurrentView ? null : P.currentViewRefetchStatusMessageKey ?? P.syncStatusMessageKey), oo = Z(() => P.currentViewRefetchStatusMessageKey ? P.currentViewRefetchStatusMessageValues : null), co = Z(() => P.syncStatus === "failed" || P.currentViewRefetchStatusMessageKey === "postHistory.repairFetchFailed"), lo = Z(() => P.canReturnToLatest || !I.isHistoryScrolledToTop), uo = Z(() => P.canJumpToOldest || !I.isHistoryScrolledToBottom), yo = Z(() => P.isSearchMode ? P.searchResultStatus === "loading" : P.initialLocalLoadStatus === "loading"), xo = Z(() => P.posts.length === 0 && (P.isSearchMode ? P.searchResultStatus === "ready" : P.initialLocalLoadStatus === "ready"));
	ts(() => {
		if (!G(ue) || G(pa) || !g()) return;
		let e = P.isSearchMode ? P.searchResultStatus : P.initialLocalLoadStatus;
		(!k() || P.posts.length > 0 || e === "ready" || e === "failed") && ($(pa, !0), g()());
	});
	let Co = /* @__PURE__ */ new WeakMap(), rs = {};
	function as(e, t) {
		if (t[e.id]) return;
		let n = Co.get(e);
		n || (n = te(e.kind) ? ht(e) : se(e), Co.set(e, n)), t[e.id] = n;
	}
	function ds(e, t, n) {
		if (e && !n.has(e.node.eventId)) {
			n.add(e.node.eventId), as(e.node.event, t), ds(e.parentNodeState, t, n);
			for (let r of e.replyNodeStates) ds(r, t, n);
		}
	}
	let ps = Z(() => {
		let e = {};
		for (let t of P.posts) {
			let n = /* @__PURE__ */ new Set(), r = _a(t.kind) ? Ce(t).event : null;
			r && as(r, e);
			for (let n of G(mt).get(t.eventId) ?? []) as(n.event, e);
			for (let n of [t.eventId, ...(G(mt).get(t.eventId) ?? []).map((e) => e.event.id)]) for (let t of rt.getQuotePreviewsByEventId(n)) t.status === "resolved" && as(t.event, e);
			let i = ut(t);
			i.parentNode && as(i.parentNode.event, e), ds(i.parentNodeState, e, n);
			for (let t of i.replyNodeStates) ds(t, e, n);
		}
		let t = Object.keys(e);
		return (t.length !== Object.keys(rs).length || t.some((t) => e[t] !== rs[t])) && (rs = e), rs;
	}), ms = /* @__PURE__ */ new WeakMap(), hs = {}, _s = Z(() => {
		let e = {};
		for (let t of P.posts) {
			let n = [t.eventId, ...(G(mt).get(t.eventId) ?? []).map((e) => e.event.id)];
			for (let t of n) for (let n of rt.getQuotePreviewsByEventId(t)) if (n.status === "resolved") for (let t of rt.getNestedQuotePreviews(n.event.id)) {
				if (t.status !== "resolved" || e[t.event.id]) continue;
				let n = ms.get(t.event);
				n || (n = te(t.event.kind) ? ht(t.event) : bt({
					kind: t.event.kind,
					eventId: t.event.id,
					sourceContent: t.event.content,
					tags: t.event.tags
				}), ms.set(t.event, n)), e[t.event.id] = n;
			}
		}
		let t = Object.keys(e);
		return (t.length !== Object.keys(hs).length || t.some((t) => e[t] !== hs[t])) && (hs = e), hs;
	}), xs = Z(() => {
		let e = /* @__PURE__ */ new Set();
		for (let t of [
			...Object.values(G(to)),
			...Object.values(G(ps)),
			...Object.values(G(_s))
		]) for (let n of t.previewContent.emojiUrls) e.add(n);
		for (let t of P.posts) {
			let n = ut(t);
			if (G(Tr)[t.eventId]) for (let t of n.reactionReadModel.groups) t.emojiUrl && e.add(t.emojiUrl);
		}
		for (let t of G(St)) {
			if (!G(Tr)[t.eventId]) continue;
			let n = Cl(t.eventId);
			for (let t of n?.groups ?? []) t.emojiUrl && e.add(t.emojiUrl);
		}
		return [...e];
	});
	function Ss() {
		dn += 1, $(fn, null), _e.reset(), rn.resetState(), iu(), er.hideMessage(), ir(), tn.resetDeleteConfirmation(), $(Sn, !1), wn.setOpen(!1), $(cr, !1), $(ur, null), $(cn, !1), $(ln, "none"), $(un, !1), $(pn, an(), !0), $(mn, an(), !0), $(hn, !1), vn += 1, $(_n, !1), $(xn, !1), $(hr, {}, !0), $(gr, {}, !0), on(), $(Tr, {}, !0), $(Er, {}, !0), va.resetState(), $(F, [], !0), $(ri, -1), $(ii, !1);
	}
	function Ts() {
		if (pe) return;
		pe = !0, dn += 1, vn += 1, $(_n, !1), xc();
		let e = P.isSearchMode;
		e && I.clearCurrentSessionScrollAnchor(), P.resetSearchState(), P.prepareForClose() ? I.clearAllSessionScrollAnchorsForCurrentPubkey() : e || I.saveCurrentSessionScrollAnchor(), nt.cancelCurrentChannelResolution(), st.cancelCurrentGraphFetches(), tn.resetDeleteConfirmation(), $(Sn, !1), wn.setOpen(!1), $(cr, !1), $(ur, null), $(cn, !1), $(xn, !1), rn.hideCopyFloatingMessage(), iu(), er.hideMessage(), ir(), er.cancel(), $(ii, !1), $(F, [], !0), $(ri, -1), de++;
	}
	function ec() {
		Ts(), t.onClose?.();
	}
	go(() => {
		let e = sa && !P.isSearchMode && P.state.listingMode === "contiguous" && !G(un) && P.state.hasNewerLocal;
		To(() => G(la)) !== e && (ua = { anchor: I.captureHistoryScrollAnchor() }, $(la, e, !0));
	}), ts(() => {
		G(la);
		let e = To(() => ua);
		e && (I.restoreHistoryScrollAnchor(e.anchor), ua = null);
	}), ts(() => {
		(h() ?? p()) || To(() => {
			er.cancel(), Ss();
		});
	}), ts(() => {
		er.running && er.ownerPubkeyHex && k() !== er.ownerPubkeyHex && er.cancel();
	}), ts(() => {
		if (!G(ue) || !G(yo) || g() && !G(pa)) {
			$(fa, !1);
			return;
		}
		$(fa, !1);
		let e = setTimeout(() => {
			G(ue) && G(yo) && $(fa, !0);
		}, 200);
		return () => {
			clearTimeout(e);
		};
	});
	let tc = yb({ getRoot: () => G(ci) });
	ts(() => {
		if (!G(ue) || !G(ui) || !G(di) || !I.isHistoryScrolledToBottom || P.syncStatus === "syncing") return;
		let e = ge(), t = setTimeout(() => {
			e() && $(gi, !0);
		}, 150);
		return () => {
			clearTimeout(t), $(gi, !1);
		};
	}), ts(() => {
		let e = G(ui), t = G(ci), n = tc.height, r = tc.resizeGeneration;
		if (!(G(ue) && e && t && n !== null && n > 0 && !P.isSearchMode && P.state.listingMode === "contiguous" && (P.state.hasOlderLocal || Cc()) && !P.isFetchingOlderFromRelays && !P.isRefetchingAroundCurrentView) || !sa) {
			Ei = !1, ta = !1, ia = null;
			return;
		}
		let i = Sb({
			direction: "older",
			root: t,
			sentinel: e,
			rootHeight: n,
			resizeGeneration: r,
			previousContext: ia,
			isAutoLoading: () => G(di),
			isAwaitingExit: () => Ei,
			clearAwaitingExit: () => {
				Ei = !1;
			},
			setSentinelIntersecting: (e) => {
				ta = e;
			},
			canAutoLoad: wc,
			load: Ec
		});
		return ia = i.context, () => {
			i.dispose();
		};
	}), ts(() => {
		P.state.loadedPosts, To(() => ia?.reconcileAfterWindowChange());
	}), ts(() => {
		let e = G(ci), t = tc.height, n = tc.resizeGeneration;
		if (!(G(ue) && e && t !== null && t > 0 && !P.isSearchMode && P.state.listingMode === "contiguous" && P.state.hasNewerLocal && G(la) && !G(un) && !P.isRefetchingAroundCurrentView) || !sa) {
			ea = !1, na = !1, aa = null;
			return;
		}
		let r = aa, i = !0, a = () => {}, o = null;
		return mo().then(() => {
			i && (o = requestAnimationFrame(() => {
				if (o = null, !i) return;
				let s = e.querySelector(".post-history-auto-load-newer-sentinel");
				if (!s || G(ci) !== e) return;
				let c = Sb({
					direction: "newer",
					root: e,
					sentinel: s,
					rootHeight: t,
					resizeGeneration: n,
					previousContext: r,
					isAutoLoading: () => G(vi),
					isAwaitingExit: () => ea,
					clearAwaitingExit: () => {
						ea = !1;
					},
					setSentinelIntersecting: (e) => {
						na = e;
					},
					canAutoLoad: il,
					load: () => {
						al();
					}
				});
				aa = c.context, a = c.dispose;
			}));
		}), () => {
			i = !1, o !== null && cancelAnimationFrame(o), a();
		};
	}), es(() => {
		fe = !0, de++, dn += 1, er.cancel(), on(), _e.dispose(), er.hideMessage(), ir();
	}), ts(() => {
		if (!G(ue) || !ne()?.id) return;
		let e = ne().id, t = ge();
		bn !== e && (P.posts, st.recordPostedReply(ne(), P.posts).then((n) => {
			n && t() && (bn = e);
		}).catch(() => void 0));
	});
	let nc = Z(() => P.posts.map((e) => e.eventId).join("\n"));
	ts(() => {
		let e = G(nc);
		if (!G(ue) || !e) return;
		let t = To(() => P.posts), n = To(() => t.map((e) => e.eventId));
		lr(n).catch(() => void 0), To(() => st.loadCachedChildInteractionStateForPosts(t));
	}), ts(() => {
		let e = re()?.revision ?? 0, t = re()?.parentEventIds ?? [], n = P.posts;
		if (!G(ue) || e <= 0 || t.length === 0) return;
		To(() => Tt.refreshCachedReactions(t)).catch(() => void 0), To(() => st.loadCachedChildInteractionStateForPosts(n, t));
		let r = ge();
		oi({
			source: "dialog-inbound-save",
			parentEventIds: t,
			rxNostr: A(),
			relayConfig: j(),
			isActive: r
		}).then((e) => {
			if (!(!r() || e.deletedReactionEventIds.length === 0 && e.deletedReplyEventIds.length === 0)) return st.loadCachedChildInteractionStateForPosts(P.posts, e.checkedParentEventIds);
		}).catch(() => void 0);
	}), ts(() => {
		let e = ie()?.revision ?? 0, t = ie()?.eventIds ?? [];
		!G(ue) || e <= 0 || P.isSearchMode || P.canReturnToLatest && wi === e || (wi = e, To(() => P.showSavedSelfPosts(t)).catch(() => void 0));
	}), ts(() => {
		if (G(ue)) return () => {
			nt.cancelCurrentChannelResolution();
		};
	});
	function sc(e) {
		return e ? e.values ? n()(e.key, { values: e.values }) : n()(e.key) : null;
	}
	function dc() {
		let e = P.displayTotalCountKnown;
		return sc(vt({
			totalCount: P.displayTotalCount,
			totalCountKnown: e,
			totalCountStatus: e ? "ready" : P.displayTotalCountStatus,
			isSearchMode: P.isSearchMode
		}));
	}
	function mc(e) {
		if (!e) return null;
		let t = Number(e.year), n = Number(e.month), r = Number(e.day), i = /* @__PURE__ */ new Date(0);
		i.setFullYear(t, n - 1, r), i.setHours(23, 59, 59, 999);
		let a = i.getTime();
		return Number.isFinite(a) ? Math.floor(a / 1e3) : null;
	}
	function hc() {
		return n()(O({
			direction: "older",
			isSearchMode: P.isSearchMode
		}));
	}
	function gc() {
		return n()(O({
			direction: "newer",
			isSearchMode: P.isSearchMode
		}));
	}
	async function vc() {
		let e = ge();
		if (!e()) return;
		let t = P.isSearchMode, n = t ? I.captureHistoryScrollAnchor() : null, r = await P.loadOlder();
		e() && r && t && I.restoreHistoryScrollAnchor(n);
	}
	function yc() {
		if (!G(ue) || !P.isSearchMode || !P.canLoadOlder || G(yi)) return !1;
		let e = bc(), t = P.posts, n = ++bi, r = ge();
		return $(yi, !0), P.loadOlder().then(() => {
			r() && n === bi && bc() === e && P.posts === t && !P.isSearchPageLoading && $(Ci, {
				key: e,
				posts: t
			});
		}).finally(() => {
			n === bi && ($(yi, !1), $(xi, G(xi) + 1));
		}), !0;
	}
	function bc() {
		return `${k() ?? ""}
${P.state.searchQuery}
${P.state.searchPage}`;
	}
	function xc() {
		bi += 1, $(yi, !1), $(Ci, null);
	}
	function Sc() {
		return G(ue) && !P.isSearchMode && P.state.listingMode === "contiguous" && P.state.hasOlderLocal && !P.isRefetchingAroundCurrentView;
	}
	function Cc() {
		return G(ue) && G(ca) && !P.isSearchMode && P.state.listingMode === "contiguous" && P.isOlderLocalAvailabilityKnown && !P.state.hasOlderLocal && !P.showSavedPostsBoundary && !G(_n) && !P.isFetchingFromRelays && P.canFetchOlderFromRelays;
	}
	function wc() {
		return Sc() || Cc();
	}
	function Ec() {
		P.state.hasOlderLocal ? nl() : rl();
	}
	function tl() {
		let e = null;
		return {
			captureAnchorEventId: () => (e = I.captureHistoryScrollAnchor(), e?.eventId ?? null),
			canCommitWindowChange: (e, t, n) => I.canCommitAutoLoadWindowChange(e, t, n),
			onCommitted: () => {
				Ta(), I.restoreHistoryScrollAnchor(e, { flushUpdates: !1 }), ia?.reconcileAfterCommit(), aa?.reconcileAfterCommit();
			}
		};
	}
	async function nl() {
		let e = ge();
		if (!(G(di) || Ei || !Sc())) {
			$(di, !0), Ei = !0;
			try {
				let t = await P.loadOlder(tl());
				!e() || t && P.state.hasOlderLocal || (Ei = !1);
			} finally {
				if (!e()) return;
				$(di, !1), ta || (Ei = !1), ia?.resumeAfterLoad();
			}
		}
	}
	async function rl() {
		let e = ge();
		if (G(di) || Ei || !Cc()) return;
		$(di, !0), $(pi, !0), Ei = !0;
		let t = P.state.loadedPosts.at(-1)?.eventId ?? null, n = !1;
		try {
			let r = await sl();
			if (!e()) return;
			r || $(mi, !0), Ei = n = r && (P.state.loadedPosts.at(-1)?.eventId ?? null) !== t;
		} finally {
			e() && ($(di, !1), $(pi, !1), !n && !ta && (Ei = !1), ia?.resumeAfterLoad());
		}
	}
	function il() {
		return G(ue) && !P.isSearchMode && P.state.listingMode === "contiguous" && P.state.hasNewerLocal && !G(un) && !G(_n) && !P.isRefetchingAroundCurrentView;
	}
	async function al() {
		let e = ge();
		if (!(G(vi) || ea || !il())) {
			$(vi, !0), ea = !0;
			try {
				await P.loadNewer(tl());
			} finally {
				if (!e()) return;
				$(vi, !1), na || (ea = !1), aa?.resumeAfterLoad();
			}
		}
	}
	async function ol() {
		let e = ge();
		if (!e()) return;
		let t = await P.showSavedOlderPosts();
		e() && t && I.resetHistoryScrollSoon();
	}
	async function sl() {
		let e = ge();
		if (!e()) return !1;
		let t = I.captureHistoryScrollAnchor(), n = G(ci)?.scrollTop ?? null;
		P.state.loadedPosts.length, G(ci)?.scrollHeight, G(ci)?.clientHeight;
		let r = null, i = () => {
			e() && n !== null && G(ue) && G(ci) && (I.restoreHistoryScrollAnchor(t, { flushUpdates: !1 }) || (G(ci).scrollTop = n), r = G(ci).scrollTop);
		}, a = await P.fetchOlderFromRelays({
			anchorEventId: t?.eventId,
			viewportCommit: {
				captureAnchorEventId: () => (t = I.captureHistoryScrollAnchor(), e() ? (t && (n = G(ci)?.scrollTop ?? null), t?.eventId ?? null) : null),
				onCommitted: () => {
					Ta(), i();
				}
			}
		});
		if (!e() || (await mo(), !e())) return !1;
		let o = r !== null && Math.abs((G(ci)?.scrollTop ?? r) - r) >= .5;
		return a && !o && i(), P.latestOlderBackfillUiResult, G(ci)?.scrollTop, G(ci)?.scrollHeight, a;
	}
	async function cl() {
		let e = ge(), t = await sl();
		e() && t && $(mi, !1);
	}
	async function ll() {
		let e = ge();
		if (!e()) return;
		let t = P.isSearchMode ? null : I.captureHistoryScrollAnchor(), n = await P.loadNewer();
		e() && n && (P.isSearchMode ? I.resetHistoryScrollSoon() : I.restoreHistoryScrollAnchor(t));
	}
	async function ul() {
		let e = ge();
		if (!e()) return;
		I.clearAllSessionScrollAnchorsForCurrentPubkey();
		let t = P.canReturnToLatest ? await P.returnToLatest() : !1;
		e() && ($(un, !1), t || !I.isHistoryScrolledToTop) && I.resetHistoryScrollSoon();
	}
	async function dl() {
		let e = ge();
		if (!e() || G(_n)) return;
		let t = mc(G(pn));
		if (t === null) return;
		let n = ++vn;
		$(_n, !0);
		try {
			I.clearAllSessionScrollAnchorsForCurrentPubkey();
			let r = await P.jumpToCreatedAt(t);
			if (!e() || n !== vn) return;
			$(un, r, !0), r && ($(ln, "none"), $(hn, !1), I.resetHistoryScrollSoon());
		} finally {
			n === vn && $(_n, !1);
		}
	}
	function fl(e) {
		return G(to)[e.eventId] ?? ba(e);
	}
	function pl(e) {
		return G(hr)[e.eventId] === "sending";
	}
	function ml(e) {
		return G(hr)[e.eventId] === "failed";
	}
	function hl(e) {
		return G(gr)[e.eventId] === "sending";
	}
	let gl = us(() => A(), () => G(ue) && !fe, () => `${k()}:${JSON.stringify(j())}`), _l = {
		getSensitiveBodyLoader: eo,
		onImageOpen: ld,
		buildPostRecordForNode: cu,
		getActionItems: (e) => Ee(cu(e), { externalClient: !0 })
	};
	function vl(e) {
		return {
			onRefreshRelatedEvents: (t) => void sr(e, t),
			onToggleNodeParent: (t) => I.preserveThreadParentToggleScroll(e.eventId, t, () => st.toggleNodeParent(e, t)),
			onRetryNodeParent: (t) => st.retryNodeParent(e, t),
			onToggleNodeChildren: (t) => st.toggleNodeChildren(e, t),
			onRetryNodeChildren: (t) => st.retryNodeChildren(e, t)
		};
	}
	function yl(e) {
		let t = ut(e).repliesActionState;
		return sc(fi(t)) ?? "";
	}
	function bl(e) {
		return !!G(Tr)[e.eventId];
	}
	function xl(e) {
		return !!G(Tr)[e];
	}
	function Sl(e) {
		$(Tr, {
			...G(Tr),
			[e]: !G(Tr)[e]
		}, !0);
	}
	function Cl(e) {
		let t = G(ct).get(e);
		return t && ![6, 16].includes(t.kind) ? ut(t).reactionReadModel : Tt.getReadModel(e);
	}
	function wl(e) {
		let t = Cl(e);
		return sc(N({
			visible: xl(e),
			reactionCount: t?.totalCount ?? 0
		})) ?? "";
	}
	function Tl(e) {
		let t = ut(e).reactionSummary.totalCount;
		return sc(N({
			visible: bl(e),
			reactionCount: t
		})) ?? "";
	}
	function El(e) {
		Sl(e.eventId);
	}
	function eu(e) {
		let t = ut(e).repliesActionState;
		t.status === "failed" || t.status === "loaded" && t.replyCount === 0 ? st.retryChildren(e) : st.toggleChildren(e);
	}
	function tu(e) {
		return !_() && rc(e, k());
	}
	function nu(e) {
		tu(e) && tn.openDeleteConfirm(e);
	}
	async function ru(e, t) {
		let n = ge();
		if (!G(ue) || hl(e)) return;
		let r = ou(e, t);
		$(gr, {
			...G(gr),
			[e.eventId]: "sending"
		}, !0);
		let i = await gl.broadcast(e) ?? { success: !1 };
		n() && ($(gr, {
			...G(gr),
			[e.eventId]: void 0
		}, !0), su(r, i));
	}
	function iu() {
		Sr &&= (clearTimeout(Sr), void 0), $(vr, !1), $(wr, void 0);
	}
	function au(e, t) {
		$(wr, {
			eventId: e.eventId,
			...si(t.clientX, t.clientY)
		}, !0);
	}
	function ou(e, t) {
		if (G(wr)?.eventId === e.eventId) return {
			x: G(wr).x,
			y: G(wr).y
		};
		let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
		return si(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
	}
	function su(e, t) {
		Sr && clearTimeout(Sr), $(yr, e.x, !0), $(br, e.y, !0), $(xr, t.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0), $(vr, !0), Sr = setTimeout(() => {
			$(vr, !1), Sr = void 0;
		}, 1800);
	}
	function cu(e) {
		return _c(e.node.event, e.node.relayUrls);
	}
	function lu(e, t) {
		return `quote-preview:${e}:${t}`;
	}
	function uu(e, t) {
		t && tn.closeAllPostItemMenus(), tn.setPostMenuOpen(e, t);
	}
	function du(e, t = []) {
		$(ur, e, !0), $(pr, [...t], !0), $(mr, G(mr) + 1), $(cr, !0);
	}
	function fu(e, t) {
		let n = A(), r = k();
		return el({
			structure: e,
			relayHints: G(pr),
			rxNostr: n,
			relayConfig: j(),
			signal: t
		}).then((e) => t.aborted || n !== A() || r !== k() ? null : e);
	}
	function pu(e, t) {
		return eo(e)?.observe?.(t) ?? (() => {});
	}
	function mu() {
		return {
			client: _r.externalNostrClient,
			customUrlTemplate: _r.externalNostrClientCustomUrl
		};
	}
	function hu() {
		let e = m(mu());
		return e ? n()("postHistory.openInExternalClient", { values: { client: e } }) : n()("postHistory.openInExternalClientFallback");
	}
	function gu(e) {
		let t = y(e, mu(), Tn.value);
		t && window.open(t, "_blank", "noopener,noreferrer");
	}
	async function _u(e) {
		let t = ge();
		if (!G(ue)) return !1;
		let n = await S()?.(e) ?? !1;
		return n && t() && ec(), n;
	}
	async function vu(e) {
		if (!v()) return;
		let t = ge();
		await v()(e) !== !1 && t() && ec();
	}
	function yu(e) {
		x() && (x()(e), ec());
	}
	function bu() {
		tn.cancelDeleteConfirm();
	}
	async function xu() {
		let e = ge();
		e() && (await mo(), e() && G(ln) === "search" && G(da)?.focus({ preventScroll: !0 }));
	}
	function Su() {
		G(ln) === "search" ? (Cu(), $(xn, !1)) : ($(ln, "search"), $(xn, !1), xu());
	}
	function Cu() {
		I.clearCurrentSessionScrollAnchor(), $(ln, "none"), P.resetSearchState(), xc();
	}
	async function wu(e) {
		let t = ++dn;
		$(un, !0);
		let n = I.captureHistoryEventPanelTop(e.eventId), r = await P.jumpToEventId(e.eventId);
		t === dn && G(ue) && (r ? (I.clearAllSessionScrollAnchorsForCurrentPubkey(), $(ln, "none"), P.resetSearchState(), $(fn, e.eventId, !0), I.scrollHistoryEventToPanelTopSoon(e.eventId, n)) : $(un, !1));
	}
	function Tu() {
		let e = G(ln) !== "jump-date";
		e && (G(ln) === "search" || P.isSearchMode) && Cu(), $(ln, e ? "jump-date" : "none", !0), e || $(hn, !1), $(xn, !1);
	}
	function Eu() {
		$(ln, "none"), $(hn, !1);
	}
	function ed() {
		$(cn, !0), $(xn, !1);
	}
	function td() {
		$(Sn, !0), $(xn, !1);
	}
	async function nd(e) {
		await id(() => P.refreshAfterLocalImport(e));
	}
	let rd = "ehagaki-post-history-coverage-import";
	ts(() => {
		if (!globalThis.__POST_HISTORY_COVERAGE__) return;
		let e = (e) => {
			if (!(e instanceof CustomEvent)) return;
			let t = e.detail;
			if (!t?.result || typeof t.resolve != "function") return;
			let n = t.resolve;
			nd(t.result).finally(n);
		};
		return window.addEventListener(rd, e), () => {
			window.removeEventListener(rd, e);
		};
	});
	async function id(e) {
		let t = ge();
		if (!t()) return;
		let n = k(), r = dn, i = I.captureHistoryScrollAnchor(), a = G(ci)?.scrollTop ?? null;
		await e(), t() && G(ue) && k() === n && r === dn && !P.isSearchMode && G(ci) && !I.restoreHistoryScrollAnchor(i) && a !== null && (G(ci).scrollTop = a);
	}
	function ad() {
		G(_n) || ($(xn, !1), P.refetchAroundCurrentView());
	}
	function od() {
		let e = ge();
		I.clearAllSessionScrollAnchorsForCurrentPubkey(), $(xn, !1), P.jumpToOldest().then((t) => {
			e() && (t || !I.isHistoryScrolledToBottom) && I.resetHistoryScrollToBottomSoon();
		});
	}
	function sd() {
		$(xn, !1), ul();
	}
	function cd() {
		$(cn, !1);
	}
	function ld(e) {
		$(F, e.mediaList, !0), $(ri, e.index, !0), $(ii, e.mediaList.length > 0 && e.index >= 0, !0);
	}
	function ud(e) {
		$(ri, e, !0);
	}
	function dd() {
		$(ii, !1), $(F, [], !0), $(ri, -1);
	}
	let pd = Q(!1);
	ts(() => {
		G(ue) || $(pd, !1);
	});
	async function md() {
		let e = ge(), t = tn.deleteTargetPost;
		if (!t) return;
		G(hr)[t.eventId] = "sending";
		let n = await gl.deletePost(t) ?? { success: !1 };
		if (e()) {
			if ($(pd, n.success && n.sensitivePayloadOmitted === !0, !0), n.success && typeof n.deletedAt == "number" && n.deletionEventId) {
				if (P.patchDeletedPost(t.eventId, n.deletedAt, n.deletionEventId), st.recordDeletedEvent({
					eventId: t.eventId,
					authorPubkey: t.pubkeyHex,
					deletionEvent: n.deletionEvent ?? null,
					deletionEventAttestation: n.deletionEventAttestation
				}).catch(() => void 0), delete G(hr)[t.eventId], gn(t.kind)) for (let e of P.posts) _a(e.kind) && e.deletedAt === void 0 && oa(e)?.eventId === t.eventId && ye.retry(e);
			} else oe(n.error) ? delete G(hr)[t.eventId] : G(hr)[t.eventId] = "failed";
			tn.clearDeleteTarget();
		}
	}
	async function hd() {
		let e = k(), t = ++dn, n = await P.deleteLocalHistory();
		G(ue) && k() === e && t === dn && n && (I.clearAllSessionScrollAnchorsForCurrentPubkey(), $(cn, !1), $(ln, "none"), I.resetHistoryScrollSoon());
	}
	var gd = {
		activate: me,
		suspend: he,
		invalidateSession: function() {
			he(), de++;
		},
		isFullscreen: function() {
			return G(ii);
		},
		prepareClose: Ts
	}, _d = Y(), vd = q(_d), yd = (e) => {
		var t = h9(), r = q(t), i = J(r);
		ee(i, {
			get show() {
				return G(tr);
			},
			variant: "parent-top",
			children: (e, t) => {
				var r = w5(), i = W(r, !0);
				K((e) => V(i, e), [() => n()(G(nr))]), z(e, r);
			},
			$$slots: { default: !0 }
		});
		var a = U(i, 2), p = (e) => {
			var t = T5(), r = W(t, !0);
			K((e) => V(r, e), [() => n()("postHistory.sensitivePayloadDeletionOmitted")]), z(e, t);
		};
		H(a, (e) => {
			G(pd) && e(p);
		});
		var m = U(a, 2), h = J(m), g = J(h), _ = (e) => {
			var t = E5(), n = J(t), r = W(n, !0);
			B(t), K(() => V(r, I.currentMonthLabel)), z(e, t);
		};
		H(g, (e) => {
			I.currentMonthLabel && e(_);
		});
		var y = U(g, 2);
		{
			let e = Z(() => n()("postHistory.jumpToDate"));
			pt(y, {
				className: "post-history-heading-action-button post-history-heading-calendar-button",
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				get ariaLabel() {
					return G(e);
				},
				onClick: Tu,
				children: (e, t) => {
					var n = e7();
					z(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		B(h);
		var b = U(h, 2), w = J(b), O = (e) => {
			{
				let t = Z(() => er.progress.phase === "loading" ? n()("postHistory.exportLoading") : er.progress.phase === "verifying" ? n()("postHistory.exportVerifying", { values: {
					processed: er.progress.processed ?? 0,
					total: er.progress.total ?? 0
				} }) : n()("postHistory.exportCreating"));
				sn(e, {
					get text() {
						return G(t);
					},
					showLoader: !0,
					loaderSize: 30,
					state: "loading",
					customClass: "status-loading-placeholder"
				});
			}
		};
		H(w, (e) => {
			er.running && e(O);
		});
		var te = U(w, 2);
		{
			let e = Z(() => `post-history-heading-action-button post-history-heading-refetch-button ${G(yn) ? "loading" : ""}`), t = Z(() => n()("postHistory.repair")), r = Z(() => G(_n) || !P.canRefetchAroundCurrentView);
			pt(te, {
				get className() {
					return G(e);
				},
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				get ariaLabel() {
					return G(t);
				},
				get "aria-busy"() {
					return G(yn);
				},
				get disabled() {
					return G(r);
				},
				onClick: ad,
				children: (e, t) => {
					var n = Y(), r = q(n), i = (e) => {
						sn(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					}, a = (e) => {
						var t = t7();
						z(e, t);
					};
					H(r, (e) => {
						G(yn) ? e(i) : e(a, -1);
					}), z(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		var j = U(te, 2);
		{
			let e = Z(() => n()(G(ln) === "search" ? "postHistory.hideSearch" : "postHistory.showSearch"));
			pt(j, {
				className: "post-history-heading-action-button post-history-heading-search-button",
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				get ariaLabel() {
					return G(e);
				},
				onClick: Su,
				children: (e, t) => {
					var n = n7();
					z(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		var ne = U(j, 2);
		L(ne, () => ti, (e, t) => {
			t(e, {
				get open() {
					return G(xn);
				},
				set open(e) {
					$(xn, e, !0);
				},
				children: (e, t) => {
					var r = d7(), i = q(r);
					{
						let e = Z(() => `menu-trigger post-history-menu-trigger post-history-heading-menu-trigger ${G(xn) ? "is-open" : ""}`.trim()), t = Z(() => n()("postHistory.openMenu"));
						L(i, () => En, (n, r) => {
							r(n, {
								get class() {
									return G(e);
								},
								get "aria-label"() {
									return G(t);
								},
								children: (e, t) => {
									var n = r7();
									z(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var a = U(i, 2);
					L(a, () => it, (e, t) => {
						t(e, {
							get to() {
								return f;
							},
							children: (e, t) => {
								var r = Y(), i = q(r);
								L(i, () => Si, (e, t) => {
									t(e, {
										side: "bottom",
										align: "end",
										sideOffset: 8,
										class: "post-history-menu-content",
										trapFocus: !1,
										preventScroll: !1,
										onCloseAutoFocus: (e) => e.preventDefault(),
										children: (e, t) => {
											var r = u7(), i = J(r), a = (e) => {
												var t = i7(), n = q(t), r = J(n), i = W(r, !0);
												B(n);
												var a = U(n, 2);
												L(a, () => fc, (e, t) => {
													t(e, { class: "post-history-menu-separator" });
												}), K((e) => V(i, e), [() => dc()]), z(e, t);
											}, o = Z(() => dc());
											H(i, (e) => {
												G(o) && e(a);
											});
											var s = U(i, 2);
											{
												let e = Z(() => !G(lo));
												L(s, () => Cr, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return G(e);
														},
														onSelect: sd,
														children: (e, t) => {
															var r = a7(), i = U(q(r), 2), a = W(i, !0);
															K((e) => V(a, e), [() => n()("postHistory.returnToLatest")]), z(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var c = U(s, 2);
											{
												let e = Z(() => !G(uo));
												L(c, () => Cr, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return G(e);
														},
														onSelect: od,
														children: (e, t) => {
															var r = o7(), i = U(q(r), 2), a = W(i, !0);
															K((e) => V(a, e), [() => n()("postHistory.jumpToOldest")]), z(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var l = U(c, 2);
											L(l, () => fc, (e, t) => {
												t(e, { class: "post-history-menu-separator" });
											});
											var u = U(l, 2);
											{
												let e = Z(() => !k() || er.running);
												L(u, () => Cr, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return G(e);
														},
														get onSelect() {
															return er.start;
														},
														children: (e, t) => {
															var r = s7(), i = U(q(r), 2), a = W(i, !0);
															K((e) => V(a, e), [() => n()("postHistory.export")]), z(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var d = U(u, 2);
											{
												let e = Z(() => !k());
												L(d, () => Cr, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return G(e);
														},
														onSelect: td,
														children: (e, t) => {
															var r = c7(), i = U(q(r), 2), a = W(i, !0);
															K((e) => V(a, e), [() => n()("postHistory.import")]), z(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var f = U(d, 2);
											{
												let e = Z(() => !k() || !A());
												L(f, () => Cr, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return G(e);
														},
														onSelect: () => {
															$(xn, !1), wn.setOpen(!0);
														},
														children: (e, t) => {
															var r = c7(), i = U(q(r), 2), a = W(i, !0);
															K((e) => V(a, e), [() => n()("postHistory.fullScanTitle")]), z(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var p = U(f, 2);
											L(p, () => fc, (e, t) => {
												t(e, { class: "post-history-menu-separator" });
											});
											var m = U(p, 2);
											L(m, () => Cr, (e, t) => {
												t(e, {
													class: "menu-action-button menu-action-button-danger",
													onSelect: ed,
													children: (e, t) => {
														var r = l7(), i = U(q(r), 2), a = W(i, !0);
														K((e) => V(a, e), [() => n()("postHistory.deleteLocalHistory")]), z(e, r);
													},
													$$slots: { default: !0 }
												});
											}), B(r), z(e, r);
										},
										$$slots: { default: !0 }
									});
								}), z(e, r);
							},
							$$slots: { default: !0 }
						});
					}), z(e, r);
				},
				$$slots: { default: !0 }
			});
		}), B(b), B(m), vo(m, (e) => $(ai, e), () => G(ai));
		var re = U(m, 2), ie = (e) => {
			var t = m7(), r = J(t);
			let i;
			var a = J(r), o = J(a), s = (e) => {
				sn(e, {
					variant: "spinner",
					showLoader: !0,
					loaderSize: 24,
					ariaHidden: !0,
					customClass: "post-history-search-spinner"
				});
			}, c = (e) => {
				var t = f7();
				z(e, t);
			};
			H(o, (e) => {
				P.isSearchPageLoading ? e(s) : e(c, -1);
			}), B(a);
			var l = U(a, 2);
			ho(l), vo(l, (e) => $(da, e), () => G(da)), B(r);
			var u = U(r, 2);
			{
				let e = Z(() => n()("postHistory.hideSearch"));
				pt(u, {
					type: "button",
					class: "post-history-search-close",
					contentLayout: "icon",
					shape: "square",
					get ariaLabel() {
						return G(e);
					},
					onClick: Cu,
					children: (e, t) => {
						var n = p7();
						z(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			B(t), K((e, t) => {
				i = Ea(r, 1, "post-history-search-input-wrapper svelte-9hvdbo", null, i, { "post-history-search-active": P.isSearchMode }), ns(l, "placeholder", e), ns(l, "aria-label", t), ns(l, "aria-busy", P.isSearchPageLoading ? "true" : "false");
			}, [() => n()("postHistory.searchPlaceholder"), () => n()("postHistory.search")]), bo(l, () => P.state.searchInput, (e) => P.state.searchInput = e), z(e, t);
		};
		H(re, (e) => {
			G(ln) === "search" && e(ie);
		});
		var ae = U(re, 2), oe = (e) => {
			i2(e, {
				get loading() {
					return G(_n);
				},
				onSubmit: () => void dl(),
				onClose: Eu,
				get value() {
					return G(pn);
				},
				set value(e) {
					$(pn, e, !0);
				},
				get placeholder() {
					return G(mn);
				},
				set placeholder(e) {
					$(mn, e, !0);
				},
				get open() {
					return G(hn);
				},
				set open(e) {
					$(hn, e, !0);
				}
			});
		};
		H(ae, (e) => {
			G(ln) === "jump-date" && e(oe);
		});
		var se = U(ae, 2), ce = J(se), le = (e) => {
			var t = h7(), n = J(t);
			sn(n, {
				variant: "spinner",
				showLoader: !0,
				loaderSize: 24
			}), B(t), z(e, t);
		}, de = (e) => {
			var t = v7(), r = J(t);
			fs(r, {
				icon: (e) => {
					var t = g7();
					z(e, t);
				},
				children: (e, t) => {
					var r = _7(), i = W(r, !0);
					K((e) => V(i, e), [() => P.isSearchMode ? n()("postHistory.searchNoResults") : n()("postHistory.empty")]), z(e, r);
				},
				$$slots: {
					icon: !0,
					default: !0
				}
			}), B(t), z(e, t);
		}, N = (e) => {
			var t = l9(), r = q(t), i = (e) => {
				var t = b7(), n = J(t);
				{
					let e = Z(() => !P.canLoadNewer);
					pt(n, {
						type: "button",
						variant: "default",
						className: "post-history-nav-button",
						contentLayout: "iconText",
						get disabled() {
							return G(e);
						},
						onClick: () => void ll(),
						children: (e, t) => {
							var n = y7(), r = U(q(n));
							K((e) => V(r, ` ${e ?? ""}`), [() => gc()]), z(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				B(t), z(e, t);
			};
			H(r, (e) => {
				(P.isSearchMode ? P.canLoadNewer : P.state.hasNewerLocal && (G(un) || !sa || P.state.listingMode !== "contiguous")) && e(i);
			});
			var a = U(r, 2), f = (e) => {
				var t = S7();
				let n;
				var r = J(t), i = (e) => {
					var t = x7(), n = J(t), r = (e) => {
						sn(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					};
					H(n, (e) => {
						G(vi) && e(r);
					}), B(t), z(e, t);
				};
				H(r, (e) => {
					G(la) && P.state.hasNewerLocal && e(i);
				}), B(t), K(() => n = Ea(t, 1, "post-history-auto-load-slot post-history-auto-load-newer-slot svelte-9hvdbo", null, n, { "post-history-auto-load-newer-slot-reserved": G(la) })), z(e, t);
			};
			H(a, (e) => {
				sa && !P.isSearchMode && P.state.listingMode === "contiguous" && !G(un) && e(f);
			});
			var p = U(a, 2);
			so(p, 21, () => P.posts, (e) => e.eventId, (e, t) => {
				let r = Z(() => ut(G(t))), i = Z(() => vl(G(t)));
				var a = w7();
				let f;
				var p = J(a), m = J(p), h = J(m), g = (e) => {
					{
						let n = Z(() => S() ? _u : void 0), r = Z(() => Ce(G(t))), i = Z(() => ot(G(t))), a = Z(() => v() ? vu : void 0), o = Z(() => x() ? yu : void 0), c = Z(() => eo(Ce(G(t)).event)), f = Z(() => Ce(G(t)).event ? G(ps)[Ce(G(t)).event.id] : void 0), p = Z(() => Se(Ce(G(t)).event?.kind)), m = Z(() => Ce(G(t)).event && _t(Ce(G(t)).event.id) ? s : void 0);
						bs(e, {
							get onReactionPost() {
								return G(n);
							},
							get onZapPost() {
								return C();
							},
							get reactionExtras() {
								return l;
							},
							get reactionDetails() {
								return u;
							},
							get post() {
								return G(t);
							},
							get preview() {
								return G(r);
							},
							get channelText() {
								return G(i);
							},
							get menu() {
								return d;
							},
							onRetry: () => ye.retry(G(t)),
							get onReplyPost() {
								return G(a);
							},
							get onQuotePost() {
								return G(o);
							},
							get loadSensitiveBody() {
								return G(c);
							},
							get model() {
								return G(f);
							},
							get targetLabel() {
								return G(p);
							},
							get targetQuotes() {
								return G(m);
							},
							get scrollRoot() {
								return G(ci);
							},
							onImageOpen: ld,
							get emojiLoadStateByUrl() {
								return va.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return va.emojiImageMetaByUrl;
							}
						});
					}
				}, _ = Z(() => _a(G(t).kind)), y = (e) => {
					var a = C7(), s = q(a), l = (e) => {
						{
							let r = Z(() => G(t).kind === 42 ? nt.getChannelText(G(t), n()) : null), i = Z(() => ml(G(t))), a = Z(() => !G(M)), o = Z(() => tn.isPostMenuOpen(G(t).eventId));
							r0(e, {
								get post() {
									return G(t);
								},
								get channelText() {
									return G(r);
								},
								get deletionFailed() {
									return G(i);
								},
								get showTimestampMenu() {
									return G(a);
								},
								get menuOpen() {
									return G(o);
								},
								onMenuOpenChange: (e) => uu(G(t).eventId, e),
								get showSurroundingPostsAction() {
									return P.isSearchMode;
								},
								onShowSurroundingPosts: () => void wu(G(t)),
								getActionItems: () => Ee(G(t), { externalClient: !0 })
							});
						}
					}, u = Z(() => G(t).kind === 42 || G(t).deletedAt || ml(G(t)) || !G(M));
					H(s, (e) => {
						G(u) && e(l);
					});
					var d = U(s, 2);
					{
						let e = Z(() => S() ? _u : void 0), n = Z(() => v() ? vu : void 0), a = Z(() => x() ? yu : void 0);
						nv(d, po({
							get state() {
								return G(r);
							},
							section: "parent"
						}, () => _l, () => G(i), {
							get previewModelByEventId() {
								return G(ps);
							},
							get nodeQuotes() {
								return c;
							},
							hasNodeQuotes: _t,
							get emojiLoadStateByUrl() {
								return va.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return va.emojiImageMetaByUrl;
							},
							get scrollRoot() {
								return G(ci);
							},
							get onReactionPost() {
								return G(e);
							},
							get onZapPost() {
								return C();
							},
							get onReplyPost() {
								return G(n);
							},
							get onQuotePost() {
								return G(a);
							},
							onToggleParent: () => I.preserveThreadParentToggleScroll(G(t).eventId, G(t).eventId, () => st.toggleParent(G(t))),
							onRetryParent: () => st.retryParent(G(t))
						}));
					}
					var f = U(d, 2), p = J(f), m = J(p);
					{
						let e = (e) => {
							{
								let n = Z(() => ma.shouldCollapsePost(G(t))), r = Z(() => ma.isPostExpanded(G(t))), i = Z(() => "post-preview-content-" + G(t).eventId);
								lc(e, {
									placement: "overlay",
									get visible() {
										return G(n);
									},
									get expanded() {
										return G(r);
									},
									get controls() {
										return G(i);
									},
									onToggle: () => ma.togglePostExpanded(G(t).eventId)
								});
							}
						}, n = (e) => {
							o(e, () => G(t).eventId);
						}, r = Z(() => fl(G(t))), i = Z(() => eo(G(t).rawEvent)), a = Z(() => "post-preview-content-" + G(t).eventId), s = Z(() => !ma.isPostExpanded(G(t)));
						Ct(m, {
							get model() {
								return G(r);
							},
							get loadSensitiveBody() {
								return G(i);
							},
							resolveSensitiveDisplayContent: (e) => Et({
								content: e,
								tags: G(t).tags
							}),
							get contentWarningEventId() {
								return G(t).eventId;
							},
							density: "standard",
							get emojiLoadStateByUrl() {
								return va.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return va.emojiImageMetaByUrl;
							},
							get scrollRoot() {
								return G(ci);
							},
							get previewCollapseAction() {
								return ma.previewRef;
							},
							get previewCollapseEventId() {
								return G(t).eventId;
							},
							get previewContentId() {
								return G(a);
							},
							get isTextCollapsed() {
								return G(s);
							},
							onImageOpen: ld,
							textOverlay: e,
							afterContentAndMedia: n,
							$$slots: {
								textOverlay: !0,
								afterContentAndMedia: !0
							}
						});
					}
					B(p);
					var h = U(p, 2);
					{
						let e = Z(() => S() ? _u : void 0), n = Z(() => v() ? vu : void 0), i = Z(() => x() ? yu : void 0), a = Z(() => yl(G(t))), o = Z(() => bl(G(t))), s = Z(() => Tl(G(t))), c = Z(() => tn.isPostMenuOpen(G(t).eventId)), l = Z(hu), u = Z(() => ei.getReadModel(G(t).eventId)), d = Z(() => !!G(Er)[G(t).eventId]);
						lv(h, {
							get post() {
								return G(t);
							},
							get showTimestampMenu() {
								return G(M);
							},
							get graphState() {
								return G(r);
							},
							get emojiLoadStateByUrl() {
								return va.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return va.emojiImageMetaByUrl;
							},
							get onReactionPost() {
								return G(e);
							},
							get onZapPost() {
								return C();
							},
							get onReplyPost() {
								return G(n);
							},
							get onQuotePost() {
								return G(i);
							},
							get repliesActionLabel() {
								return G(a);
							},
							onRepliesAction: () => eu(G(t)),
							get reactionsExpanded() {
								return G(o);
							},
							get reactionsActionLabel() {
								return G(s);
							},
							onToggleReactions: () => El(G(t)),
							get menuOpen() {
								return G(c);
							},
							onMenuOpenChange: (e) => uu(G(t).eventId, e),
							get externalClientLabel() {
								return G(l);
							},
							onOpenExternalClient: () => gu(G(t)),
							onRefreshRelatedEvents: () => void sr(G(t)),
							get isSearchMode() {
								return P.isSearchMode;
							},
							onShowSurroundingPosts: () => void wu(G(t)),
							getActionItems: () => Ee(G(t), { externalClient: !1 }),
							get zapReadModel() {
								return G(u);
							},
							get zapsExpanded() {
								return G(d);
							},
							onToggleZaps: () => ni(G(t).eventId),
							get rxNostr() {
								return A();
							}
						});
					}
					var g = U(h, 2);
					{
						let e = Z(() => S() ? _u : void 0), t = Z(() => v() ? vu : void 0), n = Z(() => x() ? yu : void 0);
						nv(g, po({
							get state() {
								return G(r);
							},
							section: "children"
						}, () => _l, () => G(i), {
							get previewModelByEventId() {
								return G(ps);
							},
							get nodeQuotes() {
								return c;
							},
							hasNodeQuotes: _t,
							get emojiLoadStateByUrl() {
								return va.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return va.emojiImageMetaByUrl;
							},
							get scrollRoot() {
								return G(ci);
							},
							get onReactionPost() {
								return G(e);
							},
							get onZapPost() {
								return C();
							},
							get onReplyPost() {
								return G(t);
							},
							get onQuotePost() {
								return G(n);
							},
							getReactionReadModel: Cl,
							isReactionExpanded: xl,
							getReactionLabel: wl,
							onToggleReaction: Sl
						}));
					}
					B(f), K(() => {
						ns(f, "data-post-history-thread-anchor-scope-id", G(t).eventId), ns(f, "data-post-history-thread-anchor-event-id", G(t).eventId);
					}), z(e, a);
				};
				H(h, (e) => {
					G(_) ? e(g) : e(y, -1);
				}), B(m), B(p), B(a), K(() => {
					f = Ea(a, 1, "post-history-item svelte-9hvdbo", null, f, {
						"post-history-item-deleted": !!G(t).deletedAt,
						"post-history-item-focused": G(t).eventId === G(fn)
					}), ns(a, "data-post-history-event-id", G(t).eventId), ns(a, "data-post-history-posted-at", G(t).postedAt);
				}), z(e, a);
			}), B(p);
			var m = U(p, 2), h = (e) => {
				var t = E7(), n = J(t), r = (e) => {
					var t = T7(), n = J(t), r = (e) => {
						sn(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					};
					H(n, (e) => {
						G(gi) && G(di) && !G(pi) && P.syncStatus !== "syncing" && e(r);
					}), B(t), vo(t, (e) => $(ui, e), () => G(ui)), z(e, t);
				}, i = Z(() => P.state.hasOlderLocal || Cc() || G(pi));
				H(n, (e) => {
					G(i) && e(r);
				}), B(t), z(e, t);
			};
			H(m, (e) => {
				sa && !P.isSearchMode && P.state.listingMode === "contiguous" && !P.showSavedPostsBoundary && e(h);
			});
			var g = U(m, 2), _ = (e) => {
				var t = e9(), r = J(t), i = W(r, !0), a = U(r, 2), o = W(a, !0);
				B(t), K((e, t) => {
					V(i, e), V(o, t);
				}, [() => n()("postHistory.savedOlderPostsShowing"), () => n()("postHistory.savedOlderPostsGapNotice")]), z(e, t);
			};
			H(g, (e) => {
				P.isShowingSavedOlderPosts && e(_);
			});
			var y = U(g, 2), b = (e) => {
				var t = r9(), r = J(t), i = J(r), a = (e) => {
					{
						let t = Z(() => !P.canFetchOlderFromRelays || P.isRefetchingAroundCurrentView);
						pt(e, {
							type: "button",
							variant: "primary",
							className: "post-history-nav-button",
							contentLayout: "iconText",
							get disabled() {
								return G(t);
							},
							onClick: () => void cl(),
							children: (e, t) => {
								var r = Y(), i = q(r), a = (e) => {
									{
										let t = Z(() => n()("postHistory.fetchOlderFromRelaysLoading"));
										sn(e, {
											get text() {
												return G(t);
											},
											showLoader: !0,
											loaderSize: 28,
											customClass: "post-history-nav-loading-placeholder"
										});
									}
								}, o = (e) => {
									var t = t9(), r = U(q(t));
									K((e) => V(r, ` ${e ?? ""}`), [() => n()("postHistory.fetchOlderFromRelays")]), z(e, t);
								};
								H(i, (e) => {
									P.isFetchingOlderFromRelays ? e(a) : e(o, -1);
								}), z(e, r);
							},
							$$slots: { default: !0 }
						});
					}
				};
				H(i, (e) => {
					(P.canFetchOlderFromRelays || P.isFetchingFromRelays) && e(a);
				});
				var o = U(i, 2);
				pt(o, {
					type: "button",
					variant: "default",
					className: "post-history-nav-button",
					contentLayout: "iconText",
					onClick: () => void ol(),
					children: (e, t) => {
						var r = n9(), i = U(q(r));
						K((e) => V(i, ` ${e ?? ""}`), [() => n()("postHistory.showSavedOlderPosts")]), z(e, r);
					},
					$$slots: { default: !0 }
				}), B(r), B(t), z(e, t);
			}, w = (e) => {
				var t = i9(), n = q(t), r = J(n);
				wa(r, () => `${bc()}
${G(xi)}`, (e) => {
					var t = T7(), n = J(t), r = (e) => {
						sn(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					};
					H(n, (e) => {
						G(yi) && e(r);
					}), B(t), Sa(t, () => (e) => Tc(G(ci), e, yc)), z(e, t);
				}), B(n), io(2), z(e, t);
			}, T = Z(() => P.isSearchMode && sa && P.state.searchHasNext && (G(Ci) === null || G(Ci).key !== bc() || G(Ci).posts !== P.posts) && (G(yi) || P.searchResultStatus === "ready" && P.canLoadOlder)), E = (e) => {
				var t = a9(), n = J(t);
				{
					let e = Z(() => !P.canLoadOlder);
					pt(n, {
						type: "button",
						variant: "default",
						className: "post-history-nav-button",
						contentLayout: "iconText",
						get disabled() {
							return G(e);
						},
						onClick: () => void vc(),
						children: (e, t) => {
							var n = n9(), r = U(q(n));
							K((e) => V(r, ` ${e ?? ""}`), [() => hc()]), z(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				B(t), z(e, t);
			}, D = (e) => {
				var t = a9(), n = J(t);
				{
					let e = Z(() => !P.canLoadOlder);
					pt(n, {
						type: "button",
						variant: "default",
						className: "post-history-nav-button",
						contentLayout: "iconText",
						get disabled() {
							return G(e);
						},
						onClick: () => void vc(),
						children: (e, t) => {
							var n = n9(), r = U(q(n));
							K((e) => V(r, ` ${e ?? ""}`), [() => hc()]), z(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				B(t), z(e, t);
			}, O = (e) => {
				var t = s9(), r = J(t), i = (e) => {
					var t = o9(), r = J(t);
					{
						let e = Z(() => n()("postHistory.fetchOlderFromRelaysLoading"));
						sn(r, {
							get text() {
								return G(e);
							},
							showLoader: !0,
							loaderSize: 28,
							customClass: "post-history-nav-loading-placeholder"
						});
					}
					B(t), z(e, t);
				}, a = (e) => {
					{
						let t = Z(() => !P.canFetchOlderFromRelays || P.isRefetchingAroundCurrentView);
						pt(e, {
							type: "button",
							variant: "primary",
							className: "post-history-nav-button",
							contentLayout: "iconText",
							get disabled() {
								return G(t);
							},
							onClick: () => void cl(),
							children: (e, t) => {
								var r = Y(), i = q(r), a = (e) => {
									{
										let t = Z(() => n()("postHistory.fetchOlderFromRelaysLoading"));
										sn(e, {
											get text() {
												return G(t);
											},
											showLoader: !0,
											loaderSize: 28,
											customClass: "post-history-nav-loading-placeholder"
										});
									}
								}, o = (e) => {
									var t = t9(), r = U(q(t));
									K((e) => V(r, ` ${e ?? ""}`), [() => n()("postHistory.fetchOlderFromRelays")]), z(e, t);
								};
								H(i, (e) => {
									P.isFetchingOlderFromRelays ? e(a) : e(o, -1);
								}), z(e, r);
							},
							$$slots: { default: !0 }
						});
					}
				};
				H(r, (e) => {
					G(pi) ? e(i) : !G(ca) && (P.canFetchOlderFromRelays || P.isFetchingFromRelays || P.isRefetchingAroundCurrentView) && e(a, 1);
				}), B(t), z(e, t);
			}, ee = (e) => {
				var t = c9();
				z(e, t);
			};
			H(y, (e) => {
				P.showSavedPostsBoundary ? e(b) : G(T) ? e(w, 1) : P.isSearchMode && P.canLoadOlder ? e(E, 2) : !P.isSearchMode && P.state.hasOlderLocal && (P.state.listingMode === "sparse" || !sa) ? e(D, 3) : P.showLocalExhaustedState ? e(O, 4) : P.isSearchMode && P.posts.length > 0 && e(ee, 5);
			}), z(e, t);
		};
		H(ce, (e) => {
			P.posts.length === 0 && G(fa) ? e(le) : G(xo) ? e(de, 1) : e(N, -1);
		});
		var fe = U(ce, 2), pe = (e) => {
			var t = u9(), r = J(t);
			{
				let e = Z(() => n()("postHistory.syncing"));
				sn(r, {
					get text() {
						return G(e);
					},
					variant: "spinner",
					showLoader: !0,
					loaderSize: 24
				});
			}
			B(t), z(e, t);
		};
		H(fe, (e) => {
			!P.isSearchMode && P.syncStatus === "syncing" && (P.posts.length > 0 || er.running) && e(pe);
		}), B(se), vo(se, (e) => $(ci, e), () => G(ci));
		var me = U(se, 2), he = (e) => {
			var t = f9(), r = J(t);
			{
				let e = Z(() => n()("postHistory.returnToLatest"));
				pt(r, {
					type: "button",
					variant: "default",
					shape: "circle",
					className: "post-history-latest-button",
					contentLayout: "icon",
					get ariaLabel() {
						return G(e);
					},
					onClick: () => void ul(),
					children: (e, t) => {
						var n = d9();
						z(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			B(t), z(e, t);
		};
		H(me, (e) => {
			G(lo) && e(he);
		});
		var ge = U(me, 2);
		{
			let e = Z(() => !!k() && !!A());
			yy(ge, {
				get open() {
					return wn.state.open;
				},
				get running() {
					return wn.state.running;
				},
				get canStart() {
					return G(e);
				},
				get progress() {
					return wn.state.progress;
				},
				get result() {
					return wn.state.result;
				},
				get elapsedMs() {
					return wn.state.elapsedMs;
				},
				get onOpenChange() {
					return wn.setOpen;
				},
				onStart: () => void wn.start(),
				get onCancel() {
					return wn.cancel;
				}
			});
		}
		var _e = U(ge, 2);
		ey(_e, {
			get open() {
				return G(Sn);
			},
			get ownerPubkeyHex() {
				return k();
			},
			getCurrentPubkeyHex: () => k(),
			onOpenChange: (e) => $(Sn, e, !0),
			onImported: nd
		});
		var ve = U(_e, 2);
		Es(ve, {
			get open() {
				return G(cr);
			},
			get rawEvent() {
				return G(ur);
			},
			get resetKey() {
				return G(mr);
			},
			loadPayloadEvent: fu,
			observePayloadStatus: pu,
			onOpenChange: (e) => $(cr, e, !0)
		});
		var be = U(ve, 2);
		ac(be, {
			get result() {
				return G(we);
			},
			get saveFailure() {
				return D();
			},
			get pending() {
				return T();
			},
			get anchor() {
				return G(ai);
			},
			anchorRightOffset: 16,
			get onRetrySave() {
				return E();
			}
		}), B(r);
		var xe = U(r, 2);
		{
			let e = Z(() => G(ue) && !wn.state.open && !er.running && !!G(ao)), t = Z(() => P.showStatusLoader ? "anchor-bottom-right" : "anchor-center"), r = Z(() => !P.showStatusLoader);
			ee(xe, {
				get show() {
					return G(e);
				},
				get variant() {
					return G(t);
				},
				get anchor() {
					return G(ai);
				},
				anchorRightOffset: 16,
				get showInfoIcon() {
					return G(r);
				},
				children: (e, t) => {
					var r = Y(), i = q(r), a = (e) => {
						{
							let t = Z(() => G(oo) ? n()(G(ao), { values: G(oo) }) : n()(G(ao))), r = Z(() => P.showStatusLoader ? "loading" : "complete"), i = Z(() => `status-loading-placeholder post-history-heading-status-placeholder${G(co) ? " status-error" : ""}`);
							sn(e, {
								get text() {
									return G(t);
								},
								get showLoader() {
									return P.showStatusLoader;
								},
								loaderSize: 30,
								get state() {
									return G(r);
								},
								get customClass() {
									return G(i);
								}
							});
						}
					};
					H(i, (e) => {
						G(ao) && e(a);
					}), z(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var Te = U(xe, 2);
		{
			let e = (e) => {
				var t = p9(), r = J(t), i = W(r, !0), a = U(r, 2), o = W(a, !0);
				B(t), K((e, t) => {
					V(i, e), V(o, t);
				}, [() => n()("postHistory.deleteRequestDescription"), () => n()("postHistory.deleteRequestWarning")]), z(e, t);
			}, t = Z(() => n()("postHistory.deleteRequestTitle")), r = Z(() => n()("postHistory.deleteRequestDescription")), i = Z(() => tn.deleteTargetPost && pl(tn.deleteTargetPost) ? n()("postHistory.deleteSending") : n()("postHistory.deleteConfirm")), a = Z(() => n()("postHistory.deleteCancel")), o = Z(() => tn.deleteTargetPost ? pl(tn.deleteTargetPost) : !1);
			_i(Te, {
				get open() {
					return tn.deleteConfirmOpen;
				},
				get onOpenChange() {
					return tn.setDeleteConfirmOpen;
				},
				get title() {
					return G(t);
				},
				get description() {
					return G(r);
				},
				get confirmLabel() {
					return G(i);
				},
				get cancelLabel() {
					return G(a);
				},
				confirmVariant: "danger",
				get confirmDisabled() {
					return G(o);
				},
				onConfirm: md,
				onCancel: bu,
				contentClass: "post-history-delete-confirm",
				children: e,
				$$slots: { default: !0 }
			});
		}
		var et = U(Te, 2);
		{
			let e = (e) => {
				var t = m9(), r = J(t), i = W(r, !0);
				B(t), K((e) => V(i, e), [() => n()("postHistory.deleteLocalHistoryDescription")]), z(e, t);
			}, t = Z(() => n()("postHistory.deleteLocalHistoryTitle")), r = Z(() => n()("postHistory.deleteLocalHistoryDescription")), i = Z(() => n()("postHistory.deleteLocalHistoryConfirm")), a = Z(() => n()("postHistory.deleteLocalHistoryCancel"));
			_i(et, {
				get title() {
					return G(t);
				},
				get description() {
					return G(r);
				},
				get confirmLabel() {
					return G(i);
				},
				get cancelLabel() {
					return G(a);
				},
				confirmVariant: "danger",
				onConfirm: hd,
				onCancel: cd,
				closeOnConfirm: !1,
				preventCloseWhileConfirming: !0,
				showConfirmSpinner: !0,
				contentClass: "post-history-local-delete-confirm",
				get open() {
					return G(cn);
				},
				set open(e) {
					$(cn, e, !0);
				},
				children: e,
				$$slots: { default: !0 }
			});
		}
		var tt = U(et, 2);
		{
			let e = Z(() => G(F)[G(ri)]?.src ?? ""), t = Z(() => G(F)[G(ri)]?.alt ?? "");
			fr(tt, {
				get src() {
					return G(e);
				},
				get alt() {
					return G(t);
				},
				onClose: dd,
				get mediaList() {
					return G(F);
				},
				get currentIndex() {
					return G(ri);
				},
				onNavigate: ud,
				get show() {
					return G(ii);
				},
				set show(e) {
					$(ii, e, !0);
				}
			});
		}
		var rt = U(tt, 2);
		ee(rt, {
			get show() {
				return rn.showCopyFloatingMessage;
			},
			get x() {
				return rn.copyFloatingMessageX;
			},
			get y() {
				return rn.copyFloatingMessageY;
			},
			children: (e, t) => {
				var r = w5(), i = W(r, !0);
				K((e) => V(i, e), [() => n()("postHistory.copied")]), z(e, r);
			},
			$$slots: { default: !0 }
		});
		var at = U(rt, 2);
		ee(at, {
			get show() {
				return G(vr);
			},
			get x() {
				return G(yr);
			},
			get y() {
				return G(br);
			},
			children: (e, t) => {
				var r = w5(), i = W(r, !0);
				K((e) => V(i, e), [() => n()(G(xr))]), z(e, r);
			},
			$$slots: { default: !0 }
		});
		var ct = U(at, 2);
		ee(ct, {
			get show() {
				return er.showMessage;
			},
			variant: "top-right",
			children: (e, t) => {
				var r = w5(), i = W(r, !0);
				K((e) => V(i, e), [() => n()(er.messageKey, { values: er.messageValues })]), z(e, r);
			},
			$$slots: { default: !0 }
		}), K(() => {
			Ea(se, 1, `post-history-container${sa && !P.isSearchMode && P.state.listingMode === "contiguous" ? " post-history-auto-load-enabled" : ""}`, "svelte-9hvdbo"), ns(se, "aria-busy", G(yo) || G(di) || G(yi) ? "true" : "false");
		}), _o("scroll", se, function(...e) {
			I.handleHistoryScroll?.apply(this, e);
		}), z(e, t);
	};
	H(vd, (e) => {
		G(ue) && e(yd);
	}), z(e, _d);
	var bd = So(gd);
	return a(), bd;
}
export { _9 as default };
