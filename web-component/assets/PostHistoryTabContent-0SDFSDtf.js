import { $c as e, $n as t, $o as n, $s as r, An as i, Ao as a, At as o, B as s, Bs as c, Cs as l, Ct as u, Dn as d, Do as f, En as p, Eo as m, Er as h, Es as g, Et as _, Fn as v, Fo as y, Gc as b, Go as x, Gs as S, Gt as C, Ho as w, Hs as ee, Ht as T, In as te, Io as ne, It as E, Ja as D, Jn as re, Js as O, Kc as ie, Ki as ae, Ko as oe, Ks as se, Kt as ce, La as le, Ls as ue, Mn as de, Mo as fe, Nn as k, No as pe, On as A, Oo as j, Pa as M, Pl as me, Pn as he, Po as N, Qa as ge, Qn as _e, Qo as P, Qs as F, Qt as ve, Ra as ye, Ro as be, Rs as xe, Sa as Se, Si as Ce, Sn as we, So as Te, Ss as Ee, St as et, Tc as tt, Tn as nt, To as rt, Tr as it, Ts as at, Tt as ot, Ui as st, Un as ct, Uo as lt, Us as ut, Vi as dt, Vo as ft, Vs as pt, Vt as mt, Wc as ht, Wi as gt, Wl as _t, Wo as vt, Ws as yt, Wt as bt, Xa as xt, Xc as St, Xi as Ct, Xn as wt, Xo as Tt, Xs as Et, Xt as en, Yn as tn, Yo as nn, Ys as rn, Za as an, Zo as on, Zs as sn, _ as cn, _i as ln, _o as un, _t as dn, aa as fn, al as pn, ao as mn, as as hn, b as gn, ba as _n, bs as vn, bt as yn, cc as bn, cl as xn, cs as Sn, ds as Cn, dt as wn, eo as Tn, er as En, fl as er, fs as tr, ft as nr, g as rr, ga as ir, go as ar, gs as or, h as sr, ho as cr, hs as lr, ht as ur, il as dr, in as fr, io as pr, ir as mr, is as hr, jn as gr, jo as _r, js as vr, kn as yr, ko as br, ks as xr, kt as Sr, la as Cr, ln as wr, ls as Tr, mo as Er, ms as ei, mt as ti, nl as ni, no as ri, nr as ii, ns as ai, oc as oi, ol as si, os as ci, p as li, pa as ui, pl as di, po as fi, ps as pi, pt as mi, qi as hi, qn as gi, qo as _i, qs as vi, qt as yi, rl as bi, ro as xi, rr as Si, rs as Ci, sc as wi, ss as Ti, tr as Ei, u as ea, us as ta, ut as na, v as ra, vo as ia, vs as aa, vt as oa, wa as sa, wn as ca, wo as la, ws as ua, wt as da, x as fa, xi as pa, xo as ma, xs as ha, xt as ga, y as _a, yo as va, yt as ya, zs as ba, zt as xa } from "./App-UDTR5mux.js";
import { $ as Sa, A as Ca, At as wa, B as Ta, Ct as Ea, D as eo, E as to, F as I, I as no, It as ro, J as L, K as R, M as io, Mt as ao, Nt as z, O as oo, Q as so, R as co, Rt as lo, U as B, V, X as uo, Z as fo, _t as po, a as mo, at as ho, b as go, dt as _o, et as vo, f as yo, ft as bo, g as xo, gt as H, ht as U, i as So, it as W, kt as Co, lt as G, mt as K, n as wo, o as To, ot as Eo, pt as q, q as J, r as Y, s as es, t as ts, ut as X, wt as Z, x as ns, xt as Q, y as rs, yt as $ } from "./index-client-B10c4WQM.js";
import { n as is } from "./appRuntimeEnvironment-BuaWUgFN.js";
import { a as as, i as os, n as ss, o as cs, r as ls, s as us, t as ds } from "./structuralSharing-BNAOX5ZW.js";
import { t as fs } from "./EmptyStamp-DRmS7CP7.js";
import { a as ps, c as ms, d as hs, f as gs, i as _s, n as vs, o as ys, p as bs, r as xs, s as Ss, t as Cs, u as ws } from "./usePostHistoryPostActionUiController.svelte-D5eU99GB.js";
import { _ as Ts, c as Es, d as ec, f as tc, h as nc, i as rc, l as ic, m as ac, o as oc, p as sc, r as cc, s as lc, t as uc, u as dc } from "./usePostHistoryCopyNevent.svelte-_Rl_93fp.js";
import { t as fc } from "./menu-separator-B_ZudPpm.js";
import { a as pc, i as mc, n as hc, o as gc, r as _c, s as vc, u as yc } from "./postHistoryEventUtils-DDKfW0Mw.js";
import { n as bc } from "./nostrHexUtils-BhxhwxcH.js";
import { c as xc, s as Sc } from "./esm-BEXCbRCR.js";
import { t as Cc } from "./InfoPopoverButton-Co2SK6pJ.js";
import { n as wc } from "./relayConfigUtils-BsaTexZJ.js";
import { n as Tc, t as Ec } from "./listEdgeObserver-CuC4q6YD.js";
import { n as el } from "./sensitiveContentPayloadReader-CBfA1GTu.js";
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
	if (!la || !e) return null;
	let t = e.querySelector("[data-bits-announcer]"), n = (t) => {
		let n = e.createElement("div");
		return n.role = "log", n.ariaLive = t, n.setAttribute("aria-relevant", "additions"), n;
	};
	if (!rt(t)) {
		let r = e.createElement("div");
		r.style.cssText = nn, r.setAttribute("data-bits-announcer", ""), r.appendChild(n("assertive")), r.appendChild(n("polite")), t = r, e.body.insertBefore(t, e.body.firstChild);
	}
	return { getLog: (e) => {
		if (!rt(t)) return null;
		let n = t.querySelector(`[aria-live="${e}"]`);
		return rt(n) ? n : null;
	} };
}
function ff(e) {
	let t = df(e);
	return { announce: function(n, r = "assertive", i = 7500) {
		if (!t || !la || !e) return;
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
	let { segmentValues: t, formatter: n, locale: r, dateRef: i } = e;
	function a(a) {
		if (a === "day" && m(t.month) && !m(t.day)) {
			let e = Number.parseInt(t.day);
			if (e >= 1 && e <= 31) return t.day.startsWith("0") && `${e}`.length === 1 ? `0${e}` : `${e}`;
		}
		if ("hour" in t) {
			let o = t[a], s = typeof o == "string" && o?.startsWith("0"), c = o === null ? null : Number.parseInt(o);
			if (o === "0" && a !== "year") return "0";
			if (!m(o) && !m(c)) {
				let l = n.part(nm(a, i, t).set({ [a]: o }), a, { hourCycle: e.hourCycle === 24 ? "h23" : void 0 }), u = e.hourCycle === 12 || e.hourCycle === void 0 && rm(r) === 12;
				if (a === "hour" && u) {
					if (c > 12) {
						let e = c - 12;
						return e === 0 ? "12" : e < 10 ? `0${e}` : `${e}`;
					}
					return c === 0 ? "12" : c < 10 ? `0${c}` : `${c}`;
				}
				return a === "year" ? `${o}` : s && l.length === 1 ? `0${l}` : l;
			}
			return cp(a, "", r);
		}
		if (gp(a)) {
			let e = t[a], o = typeof e == "string" && e?.startsWith("0");
			if (e === "0") return "0";
			if (m(e)) return cp(a, "", r);
			{
				let r = n.part(nm(a, i, t).set({ [a]: e }), a);
				return a === "year" ? `${e}` : o && r.length === 1 ? `0${r}` : r;
			}
		}
		return "";
	}
	return Object.keys(t).reduce((e, n) => {
		if (!_p(n)) return e;
		if ("hour" in t && n === "dayPeriod") {
			let i = t[n];
			e[n] = m(i) ? cp(n, "AM", r) : i;
		} else e[n] = a(n);
		return e;
	}, {});
}
function fp(e) {
	let { granularity: t, dateRef: n, formatter: r, contentObj: i, hideTimeZone: a, hourCycle: o } = e;
	return r.toParts(n, mp(t, o)).map((e) => [
		"literal",
		"dayPeriod",
		"timeZoneName",
		null
	].includes(e.type) || !_p(e.type) ? {
		part: e.type,
		value: e.value
	} : {
		part: e.type,
		value: i[e.type]
	}).filter((e) => !(m(e.part) || m(e.value) || e.part === "timeZoneName" && (!yf(n) || a)));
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
	return !la || !e ? [] : dm(e).map((e) => e.dataset.segment).filter((e) => tp.includes(e));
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
	let { segmentObj: t, fieldNode: n, dateRef: r } = e, i = vp(n).sort((e, t) => bp(e) - bp(t)), a = r;
	for (let e of i) if ("hour" in t) {
		let n = t[e];
		if (m(n)) continue;
		a = a.set({ [e]: t[e] });
	} else if (gp(e)) {
		let n = t[e];
		if (m(n)) continue;
		a = a.set({ [e]: t[e] });
	}
	return a;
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
	].includes(e) || f(e));
}
function Ep(e, t) {
	if (!la) return !1;
	let n = dm(t);
	return n.length ? n[0].id === e : !1;
}
function em(e) {
	let { id: t, formatter: n, value: r, doc: i } = e;
	if (!la) return;
	let a = n.selectedDate(r), o = i.getElementById(t);
	if (o) o.innerText = `Selected Date: ${a}`;
	else {
		let e = i.createElement("div");
		e.style.cssText = on({ display: "none" }), e.id = t, e.innerText = `Selected Date: ${a}`, i.body.appendChild(e);
	}
}
function tm(e, t) {
	if (!la) return;
	let n = t.getElementById(e);
	n && t.body.removeChild(n);
}
function nm(e, t, n) {
	if (e !== "day") return t;
	let r = t;
	return m(n.year) || (r = r.set({ year: Number.parseInt(n.year) })), m(n.month) || (r = r.set({ month: Number.parseInt(n.month) })), r;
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
	if (!rt(n)) return;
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
	if (!rt(n)) return;
	let { next: r } = sm(n, t);
	r && r.focus();
}
function lm(e, t) {
	let n = e.currentTarget;
	if (!rt(n)) return;
	let { prev: r } = sm(n, t);
	r && r.focus();
}
function um(e) {
	return e === "ArrowRight" || e === "ArrowLeft";
}
function dm(e) {
	return e ? Array.from(e.querySelectorAll("[data-segment]")).filter((e) => {
		if (!rt(e)) return !1;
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
		weeks: cr(h, 7)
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
	return e ? Array.from(e.querySelectorAll("[data-bits-day]:not([data-disabled]):not([data-outside-visible-months])")).filter((e) => rt(e)) : [];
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
	if (ar(u, l)) {
		let e = l[u];
		return vm(e, r), e.focus();
	}
	if (u < 0) {
		if (a) return;
		let e = s[0]?.value;
		if (!e) return;
		r.current = e.subtract({ months: c }), vt(() => {
			let e = _m(i);
			if (!e.length) return;
			let t = e.length - Math.abs(u);
			if (ar(t, e)) {
				let n = e[t];
				return vm(n, r), n.focus();
			}
		});
	}
	if (u >= l.length) {
		if (o) return;
		let e = s[0]?.value;
		if (!e) return;
		r.current = e.add({ months: c }), vt(() => {
			let e = _m(i);
			if (!e.length) return;
			let t = u - l.length;
			if (ar(t, e)) return e[t].focus();
		});
	}
}
var bm = [
	j,
	_r,
	br,
	a
], xm = [pe, " "];
function Sm({ event: e, handleCellClick: t, shiftFocus: n, placeholderValue: r }) {
	let i = e.target;
	if (!(rt(i) && i.hasAttribute("data-bits-day")) || !bm.includes(e.key) && !xm.includes(e.key)) return;
	e.preventDefault();
	let o = {
		[j]: 7,
		[_r]: -7,
		[br]: -1,
		[a]: 1
	};
	if (bm.includes(e.key)) {
		let t = o[e.key];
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
	X(() => {
		let t = e.weekStartsOn.current, n = e.locale.current, r = e.fixedWeeks.current, i = e.numberOfMonths.current;
		Eo(() => {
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
	let r = lt(e), i = r.createElement("div");
	i.style.cssText = on({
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
	X(() => {
		e.current, Eo(() => {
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
		"data-invalid": N(n),
		"data-disabled": N(r),
		"data-readonly": N(i)
	};
}
function oh(e) {
	if (e.defaultPrevented) return;
	let t = lt(e.target).querySelector("[data-bits-day][data-focused]");
	t && (e.preventDefault(), t?.focus());
}
function sh(e) {
	if (!la) return;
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
	oe(() => e.current, () => {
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
var dh = be({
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
var ph = new _i("Calendar.Root | RangeCalender.Root"), mh = class e {
	static create(t) {
		return ph.set(new e(t));
	}
	opts;
	#e = Z(() => this.months.map((e) => e.value));
	get visibleMonths() {
		return W(this.#e);
	}
	set visibleMonths(e) {
		$(this.#e, e);
	}
	#t = Z(() => (this.months, ml(yl())));
	get todayDate() {
		return W(this.#t);
	}
	set todayDate(e) {
		$(this.#t, e);
	}
	formatter;
	accessibleHeadingId = un();
	domContext;
	attachment;
	#n = Q(po([]));
	get months() {
		return W(this.#n);
	}
	set months(e) {
		$(this.#n, e, !0);
	}
	#r = Z(() => ch(this.opts.placeholder.current, this.months, (e) => this.isDateDisabled(e)));
	get tabbableDate() {
		return W(this.#r);
	}
	set tabbableDate(e) {
		$(this.#r, e);
	}
	announcer;
	constructor(e) {
		this.opts = e, this.attachment = ft(this.opts.ref), this.domContext = new w(e.ref), this.announcer = ff(null), this.formatter = pm({
			initialLocale: this.opts.locale.current,
			monthFormat: this.opts.monthFormat,
			yearFormat: this.opts.yearFormat
		}), this.setMonths = this.setMonths.bind(this), this.nextPage = this.nextPage.bind(this), this.prevPage = this.prevPage.bind(this), this.prevYear = this.prevYear.bind(this), this.nextYear = this.nextYear.bind(this), this.setYear = this.setYear.bind(this), this.setMonth = this.setMonth.bind(this), this.isOutsideVisibleMonths = this.isOutsideVisibleMonths.bind(this), this.isDateDisabled = this.isDateDisabled.bind(this), this.isDateSelected = this.isDateSelected.bind(this), this.shiftFocus = this.shiftFocus.bind(this), this.handleCellClick = this.handleCellClick.bind(this), this.handleMultipleUpdate = this.handleMultipleUpdate.bind(this), this.handleSingleUpdate = this.handleSingleUpdate.bind(this), this.onkeydown = this.onkeydown.bind(this), this.getBitsAttr = this.getBitsAttr.bind(this), wo(() => {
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
		}), oe(() => this.fullCalendarLabel, (e) => {
			let t = this.domContext.getElementById(this.accessibleHeadingId);
			t && (t.textContent = e);
		}), oe(() => this.opts.value.current, () => {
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
		return W(this.#i);
	}
	set weekdays(e) {
		$(this.#i, e);
	}
	#a = Z(() => Eo(() => this.opts.placeholder.current.year));
	get initialPlaceholderYear() {
		return W(this.#a);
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
		return W(this.#o);
	}
	set defaultYears(e) {
		$(this.#o, e);
	}
	#s() {
		X(() => {
			if (Eo(() => this.opts.initialFocus.current)) {
				let e = this.opts.ref.current?.querySelector("[data-focused]");
				e && e.focus();
			}
		});
	}
	#c() {
		X(() => {
			if (this.opts.ref.current) return eh({
				calendarNode: this.opts.ref.current,
				label: this.fullCalendarLabel,
				accessibleHeadingId: this.accessibleHeadingId
			});
		});
	}
	#l() {
		_o(() => {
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
		return W(this.#u);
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
		return W(this.#d);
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
		return W(this.#f);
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
		return W(this.#p);
	}
	set headingValue(e) {
		$(this.#p, e);
	}
	#m = Z(() => `${this.opts.calendarLabel.current} ${this.headingValue}`);
	get fullCalendarLabel() {
		return W(this.#m);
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
		return W(this.#g);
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
		return W(this.#_);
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
		this.opts = e, this.root = t, this.attachment = ft(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"aria-hidden": ne(!0),
		"data-disabled": N(this.root.opts.disabled.current),
		"data-readonly": N(this.root.opts.readonly.current),
		[this.root.getBitsAttr("heading")]: "",
		...this.attachment
	}));
	get props() {
		return W(this.#e);
	}
	set props(e) {
		$(this.#e, e);
	}
}, gh = new _i("Calendar.Cell | RangeCalendar.Cell"), _h = class e {
	static create(t) {
		return gh.set(new e(t, ph.get()));
	}
	opts;
	root;
	#e = Z(() => gf(lu(this.opts.date.current)));
	get cellDate() {
		return W(this.#e);
	}
	set cellDate(e) {
		$(this.#e, e);
	}
	#t = Z(() => this.root.opts.isDateUnavailable.current(this.opts.date.current));
	get isUnavailable() {
		return W(this.#t);
	}
	set isUnavailable(e) {
		$(this.#t, e);
	}
	#n = Z(() => ul(this.opts.date.current, this.root.todayDate));
	get isDateToday() {
		return W(this.#n);
	}
	set isDateToday(e) {
		$(this.#n, e);
	}
	#r = Z(() => !dl(this.opts.date.current, this.opts.month.current));
	get isOutsideMonth() {
		return W(this.#r);
	}
	set isOutsideMonth(e) {
		$(this.#r, e);
	}
	#i = Z(() => this.root.isOutsideVisibleMonths(this.opts.date.current));
	get isOutsideVisibleMonths() {
		return W(this.#i);
	}
	set isOutsideVisibleMonths(e) {
		$(this.#i, e);
	}
	#a = Z(() => this.root.isDateDisabled(this.opts.date.current) || this.isOutsideMonth && this.root.opts.disableDaysOutsideMonth.current);
	get isDisabled() {
		return W(this.#a);
	}
	set isDisabled(e) {
		$(this.#a, e);
	}
	#o = Z(() => ul(this.opts.date.current, this.root.opts.placeholder.current));
	get isFocusedDate() {
		return W(this.#o);
	}
	set isFocusedDate(e) {
		$(this.#o, e);
	}
	#s = Z(() => this.root.isDateSelected(this.opts.date.current));
	get isSelectedDate() {
		return W(this.#s);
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
		return W(this.#c);
	}
	set labelText(e) {
		$(this.#c, e);
	}
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.attachment = ft(this.opts.ref);
	}
	#l = Z(() => ({
		disabled: this.isDisabled,
		unavailable: this.isUnavailable,
		selected: this.isSelectedDate,
		day: `${this.opts.date.current.day}`
	}));
	get snippetProps() {
		return W(this.#l);
	}
	set snippetProps(e) {
		$(this.#l, e);
	}
	#u = Z(() => this.isDisabled || this.isOutsideMonth && this.root.opts.disableDaysOutsideMonth.current || this.isUnavailable);
	get ariaDisabled() {
		return W(this.#u);
	}
	set ariaDisabled(e) {
		$(this.#u, e);
	}
	#d = Z(() => ({
		"data-unavailable": N(this.isUnavailable),
		"data-today": this.isDateToday ? "" : void 0,
		"data-outside-month": this.isOutsideMonth ? "" : void 0,
		"data-outside-visible-months": this.isOutsideVisibleMonths ? "" : void 0,
		"data-focused": this.isFocusedDate ? "" : void 0,
		"data-selected": N(this.isSelectedDate),
		"data-value": this.opts.date.current.toString(),
		"data-type": _f(this.opts.date.current),
		"data-disabled": N(this.isDisabled || this.isOutsideMonth && this.root.opts.disableDaysOutsideMonth.current)
	}));
	get sharedDataAttrs() {
		return W(this.#d);
	}
	set sharedDataAttrs(e) {
		$(this.#d, e);
	}
	#f = Z(() => ({
		id: this.opts.id.current,
		role: "gridcell",
		"aria-selected": y(this.isSelectedDate),
		"aria-disabled": y(this.ariaDisabled),
		...this.sharedDataAttrs,
		[this.root.getBitsAttr("cell")]: "",
		...this.attachment
	}));
	get props() {
		return W(this.#f);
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
		this.opts = e, this.cell = t, this.onclick = this.onclick.bind(this), this.attachment = ft(this.opts.ref);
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
		return W(this.#t);
	}
	set snippetProps(e) {
		$(this.#t, e);
	}
	#n = Z(() => ({
		id: this.opts.id.current,
		role: "button",
		"aria-label": this.cell.labelText,
		"aria-disabled": y(this.cell.ariaDisabled),
		...this.cell.sharedDataAttrs,
		tabindex: W(this.#e),
		[this.cell.root.getBitsAttr("day")]: "",
		"data-bits-day": "",
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return W(this.#n);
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
		return W(this.#e);
	}
	set isDisabled(e) {
		$(this.#e, e);
	}
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.onclick = this.onclick.bind(this), this.attachment = ft(this.opts.ref);
	}
	onclick(e) {
		this.isDisabled || this.root.nextPage();
	}
	#t = Z(() => ({
		id: this.opts.id.current,
		role: "button",
		type: "button",
		"aria-label": "Next",
		"aria-disabled": y(this.isDisabled),
		"data-disabled": N(this.isDisabled),
		disabled: this.isDisabled,
		[this.root.getBitsAttr("next-button")]: "",
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return W(this.#t);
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
		return W(this.#e);
	}
	set isDisabled(e) {
		$(this.#e, e);
	}
	attachment;
	constructor(e, t) {
		this.opts = e, this.root = t, this.onclick = this.onclick.bind(this), this.attachment = ft(this.opts.ref);
	}
	onclick(e) {
		this.isDisabled || this.root.prevPage();
	}
	#t = Z(() => ({
		id: this.opts.id.current,
		role: "button",
		type: "button",
		"aria-label": "Previous",
		"aria-disabled": y(this.isDisabled),
		"data-disabled": N(this.isDisabled),
		disabled: this.isDisabled,
		[this.root.getBitsAttr("prev-button")]: "",
		onclick: this.onclick,
		...this.attachment
	}));
	get props() {
		return W(this.#t);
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
		this.opts = e, this.root = t, this.attachment = ft(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		tabindex: -1,
		role: "grid",
		"aria-readonly": y(this.root.opts.readonly.current),
		"aria-disabled": y(this.root.opts.disabled.current),
		"data-readonly": N(this.root.opts.readonly.current),
		"data-disabled": N(this.root.opts.disabled.current),
		[this.root.getBitsAttr("grid")]: "",
		...this.attachment
	}));
	get props() {
		return W(this.#e);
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
		this.opts = e, this.root = t, this.attachment = ft(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"data-disabled": N(this.root.opts.disabled.current),
		"data-readonly": N(this.root.opts.readonly.current),
		[this.root.getBitsAttr("grid-body")]: "",
		...this.attachment
	}));
	get props() {
		return W(this.#e);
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
		this.opts = e, this.root = t, this.attachment = ft(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"data-disabled": N(this.root.opts.disabled.current),
		"data-readonly": N(this.root.opts.readonly.current),
		[this.root.getBitsAttr("grid-head")]: "",
		...this.attachment
	}));
	get props() {
		return W(this.#e);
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
		this.opts = e, this.root = t, this.attachment = ft(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"data-disabled": N(this.root.opts.disabled.current),
		"data-readonly": N(this.root.opts.readonly.current),
		[this.root.getBitsAttr("grid-row")]: "",
		...this.attachment
	}));
	get props() {
		return W(this.#e);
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
		this.opts = e, this.root = t, this.attachment = ft(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"data-disabled": N(this.root.opts.disabled.current),
		"data-readonly": N(this.root.opts.readonly.current),
		[this.root.getBitsAttr("head-cell")]: "",
		...this.attachment
	}));
	get props() {
		return W(this.#e);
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
		this.opts = e, this.root = t, this.attachment = ft(this.opts.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"data-disabled": N(this.root.opts.disabled.current),
		"data-readonly": N(this.root.opts.readonly.current),
		[this.root.getBitsAttr("header")]: "",
		...this.attachment
	}));
	get props() {
		return W(this.#e);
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
]), tg = L("<div><!></div>");
function ng(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "ref", 15, null), i = Y(t, "id", 19, () => ma(n)), a = So(t, eg), o = vh.create({
		id: P(() => i()),
		ref: P(() => r(), (e) => r(e))
	}), s = Z(() => Tt(a, o.props));
	var c = J(), l = K(c), u = (e) => {
		var n = J(), r = K(n);
		{
			let e = Z(() => ({
				props: W(s),
				...o.snippetProps
			}));
			no(r, () => t.child, () => W(e));
		}
		R(e, n);
	}, d = (e) => {
		var n = tg();
		rs(n, () => ({ ...W(s) }));
		var r = q(n), i = (e) => {
			var n = J(), r = K(n);
			no(r, () => t.children ?? ro, () => o.snippetProps), R(e, n);
		}, a = (e) => {
			var t = fo();
			G(() => B(t, o.cell.opts.date.current.day)), R(e, t);
		};
		V(r, (e) => {
			t.children ? e(i) : e(a, -1);
		}), z(n), R(e, n);
	};
	V(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), R(e, c), Co();
}
var rg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), ig = L("<table><!></table>");
function ag(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "ref", 15, null), i = Y(t, "id", 19, () => ma(n)), a = So(t, rg), o = xh.create({
		id: P(() => i()),
		ref: P(() => r(), (e) => r(e))
	}), s = Z(() => Tt(a, o.props));
	var c = J(), l = K(c), u = (e) => {
		var n = J(), r = K(n);
		no(r, () => t.child, () => ({ props: W(s) })), R(e, n);
	}, d = (e) => {
		var n = ig();
		rs(n, () => ({ ...W(s) }));
		var r = q(n);
		no(r, () => t.children ?? ro), z(n), R(e, n);
	};
	V(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), R(e, c), Co();
}
var og = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), sg = L("<tbody><!></tbody>");
function cg(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "ref", 15, null), i = Y(t, "id", 19, () => ma(n)), a = So(t, og), o = Sh.create({
		id: P(() => i()),
		ref: P(() => r(), (e) => r(e))
	}), s = Z(() => Tt(a, o.props));
	var c = J(), l = K(c), u = (e) => {
		var n = J(), r = K(n);
		no(r, () => t.child, () => ({ props: W(s) })), R(e, n);
	}, d = (e) => {
		var n = sg();
		rs(n, () => ({ ...W(s) }));
		var r = q(n);
		no(r, () => t.children ?? ro), z(n), R(e, n);
	};
	V(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), R(e, c), Co();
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
]), ug = L("<td><!></td>");
function dg(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "ref", 15, null), i = Y(t, "id", 19, () => ma(n)), a = So(t, lg), o = _h.create({
		id: P(() => i()),
		ref: P(() => r(), (e) => r(e)),
		date: P(() => t.date),
		month: P(() => t.month)
	}), s = Z(() => Tt(a, o.props));
	var c = J(), l = K(c), u = (e) => {
		var n = J(), r = K(n);
		{
			let e = Z(() => ({
				props: W(s),
				...o.snippetProps
			}));
			no(r, () => t.child, () => W(e));
		}
		R(e, n);
	}, d = (e) => {
		var n = ug();
		rs(n, () => ({ ...W(s) }));
		var r = q(n);
		no(r, () => t.children ?? ro, () => o.snippetProps), z(n), R(e, n);
	};
	V(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), R(e, c), Co();
}
var fg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), pg = L("<thead><!></thead>");
function mg(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "ref", 15, null), i = Y(t, "id", 19, () => ma(n)), a = So(t, fg), o = Ch.create({
		id: P(() => i()),
		ref: P(() => r(), (e) => r(e))
	}), s = Z(() => Tt(a, o.props));
	var c = J(), l = K(c), u = (e) => {
		var n = J(), r = K(n);
		no(r, () => t.child, () => ({ props: W(s) })), R(e, n);
	}, d = (e) => {
		var n = pg();
		rs(n, () => ({ ...W(s) }));
		var r = q(n);
		no(r, () => t.children ?? ro), z(n), R(e, n);
	};
	V(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), R(e, c), Co();
}
var hg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), gg = L("<th><!></th>");
function _g(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "ref", 15, null), i = Y(t, "id", 19, () => ma(n)), a = So(t, hg), o = Th.create({
		id: P(() => i()),
		ref: P(() => r(), (e) => r(e))
	}), s = Z(() => Tt(a, o.props));
	var c = J(), l = K(c), u = (e) => {
		var n = J(), r = K(n);
		no(r, () => t.child, () => ({ props: W(s) })), R(e, n);
	}, d = (e) => {
		var n = gg();
		rs(n, () => ({ ...W(s) }));
		var r = q(n);
		no(r, () => t.children ?? ro), z(n), R(e, n);
	};
	V(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), R(e, c), Co();
}
var vg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), yg = L("<tr><!></tr>");
function bg(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "ref", 15, null), i = Y(t, "id", 19, () => ma(n)), a = So(t, vg), o = wh.create({
		id: P(() => i()),
		ref: P(() => r(), (e) => r(e))
	}), s = Z(() => Tt(a, o.props));
	var c = J(), l = K(c), u = (e) => {
		var n = J(), r = K(n);
		no(r, () => t.child, () => ({ props: W(s) })), R(e, n);
	}, d = (e) => {
		var n = yg();
		rs(n, () => ({ ...W(s) }));
		var r = q(n);
		no(r, () => t.children ?? ro), z(n), R(e, n);
	};
	V(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), R(e, c), Co();
}
var xg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), Sg = L("<header><!></header>");
function Cg(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "ref", 15, null), i = Y(t, "id", 19, () => ma(n)), a = So(t, xg), o = Eh.create({
		id: P(() => i()),
		ref: P(() => r(), (e) => r(e))
	}), s = Z(() => Tt(a, o.props));
	var c = J(), l = K(c), u = (e) => {
		var n = J(), r = K(n);
		no(r, () => t.child, () => ({ props: W(s) })), R(e, n);
	}, d = (e) => {
		var n = Sg();
		rs(n, () => ({ ...W(s) }));
		var r = q(n);
		no(r, () => t.children ?? ro), z(n), R(e, n);
	};
	V(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), R(e, c), Co();
}
var wg = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"ref",
	"id"
]), Tg = L("<div><!></div>");
function Eg(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "ref", 15, null), i = Y(t, "id", 19, () => ma(n)), a = So(t, wg), o = hh.create({
		id: P(() => i()),
		ref: P(() => r(), (e) => r(e))
	}), s = Z(() => Tt(a, o.props));
	var c = J(), l = K(c), u = (e) => {
		var n = J(), r = K(n);
		no(r, () => t.child, () => ({
			props: W(s),
			headingValue: o.root.headingValue
		})), R(e, n);
	}, d = (e) => {
		var n = Tg();
		rs(n, () => ({ ...W(s) }));
		var r = q(n), i = (e) => {
			var n = J(), r = K(n);
			no(r, () => t.children ?? ro, () => ({ headingValue: o.root.headingValue })), R(e, n);
		}, a = (e) => {
			var t = fo();
			G(() => B(t, o.root.headingValue)), R(e, t);
		};
		V(r, (e) => {
			t.children ? e(i) : e(a, -1);
		}), z(n), R(e, n);
	};
	V(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), R(e, c), Co();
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
]), t_ = L("<button><!></button>");
function n_(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "id", 19, () => ma(n)), i = Y(t, "ref", 15, null), a = Y(t, "tabindex", 3, 0), o = So(t, e_), s = yh.create({
		id: P(() => r()),
		ref: P(() => i(), (e) => i(e))
	}), c = Z(() => Tt(o, s.props, { tabindex: a() }));
	var l = J(), u = K(l), d = (e) => {
		var n = J(), r = K(n);
		no(r, () => t.child, () => ({ props: W(c) })), R(e, n);
	}, f = (e) => {
		var n = t_();
		rs(n, () => ({ ...W(c) }));
		var r = q(n);
		no(r, () => t.children ?? ro), z(n), R(e, n);
	};
	V(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), R(e, l), Co();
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
]), i_ = L("<button><!></button>");
function a_(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "id", 19, () => ma(n)), i = Y(t, "ref", 15, null), a = Y(t, "tabindex", 3, 0), o = So(t, r_), s = bh.create({
		id: P(() => r()),
		ref: P(() => i(), (e) => i(e))
	}), c = Z(() => Tt(o, s.props, { tabindex: a() }));
	var l = J(), u = K(l), d = (e) => {
		var n = J(), r = K(n);
		no(r, () => t.child, () => ({ props: W(c) })), R(e, n);
	}, f = (e) => {
		var n = i_();
		rs(n, () => ({ ...W(c) }));
		var r = q(n);
		no(r, () => t.children ?? ro), z(n), R(e, n);
	};
	V(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), R(e, l), Co();
}
var o_ = be({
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
}, c_ = new _i("DateField.Root"), l_ = class e {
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
	descriptionId = un();
	formatter;
	initialSegments;
	#e = Q();
	get segmentValues() {
		return W(this.#e);
	}
	set segmentValues(e) {
		$(this.#e, e, !0);
	}
	announcer;
	#t = Z(() => new Set(this.readonlySegments.current));
	get readonlySegmentsSet() {
		return W(this.#t);
	}
	set readonlySegmentsSet(e) {
		$(this.#t, e);
	}
	segmentStates = hp();
	#n = Q(null);
	#r = Q(null);
	#i = Q(null);
	get descriptionNode() {
		return W(this.#i);
	}
	set descriptionNode(e) {
		$(this.#i, e, !0);
	}
	#a = Q(null);
	get validationNode() {
		return W(this.#a);
	}
	set validationNode(e) {
		$(this.#a, e, !0);
	}
	states = hp();
	#o = !1;
	#s = Q(null);
	get dayPeriodNode() {
		return W(this.#s);
	}
	set dayPeriodNode(e) {
		$(this.#s, e, !0);
	}
	hourInputDayPeriodHint = null;
	rangeRoot = void 0;
	#c = Q("");
	get name() {
		return W(this.#c);
	}
	set name(e) {
		$(this.#c, e, !0);
	}
	domContext = new w(() => null);
	constructor(e, t) {
		this.rangeRoot = t, this.value = e.value, this.placeholder = t ? t.opts.placeholder : e.placeholder, this.validate = t ? n(void 0) : e.validate, this.minValue = t ? t.opts.minValue : e.minValue, this.maxValue = t ? t.opts.maxValue : e.maxValue, this.disabled = t ? t.opts.disabled : e.disabled, this.readonly = t ? t.opts.readonly : e.readonly, this.granularity = t ? t.opts.granularity : e.granularity, this.readonlySegments = t ? t.opts.readonlySegments : e.readonlySegments, this.hourCycle = t ? t.opts.hourCycle : e.hourCycle, this.locale = t ? t.opts.locale : e.locale, this.hideTimeZone = t ? t.opts.hideTimeZone : e.hideTimeZone, this.required = t ? t.opts.required : e.required, this.onInvalid = t ? t.opts.onInvalid : e.onInvalid, this.errorMessageId = t ? t.opts.errorMessageId : e.errorMessageId, this.isInvalidProp = e.isInvalidProp, this.formatter = pm({
			initialLocale: this.locale.current,
			monthFormat: P(() => "long"),
			yearFormat: P(() => "numeric")
		}), this.initialSegments = up(this.inferredGranularity), this.segmentValues = this.initialSegments, this.announcer = ff(null), this.getFieldNode = this.getFieldNode.bind(this), this.updateSegment = this.updateSegment.bind(this), this.handleSegmentClick = this.handleSegmentClick.bind(this), this.getBaseSegmentAttrs = this.getBaseSegmentAttrs.bind(this), X(() => {
			Eo(() => {
				this.initialSegments = up(this.inferredGranularity);
			});
		}), wo(() => {
			this.announcer = ff(this.domContext.getDocument());
		}), x(() => {
			t || tm(this.descriptionId, this.domContext.getDocument());
		}), X(() => {
			this.formatter.getLocale() !== this.locale.current && this.formatter.setLocale(this.locale.current);
		}), X(() => {
			if (t) return;
			this.value.current && em({
				id: Eo(() => this.descriptionId),
				formatter: this.formatter,
				value: this.value.current,
				doc: this.domContext.getDocument()
			});
			let e = Eo(() => this.placeholder.current);
			this.value.current && e !== this.value.current && Eo(() => {
				this.value.current && (this.placeholder.current = this.value.current);
			});
		}), this.value.current && this.syncSegmentValues(this.value.current), X(() => {
			this.locale.current, this.value.current && this.syncSegmentValues(this.value.current), this.#l();
		}), X(() => {
			if (this.value.current === void 0) {
				if (this.#o) {
					this.#o = !1;
					return;
				}
				this.segmentValues = up(this.inferredGranularity);
			}
		}), oe(() => this.validationStatus, () => {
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
		return this.rangeRoot ? this.rangeRoot.fieldNode : W(this.#n);
	}
	setLabelNode(e) {
		$(this.#r, e, !0);
	}
	getLabelNode() {
		return this.rangeRoot ? this.rangeRoot.labelNode : W(this.#r);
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
		return W(this.#u);
	}
	set validationStatus(e) {
		$(this.#u, e);
	}
	#d = Z(() => this.validationStatus !== !1 && (this.isInvalidProp.current, !0));
	get isInvalid() {
		return W(this.#d);
	}
	set isInvalid(e) {
		$(this.#d, e);
	}
	#f = Z(() => this.granularity.current || wp(this.placeholder.current, this.granularity.current));
	get inferredGranularity() {
		return W(this.#f);
	}
	set inferredGranularity(e) {
		$(this.#f, e);
	}
	#p = Z(() => this.value.current === void 0 ? this.placeholder.current : this.value.current);
	get dateRef() {
		return W(this.#p);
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
		return W(this.#m);
	}
	set allSegmentContent(e) {
		$(this.#m, e);
	}
	#h = Z(() => this.allSegmentContent.arr);
	get segmentContents() {
		return W(this.#h);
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
		this.segmentValues = o, Sp(o, W(this.#n)) ? this.setValue(xp({
			segmentObj: o,
			fieldNode: W(this.#n),
			dateRef: this.placeholder.current
		})) : (this.value.current !== void 0 && (this.#o = !0), this.setValue(void 0), this.segmentValues = o);
	}
	handleSegmentClick(e) {
		this.disabled.current && e.preventDefault();
	}
	getBaseSegmentAttrs(e, t) {
		let n = this.readonlySegmentsSet.has(e), r = {
			"aria-invalid": ne(this.isInvalid),
			"aria-disabled": y(this.disabled.current),
			"aria-readonly": y(this.readonly.current || n),
			"data-invalid": N(this.isInvalid),
			"data-disabled": N(this.disabled.current),
			"data-readonly": N(this.readonly.current || n),
			"data-segment": `${e}`,
			[o_.segment]: ""
		};
		if (e === "literal") return r;
		let i = this.descriptionNode?.id, a = Ep(t, W(this.#n)) && i, o = this.errorMessageId?.current, s = a ? `${i} ${this.isInvalid && o ? o : ""}` : void 0, c = !(this.readonly.current || n || this.disabled.current);
		return {
			...r,
			"aria-labelledby": this.#g(t),
			contenteditable: c ? "true" : void 0,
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
		this.opts = e, this.root = t, this.domContext = new w(e.ref), this.root.domContext = this.domContext, this.attachment = ft(e.ref, (e) => this.root.setFieldNode(e)), oe(() => this.opts.name.current, (e) => {
			this.root.setName(e);
		});
	}
	#e = Z(() => {
		if (la && this.domContext.getElementById(this.root.descriptionId)) return this.root.descriptionId;
	});
	#t = Z(() => ({
		id: this.opts.id.current,
		role: "group",
		"aria-labelledby": this.root.getLabelNode()?.id ?? void 0,
		"aria-describedby": W(this.#e),
		"aria-disabled": y(this.root.disabled.current),
		"data-invalid": this.root.isInvalid ? "" : void 0,
		"data-disabled": N(this.root.disabled.current),
		[o_.input]: "",
		...this.attachment
	}));
	get props() {
		return W(this.#t);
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
		return W(this.#e);
	}
	set shouldRender(e) {
		$(this.#e, e);
	}
	#t = Z(() => this.root.value.current ? this.root.value.current.toString() : "");
	get isoValue() {
		return W(this.#t);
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
		return W(this.#n);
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
		this.opts = e, this.root = t, this.part = n, this.config = r, this.announcer = t.announcer, this.onkeydown = this.onkeydown.bind(this), this.onfocusout = this.onfocusout.bind(this), this.attachment = ft(e.ref);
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
		e.ctrlKey || e.metaKey || this.root.disabled.current || (this.part !== "hour" && this.part !== "minute" && this.part !== "second" || this.part in t) && (e.key !== "Tab" && e.preventDefault(), Tp(e.key) && (w_(e.key) ? this.#i(t) : T_(e.key) ? this.#a(t) : f(e.key) ? this.#o(e) : E_(e.key) ? this.#s(e) : um(e.key) && om(e, this.root.getFieldNode())));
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
		let i = r[this.part];
		if (this.part === "day" && !m(e.day) && m(e.month)) {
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
		return W(this.#c);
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
		e.ctrlKey || e.metaKey || this.root.disabled.current || (e.key !== "Tab" && e.preventDefault(), Tp(e.key) && (w_(e.key) || T_(e.key) ? (this.#n(), super.onkeydown(e)) : f(e.key) ? this.#i(e) : E_(e.key) ? this.#a(e) : um(e.key) && om(e, this.root.getFieldNode())));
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
		(f(e.key) || E_(e.key)) && this.root.dayPeriodNode && Cp(t) && (this.root.hourInputDayPeriodHint = t.dayPeriod), super.onkeydown(e), this.root.hourInputDayPeriodHint = null;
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
		this.opts = e, this.root = t, this.#e = this.root.announcer, this.onkeydown = this.onkeydown.bind(this), this.attachment = ft(e.ref, (e) => this.root.dayPeriodNode = e);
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
		return W(this.#t);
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
		this.opts = e, this.root = t, this.attachment = ft(e.ref);
	}
	#e = Z(() => ({
		id: this.opts.id.current,
		"aria-hidden": ne(!0),
		...this.root.getBaseSegmentAttrs("literal", this.opts.id.current),
		...this.attachment
	}));
	get props() {
		return W(this.#e);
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
		this.opts = e, this.root = t, this.onkeydown = this.onkeydown.bind(this), this.attachment = ft(e.ref);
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
		"data-readonly": N(!0),
		...this.attachment
	}));
	get props() {
		return W(this.#e);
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
	return e === _r;
}
function T_(e) {
	return e === j;
}
function E_(e) {
	return e === fe;
}
function e1(e) {
	let t = 4 - String(e).length;
	return `${"0".repeat(t)}${e}`;
}
function t1(e, t) {
	wa(t, !0);
	let n = d_.create();
	var r = J(), i = K(r), a = (e) => {
		Er(e, mo(() => n.props));
	};
	V(i, (e) => {
		n.shouldRender && e(a);
	}), R(e, r), Co();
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
]), r1 = L("<div><!></div>"), i1 = L("<!> <!>", 1);
function a1(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "id", 19, () => ma(n)), i = Y(t, "ref", 15, null), a = Y(t, "name", 3, ""), o = So(t, n1), s = u_.create({
		id: P(() => r()),
		ref: P(() => i(), (e) => i(e)),
		name: P(() => a())
	}), c = Z(() => Tt(o, s.props));
	var l = i1(), u = K(l), d = (e) => {
		var n = J(), r = K(n);
		no(r, () => t.child, () => ({
			props: W(c),
			segments: s.root.segmentContents
		})), R(e, n);
	}, f = (e) => {
		var n = r1();
		rs(n, () => ({ ...W(c) }));
		var r = q(n);
		no(r, () => t.children ?? ro, () => ({ segments: s.root.segmentContents })), z(n), R(e, n);
	};
	V(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), t1(H(u, 2), {}), R(e, l), Co();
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
]), s1 = L("<span><!></span>");
function c1(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "id", 19, () => ma(n)), i = Y(t, "ref", 15, null), a = So(t, o1), o = S_.create(Eo(() => t.part), {
		id: P(() => r()),
		ref: P(() => i(), (e) => i(e))
	}), s = Z(() => Tt(a, o.props));
	var c = J(), l = K(c), u = (e) => {
		var n = J(), r = K(n);
		no(r, () => t.child, () => ({ props: W(s) })), R(e, n);
	}, d = (e) => {
		var n = s1();
		rs(n, () => ({ ...W(s) }));
		var r = q(n);
		no(r, () => t.children ?? ro), z(n), R(e, n);
	};
	V(l, (e) => {
		t.child ? e(u) : e(d, -1);
	}), R(e, c), Co();
}
var l1 = new _i("DatePicker.Root"), u1 = class e {
	static create(t) {
		return l1.set(new e(t));
	}
	opts;
	constructor(e) {
		this.opts = e;
	}
};
function d1(e, t) {
	wa(t, !0);
	let n = Y(t, "open", 15, !1), r = Y(t, "onOpenChange", 3, Te), i = Y(t, "onOpenChangeComplete", 3, Te), a = Y(t, "value", 15), o = Y(t, "onValueChange", 3, Te), s = Y(t, "placeholder", 15), c = Y(t, "onPlaceholderChange", 3, Te), l = Y(t, "isDateUnavailable", 3, () => !1), u = Y(t, "validate", 3, Te), d = Y(t, "onInvalid", 3, Te), f = Y(t, "disabled", 3, !1), p = Y(t, "readonly", 3, !1), m = Y(t, "readonlySegments", 19, () => []), h = Y(t, "hideTimeZone", 3, !1), g = Y(t, "required", 3, !1), _ = Y(t, "calendarLabel", 3, "Event"), v = Y(t, "disableDaysOutsideMonth", 3, !0), y = Y(t, "preventDeselect", 3, !1), b = Y(t, "pagedNavigation", 3, !1), x = Y(t, "weekdayFormat", 3, "narrow"), S = Y(t, "isDateDisabled", 3, () => !1), C = Y(t, "fixedWeeks", 3, !1), w = Y(t, "numberOfMonths", 3, 1), ee = Y(t, "closeOnDateSelect", 3, !0), T = Y(t, "initialFocus", 3, !1), te = Y(t, "monthFormat", 3, "long"), ne = Y(t, "yearFormat", 3, "numeric"), E = Eo(() => mf({
		granularity: t.granularity,
		defaultValue: a(),
		minValue: t.minValue,
		maxValue: t.maxValue
	}));
	function D() {
		s() === void 0 && s(E);
	}
	D(), oe.pre(() => s(), () => {
		D();
	});
	function re() {
		ee() && n(!1);
	}
	let O = u1.create({
		open: P(() => n(), (e) => {
			n(e), r()(e);
		}),
		value: P(() => a(), (e) => {
			a(e), o()(e);
		}),
		placeholder: P(() => s() ?? E, (e) => {
			s(e), c()(e);
		}),
		isDateUnavailable: P(() => l()),
		minValue: P(() => t.minValue),
		maxValue: P(() => t.maxValue),
		disabled: P(() => f()),
		readonly: P(() => p()),
		granularity: P(() => t.granularity),
		readonlySegments: P(() => m()),
		hourCycle: P(() => t.hourCycle),
		locale: va(() => t.locale),
		hideTimeZone: P(() => h()),
		required: P(() => g()),
		calendarLabel: P(() => _()),
		disableDaysOutsideMonth: P(() => v()),
		preventDeselect: P(() => y()),
		pagedNavigation: P(() => b()),
		weekStartsOn: P(() => t.weekStartsOn),
		weekdayFormat: P(() => x()),
		isDateDisabled: P(() => S()),
		fixedWeeks: P(() => C()),
		numberOfMonths: P(() => w()),
		initialFocus: P(() => T()),
		onDateSelect: P(() => re),
		defaultPlaceholder: E,
		monthFormat: P(() => te()),
		yearFormat: P(() => ne())
	});
	pr.create({
		open: O.opts.open,
		onOpenChangeComplete: P(() => i())
	}), l_.create({
		value: O.opts.value,
		disabled: O.opts.disabled,
		readonly: O.opts.readonly,
		readonlySegments: O.opts.readonlySegments,
		validate: P(() => u()),
		onInvalid: P(() => d()),
		minValue: O.opts.minValue,
		maxValue: O.opts.maxValue,
		granularity: O.opts.granularity,
		hideTimeZone: O.opts.hideTimeZone,
		hourCycle: O.opts.hourCycle,
		locale: O.opts.locale,
		required: O.opts.required,
		placeholder: O.opts.placeholder,
		errorMessageId: P(() => t.errorMessageId),
		isInvalidProp: P(() => void 0)
	});
	var ie = J(), ae = K(ie);
	I(ae, () => fi, (e, n) => {
		n(e, {
			children: (e, n) => {
				var r = J(), i = K(r);
				no(i, () => t.children ?? ro), R(e, r);
			},
			$$slots: { default: !0 }
		});
	}), R(e, ie), Co();
}
var f1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"children",
	"child",
	"id",
	"ref"
]), p1 = L("<div><!></div>");
function m1(e, t) {
	let n = uo();
	wa(t, !0);
	let r = Y(t, "id", 19, () => ma(n)), i = Y(t, "ref", 15, null), a = So(t, f1), o = l1.get(), s = mh.create({
		id: P(() => r()),
		ref: P(() => i(), (e) => i(e)),
		calendarLabel: o.opts.calendarLabel,
		fixedWeeks: o.opts.fixedWeeks,
		isDateDisabled: o.opts.isDateDisabled,
		isDateUnavailable: o.opts.isDateUnavailable,
		locale: o.opts.locale,
		numberOfMonths: o.opts.numberOfMonths,
		pagedNavigation: o.opts.pagedNavigation,
		preventDeselect: o.opts.preventDeselect,
		readonly: o.opts.readonly,
		type: P(() => "single"),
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
		maxDays: P(() => void 0),
		monthFormat: o.opts.monthFormat,
		yearFormat: o.opts.yearFormat
	}), c = Z(() => Tt(a, s.props));
	var l = J(), u = K(l), d = (e) => {
		var n = J(), r = K(n);
		{
			let e = Z(() => ({
				props: W(c),
				...s.snippetProps
			}));
			no(r, () => t.child, () => W(e));
		}
		R(e, n);
	}, f = (e) => {
		var n = p1();
		rs(n, () => ({ ...W(c) }));
		var r = q(n);
		no(r, () => t.children ?? ro, () => s.snippetProps), z(n), R(e, n);
	};
	V(u, (e) => {
		t.child ? e(d) : e(f, -1);
	}), R(e, l), Co();
}
var h1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"onOpenAutoFocus"
]);
function g1(e, t) {
	wa(t, !0);
	let n = Y(t, "ref", 15, null), r = So(t, h1), i = Z(() => Tt({ onOpenAutoFocus: t.onOpenAutoFocus }, { onOpenAutoFocus: oh }));
	xi(e, mo(() => W(i), () => r, {
		get ref() {
			return n();
		},
		set ref(e) {
			n(e);
		}
	})), Co();
}
var _1 = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy",
	"ref",
	"onkeydown"
]);
function v1(e, t) {
	wa(t, !0);
	let n = Y(t, "ref", 15, null), r = So(t, _1);
	function i(e) {
		if (um(e.key)) {
			let t = e.currentTarget.closest(o_.selector("input"));
			if (!t) return;
			om(e, t);
		}
	}
	let a = Z(() => Tt({ onkeydown: t.onkeydown }, { onkeydown: i }));
	ri(e, mo(() => r, { "data-segment": "trigger" }, () => W(a), {
		get ref() {
			return n();
		},
		set ref(e) {
			n(e);
		}
	})), Co();
}
var y1 = L("<div class=\"post-history-channel-row svelte-9wiq8c\"><span class=\"channel-icon svg-icon svelte-9wiq8c\" aria-hidden=\"true\"></span> <span class=\"channel-label svelte-9wiq8c\"> </span> <span class=\"channel-name svelte-9wiq8c\"> </span></div>"), b1 = L("<span class=\"deleted-badge svelte-9wiq8c\"> </span>"), x1 = L("<span class=\"delete-failed svelte-9wiq8c\"> </span>"), S1 = L("<div class=\"post-meta-inline svelte-9wiq8c\"><!> <!></div>"), C1 = L("<div class=\"more-icon svg-icon\"></div>"), w1 = L("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), T1 = L("<!> <!>", 1), E1 = L("<div class=\"post-history-menu-body\"><div class=\"post-history-menu-timestamp\"> </div> <!> <!> <!></div>"), e0 = L("<span class=\"svelte-9wiq8c\"> </span> <!>", 1), t0 = L("<div class=\"post-preview-header svelte-9wiq8c\"><!> <div class=\"post-preview-header-right svelte-9wiq8c\"><!> <!></div></div>"), n0 = {
	hash: "svelte-9wiq8c",
	code: ".post-preview-header.svelte-9wiq8c {display:flex;align-items:center;justify-content:space-between;gap:8px;color:var(--text-muted);font-size:0.875rem;line-height:1.3;}.post-preview-header-right.svelte-9wiq8c {display:flex;align-items:center;gap:2px;flex-shrink:0;margin-inline-start:auto;}.post-preview-header-right.svelte-9wiq8c > span:where(.svelte-9wiq8c) {white-space:nowrap;}.post-history-channel-row.svelte-9wiq8c {display:flex;align-items:center;gap:6px;min-width:0;color:var(--text-muted);font-size:0.875rem;line-height:1.3;}.channel-icon.svelte-9wiq8c {width:18px;height:18px;flex-shrink:0;mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.channel-label.svelte-9wiq8c {flex-shrink:0;}.channel-name.svelte-9wiq8c {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.post-meta-inline.svelte-9wiq8c {margin-inline-start:auto;display:flex;align-items:center;gap:6px;}.deleted-badge.svelte-9wiq8c {padding:2px 6px;border-radius:999px;background:color-mix(in srgb, var(--danger), transparent 82%);color:var(--danger);font-weight:600;}.delete-failed.svelte-9wiq8c {color:var(--danger);}.post-history-item-deleted .post-meta-inline.svelte-9wiq8c > :where(.svelte-9wiq8c):not(.deleted-badge) {opacity:0.65;}"
};
function r0(e, t) {
	wa(t, !0), io(e, n0);
	let n = () => es(b, "$_", i), r = () => es(ie, "$locale", i), [i, a] = To(), o = is().overlayTarget;
	var s = t0(), c = q(s), l = (e) => {
		var r = y1(), i = H(q(r), 2), a = U(i, !0), o = H(i, 2), s = U(o, !0);
		z(r), G((e) => {
			B(a, e), B(s, t.channelText);
		}, [() => n()("postHistory.channel")]), R(e, r);
	};
	V(c, (e) => {
		t.post.kind === 42 && e(l);
	});
	var u = H(c, 2), d = q(u), f = (e) => {
		var r = S1(), i = q(r), a = (e) => {
			var t = b1(), r = U(t, !0);
			G((e) => B(r, e), [() => n()("postHistory.deletedBadge")]), R(e, t);
		};
		V(i, (e) => {
			t.post.deletedAt && e(a);
		});
		var o = H(i, 2), s = (e) => {
			var t = x1(), r = U(t, !0);
			G((e) => B(r, e), [() => n()("postHistory.deleteFailed")]), R(e, t);
		};
		V(o, (e) => {
			t.deletionFailed && e(s);
		}), z(r), R(e, r);
	};
	V(d, (e) => {
		(t.post.deletedAt || t.deletionFailed) && e(f);
	});
	var p = H(d, 2), m = (e) => {
		var i = e0(), a = K(i), s = U(a, !0), c = H(a, 2);
		I(c, () => ge, (e, i) => {
			i(e, {
				get open() {
					return t.menuOpen;
				},
				get onOpenChange() {
					return t.onMenuOpenChange;
				},
				children: (e, i) => {
					var a = T1(), s = K(a);
					{
						let e = Z(() => n()("common.showActions"));
						I(s, () => xt, (t, n) => {
							n(t, {
								class: "menu-trigger post-history-menu-trigger",
								get "aria-label"() {
									return W(e);
								},
								children: (e, t) => {
									var n = C1();
									R(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var c = H(s, 2);
					I(c, () => ia, (e, i) => {
						i(e, {
							get to() {
								return o;
							},
							children: (e, i) => {
								var a = J(), o = K(a);
								I(o, () => an, (e, i) => {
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
											var o = E1(), s = q(o), c = U(s, !0), l = H(s, 2);
											I(l, () => fc, (e, t) => {
												t(e, { class: "post-history-menu-separator" });
											});
											var u = H(l, 2), d = (e) => {
												var r = T1(), i = K(r);
												I(i, () => mn, (e, r) => {
													r(e, {
														class: "menu-action-button",
														get onSelect() {
															return t.onShowSurroundingPosts;
														},
														children: (e, t) => {
															var r = w1(), i = H(K(r), 2), a = U(i, !0);
															G((e) => B(a, e), [() => n()("postHistory.showSurroundingPosts")]), R(e, r);
														},
														$$slots: { default: !0 }
													});
												});
												var a = H(i, 2);
												I(a, () => fc, (e, t) => {
													t(e, { class: "post-history-menu-separator" });
												}), R(e, r);
											};
											V(u, (e) => {
												t.showSurroundingPostsAction && e(d);
											});
											var f = H(u, 2);
											Ts(f, mo({
												order: "standard",
												showDeleteSeparator: !1
											}, () => W(a))), z(o), G((e) => B(c, e), [() => Si(t.post.postedAt, r())]), R(e, o);
										},
										$$slots: { default: !0 }
									});
								}), R(e, a);
							},
							$$slots: { default: !0 }
						});
					}), R(e, a);
				},
				$$slots: { default: !0 }
			});
		}), G((e) => B(s, e), [() => Ei(t.post.postedAt)]), R(e, i);
	};
	V(p, (e) => {
		t.showTimestampMenu && e(m);
	}), z(u), z(s), R(e, s), Co(), a();
}
var i0 = L("<div class=\"post-preview-quotes svelte-6zjobi\"></div>"), a0 = {
	hash: "svelte-6zjobi",
	code: ".post-preview-quotes.svelte-6zjobi {display:flex;flex-direction:column;gap:4px;min-width:0;}.post-preview-body .post-preview-quotes.svelte-6zjobi {margin-inline-start:-0.5rem;}\n\n    /* A quote of a quote sits inside the quoted card's own padding. */.post-history-related-card .post-preview-quotes.svelte-6zjobi {margin-inline-start:0;}"
};
function o0(e, t) {
	wa(t, !0), io(e, a0);
	let n = () => es(b, "$_", i), r = () => es(ie, "$locale", i), [i, a] = To(), o = Y(t, "getNestedPreviews", 3, void 0), s = Y(t, "getNestedModel", 3, void 0);
	var c = J(), l = K(c), u = (e) => {
		var i = i0();
		co(i, 21, () => t.previews, (e) => e.eventId, (e, i) => {
			let a = (e) => {
				var n = J(), r = K(n), a = (e) => {
					{
						let n = Z(() => `${t.parentEventId}:${W(i).event.id}`), r = Z(() => o()(W(i).event.id)), a = Z(() => s() ?? t.getModel);
						o0(e, {
							get parentEventId() {
								return W(n);
							},
							get previews() {
								return W(r);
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
								return W(a);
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
				V(r, (e) => {
					W(i).status === "resolved" && o() && e(a);
				}), R(e, n);
			};
			{
				let s = (e) => {
					var n = J(), r = K(n), a = (e) => {
						let n = Z(() => t.buildRecord(W(i).event));
						nc(e, {
							get post() {
								return W(n);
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
								let n = Z(() => t.getReactionReadModel(W(i).event.id));
								var r = J(), a = K(r), o = (e) => {
									{
										let r = Z(() => t.isReactionExpanded(W(i).event.id)), a = Z(() => t.getReactionLabel(W(i).event.id));
										ws(e, {
											get count() {
												return W(n).totalCount;
											},
											get expanded() {
												return W(r);
											},
											get ariaLabel() {
												return W(a);
											},
											onToggle: () => t.onToggleReaction(W(i).event.id)
										});
									}
								};
								V(a, (e) => {
									W(n) && W(n).totalCount > 0 && e(o);
								}), R(e, r);
							},
							$$slots: { reactionExtras: !0 }
						});
					};
					V(r, (e) => {
						W(i).status === "resolved" && e(a);
					}), R(e, n);
				}, c = (e) => {
					var n = J(), r = K(n), a = (e) => {
						let n = Z(() => t.getReactionReadModel(W(i).event.id));
						var r = J(), a = K(r), o = (e) => {
							ic(e, {
								get readModel() {
									return W(n);
								},
								get emojiLoadStateByUrl() {
									return t.emojiLoadStateByUrl;
								},
								get emojiImageMetaByUrl() {
									return t.emojiImageMetaByUrl;
								}
							});
						}, s = Z(() => W(n) && W(n).totalCount > 0 && t.isReactionExpanded(W(i).event.id));
						V(a, (e) => {
							W(s) && e(o);
						}), R(e, r);
					};
					V(r, (e) => {
						W(i).status === "resolved" && e(a);
					}), R(e, n);
				}, l = (e) => {
					var a = J(), o = K(a), s = (e) => {
						let a = Z(() => t.buildRecord(W(i).event)), o = Z(() => t.buildMenuKey(t.parentEventId, W(a).eventId)), s = Z(() => n()("common.showActions"));
						{
							let n = (e) => {
								{
									let n = Z(() => t.getActionItems(W(a)));
									Ts(e, mo({
										order: "standard",
										showDeleteSeparator: !0
									}, () => W(n)));
								}
							}, i = Z(() => t.isMenuOpen(W(o))), c = Z(() => Si(W(a).postedAt, r()));
							sc(e, {
								get open() {
									return W(i);
								},
								onOpenChange: (e) => t.onMenuOpenChange(W(o), e),
								get triggerAriaLabel() {
									return W(s);
								},
								get tooltipContent() {
									return W(s);
								},
								enableTooltip: !0,
								get timestamp() {
									return W(c);
								},
								items: n,
								$$slots: { items: !0 }
							});
						}
					};
					V(o, (e) => {
						W(i).status === "resolved" && e(s);
					}), R(e, a);
				}, u = Z(() => W(i).status === "resolved" ? t.getSensitiveBodyLoader(W(i).event) : void 0), d = Z(() => W(i).status === "resolved" ? t.getModel(W(i).event.id) : void 0), f = Z(() => W(i).status === "resolved" && (o()?.(W(i).event.id).length ?? 0) > 0 ? a : void 0);
				Sr(e, {
					get preview() {
						return W(i);
					},
					get loadSensitiveBody() {
						return W(u);
					},
					get model() {
						return W(d);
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
					onRetry: () => t.onRetry(W(i).eventId),
					get afterContent() {
						return W(f);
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
		}), z(i), R(e, i);
	};
	V(l, (e) => {
		t.previews.length > 0 && e(u);
	}), R(e, c), Co(), a();
}
var s0 = L("<span> </span>"), c0 = {
	hash: "svelte-1uufmpv",
	code: ".post-history-status-pill.svelte-1uufmpv {display:inline-flex;align-items:center;justify-content:center;min-height:18px;padding:0 8px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:999px;background:color-mix(in srgb, currentColor 8%, transparent);font-size:0.72rem;line-height:1;white-space:nowrap;}.post-history-status-pill-muted.svelte-1uufmpv {color:var(--text-muted, currentColor);}.post-history-status-pill-danger.svelte-1uufmpv {color:var(--destructive-fg, currentColor);}"
};
function l0(e, t) {
	wa(t, !0), io(e, c0);
	let n = Y(t, "className", 3, "");
	var r = s0(), i = U(r, !0);
	G((e) => {
		eo(r, 1, e, "svelte-1uufmpv"), ns(r, "aria-label", t.label), ns(r, "title", t.label), B(i, t.label);
	}, [() => oo(`post-history-status-pill post-history-status-pill-${t.tone} ${n()}`.trim())]), R(e, r), Co();
}
function u0(e, t) {
	wa(t, !0);
	let n = () => es(b, "$_", r), [r, i] = To(), a = Z(() => {
		if (t.eventId) return rr[t.eventId];
	}), o = Z(() => {
		var e = W(a);
		return e === "pending" || e === "processing" ? n()("postHistory.deleteSending") : e === "failed" ? n()("postHistory.deleteFailed") : null;
	});
	var s = J(), c = K(s), l = (e) => {
		{
			let t = Z(() => W(a) === "failed" ? "danger" : "muted"), n = Z(() => `post-history-deletion-lifecycle-status ${W(a) ?? ""}`.trim());
			l0(e, {
				get label() {
					return W(o);
				},
				get tone() {
					return W(t);
				},
				get className() {
					return W(n);
				}
			});
		}
	};
	V(c, (e) => {
		W(o) && e(l);
	}), R(e, s), Co(), i();
}
function d0(e, t) {
	wa(t, !0);
	let n = Y(t, "model", 3, void 0), r = Y(t, "loadSensitiveBody", 3, void 0), i = Y(t, "emojiLoadStateByUrl", 19, () => ({})), a = Y(t, "emojiImageMetaByUrl", 19, () => ({})), s = Y(t, "scrollRoot", 3, null), c = Y(t, "onImageOpen", 3, void 0), l = Y(t, "topActions", 3, void 0), u = Y(t, "footerLeftExtras", 3, void 0), d = Y(t, "footerActions", 3, void 0), f = Y(t, "footerDetails", 3, void 0), p = Y(t, "footerMenu", 3, void 0), m = Y(t, "afterContent", 3, void 0);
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
	}), Co();
}
var f0 = L("<span class=\"post-history-context-deleted-label svelte-1kez5et\"> </span>"), p0 = L("<p class=\"post-history-context-message svelte-1kez5et\"> </p>"), m0 = L("<p class=\"post-history-context-message post-history-context-error svelte-1kez5et\"> </p> <!>", 1), h0 = L("<div class=\"post-history-thread-node-parent svelte-1kez5et\"><!></div>"), g0 = L("<div class=\"post-history-thread-node-top-actions svelte-1kez5et\"><!></div>"), _0 = L("<div class=\"find_in_page-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), v0 = L("<p role=\"status\"> </p>"), y0 = L("<div class=\"post-history-thread-node-children svelte-1kez5et\"></div>"), b0 = L("<div class=\"post-history-thread-node-view svelte-1kez5et\"><!> <div class=\"post-history-thread-node-anchor svelte-1kez5et\"><!></div> <!> <!></div>"), x0 = {
	hash: "svelte-1kez5et",
	code: ".post-history-thread-node-top-actions.svelte-1kez5et {width:100%;height:28px;}.post-history-thread-node-view.svelte-1kez5et {display:grid;gap:1px;}.post-history-thread-node-parent.svelte-1kez5et,\n    .post-history-thread-node-children.svelte-1kez5et {display:grid;gap:2px;}.post-history-thread-node-parent.svelte-1kez5et {padding-inline-start:0;}.post-history-thread-node-anchor.svelte-1kez5et {display:grid;min-width:0;margin-inline-start:min(var(--thread-context-indent), 12%);}.post-history-thread-node-children.svelte-1kez5et {padding-inline-start:0;}.post-history-context-button {min-height:28px;padding:2px 6px;color:var(--text-muted);background:var(--btn-bg);font-size:0.82rem;}.post-history-context-message.svelte-1kez5et {margin:0;color:var(--text-muted);font-size:0.82rem;}.post-history-context-deleted-label.svelte-1kez5et {width:fit-content;min-height:28px;padding:2px 6px;color:var(--text-muted);background-color:transparent;border:1px solid var(--btn-border);font-size:0.82rem;font-weight:normal;cursor:default;user-select:none;display:flex;align-items:center;}.post-history-context-error.svelte-1kez5et {color:var(--danger);}"
};
function S0(e, t) {
	wa(t, !0), io(e, x0);
	let n = () => es(b, "$_", r), [r, i] = To(), a = (e) => {
		var n = J(), r = K(n);
		no(r, () => s() ?? ro, () => t.state.node.event), R(e, n);
	}, o = Y(t, "previewModelByEventId", 19, () => ({})), s = Y(t, "nodeQuotes", 3, void 0), c = Y(t, "hasNodeQuotes", 3, void 0), l = Y(t, "getSensitiveBodyLoader", 3, void 0), u = Y(t, "emojiLoadStateByUrl", 19, () => ({})), d = Y(t, "emojiImageMetaByUrl", 19, () => ({})), f = Y(t, "scrollRoot", 3, null), p = Y(t, "onImageOpen", 3, void 0), m = Y(t, "buildPostRecordForNode", 3, void 0), h = Y(t, "onReplyPost", 3, void 0), g = Y(t, "onQuotePost", 3, void 0), _ = Y(t, "onReactionPost", 3, void 0), v = Y(t, "onZapPost", 3, void 0), y = Y(t, "getReactionReadModel", 3, void 0), x = Y(t, "isReactionExpanded", 3, void 0), S = Y(t, "getReactionLabel", 3, void 0), C = Y(t, "onToggleReaction", 3, void 0), w = Y(t, "onToggleParent", 3, void 0), ee = Y(t, "onRetryParent", 3, void 0), T = Y(t, "onRefreshRelatedEvents", 3, void 0), te = Y(t, "onToggleChildren", 3, void 0), ne = Y(t, "onRetryChildren", 3, void 0), E = Z(() => Si(t.state.node.event.created_at * 1e3)), D = Z(() => `${ga(t.state.depthFromAnchor)}rem`), re = Z(() => t.state.repliesActionState.status === "loaded" && t.state.repliesActionState.replyCount > 0);
	function O() {
		let e = t.state.repliesActionState;
		if (e.status === "loading") return n()("postHistory.checkingReplies");
		if (e.status === "failed") return n()("postHistory.recheckReplies");
		if (e.status === "loaded") {
			let t = e.replyCount;
			return t === 0 ? n()("postHistory.recheckReplies") : e.visible ? n()("postHistory.hideReplies") : n()("postHistory.showRepliesWithCount", { values: { count: t } });
		}
		return n()("postHistory.checkReplies");
	}
	function ie() {
		let e = t.state.repliesActionState;
		e.status === "failed" || e.status === "loaded" && e.replyCount === 0 ? ne()?.(t.state.node.eventId) : te()?.(t.state.node.eventId);
	}
	var ae = b0(), oe = q(ae), se = (e) => {
		var r = h0(), i = q(r), a = (e) => {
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
					return x();
				},
				get getReactionLabel() {
					return S();
				},
				get onToggleReaction() {
					return C();
				},
				get onToggleParent() {
					return w();
				},
				get onRetryParent() {
					return ee();
				},
				get onRefreshRelatedEvents() {
					return T();
				},
				get onToggleChildren() {
					return te();
				},
				get onRetryChildren() {
					return ne();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}, b = (e) => {
			var t = f0(), r = U(t, !0);
			G((e) => B(r, e), [() => n()("postHistory.replyTargetDeleted")]), R(e, t);
		}, E = (e) => {
			var t = p0(), r = U(t, !0);
			G((e) => B(r, e), [() => n()("postHistory.contextNotFound")]), R(e, t);
		}, D = (e) => {
			var r = m0(), i = K(r), a = U(i, !0), o = H(i, 2);
			le(o, {
				type: "button",
				className: "post-history-context-button post-history-context-retry-button",
				onClick: () => ee()?.(t.state.node.eventId),
				children: (e, t) => {
					ao();
					var r = fo();
					G((e) => B(r, e), [() => n()("postHistory.contextRetry")]), R(e, r);
				},
				$$slots: { default: !0 }
			}), G((e) => B(a, e), [() => n()("postHistory.contextFetchFailed")]), R(e, r);
		};
		V(i, (e) => {
			t.state.parentExpansion.visibleParent && t.state.parentNodeState ? e(a) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted ? e(b, 1) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentMissing ? e(E, 2) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentError && e(D, 3);
		}), z(r), R(e, r);
	};
	V(oe, (e) => {
		t.state.parentTargetId && e(se);
	});
	var ce = H(oe, 2);
	let ue;
	var de = q(ce);
	{
		let e = (e) => {
			var n = J(), r = K(n), i = (e) => {
				var n = g0(), r = q(n);
				{
					let e = Z(() => t.state.parentExpansion.visibleParent && t.state.parentExpansion.showParentLoadingIndicator);
					as(r, {
						get expanded() {
							return t.state.parentExpansion.visibleParent;
						},
						get loading() {
							return W(e);
						},
						onClick: () => w()?.(t.state.node.eventId)
					});
				}
				z(n), R(e, n);
			};
			V(r, (e) => {
				t.state.parentTargetId && !t.state.parentAlreadyInPath && !(t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted) && e(i);
			}), R(e, n);
		}, r = (e) => {
			u0(e, { get eventId() {
				return t.state.node.eventId;
			} });
		}, i = (e) => {
			var n = J(), r = K(n), i = (e) => {
				{
					let n = (e) => {
						var n = J(), r = K(n), i = (e) => {
							{
								let n = Z(O), r = Z(O);
								hs(e, {
									get count() {
										return t.state.repliesActionState.replyCount;
									},
									get selected() {
										return t.state.repliesActionState.visible;
									},
									get ariaLabel() {
										return W(n);
									},
									get tooltipContent() {
										return W(r);
									},
									onClick: ie
								});
							}
						};
						V(r, (e) => {
							W(re) && e(i);
						}), R(e, n);
					}, r = (e) => {
						let n = Z(() => y()?.(t.state.node.eventId));
						var r = J(), i = K(r), a = (e) => {
							{
								let r = Z(() => x()?.(t.state.node.eventId) ?? !1), i = Z(() => S()?.(t.state.node.eventId) ?? "");
								ws(e, {
									get count() {
										return W(n).totalCount;
									},
									get expanded() {
										return W(r);
									},
									get ariaLabel() {
										return W(i);
									},
									onToggle: () => C()?.(t.state.node.eventId)
								});
							}
						};
						V(i, (e) => {
							W(n) && W(n).totalCount > 0 && e(a);
						}), R(e, r);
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
							return W(i);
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
			V(r, (e) => {
				m() && e(i);
			}), R(e, n);
		}, b = (e) => {
			let n = Z(() => y()?.(t.state.node.eventId));
			var r = J(), i = K(r), a = (e) => {
				ic(e, {
					get readModel() {
						return W(n);
					},
					get emojiLoadStateByUrl() {
						return u();
					},
					get emojiImageMetaByUrl() {
						return d();
					}
				});
			}, o = Z(() => W(n) && W(n).totalCount > 0 && (x()?.(t.state.node.eventId) ?? !1));
			V(i, (e) => {
				W(o) && e(a);
			}), R(e, r);
		}, ee = (e) => {
			let r = Z(() => n()("common.showActions"));
			sc(e, {
				get triggerAriaLabel() {
					return W(r);
				},
				get tooltipContent() {
					return W(r);
				},
				enableTooltip: !0,
				get timestamp() {
					return W(E);
				},
				items: (e) => {
					{
						let r = (e) => {
							var r = J(), i = K(r);
							{
								let e = Z(() => t.state.relatedEventsStatus === "loading");
								I(i, () => mn, (r, i) => {
									i(r, {
										class: "menu-action-button",
										get disabled() {
											return W(e);
										},
										onSelect: () => T()?.(t.state.node.eventId),
										children: (e, t) => {
											var r = _0(), i = H(K(r), 2), a = U(i, !0);
											G((e) => B(a, e), [() => n()("postHistory.checkRelatedEvents")]), R(e, r);
										},
										$$slots: { default: !0 }
									});
								});
							}
							R(e, r);
						}, i = Z(() => t.getActionItems(t.state));
						Ts(e, mo({
							order: "raw-json-first",
							showDeleteSeparator: !0
						}, () => W(i), {
							afterExternalClient: r,
							$$slots: { afterExternalClient: !0 }
						}));
					}
				},
				$$slots: { items: !0 }
			});
		}, te = Z(() => l()?.(t.state.node.event)), ne = Z(() => s() && c()?.(t.state.node.eventId) ? a : void 0);
		d0(de, {
			get node() {
				return t.state.node;
			},
			get model() {
				return o()[t.state.node.eventId];
			},
			get loadSensitiveBody() {
				return W(te);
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
				return W(ne);
			},
			topActions: e,
			footerLeftExtras: r,
			footerActions: i,
			footerDetails: b,
			footerMenu: ee,
			$$slots: {
				topActions: !0,
				footerLeftExtras: !0,
				footerActions: !0,
				footerDetails: !0,
				footerMenu: !0
			}
		});
	}
	z(ce);
	var fe = H(ce, 2), k = (e) => {
		var t = v0(), r = U(t, !0);
		G((e) => B(r, e), [() => n()("postHistory.relatedEventsFailed")]), R(e, t);
	};
	V(fe, (e) => {
		t.state.relatedEventsStatus === "failed" && e(k);
	});
	var pe = H(fe, 2), A = (e) => {
		var n = y0();
		co(n, 21, () => t.state.replyNodeStates, (e) => e.node.eventId, (e, n) => {
			S0(e, {
				get state() {
					return W(n);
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
					return x();
				},
				get getReactionLabel() {
					return S();
				},
				get onToggleReaction() {
					return C();
				},
				get onToggleParent() {
					return w();
				},
				get onRetryParent() {
					return ee();
				},
				get onRefreshRelatedEvents() {
					return T();
				},
				get onToggleChildren() {
					return te();
				},
				get onRetryChildren() {
					return ne();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}), z(n), R(e, n);
	};
	V(pe, (e) => {
		t.state.repliesActionState.visible && t.state.replyNodeStates.length > 0 && e(A);
	}), z(ae), G(() => {
		ns(ce, "data-post-history-thread-anchor-scope-id", t.state.anchorEventId), ns(ce, "data-post-history-thread-anchor-event-id", t.state.node.eventId), ue = to(ce, "", ue, { "--thread-context-indent": W(D) });
	}), R(e, ae), Co(), i();
}
var C0 = L("<span class=\"post-history-context-deleted-label post-history-thread-direct-parent-context svelte-nb00ha\"> </span>"), w0 = L("<p class=\"post-history-context-message post-history-thread-direct-parent-context svelte-nb00ha\"> </p>"), T0 = L("<p class=\"post-history-context-message post-history-context-error post-history-thread-direct-parent-context svelte-nb00ha\"> </p> <!>", 1), E0 = L("<div class=\"post-history-thread-parent-panel svelte-nb00ha\"><!> <div class=\"post-history-context-actions svelte-nb00ha\"><!></div></div>"), ev = L("<div class=\"post-history-thread-replies-panel svelte-nb00ha\"><div class=\"post-history-thread-replies-list svelte-nb00ha\"></div></div>"), tv = {
	hash: "svelte-nb00ha",
	code: ".post-history-thread-parent-panel.svelte-nb00ha,\n    .post-history-thread-replies-panel.svelte-nb00ha {display:grid;gap:6px;}.post-history-thread-parent-panel.svelte-nb00ha {padding-bottom:4px;}.post-history-thread-replies-list.svelte-nb00ha {display:grid;}.post-history-context-actions.svelte-nb00ha {display:flex;flex-wrap:wrap;gap:6px;}.post-history-thread-direct-parent-context {margin-inline-start:var(--thread-direct-parent-indent);}.post-history-context-button {min-height:28px;padding:2px 6px;color:var(--text-muted);background:transparent;font-size:0.82rem;}\n\n    @media (hover: hover) and (pointer: fine) {.post-history-context-button:hover:not(:disabled) {color:var(--theme);background:color-mix(in srgb, var(--theme) 10%, transparent);}\n    }.post-history-context-message.svelte-nb00ha {margin:0;color:var(--text-muted);font-size:0.82rem;}.post-history-context-deleted-label.svelte-nb00ha {width:fit-content;min-height:28px;padding:2px 6px;color:var(--text-muted);background-color:transparent;border:1px solid var(--btn-border);font-size:0.82rem;font-weight:normal;cursor:default;user-select:none;display:flex;align-items:center;}.post-history-context-error.svelte-nb00ha {color:var(--danger);}"
};
function nv(e, t) {
	wa(t, !0), io(e, tv);
	let n = () => es(b, "$_", r), [r, i] = To(), a = Y(t, "previewModelByEventId", 19, () => ({})), o = Y(t, "nodeQuotes", 3, void 0), s = Y(t, "hasNodeQuotes", 3, void 0), c = Y(t, "getSensitiveBodyLoader", 3, void 0), l = Y(t, "emojiLoadStateByUrl", 19, () => ({})), u = Y(t, "emojiImageMetaByUrl", 19, () => ({})), d = Y(t, "scrollRoot", 3, null), f = Y(t, "onImageOpen", 3, void 0), p = Y(t, "buildPostRecordForNode", 3, void 0), m = Y(t, "onReplyPost", 3, void 0), h = Y(t, "onQuotePost", 3, void 0), g = Y(t, "onReactionPost", 3, void 0), _ = Y(t, "onZapPost", 3, void 0), v = Y(t, "getReactionReadModel", 3, void 0), y = Y(t, "isReactionExpanded", 3, void 0), x = Y(t, "getReactionLabel", 3, void 0), S = Y(t, "onToggleReaction", 3, void 0), C = Y(t, "onToggleParent", 3, void 0), w = Y(t, "onRetryParent", 3, void 0), ee = Y(t, "onToggleNodeParent", 3, void 0), T = Y(t, "onRetryNodeParent", 3, void 0), te = Y(t, "onRefreshRelatedEvents", 3, void 0), ne = Y(t, "onToggleNodeChildren", 3, void 0), E = Y(t, "onRetryNodeChildren", 3, void 0), D = `${ga(-1)}rem`, re = Z(() => t.state.parentNode ? {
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
	var O = J(), ie = K(O), ae = (e) => {
		var r = E0(), i = q(r), b = (e) => {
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
					return x();
				},
				get onToggleReaction() {
					return S();
				},
				get onToggleParent() {
					return ee();
				},
				get onRetryParent() {
					return T();
				},
				get onRefreshRelatedEvents() {
					return te();
				},
				get onToggleChildren() {
					return ne();
				},
				get onRetryChildren() {
					return E();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}, O = (e) => {
			S0(e, {
				get state() {
					return W(re);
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
					return x();
				},
				get onToggleReaction() {
					return S();
				},
				get onToggleParent() {
					return ee();
				},
				get onRetryParent() {
					return T();
				},
				get onRefreshRelatedEvents() {
					return te();
				},
				get onToggleChildren() {
					return ne();
				},
				get onRetryChildren() {
					return E();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}, ie = (e) => {
			var t = C0(), r = U(t, !0);
			G((e) => B(r, e), [() => n()("postHistory.replyTargetDeleted")]), R(e, t);
		}, ae = (e) => {
			var t = w0(), r = U(t, !0);
			G((e) => B(r, e), [() => n()("postHistory.contextNotFound")]), R(e, t);
		}, oe = (e) => {
			var t = T0(), r = K(t), i = U(r, !0), a = H(r, 2);
			le(a, {
				type: "button",
				className: "post-history-context-button post-history-context-retry-button",
				onClick: () => w()?.(),
				children: (e, t) => {
					ao();
					var r = fo();
					G((e) => B(r, e), [() => n()("postHistory.contextRetry")]), R(e, r);
				},
				$$slots: { default: !0 }
			}), G((e) => B(i, e), [() => n()("postHistory.contextFetchFailed")]), R(e, t);
		};
		V(i, (e) => {
			t.state.parentExpansion.visibleParent && t.state.parentNodeState ? e(b) : t.state.parentExpansion.visibleParent && W(re) ? e(O, 1) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted ? e(ie, 2) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentMissing ? e(ae, 3) : t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentError && e(oe, 4);
		});
		var se = H(i, 2), ce = q(se), ue = (e) => {
			{
				let n = Z(() => t.state.parentExpansion.visibleParent && t.state.parentExpansion.showParentLoadingIndicator);
				as(e, {
					get expanded() {
						return t.state.parentExpansion.visibleParent;
					},
					get loading() {
						return W(n);
					},
					onClick: () => C()?.()
				});
			}
		};
		V(ce, (e) => {
			t.state.parentExpansion.visibleParent && t.state.parentExpansion.parentDeleted || e(ue);
		}), z(se), z(r), G(() => to(r, `--thread-direct-parent-indent: ${D}`)), R(e, r);
	}, oe = (e) => {
		var n = ev(), r = q(n);
		co(r, 21, () => t.state.replyNodeStates, (e) => e.node.eventId, (e, n) => {
			S0(e, {
				get state() {
					return W(n);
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
					return x();
				},
				get onToggleReaction() {
					return S();
				},
				get onToggleParent() {
					return ee();
				},
				get onRetryParent() {
					return T();
				},
				get onRefreshRelatedEvents() {
					return te();
				},
				get onToggleChildren() {
					return ne();
				},
				get onRetryChildren() {
					return E();
				},
				get getActionItems() {
					return t.getActionItems;
				}
			});
		}), z(r), z(n), R(e, n);
	};
	V(ie, (e) => {
		t.section === "parent" && t.state.parentTargetId ? e(ae) : t.section === "children" && t.state.repliesActionState.visible && t.state.replyNodeStates.length > 0 && e(oe, 1);
	}), R(e, O), Co(), i();
}
var rv = L("<div class=\"open-in-new-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), iv = L("<div class=\"find_in_page-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), av = L("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), ov = L("<!> <!> <!> <!> <!>", 1), sv = L("<p role=\"status\"> </p>"), cv = L("<!> <!> <!> <!>", 1);
function lv(e, t) {
	wa(t, !0);
	let n = () => es(b, "$_", i), r = () => es(ie, "$locale", i), [i, a] = To(), o = (e, t = ro) => {
		var n = J(), r = K(n), i = (e) => {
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
		V(r, (e) => {
			s() && l() && e(i);
		}), R(e, n);
	}, s = Y(t, "zapReadModel", 3, null), c = Y(t, "zapsExpanded", 3, !1), l = Y(t, "onToggleZaps", 3, void 0), u = Y(t, "rxNostr", 3, void 0), d = Z(() => !!s() && s().count > 0);
	var f = cv(), p = K(f);
	{
		let e = (e) => {
			{
				let n = (e) => {
					var n = J(), r = K(n), i = (e) => {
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
					V(r, (e) => {
						t.graphState.repliesActionState.status === "loaded" && t.graphState.repliesActionState.replyCount > 0 && e(i);
					}), R(e, n);
				}, r = (e) => {
					var n = J(), r = K(n), i = (e) => {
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
					V(r, (e) => {
						t.graphState.reactionSummary.totalCount > 0 && e(i);
					}), R(e, n);
				}, i = Z(() => W(d) && l() ? o : void 0);
				nc(e, {
					get onReactionPost() {
						return t.onReactionPost;
					},
					get onZapPost() {
						return t.onZapPost;
					},
					get zapExtras() {
						return W(i);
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
			var a = J(), o = K(a), s = (e) => {
				{
					let a = (e) => {
						var r = ov(), i = K(r);
						I(i, () => mn, (e, n) => {
							n(e, {
								class: "menu-action-button",
								get onSelect() {
									return t.onOpenExternalClient;
								},
								children: (e, n) => {
									var r = rv(), i = H(K(r), 2), a = U(i, !0);
									G(() => B(a, t.externalClientLabel)), R(e, r);
								},
								$$slots: { default: !0 }
							});
						});
						var a = H(i, 2);
						I(a, () => fc, (e, t) => {
							t(e, { class: "post-history-menu-separator" });
						});
						var o = H(a, 2);
						{
							let e = Z(() => t.graphState.relatedEventsStatus === "loading");
							I(o, () => mn, (r, i) => {
								i(r, {
									class: "menu-action-button",
									get disabled() {
										return W(e);
									},
									get onSelect() {
										return t.onRefreshRelatedEvents;
									},
									children: (e, t) => {
										var r = iv(), i = H(K(r), 2), a = U(i, !0);
										G((e) => B(a, e), [() => n()("postHistory.checkRelatedEvents")]), R(e, r);
									},
									$$slots: { default: !0 }
								});
							});
						}
						var s = H(o, 2), c = (e) => {
							var r = J(), i = K(r);
							I(i, () => mn, (e, r) => {
								r(e, {
									class: "menu-action-button",
									get onSelect() {
										return t.onShowSurroundingPosts;
									},
									children: (e, t) => {
										var r = av(), i = H(K(r), 2), a = U(i, !0);
										G((e) => B(a, e), [() => n()("postHistory.showSurroundingPosts")]), R(e, r);
									},
									$$slots: { default: !0 }
								});
							}), R(e, r);
						};
						V(s, (e) => {
							t.isSearchMode && e(c);
						});
						var l = H(s, 2);
						{
							let e = Z(() => !!(t.onReplyPost || t.onQuotePost)), n = Z(() => t.getActionItems());
							Ts(l, mo({
								order: "standard",
								get showDeleteSeparator() {
									return W(e);
								}
							}, () => W(n)));
						}
						R(e, r);
					}, o = Z(() => Si(t.post.postedAt, r()));
					sc(e, {
						lazy: !0,
						get open() {
							return t.menuOpen;
						},
						get onOpenChange() {
							return t.onMenuOpenChange;
						},
						get triggerAriaLabel() {
							return W(i);
						},
						get tooltipContent() {
							return W(i);
						},
						enableTooltip: !0,
						get timestamp() {
							return W(o);
						},
						items: a,
						$$slots: { items: !0 }
					});
				}
			};
			V(o, (e) => {
				t.showTimestampMenu && e(s);
			}), R(e, a);
		}, a = Z(() => t.showTimestampMenu ? ii(t.post.postedAt) : ""), s = Z(() => !!t.post.deletedAt);
		E(p, {
			get formattedDate() {
				return W(a);
			},
			get dimmed() {
				return W(s);
			},
			actions: e,
			trailing: i,
			$$slots: {
				actions: !0,
				trailing: !0
			}
		});
	}
	var m = H(p, 2), h = (e) => {
		var t = sv(), r = U(t, !0);
		G((e) => B(r, e), [() => n()("postHistory.relatedEventsFailed")]), R(e, t);
	};
	V(m, (e) => {
		t.graphState.relatedEventsStatus === "failed" && e(h);
	});
	var g = H(m, 2), _ = (e) => {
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
	V(g, (e) => {
		t.graphState.reactionSummary.totalCount > 0 && t.reactionsExpanded && e(_);
	});
	var v = H(g, 2), y = (e) => {
		ms(e, {
			get readModel() {
				return s();
			},
			get rxNostr() {
				return u();
			}
		});
	};
	V(v, (e) => {
		W(d) && s() && c() && e(y);
	}), R(e, f), Co(), a();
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
function dv(e, t, n) {
	return e?.schemaVersion === 1 && e.source === "citrine-backup" && e.ownerPubkeyHex === t && e.kindsKey === n && Array.isArray(e.ranges) ? rn(e.ranges) : [];
}
var fv = "postHistoryImportedRanges:", pv = new class {
	db;
	now;
	constructor(e = si, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e, t) {
		return this.db.transaction("r", this.db.postHistoryCitrineRanges, this.db.postHistoryWriteGeneration, async () => {
			let n = await pn(this.db, e), r = (await this.db.postHistoryCitrineRanges.get(`${fv}${e}:${t}`))?.value, i = dv(r, e, t);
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
			await bi(this.db, e);
			let t = await this.get(e.ownerPubkeyHex, e.kindsKey), n = rn([...t.ranges, e.range]);
			if (JSON.stringify(n) === JSON.stringify(t.ranges)) return !1;
			let r = await pn(this.db, e.ownerPubkeyHex);
			return await this.db.postHistoryCitrineRanges.put({
				id: `${fv}${e.ownerPubkeyHex}:${e.kindsKey}`,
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
			}), await bi(this.db, e), !0;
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
		this.verificationSessionFactory = e.verificationSessionFactory ?? er, this.getLocalRevision = e.getLocalRevision ?? ((e) => pn(si, e)), this.importedRangesRepository = e.importedRangesRepository ?? pv, this.postHistoryRepository = e.postHistoryRepository ?? hn, this.deletionRequestsRepository = e.deletionRequestsRepository ?? Ci, this.sensitivePayloadRepository = e.sensitivePayloadRepository ?? hr;
	}
	async importFile(e) {
		let t = hv(), n = /* @__PURE__ */ new Set(), r = [], i = !1, a = !1, o = !1, s = null, c = null, l = !0, u = 0, d = /^citrine-([1-9]\d*)\.jsonl$/.exec(e.file.name ?? "")?.[1], f = d !== void 0 && Number.isSafeInteger(Number(d)) && Number(d) <= 864e13, p = Math.floor(Math.min(Number(d), Date.now()) / 1e3), m = null, h = Number.isFinite(e.file.size) && e.file.size > 0 ? e.file.size : 0, g = 0, _ = () => t.invalidJsonCount > 0 || t.invalidStructureCount > 0 || t.invalidIdOrSignatureCount > 0, y = () => e.signal?.aborted ? "cancelled" : e.getCurrentPubkeyHex() === e.ownerPubkeyHex ? o ? t.nonEmptyLineCount > 0 ? "partial" : "failed" : a ? "cancelled" : null : "account-changed", b = (n = !1) => {
			if (!e.onProgress) return;
			let r = performance.now();
			!n && m !== null && r - m < mv || (m = r, e.onProgress({
				result: gv(t),
				processedBytes: g,
				totalBytes: h
			}));
		}, x = (e) => {
			e <= 0 || (g = Math.min(h, Math.max(g, g + e)));
		};
		try {
			t.localRevision = await this.getLocalRevision(e.ownerPubkeyHex);
		} catch {
			return t.status = "failed", b(!0), t;
		}
		let S, C = null, w, ee = () => {
			S?.cancel().catch(() => void 0);
		};
		try {
			try {
				await (w = this.verificationSessionFactory({
					signal: e.signal,
					onFatal: (e) => {
						C = e, ee();
					}
				})).ready;
			} catch {
				return t.status = y() ?? "failed", b(!0), t;
			}
			let d = w, m = {
				ownerPubkeyHex: e.ownerPubkeyHex,
				expectedRevision: t.localRevision,
				isActive: () => y() === null
			}, g = async () => {
				try {
					await this.getLocalRevision(e.ownerPubkeyHex) !== m.expectedRevision && (a = !0);
				} catch {
					o = !0;
				}
				return y();
			}, T = async () => {
				let n = await g();
				if (n) return r.length = 0, n;
				if (r.length === 0) return y();
				let o = y();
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
					if (e.applied === !1) return a = !0, y();
					t.insertedPostCount += e.insertedCount, t.updatedPostCount += e.updatedCount, t.unchangedPostCount += e.unchangedCount, t.appliedDeletionPostCount += e.appliedDeletionCount;
				} catch (e) {
					if (e instanceof ni) return a = !0, y();
					t.failedPostEventCount += s.length, i = !0;
				}
				let u = y();
				if (u) return u;
				if (c.length > 0) try {
					let n = await this.deletionRequestsRepository.upsertImportedDeletionEvents({
						ownerPubkeyHex: e.ownerPubkeyHex,
						deletionEvents: c,
						localWriteScope: m
					});
					t.insertedDeletionRequestCount += n.insertedCount, t.updatedDeletionRequestCount += n.updatedCount, t.unchangedDeletionRequestCount += n.unchangedCount, t.unsupportedDeletionEventCount += n.ignoredCount, t.appliedDeletionPostCount += n.appliedDeletionCount;
				} catch (e) {
					if (e instanceof ni) return a = !0, y();
					t.failedDeletionEventCount += c.length, i = !0;
				}
				for (let e of l) {
					let n = y();
					if (n) return n;
					try {
						await this.sensitivePayloadRepository.putCandidate({
							...e,
							localWriteScope: m
						}), t.savedPayloadCandidateCount += 1;
					} catch (e) {
						if (e instanceof ni) return a = !0, y();
						t.failedPayloadEventCount += 1, i = !0;
					}
				}
				return b(), g();
			}, te = (t) => {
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
				return r.pubkey === e.ownerPubkeyHex ? !yt(r.kind) && ![36, 5].includes(r.kind) ? Promise.resolve({
					type: "rejected",
					counter: "unsupportedKindCount"
				}) : d.verify(r).then((e) => ({
					type: "verified",
					verified: e
				}), () => ({ type: "fatal" })) : Promise.resolve({
					type: "rejected",
					counter: "otherAccountCount"
				});
			}, ne = [], E = () => {
				let e = y();
				if (e) throw Error(e);
				if (C) throw C;
			}, D = async (e = !1) => {
				E();
				let i = await ne.shift();
				if (e && await g(), E(), i.type === "fatal") throw Error("post_history_import_worker_failed");
				if (i.type === "empty") return;
				if (i.type === "bytes") {
					x(i.count), b();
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
					else if (yt(o.kind)) t.uniquePostEventCount += 1, !Number.isSafeInteger(o.created_at) || o.created_at < 0 || o.created_at >= 2 ** 53 - 1 ? l = !1 : o.created_at <= p && (s = Math.min(s ?? o.created_at, o.created_at), c = Math.max(c ?? o.created_at, o.created_at)), r.push({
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
			}, re = performance.now(), O = async (e) => {
				ne.length >= 32 && await D(), E(), ne.push(e()), performance.now() - re >= 8 && (await new Promise((e) => setTimeout(e, 0)), re = performance.now(), E());
			}, ie = async (e = !1) => {
				for (; ne.length;) await D(e);
			};
			try {
				S = e.file.stream().getReader();
			} catch {
				return t.status = "failed", b(!0), t;
			}
			e.signal?.addEventListener("abort", ee, { once: !0 });
			let ae = new TextDecoder("utf-8", { fatal: !0 }), oe = "", se = !1, ce = (e, t = !1) => {
				try {
					return ae.decode(e, { stream: t });
				} catch (e) {
					throw se = !0, e;
				}
			};
			try {
				for (;;) {
					E();
					let e;
					try {
						e = await S.read();
					} catch (e) {
						throw se = !0, e;
					}
					if (E(), e.done) {
						(oe += ce()).length > 0 && await O(() => te(oe.replace(/\r$/, "")));
						break;
					}
					u += e.value.byteLength, oe += ce(e.value, !0);
					let t = oe.split("\n");
					oe = t.pop() ?? "";
					for (let e of t) await O(() => te(e.replace(/\r$/, "")));
					let n = e.value.byteLength;
					await O(() => Promise.resolve({
						type: "bytes",
						count: n
					}));
				}
				await ie();
			} catch {
				if (ee(), await g(), se && !C && !y()) try {
					await ie(!0);
				} catch {}
				ne.length = 0;
				let e = y();
				if (e) return t.status = e, r.length = 0, b(!0), t;
				let n = await T();
				return n ? (t.status = n, b(!0), t) : (t.status = "partial", b(!0), t);
			} finally {
				e.signal?.removeEventListener("abort", ee), S.releaseLock();
			}
			let le = await T();
			if (le) return t.status = le, b(!0), t;
			if (C) return t.status = "partial", b(!0), t;
			if (t.status = i || _() ? "partial" : "completed", f && t.status === "completed" && u === h && l && s !== null && c !== null && t.insertedPostCount + t.updatedPostCount + t.unchangedPostCount === t.uniquePostEventCount) try {
				t.restoredRangeChanged = await this.importedRangesRepository.record({
					...m,
					kindsKey: v([...ut]),
					isActive: () => m.isActive() && !C,
					range: {
						since: s,
						until: c
					}
				});
			} catch (e) {
				C && !y() ? t.status = "partial" : e instanceof ni ? (a = !0, t.status = y()) : (t.status = "partial", t.restoredRangeSaveFailed = !0);
			}
			return b(!0), t;
		} finally {
			ee(), w?.dispose();
		}
	}
}(), yv = L("<div class=\"xmark-icon svg-icon svelte-1qfqhib\" aria-hidden=\"true\"></div>"), bv = L("<span class=\"import-icon svg-icon svelte-1qfqhib\" aria-hidden=\"true\"></span> <span> </span>", 1), xv = L("<div aria-live=\"polite\"> </div>"), Sv = L("<div class=\"import-progress-indicator\"></div>"), Cv = L("<div class=\"import-progress svelte-1qfqhib\"><!> <div class=\"import-progress-summary svelte-1qfqhib\"><span class=\"import-progress-metric svelte-1qfqhib\"><span> </span> <span class=\"import-progress-number svelte-1qfqhib\"> </span></span> <span class=\"import-progress-metric svelte-1qfqhib\"><span> </span> <span class=\"import-progress-number svelte-1qfqhib\"> </span></span> <span class=\"import-progress-metric svelte-1qfqhib\"><span> </span> <span class=\"import-progress-number svelte-1qfqhib\"> </span></span></div> <!></div>"), wv = L("<div class=\"import-results svelte-1qfqhib\"><section aria-labelledby=\"post-history-import-input-heading\" class=\"svelte-1qfqhib\"><h3 id=\"post-history-import-input-heading\" class=\"svelte-1qfqhib\"> </h3> <dl class=\"svelte-1qfqhib\"><div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div></dl></section> <section aria-labelledby=\"post-history-import-post-heading\" class=\"svelte-1qfqhib\"><h3 id=\"post-history-import-post-heading\" class=\"svelte-1qfqhib\"> </h3> <dl class=\"svelte-1qfqhib\"><div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div></dl></section> <section aria-labelledby=\"post-history-import-deletion-heading\" class=\"svelte-1qfqhib\"><h3 id=\"post-history-import-deletion-heading\" class=\"svelte-1qfqhib\"> </h3> <dl class=\"svelte-1qfqhib\"><div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div> <div class=\"svelte-1qfqhib\"><dt class=\"svelte-1qfqhib\"> </dt><dd class=\"svelte-1qfqhib\"> </dd></div></dl></section></div>"), Tv = L("<div class=\"import-heading svelte-1qfqhib\"><h2 class=\"svelte-1qfqhib\"> </h2> <p class=\"svelte-1qfqhib\"> </p></div> <input class=\"visually-hidden import-file-input\" type=\"file\"/> <div role=\"presentation\"><!> <p class=\"import-drop-hint svelte-1qfqhib\"> </p></div> <!> <!>", 1), Ev = {
	hash: "svelte-1qfqhib",
	code: ".import-heading.svelte-1qfqhib {width:100%;text-align:left;}.import-heading.svelte-1qfqhib h2:where(.svelte-1qfqhib),\n    .import-heading.svelte-1qfqhib p:where(.svelte-1qfqhib) {margin:0;}.import-heading.svelte-1qfqhib h2:where(.svelte-1qfqhib) {font-size:1.1rem;}.import-heading.svelte-1qfqhib p:where(.svelte-1qfqhib) {margin-top:6px;color:var(--text-muted);font-size:0.88rem;line-height:1.5;}.post-history-import-file-button {margin-top:0;}.import-drop-zone.svelte-1qfqhib {width:100%;margin-top:16px;padding:0;border:1px dashed transparent;border-radius:var(--radius);text-align:center;transition:background-color 120ms ease, border-color 120ms ease;}.import-drop-zone-active.svelte-1qfqhib {border-color:var(--accent-color);background:color-mix(in srgb, var(--accent-color), transparent 90%);}.import-drop-hint.svelte-1qfqhib {display:none;margin:8px 0 0;color:var(--text-muted);font-size:0.8rem;}\n\n    @media (hover: hover) and (pointer: fine) {.import-drop-zone.svelte-1qfqhib {min-height:136px;box-sizing:border-box;padding:20px 16px 28px;}.import-drop-hint.svelte-1qfqhib {display:block;}\n    }.import-icon.svelte-1qfqhib {mask-image:var(--ehagaki-icon-636c6f75645f646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.xmark-icon.svelte-1qfqhib {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.import-progress.svelte-1qfqhib {width:100%;margin-top:12px;}.import-progress-status.svelte-1qfqhib {margin-bottom:8px;color:var(--text);font-size:0.9rem;}.import-progress-status-error.svelte-1qfqhib {color:var(--error-color, #d32f2f);}.import-progress-summary.svelte-1qfqhib {display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;margin-bottom:8px;color:var(--text-muted);font-size:0.82rem;font-variant-numeric:tabular-nums;}.import-progress-metric.svelte-1qfqhib {display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;}.import-progress-number.svelte-1qfqhib {color:var(--text);text-align:center;}.import-progress-root {width:100%;height:12px;border-radius:999px;background-color:color-mix(in srgb, var(--text) 12%, transparent);overflow:hidden;}.import-progress-indicator {width:100%;height:100%;border-radius:inherit;background-color:var(--theme);transition:translate 0.3s ease;}\n\n    @media (prefers-reduced-motion: reduce) {.import-progress-indicator {transition:none;}\n    }.import-results.svelte-1qfqhib {display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;width:100%;margin-top:12px;}.import-results.svelte-1qfqhib section:where(.svelte-1qfqhib) {min-width:0;padding:10px;border:1px solid var(--border-hr);border-radius:var(--radius);}.import-results.svelte-1qfqhib h3:where(.svelte-1qfqhib) {margin:0 0 8px;font-size:0.9rem;}.import-results.svelte-1qfqhib dl:where(.svelte-1qfqhib),\n    .import-results.svelte-1qfqhib dl:where(.svelte-1qfqhib) div:where(.svelte-1qfqhib) {margin:0;}.import-results.svelte-1qfqhib dl:where(.svelte-1qfqhib) div:where(.svelte-1qfqhib) {display:flex;justify-content:space-between;gap:8px;padding-block:3px;font-size:0.8rem;}.import-results.svelte-1qfqhib dt:where(.svelte-1qfqhib) {min-width:0;color:var(--text-muted);}.import-results.svelte-1qfqhib dd:where(.svelte-1qfqhib) {flex:0 0 auto;font-variant-numeric:tabular-nums;}.post-history-import-dialog {max-width:min(760px, calc(100% - 10px));}\n\n    @media (max-width: 680px) {.import-progress-summary.svelte-1qfqhib {grid-template-columns:1fr;}.import-progress-metric.svelte-1qfqhib {flex-direction:row;justify-content:space-between;gap:6px;}.import-progress-number.svelte-1qfqhib {text-align:right;}.import-results.svelte-1qfqhib {grid-template-columns:1fr;}\n    }"
};
function ey(e, t) {
	wa(t, !0), io(e, Ev);
	let n = () => es(b, "$_", r), [r, i] = To(), a = Y(t, "open", 15, !1), o = Y(t, "onOpenChange", 3, void 0), s = Y(t, "onImported", 3, void 0), c = Q(null), l = Q(!1), u = Q(null), d = Q(null), f = Q(0), p = Q(0), m = Q(0), h = Q(po([])), g = Q(0), _ = null, v = null, y = null, x = 0, S = null, C = !1, w = null, ee = Z(() => W(d)?.processedBytes ?? W(f)), T = Z(() => W(d)?.totalBytes ?? W(p)), te = Z(() => W(T) <= 0 ? 0 : Math.min(100, Math.max(0, Math.round(W(ee) / W(T) * 100)))), ne = Z(() => {
		let e = W(h)[0], t = W(h).at(-1);
		if (!e || !t || W(h).length < 3 || t.elapsedMs - e.elapsedMs < 2e3 || W(m) - t.elapsedMs > 1e4 || W(ee) <= 0 || W(T) <= 0 || W(ee) >= W(T) || W(m) <= e.elapsedMs) return null;
		let n = (t.bytes - e.bytes) / (W(m) - e.elapsedMs), r = (W(T) - W(ee)) / n;
		return Number.isFinite(r) && r >= 0 ? r : null;
	}), E = Z(() => W(l) ? W(ne) === null ? n()("postHistory.importRemainingTimeCalculating") : re(W(ne)) : W(u)?.status === "completed" || W(u)?.status === "partial" ? re(0) : n()("postHistory.importRemainingTimeUnavailable"));
	function re(e) {
		let t = Math.max(0, Math.floor(e / 1e3)), n = String(t % 60).padStart(2, "0"), r = Math.floor(t / 60), i = r % 60;
		return r < 60 ? `${i}:${n}` : `${Math.floor(r / 60)}:${String(i).padStart(2, "0")}:${n}`;
	}
	function O() {
		y !== null && $(m, Math.max(0, performance.now() - y), !0);
	}
	function ie() {
		v !== null && (clearInterval(v), v = null), y = null;
	}
	function ae() {
		ie(), $(d, null), $(f, 0), $(p, 0), $(m, 0), $(h, [], !0);
	}
	function oe(e) {
		if (e.result.insertedPostCount + e.result.updatedPostCount + e.result.unchangedPostCount + e.result.insertedDeletionRequestCount + e.result.updatedDeletionRequestCount + e.result.unchangedDeletionRequestCount + e.result.savedPayloadCandidateCount === 0 || (W(h).at(-1)?.elapsedMs ?? -1) >= W(m)) return;
		let t = [...W(h), {
			elapsedMs: W(m),
			bytes: e.processedBytes
		}];
		for (; t.length > 1 && t[1].elapsedMs <= W(m) - 1e4;) t.shift();
		$(h, t, !0);
	}
	function se(e) {
		return `translate: -${100 - e}% 0;`;
	}
	let ce = Z(() => W(l) ? "postHistory.importReading" : W(u) ? W(u).status === "completed" ? "postHistory.importComplete" : W(u).status === "partial" ? W(u).restoredRangeSaveFailed ? "postHistory.importBackupRangeFailed" : "postHistory.importPartial" : W(u).status === "account-changed" ? "postHistory.importAccountChanged" : W(u).status === "cancelled" ? "postHistory.importCancelled" : "postHistory.importFailed" : null);
	function ue() {
		w?.(), w = null, x += 1, _?.abort(), _ = null, $(l, !1), ae(), $(g, 0);
	}
	function de() {
		!W(l) && t.ownerPubkeyHex && W(c)?.click();
	}
	function fe(e) {
		return e ? Array.from(e.types).includes("Files") || e.files.length > 0 : !1;
	}
	function k(e) {
		fe(e.dataTransfer) && (e.preventDefault(), $(g, W(g) + 1));
	}
	function pe(e) {
		e.preventDefault(), fe(e.dataTransfer);
	}
	function A(e) {
		(W(g) !== 0 || fe(e.dataTransfer)) && $(g, Math.max(0, W(g) - 1), !0);
	}
	function j(e) {
		if (e.preventDefault(), !fe(e.dataTransfer)) return;
		$(g, 0);
		let t = e.dataTransfer?.files[0];
		t && M(t);
	}
	async function M(e) {
		if (W(l) || !t.ownerPubkeyHex) return;
		let n = ++x, r = t.ownerPubkeyHex;
		S = r;
		let i = new AbortController();
		_ = i, $(l, !0), $(u, null), $(d, null), $(f, 0), $(p, Number.isFinite(e.size) && e.size > 0 ? e.size : 0, !0), $(h, [], !0), ie(), $(m, 0), y = performance.now(), v = setInterval(O, 1e3);
		let o = uv.acquire();
		w = o;
		try {
			let o = await vv.importFile({
				file: e,
				ownerPubkeyHex: r,
				getCurrentPubkeyHex: t.getCurrentPubkeyHex,
				signal: i.signal,
				onProgress: (e) => {
					n === x && a() && ($(d, {
						result: { ...e.result },
						processedBytes: e.processedBytes,
						totalBytes: e.totalBytes
					}, !0), $(f, e.processedBytes, !0), $(p, e.totalBytes, !0), $(u, { ...e.result }, !0), O(), oe(e));
				}
			});
			if (n !== x || !a() || ($(u, o, !0), t.getCurrentPubkeyHex() !== r || t.ownerPubkeyHex !== r)) return;
			if (o.localRevision !== void 0) try {
				if (await pn(si, r) !== o.localRevision) return;
			} catch {
				return;
			}
			if (n !== x || !a() || t.getCurrentPubkeyHex() !== r) return;
			(o.insertedPostCount + o.updatedPostCount + o.appliedDeletionPostCount > 0 || o.restoredRangeChanged) && await s()?.(o);
		} finally {
			o(), w === o && (w = null), n === x && ($(l, !1), ie(), _ = null);
		}
	}
	async function me(e) {
		let t = e.currentTarget, n = t.files?.[0];
		t.value = "", n && await M(n);
	}
	X(() => {
		W(l) && t.ownerPubkeyHex !== S && ue();
	}), X(() => {
		a() && !C ? ($(u, null), $(l, !1), ae(), $(g, 0), _ = null, W(c) && (W(c).value = "")) : !a() && C && ue(), C = a();
	}), ts(() => {
		w?.(), w = null, x += 1, _?.abort(), ie();
	});
	{
		let r = (e) => {
			var t = J(), r = K(t);
			{
				let e = (e, t) => {
					let r = () => (t?.()).props;
					{
						let t = Z(() => n()("global.close"));
						le(e, mo(r, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return W(t);
							},
							children: (e, t) => {
								var n = yv();
								R(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				I(r, () => Tn, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			R(e, t);
		}, i = Z(() => n()("postHistory.importTitle")), s = Z(() => n()("postHistory.importDescription"));
		xa(e, {
			onOpenChange: function(e) {
				e || ue(), o()?.(e);
			},
			get title() {
				return W(i);
			},
			get description() {
				return W(s);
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
				var i = Tv(), a = K(i), o = q(a), s = U(o, !0), d = H(o, 2), f = U(d, !0);
				z(a);
				var p = H(a, 2);
				yo(p, (e) => $(c, e), () => W(c));
				var h = H(p, 2);
				let _;
				var v = q(h);
				{
					let e = Z(() => W(l) || !t.ownerPubkeyHex), r = Z(() => n()("postHistory.importChooseFile"));
					le(v, {
						className: "post-history-import-file-button",
						variant: "default",
						shape: "rounded",
						get disabled() {
							return W(e);
						},
						get ariaLabel() {
							return W(r);
						},
						onClick: de,
						children: (e, t) => {
							var r = bv(), i = H(K(r), 2), a = U(i, !0);
							G((e) => B(a, e), [() => n()("postHistory.importChooseFile")]), R(e, r);
						},
						$$slots: { default: !0 }
					});
				}
				var y = H(v, 2), b = U(y, !0);
				z(h);
				var x = H(h, 2), S = (e) => {
					var t = Cv(), r = q(t), i = (e) => {
						var t = xv();
						let r;
						var i = U(t, !0);
						G((e) => {
							r = eo(t, 1, "import-progress-status svelte-1qfqhib", null, r, { "import-progress-status-error": W(u)?.status === "failed" }), B(i, e);
						}, [() => n()(W(ce))]), R(e, t);
					};
					V(r, (e) => {
						W(ce) && e(i);
					});
					var a = H(r, 2), o = q(a), s = q(o), c = U(s, !0), l = H(s, 2), d = U(l);
					z(o);
					var f = H(o, 2), p = q(f), h = U(p, !0), g = H(p, 2), _ = U(g, !0);
					z(f);
					var v = H(f, 2), y = q(v), b = U(y, !0), x = H(y, 2), S = U(x, !0);
					z(v), z(a);
					var C = H(a, 2);
					{
						let e = Z(() => n()("postHistory.importProgressBarLabel")), t = Z(() => `${W(te)}%`);
						I(C, () => D, (n, r) => {
							r(n, {
								get value() {
									return W(te);
								},
								max: 100,
								get "aria-label"() {
									return W(e);
								},
								get "aria-valuetext"() {
									return W(t);
								},
								class: "import-progress-root",
								children: (e, t) => {
									var n = Sv();
									G((e) => to(n, e), [() => se(W(te))]), R(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					z(t), G((e, n, r, i, a) => {
						ns(t, "aria-label", e), B(c, n), B(d, `${W(te) ?? ""}%`), B(h, r), B(_, i), B(b, a), B(S, W(E));
					}, [
						() => n()("postHistory.importProgress"),
						() => n()("postHistory.importProgress"),
						() => n()("postHistory.importElapsedTime"),
						() => re(W(m)),
						() => n()("postHistory.importEstimatedRemainingTime")
					]), R(e, t);
				};
				V(x, (e) => {
					(W(l) || W(u)) && e(S);
				});
				var C = H(x, 2), w = (e) => {
					var t = wv(), r = q(t), i = q(r), a = U(i, !0), o = H(i, 2), s = q(o), c = q(s), l = U(c, !0), d = H(c), f = U(d, !0);
					z(s);
					var p = H(s, 2), m = q(p), h = U(m, !0), g = H(m), _ = U(g, !0);
					z(p);
					var v = H(p, 2), y = q(v), b = U(y, !0), x = H(y), S = U(x, !0);
					z(v);
					var C = H(v, 2), w = q(C), ee = U(w, !0), T = H(w), te = U(T, !0);
					z(C);
					var ne = H(C, 2), E = q(ne), D = U(E, !0), re = H(E), O = U(re, !0);
					z(ne);
					var ie = H(ne, 2), ae = q(ie), oe = U(ae, !0), se = H(ae), ce = U(se, !0);
					z(ie);
					var le = H(ie, 2), ue = q(le), de = U(ue, !0), fe = H(ue), k = U(fe, !0);
					z(le), z(o), z(r);
					var pe = H(r, 2), A = q(pe), j = U(A, !0), M = H(A, 2), me = q(M), he = q(me), N = U(he, !0), ge = H(he), _e = U(ge, !0);
					z(me);
					var P = H(me, 2), F = q(P), ve = U(F, !0), ye = H(F), be = U(ye, !0);
					z(P);
					var xe = H(P, 2), Se = q(xe), Ce = U(Se, !0), we = H(Se), Te = U(we, !0);
					z(xe);
					var Ee = H(xe, 2), et = q(Ee), tt = U(et, !0), nt = H(et), rt = U(nt, !0);
					z(Ee);
					var it = H(Ee, 2), at = q(it), ot = U(at, !0), st = H(at), ct = U(st, !0);
					z(it);
					var lt = H(it, 2), ut = q(lt), dt = U(ut, !0), ft = H(ut), pt = U(ft, !0);
					z(lt), z(M), z(pe);
					var mt = H(pe, 2), ht = q(mt), gt = U(ht, !0), _t = H(ht, 2), vt = q(_t), yt = q(vt), bt = U(yt, !0), xt = H(yt), St = U(xt, !0);
					z(vt);
					var Ct = H(vt, 2), wt = q(Ct), Tt = U(wt, !0), Et = H(wt), en = U(Et, !0);
					z(Ct);
					var tn = H(Ct, 2), nn = q(tn), rn = U(nn, !0), an = H(nn), on = U(an, !0);
					z(tn);
					var sn = H(tn, 2), cn = q(sn), ln = U(cn, !0), un = H(cn), dn = U(un, !0);
					z(sn);
					var fn = H(sn, 2), pn = q(fn), mn = U(pn, !0), hn = H(pn), gn = U(hn, !0);
					z(fn);
					var _n = H(fn, 2), vn = q(_n), yn = U(vn, !0), bn = H(vn), xn = U(bn, !0);
					z(_n);
					var Sn = H(_n, 2), Cn = q(Sn), wn = U(Cn, !0), Tn = H(Cn), En = U(Tn, !0);
					z(Sn), z(_t), z(mt), z(t), G((e, t, n, r, i, o, s, c, d, p, m, g, v, y, x, C, w, T, ne, E, re, ie, ae) => {
						B(a, e), B(l, t), B(f, W(u).nonEmptyLineCount), B(h, n), B(_, W(u).fileDuplicateCount), B(b, r), B(S, W(u).otherAccountCount), B(ee, i), B(te, W(u).unsupportedKindCount), B(D, o), B(O, W(u).invalidJsonCount), B(oe, s), B(ce, W(u).invalidStructureCount), B(de, c), B(k, W(u).invalidIdOrSignatureCount), B(j, d), B(N, p), B(_e, W(u).uniquePostEventCount), B(ve, m), B(be, W(u).insertedPostCount), B(Ce, g), B(Te, W(u).updatedPostCount), B(tt, v), B(rt, W(u).unchangedPostCount), B(ot, y), B(ct, W(u).failedPostEventCount), B(dt, x), B(pt, W(u).appliedDeletionPostCount), B(gt, C), B(bt, w), B(St, W(u).uniqueDeletionEventCount), B(Tt, T), B(en, W(u).validDeletionETagCount), B(rn, ne), B(on, W(u).insertedDeletionRequestCount), B(ln, E), B(dn, W(u).updatedDeletionRequestCount), B(mn, re), B(gn, W(u).unchangedDeletionRequestCount), B(yn, ie), B(xn, W(u).unsupportedDeletionEventCount), B(wn, ae), B(En, W(u).failedDeletionEventCount);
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
					]), R(e, t);
				};
				V(C, (e) => {
					W(u) && e(w);
				}), G((e, t, n, r) => {
					B(s, e), B(f, t), ns(p, "aria-label", n), _ = eo(h, 1, "import-drop-zone svelte-1qfqhib", null, _, { "import-drop-zone-active": W(g) > 0 }), B(b, r);
				}, [
					() => n()("postHistory.importTitle"),
					() => n()("postHistory.importDescription"),
					() => n()("postHistory.importChooseFile"),
					() => W(g) > 0 ? n()("postHistory.importDropActive") : n()("postHistory.importDropHint")
				]), Sa("change", p, me), vo("dragenter", h, k), vo("dragover", h, pe), vo("dragleave", h, A), vo("drop", h, j), R(e, i);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	Co(), i();
}
so(["change"]);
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
	pageTimeoutMs: pt,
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
		}, r = t(), i = Math.max(0, Math.floor(r / 1e3)), a = sn(e.relayConfig), o = Et(e.relayConfig), c = [...ut], l = new AbortController(), u = /* @__PURE__ */ new Set(), d = null, f = !1, p = !1, m = !1, h = 0, g = a.map((e) => ({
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
			let t = e.getCurrentScope(), n = t.ownerPubkeyHex === e.ownerPubkeyHex && t.rxNostr === e.rxNostr && Et(t.relayConfig) === o;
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
					let a = await (this.deps.createScope ?? de)({
						ownerPubkeyHex: e.ownerPubkeyHex,
						rxNostr: e.rxNostr,
						relayConfig: e.relayConfig,
						kinds: c,
						getRelayConfig: () => e.getCurrentScope().relayConfig,
						isActive: b
					});
					h = a.expectedRevision;
					let o = this.deps.persistBatch ?? k, x = this.deps.fetchRelayPage ?? ee.fetchRelayPage.bind(ee), w = async (e, t, n) => {
						if (!b() || f) return;
						let r = await o(e, t, n, a);
						r.applied === !1 ? !d && !f && y(!0) : (p = !0, _.insertedCount += r.insertedCount, _.updatedCount += r.updatedCount, v());
					}, T = (e, t) => w(e.events, e.fetchedAt, t), te = async () => {
						let e = await o([], t(), [], a);
						return e.applied === !1 && !d && !f && y(!0), b() && e.applied !== !1;
					}, ne = async () => {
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
					}, E, D = async (a) => {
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
							let r = await (E ??= ne());
							if (!r || !b() || p() <= 0 || !await te()) return !1;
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
							if (!s || !b() || !await te()) return !1;
							let u = wi.get(a.relayUrl)?.limitation?.max_limit, d = u && Number.isSafeInteger(u) && u > 0 ? Math.min(iy, u) : iy;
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
										let f = u.page?.hints.includes("more") === !0, m = !f && u.page?.hints.includes("finish") === !0, h = !f && u.rawCount === 0, g = u.oldestCreatedAt, _ = se({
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
					}, re = 0;
					await Promise.all(Array.from({ length: Math.min(n.concurrency, g.length) }, async () => {
						for (; re < g.length && b() && !f;) await D(g[re++]);
					})), a.isActive() || d || f || y(!0), !d && !f && await te();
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
}({ loadNegentropy: () => import("./postHistoryFullScanNegentropy-BBc5kO30.js") }), cy = L("<span class=\"close-icon svg-icon svelte-3dbqmx\" aria-hidden=\"true\"></span>"), ly = L("<!> <!>", 1), uy = L("<div class=\"scan-status svelte-3dbqmx\" role=\"status\"><!> <span> </span></div>"), dy = L("<div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div>"), fy = L("<div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <!>", 1), py = L("<div class=\"scan-relay-ambiguity-popover svelte-3dbqmx\"><h3 class=\"svelte-3dbqmx\"> </h3> <p class=\"svelte-3dbqmx\"> </p> <p class=\"svelte-3dbqmx\"> </p> <p class=\"svelte-3dbqmx\"> </p></div>"), my = L("<span class=\"scan-relay-reason svelte-3dbqmx\"> </span>"), hy = L("<tr class=\"scan-relay-row svelte-3dbqmx\"><td class=\"svelte-3dbqmx\"><span class=\"scan-relay-host svelte-3dbqmx\"> </span></td><td class=\"scan-relay-state svelte-3dbqmx\"><div class=\"scan-relay-state-line svelte-3dbqmx\"><span class=\"svelte-3dbqmx\"> </span> <!></div> <!></td><td class=\"scan-relay-count svelte-3dbqmx\"> </td></tr>"), gy = L("<div class=\"scan-results svelte-3dbqmx\"><section class=\"svelte-3dbqmx\"><h3 class=\"svelte-3dbqmx\"> </h3> <dl class=\"svelte-3dbqmx\"><div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div></dl></section> <section class=\"svelte-3dbqmx\"><h3 class=\"svelte-3dbqmx\"> </h3> <dl class=\"svelte-3dbqmx\"><div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <div class=\"svelte-3dbqmx\"><dt class=\"svelte-3dbqmx\"> </dt><dd class=\"svelte-3dbqmx\"> </dd></div> <!></dl></section></div> <section class=\"scan-relays svelte-3dbqmx\"><table class=\"svelte-3dbqmx\"><caption class=\"svelte-3dbqmx\"> </caption><thead><tr><th scope=\"col\" class=\"svelte-3dbqmx\"> </th><th scope=\"col\" class=\"svelte-3dbqmx\"> </th><th scope=\"col\" class=\"svelte-3dbqmx\"> </th></tr></thead><tbody></tbody></table></section>", 1), _y = L("<div class=\"scan-heading svelte-3dbqmx\"><h2 class=\"svelte-3dbqmx\"> </h2> <p class=\"svelte-3dbqmx\"> </p></div> <div class=\"scan-actions svelte-3dbqmx\"><!></div> <!> <!>", 1), vy = {
	hash: "svelte-3dbqmx",
	code: ".scan-heading.svelte-3dbqmx, .scan-status.svelte-3dbqmx, .scan-results.svelte-3dbqmx {width:100%;}.scan-heading.svelte-3dbqmx {text-align:center;}.scan-heading.svelte-3dbqmx h2:where(.svelte-3dbqmx), .scan-heading.svelte-3dbqmx p:where(.svelte-3dbqmx) {margin:0;}.scan-heading.svelte-3dbqmx h2:where(.svelte-3dbqmx) {font-size:1.25rem;}.scan-heading.svelte-3dbqmx p:where(.svelte-3dbqmx) {margin-top:16px;font-size:0.88rem;line-height:1.5;white-space:pre-line;}.scan-actions.svelte-3dbqmx {box-sizing:border-box;display:flex;flex:0 0 50px;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;height:50px;margin-top:16px;}.scan-status.svelte-3dbqmx {display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;font-size:0.9rem;}.post-history-full-scan-dialog .scan-action {box-sizing:border-box;min-width:50px;min-height:50px;padding:8px 12px;}.post-history-full-scan-dialog .scan-close-action {box-sizing:border-box;min-width:50px;min-height:50px;}.post-history-full-scan-dialog .scan-status .loading-placeholder {width:auto;flex:0 0 auto;justify-content:flex-start;}.close-icon.svelte-3dbqmx {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.scan-results.svelte-3dbqmx {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:8px;margin-top:12px;}.scan-results.svelte-3dbqmx section:where(.svelte-3dbqmx) {min-width:0;padding:10px;border:1px solid var(--border-hr);border-radius:var(--radius);}.scan-results.svelte-3dbqmx h3:where(.svelte-3dbqmx) {margin:0 0 8px;font-size:0.9rem;}.scan-results.svelte-3dbqmx dl:where(.svelte-3dbqmx), .scan-results.svelte-3dbqmx dl:where(.svelte-3dbqmx) div:where(.svelte-3dbqmx) {margin:0;}.scan-results.svelte-3dbqmx dl:where(.svelte-3dbqmx) div:where(.svelte-3dbqmx) {display:flex;justify-content:space-between;gap:8px;padding-block:3px;font-size:0.8rem;}.scan-results.svelte-3dbqmx dt:where(.svelte-3dbqmx) {min-width:0;color:var(--text-muted);overflow-wrap:anywhere;}.scan-results.svelte-3dbqmx dd:where(.svelte-3dbqmx) {margin:0;flex:0 0 auto;font-variant-numeric:tabular-nums;}.scan-relays.svelte-3dbqmx {width:100%;min-width:0;box-sizing:border-box;margin-top:12px;padding:10px;border:1px solid var(--border-hr);border-radius:var(--radius);}.scan-relays.svelte-3dbqmx table:where(.svelte-3dbqmx) {width:100%;table-layout:fixed;border-collapse:collapse;font-size:0.8rem;}.scan-relays.svelte-3dbqmx caption:where(.svelte-3dbqmx) {margin-bottom:8px;text-align:left;font-size:0.9rem;font-weight:600;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx), .scan-relays.svelte-3dbqmx td:where(.svelte-3dbqmx) {padding:0 4px;text-align:left;overflow-wrap:anywhere;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx) {color:var(--text-muted);font-weight:500;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx):first-child {width:45%;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx):nth-child(2) {width:28%;}.scan-relays.svelte-3dbqmx th:where(.svelte-3dbqmx):last-child, .scan-relays.svelte-3dbqmx td:where(.svelte-3dbqmx):last-child {text-align:right;}.scan-relay-row.svelte-3dbqmx {border-top:1px solid var(--border-hr);}.scan-relay-host.svelte-3dbqmx {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.scan-relay-state-line.svelte-3dbqmx {display:flex;align-items:center;flex-wrap:wrap;gap:2px;min-width:0;min-height:44px;box-sizing:border-box;}.scan-relay-state-line.svelte-3dbqmx > span:where(.svelte-3dbqmx) {min-width:0;overflow-wrap:anywhere;}.scan-relay-count.svelte-3dbqmx {font-variant-numeric:tabular-nums;}.scan-relay-reason.svelte-3dbqmx {display:block;margin-top:4px;color:var(--text-muted);font-size:0.75rem;}.popover-content:has(.scan-relay-ambiguity-popover) {box-sizing:border-box;inline-size:min(320px, calc(100vw - 24px));max-inline-size:calc(100vw - 24px);max-block-size:min(var(--bits-popover-content-available-height, calc(100vh - 24px)), calc(100vh - 24px));overflow:auto;}.scan-relay-ambiguity-popover.svelte-3dbqmx {overflow-wrap:anywhere;}.scan-relay-ambiguity-popover.svelte-3dbqmx h3:where(.svelte-3dbqmx) {margin:0 0 8px;font-size:1rem;}.scan-relay-ambiguity-popover.svelte-3dbqmx p:where(.svelte-3dbqmx) {margin:0 0 8px;}.scan-relay-ambiguity-popover.svelte-3dbqmx p:where(.svelte-3dbqmx):last-child {margin-bottom:0;}.post-history-full-scan-dialog {max-width:min(760px, calc(100% - 10px));}\n    @media (max-width: 680px) {.scan-results.svelte-3dbqmx {grid-template-columns:1fr;} }"
};
function yy(e, t) {
	wa(t, !0), io(e, vy);
	let n = () => es(b, "$_", r), [r, i] = To(), a = Y(t, "open", 15), o = Z(() => t.result ?? t.progress), s = Z(() => t.running ? `postHistory.fullScanPhase.${t.progress?.phase ?? "fetching"}` : t.result ? `postHistory.fullScanStatus.${t.result.status}` : null), c = Z(() => {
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
			var t = J(), r = K(t);
			{
				let e = (e, t) => {
					let r = () => (t?.()).props;
					{
						let t = Z(() => n()("global.close"));
						le(e, mo(r, {
							className: "modal-close scan-close-action",
							shape: "square",
							get ariaLabel() {
								return W(t);
							},
							children: (e, t) => {
								var n = cy();
								R(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				I(r, () => Tn, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			R(e, t);
		}, i = Z(() => n()("postHistory.fullScanTitle")), d = Z(() => n()("postHistory.fullScanDescription"));
		xa(e, {
			get onOpenChange() {
				return t.onOpenChange;
			},
			get title() {
				return W(i);
			},
			get description() {
				return W(d);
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
				var i = _y(), a = K(i), d = q(a), f = U(d, !0), p = H(d, 2), m = U(p, !0);
				z(a);
				var h = H(a, 2), g = q(h), _ = (e) => {
					var r = ly(), i = K(r), a = (e) => {
						{
							let r = Z(() => !t.canStart);
							le(e, {
								variant: "primary",
								shape: "square",
								className: "scan-action",
								get disabled() {
									return W(r);
								},
								get onClick() {
									return t.onStart;
								},
								children: (e, t) => {
									ao();
									var r = fo();
									G((e) => B(r, e), [() => n()("postHistory.fullScanStart")]), R(e, r);
								},
								$$slots: { default: !0 }
							});
						}
					};
					V(i, (e) => {
						t.running || e(a);
					});
					var o = H(i, 2), s = (e) => {
						le(e, {
							variant: "default",
							shape: "square",
							className: "scan-action",
							get onClick() {
								return t.onCancel;
							},
							children: (e, t) => {
								ao();
								var r = fo();
								G((e) => B(r, e), [() => n()("postHistory.fullScanCancel")]), R(e, r);
							},
							$$slots: { default: !0 }
						});
					};
					V(o, (e) => {
						t.running && e(s);
					}), R(e, r);
				};
				V(g, (e) => {
					t.result || e(_);
				}), z(h);
				var v = H(h, 2), y = (e) => {
					var r = uy(), i = q(r), a = (e) => {
						ui(e, {
							showLoader: !0,
							loaderSize: 20
						});
					};
					V(i, (e) => {
						t.running && e(a);
					});
					var o = H(i, 2), c = U(o, !0);
					z(r), G((e) => B(c, e), [() => n()(W(s))]), R(e, r);
				};
				V(v, (e) => {
					W(s) && e(y);
				});
				var b = H(v, 2), x = (e) => {
					var r = gy(), i = K(r), a = q(i), s = q(a), d = U(s, !0), f = H(s, 2), p = q(f), m = q(p), h = U(m, !0), g = H(m), _ = U(g);
					z(p);
					var v = H(p, 2), y = q(v), b = U(y, !0), x = H(y), S = U(x, !0);
					z(v);
					var C = H(v, 2), w = q(C), ee = U(w, !0), T = H(w), te = U(T, !0);
					z(C), z(f), z(a);
					var ne = H(a, 2), E = q(ne), D = U(E, !0), re = H(E, 2), O = q(re), ie = q(O), ae = U(ie, !0), oe = H(ie), se = U(oe, !0);
					z(O);
					var ce = H(O, 2), le = q(ce), ue = U(le, !0), de = H(le), fe = U(de, !0);
					z(ce);
					var k = H(ce, 2), pe = (e) => {
						var r = fy(), i = K(r), a = q(i), o = U(a, !0), s = H(a), l = U(s, !0);
						z(i);
						var u = H(i, 2), d = q(u), f = U(d, !0), p = H(d), m = U(p, !0);
						z(u);
						var h = H(u, 2);
						co(h, 17, () => W(c), ([e, t]) => e, (e, t) => {
							var r = Z(() => lo(W(t), 2));
							let i = () => W(r)[0], a = () => W(r)[1];
							var o = dy(), s = q(o), c = U(s, !0), l = H(s), u = U(l, !0);
							z(o), G((e) => {
								B(c, e), B(u, a());
							}, [() => n()(`postHistory.fullScanIssue.${i()}`)]), R(e, o);
						}), G((e, t, n, r) => {
							B(o, e), B(l, t), B(f, n), B(m, r);
						}, [
							() => n()("postHistory.fullScanCompletedRelays"),
							() => t.result.relays.filter((e) => e.status === "completed").length,
							() => n()("postHistory.fullScanIncompleteRelays"),
							() => t.result.relays.filter((e) => e.status !== "completed").length
						]), R(e, r);
					};
					V(k, (e) => {
						t.result && e(pe);
					}), z(re), z(ne), z(i);
					var A = H(i, 2), j = q(A), M = q(j), me = U(M, !0), he = H(M), N = q(he), ge = q(N), _e = U(ge, !0), P = H(ge), F = U(P, !0), ve = H(P), ye = U(ve, !0);
					z(N), z(he);
					var be = H(he);
					co(be, 21, () => W(o).relays, (e) => e.relayUrl, (e, t) => {
						let r = Z(() => u(W(t))), i = Z(() => W(t).status === "completed" && ny(W(t)));
						var a = hy(), o = q(a), s = q(o), c = U(s, !0);
						z(o);
						var d = H(o), f = q(d), p = q(f), m = U(p, !0), h = H(p, 2), g = (e) => {
							{
								let t = Z(() => n()("postHistory.fullScanAmbiguityInfo.label"));
								Cc(e, {
									side: "top",
									sideOffset: 4,
									get ariaLabel() {
										return W(t);
									},
									children: (e, t) => {
										var r = py(), i = q(r), a = U(i, !0), o = H(i, 2), s = U(o, !0), c = H(o, 2), l = U(c, !0), u = H(c, 2), d = U(u, !0);
										z(r), G((e, t, n, r) => {
											B(a, e), B(s, t), B(l, n), B(d, r);
										}, [
											() => n()("postHistory.fullScanAmbiguityInfo.title"),
											() => n()("postHistory.fullScanAmbiguityInfo.bodyCompletion"),
											() => n()("postHistory.fullScanAmbiguityInfo.bodyEose"),
											() => n()("postHistory.fullScanAmbiguityInfo.bodyStatus")
										]), R(e, r);
									},
									$$slots: { default: !0 }
								});
							}
						};
						V(h, (e) => {
							W(i) && e(g);
						}), z(f);
						var _ = H(f, 2), v = (e) => {
							var t = my(), i = U(t, !0);
							G((e) => B(i, e), [() => n()(`postHistory.fullScanIssue.${W(r)}`)]), R(e, t);
						};
						V(_, (e) => {
							W(r) && e(v);
						}), z(d);
						var y = H(d), b = U(y, !0);
						z(a), G((e, n) => {
							ns(a, "data-relay-url", W(t).relayUrl), ns(s, "title", W(t).relayUrl), B(c, e), B(m, n), B(b, W(t).receivedCount);
						}, [() => function(e) {
							try {
								return new URL(e).host;
							} catch {
								return e;
							}
						}(W(t).relayUrl), () => n()(`postHistory.fullScanRelayStatus.${l(W(t))}`)]), R(e, a);
					}), z(be), z(j), z(A), G((e, t, n, r, i, a, s, c, l, u, f, p) => {
						B(d, e), B(h, t), B(_, `${W(o).finishedRelayCount ?? ""} / ${W(o).targetRelayCount ?? ""}`), B(b, n), B(S, W(o).receivedCount), B(ee, r), B(te, i), B(D, a), B(ae, s), B(se, W(o).insertedCount), B(ue, c), B(fe, W(o).updatedCount), B(me, l), B(_e, u), B(F, f), B(ye, p);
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
					]), R(e, r);
				};
				V(b, (e) => {
					W(o) && e(x);
				}), G((e, t) => {
					B(f, e), B(m, t);
				}, [() => n()("postHistory.fullScanTitle"), () => n()("postHistory.fullScanDescription")]), R(e, i);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	Co(), i();
}
function by(e) {
	let t = po({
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
		return !!r && r.ownerPubkeyHex === t.ownerPubkeyHex && r.rxNostr === t.rxNostr && i === Et(t.relayConfig);
	};
	return X(() => {
		let a = e.getShow(), o = e.getScope(), s = Et(o.relayConfig);
		Eo(() => {
			n && r && (o.ownerPubkeyHex !== r.ownerPubkeyHex || o.rxNostr !== r.rxNostr || s !== i) && u(!0), !a && n ? c() : a || (t.open = !1);
		});
	}), ts(() => {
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
			r = c, i = Et(c.relayConfig), t.running = !0, t.result = null, t.progress = null, t.elapsedMs = 0;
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
var xy = L("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div>"), Sy = L("<span class=\"post-history-date-picker-nav-icon post-history-date-picker-nav-icon-left svg-icon\" aria-hidden=\"true\"></span>"), Cy = L("<span class=\"post-history-date-picker-nav-icon post-history-date-picker-nav-icon-right svg-icon\" aria-hidden=\"true\"></span>"), wy = L("<button type=\"button\" class=\"post-history-date-picker-year-nav\" aria-label=\"Previous year\"><span class=\"post-history-date-picker-year-nav-icon post-history-date-picker-year-nav-icon-left svg-icon\" aria-hidden=\"true\"></span></button> <!> <!> <!> <button type=\"button\" class=\"post-history-date-picker-year-nav\" aria-label=\"Next year\"><span class=\"post-history-date-picker-year-nav-icon post-history-date-picker-year-nav-icon-right svg-icon\" aria-hidden=\"true\"></span></button>", 1), Ty = L("<!> <!>", 1), Ey = L("<!> <!> <!>", 1), e2 = L("<div class=\"jump-icon svg-icon svelte-jfmj5a\" aria-hidden=\"true\"></div>"), t2 = L("<div class=\"xmark-icon svg-icon svelte-jfmj5a\" aria-hidden=\"true\"></div>"), n2 = L("<div class=\"post-history-utility-panel svelte-jfmj5a\"><div class=\"post-history-utility-label svelte-jfmj5a\" id=\"post-history-jump-date-label\"> </div> <div class=\"post-history-utility-controls svelte-jfmj5a\"><!> <!> <!></div></div>"), r2 = {
	hash: "svelte-jfmj5a",
	code: ".post-history-utility-panel.svelte-jfmj5a {display:flex;flex-direction:column;padding:6px 16px 6px;border-bottom:1px solid var(--border-hr);gap:2px;}.post-history-utility-label.svelte-jfmj5a {color:var(--text-muted);font-size:0.82rem;}.post-history-utility-controls.svelte-jfmj5a {display:flex;flex-wrap:wrap;gap:4px;align-items:center;}.post-history-date-picker-input {display:inline-flex;align-items:stretch;gap:2px;min-width:0;padding:6px;height:40px;border:1px solid var(--border-hr);background:var(--background);color:var(--text);font:inherit;}.post-history-date-picker-segment {display:inline-flex;align-items:center;justify-content:center;min-width:1ch;height:auto;color:var(--text-muted);&[role=\"spinbutton\"] {min-width:3ch;}&[data-segment=\"year\"] {min-width:5ch;}}.post-history-date-picker-trigger {flex:0 0 auto;min-width:40px;min-height:40px;padding:0;}.post-history-date-picker-trigger .svg-icon {mask-image:var(--ehagaki-icon-63616c656e6461725f746f6461795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:24px;height:24px;}.post-history-date-picker-content {z-index:110;background-color:var(--dialog-bg2);border:1px solid var(--border-soft);border-radius:var(--radius);padding:8px;}.post-history-date-picker-calendar {display:flex;flex-direction:column;gap:6px;}.post-history-date-picker-header {display:flex;align-items:center;justify-content:space-between;gap:8px;}.post-history-date-picker-heading {flex:1 1 auto;text-align:center;font-size:0.9rem;font-weight:600;}.post-history-date-picker-nav,\n    .post-history-date-picker-year-nav {display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border:1px solid var(--border-soft);border-radius:var(--radius);background-color:var(--btn-bg2);color:var(--text);}.post-history-date-picker-nav-icon,\n    .post-history-date-picker-year-nav-icon {width:24px;height:24px;background-color:currentColor;}.post-history-date-picker-nav-icon-left {margin-inline-end:1px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-nav-icon-right {margin-inline-start:1px;mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-year-nav-icon-left {mask-image:var(--ehagaki-icon-6b6579626f6172645f646f75626c655f6172726f775f6c6566745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-year-nav-icon-right {mask-image:var(--ehagaki-icon-6b6579626f6172645f646f75626c655f6172726f775f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-date-picker-grid {border-collapse:separate;border-spacing:2px;}.post-history-date-picker-weekday {color:var(--text-muted);font-size:0.74rem;font-weight:500;text-align:center;}.post-history-date-picker-day {display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:var(--radius);font-size:0.86rem;}.post-history-date-picker-day[data-selected] {background:color-mix(in srgb, var(--theme), white 10%);color:white;}.post-history-date-picker-day[data-disabled] {opacity:0.45;}.post-history-utility-button {height:auto;min-height:40px;white-space:nowrap;}.post-history-utility-button.post-history-utility-submit-button,\n    .post-history-utility-button.post-history-utility-close-button {min-width:70px;min-height:40px;}.jump-icon.svelte-jfmj5a {mask-image:var(--ehagaki-icon-6b6579626f6172645f7461625f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-utility-close-button .xmark-icon.svelte-jfmj5a {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function i2(e, t) {
	wa(t, !0), io(e, r2);
	let n = () => es(b, "$_", i), r = () => es(ie, "$locale", i), [i, a] = To(), o = Y(t, "value", 15), s = Y(t, "placeholder", 15), c = Y(t, "open", 15), l = Y(t, "loading", 3, !1), u = is().overlayTarget, d = Q(null), f = wr(() => W(d));
	function p(e) {
		let t = s() ?? o();
		t && e !== 0 && s(t.add({ years: e }));
	}
	var m = n2();
	vo("pointerdown", bo, function(...e) {
		f.rememberPressedTarget?.apply(this, e);
	}, !0);
	var h = q(m), g = U(h, !0), _ = H(h, 2), v = q(_);
	{
		let e = Z(() => r() ?? void 0), t = Z(() => n()("postHistory.jumpToDateLabel"));
		I(v, () => d1, (r, i) => {
			i(r, {
				get locale() {
					return W(e);
				},
				get calendarLabel() {
					return W(t);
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
					var r = Ey(), i = K(r);
					{
						let e = (e, t) => {
							let n = () => (t?.()).segments;
							var r = J(), i = K(r);
							co(i, 19, n, (e, t) => `${e.part}-${t}`, (e, t) => {
								var n = J(), r = K(n);
								I(r, () => c1, (e, n) => {
									n(e, {
										class: "post-history-date-picker-segment",
										get part() {
											return W(t).part;
										},
										children: (e, n) => {
											ao();
											var r = fo();
											G(() => B(r, W(t).value)), R(e, r);
										},
										$$slots: { default: !0 }
									});
								}), R(e, n);
							}), R(e, r);
						};
						I(i, () => a1, (t, n) => {
							n(t, {
								"aria-labelledby": "post-history-jump-date-label",
								class: "post-history-date-picker-input",
								children: e,
								$$slots: { default: !0 }
							});
						});
					}
					var a = H(i, 2);
					{
						let e = Z(() => n()("postHistory.jumpToDate"));
						I(a, () => v1, (t, n) => {
							n(t, {
								class: "post-history-date-picker-trigger",
								get "aria-label"() {
									return W(e);
								},
								get ref() {
									return W(d);
								},
								set ref(e) {
									$(d, e, !0);
								},
								children: (e, t) => {
									var n = xy();
									R(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var o = H(a, 2);
					I(o, () => ia, (e, t) => {
						t(e, {
							get to() {
								return u;
							},
							children: (e, t) => {
								var n = J(), r = K(n);
								I(r, () => g1, (e, t) => {
									t(e, {
										sideOffset: 8,
										class: "post-history-date-picker-content",
										get onInteractOutside() {
											return f.ignoreTriggerPress;
										},
										children: (e, t) => {
											var n = J(), r = K(n);
											{
												let e = (e, t) => {
													let n = () => (t?.()).months, r = () => (t?.()).weekdays;
													var i = Ty(), a = K(i);
													I(a, () => Cg, (e, t) => {
														t(e, {
															class: "post-history-date-picker-header",
															children: (e, t) => {
																var n = wy(), r = K(n), i = H(r, 2);
																I(i, () => a_, (e, t) => {
																	t(e, {
																		class: "post-history-date-picker-nav",
																		"aria-label": "Previous month",
																		children: (e, t) => {
																			var n = Sy();
																			R(e, n);
																		},
																		$$slots: { default: !0 }
																	});
																});
																var a = H(i, 2);
																I(a, () => Eg, (e, t) => {
																	t(e, { class: "post-history-date-picker-heading" });
																});
																var o = H(a, 2);
																I(o, () => n_, (e, t) => {
																	t(e, {
																		class: "post-history-date-picker-nav",
																		"aria-label": "Next month",
																		children: (e, t) => {
																			var n = Cy();
																			R(e, n);
																		},
																		$$slots: { default: !0 }
																	});
																});
																var s = H(o, 2);
																Sa("click", r, () => p(-1)), Sa("click", s, () => p(1)), R(e, n);
															},
															$$slots: { default: !0 }
														});
													});
													var o = H(a, 2);
													co(o, 19, n, (e, t) => `${e.value.toString()}-${t}`, (e, t) => {
														var n = J(), i = K(n);
														I(i, () => ag, (e, n) => {
															n(e, {
																class: "post-history-date-picker-grid",
																children: (e, n) => {
																	var i = Ty(), a = K(i);
																	I(a, () => mg, (e, t) => {
																		t(e, {
																			children: (e, t) => {
																				var n = J(), i = K(n);
																				I(i, () => bg, (e, t) => {
																					t(e, {
																						children: (e, t) => {
																							var n = J(), i = K(n);
																							co(i, 19, r, (e, t) => `${e}-${t}`, (e, t) => {
																								var n = J(), r = K(n);
																								I(r, () => _g, (e, n) => {
																									n(e, {
																										class: "post-history-date-picker-weekday",
																										children: (e, n) => {
																											ao();
																											var r = fo();
																											G(() => B(r, W(t))), R(e, r);
																										},
																										$$slots: { default: !0 }
																									});
																								}), R(e, n);
																							}), R(e, n);
																						},
																						$$slots: { default: !0 }
																					});
																				}), R(e, n);
																			},
																			$$slots: { default: !0 }
																		});
																	});
																	var o = H(a, 2);
																	I(o, () => cg, (e, n) => {
																		n(e, {
																			children: (e, n) => {
																				var r = J(), i = K(r);
																				co(i, 19, () => W(t).weeks, (e, n) => `${W(t).value.toString()}-week-${n}`, (e, n) => {
																					var r = J(), i = K(r);
																					I(i, () => bg, (e, r) => {
																						r(e, {
																							children: (e, r) => {
																								var i = J(), a = K(i);
																								co(a, 19, () => W(n), (e, t) => `${e.toString()}-${t}`, (e, n) => {
																									var r = J(), i = K(r);
																									I(i, () => dg, (e, r) => {
																										r(e, {
																											get date() {
																												return W(n);
																											},
																											get month() {
																												return W(t).value;
																											},
																											children: (e, t) => {
																												var r = J(), i = K(r);
																												I(i, () => ng, (e, t) => {
																													t(e, {
																														class: "post-history-date-picker-day",
																														children: (e, t) => {
																															ao();
																															var r = fo();
																															G(() => B(r, W(n).day)), R(e, r);
																														},
																														$$slots: { default: !0 }
																													});
																												}), R(e, r);
																											},
																											$$slots: { default: !0 }
																										});
																									}), R(e, r);
																								}), R(e, i);
																							},
																							$$slots: { default: !0 }
																						});
																					}), R(e, r);
																				}), R(e, r);
																			},
																			$$slots: { default: !0 }
																		});
																	}), R(e, i);
																},
																$$slots: { default: !0 }
															});
														}), R(e, n);
													}), R(e, i);
												};
												I(r, () => m1, (t, n) => {
													n(t, {
														class: "post-history-date-picker-calendar",
														children: e,
														$$slots: { default: !0 }
													});
												});
											}
											R(e, n);
										},
										$$slots: { default: !0 }
									});
								}), R(e, n);
							},
							$$slots: { default: !0 }
						});
					}), R(e, r);
				},
				$$slots: { default: !0 }
			});
		});
	}
	var y = H(v, 2);
	{
		let e = Z(() => n()("postHistory.jumpToDateSubmit")), r = Z(() => `post-history-utility-button post-history-utility-submit-button${l() ? " loading" : ""}`);
		le(y, {
			type: "button",
			variant: "primary",
			contentLayout: "icon",
			shape: "square",
			get ariaLabel() {
				return W(e);
			},
			get "aria-busy"() {
				return l();
			},
			get disabled() {
				return l();
			},
			get className() {
				return W(r);
			},
			get onClick() {
				return t.onSubmit;
			},
			children: (e, t) => {
				var n = J(), r = K(n), i = (e) => {
					ui(e, {
						variant: "spinner",
						showLoader: !0,
						loaderSize: 24,
						ariaHidden: !0
					});
				}, a = (e) => {
					var t = e2();
					R(e, t);
				};
				V(r, (e) => {
					l() ? e(i) : e(a, -1);
				}), R(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	var x = H(y, 2);
	{
		let e = Z(() => n()("postHistory.hideJumpToDate"));
		le(x, {
			type: "button",
			variant: "default",
			contentLayout: "icon",
			shape: "square",
			get ariaLabel() {
				return W(e);
			},
			className: "post-history-utility-button post-history-utility-close-button",
			get onClick() {
				return t.onClose;
			},
			children: (e, t) => {
				var n = t2();
				R(e, n);
			},
			$$slots: { default: !0 }
		});
	}
	z(_), z(m), G((e) => B(g, e), [() => n()("postHistory.jumpToDateLabel")]), R(e, m), Co(), a();
}
so(["click"]);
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
	relayHints: Tr
}, l2 = {
	id: a2,
	eventId: a2,
	pubkeyHex: a2,
	kind: a2,
	content: a2,
	tags: function(e, t) {
		return e.length === t.length && e.every((e, n) => Tr(e, t[n]));
	},
	createdAt: a2,
	postedAt: a2,
	relayHints: Tr,
	acceptedRelays: Tr,
	fetchedRelays: Tr,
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
	channelRelayHints: Tr,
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
function f2(e, t, n = []) {
	return rn([
		...e,
		...t,
		...n
	]);
}
function p2(e, t, n, r = null) {
	let i = rn(e), a = i.find((e) => e.since <= t && e.until >= t), o = a ? a.since - 1 : t;
	if (o < 0) return null;
	let s = i.filter((e) => e.until < o).at(-1), c = r !== null && r <= o ? r : Math.max(0, o - n);
	return {
		since: Math.max(c, s ? s.until + 1 : 0),
		until: o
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
		postHistory: Cn(e),
		channelMetadata: ta()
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
	if (!lr(e.kind) || !e.repostTarget) return null;
	let t = e.repostTarget.rawEvent;
	return !vc(t) || lr(t.kind) ? null : pi(e.kind, t.kind) === "supported" ? t : null;
}
function u4(e, t) {
	let n = ei(e);
	if (!n || t.id !== n.eventId || !ha(t, n)) return null;
	let r = vn(e.repostTarget?.rawEvent, n)?.event ?? null;
	return r && !lr(r.kind) ? r : null;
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
	return e.content.length > 0 && (r.contentLower === void 0 && (r.contentLower = st(e).toLowerCase()), r.contentLower.includes(t)) ? !0 : _4(e.id, t) || _4(e.pubkey, t) || v4(e.tags, t) || n !== void 0 && _4(n, t);
}
function p4(e, t, n) {
	if (n.media === void 0 && (n.media = !gt(e.kind) && (e.content.includes("://") || e.tags.some((e) => e[0] === "imeta")) ? l(e) : null), !n.media) return !1;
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
		if (!d4(e, o, a, i) && (f = !1, !f4(t, a, s, u) && (l === null || !l.nameLower.includes(a) && !l.aboutLower.includes(a)) && !p4(t, a, u))) return c || (d ??= xr(t) !== null && pc(e.rawEvent, e)) ? "verify-for-external" : "skip";
	}
	return f ? a ? "verify-for-search-text" : "match-outer-only" : "verify-for-match";
}
function h4(e, t) {
	return lr(e.kind) ? t ? mc(t).channelEventId : void 0 : e.channelEventId;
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
	let s = lr(e.kind), c = String(e.kind), l, u, d = {};
	for (let f = 0; f < t.length; f += 1) {
		let p = t[f], m = !1;
		if (!s && e.content.length > 0 && (l === void 0 && (l = e.content.toLowerCase()), l.includes(p) && (m = !0)), !m && i.length > 0 && (u === void 0 && (u = i.toLowerCase()), u.includes(p) && (m = !0)), !m && a ? m = f4(a, p, n, d) : !m && n && _4(n, p) && (m = !0), !(m ||= d4(e, c, p, o)) && r && (r.nameLower.includes(p) || r.aboutLower.includes(p)) && (m = !0), !m && a && (m = p4(a, p, d)), !m) return !1;
	}
	return !0;
}
function x4(e, t, n = "", r = null) {
	return [
		lr(e.kind) ? "" : e.content,
		...r ? [
			st(r),
			r.id,
			r.pubkey,
			r.tags.flat().join(" "),
			...(gt(r.kind) ? [] : l(r)).flatMap((e) => [e.url, e.alt ?? ""])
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
		vr(t, o, i) && r.set(a, o.content);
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
	constructor(e = hn, t = ae, n = hr) {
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
			let i = xr(t ?? e);
			i && pc(e.rawEvent, e) && o.push({
				structure: t ?? e.rawEvent,
				payloadId: i.eventId,
				historyEventId: e.eventId
			}), n && !r.has(n) && s.add(n);
		};
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			if (!lr(o.kind)) {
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
		this.postHistoryRelayFetchService = e.postHistoryRelayFetchService ?? ee, this.postHistoryRepository = e.postHistoryRepository ?? hn, this.setTimeoutFn = e.setTimeoutFn ?? setTimeout, this.clearTimeoutFn = e.clearTimeoutFn ?? clearTimeout, this.console = e.console ?? (globalThis.console === void 0 ? { debug: () => void 0 } : globalThis.console), this.now = e.now ?? Date.now;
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
					let C = await de({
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
						timeoutMs: pt,
						...typeof S.since == "number" ? { since: S.since } : {},
						...typeof S.until == "number" ? { until: S.until } : {}
					});
					r = w;
					let ee = this.now(), T;
					try {
						T = await w.promise;
					} catch (e) {
						let t = this.now();
						throw _ += Math.max(0, t - ee), new t3("primary-fetch", e, ee);
					}
					if (_ += Math.max(0, this.now() - ee), r = null, !C.isActive() || T.status === "cancelled") {
						n = !0;
						break;
					}
					l += 1, g += T.events.length, f ||= T.status === "error", p ||= T.status === "timeout";
					let te = typeof T.coverageComplete == "boolean", ne = T.events.length === 0 && (te ? T.allCoverageRelaysFailed === !0 : !T.hasAnyRelayResponse && (T.allRelaysFailed || T.status === "error"));
					b &&= ne;
					let E = 0, D = 0, re = 0;
					if (T.events.length > 0 || T.relayFetchCoverage?.length) {
						let e = this.now(), r;
						y += 1;
						try {
							if (r = await he(T, C, this.postHistoryRepository), r.applied === !1) {
								n = !0;
								break;
							}
						} catch (t) {
							throw v += Math.max(0, this.now() - e), new t3("primary-persist", t, e);
						}
						v += Math.max(0, this.now() - e), E = r.insertedCount, D = r.updatedCount, re = r.unchangedCount, o += E, s += D, c += re, await t.onProgress?.({
							insertedCount: E,
							updatedCount: D,
							unchangedCount: re,
							processedRangeCount: x.length + 1,
							attemptedRangeCount: l,
							addedCount: o,
							totalUpdatedCount: s,
							totalUnchangedCount: c
						});
					}
					let O = i3(T, S.limit);
					d ||= O;
					let ie = O ? a3(S) : [], ae = ie.length > 0 && x.length + 1 + a.length + ie.length <= E4, oe = O ? "limit" : n3(T, S.limit);
					if (x.push({
						source: "preferred",
						rangeUnit: S.rangeUnit,
						...typeof S.since == "number" ? { since: S.since } : {},
						...typeof S.until == "number" ? { until: S.until } : {},
						requestedRelayUrls: [...T.requestedRelayUrls],
						observedRelayUrls: [...T.observedRelayUrls],
						eventRelayUrls: [...T.eventRelayUrls],
						eoseRelayUrls: [...T.eoseRelayUrls],
						closedRelayUrls: [...T.closedRelayUrls],
						errorRelayUrls: [...T.errorRelayUrls],
						downRelayUrls: [...T.downRelayUrls],
						completedByRxNostr: T.completedByRxNostr,
						completedByLocalTimeout: T.completedByLocalTimeout,
						hasAnyRelayResponse: T.hasAnyRelayResponse,
						allRelaysFailed: T.allRelaysFailed,
						...typeof T.coverageComplete == "boolean" ? {
							coverageRelayUrls: [...T.coverageRelayUrls ?? []],
							coverageEoseRelayUrls: [...T.coverageEoseRelayUrls ?? []],
							bestEffortRelayUrls: [...T.bestEffortRelayUrls ?? []],
							coverageComplete: T.coverageComplete,
							coverageSaturated: T.coverageSaturated ?? !1,
							allCoverageRelaysFailed: T.allCoverageRelaysFailed ?? !1
						} : {},
						status: oe,
						rawCount: T.rawCount,
						uniqueCount: T.uniqueCount,
						duplicateCount: T.duplicateCount,
						insertedCount: E,
						updatedCount: D,
						unchangedCount: re
					}), O && ae ? (h += ie.length, a.unshift(...ie)) : O && (m = !0), (r3(oe) || ne || O && !ae) && (u = !0), n || !C.isActive()) {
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
		kinds: [...ut],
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
function y3({ getShow: e, getPubkeyHex: t, getRxNostr: n, getRelayConfig: r, getLoadedPosts: i, onChildInteractionBadgeRefreshRequested: a, onQuoteVisibleRangeRefreshRequested: o, quoteVisibleRangeRepairExecutor: s, relationRepairService: c = xs, triggerDeletionLifecycle: l = li, now: u = Date.now }) {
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
	function ee() {
		m += 1, p?.cancel(), p = null;
	}
	function T() {
		f += 1, d?.cancel(), d = null, ee();
	}
	function te() {
		h += 1, _.forEach((e) => e.cancel()), _.clear(), v.clear(), y.clear();
	}
	function ne() {
		T(), te();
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
			if (ee(), e.visiblePosts.length === 0) return;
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
		cancelCurrentViewRepair: T,
		resetOlderRevealRepairContext: te,
		resetAllRepairs: ne,
		dispose: function() {
			g = !0, ne();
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
	constructor(e = si, t = Date.now) {
		this.db = e, this.now = t;
	}
	async getForPubkey(e, t = {}) {
		let n = t.ttlMs ?? 2592e6, r = t.maxCount ?? 200;
		return w3(await this.db.postHistoryJumpAnchors.get(e), this.now(), n, r);
	}
	async addForPubkey(e) {
		let t = e.ttlMs ?? 2592e6, n = e.maxCount ?? 200, r = Number.isFinite(e.fetchedAt) ? Math.trunc(e.fetchedAt ?? 0) : this.now(), i = Number.isFinite(e.centerCreatedAt) ? Math.trunc(e.centerCreatedAt) : 0, a = Number.isFinite(e.radiusSec) ? Math.max(1, Math.trunc(e.radiusSec ?? 1)) : 1;
		return this.db.transaction("rw", this.db.postHistoryJumpAnchors, this.db.postHistoryWriteGeneration, async () => {
			await bi(this.db, e.localWriteScope);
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
	return typeof t == "number" ? hn.countVisibleForPubkey(e, t) : hn.countForPubkey(e);
}
function _6(e) {
	let { state: t, olderBackfillSearch: n, getRelayConfig: r } = e;
	async function i(r, i = t.visibleUntil) {
		let a = e.coverage.getVisibleOldestCreatedAt();
		return (!e.coverage.hasLocalBrowsingRanges() || e.coverage.isSparseListingContext(t.visibleUntil)) && typeof a == "number" && (i === null ? t.hasJumpCacheAnchors : a < i) ? a : typeof n.nextUntil == "number" ? n.nextUntil : a6({
			nextUntil: t.nextUntil,
			visibleOldestCreatedAt: a,
			pubkeyHex: r,
			getOldestCreatedAt: (e) => hn.getOldestCreatedAt(e)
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
		fetchOlderFromRelaysForRequest: async function(a, l, u, d, f, p) {
			let m;
			for (; t.listingMode === "contiguous";) {
				let n = await e.coverage.readExternalVisibleUntil(a);
				if (!d()) return !1;
				let r = m6(t.loadedPosts.at(-1)), i = r ? await hn.hasOlderVisiblePosts({
					pubkeyHex: a,
					visibleUntil: n,
					cursor: r
				}) : !1;
				if (!d()) return !1;
				let o = await e.coverage.readExternalVisibleUntil(a);
				if (!d()) return !1;
				if (t.listingMode !== "contiguous") break;
				if (!(o !== n || r && !h6(r, m6(t.loadedPosts.at(-1))))) {
					if (m = n, i) {
						e.contiguousProgress.clear();
						let t = !1;
						return await e.reveal.commitViewport(async () => {
							d() && (t = await e.reveal.loadOlderVisiblePosts({
								anchorEventId: f.anchorEventId,
								relayFetchViewportCommit: f.viewportCommit,
								useContiguousProgress: !1
							}));
						}), t;
					}
					break;
				}
			}
			let h = r6, g = Math.max(1, Math.min(e.pageSize, 30)), _ = null, v = 0, y = 0, b = 0, x = null, S = null, C = !1, w = 0, T = null, te = null;
			for (;;) {
				v += 1;
				let ne = await e.coverage.readExternalVisibleUntil(a), E = x ?? await i(a, ne), D = typeof x == "number", re = v === 1 && m !== void 0 && m === ne ? m : ne;
				if (!d()) return C;
				let O = c6({
					previousVisibleUntil: re,
					resolvedFetchUntil: E,
					usingBatchCursor: D,
					isSparseListing: () => e.coverage.hasLocalBrowsingRanges() ? e.coverage.isSparseListingContext(t.visibleUntil) : e.coverage.isSparseListingContext(re)
				});
				if (typeof O != "number") return C;
				let ie = await e.coverage.readExternalContinuity(a);
				if (!d()) return C;
				let ae = l6(b), oe = p2(ie, Math.trunc(O), ae, S);
				if (!oe) return o(null, null), C;
				let se = {
					...oe,
					windowSeconds: ae
				}, ce = te?.visibleUntil === re ? te.count : await g6(a, re);
				if (!d()) return C;
				_ === null && (_ = ce);
				let le = !1, ue = {
					insertedCount: 0,
					updatedCount: 0,
					unchangedCount: 0,
					appliedDeletionCount: 0
				}, de = await e.createAuthoredScope(a, l, u);
				if (!d() || !de.isActive()) return C;
				let fe = ee.fetchLatest(l, {
					pubkeyHex: a,
					relayConfig: r(),
					reason: "older-backfill",
					limit: 150,
					timeoutMs: c,
					since: se.since,
					until: se.until
				});
				e.fetchSlot.set(fe);
				let k = await fe.promise;
				if (!d() || e.fetchSlot.get() !== fe || (e.fetchSlot.set(null), !de.isActive() || k.status === "cancelled")) return C;
				if (k.events.length > 0 || k.relayFetchCoverage?.length) {
					let e = await he(k, de);
					if (e.applied === !1 || !de.isActive()) return C;
					ue = e, le = ue.insertedCount + ue.updatedCount > 0;
				}
				if (!d()) return C;
				let pe = e.coverage.getVisibleOldestCreatedAt(), A = typeof pe == "number" && (t.visibleUntil === null ? t.hasJumpCacheAnchors : pe < t.visibleUntil), j = A ? re : await e.coverage.updateVisibleUntilFromFetch(a, k);
				if (!d()) return C;
				let M = j, me = await g6(a, M);
				if (!d()) return C;
				te = {
					visibleUntil: M,
					count: me
				};
				let N = !1;
				A || (N = await e.contiguousProgress.reconcileAfterDatabaseChange(a, M, { preserveReachedVisibleCount: !0 }));
				let ge = me > ce, _e = v > 1 && !ge && !le && M === re;
				if (!_e && (await e.reveal.refreshSavedPostsOutsideVisibleRange(a, M, null, u), !d())) return C;
				let P = d6(k, se, 150), { hitLimit: F, canContinueWithinWindow: ve, nextContinuationSince: ye } = P, be = P.nextUntilCursor;
				n.windowSeconds = ae, n.lastRange = {
					...se,
					hitLimit: F
				}, k.status === "success" && k.events.length === 0 ? n.consecutiveEmptyCount += 1 : k.events.length > 0 && (n.consecutiveEmptyCount = 0);
				let xe = await e.coverage.readExternalVisibleUntil(a);
				if (!d()) return C;
				typeof xe == "number" && !A && (be = xe), o(be, ye), s(se, k, 150);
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
					d() && (t.searchQuery ? await e.reveal.rebuildSearchResultsThroughPage(t.searchPage, t.searchQuery) : (e.reveal.refreshTotalCount({ force: le }), ge || le ? Se = t.sparseSource === "saved" ? await e.reveal.loadOlderSavedPosts(a, e.reveal.getLoadRequestId(), {
						anchorEventId: f.anchorEventId,
						relayFetchViewportCommit: f.viewportCommit
					}) : A ? await e.reveal.loadOlderSparsePosts(a, e.reveal.getLoadRequestId(), {
						anchorEventId: f.anchorEventId,
						relayFetchViewportCommit: f.viewportCommit
					}) : await e.reveal.loadOlderVisiblePosts({
						anchorEventId: f.anchorEventId,
						relayFetchViewportCommit: f.viewportCommit,
						metrics: Ce,
						reason: "normal-older-reveal",
						useContiguousProgress: !1,
						preserveContiguousProgressAfterDatabaseChange: N
					}) : _e || await e.reveal.refreshTimelineAvailability(a)));
				}), !d()) return C;
				let we = Se || ge || le, Te = C || we, Ee = me, { didCursorAdvanceOlder: et, totalVisibleAdded: tt, nextExploredSeconds: nt } = f6({
					nextUntilCursor: be,
					effectiveFetchUntil: O,
					currentVisibleCount: Ee,
					clickStartVisibleCount: _,
					exploredSeconds: y
				}), rt = i6({
					status: k.status,
					changed: we,
					didCursorAdvanceOlder: et,
					hitLimit: F,
					continuedWithinWindow: ve,
					attemptIndex: v,
					maxAttempts: 6,
					totalVisibleAdded: tt,
					targetVisibleAdded: g,
					exploredSeconds: nt,
					maxExploreSeconds: h
				}), { connectedSavedRange: it, coverageAdvanced: at } = p6({
					nextExternalFloor: xe,
					previousVisibleUntil: re,
					rangesBeforeFetch: ie
				}), ot = rt.shouldContinue && at && !t.hasOlderLocal && !it, st = ot ? w + 1 : w;
				if (y = nt, ot) t.latestOlderBackfillUiResult = {
					changed: Te,
					didTrimForOlderAppend: Ce.didTrimForOlderAppend,
					didDeferOlderPosts: Ce.didDeferOlderPosts,
					loadedPostsBeforeLength: Ce.loadedPostsBeforeLength,
					loadedPostsAfterLength: Ce.loadedPostsAfterLength,
					maxVisiblePosts: Ce.maxVisiblePosts,
					autoRetryCount: st,
					autoRetryReason: rt.reason,
					attemptIndex: v,
					maxAttempts: 6,
					clickStartVisibleCount: _ ?? Ee,
					currentVisibleCount: Ee,
					totalVisibleAdded: tt,
					targetVisibleAdded: g,
					shouldContinueForSmallBatch: ot,
					exploredSeconds: y,
					maxExploreSeconds: h
				}, w = st, T = rt.reason, C = Te, x = be, S = ye, ve || (b = u6(b));
				else return T = rt.reason, C = Te, t.latestOlderBackfillUiResult = {
					changed: C,
					didTrimForOlderAppend: Ce.didTrimForOlderAppend,
					didDeferOlderPosts: Ce.didDeferOlderPosts,
					loadedPostsBeforeLength: Ce.loadedPostsBeforeLength,
					loadedPostsAfterLength: Ce.loadedPostsAfterLength,
					maxVisiblePosts: Ce.maxVisiblePosts,
					autoRetryCount: w,
					autoRetryReason: T,
					attemptIndex: v,
					maxAttempts: 6,
					clickStartVisibleCount: _ ?? Ee,
					currentVisibleCount: Ee,
					totalVisibleAdded: tt,
					targetVisibleAdded: g,
					shouldContinueForSmallBatch: ot,
					exploredSeconds: y,
					maxExploreSeconds: h
				}, k.status === "success" ? (p(!0), C) : (p(!1), C);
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
			let u = e.beginLoadRequest(), d = await e.refreshVisibleUntil(l), f = await hn.getVisibleChunkFromCreatedAt({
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
			}), m = () => hn.getVisibleChunkFromCreatedAt({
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
			let S = ee.fetchLatest(g, {
				pubkeyHex: l,
				relayConfig: s(),
				reason: "repair-visible-range",
				limit: y6,
				since: v,
				until: y,
				timeoutMs: b6,
				quorumEarlyStop: !0
			});
			e.setCurrentFetchTask(S);
			let C = await S.promise;
			if (!e.isCurrentFetchRequest(_) || e.getCurrentFetchTask() !== S) return !1;
			if (e.setCurrentFetchTask(null), !x.isActive() || C.status === "cancelled") return t.syncStatus = "idle", !1;
			let w = null;
			if (C.events.length > 0 || C.relayFetchCoverage?.length) {
				if ((await he(C, x)).applied === !1 || !x.isActive()) return b();
				w = T3.addForPubkey({
					pubkeyHex: l,
					centerCreatedAt: r,
					radiusSec: v6,
					fetchedAt: C.fetchedAt,
					localWriteScope: {
						ownerPubkeyHex: l,
						expectedRevision: x.expectedRevision,
						isActive: () => x.isActive()
					}
				}).then(() => {
					t.hasJumpCacheAnchors = !0;
				});
			}
			let T = () => i() && u === e.getLoadRequestId(), [te] = await Promise.all([T() ? m() : null, w]);
			return t.syncStatus = "idle", !te || !T() || x6(te, r) ? !1 : (await c({
				pubkeyHex: l,
				requestId: u,
				posts: te,
				sparse: !0,
				forceTotalCount: C.events.length > 0
			}), e.repairJump({
				ownerPubkeyHex: l,
				rxNostr: g,
				visiblePosts: te,
				isActive: () => i() && a() === l && o() === g && u === e.getLoadRequestId()
			}).catch(() => void 0), !0);
		},
		jumpToEventId: async function(o) {
			e.clearContiguousProgress();
			let s = a();
			if (!s || !o) return !1;
			let c = e.beginLoadRequest(), l = await e.refreshVisibleUntil(s, c), u = (e) => hn.getVisibleChunkAroundEventId({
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
					await ho();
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
				let h = mr(f, r.total, n);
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
				let p = mr(d, r.total, n), m = r.items, h = r;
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
var rb = v([...ut]);
function ib({ getShow: e, getSessionOpen: n = e, getPubkeyHex: r, getRxNostr: i, getRelayConfig: a, getSessionScrollState: o = () => null, onSessionScrollStateInvalidated: s = () => {}, onSavedAuthoredPosts: c = () => void 0, onLocalHistoryChanged: l = (e) => e(), prepareLocalPreviews: u, onChildInteractionBadgeRefreshRequested: d = () => void 0, onQuoteVisibleRangeRefreshRequested: f = () => void 0, quoteVisibleRangeRepairExecutor: p = void 0, pageSize: m = 50, searchDebounceMs: h = 250 }) {
	let g = function(e) {
		let t = g2(e);
		return v2(t ? h2.get(t) ?? m2 : m2);
	}(r()), _ = function(e) {
		let t = E6(e);
		return eb(t ? T6.get(t) ?? w6 : w6);
	}(r()), v = _.searchQuery === g.searchQuery && g.searchQuery.length > 0, y = _.totalCountKnown ?? _.totalCount > 0, b = _.totalCountFailed ? "failed" : y ? "ready" : "unknown", x = po({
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
	}), C = Q(!1), w = Z(() => x.totalCountStatus === "failed"), T = Q(po(_.coverageAnchorCreatedAt ?? null)), ne = Q(po([])), E = Q(po([])), D = Q(po([])), re = null, ie = null, ae = Q(po(ai.getSessionGeneration())), oe = Z(() => f2(W(ne), W(E))), se = Z(() => f2(W(ne), W(E), W(D))), ce = null, le, fe = Et(a()), k = r(), pe = i(), A = 0, j = !1, M = 0, me = !1, N = Q(!1), ge = Q(null), P = null, F = 0, ye = null, be = 0, Se = Q(!1), Ce = Q("idle"), Te = !1, Ee = !1, et = Q(!1), nt = Promise.resolve(), rt = !1, it = null, at = Q("idle"), ot = 0, st = E6(r()), ct = Q(po(st)), lt = null, dt = null, ft = null, pt = 0, mt = Q(null), gt = Q(!0), _t = Q(!1), vt = tt.localRelayUrl, yt = i(), bt = ai.getSessionGeneration(), xt = Q(!1), St = 0, Ct = Promise.resolve(), wt = null, Tt = Q(!1), en = 0, tn = null, nn = null, an = i(), on = v ? g.searchQuery : "", cn = !v, ln = po({
		windowSeconds: t6,
		nextUntil: null,
		consecutiveEmptyCount: 0,
		lastRange: null,
		continuationSince: null,
		exhausted: !1
	}), un = Math.max(m * 3, m), { resetOlderBackfillSearchState: dn, fetchOlderFromRelaysForRequest: fn } = _6({
		state: x,
		olderBackfillSearch: ln,
		pageSize: m,
		maxVisiblePosts: un,
		getRelayConfig: a,
		createAuthoredScope: (e, t, n) => pa(e, t, n),
		fetchSlot: {
			get: () => dt,
			set: (e) => {
				dt = e;
			}
		},
		coverage: {
			readExternalVisibleUntil: async function(e) {
				return W(T) === null ? da(e) : vi(await sa(e), W(T));
			},
			readExternalContinuity: sa,
			updateVisibleUntilFromFetch: (e, t) => ga(e, t),
			hasLocalBrowsingRanges: () => W(D).length > 0,
			isSparseListingContext: (e) => Ta(e),
			getVisibleOldestCreatedAt: () => W(fr)
		},
		contiguousProgress: {
			clear: oi,
			reconcileAfterDatabaseChange: async function(t, n, i) {
				let a = tn;
				if (!a || a.pubkeyHex !== t || W(wn) || x.listingMode !== "contiguous" || x.sparseSource !== null || r() !== t || !i.preserveReachedVisibleCount) return !1;
				let o = m6(x.loadedPosts[x.loadedPosts.length - 1]);
				if (!h6(o, a.oldestCursor)) return !1;
				let s = await _a(t, n);
				return !e() || r() !== t || !h6(o, m6(x.loadedPosts[x.loadedPosts.length - 1])) ? !1 : (tn = {
					...a,
					visibleUntil: n,
					revision: Cn(t),
					totalVisibleCount: s
				}, !0);
			}
		},
		reveal: {
			getLoadRequestId: () => M,
			commitViewport: ei,
			loadOlderVisiblePosts: co,
			loadOlderSavedPosts: B,
			loadOlderSparsePosts: lo,
			rebuildSearchResultsThroughPage: (e, t) => vn(e, t),
			refreshTotalCount: (e) => I(e),
			refreshTimelineAvailability: (e) => R(e),
			refreshSavedPostsOutsideVisibleRange: no
		}
	}), mn = y3({
		getShow: e,
		getPubkeyHex: r,
		getRxNostr: i,
		getRelayConfig: a,
		getLoadedPosts: () => x.loadedPosts,
		onChildInteractionBadgeRefreshRequested: d,
		onQuoteVisibleRangeRefreshRequested: f,
		quoteVisibleRangeRepairExecutor: p
	}), { isCurrentSearchLoad: gn, loadSearchPage: _n, rebuildSearchResultsThroughPage: vn } = C6({
		state: x,
		pageSize: m,
		getShow: e,
		getPubkeyHex: r,
		getSearchLoadRequestId: () => be,
		beginSearchLoadRequest: () => ++be,
		setSearchPageLoading: (e) => {
			$(Se, e, !0);
		},
		setSearchResultStatus: (e) => {
			$(Ce, e, !0);
		},
		hasCompletedFirstPostPaint: () => me,
		waitForFirstPostPaint: pi
	}), { jumpToCreatedAt: yn, jumpToEventId: bn } = S6({
		state: x,
		pageSize: m,
		maxVisiblePosts: un,
		getShow: e,
		getPubkeyHex: r,
		getRxNostr: i,
		getRelayConfig: a,
		getLoadRequestId: () => M,
		beginLoadRequest: () => ++M,
		beginFetchRequest: () => ++en,
		isCurrentFetchRequest: li,
		getCurrentFetchTask: () => dt,
		setCurrentFetchTask: (e) => {
			dt = e;
		},
		cancelCurrentSync: wr,
		clearContiguousProgress: oi,
		refreshVisibleUntil: (e, t) => ma(e, t),
		createAuthoredScope: (e, t, n) => pa(e, t, n),
		refreshTotalCount: (e) => I(e),
		resetOlderBackfillSearchState: dn,
		refreshTimelineAvailability: (e, t, n) => R(e, t, n),
		repairJump: (e) => mn.repairJump(e)
	}), wn = Z(() => x.searchQuery.length > 0), { cancelCurrentViewRefetch: Tn, clearCurrentViewRefetchFeedback: En, scheduleCurrentViewRefetchMessageClearIfNeeded: er, refetchAroundCurrentView: nr } = m3({
		state: x,
		getShow: e,
		getPubkeyHex: r,
		getRxNostr: i,
		getRelayConfig: a,
		canRefetchAroundCurrentView: () => W(yr),
		clearContiguousProgress: oi,
		refreshVisibleUntil: (e) => ma(e),
		startLocalRepairRead: (e) => ni("repair-visible-range", e),
		extendVisibleUntilAfterRefetch: async function(t, n) {
			let i = A, a = await da(t);
			return !j && i === A && n() && e() && r() === t && (x.visibleUntil = a), a;
		},
		rebuildSearchResultsThroughPage: (e, t) => vn(e, t),
		isShowingLatestPage: () => x.loadedPosts.length === 0 || !x.hasNewerLocal && x.listingMode === "contiguous" && x.sparseSource === null && x.loadedPosts.length <= m,
		loadLatestVisiblePosts: (e) => io(e),
		reloadVisibleWindowFromCurrentNewest: (e) => {
			let t = !x.hasNewerLocal && x.sparseSource !== "saved";
			return ei(() => l(() => ao({
				...e,
				includeNewer: t
			})));
		},
		repairCurrentViewRelations: (e) => mn.repairCurrentView(e),
		cancelCurrentViewRelationRepair: () => mn.cancelCurrentViewRepair(),
		refreshTotalCount: (e) => I(e)
	}), rr = Z(() => x.currentViewRefetchStatus === "refetching"), ir = Z(() => W(wn) ? x.searchPosts : x.loadedPosts), ar = Z(() => W(wn) ? x.searchTotalCount : x.totalCount), or = Z(() => !W(rr) && W(wn) && x.searchPage > 1), sr = Z(() => W(or)), cr = Z(() => !W(rr) && !W(Se) && W(wn) && x.searchHasNext), lr = Z(() => !W(rr) && (W(wn) ? !W(Se) && x.searchHasNext : x.hasOlderLocal)), ur = Z(() => !W(rr) && !W(wn) && x.hasNewerLocal), dr = Z(() => !W(wn) && !W(rr) && (x.listingMode === "sparse" || x.hasNewerLocal)), fr = Z(() => W(ir).length > 0 ? W(ir)[W(ir).length - 1]?.createdAt ?? null : null), pr = Z(() => !W(wn) && !W(rr) && x.hasOlderLocal && (x.listingMode === "sparse" || !(typeof W(fr) == "number" && (x.visibleUntil === null ? x.hasJumpCacheAnchors : W(fr) < x.visibleUntil)))), mr = Z(() => !W(wn) && !!r() && !W(rr) && (wt !== null || x.syncStatus !== "syncing" && x.syncStatus !== "older-syncing") && (!!i() && !W(xt) && !ln.exhausted || !!tt.localRelayUrl && W(ae) === ai.getSessionGeneration() && !W(_t) && W(gt) && ai.isConfigured(r()))), hr = Z(() => !W(wn) && x.syncStatus === "older-syncing"), gr = Z(() => !W(wn) && (x.syncStatus === "syncing" || x.syncStatus === "older-syncing")), _r = Z(() => !W(wn) && x.listingMode === "contiguous" && x.loadedPosts.length > 0 && !x.hasOlderLocal && x.syncStatus !== "syncing"), vr = Z(() => !W(wn) && x.syncStatus !== "syncing" && x.listingMode === "contiguous" && typeof x.visibleUntil == "number" && x.loadedPosts.length > 0 && !x.hasOlderLocal && x.hasSavedPostsOutsideVisibleRange), yr = Z(() => !!r() && !!i() && !W(wn) && x.loadedPosts.length > 0 && !W(rr) && !W(et) && x.syncStatus !== "syncing" && x.syncStatus !== "older-syncing"), br = Z(() => !W(wn) && x.syncStatus === "failed" ? "postHistory.syncFailed" : null), xr = Z(() => !W(wn) && (W(et) || x.syncStatus === "syncing" || x.syncStatus === "older-syncing")), Sr = Z(() => W(xr) || W(rr)), Cr = Z(() => x.currentViewRefetchStatus === "refetching" ? null : x.currentViewRefetchMessageValues);
	function wr() {
		$(et, !1), $(Tt, !1), wt?.resolve(!1), wt = null, St += 1, $(xt, !1), $(_t, !1), pt += 1, ft?.cancel(), ft = null, ce = null, le = void 0, en += 1, dt?.cancel(), dt = null, x.syncStatus === "older-syncing" && (x.syncStatus = "idle");
	}
	function Tr(e, t, n = !1) {
		$(Tt, n, !0), wt?.resolve(!1);
		let r, i = new Promise((e) => {
			r = e;
		}), a = {
			pending: t,
			succeeded: !1,
			changed: !1,
			resolve: r,
			promise: i
		};
		return wt = a, x.syncStatus = e, a;
	}
	function Er(t, n, r) {
		--t.pending, t.succeeded ||= n, t.changed ||= n && r, (n || t.pending === 0) && t.resolve(t.changed), wt === t && !j && e() && (t.succeeded ? x.syncStatus = t.changed ? "synced" : "idle" : t.pending === 0 && (x.syncStatus = "failed"), hi());
	}
	function ei(e) {
		let t = Ct.then(e);
		return Ct = t.catch(() => void 0), t;
	}
	function ti() {
		pt += 1, ft?.cancel(), ft = null, $(_t, !1), $(D, [], !0), re = null, $(mt, null), $(gt, !0), oi();
	}
	function ni(t, n = {}, a = {}) {
		let o = r();
		if (j || !e() || !o || !ai.isConfigured(o)) return null;
		if (ft) return ft;
		if (t === "older-backfill" && !W(gt)) return null;
		let s = ++pt, u = i(), d = tt.localRelayUrl, f = ai.getSessionGeneration(), p = W(mt), h = () => !j && e() && r() === o && i() === u && s === pt && tt.localRelayUrl === d && ai.getSessionGeneration() === f, g = ai.read({
			pubkeyHex: o,
			reason: t,
			...t === "older-backfill" && p === null ? {} : n,
			limit: t === "dialog-open-refresh" ? 30 : t === "repair-visible-range" ? 250 : 150,
			targets: x.loadedPosts.flatMap((e) => vc(e.rawEvent) ? [e.rawEvent] : []),
			isActive: h
		});
		$(_t, !0);
		let _ = {
			cancel: g.cancel,
			promise: g.promise.then(async (e) => {
				if (!e || !h() || e.sessionGeneration !== f || await Sn.getLocalRevision(o) !== e.localRevision || !h()) return null;
				t !== "repair-visible-range" && (t !== "dialog-open-refresh" || p === null) && ($(gt, e.hasMore && (t !== "older-backfill" || p === null || e.nextUntil !== null && e.nextUntil < p), !0), e.nextUntil !== null && $(mt, Math.min(W(mt) ?? e.nextUntil, e.nextUntil), !0));
				let n = !1;
				return await ei(() => h() ? l(async () => {
					if (!h() || await Sn.getLocalRevision(o) !== e.localRevision || !h()) return;
					re = e.localRevision;
					let r = f2(W(D), e.browsingRanges);
					if ((n = !S(r, W(D))) && $(D, r, !0), oi(), W(T) === null) {
						let e = await hn.getLatestVisibleChunk({
							pubkeyHex: o,
							visibleUntil: null,
							limit: m
						});
						if (!h()) return;
						$(T, e.at(-1)?.createdAt ?? null, !0);
					}
					if (await ma(o), h()) {
						if (t === "older-backfill" && x.loadedPosts.length) await co({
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
						h() && (I({ force: !0 }), await R(o), h() && await no(o, x.visibleUntil));
					}
				}) : Promise.resolve()), !h() || await Sn.getLocalRevision(o) !== e.localRevision ? null : (h() && e.eventIds.length && await c(e.eventIds), {
					...e,
					changed: e.changed || n
				});
			}).catch(() => null).finally(() => {
				ft === _ && (ft = null, $(_t, !1));
			})
		};
		return ft = _, _;
	}
	function ri(e) {
		let t = d2(x.loadedPosts, e);
		t !== x.loadedPosts && (x.loadedPosts = t);
	}
	async function ii(e, t) {
		if (t.length === 0) return [];
		if (typeof hn.getByEventIdsForPubkey == "function") {
			let n = await hn.getByEventIdsForPubkey({
				pubkeyHex: e,
				eventIds: t.map((e) => e.eventId)
			}), r = new Map(n.map((e) => [e.eventId, e]));
			return t.flatMap((t) => {
				let n = r.get(t.eventId);
				return n?.pubkeyHex === e ? [n] : [];
			});
		}
		return (await Promise.all(t.map((e) => hn.getByEventId(e.eventId)))).flatMap((t) => t?.pubkeyHex === e ? [t] : []);
	}
	function oi() {
		tn = null;
	}
	function li(e) {
		return e === en;
	}
	function ui(t, n) {
		return e() && r() === t && n === M;
	}
	function di(e, t, n) {
		return ui(e, t) && x.loadedPosts === n;
	}
	function fi() {
		me = !1, $(N, !1), $(ge, null), P = null;
	}
	async function pi(e, t, n) {
		return await ho(), t() ? me ? ($(ge, E6(e), !0), !0) : n() ? (await new Promise((e) => {
			requestAnimationFrame(() => requestAnimationFrame(() => e()));
		}), t() ? (me = !0, $(ge, E6(e), !0), $(N, !0), !0) : !1) : (me = !0, $(ge, E6(e), !0), $(N, !0), !0) : !1;
	}
	function mi() {
		nn !== null && (clearTimeout(nn), nn = null);
	}
	function hi() {
		mi(), (x.syncStatus === "synced" || x.syncStatus === "failed") && (nn = setTimeout(() => {
			(x.syncStatus === "synced" || x.syncStatus === "failed") && (x.syncStatus = "idle"), nn = null;
		}, 3500));
	}
	function gi() {
		be += 1, $(Se, !1), $(Ce, "idle"), T4.clearCache?.(), fi(), x.searchInput = "", x.searchQuery = "", x.searchPage = 1, x.searchPosts = [], x.searchTotalCount = 0, x.searchTotalCountKnown = !1, x.searchHasNext = !1, on = "", bi(), xi();
	}
	function _i() {
		oi(), eo(), x.loadedPosts = [], Ea({
			known: !1,
			status: "unknown"
		}), x.currentPage = 1, x.syncStatus = "idle", x.hasMoreRemote = !1, x.nextUntil = null, x.lastDialogOpenRefreshAt = null, x.visibleUntil = null, $(T, null), $(ne, [], !0), $(E, [], !0), x.hasJumpCacheAnchors = !1, x.hasOlderLocal = !1, x.hasNewerLocal = !1, x.listingMode = "contiguous", x.sparseSource = null, x.hasSavedPostsOutsideVisibleRange = !1, x.latestOlderBackfillUiResult = null, $(C, !1), gi();
	}
	function yi() {
		let e = E6(r());
		return !!e && e === W(ct);
	}
	function bi() {
		yi() && y2(r(), {
			searchInput: x.searchInput,
			searchQuery: x.searchQuery,
			currentPage: x.currentPage,
			searchPage: x.searchPage
		});
	}
	function xi() {
		yi() && tb(r(), {
			loadedPosts: x.loadedPosts,
			searchPosts: x.searchPosts,
			searchQuery: x.searchQuery,
			totalCount: x.totalCount,
			totalCountKnown: x.totalCountKnown,
			totalCountFailed: W(w),
			searchTotalCount: x.searchTotalCount,
			searchTotalCountKnown: x.searchTotalCountKnown,
			searchHasNext: x.searchHasNext,
			hasMoreRemote: x.hasMoreRemote,
			nextUntil: x.nextUntil,
			lastDialogOpenRefreshAt: x.lastDialogOpenRefreshAt,
			visibleUntil: x.visibleUntil,
			coverageAnchorCreatedAt: W(T),
			hasJumpCacheAnchors: x.hasJumpCacheAnchors,
			hasOlderLocal: x.hasOlderLocal,
			hasNewerLocal: x.hasNewerLocal
		});
	}
	function Si() {
		ti(), $(T, null), $(ne, [], !0), $(E, [], !0), oi(), eo(), mn.resetOlderRevealRepairContext(), x.loadedPosts = [], x.searchPosts = [], Ea({
			count: 0,
			known: !0,
			status: "ready"
		}), x.searchTotalCount = 0, x.searchTotalCountKnown = !1, x.searchHasNext = !1, x.currentPage = 1, x.searchPage = 1, x.hasMoreRemote = !1, x.nextUntil = null, x.lastDialogOpenRefreshAt = null, x.visibleUntil = null, x.hasJumpCacheAnchors = !1, x.hasOlderLocal = !1, x.hasNewerLocal = !1, x.listingMode = "contiguous", x.sparseSource = null, x.hasSavedPostsOutsideVisibleRange = !1, x.syncStatus = "idle", dn(), En(), mi(), gi(), Te = !0;
	}
	function Ci() {
		if (x.listingMode !== "sparse" || x.sparseSource !== "saved" && x.sparseSource !== "jump") return !1;
		let e = r();
		return _i(), dn(), En(), mi(), b2(e), tb(e, { ...w6 }), !0;
	}
	function wi() {
		oi(), M += 1, be += 1, $(Se, !1), $(Ce, "idle");
	}
	function Ei() {
		ti(), A += 1, Ci(), wr(), Tn(), wi(), eo(), T4.clearCache?.(), mn.resetOlderRevealRepairContext(), x.syncStatus = "idle", dn(), En(), mi(), Te = !1, Ee = !1, rt = !1, it = null, ot += 1, $(at, "idle"), cn = !1;
	}
	function ea(e) {
		let t = _e(e);
		x.hasMoreRemote = t, x.nextUntil = t ? e.nextUntil : null;
	}
	function ta(e) {
		_e(e) && x.nextUntil === null && (x.hasMoreRemote = !0, x.nextUntil = e.nextUntil);
	}
	async function na(e) {
		let t = ra();
		return si.transaction("r", Ti(si), async () => {
			let [n, r, i, a] = await Promise.all([
				pn(si, e),
				Sn.get(e, rb),
				pv.get(e, rb),
				t ? ci.get(e, rb, t) : Promise.resolve(null)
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
	function ra() {
		return is().runtimeKind === "standalone" ? ht(tt.localRelayUrl ?? "") : null;
	}
	function ia(e) {
		if (!e || e.localRelayUrl !== ra() || e.localRevision !== ie) return;
		let t = f2(re === e.localRevision ? W(D) : [], e.browsingRanges);
		S(W(D), t) || $(D, t, !0), re = e.localRevision, e.resumeHint && $(mt, W(mt) === null ? e.resumeHint.nextUntil : Math.min(W(mt), e.resumeHint.nextUntil), !0);
	}
	function aa() {
		return re === ie && ra() ? W(D) : [];
	}
	async function oa(t) {
		if (j) return null;
		let n = A, i = sn(a()), [o, s, c, l, u] = await na(t);
		if (c !== s.localRevision || j || n !== A || !e() || r() !== t) return null;
		let d = O(o.relays, i);
		S(W(ne), d) || $(ne, d, !0), S(W(E), s.ranges) || $(E, s.ranges, !0), ie !== null && ie !== c && ti(), ie = c, u === ra() && ia(l);
		let f = f2(d, s.ranges);
		return {
			expectedLocalRevision: c,
			externalContinuity: f,
			browsingContinuity: f2(f, aa()),
			restoredRanges: [...s.ranges]
		};
	}
	async function sa(e) {
		return (await oa(e))?.externalContinuity ?? [];
	}
	async function ca(t) {
		let n = A, i = await oa(t);
		if (!i) return null;
		let a = W(T) === null ? await ua(t) : vi(i.browsingContinuity, W(T));
		return !j && n === A && e() && r() === t && (x.visibleUntil = a), {
			...i,
			visibleUntil: a
		};
	}
	async function la(e) {
		return f2(await sa(e), aa());
	}
	async function ua(e) {
		return (await te.get(e, rb))?.visibleUntil ?? null;
	}
	async function da(e) {
		if (W(T) === null) return ua(e);
		let t = W(T);
		return vi(await la(e), t);
	}
	async function fa(e) {
		let t = x.loadedPosts[0]?.createdAt;
		if (typeof t == "number") {
			let n = rn(await sa(e)).find((e) => e.since <= t && e.until >= t)?.since;
			if (typeof n == "number") return n;
		}
		return tn?.pubkeyHex === e && typeof tn.visibleUntil == "number" ? tn.visibleUntil : ma(e);
	}
	async function pa(t, n, o, s = [...ut]) {
		let c = a(), l = A;
		return de({
			ownerPubkeyHex: t,
			rxNostr: n,
			kinds: s,
			relayConfig: c,
			getRelayConfig: a,
			isActive: () => l === A && li(o) && e() && r() === t && i() === n
		});
	}
	async function ma(t, n = null) {
		let i = A, a = await da(t);
		return !j && i === A && e() && r() === t && (n === null || n === M) && (x.visibleUntil = a), a;
	}
	async function ha(t, n = null) {
		let i = (await T3.getForPubkey(t, { maxCount: 1 })).length > 0;
		return e() && r() === t && (n === null || n === M) && (x.hasJumpCacheAnchors = i), i;
	}
	async function ga(t, n) {
		let i = A, a = en, o = () => !j && i === A && a === en && e() && r() === t;
		if (W(T) === null) {
			let e = await hn.getLatestVisibleChunk({
				pubkeyHex: t,
				visibleUntil: null,
				limit: m
			});
			if (!o()) return null;
			$(T, e.length ? Math.min(...e.map((e) => e.createdAt)) : null, !0);
		}
		let s = await da(t);
		return o() && (x.visibleUntil = s), s;
	}
	async function _a(e, t) {
		if (typeof t == "number") return hn.countVisibleForPubkey(e, t);
		let n = ye;
		return n?.pubkeyHex === e && (await n.promise, x.totalCountKnown) || x.totalCountKnown ? x.totalCount : hn.countForPubkey(e);
	}
	function va(e, t) {
		return W(wn) || x.listingMode !== "contiguous" || x.sparseSource !== null || r() !== e || x.visibleUntil !== t.visibleUntil ? !1 : h6(m6(x.loadedPosts[x.loadedPosts.length - 1]), t.oldestCursor);
	}
	function ya(e, t) {
		return t.pubkeyHex === e && va(e, t) && Cn(e) === t.revision;
	}
	function xa(e, t) {
		return tn === t && ya(e, t);
	}
	async function Sa(t, n) {
		let i = tn;
		if (!i || !ya(t, i)) return null;
		let a = await ma(t, n);
		if (!e() || r() !== t || n !== M || !va(t, i)) return null;
		let [o, s] = await Promise.all([Promise.resolve(Cn(t)), _a(t, a)]);
		return !va(t, i) || o !== i.revision || s !== i.totalVisibleCount ? null : i;
	}
	async function Ca(t, n, i, a, o) {
		if (oi(), i.length === 0 || !e() || r() !== t || n !== M || x.listingMode !== "contiguous" || x.sparseSource !== null) return !1;
		let s = await _a(t, a), c = x.visibleUntil, l = Cn(t);
		if (l !== o || c !== a || !e() || r() !== t || n !== M || x.listingMode !== "contiguous" || x.sparseSource !== null || x.loadedPosts[0]?.eventId !== i[0]?.eventId || x.loadedPosts[x.loadedPosts.length - 1]?.eventId !== i[i.length - 1]?.eventId) return !1;
		let u = m6(i[i.length - 1]);
		return u ? (tn = {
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
		F += 1, ye = null, Ea({
			known: x.totalCountKnown,
			status: x.totalCountKnown ? "ready" : "unknown"
		});
	}
	function to(t, { force: n = !1 } = {}) {
		if (!e() || r() !== t || !n && ye?.pubkeyHex === t) return;
		let i = ++F;
		Ea({
			known: x.totalCountKnown,
			status: x.totalCountKnown ? "refreshing" : "loading"
		}), ye = {
			requestId: i,
			pubkeyHex: t,
			promise: hn.countForPubkey(t).then((n) => {
				i === F && e() && r() === t && Ea({
					count: n,
					known: !0,
					status: "ready"
				});
			}).catch(() => {
				i === F && e() && r() === t && Ea({
					known: x.totalCountKnown,
					status: "failed"
				});
			}).finally(() => {
				ye?.requestId === i && (ye = null);
			})
		};
	}
	function I({ force: t = !1 } = {}) {
		let n = r();
		n && e() && to(n, { force: t });
	}
	async function no(t, n, i = null, a = null) {
		let o = typeof n == "number" && await hn.hasPostsBeforeCreatedAt(t, n);
		!e() || r() !== t || i !== null && i !== M || a !== null && !li(a) || (x.hasSavedPostsOutsideVisibleRange = o);
	}
	function ro(e, t) {
		return e.length <= un ? e : t === "older" ? e.slice(e.length - un) : e.slice(0, un);
	}
	function L(e, t, n) {
		return e6({
			currentPosts: e,
			olderPosts: t,
			anchorEventId: n,
			maxVisiblePosts: un,
			keepAbove: m
		});
	}
	async function R(t, n = x.loadedPosts, i = null, a = {}) {
		let o = A, s = en;
		if (j || !e() || a.deferDuringOlderRelayFetch && W(hr)) return;
		if (n.length === 0) {
			e() && r() === t && (i === null || i === M) && (x.hasOlderLocal = !1, x.hasNewerLocal = !1);
			return;
		}
		let c = m6(n[0]), l = m6(n[n.length - 1]), u = x.visibleUntil, d = x.sparseSource === "saved" && typeof u == "number" ? c ? hn.getSparseChunk({
			pubkeyHex: t,
			visibleUntil: u,
			cursor: c,
			direction: "newer",
			limit: 1
		}) : Promise.resolve([]) : c ? hn.getNewerVisibleChunk({
			pubkeyHex: t,
			visibleUntil: u,
			cursor: c,
			limit: 1
		}) : Promise.resolve([]), f = a.skipOlderCheck ? Promise.resolve([]) : x.sparseSource === "saved" && typeof u == "number" ? l ? hn.getSparseChunk({
			pubkeyHex: t,
			visibleUntil: u,
			cursor: l,
			direction: "older",
			limit: 1
		}) : Promise.resolve([]) : x.sparseSource === "jump" ? l ? hn.getOlderVisibleChunk({
			pubkeyHex: t,
			visibleUntil: null,
			cursor: l,
			limit: 1
		}) : Promise.resolve([]) : l ? hn.getOlderVisibleChunk({
			pubkeyHex: t,
			visibleUntil: u,
			cursor: l,
			limit: 1
		}) : Promise.resolve([]), [p, m] = await Promise.all([d, f]), h = n[0]?.eventId ?? null, g = n[n.length - 1]?.eventId ?? null, _ = x.loadedPosts, v = !j && e() && r() === t, y = i === null || i === M, b = y ? i : null;
		if (_.length !== n.length || (_[0]?.eventId ?? null) !== h || (_[_.length - 1]?.eventId ?? null) !== g || u !== x.visibleUntil) return a.retried || !v ? void 0 : R(t, _, b, {
			...a,
			retried: !0
		});
		let S = v && y, w = a.deferDuringOlderRelayFetch && (W(hr) || s !== en);
		if (o !== A && !a.retried && v && !w) return R(t, x.loadedPosts, b, {
			...a,
			retried: !0
		});
		if (!y && !a.retried && v && !w) return R(t, x.loadedPosts, null, {
			...a,
			retried: !0
		});
		S && o === A && !w && (x.hasNewerLocal = p.length > 0, a.skipOlderCheck || (x.hasOlderLocal = m.length > 0, $(C, !0)));
	}
	async function io({ forceTotalCount: t = !1, skipTotalCountRefresh: n = !1, skipOlderAvailabilityCheck: i = !1, awaitProgress: a = !1, awaitAvailability: o = !1, forceWindowReplacement: s = !1 } = {}) {
		oi();
		let c = r();
		if (!c) {
			$(ct, null), _i();
			return;
		}
		let l = ++M, d = await ma(c, l), f = Cn(c), p = await hn.getLatestVisibleChunk({
			pubkeyHex: c,
			limit: m,
			visibleUntil: d
		}), h = () => ui(c, l), g = u?.(p, h), _ = g && await g.catch(() => void 0);
		if (!h()) return;
		(function(e) {
			$(ct, E6(e), !0);
		})(c), x.listingMode = "contiguous", x.sparseSource = null, _?.(), s ? x.loadedPosts = [...d2(x.loadedPosts, p)] : ri(p), x.hasNewerLocal = !1, $(C, !1);
		let v = p.length > 0 ? Math.min(...p.map((e) => e.createdAt)) : null, y = W(T) !== v;
		$(T, v, !0);
		let b = A, S = y ? da(c).catch(() => void 0) : null;
		if (!await pi(c, () => ui(c, l), () => x.loadedPosts.length > 0)) return;
		if (y) {
			let e = A === b && S ? await S : void 0;
			if (!ui(c, l)) return;
			if (e !== void 0 && A === b && !j) d = e, x.visibleUntil = e;
			else if (d = await ma(c, l), !ui(c, l)) return;
		}
		n || I({ force: t }), ha(c, l).catch(() => {});
		let w = Ca(c, l, p, d, f), ee = !1;
		a ? ee = await w.catch(() => (oi(), !1)) : w.catch(() => {
			oi();
		});
		let te = i && ee && tn !== null;
		i && !te ? x.hasOlderLocal = !1 : te && tn && (x.hasOlderLocal = tn.totalVisibleCount > tn.reachedVisibleCount, $(C, !0));
		let ne = no(c, d, l).catch(() => {}), E = R(c, p, l, { skipOlderCheck: te }).then(() => {
			e() && r() === c && l === M && vo(c, p);
		}).catch(() => {
			r() === c && l === M && $(C, !0);
		});
		nt = E, o && await Promise.all([ne, E]);
	}
	async function ao({ skipTotalCountRefresh: t = !1, includeNewer: n = !1 } = {}) {
		oi();
		let i = r(), a = x.loadedPosts;
		if (!i || a.length === 0) {
			await io({ skipTotalCountRefresh: t });
			return;
		}
		let o = a[0], s = m6(o);
		if (!s) {
			await io({ skipTotalCountRefresh: t });
			return;
		}
		let c = ++M, l = Cn(i), u = await ma(i), d = a[a.length - 1]?.createdAt, f = x.listingMode === "sparse" || typeof u == "number" && typeof d == "number" && d < u, p = f ? null : u, h = n ? Math.min(m, Math.max(0, un - a.length)) : 0, [g, _, v] = await Promise.all([
			ii(i, [o]),
			a.length > 1 ? hn.getOlderVisibleChunk({
				pubkeyHex: i,
				visibleUntil: p,
				cursor: s,
				limit: a.length - 1
			}) : Promise.resolve([]),
			h > 0 ? hn.getNewerVisibleChunk({
				pubkeyHex: i,
				visibleUntil: u,
				cursor: s,
				limit: h
			}) : Promise.resolve([])
		]);
		if (!e() || c !== M) return;
		let y = g.filter((e) => p === null || e.createdAt >= p), b = [
			...v,
			...y,
			..._
		];
		b.length === 0 ? await io({ skipTotalCountRefresh: t }) : (ri(b), await pi(i, () => ui(i, c), () => x.loadedPosts.length > 0) && (t || I(), h > 0 && !f && v.length < h && (await Ca(i, c, b, u, l), !ui(i, c)) || await R(i, b, c)));
	}
	function z(e, t) {
		return !!e && (!t || e.requestedAt > t.savedAt);
	}
	async function oo(t, n) {
		if (oi(), z(n, t)) {
			s(), await io();
			return;
		}
		let i = r(), a = x.loadedPosts, o = m6(a[0]), c = m6(a[a.length - 1]);
		if (!i || !e() || a.length === 0) return;
		let l = ++M, u = await ma(i), [d, f] = await Promise.all([o ? hn.getNewerVisibleChunk({
			pubkeyHex: i,
			visibleUntil: u,
			cursor: o,
			limit: 1
		}) : Promise.resolve([]), c ? hn.getOlderVisibleChunk({
			pubkeyHex: i,
			visibleUntil: u,
			cursor: c,
			limit: 1
		}) : Promise.resolve([])]);
		e() && l === M && (x.hasNewerLocal = d.length > 0, x.hasOlderLocal = f.length > 0, await pi(i, () => ui(i, l), () => x.loadedPosts.length > 0) && (I(), await R(i, x.loadedPosts, l), ui(i, l) && vo(i, x.loadedPosts)));
	}
	async function so(t) {
		oi();
		let n = r();
		if (!n || !e()) return !1;
		let i = ++M, a = await ma(n), o = await hn.getVisibleChunkAroundEventId({
			pubkeyHex: n,
			visibleUntil: a,
			eventId: t.anchor.eventId,
			limit: un,
			keepAbove: m
		});
		if (!e() || i !== M) return !1;
		if (o.length === 0) return s(), await io(), !1;
		let c = () => ui(n, i), l = u?.(o, c), d = l && await l.catch(() => void 0);
		return !c() || (d?.(), ri(o), !await pi(n, () => ui(n, i), () => x.loadedPosts.length > 0)) || (I(), await R(n, o, i), !ui(n, i)) ? !1 : (vo(n, o), !0);
	}
	async function co(e = {}) {
		let t = x.loadedPosts, n = e.metrics;
		n && (n.loadedPostsBeforeLength = t.length, n.loadedPostsAfterLength = t.length, n.olderPostsLength = 0, n.visibleOldestBefore = t.length > 0 ? t[t.length - 1]?.createdAt ?? null : null, n.visibleOldestAfter = t.length > 0 ? t[t.length - 1]?.createdAt ?? null : null, n.didTrimForOlderAppend = !1, n.didDeferOlderPosts = !1, n.maxVisiblePosts = un);
		let i = r(), a = m6(x.loadedPosts[x.loadedPosts.length - 1]);
		if (!i || !a) return await io(), n && (n.loadedPostsAfterLength = x.loadedPosts.length, n.olderPostsLength = x.loadedPosts.length, n.visibleOldestAfter = x.loadedPosts.length > 0 ? x.loadedPosts[x.loadedPosts.length - 1]?.createdAt ?? null : null), x.loadedPosts.length > 0;
		let o = e.useContiguousProgress !== !1 && tn !== null, s = e.preserveContiguousProgressAfterDatabaseChange ? tn : null, c = ++M, l = o ? await Sa(i, c) : null;
		if (o && !l) return await wa(), n && (n.loadedPostsAfterLength = x.loadedPosts.length, n.visibleOldestAfter = x.loadedPosts.length > 0 ? x.loadedPosts[x.loadedPosts.length - 1]?.createdAt ?? null : null), !1;
		let d = l?.visibleUntil ?? await ma(i, c), f = l ? Math.max(0, l.totalVisibleCount - l.reachedVisibleCount) : m;
		if (l && f === 0) return x.hasOlderLocal = !1, n && (n.loadedPostsAfterLength = x.loadedPosts.length, n.visibleOldestAfter = x.loadedPosts.length > 0 ? x.loadedPosts[x.loadedPosts.length - 1]?.createdAt ?? null : null), await R(i, x.loadedPosts, c, { skipOlderCheck: !0 }), !1;
		let p = Math.min(m, f), h = await hn.getOlderVisibleChunk({
			pubkeyHex: i,
			visibleUntil: d,
			cursor: a,
			limit: p
		}), g = () => ui(i, c) && x.loadedPosts === t, _ = u?.(h, g), v = _ && await _.catch(() => void 0);
		if (n && (n.olderPostsLength = h.length), !g()) return !1;
		let y = l && xa(i, l) ? l : null;
		if (l && !y) return await wa(), !1;
		if (h.length === 0) return l ? await wa() : x.hasOlderLocal = !1, n && (n.loadedPostsAfterLength = x.loadedPosts.length, n.visibleOldestAfter = x.loadedPosts.length > 0 ? x.loadedPosts[x.loadedPosts.length - 1]?.createdAt ?? null : null), !1;
		let b = e.autoLoadViewportCommit ? e.autoLoadViewportCommit.captureAnchorEventId() : null;
		if (e.autoLoadViewportCommit && !b) return !1;
		let S = e.relayFetchViewportCommit?.captureAnchorEventId(), C = L(t, h, b ?? S ?? e.anchorEventId), w = e.reason === "normal-older-reveal" ? function(e, t) {
			let n = new Set(e.map((e) => e.eventId));
			return t.filter((e) => !n.has(e.eventId));
		}(t, C.posts) : [];
		if (e.autoLoadViewportCommit && (!b || !C.posts.some((e) => e.eventId === b) || w.length === 0) || e.autoLoadViewportCommit && !e.autoLoadViewportCommit.canCommitWindowChange("older", t, C.posts) || !g()) return !1;
		v?.(), x.loadedPosts = C.posts, w.length > 0 && mn.scheduleOlderRevealRepair(w), C.didDeferOlderPosts && (x.hasOlderLocal = !0), C.didTrimForOlderAppend && (x.hasNewerLocal = !0);
		let ee = w.length;
		y ? tn = {
			...y,
			reachedVisibleCount: Math.min(y.totalVisibleCount, y.reachedVisibleCount + ee),
			oldestCursor: m6(C.posts[C.posts.length - 1]) ?? y.oldestCursor
		} : !o && s && Cn(i) === s.revision && (h6(a, s.oldestCursor) ? tn = {
			...s,
			reachedVisibleCount: Math.min(s.totalVisibleCount, s.reachedVisibleCount + ee),
			oldestCursor: m6(C.posts[C.posts.length - 1]) ?? s.oldestCursor
		} : oi());
		let T = o && y !== null && tn !== null, te = !!tn && tn.reachedVisibleCount >= tn.totalVisibleCount;
		return T && tn && (x.hasOlderLocal = tn.totalVisibleCount > tn.reachedVisibleCount), n && (n.loadedPostsAfterLength = C.posts.length, n.visibleOldestAfter = C.posts.length > 0 ? C.posts[C.posts.length - 1]?.createdAt ?? null : null, n.didTrimForOlderAppend = C.didTrimForOlderAppend, n.didDeferOlderPosts = C.didDeferOlderPosts), e.autoLoadViewportCommit?.onCommitted(), e.relayFetchViewportCommit?.onCommitted(), T ? (C.didTrimForOlderAppend || !x.hasNewerLocal && C.posts[0]?.eventId === tn?.latestEventId || R(i, C.posts, c, { skipOlderCheck: !0 }).catch(() => void 0), !0) : (await R(i, C.posts, c, { skipOlderCheck: o && te }), !0);
	}
	async function lo(e, t, n = {}) {
		oi();
		let r = x.loadedPosts, i = m6(r[r.length - 1]);
		if (!i) return !1;
		let a = await hn.getOlderVisibleChunk({
			pubkeyHex: e,
			visibleUntil: null,
			cursor: i,
			limit: m
		});
		if (!di(e, t, r)) return !1;
		if (a.length === 0) return x.hasOlderLocal = !1, !1;
		let o = L(r, a, n.relayFetchViewportCommit?.captureAnchorEventId() ?? n.anchorEventId);
		return x.loadedPosts = o.posts, n.relayFetchViewportCommit && o.didTrimForOlderAppend && (x.hasNewerLocal = !0), n.relayFetchViewportCommit?.onCommitted(), await R(e, o.posts, t), o.didDeferOlderPosts && (x.hasOlderLocal = !0), !0;
	}
	async function B(e, t, n = {}) {
		oi();
		let r = x.loadedPosts;
		if (typeof x.visibleUntil != "number") return !1;
		let i = m6(r[r.length - 1]);
		if (!i) return !1;
		let a = await hn.getSparseChunk({
			pubkeyHex: e,
			visibleUntil: x.visibleUntil,
			cursor: i,
			direction: "older",
			limit: m
		});
		if (!di(e, t, r)) return !1;
		if (a.length === 0) return x.hasOlderLocal = !1, !1;
		let o = L(r, a, n.relayFetchViewportCommit?.captureAnchorEventId() ?? n.anchorEventId);
		return x.loadedPosts = o.posts, n.relayFetchViewportCommit && o.didTrimForOlderAppend && (x.hasNewerLocal = !0), n.relayFetchViewportCommit?.onCommitted(), await R(e, o.posts, t), o.didDeferOlderPosts && (x.hasOlderLocal = !0), !0;
	}
	async function V(t) {
		let n = r(), i = m6(x.loadedPosts[0]);
		if (!n || !i) return !1;
		let a = ++M, o = tn, s = o ? await Sa(n, a) : null;
		if (o && !s) return await wa(), !1;
		let c = s?.visibleUntil ?? await ma(n, a), l = await hn.getNewerVisibleChunk({
			pubkeyHex: n,
			visibleUntil: c,
			cursor: i,
			limit: m
		}), d = x.loadedPosts, f = () => ui(n, a) && x.loadedPosts === d, p = u?.(l, f), h = p && await p.catch(() => void 0);
		if (!f()) return !1;
		if (l.length === 0) return x.hasNewerLocal = !1, !1;
		if (s && !xa(n, s)) return await wa(), !1;
		let g = t?.captureAnchorEventId();
		if (t && !g) return !1;
		let _ = x.loadedPosts, v = ro([...l, ..._], "newer");
		if (t && !v.some((e) => e.eventId === g) || t && !t.canCommitWindowChange("newer", _, v) || !f()) return !1;
		h?.(), x.loadedPosts = v;
		let y = Math.max(0, _.length + l.length - v.length);
		return s && (tn = {
			...s,
			reachedVisibleCount: Math.max(0, s.reachedVisibleCount - y),
			oldestCursor: m6(v[v.length - 1]) ?? s.oldestCursor
		}), y > 0 ? x.hasOlderLocal = !0 : s && tn && (x.hasOlderLocal = tn.totalVisibleCount > tn.reachedVisibleCount), t?.onCommitted(), s && v[0]?.eventId === s.latestEventId ? x.hasNewerLocal = !1 : await R(n, v, a, { skipOlderCheck: y > 0 || s !== null }), !(!e() || a !== M);
	}
	async function uo() {
		oi();
		let t = r(), n = i();
		if (!t || !n) return;
		wr();
		let o = ++en, s = ni("bootstrap"), l = Tr("syncing", s ? 2 : 1, !0);
		s && s.promise.then((e) => Er(l, !!e, e?.changed ?? !1));
		let u = ++St;
		$(xt, !0);
		let d = !1, f = !1;
		try {
			let i = await ma(t);
			if (!li(o) || !e() || r() !== t) return;
			let s = await pa(t, n, o);
			if (!s.isActive()) return;
			let l = ee.fetchLatest(n, {
				pubkeyHex: t,
				relayConfig: a(),
				reason: "bootstrap",
				limit: 150,
				timeoutMs: ue
			});
			dt = l;
			let u = await l.promise, p = {
				insertedCount: 0,
				updatedCount: 0,
				unchangedCount: 0,
				appliedDeletionCount: 0
			};
			if (!li(o) || dt !== l || (dt = null, !s.isActive() || u.status === "cancelled")) return;
			if (u.events.length > 0 || u.relayFetchCoverage?.length) {
				let e = await he(u, s);
				if (e.applied === !1 || !s.isActive()) return;
				p = e;
				let t = E3(u.events);
				t.length > 0 && await c(t);
			}
			if (!li(o) || !e()) return;
			let h = await ga(t, u);
			if (!li(o) || !e()) return;
			let g = h !== i;
			ea(u), await ei(async () => {
				s.isActive() && (x.searchQuery ? await vn(x.searchPage, x.searchQuery) : x.loadedPosts.length === 0 || !x.hasNewerLocal && (!W(D).length || x.loadedPosts.length <= m) ? await io({ forceTotalCount: p.insertedCount + p.updatedCount > 0 }) : (I({ force: p.insertedCount + p.updatedCount > 0 }), await R(t)));
			}), d = u.status === "success" && s.isActive(), f = p.insertedCount + p.updatedCount > 0 || g;
		} finally {
			u === St && $(xt, !1), Er(l, d, f);
		}
	}
	function fo(e, t) {
		return t === null ? e.at(-1) : e.find((e) => e.since <= t && e.until >= t) ?? e.filter((e) => e.until < t).at(-1) ?? e.at(-1);
	}
	function mo() {
		if (ce === null || le === void 0 && dt === null) return !1;
		let e = fo(W(oe), W(T));
		return e !== void 0 && W(E).some((t) => t.since <= e.until && t.until >= e.until) && (le === void 0 || e.until + 1 > le);
	}
	async function go() {
		let t = r(), n = i();
		if (!t || !n) return;
		wr();
		let o = ++en;
		ce = o;
		let s = ni("dialog-open-refresh"), l = Tr("syncing", s ? 2 : 1, !0);
		s && s.promise.then((e) => Er(l, !!e, e?.changed ?? !1));
		let u = ++St;
		$(xt, !0);
		let d = !1, f = !1;
		try {
			x.lastDialogOpenRefreshAt = Date.now();
			let s = Math.floor(x.lastDialogOpenRefreshAt / 1e3), l = A, u = a(), p = () => !j && l === A && li(o) && e() && r() === t && i() === n, h = await ca(t);
			if (!p() || !h) return;
			let g = h.expectedLocalRevision, _ = h.visibleUntil, v = h.externalContinuity, y = h.restoredRanges, b = W(T), S = fo(v, b), C = S && W(E).some((e) => e.since <= S.until && e.until >= S.until), w = S ? Math.min(S.until, s) + +!!C : void 0;
			if (le = w, !p()) return;
			if (w !== void 0 && w > s) {
				d = !0, ce = null;
				return;
			}
			let ee = s, te = s + 1, re = !1, O, ie = {
				insertedCount: 0,
				updatedCount: 0
			};
			for (;;) {
				let e = we.runAuthored(n, {
					ownerPubkeyHex: t,
					relayConfig: u,
					getRelayConfig: a,
					isActive: p,
					expectedLocalRevision: g,
					reason: re ? "dialog-open-catchup" : "dialog-open-refresh",
					...w === void 0 ? {} : { since: w },
					until: ee,
					limit: re ? 150 : 30,
					timeoutMs: xe,
					onSavedSelfPosts: c
				});
				dt = e;
				let r = await e.promise;
				if (!p() || dt !== e) return;
				if (dt = null, O = r.fetchResult, O.status === "cancelled") {
					ce = null;
					return;
				}
				if (ie.insertedCount += r.upsertSummary.insertedCount, ie.updatedCount += r.upsertSummary.updatedCount, w === void 0) break;
				let i = await sa(t);
				if (!p()) return;
				let o = i.find((e) => e.since <= s && e.until >= s)?.since ?? s + 1;
				if (o <= w || re && o >= te) break;
				te = o, ee = Math.min(s, te - 1), re = !0;
			}
			let ae = await ga(t, O);
			if (!li(o) || !e()) return;
			let oe = b === null ? ae : vi(f2(W(ne), y), b), se = x2({
				insertedCount: ie.insertedCount,
				updatedCount: ie.updatedCount,
				previousVisibleUntil: _,
				nextVisibleUntil: oe,
				searchQuery: x.searchQuery,
				loadedPostsLength: x.loadedPosts.length,
				hasNewerLocal: x.hasNewerLocal
			});
			if (ta(O), await ei(async () => {
				if (p()) {
					if (W(D).length && (x.loadedPosts.length > m || x.hasNewerLocal)) oi(), I({ force: se.didMateriallyChange }), await R(t);
					else if (se.applyAction === "reload-search-page") await vn(x.searchPage, x.searchQuery);
					else if (se.applyAction === "load-latest-visible-posts") {
						let e = se.didMateriallyChange && !se.didVisibleMateriallyChange;
						await io({
							forceTotalCount: se.didMateriallyChange,
							skipOlderAvailabilityCheck: e,
							awaitProgress: e,
							awaitAvailability: !0
						});
					} else se.applyAction === "refresh-count-and-availability" && (se.didMateriallyChange ? await io({
						forceTotalCount: se.didMateriallyChange,
						skipOlderAvailabilityCheck: !se.didVisibleMateriallyChange,
						awaitProgress: !se.didVisibleMateriallyChange,
						awaitAvailability: !0
					}) : (oi(), I({ force: se.didMateriallyChange }), await R(t)));
				}
			}), !p()) return;
			d = O.status === "success", f = se.didMateriallyChange, ce = null;
		} finally {
			u === St && $(xt, !1), Er(l, d, f);
		}
	}
	function _o() {
		return typeof x.lastDialogOpenRefreshAt != "number" || Date.now() - x.lastDialogOpenRefreshAt >= ba;
	}
	function vo(t, n) {
		if ($(et, !1), Te || !e() || r() !== t || !i()) return;
		if (Te = !0, n.length === 0) {
			uo();
			return;
		}
		let a = W(oe).at(-1)?.until, o = W(T), s = a !== void 0 && n.some((e) => e.createdAt > a) || o !== null && !W(oe).some((e) => e.since <= o && e.until >= o);
		if (Ee || s || _o()) Ee = !1, go();
		else {
			let e = ni("dialog-open-refresh");
			if (e) {
				let t = Tr("syncing", 1, !0);
				e.promise.then((e) => Er(t, !!e, e?.changed ?? !1));
			}
		}
	}
	async function yo() {
		if (!W(wn) || !W(cr)) return !1;
		let e = x.searchPage + 1;
		return _n(e, x.searchQuery);
	}
	async function bo(e) {
		if (W(wn)) return yo();
		if (x.sparseSource === "saved") {
			let e = r();
			return e ? B(e, ++M, { reason: "normal-older-reveal" }) : !1;
		}
		if (x.sparseSource === "jump") {
			let e = r();
			return e ? lo(e, ++M, { reason: "normal-older-reveal" }) : !1;
		}
		return co({
			reason: "normal-older-reveal",
			autoLoadViewportCommit: e
		});
	}
	async function xo() {
		oi();
		let e = r(), t = x.loadedPosts, n = m6(t[0]);
		if (!e || !n || typeof x.visibleUntil != "number") return !1;
		let i = ++M, a = await hn.getSparseChunk({
			pubkeyHex: e,
			visibleUntil: x.visibleUntil,
			cursor: n,
			direction: "newer",
			limit: m
		});
		if (!di(e, i, t)) return !1;
		if (a.length === 0) return x.hasNewerLocal = !1, !1;
		let o = ro([...a, ...t], "newer");
		return x.loadedPosts = o, await R(e, o, i), !0;
	}
	async function H() {
		if (oi(), r()) {
			if (x.searchQuery) await vn(x.searchPage, x.searchQuery);
			else if (x.sparseSource === "saved") {
				let e = r();
				if (!e) return;
				let t = await ma(e);
				I({ force: !0 }), await R(e), await no(e, t);
			} else await io({ forceTotalCount: !0 });
		}
	}
	function U(t) {
		let n = r(), a = E6(n);
		if (!n || !a) return;
		let o = ++ot, s = A;
		$(at, "loading"), nt = Promise.resolve(), $(et, Eo(() => !Te && !!i() && (Ee || _o() || ai.isConfigured(n))), !0), t().then(() => {
			if (e() && r() === n && it === a && o === ot) {
				if (A !== s && x.loadedPosts.length === 0) {
					U(t);
					return;
				}
				$(at, "ready");
			}
		}).catch(() => {
			e() && r() === n && it === a && o === ot && $(at, "failed");
		}).then(() => nt).then(() => {
			o === ot && $(et, !1);
		});
	}
	return X(() => {
		let t = Et(a()), n = r(), o = i(), s = ra();
		if ((t !== fe || n !== k || o !== pe) && (fe = t, k = n, pe = o, A += 1, Eo(() => {
			wr(), Tn(), wi(), x.syncStatus === "syncing" && (x.syncStatus = "idle");
		})), !e() || !n) return;
		let c = A, l = sn(a()), u = xn(async () => await na(n)).subscribe({
			next: async ([t, i, a, o, u]) => {
				if (a !== i.localRevision || ie !== null && a < ie || j || c !== A || !e() || r() !== n || u !== s || u !== ra()) return;
				let d = O(t.relays, l);
				if (S(W(ne), d) || $(ne, d, !0), S(W(E), i.ranges) || $(E, i.ranges, !0), ie !== null && ie !== a && ti(), ie = a, ia(o), mo() && go(), W(T) === null) return;
				let f = vi(W(se), W(T));
				f !== x.visibleUntil && (x.visibleUntil = f, oi(), me && R(n, x.loadedPosts, null, { deferDuringOlderRelayFetch: !0 }));
			},
			error: () => {}
		});
		return () => u.unsubscribe();
	}), X(() => {
		let e = E6(r());
		e !== st && (st = e, fi(), ti(), $(ct, null), lt = e, wr(), Tn(), wi(), _i(), En(), mi(), dn(), mn.resetOlderRevealRepairContext(), Te = !1, Ee = !1, rt = !1, it = null, ot += 1, $(at, "idle"));
	}), X(() => {
		let e = i();
		e !== an && (an = e, mn.resetOlderRevealRepairContext());
	}), X(() => {
		bi();
	}), X(() => {
		xi();
	}), X(() => {
		n() || Eo(Ei);
	}), X(() => {
		let t = tt.localRelayUrl, a = i();
		if (!e()) return;
		Eo(() => {
			let e = ai.getSessionGeneration();
			(t !== vt || a !== yt || e !== bt) && ti(), vt = t, yt = a, bt = e, $(ae, e, !0);
		});
		let o = ai.onSessionInvalidated(() => {
			let n = re !== null || ft !== null;
			ti(), $(ae, ai.getSessionGeneration(), !0), bt = W(ae);
			let o = r(), s = A, c = () => !j && e() && A === s && r() === o && i() === a && tt.localRelayUrl === t;
			n && c() && o && ma(o).then(() => {
				if (c()) return R(o);
			}).catch(() => void 0);
		});
		return () => {
			o(), Eo(() => {
				pt++, ft?.cancel(), ft = null, $(_t, !1), n() || ti();
			});
		};
	}), X(() => {
		if (e()) return () => {
			wr();
		};
	}), X(() => () => {
		mn.dispose();
	}), X(() => {
		if (!e()) mi();
		else return hi(), () => {
			mi();
		};
	}), X(() => {
		if (!e()) return;
		let t = x.searchInput.trim();
		t !== x.searchQuery && $(Ce, "loading");
		let n = setTimeout(() => {
			x.searchQuery = t;
		}, h);
		return () => {
			clearTimeout(n);
		};
	}), X(() => {
		if (!e() || W(wn)) return;
		let t = E6(r()) ?? "";
		if (rt && it === t) return;
		if (rt = !0, it = t, lt === t) {
			lt = null, U(io);
			return;
		}
		let n = function() {
			let e = o();
			return !e || e.mode !== "normal" || e.pubkeyHex !== r() ? null : e;
		}(), i = tr(r());
		z(i, n) ? (Ee = !0, s(), U(io)) : function(e) {
			return W(wn) || x.loadedPosts.length === 0 || !e ? !1 : x.loadedPosts.some((t) => t.eventId === e.anchor.eventId);
		}(n) ? U(() => oo(n, i)) : U(n ? () => so(n) : io);
	}), X(() => {
		e() || fi();
	}), X(() => {
		if (!e() || !W(N) || W(ge) !== E6(r())) return;
		let n = W(ir);
		if (n.length === 0 || !ve.canUsePersistentCache()) return;
		let i = t(n);
		if (i.length === 0) return;
		let a = [...i].sort().join("\0");
		a !== P && (P = a, Promise.resolve(ve.prefetchCachedMediaDescriptors(i)).catch(() => {}));
	}), ts(() => {
		j = !0, ti(), A += 1, wr(), Tn(), M += 1, be += 1, ot += 1, T4.clearCache?.(), $(at, "idle"), $(ge, null), $(N, !1);
	}), X(() => {
		if (e()) {
			if (!x.searchQuery) {
				let e = on !== "";
				if (fi(), be += 1, $(Se, !1), $(Ce, "idle"), T4.clearCache?.(), on = "", cn = !1, x.searchPage !== 1) {
					if (x.searchPage = 1, e) {
						let e = r();
						e && pi(e, () => ui(e, M), () => x.loadedPosts.length > 0);
					}
					return;
				}
				if (x.searchPosts = [], x.searchTotalCount = 0, x.searchTotalCountKnown = !1, x.searchHasNext = !1, e) {
					let e = r();
					e && pi(e, () => ui(e, M), () => x.loadedPosts.length > 0);
				}
			} else if (x.searchQuery !== on) fi(), on === "" && x.searchPosts.length === 0 && (x.searchPosts = x.loadedPosts), on = x.searchQuery, x.searchPage = 1, cn = !0, _n(1, x.searchQuery);
			else if (on = x.searchQuery, !cn) {
				cn = !0;
				let e = r(), t = x.searchQuery, n = ++be, i = x.searchPosts.length > 0;
				e && i && pi(e, () => gn(n, t, e), () => x.searchPosts.length > 0), vn(x.searchPage, t, n);
			}
		}
	}), {
		state: x,
		get isSearchMode() {
			return W(wn);
		},
		get posts() {
			return W(ir);
		},
		get displayTotalCount() {
			return W(ar);
		},
		get displayTotalCountKnown() {
			return W(wn) ? x.searchTotalCountKnown : x.totalCountKnown;
		},
		get displayTotalCountStatus() {
			return W(wn) ? x.searchTotalCountKnown ? "ready" : W(Ce) === "failed" ? "failed" : "loading" : x.totalCountStatus;
		},
		get canLoadOlder() {
			return W(lr);
		},
		get canLoadNewer() {
			return W(ur);
		},
		get canReturnToLatest() {
			return W(dr);
		},
		get canJumpToOldest() {
			return W(pr);
		},
		get canFetchOlderFromRelays() {
			return W(mr);
		},
		get isFetchingOlderFromRelays() {
			return W(hr);
		},
		get isFetchingFromRelays() {
			return W(gr);
		},
		get isRefetchingAroundCurrentView() {
			return W(rr);
		},
		get showLocalExhaustedState() {
			return W(_r);
		},
		get isOlderLocalAvailabilityKnown() {
			return W(C);
		},
		get showSavedPostsBoundary() {
			return W(vr);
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
			return W(br);
		},
		get showStatusLoader() {
			return W(Sr);
		},
		get isSearchPageLoading() {
			return W(Se);
		},
		get searchResultStatus() {
			return W(Ce);
		},
		get initialLocalLoadStatus() {
			return W(at);
		},
		get canRefetchAroundCurrentView() {
			return W(yr);
		},
		get currentViewRefetchStatusMessageKey() {
			return x.currentViewRefetchMessageKey;
		},
		get currentViewRefetchStatusMessageValues() {
			return W(Cr);
		},
		prepareForClose: function() {
			ti(), A += 1;
			let e = Ci();
			return wr(), Tn(), wi(), eo(), T4.clearCache?.(), mn.resetOlderRevealRepairContext(), e;
		},
		suspend: function() {
			A++, wr(), Tn(), wi(), eo(), ot++, W(at) === "loading" && ($(at, "idle"), rt = !1), x.syncStatus = "idle", En(), mi(), mn.resetOlderRevealRepairContext();
		},
		loadOlder: async function(t) {
			if (!W(wn) && W(D).length) {
				let n = !1, i = r();
				return await ei(async () => {
					!j && e() && r() === i && (n = await bo(t));
				}), n;
			}
			return bo(t);
		},
		loadNewer: async function(e) {
			return W(wn) ? Promise.resolve(!W(wn) || !W(or) ? !1 : (--x.searchPage, !0)) : x.sparseSource === "saved" ? xo() : V(e);
		},
		returnToLatest: async function() {
			return W(wn) ? Promise.resolve(!W(wn) || !W(sr) ? !1 : (x.searchPage = 1, !0)) : (await io(), !0);
		},
		showSavedOlderPosts: async function() {
			let t = r();
			if (!t) return !1;
			let n = await fa(t);
			if (typeof n != "number") return !1;
			let i = ++M, a = await hn.getSparseChunk({
				pubkeyHex: t,
				visibleUntil: n,
				direction: "latest",
				limit: m
			});
			return !e() || r() !== t || i !== M ? !1 : a.length === 0 ? (x.hasSavedPostsOutsideVisibleRange = !1, !1) : (x.listingMode = "sparse", x.sparseSource = "saved", ri(a), I(), await R(t, a, i), await no(t, n, i), !0);
		},
		jumpToOldest: async function() {
			if (W(wn) || !W(pr)) return !1;
			if (x.listingMode === "sparse") {
				oi();
				let t = r();
				if (!t) return !1;
				let n = ++M, i = await hn.getOldestVisibleChunk({
					pubkeyHex: t,
					visibleUntil: x.visibleUntil,
					limit: m,
					query: { contiguous: !1 }
				});
				return !e() || n !== M || i.length === 0 ? !1 : (I(), x.loadedPosts = i, dn(), x.hasOlderLocal = !1, await R(t, i, n, { skipOlderCheck: !0 }), !0);
			}
			oi();
			let t = r();
			if (!t) return !1;
			let n = ++M, i = await ma(t, n), a = await hn.getOldestVisibleChunk({
				pubkeyHex: t,
				visibleUntil: i,
				limit: m
			});
			return !e() || n !== M ? !1 : a.length === 0 ? (I(), x.loadedPosts = [], x.hasOlderLocal = !1, x.hasNewerLocal = !1, !1) : (I(), x.listingMode = "contiguous", x.sparseSource = null, x.loadedPosts = a, dn(), x.hasOlderLocal = !1, await R(t, a, n, { skipOlderCheck: !0 }), !0);
		},
		jumpToCreatedAt: yn,
		jumpToEventId: bn,
		fetchOlderFromRelays: async function(t = {}) {
			let n = r(), o = i();
			if (!e() || !n || !W(mr)) return !1;
			let s = !!o && !W(xt) && !ln.exhausted, c = !W(_t) && W(gt) && ai.isConfigured(n);
			if (!s && !c) return !1;
			let l = Tr("older-syncing", Number(s) + Number(c)), u = s ? ++en : en, d = A, f = Et(a()), p = () => !j && d === A && li(u) && e() && r() === n && i() === o && Et(a()) === f, m = c ? ni("older-backfill", { until: W(mt) ?? Math.floor(Date.now() / 1e3) }, t) : null;
			if (c && (m?.promise ?? Promise.resolve(null)).then((e) => Er(l, !!e, e?.changed ?? !1)), s && o) {
				let e = ++St;
				$(xt, !0);
				let r = !0;
				fn(n, o, u, p, t, (e) => {
					r = e;
				}).then((e) => Er(l, r && p(), e)).catch(() => Er(l, !1, !1)).finally(() => {
					e === St && $(xt, !1);
				});
			}
			return l.promise;
		},
		refetchAroundCurrentView: nr,
		resetSearchState: gi,
		refreshAfterLocalImport: async function(t) {
			let n = r();
			if (!n || !e()) return;
			let i = A;
			if (t?.localRevision !== void 0 && await Sn.getLocalRevision(n) !== t.localRevision || j || i !== A || r() !== n || !e() || (t?.restoredRangeChanged && await la(n), j || i !== A || r() !== n || !e())) return;
			let a = t?.restoredRangeChanged === !0 && mo();
			if (a && (wr(), x.syncStatus = "idle"), wi(), t?.restoredRangeChanged && t.insertedPostCount + t.updatedPostCount + t.appliedDeletionPostCount === 0 ? (await ma(n), await R(n)) : await H(), t?.localRevision !== void 0 && await Sn.getLocalRevision(n) !== t.localRevision) return;
			let o = x.loadedPosts[0]?.createdAt, s = o === void 0 ? void 0 : W(oe).find((e) => e.since <= o && e.until >= o), c = !W(wn) && x.listingMode === "contiguous" && o !== void 0 && W(T) !== null && (!s || s.since > W(T));
			t?.restoredRangeChanged && (a || c && ce === null) && !j && i === A && r() === n && e() && go();
		},
		refreshAfterRelayScan: async function(t) {
			let n = r(), i = A, a = M, o = () => !j && e() && r() === n && i === A && a === M;
			if (!n || n !== t.ownerPubkeyHex || !o() || await Sn.getLocalRevision(n) !== t.localRevision || !o()) return;
			if (wi(), oi(), a = M, x.searchQuery) {
				await vn(x.searchPage, x.searchQuery);
				return;
			}
			let s = x.loadedPosts, c = await ii(n, s);
			if (!o() || x.loadedPosts !== s) return;
			if (ri(c), !s.length) {
				await io({ forceTotalCount: !0 });
				return;
			}
			let l = await ma(n);
			o() && (I({ force: !0 }), await R(n, x.loadedPosts, a), o() && await no(n, l, a));
		},
		deleteLocalHistory: async function() {
			let t = r();
			if (!t) return !1;
			wr(), Tn(), wi();
			let n = A, i = () => !j && e() && r() === t && n === A;
			return we.cancelOwnerTasks(t), (await Promise.allSettled([hn.deleteLocalHistoryForPubkey(t)])).some((e) => e.status === "rejected") ? (i() && (e() && r() === t && (eo(), Ea({
				known: x.totalCountKnown,
				status: "failed"
			})), En(), x.currentViewRefetchMessageKey = "postHistory.deleteLocalHistoryFailed", x.currentViewRefetchMessageValues = null), !1) : (function(e) {
				b2(e), function(e) {
					let t = E6(e);
					t && T6.delete(t);
				}(e);
			}(t), i() && (wi(), Si(), x.currentViewRefetchMessageKey = "postHistory.deleteLocalHistorySuccess", x.currentViewRefetchMessageValues = null, function(e) {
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
			}(t)), !0);
		},
		patchDeletedPost: function(e, t, n) {
			let r = (r) => nb(r, e, t, n), i = r(x.loadedPosts);
			i !== x.loadedPosts && (x.loadedPosts = i);
			let a = r(x.searchPosts);
			a !== x.searchPosts && (x.searchPosts = a);
		}
	};
}
var ab = /* @__PURE__ */ new Map();
function ob(e) {
	if (typeof e != "string") return null;
	let t = e.trim();
	return t.length > 0 ? t : null;
}
function sb(e) {
	return typeof e == "string" ? e.trim() : "";
}
function cb(e) {
	let t = ob(e.pubkeyHex);
	if (!t) return null;
	let n = e.mode === "search" ? sb(e.searchQuery) : "";
	return `${t}:${e.mode}:${n}`;
}
function lb(e) {
	let t = cb(e);
	if (!t) return null;
	let n = ab.get(t);
	return n ? {
		...n,
		anchor: { ...n.anchor }
	} : null;
}
function ub(e) {
	let t = ob(e.pubkeyHex);
	if (t) {
		if (e.mode) {
			let n = cb({
				pubkeyHex: t,
				mode: e.mode,
				searchQuery: e.searchQuery
			});
			n && ab.delete(n);
		} else for (let e of ab.keys()) e.startsWith(`${t}:`) && ab.delete(e);
	}
}
var db = 1, fb = 2, pb = 12, mb = 48;
function hb(e, t, n, r) {
	return (e === "older" ? t : n) + fb >= r;
}
function gb({ getShow: e, getPubkeyHex: t, getPosts: n, getLocale: r, getContainer: i, getIsSearchMode: a, getSearchQuery: o }) {
	let s = 0, c = !1, l = null, u = null, d = () => {
		let t = s;
		return () => e() && t === s;
	};
	function f() {
		s++, l = null, u = null, E();
	}
	ts(f);
	let p = Q(null), m = Q(!0), h = Q(!0), g = null, _ = Q(null), v = !1, y = null;
	function b() {
		return a() ? "search" : "normal";
	}
	function x() {
		return a() ? o() : "";
	}
	function S() {
		return lb({
			pubkeyHex: t(),
			mode: b(),
			searchQuery: x()
		});
	}
	function C() {
		u = null;
		let e = i();
		e && (e.scrollTop = 0, ee(), T(), E(), ne());
	}
	function w() {
		u = null;
		let e = i();
		e && (e.scrollTop = e.scrollHeight, ee(), T(), E(), ne());
	}
	function ee() {
		let e = i();
		e ? $(m, e.scrollTop <= db) : $(m, !0);
	}
	function T() {
		let e = i();
		if (!e) {
			$(h, !0);
			return;
		}
		let t = e.scrollHeight - e.clientHeight - e.scrollTop;
		$(h, t <= fb);
	}
	function te() {
		let e = i();
		if (!e) return null;
		let t = e.getBoundingClientRect(), n = t.top + pb, r = Array.from(e.querySelectorAll("[data-post-history-event-id]")), a = 0, o = r.length, s = t.top + db;
		for (; a < o;) {
			let e = Math.floor((a + o) / 2);
			r[e].getBoundingClientRect().bottom > s ? o = e : a = e + 1;
		}
		let c = null;
		for (let e = a; e < r.length; e += 1) {
			let i = r[e], a = i.getBoundingClientRect();
			if (a.top >= t.bottom - db) break;
			let o = Number(i.dataset.postHistoryPostedAt);
			if (Number.isFinite(o)) {
				if (a.top <= n && a.bottom > n) return o;
				c === null && (c = o);
			}
		}
		return c;
	}
	function ne() {
		if (!e() || n().length === 0) {
			$(p, null);
			return;
		}
		let t = te();
		$(p, t === null ? null : En(t, r()), !0);
	}
	function E() {
		g !== null && (cancelAnimationFrame(g), g = null);
	}
	function D() {
		e() && (E(), g = requestAnimationFrame(() => {
			g = null, ne();
		}));
	}
	function re(e, t) {
		return Array.from(e.querySelectorAll("[data-post-history-event-id]")).find((e) => e.dataset.postHistoryEventId === t) ?? null;
	}
	function O() {
		let e = i();
		if (!e) return null;
		let t = e.getBoundingClientRect(), n = Array.from(e.querySelectorAll("[data-post-history-event-id]"));
		for (let e of n) {
			let n = e.dataset.postHistoryEventId;
			if (!n) continue;
			let r = e.getBoundingClientRect();
			if (r.bottom > t.top + db && r.top < t.bottom - db) return {
				eventId: n,
				offsetTop: r.top - t.top
			};
		}
		return null;
	}
	function ie(t, n = {}) {
		let r = i();
		if (!t || !e() || !r) return !1;
		n.flushUpdates !== !1 && Ea();
		let a = re(r, t.eventId);
		if (!a) return !1;
		let o = r.getBoundingClientRect(), s = a.getBoundingClientRect().top - o.top;
		return r.scrollTop += s - t.offsetTop, D(), !0;
	}
	function ae(e, t) {
		let n = i();
		return n ? Array.from(n.querySelectorAll("[data-post-history-thread-anchor-event-id]")).find((n) => n.dataset.postHistoryThreadAnchorScopeId === e && n.dataset.postHistoryThreadAnchorEventId === t) ?? null : null;
	}
	function oe(e, t) {
		let n = ae(e, t);
		return n ? {
			scopeEventId: e,
			eventId: t,
			top: n.getBoundingClientRect().top
		} : null;
	}
	function se(t, n = !0) {
		let r = i();
		if (!t || !e() || !r) return !1;
		n && Ea();
		let a = ae(t.scopeEventId, t.eventId);
		if (!a) return !1;
		let o = a.getBoundingClientRect().top - t.top;
		return Math.abs(o) < .5 || (r.scrollTop += o, D(), ee(), T()), !0;
	}
	return X(() => {
		e() ? v || (v = !0, $(_, S(), !0), y = null) : (v = !1, $(_, null), y = null, $(p, null), E());
	}), X(() => {
		if (!e() || !function(e) {
			return !!e && n().some((t) => t.eventId === e.anchor.eventId);
		}(W(_))) return;
		let t = W(_), r = `${t.pubkeyHex}:${t.mode}:${t.searchQuery}:${t.anchor.eventId}:${t.savedAt}`;
		if (y === r) return;
		let i = d();
		ho().then(() => {
			i() && W(_) === t && (ie(t.anchor), y = r, $(_, null));
		});
	}), X(() => {
		if (!e()) {
			$(p, null), E();
			return;
		}
		i(), n(), r();
		let t = d();
		return ho().then(() => {
			t() && (u === "top" ? C() : u === "bottom" ? w() : (ne(), ee(), T()));
		}), () => {
			E();
		};
	}), {
		suspend: f,
		get currentMonthLabel() {
			return W(p);
		},
		get isHistoryScrolledToTop() {
			return W(m);
		},
		get isHistoryScrolledToBottom() {
			return W(h);
		},
		readCurrentSessionScrollState: S,
		saveCurrentSessionScrollAnchor: function() {
			let e = O();
			e && function(e) {
				let t = cb(e), n = ob(e.pubkeyHex);
				t && n && ab.set(t, {
					pubkeyHex: n,
					mode: e.mode,
					searchQuery: e.mode === "search" ? sb(e.searchQuery) : "",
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
			ub({
				pubkeyHex: t(),
				mode: b(),
				searchQuery: x()
			}), $(_, null), y = null;
		},
		clearAllSessionScrollAnchorsForCurrentPubkey: function() {
			ub({ pubkeyHex: t() }), $(_, null), y = null;
		},
		handleHistoryScroll: function() {
			ee(), T(), W(h) ? (E(), ne(), Ea()) : D();
		},
		resetHistoryScrollSoon: function() {
			u = "top";
			let e = d();
			ho().then(() => {
				e() && u === "top" && C();
			});
		},
		resetHistoryScrollToBottomSoon: function() {
			u = "bottom";
			let e = d();
			ho().then(() => {
				e() && u === "bottom" && w();
			});
		},
		captureHistoryEventViewportTop: function(e) {
			let t = i();
			return t ? re(t, e)?.getBoundingClientRect().top ?? null : null;
		},
		scrollHistoryEventToViewportTopSoon: function(e, t = null) {
			u = null;
			let n = d();
			ho().then(() => {
				if (!n()) return;
				let r = i();
				if (!r) return;
				let a = r.getBoundingClientRect().top;
				ie({
					eventId: e,
					offsetTop: t === null ? 0 : Math.min(Math.max(t - a, 0), Math.max(r.clientHeight - mb, 0))
				});
			});
		},
		captureHistoryScrollAnchor: O,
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
				return hb("older", r.scrollTop, 0, o);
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
			return hb("newer", 0, r.scrollHeight - r.clientHeight - r.scrollTop, f);
		},
		restoreHistoryScrollAnchor: ie,
		preserveThreadParentToggleScroll: async function(e, t, n) {
			let r = i();
			if (!r) {
				await n();
				return;
			}
			let a = d(), o = oe(e, t), s = {
				scopeEventId: e,
				eventId: t,
				container: r,
				scrollTop: null
			};
			l = s;
			try {
				let e = n();
				await ho(), a() && l === s && i() === r && (se(o), s.scrollTop = r.scrollTop), await e;
			} finally {
				await ho(), l === s && (l = null);
			}
		},
		preserveRelatedLayoutScroll: function(e) {
			let t = i();
			if (!t || c || l?.scrollTop === null) return;
			let n = d(), r = t.scrollTop, a = l, o = a?.container === t && a.scrollTop === r ? oe(a.scopeEventId, a.eventId) : null, s = o ? null : O();
			(o || s) && (c = !0, ho().then(() => {
				c = !1, n() && e() && i() === t && (t.scrollHeight, Math.abs(t.scrollTop - r) >= .5 || (o ? se(o, !1) : ie(s, { flushUpdates: !1 })));
			}));
		}
	};
}
function _b(e) {
	let t = Q(null), n = Q(0), r = null, i = null, a = 0;
	return X(() => {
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
			return W(t);
		},
		get resizeGeneration() {
			return W(n);
		}
	};
}
var vb = 2, yb = 5;
function bb(e) {
	let { direction: t, root: n, sentinel: r, rootHeight: i, resizeGeneration: a, previousContext: o } = e, s = o?.scrollTop, c = o?.root === n && o.sentinel === r && o.resizeGeneration !== a, l = !0, u = !1, d = !1, f = n.scrollTop, p = () => {
		e.setSentinelIntersecting(!1), e.clearAwaitingExit(), u = !1, d = !1;
	}, m = () => {
		l && !u && (t === "newer" && e.isAwaitingExit() || e.canAutoLoad() && (e.isAutoLoading() ? d = !0 : t === "older" && e.isAwaitingExit() || (d = !1, e.load())));
	}, h = () => typeof s == "number" && (t === "older" ? n.scrollTop <= s : n.scrollTop >= s), g = Ec({
		root: n,
		sentinel: r,
		edge: t === "older" ? "bottom" : "top",
		prefetchDistance: i * vb,
		scrollPrefetchDistance: i * (t === "older" ? yb : vb),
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
function xb(t, n) {
	let a = n.relayConfig, o = [...n.relayHints, ...n.knownChildren.flatMap((e) => e.relayUrls)], s = a ? [...wc.extractReadRelays(a), ...wc.extractWriteRelays(a)] : [], c = wc.sanitizeExternalRelayUrls([...o, ...s], { limit: 8 }), l = wc.sanitizeExternalRelayUrls(e(o, 8) ?? (c.length ? c : F), { limit: 8 }), u = {
		eventId: n.event.id,
		targetAuthorPubkey: n.event.pubkey,
		targetKind: n.event.kind
	}, f = d({ event: n.event }), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Set(), g = !1, _ = Date.now(), v = new oi(3e3, () => {
		[...h].forEach((e) => e());
	}), y = (e, t) => {
		let n = e.get(t.event.id);
		(!n || gc(n.event, t.event)) && e.set(t.event.id, {
			event: t.event,
			relayUrls: [.../* @__PURE__ */ new Set([...n?.relayUrls ?? [], ...t.relayUrls])]
		});
	}, b = (e) => {
		if (i(e.kind)) {
			let t = gr(e).reference;
			return !!t && ct(t, u);
		}
		return !!f && yr({
			child: e,
			parent: f
		}).valid;
	}, x = (e) => new Promise((i) => {
		let a = `related-${Date.now()}-${Math.random().toString(36).slice(2)}`, o = bn(a), s, c = /* @__PURE__ */ new Map(), u = !1, d, f, m = (e) => {
			u || (u = !0, d?.unsubscribe(), f?.unsubscribe(), h.delete(g), i(e));
		}, g = () => m("cancelled");
		h.add(g);
		try {
			if (f = t.createAllMessageObservable().subscribe((e) => {
				Array.isArray(e.message) && e.message[1] === `${a}:0` && e.message[0] === "EVENT" && c.set(e.from, (c.get(e.from) ?? 0) + 1);
			}), d = r(t, o, { on: { relays: l } }, {
				operation: v,
				deadlineAt: _ + 2e3,
				quorum: !1,
				source: (e, n) => di(t, e, n),
				onEnd: (e) => {
					s = e;
				}
			}).subscribe({
				next: (e) => {
					!u && b(e.event) && y(p, {
						event: e.event,
						relayUrls: [e.from]
					});
				},
				complete: () => m(s?.complete && [...c.values()].every((e) => e < 100) ? "success" : "partial"),
				error: () => m("failed")
			}), u) {
				d.unsubscribe();
				return;
			}
			o.emit({
				kinds: e,
				"#e": [n.event.id],
				limit: 100
			}), o.over();
		} catch {
			m("failed");
		}
	}), S = async (e, n) => {
		if (!e.length) return "success";
		if (n <= 0) return "partial";
		if (g) return "cancelled";
		let r = ot.fetchDeletionRequests(t, {
			targets: e.map((e) => ({ event: e })),
			relayHints: l,
			relayConfig: a,
			requireRelayEose: !0,
			timeoutMs: Math.max(1, n),
			operation: v,
			deadlineAt: Date.now() + n
		});
		h.add(r.cancel);
		let i = await r.promise;
		return h.delete(r.cancel), i.events.forEach((e) => y(m, e)), i.status === "success" ? "success" : i.status === "cancelled" ? "cancelled" : "partial";
	};
	return {
		promise: (async () => {
			let e = [n.event, ...n.knownChildren.filter((e) => b(e.event)).map((e) => e.event)], t = n.event.kind === 42 ? [42] : n.event.kind === 1111 ? [1111] : [1, 1111], r = await Promise.all([
				x(t),
				x([7]),
				S(e, Math.max(0, 2e3 - (Date.now() - _))),
				M(n.event.kind) ? x([ir]) : Promise.resolve("success")
			]), i = new Set(e.map((e) => e.id)), a = [...p.values()].map((e) => e.event).filter((e) => !i.has(e.id));
			return g || r.push(await S(a, Math.min(1e3, Math.max(0, 3e3 - (Date.now() - _))))), v.finish(), {
				status: g ? "cancelled" : r[0] === "failed" && r[1] === "failed" && !p.size && !m.size ? "failed" : r.every((e) => e === "success") ? "success" : "partial",
				events: [...p.values()],
				deletions: [...m.values()],
				targets: [...e, ...a],
				fetchedAt: Date.now(),
				repliesComplete: r[0] === "success"
			};
		})(),
		cancel() {
			g = !0, [...h].forEach((e) => e()), v.finish("cancelled");
		}
	};
}
var Sb = 86400, Cb = 6e3, wb = 8;
function Tb(e) {
	return Number.isFinite(e) ? Math.max(1, Math.trunc(e ?? 100)) : 100;
}
function Eb(e) {
	return Array.from(e.values()).map((e) => ({
		parentEventId: e.parentEventId,
		event: e.event,
		relayUrls: Array.from(e.relayUrls).sort((e, t) => e.localeCompare(t))
	})).sort((e, t) => e.event.created_at === t.event.created_at ? e.event.id.localeCompare(t.event.id) : e.event.created_at - t.event.created_at);
}
function e8(e) {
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
var t8 = new class {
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
		let n = bn(), i = e8(t), a = new Map(i.map((e) => [e.eventId, e])), o = i.map((e) => e.eventId), s = this.resolveRelayUrls([...t.relayHints ?? [], ...i.flatMap((e) => e.relayHints)], t.relayConfig, t.relayLimit), c = Tb(t.limit), l = Math.max(0, Math.trunc(Math.min(...i.map((e) => e.createdAt))) - Sb), u = /* @__PURE__ */ new Map(), d = !1, f, p, m, h = () => {
			p?.unsubscribe?.(), p = void 0;
		}, g = (e) => ({
			status: e === "failed" && u.size > 0 ? "partial" : e,
			events: Eb(u),
			fetchedAt: this.now(),
			relayUrls: s
		}), _ = (e) => (t) => {
			d || (d = !0, h(), e(g(t)));
		};
		return {
			promise: new Promise((d) => {
				let h = _(d);
				m = h;
				try {
					if (o.length === 0) {
						h("success");
						return;
					}
					p = r(e, n, { on: s.length > 0 ? { relays: s } : { defaultReadRelays: !0 } }, {
						timeoutMs: Math.min(6e3, t.timeoutMs ?? Cb),
						quorum: !0,
						source: (t, n) => di(e, t, n),
						setTimeoutFn: this.setTimeoutFn,
						clearTimeoutFn: this.clearTimeoutFn,
						onEnd: (e) => {
							f = e;
						}
					}).subscribe({
						next: (e) => {
							this.handlePacket(u, a, e);
						},
						complete: () => h(f && !f.complete ? "failed" : "success"),
						error: (e) => {
							this.console.error("post_history_reply_fetch_error", e), h("failed");
						}
					});
					let d = Array.from(new Set(i.flatMap((e) => e.eventKind === 42 ? [42] : e.eventKind === 1 ? [1, 1111] : e.eventKind === 1111 ? [1111] : []))).sort();
					n.emit({
						kinds: d,
						"#e": o,
						since: l,
						limit: c
					}), n.over();
				} catch (e) {
					this.console.error("post_history_reply_fetch_request_error", e), h("failed");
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
		let i = yc(r).parentId, a = i ? t.get(i) : null;
		if (!a || !yr({
			child: r,
			parent: a
		}).valid) return;
		let o = wc.sanitizeExternalRelayUrls(typeof n.from == "string" ? [n.from] : [], { limit: 1 })[0], s = e.get(r.id);
		s ? gc(s.event, r) ? o && s.relayUrls.add(o) : this.console.warn("post_history_reply_fetch_packet_conflict", r.id) : e.set(r.id, {
			parentEventId: a.eventId,
			event: r,
			relayUrls: new Set(o ? [o] : [])
		});
	}
	resolveRelayUrls(t, n, r) {
		let i = Number.isFinite(r) ? Math.max(1, Math.trunc(r ?? wb)) : wb, a = e(t, i);
		if (a) return a;
		let o = n ? [...wc.extractReadRelays(n), ...wc.extractWriteRelays(n)] : [], s = wc.sanitizeExternalRelayUrls([...t ?? [], ...o], { limit: i });
		return s.length > 0 ? s : wc.sanitizeExternalRelayUrls(F, { limit: i });
	}
}();
function n8(e) {
	return typeof e == "number" && Number.isFinite(e);
}
function r8(e) {
	if (!e || typeof e != "object") return !1;
	let t = e;
	return typeof t.parentEventId == "string" && (t.completeness === "complete" || t.completeness === "partial") && n8(t.fetchedAt) && n8(t.requestStartedAt) && t.schemaVersion === 1;
}
function i8(e, t) {
	return e ? e.requestStartedAt > t.requestStartedAt || e.requestStartedAt === t.requestStartedAt && e.completeness === "complete" && t.completeness === "partial" : !1;
}
var a8 = new class {
	db;
	now;
	constructor(e = si, t = Date.now) {
		this.db = e, this.now = t;
	}
	async get(e) {
		if (!e) return null;
		let t = await this.db.postHistoryDirectReplyFetchMeta.get(e);
		return !t || !r8(t.value) ? null : {
			...t.value,
			updatedAt: t.updatedAt
		};
	}
	async getForParentEventIds(e) {
		let t = Array.from(new Set(e.filter((e) => !!e)));
		return t.length === 0 ? [] : (await this.db.postHistoryDirectReplyFetchMeta.bulkGet(t)).flatMap((e) => !e || !r8(e.value) ? [] : [{
			...e.value,
			updatedAt: e.updatedAt
		}]);
	}
	async save(e) {
		return !e.parentEventId || !n8(e.fetchedAt) || !n8(e.requestStartedAt) ? null : this.db.transaction("rw", this.db.postHistoryDirectReplyFetchMeta, async () => {
			let t = await this.get(e.parentEventId);
			if (i8(t, e)) return t;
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
}(), o8 = {
	totalCount: 0,
	groups: []
};
function s8(e) {
	if (!pa(e.content)) return;
	let t = Ce(e.content);
	if (t) return ln(e.tags ?? []).get(t)?.url;
}
function c8(e) {
	if (e.length === 0) return o8;
	let t = [], n = /* @__PURE__ */ new Map(), r = 0;
	for (let i of e) {
		if (i.kind !== 7) continue;
		r += 1;
		let e = s8(i), a = n.get(i.content);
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
	return r === 0 ? o8 : {
		totalCount: r,
		groups: t
	};
}
function l8(e, t, n) {
	return !t || !n ? !1 : !!e[t]?.[n];
}
function u8(e, t) {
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
function d8(e, t) {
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
function f8(e) {
	let t = /* @__PURE__ */ new Set();
	for (let [n, r] of Object.entries(e.parentByChildId)) {
		if (r !== e.eventId) continue;
		let i = e.nodesById[e.eventId];
		e.authorPubkey && i && i.authorPubkey !== e.authorPubkey || t.add(n);
	}
	return t;
}
function p8(e, t, n) {
	let r = [];
	for (let i of e) t.has(n(i)) && r.push(i);
	return r;
}
function m8(e, t) {
	return {
		...e,
		loadingChildren: t.showInitialLoading,
		revalidatingChildren: !t.showInitialLoading,
		visibleChildren: t.prefetchOnly ? e.visibleChildren : e.visibleChildren || t.showInitialLoading,
		childrenError: null
	};
}
function h8(e, t = {}) {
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
function g8(e, t) {
	return {
		...e,
		loadingChildren: !1,
		revalidatingChildren: !1,
		visibleChildren: e.visibleChildren,
		childrenError: t.nextError
	};
}
function _8(e) {
	return wc.sanitizeExternalRelayUrls(e, { limit: 8 });
}
function v8(e) {
	return Array.from(new Set(e));
}
function y8(e) {
	return e?.completeness === "complete" ? e.fetchedAt : null;
}
function b8(e) {
	let t = e.map((e) => e.fetchedAt).filter((e) => Number.isFinite(e));
	return t.length > 0 ? Math.max(...t) : null;
}
function x8(e, t) {
	let n = new Set(t), r = /* @__PURE__ */ new Map();
	for (let t of e) {
		if (!n.has(t.parentEventId)) continue;
		let e = r.get(t.parentEventId) ?? [];
		e.push(t), r.set(t.parentEventId, e);
	}
	for (let e of r.values()) e.sort((e, t) => e.createdAt === t.createdAt ? e.eventId.localeCompare(t.eventId) : e.createdAt - t.createdAt);
	return r;
}
function S8(e) {
	let t = d({
		event: e.parentNode.event,
		relayHints: e.parentNode.relayUrls
	});
	return !!t && yr({
		child: da(e.record),
		parent: t
	}).valid;
}
function C8(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), o = (e, t) => {
		a.set(e, _8([...a.get(e) ?? [], ...t]));
	};
	for (let a of e.parentEventIds) {
		let s = e.anchorNodesByParentId.get(a);
		if (!s) continue;
		let c = sa(s.event);
		c && o(c, s.relayUrls);
		let l = [], u = [];
		for (let t of e.visibleRecordsByParentId.get(a) ?? []) t.kind === 7 ? (l.push(t), t.authorPubkey && (i.add(t.authorPubkey), o(t.authorPubkey, s.relayUrls))) : [
			1,
			42,
			1111
		].includes(t.kind) && (S8({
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
function w8(e, t) {
	let n = (t) => {
		let n = e.nodesById[t];
		return n ? l8(e.deletedEventIdsByPubkey, n.authorPubkey, t) : !1;
	}, r = { ...e.nodesById }, i = { ...e.parentByChildId }, a = { ...e.childrenByParentId }, o = { ...e.expansionByAnchorNodeKey }, s = { ...e.reactionSummaryByParentId }, c = { ...e.reactionRecordsByParentId }, l = { ...e.reactionProfilesByPubkey }, u = { ...e.reactionReadModelByParentId }, d = !1, f = !1, p = !1, m = !1, h = /* @__PURE__ */ new Map(), g = (e) => {
		let t = yn(r[e.eventId], e);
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
		s[e] = c8(i), c[e] = i;
	}
	for (let [e, n] of Object.entries(t.cachedReactionProfilesByPubkey)) l[e] = n;
	for (let n of t.targetParentIds) {
		if (!t.anchorNodesByParentId.get(n)) continue;
		let r = [], i = [];
		for (let a of t.directReplyRecordsByParentId.get(n) ?? []) {
			let t = da(a);
			if (l8(e.deletedEventIdsByPubkey, t.pubkey, t.id)) continue;
			let o = g(ya({
				event: t,
				relayUrls: _8(a.relayUrls),
				sources: ["reply-db", "inbound-sync"]
			}));
			o.eventId !== n && (_(o.eventId, n), i.push(o.eventId), r.push(a));
		}
		h.set(n, i);
		let a = t.metadataByParentId.get(n) ?? null, s = t.metadataReadFailedParentIds.has(n);
		if (r.length === 0 && !a) continue;
		let c = t.postsByParentId.get(n);
		if (!c) continue;
		let l = dn(c.eventId, n), u = o[l] ?? oa();
		o[l] = a?.completeness === "partial" && r.length === 0 ? {
			...u,
			loadedChildren: !1,
			loadingChildren: !1,
			revalidatingChildren: !1,
			childrenError: null,
			lastFetchedChildrenAt: null
		} : h8(u, { lastFetchedChildrenAt: s ? null : a ? y8(a) : b8(r) }), m = !0;
	}
	for (let [e, t] of h) {
		let i = a[e] ?? [];
		a[e] = et(v8([...i, ...t]).filter((t) => t !== e && !n(t)), r), p = !0;
	}
	for (let [e, n] of t.knownNodeProfilesByPubkey) if (n) for (let [t, i] of Object.entries(r)) sa(i.event) === e && (r[t] = yn(i, {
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
function T8(e) {
	return {
		eventId: e.batchEventIds[0] ?? "",
		eventIds: e.batchEventIds,
		createdAt: Math.min(...e.batchNodes.map((e) => e.event.created_at)),
		relayHints: e.relayHints,
		parents: e.batchNodes.map((e) => d({
			event: e.event,
			relayHints: [...e.relayUrls, ...yc(e.event).relayHints]
		})).filter((e) => e !== null),
		relayConfig: e.relayConfig
	};
}
function E8(e) {
	let t = new Set(e.batchEventIds), n = /* @__PURE__ */ new Map(), r = new Map(e.directReplyItems.map((e) => [e.event.id, e.parentEventId]));
	for (let i of e.visibleItems) {
		let e = r.get(i.event.id);
		if (!e || !t.has(e)) continue;
		let a = n.get(e) ?? [];
		a.push(i), n.set(e, a);
	}
	return n;
}
function ex(e) {
	return e.effectiveFetchedAt !== null || e.visibleChildCount > 0;
}
function tx() {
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
function nx(e = {}) {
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
function rx(e, t = {}) {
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
function ix(e) {
	return {
		deleted: () => {
			e.snapshot.authorPubkey && (e.hideEvent(e.snapshot.authorPubkey, e.parentEventId), e.markParentDeletedForEvent(e.parentEventId, e.snapshot.authorPubkey, { revealKnownParent: !0 })), e.setParentDeleted();
		},
		"not-found": () => {
			e.updateExpansion((t) => ({ ...rx(t, {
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
			e.upsertParentEdge(t.eventId, t.parentEventId), e.updateExpansion((t) => ({ ...rx(t, {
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
function ax(e) {
	e.updateExpansion((t) => ({ ...g8(t, { nextError: e.showInitialLoading && !e.prefetchOnly ? e.errorCode ?? "fetch_failed" : t.childrenError }) }));
}
function ox(e) {
	return typeof e.lastFetchedAt != "number" || (e.now ?? Date.now()) - e.lastFetchedAt >= e.ttlMs;
}
function sx(e) {
	return e.hasVisibleData ? ox({
		lastFetchedAt: e.lastFetchedAt,
		ttlMs: e.ttlMs,
		now: e.now
	}) : !1;
}
async function cx(e) {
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
async function lx(e) {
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
async function ux(e) {
	let t = e.strategies[e.status] ?? e.fallback;
	t && await t();
}
async function dx(e) {
	if (e.skipRevalidate) return;
	let t = e.runRevalidate({ showInitialLoading: e.shouldShowInitialLoading });
	e.awaitWhenInitialLoading && e.shouldShowInitialLoading && await t;
}
async function fx(e) {
	var t = !e.displayedCached || e.force ? !1 : !ox({
		lastFetchedAt: e.lastFetchedAt,
		ttlMs: e.ttlMs,
		now: e.now
	});
	let n = {
		skipRevalidate: t,
		shouldShowInitialLoading: !e.displayedCached,
		shouldPrefetchReplyCountsOnSkip: t && !e.prefetchOnly
	};
	return n.shouldPrefetchReplyCountsOnSkip && e.onSkipPrefetchReplyCounts?.(), await dx({
		skipRevalidate: n.skipRevalidate,
		shouldShowInitialLoading: n.shouldShowInitialLoading,
		awaitWhenInitialLoading: e.awaitWhenInitialLoading,
		runRevalidate: e.runRevalidate
	}), n;
}
async function px(e) {
	var t;
	if (((t = {
		loading: e.loading,
		revalidating: e.revalidating,
		onInFlight: e.onInFlight,
		onLoadingInFlight: e.onLoadingInFlight
	}).loading || t.revalidating) && (t.onInFlight(), t.loading && t.onLoadingInFlight?.(), 1) || e.shouldHandleLoadedState && await e.handleLoadedState()) return;
	e.prepareFreshLoadState();
	let n = await e.displayCachedForFreshLoad();
	await fx({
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
var mx = 20, hx = 12, gx = 2, _x = 4, vx = 4, yx = 3e5, bx = class extends Error {};
function xx(e) {
	if (e === "failed") throw Error("post_history_reply_fetch_failed");
	if (e === "cancelled") throw new bx();
}
function Sx(e) {
	return e === "partial" ? "partial" : "complete";
}
var Cx = 3e5, wx = 0;
function Tx(e) {
	if (!e.parentNode) return null;
	let t = A({
		event: e.parentNode.event,
		relayHints: e.parentNode.relayUrls
	});
	return t && yr({
		child: e.childNode.event,
		parent: t
	}).valid ? e.parentNode : null;
}
function Ex({ onRelatedEventsRefreshed: e, onDeletedPost: t, relatedEventsFetch: n = xb, getShow: r, getSessionOpen: i = r, getPubkeyHex: a, getRxNostr: o, getRelayConfig: s, postHistoryRepositoryImpl: c = hn, directReplyRecordsAdapterImpl: l = _a, reactionRecordsAdapterImpl: f = gn, childInteractionsRepositoryImpl: m = p, deletionRequestsRepositoryImpl: h = Ci, directReplyFetchMetadataRepositoryImpl: v = a8, profileSyncCoordinator: y = void 0, contextFetchService: b = _, replyFetchService: x = t8, deletionFetchService: S = ot, relatedTargetResolver: C = void 0 }) {
	let w = y ?? dt({
		getShow: r,
		getRxNostr: o
	}), ee = !y, T = C ?? ur({
		getShow: r,
		getRxNostr: o,
		getRelayConfig: s,
		postHistoryRepositoryImpl: c,
		contextFetchService: b,
		deletionRequestsRepositoryImpl: h,
		deletionFetchService: S,
		profileSyncCoordinator: w
	}), te = !C, ne = `post-history-thread-graph-parent:${++wx}`, E = Q({}), D = Q({}), re = Q({}), O = Q({}), ie = Q({}), ae = Q(0), oe = nx(), se = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Set(), ue = /* @__PURE__ */ new Set(), de = Q({}), fe = Q({}), k = Q({}), pe = Q({}), j = tx(), M = Q(po({})), me = /* @__PURE__ */ new Map(), he = /* @__PURE__ */ new Map();
	function N(e) {
		let t = W(fe)[e] ?? [];
		$(pe, {
			...W(pe),
			[e]: ec(t, W(k))
		});
	}
	function ge(e, t) {
		return W(O)[dn(e, t)] ?? oa();
	}
	function _e(e, t, n) {
		let r = dn(e, t);
		$(O, {
			...W(O),
			[r]: n(W(O)[r] ?? oa())
		});
	}
	function P(e) {
		let t = ya(e), n = yn(W(E)[t.eventId], t);
		return $(E, {
			...W(E),
			[n.eventId]: n
		}), n;
	}
	function F(e, t) {
		t && $(D, {
			...W(D),
			[e]: t
		});
	}
	function ve(e, t) {
		let n = W(re)[e] ?? [], r = et(v8([...n, ...t]).filter((t) => t !== e && !function(e) {
			let t = W(E)[e];
			return t ? ft(t.authorPubkey, e) : !1;
		}(t)), W(E));
		$(re, {
			...W(re),
			[e]: r
		});
	}
	function ye(e) {
		let t = u(e);
		return ya({
			event: t,
			relayUrls: _8([
				...e.relayHints,
				...e.acceptedRelays,
				...e.fetchedRelays ?? []
			]),
			sources: ["anchor", "history-record"]
		});
	}
	function be(e) {
		let t = ye(e), n = P({
			event: t.event,
			relayUrls: t.relayUrls,
			sources: t.sources
		});
		return F(n.eventId, n.parentEventId), we(n.event, n.relayUrls), n;
	}
	function xe(e, t) {
		if (!e || !t) return;
		let n = !1, r = { ...W(E) };
		for (let [i, a] of Object.entries(W(E))) sa(a.event) === e && (r[i] = yn(a, {
			...a,
			profile: t
		}), n = !0);
		n && $(E, r);
	}
	function Ce(e, t = []) {
		xe(e, w.ensureProfile(e, t));
	}
	function we(e, t = []) {
		if (_n(e.kind)) {
			let n = Se(e);
			if (!n) return;
			let r = _8([...t, ...n.relayHints]);
			Ce(n.senderPubkey, r), w.ensureProfile(n.recipientPubkey, r);
		} else Ce(e.pubkey, t);
	}
	let Te = w.subscribe((e, t) => {
		r() && (xe(e, t), function(e, t) {
			$(k, {
				...W(k),
				[e]: t
			});
			for (let [t, n] of Object.entries(W(fe))) n.some((t) => t.authorPubkey === e) && N(t);
		}(e, t));
	});
	async function Ee(e) {
		let t = _8(e.relayUrls ?? []), n = P({
			...e,
			relayUrls: t
		});
		return we(e.event, t), n;
	}
	function tt(e) {
		if (!e) return null;
		let t = T.getTargetSnapshot(e.eventId);
		if (t?.status !== "resolved" || !t.event) return e;
		let n = _8([...e.relayUrls, ...t.relayHints]), r = t.profile ?? e.profile ?? null;
		return e.event === t.event && e.profile === r && Tr(e.relayUrls, n) ? e : yn(e, {
			...e,
			event: t.event,
			relayUrls: n,
			profile: r
		});
	}
	function nt(e, t) {
		let n = yc(t.event);
		return _8([
			...t.relayUrls,
			...n.relayHints,
			...e.relayHints,
			...e.acceptedRelays,
			...e.fetchedRelays ?? []
		]);
	}
	function rt(e) {
		oe.clear(e);
	}
	function it(e, t) {
		let n = dn(e, t);
		oe.schedule(n, () => {
			let n = ge(e, t);
			n.loadingParent && n.visibleParent && _e(e, t, (e) => ({
				...e,
				showParentLoadingIndicator: !0
			}));
		});
	}
	function at(e, t) {
		return (W(re)[e] ?? []).map((e) => tt(W(E)[e])).filter((e) => !!e).filter((e) => !ft(e.authorPubkey, e.eventId)).map((e) => ({
			event: e.event,
			profile: e.profile,
			relayUrls: [...e.relayUrls],
			isOwnReply: e.authorPubkey === t
		}));
	}
	function st(e) {
		return (W(re)[e] ?? []).filter((e) => {
			let t = W(E)[e];
			return t && !ft(t.authorPubkey, t.eventId);
		});
	}
	function ct(e, t, n) {
		return st(e).filter((e) => !t.includes(e) && !n.has(e));
	}
	function lt(e, t, n, r = [], i = 0, a = /* @__PURE__ */ new Set()) {
		let o = tt(W(E)[t]);
		if (!o || ft(o.authorPubkey, o.eventId) || r.includes(t) || a.has(t)) return null;
		a.add(t);
		let s = [...r, t], c = ge(e, t), l = o.parentEventId, u = l ? r.includes(l) : !1, d = l ? Tx({
			childNode: o,
			parentNode: tt(W(E)[l] ?? null)
		}) : null, f = c.visibleParent && d && !u && i > -20 ? lt(e, d.eventId, n, s, i - 1, a) : null, p = i < mx ? ct(t, s, a) : [], m = p.length, h = c.visibleChildren && m > 0, g = h ? p.map((t) => lt(e, t, n, s, i + 1, a)).filter((e) => e !== null) : [];
		return {
			relatedEventsStatus: W(M)[t],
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
	function ut(e) {
		W(ae);
		let t = tt(W(E)[e.eventId]) ?? ye(e), n = ge(e.eventId, e.eventId), r = a() ?? e.pubkeyHex, i = /* @__PURE__ */ new Set([e.eventId]), o = t.parentEventId, s = o ? tt(W(E)[o] ?? null) : null, c = s && !ft(s.authorPubkey, s.eventId) ? Tx({
			childNode: t,
			parentNode: s
		}) : null, l = c && n.visibleParent ? lt(e.eventId, c.eventId, r, [e.eventId], -1, i) : null, u = ct(e.eventId, [e.eventId], i), d = new Set(u), f = at(e.eventId, r).filter((e) => d.has(e.event.id)), p = u.length, m = n.visibleChildren && p > 0, h = m ? u.map((t) => lt(e.eventId, t, r, [e.eventId], 1, i)).filter((e) => e !== null) : [];
		return {
			relatedEventsStatus: W(M)[e.eventId],
			anchorEventId: e.eventId,
			parentTargetId: o,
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
				return W(de)[e] ?? o8;
			}(e.eventId),
			reactionReadModel: function(e) {
				return W(pe)[e] ?? dc;
			}(e.eventId),
			replyItems: f,
			replyNodeStates: h
		};
	}
	function ft(e, t) {
		return l8(W(ie), e, t);
	}
	function pt(e, t) {
		e && t && !ft(e, t) && $(ie, {
			...W(ie),
			[e]: {
				...W(ie)[e] ?? {},
				[t]: !0
			}
		});
	}
	function mt(e, t, n = {}) {
		let r = f8({
			parentByChildId: W(D),
			nodesById: W(E),
			eventId: e,
			authorPubkey: t
		});
		if (r.size !== 0) for (let [e, t] of Object.entries(W(O))) {
			let i = e.indexOf(":");
			if (i < 0) continue;
			let a = e.slice(0, i), o = e.slice(i + 1);
			r.has(o) && (t?.loadedParent || t?.visibleParent) && _e(a, o, (e) => rx(e, {
				visibleParent: n.revealKnownParent ? !0 : e.visibleParent,
				parentDeleted: !0,
				lastFetchedParentAt: Date.now()
			}));
		}
	}
	function ht(e, t = {}) {
		for (let [n, r] of e.entries()) for (let e of r) mt(e, n, t);
	}
	function gt(e) {
		let t = function(e, t) {
			return d8(e, /* @__PURE__ */ new Set([t]));
		}({
			childrenByParentId: W(re),
			parentByChildId: W(D)
		}, e);
		t.childrenByParentId !== W(re) && $(re, t.childrenByParentId), t.parentByChildId !== W(D) && $(D, t.parentByChildId);
	}
	function _t(e) {
		if (e.size === 0) return;
		let t = d8({
			childrenByParentId: W(re),
			parentByChildId: W(D)
		}, e);
		t.childrenByParentId !== W(re) && $(re, t.childrenByParentId), t.parentByChildId !== W(D) && $(D, t.parentByChildId);
	}
	async function vt(e, t = {}) {
		if (!e?.id || ft(e.pubkey, e.id)) return !0;
		if (t.checkPostHistoryRepository === !1) return !1;
		try {
			if (typeof (await c.getByEventId(e.id))?.deletedAt == "number") return pt(e.pubkey, e.id), gt(e.id), !0;
		} catch {}
		return !1;
	}
	async function yt(e) {
		{
			let t = e, n = u8(W(ie), t);
			n !== W(ie) && ($(ie, n), ht(t));
		}
		let t = /* @__PURE__ */ new Set();
		for (let n of e.values()) for (let e of n) t.add(e);
		t.size !== 0 && (_t(t), await ra(m, t));
	}
	async function bt(e) {
		await yt(await h.getDeletedTargets(e.map((e) => ({
			targetAuthorPubkey: e.pubkey,
			targetEventId: e.id
		}))));
	}
	async function xt(e, t, n, i = "default") {
		if (t.length === 0) return;
		let c = o();
		if (!c) return;
		let l = t.filter((e) => !ft(e.pubkey, e.id));
		if (l.length === 0) return;
		let u = `${e}:deletions:${i}`, d = a(), f = j.getRequestId(), p = () => r() && j.getRequestId() === f && a() === d && o() === c, m = d ? pn(si, d) : Promise.resolve(0), g = S.fetchDeletionRequests(c, {
			targets: l.map((e) => ({
				event: e,
				relayUrls: W(E)[e.id]?.relayUrls ?? []
			})),
			relayHints: n,
			relayConfig: s()
		});
		j.replaceDeletionFetchTask(u, g);
		try {
			let e = await g.promise;
			if (!p() || (await h.upsertValidDeletionRequests({
				targetEvents: l,
				deletionEvents: e.events,
				fetchedAt: e.fetchedAt
			}), !p())) return;
			d && e.events.length && ai.archiveAdoptedAuthored(l.map((e) => ({ event: e })), {
				ownerPubkeyHex: d,
				expectedRevision: await m,
				isActive: p
			});
		} catch {
			return;
		} finally {
			p() && j.deleteDeletionFetchTask(u);
		}
		p() && await bt(l);
	}
	async function St(e) {
		if (e.length === 0) return /* @__PURE__ */ new Set();
		if (c.getDeletedEventIds) try {
			return await c.getDeletedEventIds(e);
		} catch {
			return /* @__PURE__ */ new Set();
		}
		let t = /* @__PURE__ */ new Set();
		for (let n of e) try {
			typeof (await c.getByEventId(n))?.deletedAt == "number" && t.add(n);
		} catch {}
		return t;
	}
	async function wt(e) {
		if (e.length === 0) return [];
		await bt(e);
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) r?.id && (ft(r.pubkey, r.id) ? n.add(r.id) : t.push(r));
		let r = await St(t.map((e) => e.id)), i = [];
		for (let e of t) r.has(e.id) ? (pt(e.pubkey, e.id), n.add(e.id)) : i.push(e);
		return _t(r), await ra(m, n), i;
	}
	async function Tt(e) {
		let t = await wt(e.map((e) => da(e)));
		return p8(e, new Set(t.map((e) => e.id)), (e) => e.eventId);
	}
	async function Et(e) {
		let t = await wt(e.map((e) => e.event));
		return p8(e, new Set(t.map((e) => e.id)), (e) => e.event.id);
	}
	async function en(e) {
		return await bt([e.event]), !await vt(e.event, { checkPostHistoryRepository: e.checkPostHistoryRepository }) && (xt(e.anchorEventId, [e.event], e.relayHints), !0);
	}
	function tn(e, t = e) {
		rt(dn(e, t)), _e(e, t, (e) => ({ ...rx(e, {
			visibleParent: !0,
			parentDeleted: !0,
			lastFetchedParentAt: Date.now()
		}) }));
	}
	function nn(e, t) {
		rt(dn(e, t)), _e(e, t, (e) => ({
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
	async function rn(e, t, n) {
		let i = n.parentEventId;
		if (!i) return !1;
		let o = T.getTargetSnapshot(i);
		if (o?.status === "deleted") return o.authorPubkey && (pt(o.authorPubkey, i), mt(i, o.authorPubkey, { revealKnownParent: !0 })), tn(e.eventId, t), !0;
		let s = tt(W(E)[i] ?? null);
		if (s) {
			let i = A({
				event: s.event,
				relayHints: s.relayUrls
			});
			if (!i || !yr({
				child: n.event,
				parent: i
			}).valid) return nn(e.eventId, t), !1;
			let c = _8([...s.relayUrls, ...function(e, t) {
				return ti.getRelayHints(e, t);
			}(e, n)]), l = await en({
				anchorEventId: e.eventId,
				event: s.event,
				relayHints: c,
				checkPostHistoryRepository: s.authorPubkey === a()
			});
			return r() ? l ? (_e(e.eventId, t, (e) => ({ ...rx(e, {
				parentDeleted: e.parentDeleted,
				lastFetchedParentAt: o?.updatedAt ?? e.lastFetchedParentAt
			}) })), !0) : (tn(e.eventId, t), !0) : !1;
		}
		if (!o) return !1;
		if (o.authorPubkey && ft(o.authorPubkey, i)) return tn(e.eventId, t), !0;
		if (o.status === "resolved" && o.event) {
			let r = A({
				event: o.event,
				relayHints: o.relayHints
			});
			if (!r || !yr({
				child: n.event,
				parent: r
			}).valid) return nn(e.eventId, t), !1;
			let i = P({
				event: o.event,
				relayUrls: o.relayHints,
				sources: ["fetched-parent"],
				profile: o.profile
			});
			return F(i.eventId, i.parentEventId), _e(e.eventId, t, (e) => ({ ...rx(e, {
				parentDeleted: !1,
				lastFetchedParentAt: o.updatedAt ?? e.lastFetchedParentAt
			}) })), !0;
		}
		return o.status === "not-found" && (_e(e.eventId, t, (e) => ({ ...rx(e, {
			parentMissing: !0,
			parentDeleted: !1,
			lastFetchedParentAt: o.updatedAt ?? e.lastFetchedParentAt
		}) })), !0);
	}
	async function an(e, t, n, i = {}) {
		let a = n.parentEventId;
		if (!a) return;
		let o = dn(e.eventId, t), s = j.getRequestId(), c = j.createParentRequestToken(o);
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
		}(e, { showInitialLoading: !!i.showInitialLoading }) })), i.showInitialLoading && it(e.eventId, t), await cx({
			isActive: () => s === j.getRequestId() && c === j.getParentRequestToken(o) && r(),
			cleanup: () => {
				c === j.getParentRequestToken(o) && (rt(o), j.deleteParentRequestToken(o, c));
			},
			onError: () => {
				{
					let n = {
						updateExpansion: (n) => _e(e.eventId, t, n),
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
					let r = ti.buildContext(e, t, n);
					return r ? ti.toDescriptor(r, ne) : null;
				}(e, t, n);
				if (!s) return;
				let c = await T.ensureTarget(s, {
					force: !0,
					background: !i.showInitialLoading
				});
				if (!(!r() || (rt(o), !c))) {
					if (c.status === "resolved" && c.event) {
						let r = A({
							event: c.event,
							relayHints: c.relayHints
						});
						if (!r || !yr({
							child: n.event,
							parent: r
						}).valid) {
							nn(e.eventId, t);
							return;
						}
					}
					await ux({
						status: c.status === "deleted" ? "deleted" : c.status === "not-found" ? "not-found" : c.status === "resolved" && c.event ? "resolved" : "failed",
						strategies: ix({
							snapshot: c,
							parentEventId: a,
							showInitialLoading: !!i.showInitialLoading,
							updateExpansion: (n) => {
								_e(e.eventId, t, n);
							},
							hideEvent: pt,
							markParentDeletedForEvent: mt,
							setParentDeleted: () => {
								tn(e.eventId, t);
							},
							isDeletedEvent: ft,
							upsertNode: () => P({
								event: c.event,
								relayUrls: c.relayHints,
								sources: ["fetched-parent"],
								profile: c.profile
							}),
							upsertParentEdge: F
						})
					});
				}
			}
		});
	}
	async function on(e, t, n = {}) {
		let r = t === e.eventId ? be(e) : W(E)[t];
		if (!r?.parentEventId) return;
		let i = ge(e.eventId, t);
		await px({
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
				it(e.eventId, t);
			},
			shouldHandleLoadedState: !n.force && i.loadedParent,
			handleLoadedState: async () => i.parentDeleted ? (tn(e.eventId, t), !0) : (_e(e.eventId, t, (e) => ({
				...e,
				visibleParent: !0,
				showParentLoadingIndicator: !1
			})), sx({
				hasVisibleData: await rn(e, t, r),
				lastFetchedAt: i.lastFetchedParentAt,
				ttlMs: Cx
			}) && an(e, t, r), !0),
			prepareFreshLoadState: () => {
				_e(e.eventId, t, (e) => ({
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
				displayedCached: await rn(e, t, r),
				lastFetchedAt: ge(e.eventId, t).lastFetchedParentAt
			}),
			force: !!n.force,
			ttlMs: Cx,
			awaitWhenInitialLoading: !0,
			runRevalidate: ({ showInitialLoading: n }) => an(e, t, r, { showInitialLoading: n })
		});
	}
	async function sn(e, t = {}) {
		await on(e, e.eventId, t);
	}
	function cn(e, t) {
		rt(dn(e, t)), _e(e, t, (e) => ({
			...e,
			visibleParent: !1,
			showParentLoadingIndicator: !1
		}));
	}
	async function ln(e) {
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
	async function un(e, t) {
		let { metadata: n, readFailed: r } = await ln(e);
		return r ? null : n ? n.completeness === "complete" ? n.fetchedAt : null : b8(t);
	}
	async function fn(e, t, n, i = {}) {
		let a = await l.getDirectReplyRecords(t);
		xt(e.eventId, a.map((e) => da(e)), nt(e, n));
		let o = await Tt(a);
		if (!r() || o.length === 0) return !1;
		let s = await cr(n, o, ["reply-db"], { resolveProfiles: !i.prefetchOnly });
		if (!r() || s.length === 0) return !1;
		if (!r()) return !0;
		let c = await un(t, s);
		return r() && _e(e.eventId, t, (e) => ({ ...h8(e, {
			visibleChildren: !i.prefetchOnly || e.visibleChildren,
			lastFetchedChildrenAt: c
		}) })), !0;
	}
	async function mn(e, t, n, i = {}) {
		let a = dn(e.eventId, t), c = j.getRequestId(), u = j.createChildRequestToken(a), f = Date.now();
		_e(e.eventId, t, (e) => ({ ...m8(e, {
			showInitialLoading: !!i.showInitialLoading,
			prefetchOnly: !!i.prefetchOnly
		}) })), await cx({
			isActive: () => c === j.getRequestId() && j.getChildRequestToken(a) === u && r(),
			cleanup: () => {
				j.deleteChildrenFetchTask(a), j.deleteChildRequestToken(a), Sn(e.eventId, t);
			},
			onError: function(e) {
				return (t) => {
					t instanceof bx ? e.updateExpansion((e) => ({ ...g8(e, { nextError: e.childrenError }) })) : ax({
						...e,
						errorCode: "fetch_failed"
					});
				};
			}({
				updateExpansion: (n) => _e(e.eventId, t, n),
				showInitialLoading: !!i.showInitialLoading,
				prefetchOnly: !!i.prefetchOnly
			}),
			run: async ({ ensureActive: r }) => {
				var c, u;
				if (!r()) return;
				let p = o();
				if (!p) {
					_e(e.eventId, t, (e) => ({ ...g8(e, { nextError: i.showInitialLoading && !i.prefetchOnly ? "nostr_not_ready" : null }) }));
					return;
				}
				let h = dr(si), g = x.fetchDirectReplies(p, {
					eventId: t,
					createdAt: n.event.created_at,
					relayHints: nt(e, n),
					parents: [d({
						event: n.event,
						relayHints: nt(e, n)
					})].filter((e) => e !== null),
					relayConfig: s()
				});
				j.replaceChildrenFetchTask(a, g);
				let _ = await g.promise;
				if (j.deleteChildrenFetchTask(a), !r()) return;
				xx(_.status), xt(e.eventId, _.events.map((e) => e.event), [...nt(e, n), ..._.relayUrls]);
				let y = await Et(_.events);
				_.events.length > 0 && await m.upsertChildInteractions({
					parentEventId: t,
					events: y,
					fetchedAt: _.status === "partial" ? null : _.fetchedAt,
					expectedChildGeneration: await h
				});
				let b = y8(await v.save({
					parentEventId: t,
					completeness: Sx(_.status),
					fetchedAt: _.fetchedAt,
					requestStartedAt: f
				})), S = await Tt(await l.getDirectReplyRecords(t));
				r() && (S.length > 0 && await cr(n, S, ["reply-db", "fetched-child"], { resolveProfiles: !i.prefetchOnly }), await ux({
					status: (c = {
						nextRecordsLength: S.length,
						resultEventsLength: _.events.length
					}).nextRecordsLength > 0 ? "resolved" : c.resultEventsLength > 0 ? "deleted" : "not-found",
					strategies: function(e) {
						let t = () => {
							e.updateExpansion((t) => ({ ...h8(t, {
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
							_e(e.eventId, t, n);
						},
						prefetchChildReplyCounts: () => {
							nr(e, t);
						}
					})
				}), (u = {
					anchorEventId: e.eventId,
					nodeEventId: t,
					effectiveFetchedAt: b,
					replyCount: S.length
				}).effectiveFetchedAt !== null || u.replyCount > 0 || _e(u.anchorEventId, u.nodeEventId, (e) => ({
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
	function vn(e, t) {
		le.add(dn(e, t));
	}
	function bn(e, t) {
		le.delete(dn(e, t));
	}
	function xn(e, t) {
		return le.has(dn(e, t));
	}
	function Sn(e, t) {
		ue.delete(dn(e, t));
	}
	function Cn(e, t) {
		return ue.has(dn(e, t));
	}
	function wn(e, t) {
		if (!Cn(e.eventId, t)) return;
		let n = dn(e.eventId, t);
		if (j.getChildRequestToken(n) !== void 0) return;
		let i = ge(e.eventId, t);
		Sn(e.eventId, t), r() && i.visibleChildren && er(e, t, { force: !0 });
	}
	function Tn(e, t, n) {
		let r = dn(e.eventId, t);
		return j.getChildRequestToken(r) === void 0 && !xn(e.eventId, t) ? !1 : (n || (function(e, t) {
			ue.add(dn(e, t));
		}(e.eventId, t), _e(e.eventId, t, (e) => ({
			...e,
			visibleChildren: !0
		}))), !0);
	}
	function En(e, t) {
		return t === e.eventId ? be(e) : W(E)[t];
	}
	async function er(e, t, n = {}) {
		let r = En(e, t);
		if (!r || Tn(e, t, !!n.prefetchOnly)) return;
		let i = ge(e.eventId, t);
		await px({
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
				let a = st(t).length > 0;
				return _e(e.eventId, t, (e) => ({
					...e,
					visibleChildren: a
				})), a && nr(e, t), sx({
					hasVisibleData: !0,
					lastFetchedAt: i.lastFetchedChildrenAt,
					ttlMs: Cx
				}) && mn(e, t, r), !0;
			},
			prepareFreshLoadState: () => void 0,
			displayCachedForFreshLoad: async () => ({
				displayedCached: await fn(e, t, r, n),
				lastFetchedAt: ge(e.eventId, t).lastFetchedChildrenAt
			}),
			force: !!n.force,
			ttlMs: Cx,
			prefetchOnly: !!n.prefetchOnly,
			awaitWhenInitialLoading: !1,
			onSkipPrefetchReplyCounts: () => {
				nr(e, t);
			},
			runRevalidate: ({ showInitialLoading: i }) => mn(e, t, r, {
				prefetchOnly: n.prefetchOnly,
				showInitialLoading: i
			})
		});
	}
	async function tr(e, t = {}) {
		await er(e, e.eventId, t);
	}
	async function nr(e, t) {
		let n = dn(e.eventId, t);
		if (!ce.has(n)) {
			ce.add(n);
			try {
				await rr(e, t);
			} finally {
				ce.delete(n);
			}
		}
	}
	async function rr(e, t) {
		let n = Date.now(), i = j.getRequestId(), a = st(t).filter((t) => {
			let r = ge(e.eventId, t), i = typeof r.lastFetchedChildrenAt == "number" && n - r.lastFetchedChildrenAt < yx;
			return !r.loadedChildren && !r.loadingChildren && !r.revalidatingChildren && !i;
		});
		if (a.length === 0) return;
		for (let t of a) vn(e.eventId, t);
		let o = [];
		if (await Promise.all(a.map(async (t) => {
			try {
				if (!r()) {
					bn(e.eventId, t);
					return;
				}
				let n = await ir(e, t), a = ge(e.eventId, t), s = typeof a.lastFetchedChildrenAt == "number" && Date.now() - a.lastFetchedChildrenAt < yx, c = !n || a.lastFetchedChildrenAt === null;
				c && i === j.getRequestId() && r() && xn(e.eventId, t) && j.getChildRequestToken(dn(e.eventId, t)) === void 0 && !a.loadingChildren && !a.revalidatingChildren && (!a.loadedChildren || a.lastFetchedChildrenAt === null) && !s ? o.push(t) : (bn(e.eventId, t), c ? wn(e, t) : Sn(e.eventId, t));
			} catch {
				bn(e.eventId, t), wn(e, t);
			}
		})), o.sort((t, n) => Number(Cn(e.eventId, n)) - Number(Cn(e.eventId, t))), o.splice(hx).forEach((t) => {
			bn(e.eventId, t), wn(e, t);
		}), !r() || o.length === 0) {
			o.forEach((t) => {
				bn(e.eventId, t), wn(e, t);
			});
			return;
		}
		let s = hi(o, _x), c = 0, l = Math.min(gx, s.length), u = async () => {
			for (; r();) {
				let t = c;
				c += 1;
				let n = s[t];
				if (!n) return;
				await sr(e, n);
			}
		};
		try {
			await Promise.all(Array.from({ length: l }, () => u()));
		} finally {
			a.forEach((t) => bn(e.eventId, t));
		}
	}
	async function ir(e, t) {
		let n = await l.getDirectReplyRecords(t), { metadata: i, readFailed: a } = await ln(t);
		if (!r()) return !1;
		let o = await Tt(n), s = W(E)[t];
		if (!r() || !s || o.length === 0 && !i) return !1;
		let c = await cr(s, o, ["reply-db"], { resolveProfiles: !1 });
		if (!r() || c.length === 0 && !i) return !1;
		let u = a ? null : i ? i.completeness === "complete" ? i.fetchedAt : null : b8(c);
		return r() && _e(e.eventId, t, (e) => ({ ...h8(e, { lastFetchedChildrenAt: u }) })), !0;
	}
	function ar(e) {
		let t = w8({
			nodesById: W(E),
			parentByChildId: W(D),
			childrenByParentId: W(re),
			expansionByAnchorNodeKey: W(O),
			reactionSummaryByParentId: W(de),
			reactionRecordsByParentId: W(fe),
			reactionProfilesByPubkey: W(k),
			reactionReadModelByParentId: W(pe),
			deletedEventIdsByPubkey: W(ie)
		}, e);
		t.nodesById !== W(E) && $(E, t.nodesById), t.parentByChildId !== W(D) && $(D, t.parentByChildId), t.childrenByParentId !== W(re) && $(re, t.childrenByParentId), t.expansionByAnchorNodeKey !== W(O) && $(O, t.expansionByAnchorNodeKey), $(de, t.reactionSummaryByParentId), $(fe, t.reactionRecordsByParentId), $(k, t.reactionProfilesByPubkey), $(pe, t.reactionReadModelByParentId);
	}
	async function or(e, t, n = () => !0) {
		if (!r() || e.length === 0) return;
		let i = function(e, t) {
			let n = new Set(e.map((e) => e.eventId));
			return (t && t.length > 0 ? Array.from(new Set(t)) : Array.from(n)).filter((e) => n.has(e));
		}(e, t);
		if (i.length === 0) return;
		let a = j.getRequestId(), o = !!t?.length, s = new Map(e.map((e) => [e.eventId, e]));
		await lx({
			items: i,
			isActive: () => a === j.getRequestId() && r() && n(),
			run: async ({ ensureActive: e }) => {
				let t = i.flatMap((t) => {
					let n = s.get(t);
					if (!n || !e()) return [];
					let r = dn(n.eventId, t), i = ge(n.eventId, t);
					return !o && (se.has(r) || i.loadedChildren || i.loadingChildren || i.revalidatingChildren) ? (se.add(r), []) : (se.add(r), [{
						parentEventId: t,
						post: n
					}]);
				});
				if (t.length === 0 || !e()) return;
				let n = t.map(({ parentEventId: e }) => e), r = m.getChildInteractionsForParents ? await m.getChildInteractionsForParents(n) : (await Promise.all(n.map(async (e) => {
					let [t, n] = await Promise.all([tc(e, f), l.getDirectReplyRecords(e)]);
					return [...t, ...n];
				}))).flat();
				if (!e()) return;
				let a = [], c = /* @__PURE__ */ new Set();
				try {
					a = v.getForParentEventIds ? await v.getForParentEventIds(n) : (await Promise.all(n.map((e) => ln(e)))).flatMap(({ metadata: e, readFailed: t }, r) => t ? (c.add(n[r]), []) : e ? [e] : []);
				} catch {
					for (let e of n) c.add(e);
				}
				if (!e()) return;
				let u = x8(await Tt(r), n);
				if (!e()) return;
				let d = new Map(t.map(({ parentEventId: e, post: t }) => [e, ye(t)])), { reactionRecordsByParentId: p, directReplyRecordsByParentId: h, invalidDirectReplyRecordIds: g, reactionAuthorPubkeys: _, profileRelayUrlsByPubkey: y } = C8({
					parentEventIds: n,
					anchorNodesByParentId: d,
					visibleRecordsByParentId: u
				});
				if (g.length > 0 && (await ra(m, g), !e())) return;
				let b = _.size > 0 ? await Ct.getProfiles(Array.from(_), { allowBackgroundRefresh: !1 }) : {};
				if (!e()) return;
				let x = /* @__PURE__ */ new Map();
				for (let [e, t] of y) x.set(e, w.ensureProfile(e, t));
				ar({
					postsByParentId: s,
					targetParentIds: n,
					anchorNodesByParentId: d,
					reactionRecordsByParentId: p,
					directReplyRecordsByParentId: h,
					metadataByParentId: new Map(a.map((e) => [e.parentEventId, e])),
					metadataReadFailedParentIds: c,
					cachedReactionProfilesByPubkey: b,
					knownNodeProfilesByPubkey: x
				});
			}
		});
	}
	async function sr(e, t) {
		let n = t.map((e) => W(E)[e]).filter((e) => !!e);
		if (n.length === 0) return;
		let i = j.getRequestId(), a = Date.now(), c = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = !1, f = !1, p = `${e.eventId}:children-prefetch:${t.join(",")}`, h = () => d || i !== j.getRequestId() || !r() ? !1 : t.every((t) => xn(e.eventId, t) && j.getChildRequestToken(dn(e.eventId, t)) === c.get(t)), g = (n) => {
			for (let r of t) ax({
				updateExpansion: (t) => _e(e.eventId, r, t),
				showInitialLoading: !1,
				prefetchOnly: !0,
				errorCode: n
			});
		};
		await lx({
			items: t,
			isActive: h,
			prepareItem: (t) => {
				let n = dn(e.eventId, t), r = j.createChildRequestToken(n);
				return c.set(t, r), _e(e.eventId, t, (e) => ({ ...m8(e, {
					showInitialLoading: !1,
					prefetchOnly: !0
				}) })), r;
			},
			completeBatch: (n) => {
				if (n && h()) for (let r of t) _e(e.eventId, r, (e) => ({ ...h8(e, {
					loadedChildren: n && ex({
						effectiveFetchedAt: u.get(r) ?? null,
						visibleChildCount: st(r).length
					}),
					revalidatingChildren: !1,
					lastFetchedChildrenAt: u.get(r) ?? null
				}) }));
			},
			cleanupItem: (t, n) => {
				let r = dn(e.eventId, t);
				j.getChildRequestToken(r) === n && j.deleteChildRequestToken(r), bn(e.eventId, t), f || d ? Sn(e.eventId, t) : wn(e, t);
			},
			cleanup: () => {
				j.deleteChildrenFetchTask(p);
			},
			onError: () => {
				g("fetch_failed");
			},
			run: async ({ ensureActive: r }) => {
				if (!r()) return;
				let i = o();
				if (!i) {
					g("nostr_not_ready");
					return;
				}
				let c = dr(si), h = function(e, t) {
					return wc.sanitizeExternalRelayUrls([
						...t.flatMap((e) => {
							let t = yc(e.event);
							return [...e.relayUrls, ...t.relayHints];
						}),
						...e.relayHints,
						...e.acceptedRelays,
						...e.fetchedRelays ?? []
					], { limit: vx });
				}(e, n), _ = x.fetchDirectReplies(i, T8({
					batchEventIds: t,
					batchNodes: n,
					relayHints: h,
					relayConfig: s()
				}));
				j.replaceChildrenFetchTask(p, _);
				let y = await _.promise;
				if (j.deleteChildrenFetchTask(p), !r()) return;
				if (y.status === "cancelled") {
					d = !0;
					for (let n of t) _e(e.eventId, n, (e) => ({ ...g8(e, { nextError: e.childrenError }) }));
					return;
				}
				xx(y.status);
				let b = function(e, t) {
					let n = new Set(t);
					return e.filter((e) => n.has(e.parentEventId) && e.event.id !== e.parentEventId);
				}(y.events, t);
				b.length > 0 && await xt(e.eventId, b.map((e) => e.event), [...h, ...y.relayUrls], `children-prefetch:${t.join(",")}`);
				let S = await Et(b);
				if (!r()) return;
				let C = E8({
					batchEventIds: t,
					directReplyItems: b,
					visibleItems: S
				});
				for (let e of t) {
					let t = C.get(e) ?? [];
					if (t.length > 0 && await m.upsertChildInteractions({
						parentEventId: e,
						events: t,
						fetchedAt: y.status === "partial" ? null : y.fetchedAt,
						expectedChildGeneration: await c
					}), !r()) return;
					let n = await v.save({
						parentEventId: e,
						completeness: Sx(y.status),
						fetchedAt: y.fetchedAt,
						requestStartedAt: a
					});
					u.set(e, y8(n));
					let i = await Tt(await l.getDirectReplyRecords(e)), o = W(E)[e];
					o && await cr(o, i, ["reply-db", "fetched-child"], { resolveProfiles: !1 });
				}
				r() && (f = !0);
			}
		});
	}
	async function cr(e, t, n, r = {}) {
		let i = e.eventId, a = [], o = [], s = r.resolveProfiles !== !1;
		for (let r of t) {
			let t = da(r);
			if (!S8({
				parentNode: e,
				record: r
			})) {
				await m.deleteChildInteractionByEventId(r.eventId);
				continue;
			}
			if (ft(t.pubkey, t.id)) continue;
			let c = s ? await Ee({
				event: t,
				relayUrls: r.relayUrls,
				sources: n
			}) : P({
				event: t,
				relayUrls: _8(r.relayUrls),
				sources: n
			});
			s || we(t, _8(r.relayUrls)), c.eventId !== i && (F(c.eventId, i), a.push(c.eventId), o.push(r));
		}
		return ve(i, a), o;
	}
	function lr(e, t) {
		Sn(e, t), _e(e, t, (e) => ({
			...e,
			visibleChildren: !1
		}));
	}
	X(() => {
		r() && $(ae, T.getScopeRevision(ne), !0);
	}), X(() => {
		if (r()) {
			W(ae);
			for (let e of Object.keys(W(O))) {
				let [t, n] = e.split(":"), r = W(E)[n]?.parentEventId;
				if (!r) continue;
				let i = T.getTargetSnapshot(r);
				i?.status === "deleted" && (ge(t, n).parentDeleted || (i.authorPubkey && (pt(i.authorPubkey, r), mt(r, i.authorPubkey, { revealKnownParent: !0 })), tn(t, n)));
			}
		}
	});
	function fr() {
		me.forEach((e) => e.cancel()), me.clear(), $(M, {}, !0), j.incrementRequestId(), T.invalidateScope(ne), j.cancelAndClearFetchTasks(), j.clearChildRequestTokens(), j.clearParentRequestTokens(), le.clear(), ue.clear(), ee && w.reset(), oe.clearAll(), $(O, Object.fromEntries(Object.entries(W(O)).map(([e, t]) => [e, {
			...t,
			loadingParent: !1,
			loadingChildren: !1,
			revalidatingParent: !1,
			revalidatingChildren: !1,
			showParentLoadingIndicator: !1
		}])));
	}
	X(() => (a(), o(), () => {
		me.forEach((e) => e.cancel()), me.clear(), $(M, {}, !0);
	}));
	function pr() {
		fr(), te && T.reset(), j.incrementRequestId(), he.clear(), $(E, {}), $(D, {}), $(re, {}), $(O, {}), $(ie, {}), $(de, {}), $(fe, {}), $(k, {}), $(pe, {}), se.clear(), ce.clear();
	}
	return X(() => {
		i() || Eo(pr);
	}), X(() => {
		if (r()) return () => {
			fr();
		};
	}), ts(() => {
		T.invalidateScope(ne), fr(), Te(), te && T.reset(), ee && w.dispose();
	}), {
		getAnchorState: function(e) {
			let t = function(e, t) {
				return ds(e, t);
			}(he.get(e.eventId), ut(e));
			return he.set(e.eventId, t), t;
		},
		refreshRelatedEvents: function(i, u = i.eventId) {
			let d = me.get(u);
			if (d) return d.promise;
			let p = En(i, u), _ = o();
			if (!p || !_) return $(M, {
				...W(M),
				[u]: "failed"
			}, !0), Promise.resolve();
			let y = a(), b = j.getRequestId(), x = !1, S, C = () => !x && r() && y === a() && _ === o() && b === j.getRequestId();
			$(M, {
				...W(M),
				[u]: "loading"
			}, !0);
			let w = Date.now(), ee = {
				cancel() {
					x = !0, S?.cancel();
				},
				promise: Promise.resolve()
			};
			return me.set(u, ee), ee.promise = (async () => {
				try {
					let r = await dr(si), [a, o] = await Promise.all([l.getDirectReplyRecords(u), tc(u, f)]);
					if (!C()) return;
					S = n(_, {
						event: p.event,
						knownChildren: [...a, ...o].map((e) => ({
							event: da(e),
							relayUrls: e.relayUrls
						})),
						relayHints: nt(i, p),
						relayConfig: s()
					});
					let d = await S.promise;
					if (!C() || d.status === "cancelled" || (await h.upsertValidDeletionRequests({
						targetEvents: d.targets,
						deletionEvents: d.deletions,
						fetchedAt: d.fetchedAt
					}), !C()) || (await bt(d.targets), !C())) return;
					for (let e of d.targets) {
						let n = d.deletions.find((t) => g(t.event, e));
						if (n) {
							if (await c.markDeleted(e.id, n.event.id, n.event.created_at * 1e3), !C()) return;
							t?.(e.id, n.event.created_at * 1e3, n.event.id);
						}
					}
					let y = d.events.filter((e) => !ft(e.event.pubkey, e.event.id));
					if (y.length > 0 && await m.upsertChildInteractions({
						parentEventId: u,
						events: y,
						reactionTarget: {
							eventId: u,
							targetAuthorPubkey: p.event.pubkey,
							targetKind: p.event.kind
						},
						fetchedAt: d.repliesComplete ? d.fetchedAt : null,
						expectedChildGeneration: r
					}), !C() || (await v.save({
						parentEventId: u,
						completeness: d.repliesComplete ? "complete" : "partial",
						fetchedAt: d.fetchedAt,
						requestStartedAt: w
					}), !C()) || (await or([{
						...i,
						id: u,
						eventId: u,
						pubkeyHex: p.event.pubkey,
						kind: p.event.kind,
						content: p.event.content,
						tags: p.event.tags,
						createdAt: p.event.created_at,
						postedAt: p.event.created_at * 1e3,
						rawEvent: p.event
					}], [u], C), !C())) return;
					let b = await Tt(await l.getDirectReplyRecords(u));
					if (!C() || (await cr(p, b, ["reply-db"], { resolveProfiles: !1 }), !C())) return;
					_e(i.eventId, u, (e) => h8(e, {
						visibleChildren: !0,
						lastFetchedChildrenAt: d.repliesComplete ? d.fetchedAt : null
					})), $(M, {
						...W(M),
						[u]: d.status
					}, !0), e?.(d.status);
				} catch {
					C() && $(M, {
						...W(M),
						[u]: "failed"
					}, !0);
				} finally {
					me.get(u) === ee && me.delete(u);
				}
			})(), ee.promise;
		},
		toggleParent: async function(e) {
			ge(e.eventId, e.eventId).visibleParent ? function(e) {
				cn(e.eventId, e.eventId);
			}(e) : await sn(e);
		},
		retryParent: function(e) {
			sn(e, { force: !0 });
		},
		toggleNodeParent: async function(e, t) {
			ge(e.eventId, t).visibleParent ? cn(e.eventId, t) : await on(e, t);
		},
		retryNodeParent: function(e, t) {
			on(e, t, { force: !0 });
		},
		toggleChildren: function(e) {
			ge(e.eventId, e.eventId).visibleChildren ? function(e) {
				lr(e.eventId, e.eventId);
			}(e) : tr(e);
		},
		retryChildren: function(e) {
			tr(e, { force: !0 });
		},
		toggleNodeChildren: function(e, t) {
			ge(e.eventId, t).visibleChildren ? lr(e.eventId, t) : er(e, t);
		},
		retryNodeChildren: function(e, t) {
			er(e, t, { force: !0 });
		},
		recordPostedReply: async function(e, t = []) {
			if (!e?.id || ![
				1,
				42,
				1111
			].includes(e.kind)) return !0;
			let n = yc(e), i = n.parentId;
			if (!i) return !0;
			let a = t.find((e) => e.eventId === i) ?? null, o = Object.keys(W(O)).filter((e) => e.endsWith(`:${i}`));
			if (!a && o.length === 0) return !1;
			let s = T.getTargetSnapshot(i), c = a ? W(E)[i] ?? ya({
				event: u(a),
				relayUrls: _8([
					...a.relayHints,
					...a.acceptedRelays,
					...a.fetchedRelays ?? []
				]),
				sources: ["history-record"]
			}) : W(E)[i] ?? (s?.status === "resolved" && s.event ? ya({
				event: s.event,
				relayUrls: s.relayHints,
				sources: ["fetched-parent"]
			}) : null);
			if (!c) return !1;
			let d = A({
				event: c.event,
				relayHints: c.relayUrls
			});
			if (!d || !yr({
				child: e,
				parent: d
			}).valid) return !1;
			let f = await dr(si);
			if ((await wt([e])).length === 0) return !1;
			await m.upsertChildInteractions({
				parentEventId: i,
				expectedChildGeneration: f,
				events: [{
					event: e,
					relayUrls: n.relayHints
				}]
			});
			let p = await Tt(await l.getDirectReplyRecords(i));
			if (!r()) return !1;
			await cr(c, p, ["reply-db", "posted-reply"]);
			let h = (e, t) => {
				_e(e, t, (e) => ({
					...e,
					loadedChildren: !0,
					loadingChildren: !1,
					childrenError: null
				}));
			};
			a && h(a.eventId, a.eventId);
			for (let e of o) {
				let t = e.indexOf(":");
				t < 0 || h(e.slice(0, t), e.slice(t + 1));
			}
			return !0;
		},
		recordDeletedEvent: async function(e) {
			e.eventId && e.authorPubkey && (function(e) {
				for (let t of ue) t.endsWith(`:${e}`) && ue.delete(t);
			}(e.eventId), pt(e.authorPubkey, e.eventId), gt(e.eventId), mt(e.eventId, e.authorPubkey, { revealKnownParent: !0 }), e.deletionEvent && await h.upsertValidDeletionRequests({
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
			}), await m.deleteChildInteractionByEventId(e.eventId));
		},
		loadCachedChildInteractionStateForPosts: or,
		cancelCurrentGraphFetches: fr,
		resetState: pr
	};
}
function e5(e) {
	return !!e && typeof e.use == "function";
}
function t5({ getShow: e, getPubkeyHex: t, getRxNostr: n, getRelayConfig: r, getPosts: i, onSavedInboundInteractions: a = () => void 0, reconcileDirectReplyCandidates: o }) {
	let s = po({
		status: "idle",
		activePubkeyHex: null,
		hasStartedInitialDialogBootstrap: !1
	}), c = null, l = 0;
	function u() {
		l += 1, c?.cancel(), c = null, s.status = "idle";
	}
	async function d(d) {
		let f = t(), p = n(), m = l, h = () => e() && m === l && t() === f && n() === p;
		if (!e() || !f || !e5(p) || i().length === 0) return;
		if (d === "dialog-open-refresh") {
			let e = await nt.get(f);
			if (typeof e?.lastDialogRefreshAt == "number" && Date.now() - e.lastDialogRefreshAt < 6e4) return;
		}
		if (!h()) return;
		u();
		let g = ++l;
		s.status = "syncing";
		let _ = d === "dialog-open-refresh" ? we.runInbound(p, {
			ownerPubkeyHex: f,
			relayConfig: r(),
			reason: d,
			reconcileDirectReplyCandidates: o
		}) : {
			...ca.syncRecent(p, {
				ownerPubkeyHex: f,
				relayConfig: r(),
				reason: d,
				reconcileDirectReplyCandidates: o
			}),
			joinedExisting: !1
		};
		c = _;
		let v = await _.promise;
		g === l && c === _ && e() && t() === f && (c = null, s.status = "idle", _.joinedExisting || v.status === "cancelled" || v.changedParentEventIds.length === 0 || (await a(v.changedParentEventIds), g === l && e() && t() === f && n() === p && li({
			source: "dialog-inbound-sync",
			parentEventIds: v.changedParentEventIds,
			rxNostr: p,
			relayConfig: r(),
			isActive: () => e() && g === l && t() === f && n() === p
		}).then((r) => {
			if (!(r.status === "cancelled" || r.deletedReactionEventIds.length === 0 && r.deletedReplyEventIds.length === 0 || g !== l || !e() || t() !== f || n() !== p)) return Promise.resolve(a(v.changedParentEventIds)).catch(() => void 0);
		}).catch(() => void 0)));
	}
	async function f() {
		let r = t();
		if (!r) return;
		let i = l, a = n(), o = await nt.get(r);
		i === l && e() && t() === r && n() === a && await d(o?.lastSyncedAt ? "dialog-open-refresh" : "initial-dialog-bootstrap");
	}
	return X(() => {
		let e = t() ?? null;
		e !== s.activePubkeyHex && (u(), s.activePubkeyHex = e, s.hasStartedInitialDialogBootstrap = !1);
	}), X(() => {
		e() ? t() && e5(n()) && i().length !== 0 && (s.hasStartedInitialDialogBootstrap || (s.hasStartedInitialDialogBootstrap = !0, f())) : (u(), s.hasStartedInitialDialogBootstrap = !1);
	}), {
		state: s,
		cancelCurrentSync: u,
		runSync: d
	};
}
var n5 = {
	status: "valid",
	ruleVersion: 1
}, r5 = {
	status: "invalid",
	ruleVersion: 1
};
function i5(e) {
	return e?.status === "valid" && e.ruleVersion === 1;
}
function a5(e) {
	if (vc(e)) try {
		return `nostr:${me(e)} ${e.id} ${e.sig}`;
	} catch {}
	try {
		return `raw:${JSON.stringify(e)}`;
	} catch {
		return "raw:unserializable";
	}
}
function o5(e) {
	if (!vc(e)) return { ...r5 };
	try {
		let t = hc(e);
		return Sc(t) && me(t) === t.id && xc(t) ? { ...n5 } : { ...r5 };
	} catch {
		return { ...r5 };
	}
}
async function s5(e, t) {
	for (let { id: n, fingerprint: r, verification: i } of e) {
		let e = await t.get(n);
		e && a5(e.rawEvent) === r && await t.update(n, { rawEventVerification: i });
	}
}
function c5(e, t) {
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
async function l5(e, t, n, r) {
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
			await (n.transaction?.post ?? (async (e) => e()))(() => s5(e, n.post));
		}
		if (l.length > 0) {
			let e = l.splice(0);
			await (n.transaction?.deletion ?? (async (e) => e()))(() => s5(e, n.deletion));
		}
	}
	r?.({
		phase: "verifying",
		processed: o,
		total: a
	});
	for (let e of i) {
		let t = a5(e.record.rawEvent), n = s.get(t) ?? o5(e.record.rawEvent);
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
function u5(e, t) {
	if (!vc(e) || e.kind !== t) return !1;
	try {
		return Sc(e) && me(e) === e.id;
	} catch {
		return !1;
	}
}
function d5(e, t) {
	return e.created_at === t.created_at ? e.id === t.id ? 0 : e.id < t.id ? -1 : 1 : e.created_at - t.created_at;
}
function f5(e) {
	return e.rawEvent !== null && e.rawEvent !== void 0;
}
function p5(e, t, n) {
	return !i5(e.rawEventVerification) || !u5(t, 5) || t.pubkey !== n || e.targetAuthorPubkey !== n || e.deletionEventPubkey !== n || t.id !== e.deletionEventId ? !1 : at(t).includes(e.targetEventId);
}
function m5(e, t) {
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
async function h5(e, t, n, r = {}) {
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
		if (!yt(e.kind)) continue;
		if (!i5(e.rawEventVerification) || !pc(e.rawEvent, e) || !u5(e.rawEvent, e.kind)) {
			i.skippedPostCount += 1;
			continue;
		}
		a.push(hc(e.rawEvent)), s.add(e.eventId), i.exportedPostEventCount += 1;
		let t = e.rawEvent, n = xr(t);
		if (!n) continue;
		let r = f.get(n.eventId)?.rawEvent;
		!r || !vr(t, r, n.eventId) ? i.missingPayloadEventCount += 1 : p.has(r.id) || (p.add(r.id), a.push(hc(r)), i.exportedPayloadEventCount += 1);
	}
	let m = /* @__PURE__ */ new Map();
	for (let e of d) {
		let t = m.get(e.deletionEventId) ?? [];
		t.push(e), m.set(e.deletionEventId, t);
	}
	for (let t of m.values()) {
		let n = t.find((t) => p5(t, t.rawEvent, e));
		if (n) {
			let e = hc(n.rawEvent);
			o.push(e);
			for (let t of at(e)) c.add(t);
			i.exportedDeletionEventCount += 1;
		} else {
			for (let e of t) l.add(e.targetEventId);
			t.every((e) => !f5(e)) ? i.missingDeletionRawEventCount += 1 : i.invalidDeletionRawEventCount += 1;
		}
	}
	let h = /* @__PURE__ */ new Set();
	for (let e of u) yt(e.kind) && e.deletedAt !== void 0 && s.has(e.eventId) && !c.has(e.eventId) && !l.has(e.eventId) && h.add(e.eventId);
	i.missingDeletionRawEventCount += h.size, a.sort(d5), o.sort(d5);
	let g = [...a, ...o];
	return i.exportedEventCount = g.length, i.isPartial = i.skippedPostCount > 0 || i.missingDeletionRawEventCount > 0 || i.invalidDeletionRawEventCount > 0 || i.missingPayloadEventCount > 0, r.onProgress?.({ phase: "creating" }), {
		result: i,
		...m5(g, r.includeJsonl === !0)
	};
}
async function g5(e) {
	let t = e.postRecords.filter((t) => t.pubkeyHex === e.pubkeyHex), n = e.deletionRecords.filter((t) => t.targetAuthorPubkey === e.pubkeyHex);
	return await l5(t, n, e.verificationStores ?? c5(t, n), e.onProgress), h5(e.pubkeyHex, t, n, e);
}
function _5() {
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
var v5 = new class {
	postHistoryRepository;
	deletionRequestsRepository;
	workerFactory;
	sensitivePayloadRepository;
	constructor(e = {}) {
		this.postHistoryRepository = e.postHistoryRepository ?? hn, this.deletionRequestsRepository = e.deletionRequestsRepository ?? Ci, this.workerFactory = e.workerFactory ?? (() => new Worker(new URL(
			/* @vite-ignore */
			new URL("postHistoryJsonlExportWorker-9zve7o_7.js", import.meta.url).href,
			"" + import.meta.url
		), { type: "module" })), this.sensitivePayloadRepository = e.sensitivePayloadRepository ?? hr;
	}
	exportForPubkeyInWorker(e, t = {}) {
		if (!e) {
			let { jsonl: e, ...t } = _5();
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
		if (!e) return _5();
		let [t, n, r] = await Promise.all([
			this.postHistoryRepository.getAll({ pubkeyHex: e }),
			this.deletionRequestsRepository.getAllForTargetAuthorPubkey(e),
			this.sensitivePayloadRepository.getAllForPubkey(e)
		]), i = await g5({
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
}(), y5 = 5e3;
function b5() {
	let e = /* @__PURE__ */ new Date();
	return [
		String(e.getFullYear()).padStart(4, "0"),
		String(e.getMonth() + 1).padStart(2, "0"),
		String(e.getDate()).padStart(2, "0")
	].join("-");
}
function x5(e) {
	let t = Q(!1), n = Q(po({ phase: "loading" })), r, i, a = Q(!1), o = Q("postHistory.exportComplete"), s = Q(po({})), c;
	function l() {
		c &&= (clearTimeout(c), void 0), $(a, !1);
	}
	function u(e) {
		l(), $(o, e.isPartial ? "postHistory.exportPartial" : "postHistory.exportComplete", !0), $(s, {
			exported: e.exportedEventCount,
			skipped: e.skippedPostCount + e.missingDeletionRawEventCount + e.invalidDeletionRawEventCount
		}, !0), $(a, !0), c = setTimeout(() => {
			$(a, !1), c = void 0;
		}, y5);
	}
	return {
		get running() {
			return W(t);
		},
		get progress() {
			return W(n);
		},
		get ownerPubkeyHex() {
			return i;
		},
		get showMessage() {
			return W(a);
		},
		get messageKey() {
			return W(o);
		},
		get messageValues() {
			return W(s);
		},
		start: async function() {
			let d = e.getPubkeyHex();
			if (!d || W(t)) return;
			$(t, !0), $(n, { phase: "loading" }, !0);
			let f = new AbortController();
			r = f, i = d, e.onStart?.(), l();
			try {
				let { result: t, blob: i } = await v5.exportForPubkeyInWorker(d, {
					signal: f.signal,
					onProgress: (t) => {
						!f.signal.aborted && e.getShow() && r === f && $(n, t, !0);
					}
				});
				if (f.signal.aborted) return;
				let a = URL.createObjectURL(i), o = document.createElement("a");
				o.href = a, o.download = `ehagaki-post-history-${b5()}.jsonl`, o.style.display = "none", e.downloadContainer.appendChild(o), o.click(), setTimeout(() => {
					o.remove(), URL.revokeObjectURL?.(a);
				}, 1e3), u(t);
			} catch (e) {
				if (f.signal.aborted || e instanceof DOMException && e.name === "AbortError") return;
				$(o, "postHistory.exportFailed"), $(s, {}, !0), $(a, !0), c = setTimeout(() => {
					$(a, !1), c = void 0;
				}, y5);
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
var S5 = L("<div> </div>"), C5 = L("<p role=\"status\"> </p>"), w5 = L("<h3 class=\"post-history-current-month-heading svelte-9hvdbo\"><span class=\"post-history-current-month svelte-9hvdbo\"> </span></h3>"), T5 = L("<div class=\"calendar-icon svg-icon\" aria-hidden=\"true\"></div>"), E5 = L("<div class=\"repair-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div>"), e7 = L("<div class=\"search-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div>"), t7 = L("<div class=\"more-icon svg-icon\"></div>"), n7 = L("<div class=\"post-history-menu-summary\" role=\"presentation\"><span class=\"post-history-summary-line post-history-summary-count svelte-9hvdbo\"> </span></div> <!>", 1), r7 = L("<div class=\"return-to-latest-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), i7 = L("<div class=\"jump-to-oldest-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), a7 = L("<div class=\"export-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), o7 = L("<div class=\"import-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div> <span> </span>", 1), s7 = L("<div class=\"trash-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), c7 = L("<div class=\"post-history-menu-body\"><!> <!> <!> <!> <!> <!> <!> <!> <!></div>"), l7 = L("<!> <!>", 1), u7 = L("<div class=\"search-icon svg-icon svelte-9hvdbo\"></div>"), d7 = L("<div class=\"xmark-icon svg-icon svelte-9hvdbo\" aria-hidden=\"true\"></div>"), f7 = L("<div class=\"post-history-search-row svelte-9hvdbo\"><div><div class=\"post-history-search-leading svelte-9hvdbo\" aria-hidden=\"true\"><!></div> <input class=\"post-history-search-input svelte-9hvdbo\" type=\"search\"/></div> <!></div>"), p7 = L("<div class=\"post-history-list-loading svelte-9hvdbo\" aria-hidden=\"true\"><!></div>"), m7 = L("<span class=\"empty-history-icon svg-icon svelte-9hvdbo\"></span>"), h7 = L("<div class=\"empty-message svelte-9hvdbo\"> </div>"), g7 = L("<div class=\"empty-state svelte-9hvdbo\"><!></div>"), _7 = L("<div class=\"keyboard-arrow-up-icon svg-icon\" aria-hidden=\"true\"></div> ", 1), v7 = L("<div class=\"post-history-nav-row post-history-nav-row-top svelte-9hvdbo\"><!></div>"), y7 = L("<div class=\"post-history-auto-load-sentinel post-history-auto-load-newer-sentinel svelte-9hvdbo\"><!></div>"), b7 = L("<div aria-hidden=\"true\"><!></div>"), x7 = L("<!> <!> <div class=\"post-history-thread-anchor-post svelte-9hvdbo\"><div class=\"post-preview-body svelte-9hvdbo\"><!></div> <!> <!></div>", 1), S7 = L("<li><div class=\"post-history-main svelte-9hvdbo\"><div class=\"post-preview svelte-9hvdbo\"><!></div></div></li>"), C7 = L("<div class=\"post-history-auto-load-sentinel svelte-9hvdbo\"><!></div>"), w7 = L("<div class=\"post-history-auto-load-slot svelte-9hvdbo\" aria-hidden=\"true\"><!></div>"), T7 = L("<div class=\"post-history-sparse-state svelte-9hvdbo\" role=\"status\"><p class=\"svelte-9hvdbo\"> </p> <p class=\"svelte-9hvdbo\"> </p></div>"), E7 = L("<div class=\"cloud-download-icon svg-icon\" aria-hidden=\"true\"></div> ", 1), e9 = L("<div class=\"keyboard-arrow-down-icon svg-icon\" aria-hidden=\"true\"></div> ", 1), t9 = L("<div class=\"post-history-saved-boundary svelte-9hvdbo\" role=\"status\"><div class=\"post-history-saved-boundary-actions svelte-9hvdbo\"><!> <!></div></div>"), n9 = L("<div class=\"post-history-auto-load-slot svelte-9hvdbo\" aria-hidden=\"true\"><!></div> <div class=\"post-history-search-bottom-spacer svelte-9hvdbo\" aria-hidden=\"true\"></div>", 1), r9 = L("<div class=\"post-history-nav-row post-history-nav-row-bottom svelte-9hvdbo\"><!></div>"), i9 = L("<div class=\"post-history-auto-relay-fetch-status svelte-9hvdbo\" role=\"status\"><!></div>"), a9 = L("<div class=\"post-history-exhausted-state svelte-9hvdbo\"><!></div>"), o9 = L("<div class=\"post-history-search-bottom-spacer svelte-9hvdbo\" aria-hidden=\"true\"></div>"), s9 = L("<!> <!> <ul class=\"post-history-list svelte-9hvdbo\"></ul> <!> <!> <!>", 1), c9 = L("<div class=\"post-history-nav-row post-history-sync-footer svelte-9hvdbo\" role=\"status\"><!></div>"), l9 = L("<div class=\"vertical-align-top-icon svg-icon\" aria-hidden=\"true\"></div>"), u9 = L("<div class=\"post-history-latest-row svelte-9hvdbo\"><!></div>"), d9 = L("<div class=\"delete-confirm-body svelte-9hvdbo\"><p class=\"delete-confirm-description svelte-9hvdbo\"> </p> <p class=\"delete-confirm-warning svelte-9hvdbo\"> </p></div>"), f9 = L("<div class=\"delete-confirm-body svelte-9hvdbo\"><p class=\"delete-confirm-description svelte-9hvdbo\"> </p></div>"), p9 = L("<div class=\"post-history-tab-content svelte-9hvdbo\"><!> <!> <div class=\"post-history-heading svelte-9hvdbo\"><div class=\"post-history-heading-main svelte-9hvdbo\"><!> <!></div> <div class=\"post-history-heading-actions svelte-9hvdbo\"><!> <!> <!> <!></div></div> <!> <!> <div><!> <!></div> <!> <!> <!> <!> <!></div> <!> <!> <!> <!> <!> <!> <!>", 1), m9 = {
	hash: "svelte-9hvdbo",
	code: ".post-history-tab-content.svelte-9hvdbo {position:relative;display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden;width:100%;}.post-history-heading.svelte-9hvdbo {display:flex;align-items:stretch;justify-content:space-between;width:100%;height:48px;min-height:48px;flex:0 0 48px;overflow:hidden;padding:0;border-bottom:1px solid var(--border-hr);}.post-history-heading-main.svelte-9hvdbo {display:flex;align-items:center;flex:1 1 auto;min-width:0;align-self:stretch;gap:4px;}.post-history-current-month-heading.svelte-9hvdbo {display:flex;align-items:center;flex:0 1 auto;min-width:0;height:100%;margin:0;}.post-history-current-month.svelte-9hvdbo {display:block;color:var(--text-light);font-size:1.75rem;line-height:1.05;font-weight:600;letter-spacing:-0.04em;min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-left:12px;}.post-history-heading-action-button {width:50px;height:50px;min-width:50px;min-height:50px;flex:0 0 50px;padding:0;border:0;color:var(--text-muted);background-color:var(--dialog-bg);--btn-bg: var(--dialog-bg);}.post-history-heading-action-button .svg-icon {width:22px;height:22px;background-color:currentColor;--svg: currentColor;}\n            .post-history-heading-refetch-button .svg-icon,\n            .post-history-heading-search-button .svg-icon\n         {width:24px;height:24px;}.post-history-heading-calendar-button .calendar-icon {mask-image:var(--ehagaki-icon-63616c656e6461725f746f6461795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-heading-refetch-button:disabled:not(.loading) {opacity:0.45;}.post-history-heading-actions.svelte-9hvdbo {display:flex;align-items:center;justify-content:flex-end;align-self:stretch;flex:0 0 auto;min-width:0;gap:0;white-space:nowrap;}.post-history-action-button {color:var(--btn-post-preview-action);}.post-history-action-button .svg-icon {--svg: currentColor;}.post-history-menu-summary {padding:8px 12px 4px;color:var(--text-muted);font-size:0.875rem;line-height:1.35;user-select:text;}.post-history-summary-line.svelte-9hvdbo {overflow-wrap:anywhere;}.post-history-summary-count.svelte-9hvdbo {flex:0 0 auto;white-space:nowrap;text-align:end;}.post-history-repair-button {white-space:nowrap;padding:6px 10px;font-size:0.82rem;}.post-history-search-row.svelte-9hvdbo {display:flex;align-items:center;width:100%;}.post-history-search-input-wrapper.svelte-9hvdbo {position:relative;flex:1 1 auto;min-width:0;border:1px solid var(--border-soft);background:var(--background);color:var(--text);font:inherit;border-bottom:1px solid var(--border-hr);}.post-history-search-leading.svelte-9hvdbo {display:flex;position:absolute;inset:0 auto 0 0;width:40px;align-items:center;justify-content:center;color:var(--text-muted);pointer-events:none;}.post-history-search-leading .search-icon,\n    .post-history-search-leading .inline-spinner {width:24px;height:24px;}.post-history-search-leading .loading-placeholder {width:24px;height:24px;flex:0 0 24px;}.post-history-search-active.svelte-9hvdbo {border-bottom-color:color-mix(\n            in srgb,\n            var(--theme),\n            var(--border-hr) 55%\n        );}.post-history-search-input.svelte-9hvdbo {display:block;width:100%;min-width:0;padding:10px 12px 10px 40px;border:0;background:transparent;color:inherit;font:inherit;}.post-history-search-close.square {flex:0 0 auto;min-height:40px;aspect-ratio:1;padding:0;background:var(--btn-bg);.svg-icon {width:28px;height:28px;}}.post-history-search-input.svelte-9hvdbo::placeholder {color:var(--text-muted);}.post-history-nav-row.svelte-9hvdbo {display:flex;justify-content:center;width:100%;padding:8px 16px;}.post-history-nav-row-top.svelte-9hvdbo {padding-bottom:0;}.post-history-nav-row-bottom.svelte-9hvdbo {padding-top:0;}.post-history-search-bottom-spacer.svelte-9hvdbo {\n        /* Clear the 50px return-to-latest button and its 12px bottom inset. */height:62px;}.post-history-auto-load-sentinel.svelte-9hvdbo {display:grid;width:100%;min-height:24px;place-items:center;}.post-history-auto-load-slot.svelte-9hvdbo {display:grid;height:24px;min-height:24px;place-items:center;}.post-history-auto-load-newer-slot.svelte-9hvdbo:not(.post-history-auto-load-newer-slot-reserved) {height:0;min-height:0;}.post-history-nav-button.primary {opacity:1;}.post-history-nav-button:not(.primary) {min-height:50px;white-space:nowrap;gap:4px;}.post-history-exhausted-state.svelte-9hvdbo {display:flex;flex-direction:column;gap:10px;align-items:center;padding:0 16px 8px 16px;}\n\n    /* Match the button height so switching to manual fetch does not shift rows. */.post-history-auto-relay-fetch-status.svelte-9hvdbo {display:flex;align-items:center;justify-content:center;min-height:50px;max-width:100%;}.post-history-latest-row.svelte-9hvdbo {position:absolute;inset:auto 16px 12px auto;display:flex;justify-content:flex-end;width:auto;margin:0;padding:0;z-index:3;.post-history-latest-button {min-width:50px;min-height:50px;background-color:color-mix(in srgb, var(--theme) 15%, transparent);backdrop-filter:blur(1px);.vertical-align-top-icon {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f746f705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:26px;height:26px;opacity:0.6;}}}.post-history-container.svelte-9hvdbo {flex:1 1 auto;min-height:0;width:100%;overflow-y:auto;}.post-history-container.post-history-auto-load-enabled.svelte-9hvdbo {overflow-anchor:none;}.empty-state.svelte-9hvdbo {display:grid;gap:8px;min-height:100px;align-content:center;}.post-history-list-loading.svelte-9hvdbo {display:grid;min-height:100px;place-items:center;}.empty-message.svelte-9hvdbo {font-size:1rem;}.empty-history-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-686973746f72795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.status-loading-placeholder {justify-content:flex-end;width:auto;max-width:min(38vw, 240px);min-width:0;overflow:hidden;flex:0 1 auto;white-space:nowrap;column-gap:0;color:var(--text-muted);font-size:0.8rem;line-height:1.3;height:auto;}.post-history-heading-status-placeholder {color:var(--svg);}.status-loading-placeholder .loader-container {.square {background:currentColor;}}.status-loading-placeholder .placeholder-text {color:inherit;font-size:inherit;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.status-error {color:var(--danger);}.post-history-heading-status-placeholder.status-error {color:var(--svg);}.status-loading-placeholder.status-error .square {background-color:var(--danger);}.post-history-list.svelte-9hvdbo {width:100%;margin:0;padding:0;list-style:none;}.post-history-item.svelte-9hvdbo {display:flex;align-items:center;border-bottom:1px solid var(--border-hr-light);padding:6px;}.post-history-item.svelte-9hvdbo:last-child {border-bottom:none;}.post-history-item-focused.svelte-9hvdbo {\n        /* Opaque, so the footer can reuse it as the surface its buttons and badges cut out of. */--post-history-focused-bg: color-mix(in srgb, var(--theme) 14%, var(--dialog-bg));background-color:var(--post-history-focused-bg);box-shadow:inset 3px 0 0 var(--theme);}.post-history-item-focused.svelte-9hvdbo .post-preview-footer.post-preview-footer-regular {--post-history-preview-footer-surface: var(--post-history-focused-bg);}.post-history-item-deleted.svelte-9hvdbo .post-preview-body:where(.svelte-9hvdbo) {opacity:0.65;}.post-history-main.svelte-9hvdbo {display:flex;flex-direction:column;flex:1 1 0;min-width:0;gap:2px;}.post-history-menu-content .menu-action-button .calendar-icon {mask-image:var(--ehagaki-icon-63616c656e6461725f746f6461795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .find_in_page-icon {mask-image:var(--ehagaki-icon-66696e645f696e5f706167655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .broadcast-icon {mask-image:var(--ehagaki-icon-63656c6c5f746f7765725f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .raw-json-icon {mask-image:var(--ehagaki-icon-646174615f6f626a6563745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .export-icon {mask-image:var(--ehagaki-icon-75706c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-menu-content .menu-action-button .import-icon {mask-image:var(--ehagaki-icon-646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}\n            .post-history-menu-content\n                .menu-action-button\n                .collapse-content-icon\n         {mask-image:var(--ehagaki-icon-636f6c6c617073655f636f6e74656e745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;width:24px;height:24px;}\n            .post-history-menu-content\n                .menu-action-button\n                .return-to-latest-icon\n         {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f746f705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}\n            .post-history-menu-content .menu-action-button .jump-to-oldest-icon\n         {mask-image:var(--ehagaki-icon-766572746963616c5f616c69676e5f626f74746f6d5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);background-color:currentColor;}.post-history-nav-button .keyboard-arrow-up-icon {mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f75705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:28px;height:28px;}.post-history-nav-button .keyboard-arrow-down-icon {mask-image:var(--ehagaki-icon-6b6579626f6172645f6172726f775f646f776e5f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:28px;height:28px;}.post-history-nav-button .cloud-download-icon {mask-image:var(--ehagaki-icon-636c6f75645f646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);width:28px;height:28px;}.post-history-nav-loading-placeholder .loader-container .square {background-color:currentColor;}.post-preview.svelte-9hvdbo {display:flex;flex-direction:column;min-width:0;color:var(--text);font-size:1rem;}.post-history-thread-anchor-post.svelte-9hvdbo {display:flex;flex-direction:column;min-width:0;}.post-preview-body.svelte-9hvdbo {display:flex;flex-direction:column;padding-inline-start:1rem;gap:4px;}.delete-confirm-body.svelte-9hvdbo {display:flex;flex-direction:column;justify-content:center;gap:0.5rem;margin:10px 0 30px 0;margin-inline:auto;text-align:start;}.delete-confirm-description.svelte-9hvdbo,\n    .delete-confirm-warning.svelte-9hvdbo {line-height:1.5;margin:0;}.delete-confirm-warning.svelte-9hvdbo {color:var(--text-light);font-size:0.875rem;}.copy-icon {mask-image:var(--ehagaki-icon-66696c655f636f70795f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.search-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-7365617263685f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-search-close .xmark-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.repair-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-726566726573685f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-saved-boundary.svelte-9hvdbo,\n    .post-history-sparse-state.svelte-9hvdbo {display:grid;gap:8px;margin:16px 0;padding:12px;border:1px solid var(--border-hr);border-radius:var(--radius);color:var(--text-muted);background:color-mix(in srgb, var(--bg-input) 72%, transparent);}.post-history-saved-boundary.svelte-9hvdbo {padding:0;border:0;border-radius:0;background:transparent;}.post-history-saved-boundary.svelte-9hvdbo p:where(.svelte-9hvdbo),\n    .post-history-sparse-state.svelte-9hvdbo p:where(.svelte-9hvdbo) {margin:0;}.post-history-saved-boundary-actions.svelte-9hvdbo {display:flex;width:fit-content;max-width:100%;box-sizing:border-box;justify-self:center;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:8px;}.post-history-saved-boundary-actions .post-history-nav-button {height:52px;}\n\n    @media (max-width: 600px) {.post-history-saved-boundary-actions.svelte-9hvdbo {width:min(100%, 320px);flex-direction:column;align-items:center;}.post-history-saved-boundary-actions .post-history-nav-button {width:100%;flex:0 0 52px;}\n    }.import-icon.svelte-9hvdbo {mask-image:var(--ehagaki-icon-636c6f75645f646f776e6c6f61645f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.trash-icon {mask-image:var(--ehagaki-icon-64656c6574655f666f72657665725f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function h9(e, t) {
	wa(t, !0), io(e, m9);
	let n = () => es(b, "$_", i), r = () => es(ie, "$locale", i), [i, a] = To(), o = (e, t = ro) => {
		{
			let n = Z(() => at.getQuotePreviewsByEventId(t())), r = Z(() => x() ? gu : void 0), i = Z(() => v() ? _u : void 0), a = Z(() => y() ? vu : void 0);
			o0(e, {
				get parentEventId() {
					return t();
				},
				get previews() {
					return W(n);
				},
				get emojiLoadStateByUrl() {
					return va.emojiLoadStateByUrl;
				},
				get emojiImageMetaByUrl() {
					return va.emojiImageMetaByUrl;
				},
				get scrollRoot() {
					return W(oi);
				},
				getSensitiveBodyLoader: Sa,
				getModel: (e) => W(ds)[e],
				getNestedPreviews: (e) => at.getNestedQuotePreviews(e),
				getNestedModel: (e) => W(hs)[e],
				onImageOpen: cd,
				onRetry: (e) => at.retryQuotePreview(e),
				get onReactionPost() {
					return W(r);
				},
				get onZapPost() {
					return S();
				},
				get onReplyPost() {
					return W(i);
				},
				get onQuotePost() {
					return W(a);
				},
				getReactionReadModel: Sl,
				isReactionExpanded: bl,
				getReactionLabel: Cl,
				onToggleReaction: xl,
				get buildRecord() {
					return _c;
				},
				buildMenuKey: cu,
				isMenuOpen: (e) => Et.isPostMenuOpen(e),
				onMenuOpenChange: lu,
				getActionItems: (e) => Te(e, { externalClient: !0 })
			});
		}
	}, s = (e, t = ro) => {
		o(e, () => t().eventId);
	}, c = (e, t = ro) => {
		o(e, () => t().id);
	}, l = (e, t = ro) => {
		let n = Z(() => Sl(t().eventId));
		var r = J(), i = K(r), a = (e) => {
			{
				let r = Z(() => bl(t().eventId)), i = Z(() => Cl(t().eventId));
				ws(e, {
					get count() {
						return W(n).totalCount;
					},
					get expanded() {
						return W(r);
					},
					get ariaLabel() {
						return W(i);
					},
					onToggle: () => xl(t().eventId)
				});
			}
		};
		V(i, (e) => {
			W(n) && W(n).totalCount > 0 && e(a);
		}), R(e, r);
	}, u = (e, t = ro) => {
		let n = Z(() => Sl(t().eventId));
		var r = J(), i = K(r), a = (e) => {
			ic(e, {
				get readModel() {
					return W(n);
				},
				get emojiLoadStateByUrl() {
					return va.emojiLoadStateByUrl;
				},
				get emojiImageMetaByUrl() {
					return va.emojiImageMetaByUrl;
				}
			});
		}, o = Z(() => W(n) && W(n).totalCount > 0 && bl(t().eventId));
		V(i, (e) => {
			W(o) && e(a);
		}), R(e, r);
	}, d = (e, t = ro, r = ro) => {
		{
			let i = Z(() => Et.isPostMenuOpen(r())), a = Z(() => n()(r().startsWith("repost-target:") ? "repost.targetActions" : "repost.outerActions"));
			cs(e, {
				get readOnly() {
					return _();
				},
				get open() {
					return W(i);
				},
				onOpenChange: (e) => lu(r(), e),
				get post() {
					return t();
				},
				get owner() {
					return E();
				},
				get rxNostr() {
					return D();
				},
				get relayConfig() {
					return O();
				},
				get operations() {
					return hl;
				},
				active: () => W(k) && !j,
				get triggerLabel() {
					return W(a);
				},
				onDelete: () => tu(t()),
				onRequestRepost: () => void nt(t()),
				onRefresh: () => st.refreshRelatedEvents(t()),
				onBroadcastPointerDown: (e) => iu(t(), e),
				onBroadcastPost: (e) => void nu(t(), e),
				get onRepost() {
					return w();
				},
				get repostPending() {
					return ee();
				}
			});
		}
	}, f = is().overlayTarget, p = Y(t, "show", 3, !1), m = Y(t, "sessionOpen", 3, void 0), g = Y(t, "onInitialReady", 3, void 0), _ = Y(t, "readOnly", 3, !1), v = Y(t, "onReplyPost", 3, void 0), y = Y(t, "onQuotePost", 3, void 0), x = Y(t, "onReactionPost", 3, void 0), S = Y(t, "onZapPost", 3, void 0), w = Y(t, "onRepostPost", 3, void 0), ee = Y(t, "repostPending", 3, !1), te = Y(t, "onRetryRepostSave", 3, void 0), ne = Y(t, "repostSaveFailure", 3, null), E = Y(t, "pubkeyHex", 3, null), D = Y(t, "rxNostr", 3, void 0), O = Y(t, "relayConfig", 3, null), ae = Y(t, "latestPostedEvent", 3, null), oe = Y(t, "inboundInteractionSave", 3, null), se = Y(t, "authoredSelfPostSave", 3, null), ue = Y(t, "reconcileInboundDirectReplyCandidates", 3, void 0), de = Y(t, "notifySavedAuthoredPosts", 3, void 0), fe = Q(!1), k = Z(() => p() && !W(fe)), pe = Z(() => _() || !!(v() || y())), A = 0, j = !1, M = !1;
	function me() {
		M = !1, $(fe, !1);
	}
	function he() {
		W(fe) || (M || ha.saveCurrentSessionScrollAnchor(), $(fe, !0), W(oi)?.querySelectorAll("audio, video").forEach((e) => e.pause()), A++, un++, we++, F.suspend(), ha.suspend(), ma.suspend(), rt.cancelCurrentChannelResolution(), st.cancelCurrentGraphFetches(), Ct.suspend(), Tt.cancelCurrentSync(), _e.reset(), P.invalidateScope("post-history-listing-quote-visible-range-repair"), at.suspend(), ve.suspend(), P.invalidateScope("post-history-repost-operation"), va.suspend(), Et.resetDeleteConfirmation(), Et.closeAllPostItemMenus(), $(Sn, !1), Cn.suspend(), $(cr, !1), $(dr, null), $(on, !1), $(xn, !1), $(gn, !1), vn += 1, $(_n, !1), nn.resetState(), ru(), Tn.hideMessage(), rr(), Tn.cancel(), $(ii, !1), $(ni, [], !0), $(ri, -1), $(gr, {}, !0), $(hr, {}, !0), $(ci, !1), $(_i, !1), Ci = !1, wi = !1, $(di, !1), $(fi, !1));
	}
	X(() => {
		let e = p();
		Eo(() => e ? me() : he());
	});
	function N() {
		let e = A, t = E(), n = D();
		return () => e === A && W(k) && t === E() && n === D();
	}
	let _e = dt({
		getShow: () => !j && W(k),
		getRxNostr: () => j ? void 0 : D()
	}), P = ur({
		loadRepostTarget: na,
		getOwner: () => E(),
		getShow: () => !j && W(k),
		getRxNostr: () => j ? void 0 : D(),
		getRelayConfig: () => j ? null : O(),
		profileSyncCoordinator: _e
	}), F = ib({
		getShow: () => !j && W(k),
		getSessionOpen: () => m() ?? p(),
		getPubkeyHex: () => j ? null : E(),
		getRxNostr: () => j ? void 0 : D(),
		getRelayConfig: () => j ? null : O(),
		getSessionScrollState: () => ha.readCurrentSessionScrollState(),
		onSessionScrollStateInvalidated: () => ha.clearAllSessionScrollAnchorsForCurrentPubkey(),
		onSavedAuthoredPosts: async (e) => {
			await de()?.(e);
		},
		onLocalHistoryChanged: rd,
		prepareLocalPreviews: (e, t) => {
			let n = N(), r = [...at.collectLocalDescriptors(e), ...ve.collectLocalDescriptors(e)];
			if (r.length > 0) return P.prepareLocalTargets(r, () => n() && t());
		},
		onChildInteractionBadgeRefreshRequested: (e, t) => st.loadCachedChildInteractionStateForPosts(e, t),
		onQuoteVisibleRangeRefreshRequested: (e) => at.refreshQuotePreviews(e),
		quoteVisibleRangeRepairExecutor: async (e, t) => {
			let n = function(e) {
				let t = mi.buildIndex(e);
				return Object.values(t.contextsByEventId).map((e) => mi.toDescriptor(e, "post-history-listing-quote-visible-range-repair"));
			}(t.visiblePosts);
			n.length !== 0 && await P.ensureTargets(n);
		},
		pageSize: 50
	}), ve = wn({
		getShow: () => !j && W(k),
		getPubkey: () => j ? null : E(),
		getPosts: () => F.posts,
		resolver: P
	}), be = Z(() => new Map(F.posts.flatMap((e) => lr(e.kind) ? [[e.eventId, ve.getPreview(e)]] : [])));
	function xe(e) {
		return e === 6 ? n()("repost.entry") : e === 16 ? n()("composerTarget.genericRepost") : null;
	}
	function Se(e) {
		return W(be).get(e.eventId) ?? ve.getPreview(e);
	}
	let Ce = Q(null), we = 0;
	X(() => (W(k), E(), we++, $(Ce, null), () => P.invalidateScope("post-history-repost-operation")));
	function Te(e, t) {
		return {
			onRepost: et(e) ? () => void nt(e) : void 0,
			repostPending: ee(),
			kind: e.kind,
			copyFailed: nn.copyState[e.eventId] === "failed",
			showBroadcast: !_() && function(e) {
				return cc(e) !== null;
			}(e),
			broadcastSending: ml(e),
			showDelete: eu(e),
			deletionSending: fl(e),
			onCopyPointerDown: (t) => nn.captureCopyPointerPosition(e, t),
			onCopyNevent: (t) => void nn.handleCopyNevent(e, t),
			...t.externalClient ? {
				externalClientLabel: mu(),
				onOpenExternalClient: () => hu(e)
			} : {},
			onShowRawJson: () => uu(e.rawEvent, [
				...e.relayHints,
				...e.acceptedRelays,
				...e.fetchedRelays ?? []
			]),
			onBroadcastPointerDown: (t) => iu(e, t),
			onBroadcastPost: (t) => void nu(e, t),
			onOpenDeleteConfirm: () => tu(e)
		};
	}
	function et(e) {
		return !!w() && or(e.kind) && e.deletedAt === void 0 && pc(e.rawEvent, e);
	}
	async function nt(e) {
		if (!w() || ee() || !et(e)) return;
		$(Ce, null);
		let t = we, n = N(), r = await w()(e, (e, t) => {
			if (!n()) throw new DOMException("History tab suspended", "AbortError");
			return P.prepareRepostTarget({
				relationKind: "repost",
				scopeKey: "post-history-repost-operation",
				targetEventId: e.id,
				authorHint: e.pubkey,
				relayHints: t
			}, e);
		});
		t === we && W(k) && $(Ce, r, !0);
	}
	let rt = gs({
		getShow: () => !j && W(k),
		getSessionOpen: () => m() ?? p(),
		getPosts: () => [...F.posts, ...F.posts.flatMap((e) => {
			if (!lr(e.kind)) return [];
			let t = Se(e);
			return t.status === "resolved" && t.event?.kind === 42 ? [aa(t.event, t.relayHints)] : [];
		})],
		getRxNostr: () => j ? void 0 : D(),
		getRelayConfig: () => j ? null : O(),
		getIsSearchMode: () => F.isSearchMode
	}), at = nr({
		getShow: () => !j && W(k),
		getPosts: () => F.posts,
		getSourceEvents: () => W(ht),
		getRxNostr: () => j ? void 0 : D(),
		getRelayConfig: () => j ? null : O(),
		relatedTargetResolver: P,
		profileSyncCoordinator: _e
	});
	function ot(e) {
		let t = Se(e);
		return t.status === "resolved" && t.event?.kind === 42 ? rt.getChannelText(aa(t.event, t.relayHints), n()) : null;
	}
	let st = Ex({
		onRelatedEventsRefreshed: (e) => {
			(e === "success" || e === "partial") && ir();
		},
		onDeletedPost: (e, t, n) => F.patchDeletedPost(e, t, n),
		getShow: () => !j && W(k),
		getSessionOpen: () => m() ?? p(),
		getPubkeyHex: () => j ? null : E(),
		getRxNostr: () => j ? void 0 : D(),
		getRelayConfig: () => j ? null : O(),
		relatedTargetResolver: P,
		profileSyncCoordinator: _e
	}), ct = Z(() => new Map(F.posts.map((e) => [e.eventId, e]))), lt = Z(() => new Map(F.posts.map((e) => [e.eventId, st.getAnchorState(e)])));
	function ut(e) {
		return W(lt).get(e.eventId) ?? st.getAnchorState(e);
	}
	function ft(e) {
		if (lr(e.kind)) {
			let t = Se(e);
			return t.status === "resolved" && t.event && !lr(t.event.kind) ? [{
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
	let pt = Z(() => new Map(F.posts.map((e) => [e.eventId, ft(e)]))), ht = Z(() => [...W(pt).values()].flat());
	function gt(e) {
		return at.getQuotePreviewsByEventId(e).length > 0;
	}
	function vt(e) {
		let t = [], n = [e.eventId, ...(W(pt).get(e.eventId) ?? []).map((e) => e.event.id)];
		for (let e of n) for (let n of at.getQuotePreviewsByEventId(e)) t.push(n), n.status === "resolved" && t.push(...at.getNestedQuotePreviews(n.event.id));
		return t;
	}
	let yt = Z(function() {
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
			let t = [6, 16].includes(e.kind) ? Ee(e.rawEvent) : null;
			t && n(t.event, [
				...e.fetchedRelays ?? [],
				...e.acceptedRelays,
				...e.relayHints
			]);
			let i = lr(e.kind) ? Se(e) : null;
			i?.status === "resolved" && i.event && n(i.event, i.relayHints);
			let a = ut(e);
			r(a.parentNodeState), a.replyNodeStates.forEach(r);
			for (let t of vt(e)) t.status === "resolved" && n(t.event, t.relayHints);
		}
		return Array.from(e.values());
	}), Ct = vs({
		getShow: () => !j && W(k),
		getSessionOpen: () => m() ?? p(),
		getPubkeyHex: () => j ? null : E(),
		getRxNostr: () => j ? void 0 : D(),
		getRelayConfig: () => j ? null : O(),
		getTargets: () => W(yt),
		profileSync: _e
	}), Tt = t5({
		getShow: () => !j && W(k),
		getPubkeyHex: () => j ? null : E(),
		getRxNostr: () => j ? void 0 : D(),
		getRelayConfig: () => j ? null : O(),
		getPosts: () => F.posts,
		onSavedInboundInteractions: (e) => st.loadCachedChildInteractionStateForPosts(F.posts, e),
		reconcileDirectReplyCandidates: (e) => ue()?.(e) ?? Promise.resolve({
			changedParentEventIds: [],
			savedDirectReplyCount: 0,
			unresolvedParentEventIds: e.map((e) => e.classification.parentEventId).filter((e) => !!e)
		})
	}), Et = Cs(), nn = uc();
	function rn() {
		let e = /* @__PURE__ */ new Date();
		return fd(`${e.getFullYear()}-${`${e.getMonth() + 1}`.padStart(2, "0")}-${`${e.getDate()}`.padStart(2, "0")}`);
	}
	let on = Q(!1), sn = Q("none"), ln = Q(!1), un = 0, dn = Q(null);
	X(() => {
		F.isSearchMode && $(dn, null);
	});
	let pn = Q(po(rn())), hn = Q(po(rn())), gn = Q(!1), _n = Q(!1), vn = 0, yn = Z(() => F.showStatusLoader && !W(_n)), bn = null, xn = Q(!1), Sn = Q(!1), Cn = by({
		getShow: () => !j && W(k),
		getScope: () => ({
			ownerPubkeyHex: E(),
			rxNostr: D(),
			relayConfig: O()
		}),
		onSettled: async function(e) {
			let t = N();
			if (!t()) return;
			let n = E(), r = un, i = ha.captureHistoryScrollAnchor(), a = W(oi)?.scrollTop ?? null;
			await F.refreshAfterRelayScan(e), await ho(), t() && W(k) && E() === n && r === un && W(oi) && !ha.restoreHistoryScrollAnchor(i) && a !== null && (W(oi).scrollTop = a);
		}
	}), Tn = x5({
		getShow: () => W(k),
		getPubkeyHex: () => E(),
		downloadContainer: f,
		onStart: () => {
			$(xn, !1);
		}
	}), En = Q(!1), er = Q("postHistory.relatedEventsApplied"), tr;
	function rr() {
		tr !== void 0 && (clearTimeout(tr), tr = void 0), $(En, !1);
	}
	function ir(e = "postHistory.relatedEventsApplied") {
		rr(), $(er, e, !0), $(En, !0), e === "postHistory.relatedEventsApplied" && (tr = setTimeout(rr, 1800));
	}
	async function ar(e, t = e.eventId) {
		let n = N();
		ir("postHistory.relatedEventsChecking");
		try {
			await st.refreshRelatedEvents(e, t);
		} finally {
			n() && W(er) === "postHistory.relatedEventsChecking" && rr();
		}
	}
	let cr = Q(!1), dr = Q(null), pr = Q(po([])), mr = Q(0), hr = Q(po({})), gr = Q(po({})), _r = Q(!1), vr = Q(0), yr = Q(0), br = Q("postHistory.broadcastSent"), xr, Sr = Q(void 0), wr = Q(po({})), Tr = Q(po({})), Er = ys({
		getShow: () => !j && W(k),
		getOwnerPubkey: () => j ? null : E(),
		getTargets: () => F.posts,
		getRxNostr: () => D()
	});
	function ti(e) {
		$(Tr, {
			...W(Tr),
			[e]: !W(Tr)[e]
		}, !0);
	}
	let ni = Q(po([])), ri = Q(-1), ii = Q(!1), ai = Q(null), oi = Q(null), si = Q(null), ci = Q(!1), di = Q(!1), fi = Q(!1), pi = Q(po(typeof navigator > "u" || navigator.onLine !== !1)), hi = Q(!1), _i = Q(!1), vi = Q(!1), bi = 0, xi = Q(0), Si = Q(null), Ci = !1, wi = !1, Ti = !1, Ei = !1, ta = null, ra = null, oa = typeof IntersectionObserver < "u", sa = Z(() => oa && W(pi) && !W(fi));
	X(() => {
		if (typeof window > "u") return;
		let e = () => {
			$(pi, navigator.onLine !== !1);
		};
		return e(), window.addEventListener("online", e), window.addEventListener("offline", e), () => {
			window.removeEventListener("online", e), window.removeEventListener("offline", e);
		};
	}), X(() => {
		E(), D(), Eo(() => {
			$(ci, !1), $(di, !1), Ci = !1, $(fi, !1);
		});
	}), X(() => {
		F.state.hasOlderLocal && Eo(() => {
			$(fi, !1);
		});
	});
	let ca = Q(!1), la = null, da = Q(null), fa = Q(!1), pa = Q(!1), ma = oc({
		getShow: () => !j && W(k),
		getSessionOpen: () => m() ?? p(),
		getPosts: () => F.posts.map((e) => ({
			eventId: e.eventId,
			content: wt(e.content, e.tags)
		})),
		getContainer: () => W(oi)
	}), ha = gb({
		getShow: () => !j && W(k),
		getPubkeyHex: () => j ? null : E(),
		getPosts: () => F.posts,
		getLocale: () => r(),
		getContainer: () => W(oi),
		getIsSearchMode: () => F.isSearchMode,
		getSearchQuery: () => F.state.searchQuery
	});
	function ga(e) {
		let t = e.parentExpansion;
		return [t.visibleParent && [
			e.parentNodeState?.node.eventId ?? ("parentNode" in e ? e.parentNode?.eventId : null),
			t.parentDeleted,
			t.parentMissing,
			t.parentError,
			e.parentNodeState && ga(e.parentNodeState)
		], e.repliesActionState.visible && e.replyNodeStates.map((e) => [e.node.eventId, ga(e)])];
	}
	let _a = null;
	_o(() => {
		if (!W(k) || !W(oi)) {
			_a = null;
			return;
		}
		let e = F.posts, t = JSON.stringify(e.map((e) => {
			let t = vt(e).map((e) => [e.eventId, e.status === "idle" ? "loading" : e.status]);
			if (lr(e.kind)) {
				let n = Se(e);
				return [
					n.status,
					n.event?.id,
					n.saveFailed,
					n.event?.kind === 42 ? ot(e) : null,
					t
				];
			}
			return [t, ga(ut(e))];
		})), n = _a;
		_a = {
			posts: e,
			key: t
		}, n?.posts === e && n.key !== t && Eo(() => {
			let t = N();
			ha.preserveRelatedLayoutScroll(() => t() && F.posts === e);
		});
	});
	let va = ea({
		getShow: () => !j && W(k),
		getSessionOpen: () => m() ?? p(),
		getEmojiUrls: () => W(_s),
		onStateChanged: (e) => {
			let t = os(W(no), e);
			t.size > 0 && ma.remeasure(t);
		}
	}), ya = /* @__PURE__ */ new WeakMap();
	function ba(e) {
		let t = ya.get(e);
		if (t) return t;
		let n = lr(e.kind) ? "" : wt(e.content, e.tags), r = re({
			content: n,
			tags: e.tags
		}), i = tn({
			kind: e.kind,
			sourceContent: n,
			displayContent: r,
			tags: e.tags,
			media: ua(n, e.media)
		});
		return ya.set(e, i), i;
	}
	let xa = ss();
	function Sa(e) {
		return xa.get(e, {
			ownerPubkey: E(),
			rxNostr: D(),
			relayConfig: O()
		});
	}
	let to = Z(() => {
		let e = {};
		for (let t of F.posts) e[t.eventId] = ba(t);
		return e;
	}), no = Z(() => ls(Object.entries(W(to)).map(([e, t]) => ({
		eventId: e,
		emojiUrls: t.previewContent.emojiUrls
	})))), L = Z(() => F.isRefetchingAroundCurrentView ? null : F.currentViewRefetchStatusMessageKey ?? F.syncStatusMessageKey), oo = Z(() => F.currentViewRefetchStatusMessageKey ? F.currentViewRefetchStatusMessageValues : null), so = Z(() => F.syncStatus === "failed" || F.currentViewRefetchStatusMessageKey === "postHistory.repairFetchFailed"), lo = Z(() => F.canReturnToLatest || !ha.isHistoryScrolledToTop), uo = Z(() => F.canJumpToOldest || !ha.isHistoryScrolledToBottom), fo = Z(() => F.isSearchMode ? F.searchResultStatus === "loading" : F.initialLocalLoadStatus === "loading"), bo = Z(() => F.posts.length === 0 && (F.isSearchMode ? F.searchResultStatus === "ready" : F.initialLocalLoadStatus === "ready"));
	X(() => {
		if (!W(k) || W(pa) || !g()) return;
		let e = F.isSearchMode ? F.searchResultStatus : F.initialLocalLoadStatus;
		(!E() || F.posts.length > 0 || e === "ready" || e === "failed") && ($(pa, !0), g()());
	});
	let So = /* @__PURE__ */ new WeakMap(), wo = {};
	function rs(e, t) {
		if (t[e.id]) return;
		let n = So.get(e);
		n || (n = T(e.kind) ? mt(e) : gi(e), So.set(e, n)), t[e.id] = n;
	}
	function as(e, t, n) {
		if (e && !n.has(e.node.eventId)) {
			n.add(e.node.eventId), rs(e.node.event, t), as(e.parentNodeState, t, n);
			for (let r of e.replyNodeStates) as(r, t, n);
		}
	}
	let ds = Z(() => {
		let e = {};
		for (let t of F.posts) {
			let n = /* @__PURE__ */ new Set(), r = lr(t.kind) ? Se(t).event : null;
			r && rs(r, e);
			for (let n of W(pt).get(t.eventId) ?? []) rs(n.event, e);
			for (let n of [t.eventId, ...(W(pt).get(t.eventId) ?? []).map((e) => e.event.id)]) for (let t of at.getQuotePreviewsByEventId(n)) t.status === "resolved" && rs(t.event, e);
			let i = ut(t);
			i.parentNode && rs(i.parentNode.event, e), as(i.parentNodeState, e, n);
			for (let t of i.replyNodeStates) as(t, e, n);
		}
		let t = Object.keys(e);
		return (t.length !== Object.keys(wo).length || t.some((t) => e[t] !== wo[t])) && (wo = e), wo;
	}), ps = /* @__PURE__ */ new WeakMap(), ms = {}, hs = Z(() => {
		let e = {};
		for (let t of F.posts) {
			let n = [t.eventId, ...(W(pt).get(t.eventId) ?? []).map((e) => e.event.id)];
			for (let t of n) for (let n of at.getQuotePreviewsByEventId(t)) if (n.status === "resolved") for (let t of at.getNestedQuotePreviews(n.event.id)) {
				if (t.status !== "resolved" || e[t.event.id]) continue;
				let n = ps.get(t.event);
				n || (n = T(t.event.kind) ? mt(t.event) : tn({
					kind: t.event.kind,
					eventId: t.event.id,
					sourceContent: t.event.content,
					tags: t.event.tags
				}), ps.set(t.event, n)), e[t.event.id] = n;
			}
		}
		let t = Object.keys(e);
		return (t.length !== Object.keys(ms).length || t.some((t) => e[t] !== ms[t])) && (ms = e), ms;
	}), _s = Z(() => {
		let e = /* @__PURE__ */ new Set();
		for (let t of [
			...Object.values(W(to)),
			...Object.values(W(ds)),
			...Object.values(W(hs))
		]) for (let n of t.previewContent.emojiUrls) e.add(n);
		for (let t of F.posts) {
			let n = ut(t);
			if (W(wr)[t.eventId]) for (let t of n.reactionReadModel.groups) t.emojiUrl && e.add(t.emojiUrl);
		}
		for (let t of W(yt)) {
			if (!W(wr)[t.eventId]) continue;
			let n = Sl(t.eventId);
			for (let t of n?.groups ?? []) t.emojiUrl && e.add(t.emojiUrl);
		}
		return [...e];
	});
	function xs() {
		un += 1, $(dn, null), _e.reset(), nn.resetState(), ru(), Tn.hideMessage(), rr(), Et.resetDeleteConfirmation(), $(Sn, !1), Cn.setOpen(!1), $(cr, !1), $(dr, null), $(on, !1), $(sn, "none"), $(ln, !1), $(pn, rn(), !0), $(hn, rn(), !0), $(gn, !1), vn += 1, $(_n, !1), $(xn, !1), $(hr, {}, !0), $(gr, {}, !0), cn(), $(wr, {}, !0), $(Tr, {}, !0), va.resetState(), $(ni, [], !0), $(ri, -1), $(ii, !1);
	}
	function Ss() {
		if (M) return;
		M = !0, un += 1, vn += 1, $(_n, !1), bc();
		let e = F.isSearchMode;
		e && ha.clearCurrentSessionScrollAnchor(), F.resetSearchState(), F.prepareForClose() ? ha.clearAllSessionScrollAnchorsForCurrentPubkey() : e || ha.saveCurrentSessionScrollAnchor(), rt.cancelCurrentChannelResolution(), st.cancelCurrentGraphFetches(), Et.resetDeleteConfirmation(), $(Sn, !1), Cn.setOpen(!1), $(cr, !1), $(dr, null), $(on, !1), $(xn, !1), nn.hideCopyFloatingMessage(), ru(), Tn.hideMessage(), rr(), Tn.cancel(), $(ii, !1), $(ni, [], !0), $(ri, -1), A++;
	}
	function Ts() {
		Ss(), t.onClose?.();
	}
	_o(() => {
		let e = oa && !F.isSearchMode && F.state.listingMode === "contiguous" && !W(ln) && F.state.hasNewerLocal;
		Eo(() => W(ca)) !== e && (la = { anchor: ha.captureHistoryScrollAnchor() }, $(ca, e, !0));
	}), X(() => {
		W(ca);
		let e = Eo(() => la);
		e && (ha.restoreHistoryScrollAnchor(e.anchor), la = null);
	}), X(() => {
		(m() ?? p()) || Eo(() => {
			Tn.cancel(), xs();
		});
	}), X(() => {
		Tn.running && Tn.ownerPubkeyHex && E() !== Tn.ownerPubkeyHex && Tn.cancel();
	}), X(() => {
		if (!W(k) || !W(fo) || g() && !W(pa)) {
			$(fa, !1);
			return;
		}
		$(fa, !1);
		let e = setTimeout(() => {
			W(k) && W(fo) && $(fa, !0);
		}, 200);
		return () => {
			clearTimeout(e);
		};
	});
	let ec = _b({ getRoot: () => W(oi) });
	X(() => {
		if (!W(k) || !W(si) || !W(ci) || !ha.isHistoryScrolledToBottom || F.syncStatus === "syncing") return;
		let e = N(), t = setTimeout(() => {
			e() && $(hi, !0);
		}, 150);
		return () => {
			clearTimeout(t), $(hi, !1);
		};
	}), X(() => {
		let e = W(si), t = W(oi), n = ec.height, r = ec.resizeGeneration;
		if (!(W(k) && e && t && n !== null && n > 0 && !F.isSearchMode && F.state.listingMode === "contiguous" && (F.state.hasOlderLocal || Sc()) && !F.isFetchingOlderFromRelays && !F.isRefetchingAroundCurrentView) || !oa) {
			Ci = !1, Ti = !1, ta = null;
			return;
		}
		let i = bb({
			direction: "older",
			root: t,
			sentinel: e,
			rootHeight: n,
			resizeGeneration: r,
			previousContext: ta,
			isAutoLoading: () => W(ci),
			isAwaitingExit: () => Ci,
			clearAwaitingExit: () => {
				Ci = !1;
			},
			setSentinelIntersecting: (e) => {
				Ti = e;
			},
			canAutoLoad: Cc,
			load: wc
		});
		return ta = i.context, () => {
			i.dispose();
		};
	}), X(() => {
		F.state.loadedPosts, Eo(() => ta?.reconcileAfterWindowChange());
	}), X(() => {
		let e = W(oi), t = ec.height, n = ec.resizeGeneration;
		if (!(W(k) && e && t !== null && t > 0 && !F.isSearchMode && F.state.listingMode === "contiguous" && F.state.hasNewerLocal && W(ca) && !W(ln) && !F.isRefetchingAroundCurrentView) || !oa) {
			wi = !1, Ei = !1, ra = null;
			return;
		}
		let r = ra, i = !0, a = () => {}, o = null;
		return ho().then(() => {
			i && (o = requestAnimationFrame(() => {
				if (o = null, !i) return;
				let s = e.querySelector(".post-history-auto-load-newer-sentinel");
				if (!s || W(oi) !== e) return;
				let c = bb({
					direction: "newer",
					root: e,
					sentinel: s,
					rootHeight: t,
					resizeGeneration: n,
					previousContext: r,
					isAutoLoading: () => W(_i),
					isAwaitingExit: () => wi,
					clearAwaitingExit: () => {
						wi = !1;
					},
					setSentinelIntersecting: (e) => {
						Ei = e;
					},
					canAutoLoad: rl,
					load: () => {
						il();
					}
				});
				ra = c.context, a = c.dispose;
			}));
		}), () => {
			i = !1, o !== null && cancelAnimationFrame(o), a();
		};
	}), ts(() => {
		j = !0, A++, un += 1, Tn.cancel(), cn(), _e.dispose(), Tn.hideMessage(), rr();
	}), X(() => {
		if (!W(k) || !ae()?.id) return;
		let e = ae().id, t = N();
		bn !== e && (F.posts, st.recordPostedReply(ae(), F.posts).then((n) => {
			n && t() && (bn = e);
		}).catch(() => void 0));
	});
	let tc = Z(() => F.posts.map((e) => e.eventId).join("\n"));
	X(() => {
		let e = W(tc);
		if (!W(k) || !e) return;
		let t = Eo(() => F.posts), n = Eo(() => t.map((e) => e.eventId));
		sr(n).catch(() => void 0), Eo(() => st.loadCachedChildInteractionStateForPosts(t));
	}), X(() => {
		let e = oe()?.revision ?? 0, t = oe()?.parentEventIds ?? [], n = F.posts;
		if (!W(k) || e <= 0 || t.length === 0) return;
		Eo(() => Ct.refreshCachedReactions(t)).catch(() => void 0), Eo(() => st.loadCachedChildInteractionStateForPosts(n, t));
		let r = N();
		li({
			source: "dialog-inbound-save",
			parentEventIds: t,
			rxNostr: D(),
			relayConfig: O(),
			isActive: r
		}).then((e) => {
			if (!(!r() || e.deletedReactionEventIds.length === 0 && e.deletedReplyEventIds.length === 0)) return st.loadCachedChildInteractionStateForPosts(F.posts, e.checkedParentEventIds);
		}).catch(() => void 0);
	}), X(() => {
		let e = se()?.revision ?? 0;
		!W(k) || e <= 0 || F.isSearchMode || F.canReturnToLatest || Eo(() => F.returnToLatest());
	}), X(() => {
		if (W(k)) return () => {
			rt.cancelCurrentChannelResolution();
		};
	});
	function nc(e) {
		return e ? e.values ? n()(e.key, { values: e.values }) : n()(e.key) : null;
	}
	function sc() {
		let e = F.displayTotalCountKnown;
		return nc(bt({
			totalCount: F.displayTotalCount,
			totalCountKnown: e,
			totalCountStatus: e ? "ready" : F.displayTotalCountStatus,
			isSearchMode: F.isSearchMode
		}));
	}
	function dc(e) {
		if (!e) return null;
		let t = Number(e.year), n = Number(e.month), r = Number(e.day), i = /* @__PURE__ */ new Date(0);
		i.setFullYear(t, n - 1, r), i.setHours(23, 59, 59, 999);
		let a = i.getTime();
		return Number.isFinite(a) ? Math.floor(a / 1e3) : null;
	}
	function mc() {
		return n()(C({
			direction: "older",
			isSearchMode: F.isSearchMode
		}));
	}
	function hc() {
		return n()(C({
			direction: "newer",
			isSearchMode: F.isSearchMode
		}));
	}
	async function gc() {
		let e = N();
		if (!e()) return;
		let t = F.isSearchMode, n = t ? ha.captureHistoryScrollAnchor() : null, r = await F.loadOlder();
		e() && r && t && ha.restoreHistoryScrollAnchor(n);
	}
	function vc() {
		if (!W(k) || !F.isSearchMode || !F.canLoadOlder || W(vi)) return !1;
		let e = yc(), t = F.posts, n = ++bi, r = N();
		return $(vi, !0), F.loadOlder().then(() => {
			r() && n === bi && yc() === e && F.posts === t && !F.isSearchPageLoading && $(Si, {
				key: e,
				posts: t
			});
		}).finally(() => {
			n === bi && ($(vi, !1), $(xi, W(xi) + 1));
		}), !0;
	}
	function yc() {
		return `${E() ?? ""}
${F.state.searchQuery}
${F.state.searchPage}`;
	}
	function bc() {
		bi += 1, $(vi, !1), $(Si, null);
	}
	function xc() {
		return W(k) && !F.isSearchMode && F.state.listingMode === "contiguous" && F.state.hasOlderLocal && !F.isRefetchingAroundCurrentView;
	}
	function Sc() {
		return W(k) && W(sa) && !F.isSearchMode && F.state.listingMode === "contiguous" && F.isOlderLocalAvailabilityKnown && !F.state.hasOlderLocal && !F.showSavedPostsBoundary && !W(_n) && !F.isFetchingFromRelays && F.canFetchOlderFromRelays;
	}
	function Cc() {
		return xc() || Sc();
	}
	function wc() {
		F.state.hasOlderLocal ? tl() : nl();
	}
	function Ec() {
		let e = null;
		return {
			captureAnchorEventId: () => (e = ha.captureHistoryScrollAnchor(), e?.eventId ?? null),
			canCommitWindowChange: (e, t, n) => ha.canCommitAutoLoadWindowChange(e, t, n),
			onCommitted: () => {
				Ea(), ha.restoreHistoryScrollAnchor(e, { flushUpdates: !1 }), ta?.reconcileAfterCommit(), ra?.reconcileAfterCommit();
			}
		};
	}
	async function tl() {
		let e = N();
		if (!(W(ci) || Ci || !xc())) {
			$(ci, !0), Ci = !0;
			try {
				let t = await F.loadOlder(Ec());
				!e() || t && F.state.hasOlderLocal || (Ci = !1);
			} finally {
				if (!e()) return;
				$(ci, !1), Ti || (Ci = !1), ta?.resumeAfterLoad();
			}
		}
	}
	async function nl() {
		let e = N();
		if (W(ci) || Ci || !Sc()) return;
		$(ci, !0), $(di, !0), Ci = !0;
		let t = F.state.loadedPosts.at(-1)?.eventId ?? null, n = !1;
		try {
			let r = await ol();
			if (!e()) return;
			r || $(fi, !0), Ci = n = r && (F.state.loadedPosts.at(-1)?.eventId ?? null) !== t;
		} finally {
			e() && ($(ci, !1), $(di, !1), !n && !Ti && (Ci = !1), ta?.resumeAfterLoad());
		}
	}
	function rl() {
		return W(k) && !F.isSearchMode && F.state.listingMode === "contiguous" && F.state.hasNewerLocal && !W(ln) && !W(_n) && !F.isRefetchingAroundCurrentView;
	}
	async function il() {
		let e = N();
		if (!(W(_i) || wi || !rl())) {
			$(_i, !0), wi = !0;
			try {
				await F.loadNewer(Ec());
			} finally {
				if (!e()) return;
				$(_i, !1), Ei || (wi = !1), ra?.resumeAfterLoad();
			}
		}
	}
	async function al() {
		let e = N();
		if (!e()) return;
		let t = await F.showSavedOlderPosts();
		e() && t && ha.resetHistoryScrollSoon();
	}
	async function ol() {
		let e = N();
		if (!e()) return !1;
		let t = ha.captureHistoryScrollAnchor(), n = W(oi)?.scrollTop ?? null;
		F.state.loadedPosts.length, W(oi)?.scrollHeight, W(oi)?.clientHeight;
		let r = () => {
			e() && n !== null && W(k) && W(oi) && (ha.restoreHistoryScrollAnchor(t, { flushUpdates: !1 }) || (W(oi).scrollTop = n));
		}, i = await F.fetchOlderFromRelays({
			anchorEventId: t?.eventId,
			viewportCommit: {
				captureAnchorEventId: () => (t = ha.captureHistoryScrollAnchor(), e() ? (t && (n = W(oi)?.scrollTop ?? null), t?.eventId ?? null) : null),
				onCommitted: () => {
					Ea(), r();
				}
			}
		});
		return !e() || (await ho(), !e()) ? !1 : (i && r(), F.latestOlderBackfillUiResult, W(oi)?.scrollTop, W(oi)?.scrollHeight, i);
	}
	async function sl() {
		let e = N(), t = await ol();
		e() && t && $(fi, !1);
	}
	async function cl() {
		let e = N();
		if (!e()) return;
		let t = F.isSearchMode ? null : ha.captureHistoryScrollAnchor(), n = await F.loadNewer();
		e() && n && (F.isSearchMode ? ha.resetHistoryScrollSoon() : ha.restoreHistoryScrollAnchor(t));
	}
	async function ll() {
		let e = N();
		if (!e()) return;
		ha.clearAllSessionScrollAnchorsForCurrentPubkey();
		let t = F.canReturnToLatest ? await F.returnToLatest() : !1;
		e() && ($(ln, !1), t || !ha.isHistoryScrolledToTop) && ha.resetHistoryScrollSoon();
	}
	async function ul() {
		let e = N();
		if (!e() || W(_n)) return;
		let t = dc(W(pn));
		if (t === null) return;
		let n = ++vn;
		$(_n, !0);
		try {
			ha.clearAllSessionScrollAnchorsForCurrentPubkey();
			let r = await F.jumpToCreatedAt(t);
			if (!e() || n !== vn) return;
			$(ln, r, !0), r && ($(sn, "none"), $(gn, !1), ha.resetHistoryScrollSoon());
		} finally {
			n === vn && $(_n, !1);
		}
	}
	function dl(e) {
		return W(to)[e.eventId] ?? ba(e);
	}
	function fl(e) {
		return W(hr)[e.eventId] === "sending";
	}
	function pl(e) {
		return W(hr)[e.eventId] === "failed";
	}
	function ml(e) {
		return W(gr)[e.eventId] === "sending";
	}
	let hl = us(() => D(), () => W(k) && !j, () => `${E()}:${JSON.stringify(O())}`), gl = {
		getSensitiveBodyLoader: Sa,
		onImageOpen: cd,
		buildPostRecordForNode: su,
		getActionItems: (e) => Te(su(e), { externalClient: !0 })
	};
	function _l(e) {
		return {
			onRefreshRelatedEvents: (t) => void ar(e, t),
			onToggleNodeParent: (t) => ha.preserveThreadParentToggleScroll(e.eventId, t, () => st.toggleNodeParent(e, t)),
			onRetryNodeParent: (t) => st.retryNodeParent(e, t),
			onToggleNodeChildren: (t) => st.toggleNodeChildren(e, t),
			onRetryNodeChildren: (t) => st.retryNodeChildren(e, t)
		};
	}
	function vl(e) {
		let t = ut(e).repliesActionState;
		return nc(yi(t)) ?? "";
	}
	function yl(e) {
		return !!W(wr)[e.eventId];
	}
	function bl(e) {
		return !!W(wr)[e];
	}
	function xl(e) {
		$(wr, {
			...W(wr),
			[e]: !W(wr)[e]
		}, !0);
	}
	function Sl(e) {
		let t = W(ct).get(e);
		return t && ![6, 16].includes(t.kind) ? ut(t).reactionReadModel : Ct.getReadModel(e);
	}
	function Cl(e) {
		let t = Sl(e);
		return nc(ce({
			visible: bl(e),
			reactionCount: t?.totalCount ?? 0
		})) ?? "";
	}
	function wl(e) {
		let t = ut(e).reactionSummary.totalCount;
		return nc(ce({
			visible: yl(e),
			reactionCount: t
		})) ?? "";
	}
	function Tl(e) {
		xl(e.eventId);
	}
	function El(e) {
		let t = ut(e).repliesActionState;
		t.status === "failed" || t.status === "loaded" && t.replyCount === 0 ? st.retryChildren(e) : st.toggleChildren(e);
	}
	function eu(e) {
		return !_() && rc(e, E());
	}
	function tu(e) {
		eu(e) && Et.openDeleteConfirm(e);
	}
	async function nu(e, t) {
		let n = N();
		if (!W(k) || ml(e)) return;
		let r = au(e, t);
		$(gr, {
			...W(gr),
			[e.eventId]: "sending"
		}, !0);
		let i = await hl.broadcast(e) ?? { success: !1 };
		n() && ($(gr, {
			...W(gr),
			[e.eventId]: void 0
		}, !0), ou(r, i));
	}
	function ru() {
		xr &&= (clearTimeout(xr), void 0), $(_r, !1), $(Sr, void 0);
	}
	function iu(e, t) {
		$(Sr, {
			eventId: e.eventId,
			...Cr(t.clientX, t.clientY)
		}, !0);
	}
	function au(e, t) {
		if (W(Sr)?.eventId === e.eventId) return {
			x: W(Sr).x,
			y: W(Sr).y
		};
		let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
		return Cr(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
	}
	function ou(e, t) {
		xr && clearTimeout(xr), $(vr, e.x, !0), $(yr, e.y, !0), $(br, t.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0), $(_r, !0), xr = setTimeout(() => {
			$(_r, !1), xr = void 0;
		}, 1800);
	}
	function su(e) {
		return _c(e.node.event, e.node.relayUrls);
	}
	function cu(e, t) {
		return `quote-preview:${e}:${t}`;
	}
	function lu(e, t) {
		t && Et.closeAllPostItemMenus(), Et.setPostMenuOpen(e, t);
	}
	function uu(e, t = []) {
		$(dr, e, !0), $(pr, [...t], !0), $(mr, W(mr) + 1), $(cr, !0);
	}
	function du(e, t) {
		let n = D(), r = E();
		return el({
			structure: e,
			relayHints: W(pr),
			rxNostr: n,
			relayConfig: O(),
			signal: t
		}).then((e) => t.aborted || n !== D() || r !== E() ? null : e);
	}
	function fu(e, t) {
		return Sa(e)?.observe?.(t) ?? (() => {});
	}
	function pu() {
		return {
			client: tt.externalNostrClient,
			customUrlTemplate: tt.externalNostrClientCustomUrl
		};
	}
	function mu() {
		let e = h(pu());
		return e ? n()("postHistory.openInExternalClient", { values: { client: e } }) : n()("postHistory.openInExternalClientFallback");
	}
	function hu(e) {
		let t = it(e, pu(), St.value);
		t && window.open(t, "_blank", "noopener,noreferrer");
	}
	async function gu(e) {
		let t = N();
		if (!W(k)) return !1;
		let n = await x()?.(e) ?? !1;
		return n && t() && Ts(), n;
	}
	async function _u(e) {
		if (!v()) return;
		let t = N();
		await v()(e) !== !1 && t() && Ts();
	}
	function vu(e) {
		y() && (y()(e), Ts());
	}
	function yu() {
		Et.cancelDeleteConfirm();
	}
	async function bu() {
		let e = N();
		e() && (await ho(), e() && W(sn) === "search" && W(da)?.focus({ preventScroll: !0 }));
	}
	function xu() {
		W(sn) === "search" ? (Su(), $(xn, !1)) : ($(sn, "search"), $(xn, !1), bu());
	}
	function Su() {
		ha.clearCurrentSessionScrollAnchor(), $(sn, "none"), F.resetSearchState(), bc();
	}
	async function Cu(e) {
		let t = ++un;
		$(ln, !0);
		let n = ha.captureHistoryEventViewportTop(e.eventId), r = await F.jumpToEventId(e.eventId);
		t === un && W(k) && (r ? (ha.clearAllSessionScrollAnchorsForCurrentPubkey(), $(sn, "none"), F.resetSearchState(), $(dn, e.eventId, !0), ha.scrollHistoryEventToViewportTopSoon(e.eventId, n)) : $(ln, !1));
	}
	function wu() {
		let e = W(sn) !== "jump-date";
		e && (W(sn) === "search" || F.isSearchMode) && Su(), $(sn, e ? "jump-date" : "none", !0), e || $(gn, !1), $(xn, !1);
	}
	function Tu() {
		$(sn, "none"), $(gn, !1);
	}
	function Eu() {
		$(on, !0), $(xn, !1);
	}
	function ed() {
		$(Sn, !0), $(xn, !1);
	}
	async function td(e) {
		await rd(() => F.refreshAfterLocalImport(e));
	}
	let nd = "ehagaki-post-history-coverage-import";
	X(() => {
		if (!globalThis.__POST_HISTORY_COVERAGE__) return;
		let e = (e) => {
			if (!(e instanceof CustomEvent)) return;
			let t = e.detail;
			if (!t?.result || typeof t.resolve != "function") return;
			let n = t.resolve;
			td(t.result).finally(n);
		};
		return window.addEventListener(nd, e), () => {
			window.removeEventListener(nd, e);
		};
	});
	async function rd(e) {
		let t = N();
		if (!t()) return;
		let n = E(), r = un, i = ha.captureHistoryScrollAnchor(), a = W(oi)?.scrollTop ?? null;
		await e(), t() && W(k) && E() === n && r === un && !F.isSearchMode && W(oi) && !ha.restoreHistoryScrollAnchor(i) && a !== null && (W(oi).scrollTop = a);
	}
	function id() {
		W(_n) || ($(xn, !1), F.refetchAroundCurrentView());
	}
	function ad() {
		let e = N();
		ha.clearAllSessionScrollAnchorsForCurrentPubkey(), $(xn, !1), F.jumpToOldest().then((t) => {
			e() && (t || !ha.isHistoryScrolledToBottom) && ha.resetHistoryScrollToBottomSoon();
		});
	}
	function od() {
		$(xn, !1), ll();
	}
	function sd() {
		$(on, !1);
	}
	function cd(e) {
		$(ni, e.mediaList, !0), $(ri, e.index, !0), $(ii, e.mediaList.length > 0 && e.index >= 0, !0);
	}
	function ld(e) {
		$(ri, e, !0);
	}
	function ud() {
		$(ii, !1), $(ni, [], !0), $(ri, -1);
	}
	let dd = Q(!1);
	X(() => {
		W(k) || $(dd, !1);
	});
	async function pd() {
		let e = N(), t = Et.deleteTargetPost;
		if (!t) return;
		W(hr)[t.eventId] = "sending";
		let n = await hl.deletePost(t) ?? { success: !1 };
		if (e()) {
			if ($(dd, n.success && n.sensitivePayloadOmitted === !0, !0), n.success && typeof n.deletedAt == "number" && n.deletionEventId) {
				if (F.patchDeletedPost(t.eventId, n.deletedAt, n.deletionEventId), st.recordDeletedEvent({
					eventId: t.eventId,
					authorPubkey: t.pubkeyHex,
					deletionEvent: n.deletionEvent ?? null,
					deletionEventAttestation: n.deletionEventAttestation
				}).catch(() => void 0), delete W(hr)[t.eventId], or(t.kind)) for (let e of F.posts) lr(e.kind) && e.deletedAt === void 0 && ei(e)?.eventId === t.eventId && ve.retry(e);
			} else _t(n.error) ? delete W(hr)[t.eventId] : W(hr)[t.eventId] = "failed";
			Et.clearDeleteTarget();
		}
	}
	async function md() {
		let e = E(), t = ++un, n = await F.deleteLocalHistory();
		W(k) && E() === e && t === un && n && (ha.clearAllSessionScrollAnchorsForCurrentPubkey(), $(on, !1), $(sn, "none"), ha.resetHistoryScrollSoon());
	}
	var hd = {
		activate: me,
		suspend: he,
		invalidateSession: function() {
			he(), A++;
		},
		isFullscreen: function() {
			return W(ii);
		},
		prepareClose: Ss
	}, gd = J(), _d = K(gd), vd = (e) => {
		var t = p9(), r = K(t), i = q(r);
		ye(i, {
			get show() {
				return W(En);
			},
			variant: "parent-top",
			children: (e, t) => {
				var r = S5(), i = U(r, !0);
				G((e) => B(i, e), [() => n()(W(er))]), R(e, r);
			},
			$$slots: { default: !0 }
		});
		var a = H(i, 2), p = (e) => {
			var t = C5(), r = U(t, !0);
			G((e) => B(r, e), [() => n()("postHistory.sensitivePayloadDeletionOmitted")]), R(e, t);
		};
		V(a, (e) => {
			W(dd) && e(p);
		});
		var m = H(a, 2), h = q(m), g = q(h), _ = (e) => {
			var t = w5(), n = q(t), r = U(n, !0);
			z(t), G(() => B(r, ha.currentMonthLabel)), R(e, t);
		};
		V(g, (e) => {
			ha.currentMonthLabel && e(_);
		});
		var b = H(g, 2);
		{
			let e = Z(() => n()("postHistory.jumpToDate"));
			le(b, {
				className: "post-history-heading-action-button post-history-heading-calendar-button",
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				get ariaLabel() {
					return W(e);
				},
				onClick: wu,
				children: (e, t) => {
					var n = T5();
					R(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		z(h);
		var C = H(h, 2), w = q(C), T = (e) => {
			{
				let t = Z(() => Tn.progress.phase === "loading" ? n()("postHistory.exportLoading") : Tn.progress.phase === "verifying" ? n()("postHistory.exportVerifying", { values: {
					processed: Tn.progress.processed ?? 0,
					total: Tn.progress.total ?? 0
				} }) : n()("postHistory.exportCreating"));
				ui(e, {
					get text() {
						return W(t);
					},
					showLoader: !0,
					loaderSize: 30,
					state: "loading",
					customClass: "status-loading-placeholder"
				});
			}
		};
		V(w, (e) => {
			Tn.running && e(T);
		});
		var O = H(w, 2);
		{
			let e = Z(() => `post-history-heading-action-button post-history-heading-refetch-button ${W(yn) ? "loading" : ""}`), t = Z(() => n()("postHistory.repair")), r = Z(() => W(_n) || !F.canRefetchAroundCurrentView);
			le(O, {
				get className() {
					return W(e);
				},
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				get ariaLabel() {
					return W(t);
				},
				get "aria-busy"() {
					return W(yn);
				},
				get disabled() {
					return W(r);
				},
				onClick: id,
				children: (e, t) => {
					var n = J(), r = K(n), i = (e) => {
						ui(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					}, a = (e) => {
						var t = E5();
						R(e, t);
					};
					V(r, (e) => {
						W(yn) ? e(i) : e(a, -1);
					}), R(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		var ie = H(O, 2);
		{
			let e = Z(() => n()(W(sn) === "search" ? "postHistory.hideSearch" : "postHistory.showSearch"));
			le(ie, {
				className: "post-history-heading-action-button post-history-heading-search-button",
				variant: "default",
				shape: "square",
				contentLayout: "icon",
				get ariaLabel() {
					return W(e);
				},
				onClick: xu,
				children: (e, t) => {
					var n = e7();
					R(e, n);
				},
				$$slots: { default: !0 }
			});
		}
		var ae = H(ie, 2);
		I(ae, () => ge, (e, t) => {
			t(e, {
				get open() {
					return W(xn);
				},
				set open(e) {
					$(xn, e, !0);
				},
				children: (e, t) => {
					var r = l7(), i = K(r);
					{
						let e = Z(() => `menu-trigger post-history-menu-trigger post-history-heading-menu-trigger ${W(xn) ? "is-open" : ""}`.trim()), t = Z(() => n()("postHistory.openMenu"));
						I(i, () => xt, (n, r) => {
							r(n, {
								get class() {
									return W(e);
								},
								get "aria-label"() {
									return W(t);
								},
								children: (e, t) => {
									var n = t7();
									R(e, n);
								},
								$$slots: { default: !0 }
							});
						});
					}
					var a = H(i, 2);
					I(a, () => ia, (e, t) => {
						t(e, {
							get to() {
								return f;
							},
							children: (e, t) => {
								var r = J(), i = K(r);
								I(i, () => an, (e, t) => {
									t(e, {
										side: "bottom",
										align: "end",
										sideOffset: 8,
										class: "post-history-menu-content",
										trapFocus: !1,
										preventScroll: !1,
										onCloseAutoFocus: (e) => e.preventDefault(),
										children: (e, t) => {
											var r = c7(), i = q(r), a = (e) => {
												var t = n7(), n = K(t), r = q(n), i = U(r, !0);
												z(n);
												var a = H(n, 2);
												I(a, () => fc, (e, t) => {
													t(e, { class: "post-history-menu-separator" });
												}), G((e) => B(i, e), [() => sc()]), R(e, t);
											}, o = Z(() => sc());
											V(i, (e) => {
												W(o) && e(a);
											});
											var s = H(i, 2);
											{
												let e = Z(() => !W(lo));
												I(s, () => mn, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return W(e);
														},
														onSelect: od,
														children: (e, t) => {
															var r = r7(), i = H(K(r), 2), a = U(i, !0);
															G((e) => B(a, e), [() => n()("postHistory.returnToLatest")]), R(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var c = H(s, 2);
											{
												let e = Z(() => !W(uo));
												I(c, () => mn, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return W(e);
														},
														onSelect: ad,
														children: (e, t) => {
															var r = i7(), i = H(K(r), 2), a = U(i, !0);
															G((e) => B(a, e), [() => n()("postHistory.jumpToOldest")]), R(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var l = H(c, 2);
											I(l, () => fc, (e, t) => {
												t(e, { class: "post-history-menu-separator" });
											});
											var u = H(l, 2);
											{
												let e = Z(() => !E() || Tn.running);
												I(u, () => mn, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return W(e);
														},
														get onSelect() {
															return Tn.start;
														},
														children: (e, t) => {
															var r = a7(), i = H(K(r), 2), a = U(i, !0);
															G((e) => B(a, e), [() => n()("postHistory.export")]), R(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var d = H(u, 2);
											{
												let e = Z(() => !E());
												I(d, () => mn, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return W(e);
														},
														onSelect: ed,
														children: (e, t) => {
															var r = o7(), i = H(K(r), 2), a = U(i, !0);
															G((e) => B(a, e), [() => n()("postHistory.import")]), R(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var f = H(d, 2);
											{
												let e = Z(() => !E() || !D());
												I(f, () => mn, (t, r) => {
													r(t, {
														class: "menu-action-button",
														get disabled() {
															return W(e);
														},
														onSelect: () => {
															$(xn, !1), Cn.setOpen(!0);
														},
														children: (e, t) => {
															var r = o7(), i = H(K(r), 2), a = U(i, !0);
															G((e) => B(a, e), [() => n()("postHistory.fullScanTitle")]), R(e, r);
														},
														$$slots: { default: !0 }
													});
												});
											}
											var p = H(f, 2);
											I(p, () => fc, (e, t) => {
												t(e, { class: "post-history-menu-separator" });
											});
											var m = H(p, 2);
											I(m, () => mn, (e, t) => {
												t(e, {
													class: "menu-action-button menu-action-button-danger",
													onSelect: Eu,
													children: (e, t) => {
														var r = s7(), i = H(K(r), 2), a = U(i, !0);
														G((e) => B(a, e), [() => n()("postHistory.deleteLocalHistory")]), R(e, r);
													},
													$$slots: { default: !0 }
												});
											}), z(r), R(e, r);
										},
										$$slots: { default: !0 }
									});
								}), R(e, r);
							},
							$$slots: { default: !0 }
						});
					}), R(e, r);
				},
				$$slots: { default: !0 }
			});
		}), z(C), z(m), yo(m, (e) => $(ai, e), () => W(ai));
		var oe = H(m, 2), se = (e) => {
			var t = f7(), r = q(t);
			let i;
			var a = q(r), o = q(a), s = (e) => {
				ui(e, {
					variant: "spinner",
					showLoader: !0,
					loaderSize: 24,
					ariaHidden: !0,
					customClass: "post-history-search-spinner"
				});
			}, c = (e) => {
				var t = u7();
				R(e, t);
			};
			V(o, (e) => {
				F.isSearchPageLoading ? e(s) : e(c, -1);
			}), z(a);
			var l = H(a, 2);
			go(l), yo(l, (e) => $(da, e), () => W(da)), z(r);
			var u = H(r, 2);
			{
				let e = Z(() => n()("postHistory.hideSearch"));
				le(u, {
					type: "button",
					class: "post-history-search-close",
					contentLayout: "icon",
					shape: "square",
					get ariaLabel() {
						return W(e);
					},
					onClick: Su,
					children: (e, t) => {
						var n = d7();
						R(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			z(t), G((e, t) => {
				i = eo(r, 1, "post-history-search-input-wrapper svelte-9hvdbo", null, i, { "post-history-search-active": F.isSearchMode }), ns(l, "placeholder", e), ns(l, "aria-label", t), ns(l, "aria-busy", F.isSearchPageLoading ? "true" : "false");
			}, [() => n()("postHistory.searchPlaceholder"), () => n()("postHistory.search")]), xo(l, () => F.state.searchInput, (e) => F.state.searchInput = e), R(e, t);
		};
		V(oe, (e) => {
			W(sn) === "search" && e(se);
		});
		var ce = H(oe, 2), ue = (e) => {
			i2(e, {
				get loading() {
					return W(_n);
				},
				onSubmit: () => void ul(),
				onClose: Tu,
				get value() {
					return W(pn);
				},
				set value(e) {
					$(pn, e, !0);
				},
				get placeholder() {
					return W(hn);
				},
				set placeholder(e) {
					$(hn, e, !0);
				},
				get open() {
					return W(gn);
				},
				set open(e) {
					$(gn, e, !0);
				}
			});
		};
		V(ce, (e) => {
			W(sn) === "jump-date" && e(ue);
		});
		var de = H(ce, 2), fe = q(de), A = (e) => {
			var t = p7(), n = q(t);
			ui(n, {
				variant: "spinner",
				showLoader: !0,
				loaderSize: 24
			}), z(t), R(e, t);
		}, j = (e) => {
			var t = g7(), r = q(t);
			fs(r, {
				icon: (e) => {
					var t = m7();
					R(e, t);
				},
				children: (e, t) => {
					var r = h7(), i = U(r, !0);
					G((e) => B(i, e), [() => F.isSearchMode ? n()("postHistory.searchNoResults") : n()("postHistory.empty")]), R(e, r);
				},
				$$slots: {
					icon: !0,
					default: !0
				}
			}), z(t), R(e, t);
		}, M = (e) => {
			var t = s9(), r = K(t), i = (e) => {
				var t = v7(), n = q(t);
				{
					let e = Z(() => !F.canLoadNewer);
					le(n, {
						type: "button",
						variant: "default",
						className: "post-history-nav-button",
						contentLayout: "iconText",
						get disabled() {
							return W(e);
						},
						onClick: () => void cl(),
						children: (e, t) => {
							var n = _7(), r = H(K(n));
							G((e) => B(r, ` ${e ?? ""}`), [() => hc()]), R(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				z(t), R(e, t);
			};
			V(r, (e) => {
				(F.isSearchMode ? F.canLoadNewer : F.state.hasNewerLocal && (W(ln) || !oa || F.state.listingMode !== "contiguous")) && e(i);
			});
			var a = H(r, 2), f = (e) => {
				var t = b7();
				let n;
				var r = q(t), i = (e) => {
					var t = y7(), n = q(t), r = (e) => {
						ui(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					};
					V(n, (e) => {
						W(_i) && e(r);
					}), z(t), R(e, t);
				};
				V(r, (e) => {
					W(ca) && F.state.hasNewerLocal && e(i);
				}), z(t), G(() => n = eo(t, 1, "post-history-auto-load-slot post-history-auto-load-newer-slot svelte-9hvdbo", null, n, { "post-history-auto-load-newer-slot-reserved": W(ca) })), R(e, t);
			};
			V(a, (e) => {
				oa && !F.isSearchMode && F.state.listingMode === "contiguous" && !W(ln) && e(f);
			});
			var p = H(a, 2);
			co(p, 21, () => F.posts, (e) => e.eventId, (e, t) => {
				let r = Z(() => ut(W(t))), i = Z(() => _l(W(t)));
				var a = S7();
				let f;
				var p = q(a), m = q(p), h = q(m), g = (e) => {
					{
						let n = Z(() => x() ? gu : void 0), r = Z(() => Se(W(t))), i = Z(() => ot(W(t))), a = Z(() => v() ? _u : void 0), o = Z(() => y() ? vu : void 0), c = Z(() => Sa(Se(W(t)).event)), f = Z(() => Se(W(t)).event ? W(ds)[Se(W(t)).event.id] : void 0), p = Z(() => xe(Se(W(t)).event?.kind)), m = Z(() => Se(W(t)).event && gt(Se(W(t)).event.id) ? s : void 0);
						bs(e, {
							get onReactionPost() {
								return W(n);
							},
							get onZapPost() {
								return S();
							},
							get reactionExtras() {
								return l;
							},
							get reactionDetails() {
								return u;
							},
							get post() {
								return W(t);
							},
							get preview() {
								return W(r);
							},
							get channelText() {
								return W(i);
							},
							get menu() {
								return d;
							},
							onRetry: () => ve.retry(W(t)),
							get onReplyPost() {
								return W(a);
							},
							get onQuotePost() {
								return W(o);
							},
							get loadSensitiveBody() {
								return W(c);
							},
							get model() {
								return W(f);
							},
							get targetLabel() {
								return W(p);
							},
							get targetQuotes() {
								return W(m);
							},
							get scrollRoot() {
								return W(oi);
							},
							onImageOpen: cd,
							get emojiLoadStateByUrl() {
								return va.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return va.emojiImageMetaByUrl;
							}
						});
					}
				}, _ = Z(() => lr(W(t).kind)), b = (e) => {
					var a = x7(), s = K(a), l = (e) => {
						{
							let r = Z(() => W(t).kind === 42 ? rt.getChannelText(W(t), n()) : null), i = Z(() => pl(W(t))), a = Z(() => !W(pe)), o = Z(() => Et.isPostMenuOpen(W(t).eventId));
							r0(e, {
								get post() {
									return W(t);
								},
								get channelText() {
									return W(r);
								},
								get deletionFailed() {
									return W(i);
								},
								get showTimestampMenu() {
									return W(a);
								},
								get menuOpen() {
									return W(o);
								},
								onMenuOpenChange: (e) => lu(W(t).eventId, e),
								get showSurroundingPostsAction() {
									return F.isSearchMode;
								},
								onShowSurroundingPosts: () => void Cu(W(t)),
								getActionItems: () => Te(W(t), { externalClient: !0 })
							});
						}
					}, u = Z(() => W(t).kind === 42 || W(t).deletedAt || pl(W(t)) || !W(pe));
					V(s, (e) => {
						W(u) && e(l);
					});
					var d = H(s, 2);
					{
						let e = Z(() => x() ? gu : void 0), n = Z(() => v() ? _u : void 0), a = Z(() => y() ? vu : void 0);
						nv(d, mo({
							get state() {
								return W(r);
							},
							section: "parent"
						}, () => gl, () => W(i), {
							get previewModelByEventId() {
								return W(ds);
							},
							get nodeQuotes() {
								return c;
							},
							hasNodeQuotes: gt,
							get emojiLoadStateByUrl() {
								return va.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return va.emojiImageMetaByUrl;
							},
							get scrollRoot() {
								return W(oi);
							},
							get onReactionPost() {
								return W(e);
							},
							get onZapPost() {
								return S();
							},
							get onReplyPost() {
								return W(n);
							},
							get onQuotePost() {
								return W(a);
							},
							onToggleParent: () => ha.preserveThreadParentToggleScroll(W(t).eventId, W(t).eventId, () => st.toggleParent(W(t))),
							onRetryParent: () => st.retryParent(W(t))
						}));
					}
					var f = H(d, 2), p = q(f), m = q(p);
					{
						let e = (e) => {
							{
								let n = Z(() => ma.shouldCollapsePost(W(t))), r = Z(() => ma.isPostExpanded(W(t))), i = Z(() => "post-preview-content-" + W(t).eventId);
								lc(e, {
									placement: "overlay",
									get visible() {
										return W(n);
									},
									get expanded() {
										return W(r);
									},
									get controls() {
										return W(i);
									},
									onToggle: () => ma.togglePostExpanded(W(t).eventId)
								});
							}
						}, n = (e) => {
							o(e, () => W(t).eventId);
						}, r = Z(() => dl(W(t))), i = Z(() => Sa(W(t).rawEvent)), a = Z(() => "post-preview-content-" + W(t).eventId), s = Z(() => !ma.isPostExpanded(W(t)));
						en(m, {
							get model() {
								return W(r);
							},
							get loadSensitiveBody() {
								return W(i);
							},
							resolveSensitiveDisplayContent: (e) => re({
								content: e,
								tags: W(t).tags
							}),
							get contentWarningEventId() {
								return W(t).eventId;
							},
							density: "standard",
							get emojiLoadStateByUrl() {
								return va.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return va.emojiImageMetaByUrl;
							},
							get scrollRoot() {
								return W(oi);
							},
							get previewCollapseAction() {
								return ma.previewRef;
							},
							get previewCollapseEventId() {
								return W(t).eventId;
							},
							get previewContentId() {
								return W(a);
							},
							get isTextCollapsed() {
								return W(s);
							},
							onImageOpen: cd,
							textOverlay: e,
							afterContentAndMedia: n,
							$$slots: {
								textOverlay: !0,
								afterContentAndMedia: !0
							}
						});
					}
					z(p);
					var h = H(p, 2);
					{
						let e = Z(() => x() ? gu : void 0), n = Z(() => v() ? _u : void 0), i = Z(() => y() ? vu : void 0), a = Z(() => vl(W(t))), o = Z(() => yl(W(t))), s = Z(() => wl(W(t))), c = Z(() => Et.isPostMenuOpen(W(t).eventId)), l = Z(mu), u = Z(() => Er.getReadModel(W(t).eventId)), d = Z(() => !!W(Tr)[W(t).eventId]);
						lv(h, {
							get post() {
								return W(t);
							},
							get showTimestampMenu() {
								return W(pe);
							},
							get graphState() {
								return W(r);
							},
							get emojiLoadStateByUrl() {
								return va.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return va.emojiImageMetaByUrl;
							},
							get onReactionPost() {
								return W(e);
							},
							get onZapPost() {
								return S();
							},
							get onReplyPost() {
								return W(n);
							},
							get onQuotePost() {
								return W(i);
							},
							get repliesActionLabel() {
								return W(a);
							},
							onRepliesAction: () => El(W(t)),
							get reactionsExpanded() {
								return W(o);
							},
							get reactionsActionLabel() {
								return W(s);
							},
							onToggleReactions: () => Tl(W(t)),
							get menuOpen() {
								return W(c);
							},
							onMenuOpenChange: (e) => lu(W(t).eventId, e),
							get externalClientLabel() {
								return W(l);
							},
							onOpenExternalClient: () => hu(W(t)),
							onRefreshRelatedEvents: () => void ar(W(t)),
							get isSearchMode() {
								return F.isSearchMode;
							},
							onShowSurroundingPosts: () => void Cu(W(t)),
							getActionItems: () => Te(W(t), { externalClient: !1 }),
							get zapReadModel() {
								return W(u);
							},
							get zapsExpanded() {
								return W(d);
							},
							onToggleZaps: () => ti(W(t).eventId),
							get rxNostr() {
								return D();
							}
						});
					}
					var g = H(h, 2);
					{
						let e = Z(() => x() ? gu : void 0), t = Z(() => v() ? _u : void 0), n = Z(() => y() ? vu : void 0);
						nv(g, mo({
							get state() {
								return W(r);
							},
							section: "children"
						}, () => gl, () => W(i), {
							get previewModelByEventId() {
								return W(ds);
							},
							get nodeQuotes() {
								return c;
							},
							hasNodeQuotes: gt,
							get emojiLoadStateByUrl() {
								return va.emojiLoadStateByUrl;
							},
							get emojiImageMetaByUrl() {
								return va.emojiImageMetaByUrl;
							},
							get scrollRoot() {
								return W(oi);
							},
							get onReactionPost() {
								return W(e);
							},
							get onZapPost() {
								return S();
							},
							get onReplyPost() {
								return W(t);
							},
							get onQuotePost() {
								return W(n);
							},
							getReactionReadModel: Sl,
							isReactionExpanded: bl,
							getReactionLabel: Cl,
							onToggleReaction: xl
						}));
					}
					z(f), G(() => {
						ns(f, "data-post-history-thread-anchor-scope-id", W(t).eventId), ns(f, "data-post-history-thread-anchor-event-id", W(t).eventId);
					}), R(e, a);
				};
				V(h, (e) => {
					W(_) ? e(g) : e(b, -1);
				}), z(m), z(p), z(a), G(() => {
					f = eo(a, 1, "post-history-item svelte-9hvdbo", null, f, {
						"post-history-item-deleted": !!W(t).deletedAt,
						"post-history-item-focused": W(t).eventId === W(dn)
					}), ns(a, "data-post-history-event-id", W(t).eventId), ns(a, "data-post-history-posted-at", W(t).postedAt);
				}), R(e, a);
			}), z(p);
			var m = H(p, 2), h = (e) => {
				var t = w7(), n = q(t), r = (e) => {
					var t = C7(), n = q(t), r = (e) => {
						ui(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					};
					V(n, (e) => {
						W(hi) && W(ci) && !W(di) && F.syncStatus !== "syncing" && e(r);
					}), z(t), yo(t, (e) => $(si, e), () => W(si)), R(e, t);
				}, i = Z(() => F.state.hasOlderLocal || Sc() || W(di));
				V(n, (e) => {
					W(i) && e(r);
				}), z(t), R(e, t);
			};
			V(m, (e) => {
				oa && !F.isSearchMode && F.state.listingMode === "contiguous" && !F.showSavedPostsBoundary && e(h);
			});
			var g = H(m, 2), _ = (e) => {
				var t = T7(), r = q(t), i = U(r, !0), a = H(r, 2), o = U(a, !0);
				z(t), G((e, t) => {
					B(i, e), B(o, t);
				}, [() => n()("postHistory.savedOlderPostsShowing"), () => n()("postHistory.savedOlderPostsGapNotice")]), R(e, t);
			};
			V(g, (e) => {
				F.isShowingSavedOlderPosts && e(_);
			});
			var b = H(g, 2), C = (e) => {
				var t = t9(), r = q(t), i = q(r), a = (e) => {
					{
						let t = Z(() => !F.canFetchOlderFromRelays || F.isRefetchingAroundCurrentView);
						le(e, {
							type: "button",
							variant: "primary",
							className: "post-history-nav-button",
							contentLayout: "iconText",
							get disabled() {
								return W(t);
							},
							onClick: () => void sl(),
							children: (e, t) => {
								var r = J(), i = K(r), a = (e) => {
									{
										let t = Z(() => n()("postHistory.fetchOlderFromRelaysLoading"));
										ui(e, {
											get text() {
												return W(t);
											},
											showLoader: !0,
											loaderSize: 28,
											customClass: "post-history-nav-loading-placeholder"
										});
									}
								}, o = (e) => {
									var t = E7(), r = H(K(t));
									G((e) => B(r, ` ${e ?? ""}`), [() => n()("postHistory.fetchOlderFromRelays")]), R(e, t);
								};
								V(i, (e) => {
									F.isFetchingOlderFromRelays ? e(a) : e(o, -1);
								}), R(e, r);
							},
							$$slots: { default: !0 }
						});
					}
				};
				V(i, (e) => {
					(F.canFetchOlderFromRelays || F.isFetchingFromRelays) && e(a);
				});
				var o = H(i, 2);
				le(o, {
					type: "button",
					variant: "default",
					className: "post-history-nav-button",
					contentLayout: "iconText",
					onClick: () => void al(),
					children: (e, t) => {
						var r = e9(), i = H(K(r));
						G((e) => B(i, ` ${e ?? ""}`), [() => n()("postHistory.showSavedOlderPosts")]), R(e, r);
					},
					$$slots: { default: !0 }
				}), z(r), z(t), R(e, t);
			}, w = (e) => {
				var t = n9(), n = K(t), r = q(n);
				Ta(r, () => `${yc()}
${W(xi)}`, (e) => {
					var t = C7(), n = q(t), r = (e) => {
						ui(e, {
							variant: "spinner",
							showLoader: !0,
							loaderSize: 24,
							ariaHidden: !0
						});
					};
					V(n, (e) => {
						W(vi) && e(r);
					}), z(t), Ca(t, () => (e) => Tc(W(oi), e, vc)), R(e, t);
				}), z(n), ao(2), R(e, t);
			}, ee = Z(() => F.isSearchMode && oa && F.state.searchHasNext && (W(Si) === null || W(Si).key !== yc() || W(Si).posts !== F.posts) && (W(vi) || F.searchResultStatus === "ready" && F.canLoadOlder)), T = (e) => {
				var t = r9(), n = q(t);
				{
					let e = Z(() => !F.canLoadOlder);
					le(n, {
						type: "button",
						variant: "default",
						className: "post-history-nav-button",
						contentLayout: "iconText",
						get disabled() {
							return W(e);
						},
						onClick: () => void gc(),
						children: (e, t) => {
							var n = e9(), r = H(K(n));
							G((e) => B(r, ` ${e ?? ""}`), [() => mc()]), R(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				z(t), R(e, t);
			}, te = (e) => {
				var t = r9(), n = q(t);
				{
					let e = Z(() => !F.canLoadOlder);
					le(n, {
						type: "button",
						variant: "default",
						className: "post-history-nav-button",
						contentLayout: "iconText",
						get disabled() {
							return W(e);
						},
						onClick: () => void gc(),
						children: (e, t) => {
							var n = e9(), r = H(K(n));
							G((e) => B(r, ` ${e ?? ""}`), [() => mc()]), R(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				z(t), R(e, t);
			}, ne = (e) => {
				var t = a9(), r = q(t), i = (e) => {
					var t = i9(), r = q(t);
					{
						let e = Z(() => n()("postHistory.fetchOlderFromRelaysLoading"));
						ui(r, {
							get text() {
								return W(e);
							},
							showLoader: !0,
							loaderSize: 28,
							customClass: "post-history-nav-loading-placeholder"
						});
					}
					z(t), R(e, t);
				}, a = (e) => {
					{
						let t = Z(() => !F.canFetchOlderFromRelays || F.isRefetchingAroundCurrentView);
						le(e, {
							type: "button",
							variant: "primary",
							className: "post-history-nav-button",
							contentLayout: "iconText",
							get disabled() {
								return W(t);
							},
							onClick: () => void sl(),
							children: (e, t) => {
								var r = J(), i = K(r), a = (e) => {
									{
										let t = Z(() => n()("postHistory.fetchOlderFromRelaysLoading"));
										ui(e, {
											get text() {
												return W(t);
											},
											showLoader: !0,
											loaderSize: 28,
											customClass: "post-history-nav-loading-placeholder"
										});
									}
								}, o = (e) => {
									var t = E7(), r = H(K(t));
									G((e) => B(r, ` ${e ?? ""}`), [() => n()("postHistory.fetchOlderFromRelays")]), R(e, t);
								};
								V(i, (e) => {
									F.isFetchingOlderFromRelays ? e(a) : e(o, -1);
								}), R(e, r);
							},
							$$slots: { default: !0 }
						});
					}
				};
				V(r, (e) => {
					W(di) ? e(i) : !W(sa) && (F.canFetchOlderFromRelays || F.isFetchingFromRelays || F.isRefetchingAroundCurrentView) && e(a, 1);
				}), z(t), R(e, t);
			}, E = (e) => {
				var t = o9();
				R(e, t);
			};
			V(b, (e) => {
				F.showSavedPostsBoundary ? e(C) : W(ee) ? e(w, 1) : F.isSearchMode && F.canLoadOlder ? e(T, 2) : !F.isSearchMode && F.state.hasOlderLocal && (F.state.listingMode === "sparse" || !oa) ? e(te, 3) : F.showLocalExhaustedState ? e(ne, 4) : F.isSearchMode && F.posts.length > 0 && e(E, 5);
			}), R(e, t);
		};
		V(fe, (e) => {
			F.posts.length === 0 && W(fa) ? e(A) : W(bo) ? e(j, 1) : e(M, -1);
		});
		var me = H(fe, 2), he = (e) => {
			var t = c9(), r = q(t);
			{
				let e = Z(() => n()("postHistory.syncing"));
				ui(r, {
					get text() {
						return W(e);
					},
					variant: "spinner",
					showLoader: !0,
					loaderSize: 24
				});
			}
			z(t), R(e, t);
		};
		V(me, (e) => {
			!F.isSearchMode && F.syncStatus === "syncing" && (F.posts.length > 0 || Tn.running) && e(he);
		}), z(de), yo(de, (e) => $(oi, e), () => W(oi));
		var N = H(de, 2), _e = (e) => {
			var t = u9(), r = q(t);
			{
				let e = Z(() => n()("postHistory.returnToLatest"));
				le(r, {
					type: "button",
					variant: "default",
					shape: "circle",
					className: "post-history-latest-button",
					contentLayout: "icon",
					get ariaLabel() {
						return W(e);
					},
					onClick: () => void ll(),
					children: (e, t) => {
						var n = l9();
						R(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			z(t), R(e, t);
		};
		V(N, (e) => {
			W(lo) && e(_e);
		});
		var P = H(N, 2);
		{
			let e = Z(() => !!E() && !!D());
			yy(P, {
				get open() {
					return Cn.state.open;
				},
				get running() {
					return Cn.state.running;
				},
				get canStart() {
					return W(e);
				},
				get progress() {
					return Cn.state.progress;
				},
				get result() {
					return Cn.state.result;
				},
				get elapsedMs() {
					return Cn.state.elapsedMs;
				},
				get onOpenChange() {
					return Cn.setOpen;
				},
				onStart: () => void Cn.start(),
				get onCancel() {
					return Cn.cancel;
				}
			});
		}
		var be = H(P, 2);
		ey(be, {
			get open() {
				return W(Sn);
			},
			get ownerPubkeyHex() {
				return E();
			},
			getCurrentPubkeyHex: () => E(),
			onOpenChange: (e) => $(Sn, e, !0),
			onImported: td
		});
		var we = H(be, 2);
		Es(we, {
			get open() {
				return W(cr);
			},
			get rawEvent() {
				return W(dr);
			},
			get resetKey() {
				return W(mr);
			},
			loadPayloadEvent: du,
			observePayloadStatus: fu,
			onOpenChange: (e) => $(cr, e, !0)
		});
		var Ee = H(we, 2);
		ac(Ee, {
			get result() {
				return W(Ce);
			},
			get saveFailure() {
				return ne();
			},
			get pending() {
				return ee();
			},
			get anchor() {
				return W(ai);
			},
			anchorRightOffset: 16,
			get onRetrySave() {
				return te();
			}
		}), z(r);
		var et = H(r, 2);
		{
			let e = Z(() => W(k) && !Cn.state.open && !Tn.running && !!W(L)), t = Z(() => F.showStatusLoader ? "anchor-bottom-right" : "anchor-center"), r = Z(() => !F.showStatusLoader);
			ye(et, {
				get show() {
					return W(e);
				},
				get variant() {
					return W(t);
				},
				get anchor() {
					return W(ai);
				},
				anchorRightOffset: 16,
				get showInfoIcon() {
					return W(r);
				},
				children: (e, t) => {
					var r = J(), i = K(r), a = (e) => {
						{
							let t = Z(() => W(oo) ? n()(W(L), { values: W(oo) }) : n()(W(L))), r = Z(() => F.showStatusLoader ? "loading" : "complete"), i = Z(() => `status-loading-placeholder post-history-heading-status-placeholder${W(so) ? " status-error" : ""}`);
							ui(e, {
								get text() {
									return W(t);
								},
								get showLoader() {
									return F.showStatusLoader;
								},
								loaderSize: 30,
								get state() {
									return W(r);
								},
								get customClass() {
									return W(i);
								}
							});
						}
					};
					V(i, (e) => {
						W(L) && e(a);
					}), R(e, r);
				},
				$$slots: { default: !0 }
			});
		}
		var tt = H(et, 2);
		{
			let e = (e) => {
				var t = d9(), r = q(t), i = U(r, !0), a = H(r, 2), o = U(a, !0);
				z(t), G((e, t) => {
					B(i, e), B(o, t);
				}, [() => n()("postHistory.deleteRequestDescription"), () => n()("postHistory.deleteRequestWarning")]), R(e, t);
			}, t = Z(() => n()("postHistory.deleteRequestTitle")), r = Z(() => n()("postHistory.deleteRequestDescription")), i = Z(() => Et.deleteTargetPost && fl(Et.deleteTargetPost) ? n()("postHistory.deleteSending") : n()("postHistory.deleteConfirm")), a = Z(() => n()("postHistory.deleteCancel")), o = Z(() => Et.deleteTargetPost ? fl(Et.deleteTargetPost) : !1);
			fn(tt, {
				get open() {
					return Et.deleteConfirmOpen;
				},
				get onOpenChange() {
					return Et.setDeleteConfirmOpen;
				},
				get title() {
					return W(t);
				},
				get description() {
					return W(r);
				},
				get confirmLabel() {
					return W(i);
				},
				get cancelLabel() {
					return W(a);
				},
				confirmVariant: "danger",
				get confirmDisabled() {
					return W(o);
				},
				onConfirm: pd,
				onCancel: yu,
				contentClass: "post-history-delete-confirm",
				children: e,
				$$slots: { default: !0 }
			});
		}
		var nt = H(tt, 2);
		{
			let e = (e) => {
				var t = f9(), r = q(t), i = U(r, !0);
				z(t), G((e) => B(i, e), [() => n()("postHistory.deleteLocalHistoryDescription")]), R(e, t);
			}, t = Z(() => n()("postHistory.deleteLocalHistoryTitle")), r = Z(() => n()("postHistory.deleteLocalHistoryDescription")), i = Z(() => n()("postHistory.deleteLocalHistoryConfirm")), a = Z(() => n()("postHistory.deleteLocalHistoryCancel"));
			fn(nt, {
				get title() {
					return W(t);
				},
				get description() {
					return W(r);
				},
				get confirmLabel() {
					return W(i);
				},
				get cancelLabel() {
					return W(a);
				},
				confirmVariant: "danger",
				onConfirm: md,
				onCancel: sd,
				closeOnConfirm: !1,
				preventCloseWhileConfirming: !0,
				showConfirmSpinner: !0,
				contentClass: "post-history-local-delete-confirm",
				get open() {
					return W(on);
				},
				set open(e) {
					$(on, e, !0);
				},
				children: e,
				$$slots: { default: !0 }
			});
		}
		var it = H(nt, 2);
		{
			let e = Z(() => W(ni)[W(ri)]?.src ?? ""), t = Z(() => W(ni)[W(ri)]?.alt ?? "");
			fr(it, {
				get src() {
					return W(e);
				},
				get alt() {
					return W(t);
				},
				onClose: ud,
				get mediaList() {
					return W(ni);
				},
				get currentIndex() {
					return W(ri);
				},
				onNavigate: ld,
				get show() {
					return W(ii);
				},
				set show(e) {
					$(ii, e, !0);
				}
			});
		}
		var at = H(it, 2);
		ye(at, {
			get show() {
				return nn.showCopyFloatingMessage;
			},
			get x() {
				return nn.copyFloatingMessageX;
			},
			get y() {
				return nn.copyFloatingMessageY;
			},
			children: (e, t) => {
				var r = S5(), i = U(r, !0);
				G((e) => B(i, e), [() => n()("postHistory.copied")]), R(e, r);
			},
			$$slots: { default: !0 }
		});
		var ct = H(at, 2);
		ye(ct, {
			get show() {
				return W(_r);
			},
			get x() {
				return W(vr);
			},
			get y() {
				return W(yr);
			},
			children: (e, t) => {
				var r = S5(), i = U(r, !0);
				G((e) => B(i, e), [() => n()(W(br))]), R(e, r);
			},
			$$slots: { default: !0 }
		});
		var lt = H(ct, 2);
		ye(lt, {
			get show() {
				return Tn.showMessage;
			},
			variant: "top-right",
			children: (e, t) => {
				var r = S5(), i = U(r, !0);
				G((e) => B(i, e), [() => n()(Tn.messageKey, { values: Tn.messageValues })]), R(e, r);
			},
			$$slots: { default: !0 }
		}), G(() => {
			eo(de, 1, `post-history-container${oa && !F.isSearchMode && F.state.listingMode === "contiguous" ? " post-history-auto-load-enabled" : ""}`, "svelte-9hvdbo"), ns(de, "aria-busy", W(fo) || W(ci) || W(vi) ? "true" : "false");
		}), vo("scroll", de, function(...e) {
			ha.handleHistoryScroll?.apply(this, e);
		}), R(e, t);
	};
	V(_d, (e) => {
		W(k) && e(vd);
	}), R(e, gd);
	var yd = Co(hd);
	return a(), yd;
}
export { h9 as default };
