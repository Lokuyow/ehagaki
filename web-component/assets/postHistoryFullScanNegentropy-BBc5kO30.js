import { t as e } from "./rolldown-runtime-DLgRpRrL.js";
import { Al as t, Cl as n, Dl as r, El as i, Ml as a, Nl as o, Ol as s, Sl as c, Tl as l, _l as u, as as d, bl as f, gl as p, hl as m, jl as h, kl as g, ml as _, oc as ee, vl as v, wl as te, xl as y } from "./App-UDTR5mux.js";
import { a as ne } from "./postHistoryEventUtils-DDKfW0Mw.js";
import { n as re } from "./relayConfigUtils-BsaTexZJ.js";
var b = new v(function(e) {
	return e.complete();
}), ie = (function(e) {
	return e && typeof e.length == "number" && typeof e != "function";
});
function ae(e) {
	return l(e?.then);
}
function oe(e) {
	return l(e[y]);
}
function se(e) {
	return Symbol.asyncIterator && l(e?.[Symbol.asyncIterator]);
}
function ce(e) {
	return /* @__PURE__ */ TypeError("You provided " + (typeof e == "object" && e ? "an invalid object" : "'" + e + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.");
}
var le = typeof Symbol != "function" || !Symbol.iterator ? "@@iterator" : Symbol.iterator;
function ue(e) {
	return l(e?.[le]);
}
function de(e) {
	return i(this, arguments, function() {
		var n, r, i;
		return t(this, function(t) {
			switch (t.label) {
				case 0: n = e.getReader(), t.label = 1;
				case 1: t.trys.push([
					1,
					,
					9,
					10
				]), t.label = 2;
				case 2: return [4, s(n.read())];
				case 3: return r = t.sent(), i = r.value, r.done ? [4, s(void 0)] : [3, 5];
				case 4: return [2, t.sent()];
				case 5: return [4, s(i)];
				case 6: return [4, t.sent()];
				case 7: return t.sent(), [3, 2];
				case 8: return [3, 10];
				case 9: return n.releaseLock(), [7];
				case 10: return [2];
			}
		});
	});
}
function et(e) {
	return l(e?.getReader);
}
function x(e) {
	if (e instanceof v) return e;
	if (e != null) {
		if (oe(e)) return tt(e);
		if (ie(e)) return nt(e);
		if (ae(e)) return rt(e);
		if (se(e)) return at(e);
		if (ue(e)) return it(e);
		if (et(e)) return function(e) {
			return at(de(e));
		}(e);
	}
	throw ce(e);
}
function tt(e) {
	return new v(function(t) {
		var n = e[y]();
		if (l(n.subscribe)) return n.subscribe(t);
		throw TypeError("Provided object does not correctly implement Symbol.observable");
	});
}
function nt(e) {
	return new v(function(t) {
		for (var n = 0; n < e.length && !t.closed; n++) t.next(e[n]);
		t.complete();
	});
}
function rt(e) {
	return new v(function(t) {
		e.then(function(e) {
			t.closed || (t.next(e), t.complete());
		}, function(e) {
			return t.error(e);
		}).then(null, te);
	});
}
function it(e) {
	return new v(function(t) {
		var n, r;
		try {
			for (var i = o(e), a = i.next(); !a.done; a = i.next()) {
				var s = a.value;
				if (t.next(s), t.closed) return;
			}
		} catch (e) {
			n = { error: e };
		} finally {
			try {
				a && !a.done && (r = i.return) && r.call(i);
			} finally {
				if (n) throw n.error;
			}
		}
		t.complete();
	});
}
function at(e) {
	return new v(function(t) {
		ot(e, t).catch(function(e) {
			return t.error(e);
		});
	});
}
function ot(e, n) {
	var i, a, o, s;
	return g(this, void 0, void 0, function() {
		var c, l;
		return t(this, function(t) {
			switch (t.label) {
				case 0: t.trys.push([
					0,
					5,
					6,
					11
				]), i = r(e), t.label = 1;
				case 1: return [4, i.next()];
				case 2:
					if ((a = t.sent()).done) return [3, 4];
					if (c = a.value, n.next(c), n.closed) return [2];
					t.label = 3;
				case 3: return [3, 1];
				case 4: return [3, 11];
				case 5: return l = t.sent(), o = { error: l }, [3, 11];
				case 6: return t.trys.push([
					6,
					,
					9,
					10
				]), a && !a.done && (s = i.return) ? [4, s.call(i)] : [3, 8];
				case 7: t.sent(), t.label = 8;
				case 8: return [3, 10];
				case 9:
					if (o) throw o.error;
					return [7];
				case 10: return [7];
				case 11: return n.complete(), [2];
			}
		});
	});
}
function S(e, t, n, r, i) {
	r === void 0 && (r = 0), i === void 0 && (i = !1);
	var a = t.schedule(function() {
		n(), i ? e.add(this.schedule(null, r)) : this.unsubscribe();
	}, r);
	if (e.add(a), !i) return a;
}
function st(e, t) {
	return t === void 0 && (t = 0), u(function(n, r) {
		n.subscribe(p(r, function(n) {
			return S(r, e, function() {
				return r.next(n);
			}, t);
		}, function() {
			return S(r, e, function() {
				return r.complete();
			}, t);
		}, function(n) {
			return S(r, e, function() {
				return r.error(n);
			}, t);
		}));
	});
}
function ct(e, t) {
	return t === void 0 && (t = 0), u(function(n, r) {
		r.add(e.schedule(function() {
			return n.subscribe(r);
		}, t));
	});
}
function lt(e, t) {
	return new v(function(n) {
		var r = 0;
		return t.schedule(function() {
			r === e.length ? n.complete() : (n.next(e[r++]), n.closed || this.schedule());
		});
	});
}
function ut(e, t) {
	return new v(function(n) {
		var r;
		return S(n, t, function() {
			r = e[le](), S(n, t, function() {
				var e, t, i;
				try {
					e = r.next(), t = e.value, i = e.done;
				} catch (e) {
					n.error(e);
					return;
				}
				i ? n.complete() : n.next(t);
			}, 0, !0);
		}), function() {
			return l(r?.return) && r.return();
		};
	});
}
function C(e, t) {
	if (!e) throw Error("Iterable cannot be null");
	return new v(function(n) {
		S(n, t, function() {
			var r = e[Symbol.asyncIterator]();
			S(n, t, function() {
				r.next().then(function(e) {
					e.done ? n.complete() : n.next(e.value);
				});
			}, 0, !0);
		});
	});
}
function dt(e, t) {
	if (e != null) {
		if (oe(e)) return function(e, t) {
			return x(e).pipe(ct(t), st(t));
		}(e, t);
		if (ie(e)) return lt(e, t);
		if (ae(e)) return function(e, t) {
			return x(e).pipe(ct(t), st(t));
		}(e, t);
		if (se(e)) return C(e, t);
		if (ue(e)) return ut(e, t);
		if (et(e)) return function(e, t) {
			return C(de(e), t);
		}(e, t);
	}
	throw ce(e);
}
function en(e, t) {
	return t ? dt(e, t) : x(e);
}
function tn(e, t) {
	var n = l(e) ? e : function() {
		return e;
	}, r = function(e) {
		return e.error(n());
	};
	return new v(t ? function(e) {
		return t.schedule(r, 0, e);
	} : r);
}
function nn(e, t, n, r, i, a, o, s) {
	var c = [], l = 0, u = 0, d = !1, f = function() {
		d && !c.length && !l && t.complete();
	}, m = function(e) {
		return l < r ? h(e) : c.push(e);
	}, h = function(e) {
		a && t.next(e), l++;
		var s = !1;
		x(n(e, u++)).subscribe(p(t, function(e) {
			i?.(e), a ? m(e) : t.next(e);
		}, function() {
			s = !0;
		}, void 0, function() {
			if (s) try {
				l--;
				for (var e = function() {
					var e = c.shift();
					o ? S(t, o, function() {
						return h(e);
					}) : h(e);
				}; c.length && l < r;) e();
				f();
			} catch (e) {
				t.error(e);
			}
		}));
	};
	return e.subscribe(p(t, m, function() {
		d = !0, f();
	})), function() {
		s?.();
	};
}
function w(e, t, n) {
	return n === void 0 && (n = 1e400), l(t) ? w(function(n, r) {
		return _(function(e, i) {
			return t(n, e, r, i);
		})(x(e(n, r)));
	}, n) : (typeof t == "number" && (n = t), u(function(t, r) {
		return nn(t, r, e, n);
	}));
}
function T(e) {
	return new v(function(t) {
		x(e()).subscribe(t);
	});
}
var rn = new v(n);
function an() {
	var e = [...arguments], t = function(e) {
		var t;
		return (t = e[e.length - 1]) && l(t.schedule) ? e.pop() : void 0;
	}(e);
	return u(function(n, r) {
		(function(e) {
			return e === void 0 && (e = 1e400), w(f, e);
		})(1)(en(a([n], h(e)), t)).subscribe(r);
	});
}
function on(e) {
	return u(function(t, n) {
		try {
			t.subscribe(n);
		} finally {
			n.add(e);
		}
	});
}
function sn(e) {
	e === void 0 && (e = {});
	var t = e.connector, n = t === void 0 ? function() {
		return new m();
	} : t, r = e.resetOnError, i = r === void 0 || r, a = e.resetOnComplete, o = a === void 0 || a, s = e.resetOnRefCountZero, l = s === void 0 || s;
	return function(e) {
		var t, r, a, s = 0, d = !1, f = !1, p = function() {
			r?.unsubscribe(), r = void 0;
		}, m = function() {
			p(), t = a = void 0, d = f = !1;
		}, h = function() {
			var e = t;
			m(), e?.unsubscribe();
		};
		return u(function(e, u) {
			s++, !f && !d && p();
			var g = a ??= n();
			u.add(function() {
				--s === 0 && !f && !d && (r = E(h, l));
			}), g.subscribe(u), !t && s > 0 && (t = new c({
				next: function(e) {
					return g.next(e);
				},
				error: function(e) {
					f = !0, p(), r = E(m, i, e), g.error(e);
				},
				complete: function() {
					d = !0, p(), r = E(m, o), g.complete();
				}
			}), x(e).subscribe(t));
		})(e);
	};
}
function E(e, t) {
	var n = [...arguments].slice(2);
	if (t === !0) e();
	else if (t !== !1) {
		var r = new c({ next: function() {
			r.unsubscribe(), e();
		} });
		return x(t.apply(void 0, a([], h(n)))).subscribe(r);
	}
}
function cn(e, t) {
	return u(function(n, r) {
		var i = null, a = 0, o = !1, s = function() {
			return o && !i && r.complete();
		};
		n.subscribe(p(r, function(n) {
			i?.unsubscribe();
			var o = 0, c = a++;
			x(e(n, c)).subscribe(i = p(r, function(e) {
				return r.next(t ? t(n, e, c, o++) : e);
			}, function() {
				i = null, s();
			}));
		}, function() {
			o = !0, s();
		}));
	});
}
function ln(e, t) {
	return t === void 0 && (t = !1), u(function(n, r) {
		var i = 0;
		n.subscribe(p(r, function(n) {
			var a = e(n, i++);
			(a || t) && r.next(n), !a && r.complete();
		}));
	});
}
new TextDecoder("utf-8"), new TextEncoder();
var un = {
	4: "nip04",
	13: "nip44",
	1059: "nip44"
};
function D(e, t) {
	return un[e] = t, e;
}
var O = class {
	first = null;
	items = /* @__PURE__ */ new Map();
	last = null;
	max;
	resetTtl;
	size;
	ttl;
	constructor(e = 0, t = 0, n = !1) {
		this.first = null, this.last = null, this.max = e, this.resetTtl = n, this.size = 0, this.ttl = t;
	}
	clear() {
		return this.first = null, this.items.clear(), this.last = null, this.size = 0, this;
	}
	delete(e) {
		let t = this.items.get(e);
		return t && (this.items.delete(e), this.size--, t.prev !== null && (t.prev.next = t.next), t.next !== null && (t.next.prev = t.prev), this.first === t && (this.first = t.next), this.last === t && (this.last = t.prev)), this;
	}
	entries(e = this.keys()) {
		return e.map((e) => [e, this.get(e)]);
	}
	evict(e = !1) {
		if (e || this.size > 0) {
			let e = this.first;
			this.items.delete(e.key), --this.size === 0 ? (this.first = null, this.last = null) : (this.first = e.next, this.first.prev = null);
		}
		return this;
	}
	expiresAt(e) {
		return this.items.get(e)?.expiry;
	}
	get(e) {
		let t, n = this.items.get(e);
		return n && (this.ttl > 0 && n.expiry <= Date.now() ? this.delete(e) : (t = n.value, this.set(e, t, !0))), t;
	}
	has(e) {
		return this.items.has(e);
	}
	keys() {
		let e = [], t = this.first;
		for (; t !== null;) e.push(t.key), t = t.next;
		return e;
	}
	set(e, t, n = !1, r = this.resetTtl) {
		let i;
		if (i = this.items.get(e)) {
			if (i.value = t, n === !1 && r && (i.expiry = this.ttl > 0 ? Date.now() + this.ttl : this.ttl), this.last !== i) {
				let e = this.last, t = i.next, n = i.prev;
				this.first === i && (this.first = i.next), i.next = null, i.prev = this.last, e.next = i, n !== null && (n.next = t), t !== null && (t.prev = n);
			}
		} else this.max > 0 && this.size === this.max && this.evict(!0), i = {
			expiry: this.ttl > 0 ? Date.now() + this.ttl : this.ttl,
			key: e,
			prev: this.last,
			next: null,
			value: t
		}, this.items.set(e, i), ++this.size === 1 ? this.first = i : this.last.next = i;
		return this.last = i, this;
	}
	values(e = this.keys()) {
		return e.map((e) => this.get(e));
	}
};
new O(1024), new O(1024);
var dn = /* @__PURE__ */ new Set([D(30024, "nip04")]);
function k(e, t) {
	return dn.add(D(e, t)), e;
}
k(10003, "nip04"), k(10015, "nip04"), k(1e4, "nip04"), k(10004, "nip04"), k(10005, "nip04"), k(10007, "nip04"), k(10009, "nip04"), k(30003, "nip04"), k(30002, "nip04"), k(3e4, "nip04"), k(30004, "nip04"), k(30015, "nip04");
var er = function() {
	let e = M();
	if (e?.env?.DEBUG) return e.env.DEBUG;
	if (e?.versions?.node) return "";
	try {
		return globalThis.localStorage?.getItem("debug") ?? "";
	} catch {
		return "";
	}
}(), tr = (e, t) => cr(e, t);
function A(e) {
	let t = e.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*");
	return RegExp(`^${t}$`);
}
function nr() {
	let e = [], t = [];
	for (let n of er.split(/[\s,]+/).filter(Boolean)) n.startsWith("-") ? t.push(A(n.slice(1))) : e.push(A(n));
	return {
		include: e,
		exclude: t
	};
}
function j(e) {
	let t = nr();
	return !t.exclude.some((t) => t.test(e)) && t.include.some((t) => t.test(e));
}
var rr = [
	20,
	21,
	26,
	27,
	32,
	33,
	38,
	39,
	40,
	41,
	42,
	43,
	44,
	45,
	56,
	57,
	62,
	63,
	68,
	69,
	74,
	75,
	76,
	77,
	78,
	79,
	80,
	81,
	92,
	93,
	98,
	99,
	112,
	113,
	128,
	129,
	134,
	135,
	148,
	149,
	160,
	161,
	162,
	163,
	164,
	165,
	166,
	167,
	168,
	169,
	170,
	171,
	172,
	173,
	178,
	179,
	184,
	185,
	196,
	197,
	198,
	199,
	200,
	201,
	202,
	203,
	204,
	205,
	206,
	207,
	208,
	209,
	214,
	215,
	220,
	221
], ir = [
	6,
	2,
	3,
	4,
	5,
	1
], ar = /* @__PURE__ */ "#0000CC.#0000FF.#0033CC.#0033FF.#0066CC.#0066FF.#0099CC.#0099FF.#00CC00.#00CC33.#00CC66.#00CC99.#00CCCC.#00CCFF.#3300CC.#3300FF.#3333CC.#3333FF.#3366CC.#3366FF.#3399CC.#3399FF.#33CC00.#33CC33.#33CC66.#33CC99.#33CCCC.#33CCFF.#6600CC.#6600FF.#6633CC.#6633FF.#66CC00.#66CC33.#9900CC.#9900FF.#9933CC.#9933FF.#99CC00.#99CC33.#CC0000.#CC0033.#CC0066.#CC0099.#CC00CC.#CC00FF.#CC3300.#CC3333.#CC3366.#CC3399.#CC33CC.#CC33FF.#CC6600.#CC6633.#CC9900.#CC9933.#CCCC00.#CCCC33.#FF0000.#FF0033.#FF0066.#FF0099.#FF00CC.#FF00FF.#FF3300.#FF3333.#FF3366.#FF3399.#FF33CC.#FF33FF.#FF6600.#FF6633.#FF9900.#FF9933.#FFCC00.#FFCC33".split(".");
function M() {
	try {
		return globalThis.process;
	} catch {}
}
function N() {
	try {
		return globalThis.document !== void 0;
	} catch {
		return !1;
	}
}
var or = function() {
	if (N()) return !0;
	let e = M()?.env;
	return !e || e.NO_COLOR ? !1 : e.FORCE_COLOR === void 0 ? e.TERM !== "dumb" && M()?.stdout?.isTTY === !0 : e.FORCE_COLOR !== "0" && e.FORCE_COLOR !== "false";
}();
function P(e, t) {
	let n = 0;
	for (let t = 0; t < e.length; t++) n = (n << 5) - n + e.charCodeAt(t) | 0;
	return t[Math.abs(n) % t.length];
}
function sr(e) {
	return e >= 864e5 ? `+${Math.round(e / 864e5)}d` : e >= 36e5 ? `+${Math.round(e / 36e5)}h` : e >= 6e4 ? `+${Math.round(e / 6e4)}m` : e >= 1e3 ? `+${Math.round(e / 1e3)}s` : `+${e}ms`;
}
function cr(e, t) {
	let n = sr(t.diff);
	if (!or) {
		console.debug(`${e} ${n}`);
		return;
	}
	if (N()) {
		let e = `color: ${P(t.namespace, ar)}`;
		console.debug(`%c${t.namespace}%c ${t.message} %c${n}`, e, "color: inherit", e);
		return;
	}
	let r = P(t.namespace, function() {
		let e = M()?.env;
		return e ? /-256(color)?$/i.test(e.TERM ?? "") || e.COLORTERM !== void 0 : !1;
	}() ? rr : ir), i = `[3${r < 8 ? r : `8;5;${r}`}`;
	console.debug(`  ${i};1m${t.namespace}[0m ${t.message} ${i}m${n}[0m`);
}
function F(e, t = "[Unformattable]") {
	try {
		return String(e);
	} catch {
		return t;
	}
}
function I(e, t = /* @__PURE__ */ new Set()) {
	try {
		if (e instanceof Error) return F(e);
		if (typeof e == "string") return `'${e}'`;
		if (typeof e == "bigint") return `${e}n`;
		if (typeof e == "symbol" || typeof e == "function" || typeof e != "object" || !e) return F(e);
		if (t.has(e)) return "[Circular]";
		t.add(e);
		let n = Object.getOwnPropertyDescriptors(e), r = Object.entries(n).filter(([e, t]) => e !== "length" && t.enumerable).map(([n, r]) => {
			let i = "value" in r ? I(r.value, t) : "[Getter]";
			return Array.isArray(e) ? i : `${n}: ${i}`;
		});
		return t.delete(e), Array.isArray(e) ? `[ ${r.join(", ")} ]` : `{ ${r.join(", ")} }`;
	} catch {
		return t.delete(e), "[Uninspectable]";
	}
}
function lr(e) {
	if (e.length === 0) return "";
	let [t, ...n] = e;
	if (typeof t != "string") return [I(t), ...n.map(ur)].join(" ");
	let r = 0, i = t.replace(/%([sdjoO%])/g, (e, t) => {
		if (t === "%") return "%";
		if (r >= n.length) return e;
		let i = n[r++];
		if (t === "s") return F(i);
		if (t === "d") try {
			return String(Number(i));
		} catch {
			return "NaN";
		}
		return t === "j" ? function(e) {
			try {
				return JSON.stringify(e);
			} catch {
				return "[Circular]";
			}
		}(i) : I(i);
	}), a = n.slice(r).map(ur);
	return a.length > 0 ? `${i} ${a.join(" ")}` : i;
}
function ur(e) {
	return typeof e == "string" ? e : I(e);
}
var L;
function dr(e) {
	let t = ((...t) => {
		if (!j(e)) return;
		let n = Date.now(), r = L === void 0 ? 0 : n - L;
		L = n;
		let i = lr(t).replace(/[\r\n\u2028\u2029]/g, (e) => e === "\r" ? "\\r" : e === "\n" ? "\\n" : e === "\u2028" ? "\\u2028" : "\\u2029");
		tr(`${e} ${i}`, {
			namespace: e,
			message: i,
			diff: r
		});
	});
	return Object.defineProperties(t, {
		namespace: {
			value: e,
			enumerable: !0
		},
		enabled: {
			get: () => j(e),
			enumerable: !0
		}
	}), t.extend = (t) => dr(`${e}:${t}`), t;
}
var ei = dr("applesauce");
ei.extend("event-cache"), (/* @__PURE__ */ e(((e, t) => {
	t.exports = function e(t, n) {
		if (t === n) return !0;
		if (t && n && typeof t == "object" && typeof n == "object") {
			if (t.constructor !== n.constructor) return !1;
			var r, i, a;
			if (Array.isArray(t)) {
				if ((r = t.length) != n.length) return !1;
				for (i = r; i-- !== 0;) if (!e(t[i], n[i])) return !1;
				return !0;
			}
			if (t.constructor === RegExp) return t.source === n.source && t.flags === n.flags;
			if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === n.valueOf();
			if (t.toString !== Object.prototype.toString) return t.toString() === n.toString();
			if (a = Object.keys(t), (r = a.length) !== Object.keys(n).length) return !1;
			for (i = r; i-- !== 0;) if (!Object.prototype.hasOwnProperty.call(n, a[i])) return !1;
			for (i = r; i-- !== 0;) {
				var o = a[i];
				if (!e(t[o], n[o])) return !1;
			}
			return !0;
		}
		return t !== t && n !== n;
	};
})))();
var ti = "abcdefghijklmnopqrstuvwxyz";
new Set((ti + ti.toUpperCase()).split("")), (/* @__PURE__ */ e(((e, t) => {
	function n(e, t) {
		var n, r, i;
		if (t.length === 0) return e;
		for (n = 0, i = t.length; n < i; n++) r = t.charCodeAt(n), e = (e << 5) - e + r, e |= 0;
		return e < 0 ? e * -2 : e;
	}
	function r(e, t, i, a) {
		var o = n(n(n(e, i), function(e) {
			return Object.prototype.toString.call(e);
		}(t)), typeof t);
		if (t === null) return n(o, "null");
		if (t === void 0) return n(o, "undefined");
		if (typeof t == "object" || typeof t == "function") {
			if (a.indexOf(t) !== -1) return n(o, "[Circular]" + i);
			a.push(t);
			var s = function(e, t, n) {
				return Object.keys(t).sort().reduce(function(e, i) {
					return r(e, t[i], i, n);
				}, e);
			}(o, t, a);
			if (!("valueOf" in t) || typeof t.valueOf != "function") return s;
			try {
				return n(s, String(t.valueOf()));
			} catch (e) {
				return n(s, "[valueOf exception]" + (e.stack || e.message));
			}
		}
		return n(o, t.toString());
	}
	t.exports = function(e) {
		return function(e, t) {
			for (; e.length < t;) e = "0" + e;
			return e;
		}(r(0, e, "", []).toString(16), 8);
	};
})))();
var ni = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict", ri = (e = 21) => {
	let t = "", n = crypto.getRandomValues(new Uint8Array(e |= 0));
	for (; e--;) t += ni[n[e] & 63];
	return t;
};
function ii(e) {
	return new v((t) => {
		if (e.aborted) {
			t.next(), t.complete();
			return;
		}
		let n = () => {
			t.next(), t.complete();
		};
		return e.addEventListener("abort", n, { once: !0 }), () => e.removeEventListener("abort", n);
	});
}
function ai(e, t, n = "") {
	let r = e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1, i = e?.length, a = t !== void 0;
	if (!r || a && i !== t) {
		let o = n && `"${n}" `, s = a ? ` of length ${t}` : "", c = r ? `length=${i}` : `type=${typeof e}`, l = o + "expected Uint8Array" + s + ", got " + c;
		throw r ? RangeError(l) : TypeError(l);
	}
	return e;
}
function oi(e, t = !0) {
	if (e.destroyed) throw Error("Hash instance has been destroyed");
	if (t && e.finished) throw Error("Hash#digest() has already been called");
}
function si(e, t) {
	ai(e, void 0, "digestInto() output");
	let n = t.outputLen;
	if (e.length < n) throw RangeError("\"digestInto() output\" expected to be of length >=" + n);
}
function R(...e) {
	for (let t = 0; t < e.length; t++) e[t].fill(0);
}
function z(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function B(e, t) {
	return e << 32 - t | e >>> t;
}
var ci = (e) => ({ oid: Uint8Array.from([
	6,
	9,
	96,
	134,
	72,
	1,
	101,
	3,
	4,
	2,
	e
]) });
function li(e, t, n) {
	return e & t ^ ~e & n;
}
function ui(e, t, n) {
	return e & t ^ e & n ^ t & n;
}
var di = class {
	blockLen;
	outputLen;
	canXOF = !1;
	padOffset;
	isLE;
	buffer;
	view;
	finished = !1;
	length = 0;
	pos = 0;
	destroyed = !1;
	constructor(e, t, n, r) {
		this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = z(this.buffer);
	}
	update(e) {
		oi(this), ai(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length;
		for (let a = 0; a < i;) {
			let o = Math.min(r - this.pos, i - a);
			if (o === r) {
				let t = z(e);
				for (; r <= i - a; a += r) this.process(t, a);
			} else n.set(e.subarray(a, a + o), this.pos), this.pos += o, a += o, this.pos === r && (this.process(t, 0), this.pos = 0);
		}
		return this.length += e.length, this.roundClean(), this;
	}
	digestInto(e) {
		oi(this), si(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, R(this.buffer.subarray(a)), this.padOffset > r - a && (this.process(n, 0), a = 0);
		for (let e = a; e < r; e++) t[e] = 0;
		n.setBigUint64(r - 8, BigInt(this.length * 8), i), this.process(n, 0);
		let o = z(e), s = this.outputLen;
		if (s % 4) throw Error("_sha2: outputLen must be aligned to 32bit");
		let c = s / 4, l = this.get();
		if (c > l.length) throw Error("_sha2: outputLen bigger than state");
		for (let e = 0; e < c; e++) o.setUint32(4 * e, l[e], i);
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneInto(e) {
		(e ||= new this.constructor()).set(...this.get());
		let { blockLen: t, buffer: n, length: r, finished: i, destroyed: a, pos: o } = this;
		return e.destroyed = a, e.finished = i, e.length = r, e.pos = o, r % t && e.buffer.set(n), e;
	}
	clone() {
		return this._cloneInto();
	}
}, V = /* @__PURE__ */ Uint32Array.from([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), ea = /* @__PURE__ */ Uint32Array.from([
	0x428a2f98,
	0x71374491,
	0xb5c0fbcf,
	0xe9b5dba5,
	961987163,
	0x59f111f1,
	0x923f82a4,
	0xab1c5ed5,
	0xd807aa98,
	310598401,
	607225278,
	0x550c7dc3,
	0x72be5d74,
	0x80deb1fe,
	0x9bdc06a7,
	0xc19bf174,
	0xe49b69c1,
	0xefbe4786,
	0xfc19dc6,
	604807628,
	770255983,
	0x4a7484aa,
	0x5cb0a9dc,
	0x76f988da,
	0x983e5152,
	0xa831c66d,
	0xb00327c8,
	0xbf597fc7,
	0xc6e00bf3,
	0xd5a79147,
	0x6ca6351,
	338241895,
	666307205,
	773529912,
	0x4d2c6dfc,
	0x53380d13,
	0x650a7354,
	0x766a0abb,
	0x81c2c92e,
	0x92722c85,
	0xa2bfe8a1,
	0xa81a664b,
	0xc24b8b70,
	0xc76c51a3,
	0xd192e819,
	0xd6990624,
	0xf40e3585,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	0x4ed8aa4a,
	0x5b9cca4f,
	0x682e6ff3,
	0x748f82ee,
	0x78a5636f,
	0x84c87814,
	0x8cc70208,
	0x90befffa,
	0xa4506ceb,
	0xbef9a3f7,
	0xc67178f2
]), H = /* @__PURE__ */ new Uint32Array(64), ta = class extends di {
	constructor(e) {
		super(64, e, 8, !1);
	}
	get() {
		let { A: e, B: t, C: n, D: r, E: i, F: a, G: o, H: s } = this;
		return [
			e,
			t,
			n,
			r,
			i,
			a,
			o,
			s
		];
	}
	set(e, t, n, r, i, a, o, s) {
		this.A = e | 0, this.B = t | 0, this.C = n | 0, this.D = r | 0, this.E = i | 0, this.F = a | 0, this.G = o | 0, this.H = s | 0;
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) H[n] = e.getUint32(t, !1);
		for (let e = 16; e < 64; e++) {
			let t = H[e - 15], n = H[e - 2], r = B(t, 7) ^ B(t, 18) ^ t >>> 3, i = B(n, 17) ^ B(n, 19) ^ n >>> 10;
			H[e] = i + H[e - 7] + r + H[e - 16] | 0;
		}
		let { A: n, B: r, C: i, D: a, E: o, F: s, G: c, H: l } = this;
		for (let e = 0; e < 64; e++) {
			let t = B(o, 6) ^ B(o, 11) ^ B(o, 25), u = l + t + li(o, s, c) + ea[e] + H[e] | 0, d = (B(n, 2) ^ B(n, 13) ^ B(n, 22)) + ui(n, r, i) | 0;
			l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		}
		n = n + this.A | 0, r = r + this.B | 0, i = i + this.C | 0, a = a + this.D | 0, o = o + this.E | 0, s = s + this.F | 0, c = c + this.G | 0, l = l + this.H | 0, this.set(n, r, i, a, o, s, c, l);
	}
	roundClean() {
		R(H);
	}
	destroy() {
		this.destroyed = !0, this.set(0, 0, 0, 0, 0, 0, 0, 0), R(this.buffer);
	}
}, na = class extends ta {
	A = V[0] | 0;
	B = V[1] | 0;
	C = V[2] | 0;
	D = V[3] | 0;
	E = V[4] | 0;
	F = V[5] | 0;
	G = V[6] | 0;
	H = V[7] | 0;
	constructor() {
		super(32);
	}
}, ra = /* @__PURE__ */ function(e, t = {}) {
	let n = (t, n) => e(n).update(t).digest(), r = e(void 0);
	return n.outputLen = r.outputLen, n.blockLen = r.blockLen, n.canXOF = r.canXOF, n.create = (t) => e(t), Object.assign(n, t), Object.freeze(n);
}(() => new na(), /* @__PURE__ */ ci(1)), U = 97, W = 32, ia = 16, G = {
	Skip: 0,
	Fingerprint: 1,
	IdList: 2
}, K = class e {
	_raw;
	length;
	constructor(e) {
		this._raw = new Uint8Array(e || 512), this.length = e ? e.length : 0;
	}
	unwrap() {
		return this._raw.subarray(0, this.length);
	}
	get capacity() {
		return this._raw.byteLength;
	}
	extend(t) {
		if (t instanceof e && (t = t.unwrap()), typeof t.length != "number") throw Error("bad length");
		let n = t.length + this.length;
		if (this.capacity < n) {
			let e = this._raw, t = Math.max(this.capacity * 2, n);
			this._raw = new Uint8Array(t), this._raw.set(e);
		}
		this._raw.set(t, this.length), this.length += t.length;
	}
	shift() {
		let e = this._raw[0];
		return this._raw = this._raw.subarray(1), this.length--, e;
	}
	shiftN(e = 1) {
		let t = this._raw.subarray(0, e);
		return this._raw = this._raw.subarray(e), this.length -= e, t;
	}
};
function q(e) {
	let t = 0, n = 0;
	for (;;) {
		if (e.length === 0) throw Error("parse ends prematurely");
		let r = e.shift();
		if ((t = t * 128 + (r & 127)) > 2 ** 53 - 1) throw Error("varint too large");
		if (++n > 8) throw Error("varint too long");
		if (!(r & 128)) break;
	}
	return t;
}
function J(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("varint out of range");
	if (e === 0) return new K([0]);
	let t = [];
	for (; e !== 0;) t.push(e % 128), e = Math.floor(e / 128);
	t.reverse();
	for (let e = 0; e < t.length - 1; e++) t[e] |= 128;
	return new K(t);
}
function aa(e) {
	return Y(e, 1)[0];
}
function Y(e, t) {
	if (e.length < t) throw Error("parse ends prematurely");
	return e.shiftN(t);
}
var oa = class {
	buf;
	sha256;
	constructor() {
		this.buf = new Uint8Array(W), this.sha256 = async (e) => ra.create().update(e).digest();
	}
	setToZero() {
		this.buf = new Uint8Array(W);
	}
	add(e) {
		let t = 0, n = 0, r = new DataView(this.buf.buffer), i = new DataView(e.buffer);
		for (let e = 0; e < 8; e++) {
			let a = e * 4, o = r.getUint32(a, !0), s = i.getUint32(a, !0), c = o;
			c += t, (c += s) > 0xffffffff && (n = 1), r.setUint32(a, c | 0, !0), t = n, n = 0;
		}
	}
	negate() {
		let e = new DataView(this.buf.buffer);
		for (let t = 0; t < 8; t++) {
			let n = t * 4;
			e.setUint32(n, ~e.getUint32(n, !0));
		}
		let t = new Uint8Array(W);
		t[0] = 1, this.add(t);
	}
	async getFingerprint(e) {
		let t = new K();
		return t.extend(this.buf), t.extend(J(e)), (await this.sha256(t.unwrap())).subarray(0, ia);
	}
}, sa = class {
	items;
	sealed;
	constructor() {
		this.items = [], this.sealed = !1;
	}
	insert(e, t) {
		if (this.sealed) throw Error("already sealed");
		if ((t = la(t)).byteLength !== W) throw Error("bad id size for added item");
		this.items.push({
			timestamp: e,
			id: t
		});
	}
	seal() {
		if (this.sealed) throw Error("already sealed");
		this.sealed = !0, this.items.sort(Z);
		for (let e = 1; e < this.items.length; e++) if (Z(this.items[e - 1], this.items[e]) === 0) throw Error("duplicate item inserted");
	}
	unseal() {
		this.sealed = !1;
	}
	size() {
		return this._checkSealed(), this.items.length;
	}
	getItem(e) {
		if (this._checkSealed(), e >= this.items.length) throw Error("out of range");
		return this.items[e];
	}
	iterate(e, t, n) {
		this._checkSealed(), this._checkBounds(e, t);
		for (let r = e; r < t && n(this.items[r], r); ++r);
	}
	findLowerBound(e, t, n) {
		return this._checkSealed(), this._checkBounds(e, t), this._binarySearch(this.items, e, t, (e) => Z(e, n) < 0);
	}
	async fingerprint(e, t) {
		let n = new oa();
		return n.setToZero(), this.iterate(e, t, (e, t) => (n.add(e.id), !0)), await n.getFingerprint(t - e);
	}
	_checkSealed() {
		if (!this.sealed) throw Error("not sealed");
	}
	_checkBounds(e, t) {
		if (e > t || t > this.items.length) throw Error("bad range");
	}
	_binarySearch(e, t, n, r) {
		let i = n - t;
		for (; i > 0;) {
			let n = t, a = Math.floor(i / 2);
			n += a, r(e[n]) ? (t = ++n, i -= a + 1) : i = a;
		}
		return t;
	}
}, ca = class {
	storage;
	frameSizeLimit;
	lastTimestampIn;
	lastTimestampOut;
	isInitiator;
	wantUint8ArrayOutput;
	constructor(e, t = 0) {
		if (t !== 0 && t < 4096) throw Error("frameSizeLimit too small");
		this.storage = e, this.frameSizeLimit = t, this.lastTimestampIn = 0, this.lastTimestampOut = 0;
	}
	_bound(e, t) {
		return {
			timestamp: e,
			id: t || /* @__PURE__ */ new Uint8Array()
		};
	}
	async initiate() {
		if (this.isInitiator) throw Error("already initiated");
		this.isInitiator = !0;
		let e = new K();
		return e.extend([U]), await this.splitRange(0, this.storage.size(), this._bound(Number.MAX_VALUE), e), this._renderOutput(e);
	}
	setInitiator() {
		this.isInitiator = !0;
	}
	async reconcile(e) {
		let t = [], n = [], r = new K(la(e));
		this.lastTimestampIn = this.lastTimestampOut = 0;
		let i = new K();
		i.extend([U]);
		let a = aa(r);
		if (a < 96 || a > 111) throw Error("invalid negentropy protocol version byte");
		if (a !== U) {
			if (this.isInitiator) throw Error("unsupported negentropy protocol version requested: " + (a - 96));
			return [
				this._renderOutput(i),
				t,
				n
			];
		}
		let o = this.storage.size(), s = this._bound(0), c = 0, l = !1;
		for (; r.length !== 0;) {
			let e = new K(), a = () => {
				l && (l = !1, e.extend(this.encodeBound(s)), e.extend(J(G.Skip)));
			}, u = this.decodeBound(r), d = q(r), f = c, p = this.storage.findLowerBound(c, o, u);
			if (d === G.Skip) l = !0;
			else if (d === G.Fingerprint) eo(Y(r, ia), await this.storage.fingerprint(f, p)) === 0 ? l = !0 : (a(), await this.splitRange(f, p, u, e));
			else if (d === G.IdList) {
				let o = q(r), s = {};
				for (let e = 0; e < o; e++) {
					let e = Y(r, W);
					this.isInitiator && (s[e] = e);
				}
				if (this.isInitiator) {
					l = !0, this.storage.iterate(f, p, (e) => {
						let n = e.id;
						return s[n] ? delete s[n] : this.isInitiator && t.push(this.wantUint8ArrayOutput ? n : X(n)), !0;
					});
					for (let e of Object.values(s)) n.push(this.wantUint8ArrayOutput ? e : X(e));
				} else {
					a();
					let t = new K(), n = 0, r = u;
					this.storage.iterate(f, p, (e, a) => this.exceededFrameSizeLimit(i.length + t.length) ? (r = e, p = a, !1) : (t.extend(e.id), n++, !0)), e.extend(this.encodeBound(r)), e.extend(J(G.IdList)), e.extend(J(n)), e.extend(t), i.extend(e), e = new K();
				}
			} else throw Error("unexpected mode");
			if (this.exceededFrameSizeLimit(i.length + e.length)) {
				let e = await this.storage.fingerprint(p, o);
				i.extend(this.encodeBound(this._bound(Number.MAX_VALUE))), i.extend(J(G.Fingerprint)), i.extend(e);
				break;
			}
			i.extend(e), c = p, s = u;
		}
		return [
			i.length === 1 && this.isInitiator ? null : this._renderOutput(i),
			t,
			n
		];
	}
	async splitRange(e, t, n, r) {
		let i = t - e;
		if (i < 32) r.extend(this.encodeBound(n)), r.extend(J(G.IdList)), r.extend(J(i)), this.storage.iterate(e, t, (e) => (r.extend(e.id), !0));
		else {
			let a = Math.floor(i / 16), o = i % 16, s = e;
			for (let e = 0; e < 16; e++) {
				let i = a + +(e < o), c = await this.storage.fingerprint(s, s + i), l;
				if ((s += i) === t) l = n;
				else {
					let e, t;
					this.storage.iterate(s - 1, s + 1, (n, r) => (r === s - 1 ? e = n : t = n, !0)), l = this.getMinimalBound(e, t);
				}
				r.extend(this.encodeBound(l)), r.extend(J(G.Fingerprint)), r.extend(c);
			}
		}
	}
	_renderOutput(e) {
		let t = e.unwrap();
		return this.wantUint8ArrayOutput ? t : X(t);
	}
	exceededFrameSizeLimit(e) {
		return this.frameSizeLimit && e > this.frameSizeLimit - 200;
	}
	decodeTimestampIn(e) {
		let t = q(e);
		return t = t === 0 ? Number.MAX_VALUE : t - 1, this.lastTimestampIn === Number.MAX_VALUE || t === Number.MAX_VALUE ? (this.lastTimestampIn = Number.MAX_VALUE, Number.MAX_VALUE) : (t += this.lastTimestampIn, this.lastTimestampIn = t, t);
	}
	decodeBound(e) {
		let t = this.decodeTimestampIn(e), n = q(e);
		if (n > W) throw Error("bound key too long");
		return {
			timestamp: t,
			id: Y(e, n)
		};
	}
	encodeTimestampOut(e) {
		if (e === Number.MAX_VALUE) return this.lastTimestampOut = Number.MAX_VALUE, J(0);
		let t = e;
		return e -= this.lastTimestampOut, this.lastTimestampOut = t, J(e + 1);
	}
	encodeBound(e) {
		let t = new K();
		return t.extend(this.encodeTimestampOut(e.timestamp)), t.extend(J(e.id.length)), t.extend(e.id), t;
	}
	getMinimalBound(e, t) {
		if (t.timestamp !== e.timestamp) return this._bound(t.timestamp);
		{
			let n = 0, r = t.id, i = e.id;
			for (let e = 0; e < W && r[e] === i[e]; e++) n++;
			return this._bound(t.timestamp, t.id.subarray(0, n + 1));
		}
	}
};
function la(e) {
	return typeof e == "string" && (e = ua(e)), e;
}
function ua(e) {
	if (e.startsWith("0x") && (e = e.substr(2)), e.length % 2 == 1) throw Error("odd length of hex string");
	let t = new Uint8Array(e.length / 2);
	for (let n = 0; n < t.length; n++) t[n] = parseInt(e.substr(n * 2, 2), 16);
	return t;
}
var da = Array(256);
{
	let e = [
		"0",
		"1",
		"2",
		"3",
		"4",
		"5",
		"6",
		"7",
		"8",
		"9",
		"a",
		"b",
		"c",
		"d",
		"e",
		"f"
	];
	for (let t = 0; t < 256; t++) da[t] = e[t >>> 4 & 15] + e[t & 15];
}
function X(e) {
	let t = "";
	for (let n = 0, r = e.length; n < r; n++) t += da[e[n]];
	return t;
}
function eo(e, t) {
	for (let n = 0; n < e.byteLength; n++) {
		if (e[n] < t[n]) return -1;
		if (e[n] > t[n]) return 1;
	}
	return e.byteLength > t.byteLength ? 1 : e.byteLength < t.byteLength ? -1 : 0;
}
function Z(e, t) {
	return e.timestamp === t.timestamp ? eo(e.id, t.id) : e.timestamp - t.timestamp;
}
var Q = ei.extend("negentropy"), to = class extends Error {
	reason;
	constructor(e) {
		super(e), this.reason = e, this.name = "NegentropyError";
	}
};
function no(e) {
	let t = new sa();
	for (let n of e) t.insert(n.created_at, n.id);
	return t.seal(), t;
}
function ro(e, t, r, i) {
	let o = i?.id ?? ri(), s = i?.signal ? ii(i.signal) : rn;
	return T(() => {
		if (i?.signal?.aborted) return b;
		let c = new ca(e, i?.frameSizeLimit), d = !1;
		return en(c.initiate()).pipe(cn((e) => t.multiplex(() => (Q("Sending initial message", o, r, e), [
			"NEG-OPEN",
			o,
			r,
			e
		]), () => (Q("Closing sync", o), ["NEG-CLOSE", o]), (e) => (e[0] === "NEG-MSG" || e[0] === "NEG-ERR") && e[1] === o).pipe(_((e) => {
			if (e[0] === "NEG-ERR") throw new to(e[2]);
			return e[2];
		}), function(e, t) {
			return l(t) ? w(e, t, 1) : w(e, 1);
		}(async (e) => {
			let [n, r, i] = await c.reconcile(e);
			return n === null && (d = !0), n !== null && t.next([
				"NEG-MSG",
				o,
				n
			]), {
				followUp: n,
				round: {
					have: r,
					need: i
				}
			};
		}), ln(({ followUp: e }) => e !== null, !0), _(({ round: e }) => e), function() {
			var e = [...arguments];
			return an.apply(void 0, a([], h(e)));
		}(T(() => d ? b : tn(() => new to("error: negotiation completed before terminal round")))), function(e) {
			return u(function(t, r) {
				x(e).subscribe(p(r, function() {
					return r.complete();
				}, n)), !r.closed && t.subscribe(r);
			});
		}(s))), on(() => Q("Finished sync", o)));
	}).pipe(sn());
}
var io = /^[0-9a-f]{64}$/, ao = 1e4, oo = 4194304, so = 256, co = 1e5;
async function lo(e, t = d) {
	let n = /* @__PURE__ */ new Map(), r;
	for (; e.isActive();) {
		let i = await t.getSearchScanChunk({
			pubkeyHex: e.owner,
			cursor: r,
			limit: 500
		});
		if (!e.isActive()) break;
		for (let t of i.items) {
			if (!$(t, e)) continue;
			let r = t.rawEvent, i = new Set((t.fetchedRelays ?? []).map((e) => re.normalizeExternalRelayUrl(e)).filter((e) => !!e));
			n.set(r.id, {
				id: r.id,
				created_at: r.created_at,
				fetchedRelays: i
			});
		}
		if (!i.hasMore || !i.nextCursor) break;
		r = i.nextCursor;
	}
	return [...n.values()];
}
function $(e, t) {
	let n = e.rawEvent, r = e.rawEventVerification;
	return e.pubkeyHex === t.owner && t.kinds.includes(e.kind) && Number.isSafeInteger(e.createdAt) && e.createdAt >= 0 && e.createdAt <= t.until && r?.status === "valid" && r.ruleVersion === 1 && ne(n, e) && io.test(n.id);
}
async function uo(e, t = d) {
	return (await t.getByEventIdsForPubkey({
		pubkeyHex: e.owner,
		eventIds: e.ids
	})).filter((t) => $(t, e)).map((t) => ({
		event: t.rawEvent,
		relayUrls: [e.relayUrl]
	}));
}
function es(e) {
	return new Promise((t) => {
		let n = null, r = new ee(Math.min(35e3, e.timeoutMs), () => t(n));
		if (r.bind(e.signal), !r.reason) {
			r.schedule("first-response", r.startedAt + ao, () => r.finish("timeout"));
			try {
				let t = no(e.seed), i = new Set(e.seed.map(({ id: e }) => e)), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = (e) => {}, c = ro(t, {
					next: (e) => {
						r.reason || s(e);
					},
					multiplex: (t, n, i) => new v((a) => {
						let o = new WebSocket(e.relayUrl), c = !1;
						s = (e) => {
							c = !0;
							try {
								o.send(JSON.stringify(e));
							} catch {
								r.finish("error");
							}
						};
						let l = () => s(t()), u = () => a.error(/* @__PURE__ */ Error("Negentropy connection ended")), d = 0, f = ({ data: e }) => {
							try {
								if (typeof e != "string" || e.length > 4195328) throw Error("Invalid Negentropy frame size");
								let t = JSON.parse(e);
								if (!Array.isArray(t) || t[0] === "AUTH") throw Error("Invalid Negentropy response or relay requires authentication");
								if (!i(t)) return;
								if (!c) throw Error("Unexpected Negentropy response");
								if (c = !1, t[0] === "NEG-MSG") {
									let e = t[2];
									if (typeof e != "string" || e.length > oo || e.length < 2 || e.length % 2 || !/^[0-9a-f]+$/i.test(e) || ++d > so) throw Error("Invalid Negentropy message");
									r.unschedule("first-response");
								}
								a.next(t);
							} catch (e) {
								a.error(e);
							}
						};
						return o.addEventListener("open", l), o.addEventListener("close", u), o.addEventListener("error", u), o.addEventListener("message", f), () => {
							if (o.removeEventListener("open", l), o.removeEventListener("close", u), o.removeEventListener("error", u), o.removeEventListener("message", f), s = () => void 0, o.readyState === WebSocket.OPEN) try {
								o.send(JSON.stringify(n()));
							} catch {}
							o.close();
						};
					})
				}, e.filter, { frameSizeLimit: 5e4 }).subscribe({
					next: ({ have: e, need: t }) => {
						e.some((e) => !i.has(e)) || t.some((e) => !io.test(e) || i.has(e)) ? r.finish("error") : (e.forEach((e) => a.add(e)), t.forEach((e) => o.add(e)), o.size > co && r.finish("error"));
					},
					error: () => r.finish("error"),
					complete: () => {
						if (r.reason) return;
						let e = [...i].filter((e) => !a.has(e));
						n = {
							ids: [...o],
							matchedIds: e,
							hasMatchedLocalEvents: e.length > 0
						}, r.finish();
					}
				});
				r.add(() => c.unsubscribe());
			} catch {
				r.finish("error");
			}
		}
	});
}
export { uo as readPostHistoryNegentropyMatchedEvents, lo as readPostHistoryNegentropySeeds, es as reconcilePostHistoryRelay };
