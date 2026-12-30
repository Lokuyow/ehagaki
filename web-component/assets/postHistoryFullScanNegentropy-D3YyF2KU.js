import { t as e } from "./rolldown-runtime-DLgRpRrL.js";
import { Bl as s, Dl as x, El as se, Fl as i, Gl as a, Hl as o, Il as t, Kl as c, Ll as l, Ml as u, Nl as d, Ol as f, Pl as p, Rl as m, Tl as h, Ul as g, Vl as _, Wl as ee, hc as te, jl as ne, kl as v, ms as y, ql as re, zl as ie } from "./App-BWe8HNPG.js";
import { a as ae } from "./postHistoryEventUtils-CwZ99Mmh.js";
import { n as oe } from "./relayConfigUtils-2eD6VlSs.js";
var b = {
	now: function() {
		return (b.delegate || Date).now();
	},
	delegate: void 0
}, n = function(e) {
	function t(t, n) {
		return e.call(this) || this;
	}
	return g(t, e), t.prototype.schedule = function(e, t) {
		return t === void 0 && (t = 0), this;
	}, t;
}(t), S = {
	setInterval: function(e, t) {
		var n = [...arguments].slice(2), r = S.delegate;
		return r?.setInterval ? r.setInterval.apply(r, c([e, t], a(n))) : setInterval.apply(void 0, c([e, t], a(n)));
	},
	clearInterval: function(e) {
		return (S.delegate?.clearInterval || clearInterval)(e);
	},
	delegate: void 0
}, r = function(e) {
	function t(t, n) {
		var r = e.call(this, t, n) || this;
		return r.scheduler = t, r.work = n, r.pending = !1, r;
	}
	return g(t, e), t.prototype.schedule = function(e, t) {
		if (t === void 0 && (t = 0), this.closed) return this;
		this.state = e;
		var n = this.id, r = this.scheduler;
		return n != null && (this.id = this.recycleAsyncId(r, n, t)), this.pending = !0, this.delay = t, this.id = this.id ?? this.requestAsyncId(r, this.id, t), this;
	}, t.prototype.requestAsyncId = function(e, t, n) {
		return n === void 0 && (n = 0), S.setInterval(e.flush.bind(e, this), n);
	}, t.prototype.recycleAsyncId = function(e, t, n) {
		if (n === void 0 && (n = 0), n != null && this.delay === n && this.pending === !1) return t;
		t != null && S.clearInterval(t);
	}, t.prototype.execute = function(e, t) {
		if (this.closed) return /* @__PURE__ */ Error("executing a cancelled action");
		this.pending = !1;
		var n = this._execute(e, t);
		if (n) return n;
		this.pending === !1 && this.id != null && (this.id = this.recycleAsyncId(this.scheduler, this.id, null));
	}, t.prototype._execute = function(e, t) {
		var n = !1, r;
		try {
			this.work(e);
		} catch (e) {
			n = !0, r = e || /* @__PURE__ */ Error("Scheduled action threw falsy error");
		}
		if (n) return this.unsubscribe(), r;
	}, t.prototype.unsubscribe = function() {
		if (!this.closed) {
			var t = this, n = t.id, r = t.scheduler, i = r.actions;
			this.work = this.state = this.scheduler = null, this.pending = !1, l(i, this), n != null && (this.id = this.recycleAsyncId(r, n, null)), this.delay = null, e.prototype.unsubscribe.call(this);
		}
	}, t;
}(n), ce = function() {
	function e(t, n) {
		n === void 0 && (n = e.now), this.schedulerActionCtor = t, this.now = n;
	}
	return e.prototype.schedule = function(e, t, n) {
		return t === void 0 && (t = 0), new this.schedulerActionCtor(this, e).schedule(n, t);
	}, e.now = b.now, e;
}();
new (function(e) {
	function t(t, n) {
		n === void 0 && (n = ce.now);
		var r = e.call(this, t, n) || this;
		return r.actions = [], r._active = !1, r;
	}
	return g(t, e), t.prototype.flush = function(e) {
		var t = this.actions;
		if (this._active) t.push(e);
		else {
			var n;
			this._active = !0;
			do
				if (n = e.execute(e.state, e.delay)) break;
			while (e = t.shift());
			if (this._active = !1, n) {
				for (; e = t.shift();) e.unsubscribe();
				throw n;
			}
		}
	}, t;
}(ce))(r);
var le = new v(function(e) {
	return e.complete();
}), ue = (function(e) {
	return e && typeof e.length == "number" && typeof e != "function";
});
function de(e) {
	return m(e?.then);
}
function et(e) {
	return m(e[u]);
}
function tt(e) {
	return Symbol.asyncIterator && m(e?.[Symbol.asyncIterator]);
}
function nt(e) {
	return /* @__PURE__ */ TypeError("You provided " + (typeof e == "object" && e ? "an invalid object" : "'" + e + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.");
}
var rt = typeof Symbol != "function" || !Symbol.iterator ? "@@iterator" : Symbol.iterator;
function it(e) {
	return m(e?.[rt]);
}
function C(e) {
	return ie(this, arguments, function() {
		var t, n, r;
		return ee(this, function(i) {
			switch (i.label) {
				case 0: t = e.getReader(), i.label = 1;
				case 1: i.trys.push([
					1,
					,
					9,
					10
				]), i.label = 2;
				case 2: return [4, _(t.read())];
				case 3: return n = i.sent(), r = n.value, n.done ? [4, _(void 0)] : [3, 5];
				case 4: return [2, i.sent()];
				case 5: return [4, _(r)];
				case 6: return [4, i.sent()];
				case 7: return i.sent(), [3, 2];
				case 8: return [3, 10];
				case 9: return t.releaseLock(), [7];
				case 10: return [2];
			}
		});
	});
}
function at(e) {
	return m(e?.getReader);
}
function w(e) {
	if (e instanceof v) return e;
	if (e != null) {
		if (et(e)) return function(e) {
			return new v(function(t) {
				var n = e[u]();
				if (m(n.subscribe)) return n.subscribe(t);
				throw TypeError("Provided object does not correctly implement Symbol.observable");
			});
		}(e);
		if (ue(e)) return function(e) {
			return new v(function(t) {
				for (var n = 0; n < e.length && !t.closed; n++) t.next(e[n]);
				t.complete();
			});
		}(e);
		if (de(e)) return function(e) {
			return new v(function(t) {
				e.then(function(e) {
					t.closed || (t.next(e), t.complete());
				}, function(e) {
					return t.error(e);
				}).then(null, i);
			});
		}(e);
		if (tt(e)) return ot(e);
		if (it(e)) return function(e) {
			return new v(function(t) {
				var n, r;
				try {
					for (var i = re(e), a = i.next(); !a.done; a = i.next()) {
						var o = a.value;
						if (t.next(o), t.closed) return;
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
		}(e);
		if (at(e)) return function(e) {
			return ot(C(e));
		}(e);
	}
	throw nt(e);
}
function ot(e) {
	return new v(function(t) {
		(function(e, t) {
			var n, r, i, a;
			return o(this, void 0, void 0, function() {
				var o, c;
				return ee(this, function(l) {
					switch (l.label) {
						case 0: l.trys.push([
							0,
							5,
							6,
							11
						]), n = s(e), l.label = 1;
						case 1: return [4, n.next()];
						case 2:
							if ((r = l.sent()).done) return [3, 4];
							if (o = r.value, t.next(o), t.closed) return [2];
							l.label = 3;
						case 3: return [3, 1];
						case 4: return [3, 11];
						case 5: return c = l.sent(), i = { error: c }, [3, 11];
						case 6: return l.trys.push([
							6,
							,
							9,
							10
						]), r && !r.done && (a = n.return) ? [4, a.call(n)] : [3, 8];
						case 7: l.sent(), l.label = 8;
						case 8: return [3, 10];
						case 9:
							if (i) throw i.error;
							return [7];
						case 10: return [7];
						case 11: return t.complete(), [2];
					}
				});
			});
		})(e, t).catch(function(e) {
			return t.error(e);
		});
	});
}
function T(e, t, n, r, i) {
	r === void 0 && (r = 0), i === void 0 && (i = !1);
	var a = t.schedule(function() {
		n(), i ? e.add(this.schedule(null, r)) : this.unsubscribe();
	}, r);
	if (e.add(a), !i) return a;
}
function st(e, t) {
	return t === void 0 && (t = 0), f(function(n, r) {
		n.subscribe(x(r, function(n) {
			return T(r, e, function() {
				return r.next(n);
			}, t);
		}, function() {
			return T(r, e, function() {
				return r.complete();
			}, t);
		}, function(n) {
			return T(r, e, function() {
				return r.error(n);
			}, t);
		}));
	});
}
function ct(e, t) {
	return t === void 0 && (t = 0), f(function(n, r) {
		r.add(e.schedule(function() {
			return n.subscribe(r);
		}, t));
	});
}
function lt(e, t) {
	if (!e) throw Error("Iterable cannot be null");
	return new v(function(n) {
		T(n, t, function() {
			var r = e[Symbol.asyncIterator]();
			T(n, t, function() {
				r.next().then(function(e) {
					e.done ? n.complete() : n.next(e.value);
				});
			}, 0, !0);
		});
	});
}
function ut(e, t) {
	return t ? function(e, t) {
		if (e != null) {
			if (et(e)) return function(e, t) {
				return w(e).pipe(ct(t), st(t));
			}(e, t);
			if (ue(e)) return function(e, t) {
				return new v(function(n) {
					var r = 0;
					return t.schedule(function() {
						r === e.length ? n.complete() : (n.next(e[r++]), n.closed || this.schedule());
					});
				});
			}(e, t);
			if (de(e)) return function(e, t) {
				return w(e).pipe(ct(t), st(t));
			}(e, t);
			if (tt(e)) return lt(e, t);
			if (it(e)) return function(e, t) {
				return new v(function(n) {
					var r;
					return T(n, t, function() {
						r = e[rt](), T(n, t, function() {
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
						return m(r?.return) && r.return();
					};
				});
			}(e, t);
			if (at(e)) return function(e, t) {
				return lt(C(e), t);
			}(e, t);
		}
		throw nt(e);
	}(e, t) : w(e);
}
function E(e, t, n) {
	return n === void 0 && (n = 1e400), m(t) ? E(function(n, r) {
		return h(function(e, i) {
			return t(n, e, r, i);
		})(w(e(n, r)));
	}, n) : (typeof t == "number" && (n = t), f(function(t, r) {
		return function(e, t, n, r, i, a, o, s) {
			var c = [], l = 0, u = 0, d = !1, f = function() {
				d && !c.length && !l && t.complete();
			}, p = function(e) {
				return l < r ? m(e) : c.push(e);
			}, m = function(e) {
				l++;
				var i = !1;
				w(n(e, u++)).subscribe(x(t, function(e) {
					t.next(e);
				}, function() {
					i = !0;
				}, void 0, function() {
					if (i) try {
						l--;
						for (var e = function() {
							m(c.shift());
						}; c.length && l < r;) e();
						f();
					} catch (e) {
						t.error(e);
					}
				}));
			};
			return e.subscribe(x(t, p, function() {
				d = !0, f();
			})), function() {};
		}(t, r, e, n);
	}));
}
function D(e) {
	return new v(function(t) {
		w(e()).subscribe(t);
	});
}
var dt = new v(p);
function en() {
	var e, t = [...arguments], n = (e = t[t.length - 1]) && m(e.schedule) ? t.pop() : void 0;
	return f(function(e, r) {
		(function(e) {
			return e === void 0 && (e = 1e400), E(ne, e);
		})(1)(ut(c([e], a(t)), n)).subscribe(r);
	});
}
function O(e, t) {
	var n = [...arguments].slice(2);
	if (t === !0) e();
	else if (t !== !1) {
		var r = new d({ next: function() {
			r.unsubscribe(), e();
		} });
		return w(t.apply(void 0, c([], a(n)))).subscribe(r);
	}
}
new TextDecoder("utf-8"), new TextEncoder();
var tn = {
	4: "nip04",
	13: "nip44",
	1059: "nip44"
};
function k(e, t) {
	return tn[e] = t, e;
}
var nn = "57X6y3wQZNzYjJB2L_10pxbackgroundhimselfUTF-8DEMOGRAPHICSVqvt4KW9", rn = (e = 21) => {
	for (var t = "", n = crypto.getRandomValues(new Uint8Array(e |= 0)); e--;) t += nn[n[e] & 63];
	return t;
}, A = class {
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
new A(1024), new A(1024);
var an = /* @__PURE__ */ new Set([k(30024, "nip04")]);
function j(e, t) {
	return an.add(k(e, t)), e;
}
j(10003, "nip04"), j(10015, "nip04"), j(1e4, "nip04"), j(10004, "nip04"), j(10005, "nip04"), j(10007, "nip04"), j(10009, "nip04"), j(30003, "nip04"), j(30002, "nip04"), j(3e4, "nip04"), j(30004, "nip04"), j(30015, "nip04");
var on = function() {
	let e = P();
	if (e?.env?.DEBUG) return e.env.DEBUG;
	if (e?.versions?.node) return "";
	try {
		return globalThis.localStorage?.getItem("debug") ?? "";
	} catch {
		return "";
	}
}(), sn = (e, t) => function(e, t) {
	var n = t.diff;
	let r = n >= 864e5 ? `+${Math.round(n / 864e5)}d` : n >= 36e5 ? `+${Math.round(n / 36e5)}h` : n >= 6e4 ? `+${Math.round(n / 6e4)}m` : n >= 1e3 ? `+${Math.round(n / 1e3)}s` : `+${n}ms`;
	if (!er) {
		console.debug(`${e} ${r}`);
		return;
	}
	if (dn()) {
		let e = `color: ${tr(t.namespace, un)}`;
		console.debug(`%c${t.namespace}%c ${t.message} %c${r}`, e, "color: inherit", e);
		return;
	}
	let i = tr(t.namespace, function() {
		let e = P()?.env;
		return e ? /-256(color)?$/i.test(e.TERM ?? "") || e.COLORTERM !== void 0 : !1;
	}() ? cn : ln), a = `\x1B[3${i < 8 ? i : `8;5;${i}`}`;
	console.debug(`  ${a};1m${t.namespace}\x1B[0m ${t.message} ${a}m${r}\x1B[0m`);
}(e, t);
function M(e) {
	let t = e.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*");
	return RegExp(`^${t}$`);
}
function N(e) {
	let t = function() {
		let e = [], t = [];
		for (let n of on.split(/[\s,]+/).filter(Boolean)) n.startsWith("-") ? t.push(M(n.slice(1))) : e.push(M(n));
		return {
			include: e,
			exclude: t
		};
	}();
	return !t.exclude.some((t) => t.test(e)) && t.include.some((t) => t.test(e));
}
var cn = [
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
], ln = [
	6,
	2,
	3,
	4,
	5,
	1
], un = /* @__PURE__ */ "#0000CC.#0000FF.#0033CC.#0033FF.#0066CC.#0066FF.#0099CC.#0099FF.#00CC00.#00CC33.#00CC66.#00CC99.#00CCCC.#00CCFF.#3300CC.#3300FF.#3333CC.#3333FF.#3366CC.#3366FF.#3399CC.#3399FF.#33CC00.#33CC33.#33CC66.#33CC99.#33CCCC.#33CCFF.#6600CC.#6600FF.#6633CC.#6633FF.#66CC00.#66CC33.#9900CC.#9900FF.#9933CC.#9933FF.#99CC00.#99CC33.#CC0000.#CC0033.#CC0066.#CC0099.#CC00CC.#CC00FF.#CC3300.#CC3333.#CC3366.#CC3399.#CC33CC.#CC33FF.#CC6600.#CC6633.#CC9900.#CC9933.#CCCC00.#CCCC33.#FF0000.#FF0033.#FF0066.#FF0099.#FF00CC.#FF00FF.#FF3300.#FF3333.#FF3366.#FF3399.#FF33CC.#FF33FF.#FF6600.#FF6633.#FF9900.#FF9933.#FFCC00.#FFCC33".split(".");
function P() {
	try {
		return globalThis.process;
	} catch {}
}
function dn() {
	try {
		return globalThis.document !== void 0;
	} catch {
		return !1;
	}
}
var er = function() {
	if (dn()) return !0;
	let e = P()?.env;
	return !e || e.NO_COLOR ? !1 : e.FORCE_COLOR === void 0 ? e.TERM !== "dumb" && P()?.stdout?.isTTY === !0 : e.FORCE_COLOR !== "0" && e.FORCE_COLOR !== "false";
}();
function tr(e, t) {
	let n = 0;
	for (let t = 0; t < e.length; t++) n = (n << 5) - n + e.charCodeAt(t) | 0;
	return t[Math.abs(n) % t.length];
}
function F(e, t = "[Unformattable]") {
	try {
		return String(e);
	} catch {
		return t;
	}
}
function I(e, t) {
	return e.remaining -= t.length, t;
}
function nr(e) {
	return e instanceof Error ? F(e) : typeof e == "string" ? e.length > 1e3 ? `'${e.slice(0, 1e3)}...'` : `'${e}'` : typeof e == "bigint" ? `${e}n` : F(e);
}
function rr(e) {
	let t = globalThis.EventTarget;
	return typeof t == "function" && e instanceof t;
}
function ir(e) {
	let t = e.constructor?.name;
	return typeof t == "string" && t ? t : Object.prototype.toString.call(e).slice(8, -1);
}
function* ar(e) {
	if (Array.isArray(e)) for (let t = 0; t < e.length; t++) yield String(t);
	else for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && (yield t);
}
function L(e, t = {
	ancestors: /* @__PURE__ */ new Set(),
	expanded: /* @__PURE__ */ new Set(),
	remaining: 1e4
}, n = 0) {
	try {
		if (typeof e != "object" || !e || e instanceof Error) return I(t, nr(e));
		if (t.ancestors.has(e)) return I(t, "[Circular]");
		if (t.expanded.has(e)) return I(t, "[Ref]");
		if (rr(e)) return I(t, `[${ir(e)}]`);
		let r = Array.isArray(e);
		if (n >= 5) return I(t, r ? "[Array]" : "[Object]");
		t.expanded.add(e), t.ancestors.add(e);
		try {
			let i = [];
			for (let a of ar(e)) {
				if (i.length >= 50 || t.remaining <= 0) {
					i.push(r ? `... ${e.length - Number(a)} more` : "...");
					break;
				}
				let o = Object.getOwnPropertyDescriptor(e, a);
				if (!o?.enumerable) continue;
				t.remaining -= r ? 2 : a.length + 4;
				let s = "value" in o ? L(o.value, t, n + 1) : I(t, "[Getter]");
				i.push(r ? s : `${a}: ${s}`);
			}
			return r ? `[ ${i.join(", ")} ]` : `{ ${i.join(", ")} }`;
		} finally {
			t.ancestors.delete(e);
		}
	} catch {
		return "[Uninspectable]";
	}
}
function or(e) {
	return typeof e == "string" ? e : L(e);
}
var R;
function sr(e) {
	let t = ((...t) => {
		if (!N(e)) return;
		let n = Date.now(), r = R === void 0 ? 0 : n - R;
		R = n;
		let i = function(e) {
			if (e.length === 0) return "";
			let [t, ...n] = e;
			if (typeof t != "string") return [L(t), ...n.map(or)].join(" ");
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
				}(i) : L(i);
			}), a = n.slice(r).map(or);
			return a.length > 0 ? `${i} ${a.join(" ")}` : i;
		}(t).replace(/[\r\n\u2028\u2029]/g, (e) => e === "\r" ? "\\r" : e === "\n" ? "\\n" : e === "\u2028" ? "\\u2028" : "\\u2029");
		sn(`${e} ${i}`, {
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
			get: () => N(e),
			enumerable: !0
		}
	}), t.extend = (t) => sr(`${e}:${t}`), t;
}
var z = sr("applesauce");
z.extend("event-cache"), (/* @__PURE__ */ e(((e, t) => {
	var n = Object.prototype, r = n.hasOwnProperty;
	t.exports = function e(t, i) {
		if (t === i) return !0;
		if (t && i && typeof t == "object" && typeof i == "object") {
			if (t.constructor !== i.constructor) return !1;
			var a, o, s;
			if (Array.isArray(t)) {
				if ((a = t.length) != i.length) return !1;
				for (o = a; o-- !== 0;) if (!e(t[o], i[o])) return !1;
				return !0;
			}
			if (t.constructor === RegExp) return t.source === i.source && t.flags === i.flags;
			if (t.valueOf !== n.valueOf && typeof t.valueOf == "function" && typeof i.valueOf == "function") return t.valueOf() === i.valueOf();
			if (t.toString !== n.toString && typeof t.toString == "function" && typeof i.toString == "function") return t.toString() === i.toString();
			if (s = Object.keys(t), (a = s.length) !== Object.keys(i).length) return !1;
			for (o = a; o-- !== 0;) if (!r.call(i, s[o])) return !1;
			for (o = a; o-- !== 0;) {
				var c = s[o];
				if (!e(t[c], i[c])) return !1;
			}
			return !0;
		}
		return t !== t && i !== i;
	};
})))();
var cr = "abcdefghijklmnopqrstuvwxyz";
new Set((cr + cr.toUpperCase()).split("")), (/* @__PURE__ */ e(((e, t) => {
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
})))(), z.extend("restoreEncryptedContentFromCache");
function lr(e) {
	return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in e && e.BYTES_PER_ELEMENT === 1;
}
var B = (e) => e ? `"${e}" ` : "";
function V(e, t = "") {
	if (typeof e != "number") throw TypeError(B(t) + "expected number, got " + typeof e);
	if (!Number.isSafeInteger(e) || e < 0) throw RangeError(B(t) + "expected integer >= 0, got " + e);
	return e;
}
function ur(e, t = "") {
	if (typeof e != "boolean") throw TypeError(B(t) + "expected boolean, got type=" + typeof e);
	return e;
}
function dr(e, t, n = "") {
	if (lr(e) && (t === void 0 || e.length === t)) return e;
	t !== void 0 && V(t, "length");
	let r = lr(e), i = t === void 0 ? "" : ` of length ${t}`, a = r ? `length=${e.length}` : `type=${typeof e}`, o = B(n) + "expected Uint8Array" + i + ", got " + a;
	throw r ? RangeError(o) : TypeError(o);
}
function ei(e, t = !0) {
	if (t !== !0 && t !== !1) throw TypeError("\"checkFinished\" expected boolean, got type=" + typeof t);
	if (e.destroyed) throw Error("hash was destroyed");
	if (t && e.finished) throw Error("digest() was already called");
}
function ti(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function ni(e, t, n, r = !1) {
	let i = Uint8Array.prototype, a = Object.getPrototypeOf, o = ArrayBuffer.isView, s = Object.prototype.hasOwnProperty, c = Object.getOwnPropertyDescriptor(a(i), Symbol.toStringTag).get;
	return Object.freeze(Object.assign((l, u) => r && u !== void 0 || !o(l) || a(l) !== i || c.call(l) !== "Uint8Array" || s.call(l, "length") || s.call(l, "buffer") || s.call(l, "byteOffset") || s.call(l, "byteLength") || l.length > t ? e(l, u) : n(l, l.length), e));
}
var ri = class {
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
		V(e, "blockLen"), V(t, "outputLen"), V(n, "padOffset"), ur(r, "isLE"), this.blockLen = e, this.outputLen = t, this.padOffset = n, this.isLE = r, this.buffer = new Uint8Array(e), this.view = ti(this.buffer);
	}
	update(e) {
		ei(this), dr(e);
		let { view: t, buffer: n, blockLen: r } = this, i = e.length, a = !1;
		for (let o = 0; o < i;) {
			let s = Math.min(r - this.pos, i - o);
			if (s === r) {
				if (i - o < 2 * r && e.byteLength - o >= r) {
					n.set(i === r ? e : e.subarray(o, o + r)), this.process(t, 0), n.fill(0), o += r, a = !0;
					continue;
				}
				let s = ti(e);
				for (; r <= i - o; o += r) this.process(s, o);
				a = !0;
			} else n.set(o === 0 && s === i ? e : e.subarray(o, o + s), this.pos), this.pos += s, o += s, this.pos === r && (this.process(t, 0), this.pos = 0, a = !0);
		}
		return this.length += e.length, a && this.roundClean(), this;
	}
	digestInto(e) {
		ei(this), function(e, t) {
			dr(e, void 0, "output");
			let n = t.outputLen;
			if (!(e.length >= n)) throw RangeError("\"output\" expected length >= " + n);
		}(e, this), this.finished = !0;
		let { buffer: t, view: n, blockLen: r, isLE: i } = this, { pos: a } = this;
		t[a++] = 128, t.fill(0, a), this.padOffset > r - a && (this.process(n, 0), t.fill(0)), function(e, t, n, r) {
			let i = n / 2 ** 32 | 0, a = n >>> 0;
			e.setUint32(t, r ? a : i, r), e.setUint32(t + 4, r ? i : a, r);
		}(n, r - 8, this.length * 8, i), this.process(n, 0), this.roundClean();
		let o = this.outputLen, s = o / 4, c = this.get();
		if (o % 4 || s > c.length) throw Error("invalid outputLen");
		for (let t = 0, n = 0; t < s; t++, n += 4) {
			let r = c[t];
			i ? (e[n] = r, e[n + 1] = r >>> 8, e[n + 2] = r >>> 16, e[n + 3] = r >>> 24) : (e[n] = r >>> 24, e[n + 1] = r >>> 16, e[n + 2] = r >>> 8, e[n + 3] = r);
		}
	}
	digest() {
		let { buffer: e, outputLen: t } = this;
		this.digestInto(e);
		let n = e.slice(0, t);
		return this.destroy(), n;
	}
	_cloneIntoMeta(e) {
		let { buffer: t, length: n, finished: r, destroyed: i, pos: a } = this;
		return e.destroyed = i, e.finished = r, e.length = n, e.pos = a, a && e.buffer.set(t), e;
	}
	clone() {
		return this._cloneInto();
	}
};
function ii(e, t, n) {
	let r = 0;
	for (let n = 2, i = 0; i < e.length; n++) {
		let a = 2;
		for (; n % a;) a++;
		if (a === n) {
			let a = t(n) % 1 * 2 ** 32 | 0;
			e[i++] = a, r = (r << 5) - r + a | 0;
		}
	}
	if (r !== n) throw Error("invalid SHA2 constants");
	return e;
}
var ai = /* @__PURE__ */ ii(/* @__PURE__ */ new Uint32Array(8), Math.sqrt, -0x5a65adff), oi = /* @__PURE__ */ ii(/* @__PURE__ */ new Int32Array(64), Math.cbrt, -366505483), H = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64)), U = !1;
function si(e, t, n) {
	e[t] = n >>> 24, e[t + 1] = n >>> 16, e[t + 2] = n >>> 8, e[t + 3] = n;
}
var ci = /* @__PURE__ */ new Int32Array(8);
function li(e, t) {
	let n = e[0], r = e[1], i = e[2], a = e[3], o = e[4], s = e[5], c = e[6], l = e[7], u = 0, d = 0;
	for (let e = 0; e < 64; e += 2) {
		let f = e & 15, p = t[f];
		if (e >= 16) {
			let e = t[f + 1 & 15], n = t[f + 14 & 15];
			p = (p + ((e >>> 7 | e << 25) ^ (e >>> 18 | e << 14) ^ e >>> 3) | 0) + (t[f + 9 & 15] + ((n >>> 17 | n << 15) ^ (n >>> 19 | n << 13) ^ n >>> 10) | 0) | 0, t[f] = p;
		}
		u = ((l + oi[e] | 0) + p | 0) + (c ^ o & (s ^ c)) | 0, u = u + ((o >>> 6 | o << 26) ^ (o >>> 11 | o << 21) ^ (o >>> 25 | o << 7)) | 0, d = ((n >>> 2 | n << 30) ^ (n >>> 13 | n << 19) ^ (n >>> 22 | n << 10)) + (n & r ^ i & (n ^ r)) | 0, l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
		let m = e + 1 & 15, h = t[m];
		if (e >= 16) {
			let e = t[m + 1 & 15], n = t[m + 14 & 15];
			h = (h + ((e >>> 7 | e << 25) ^ (e >>> 18 | e << 14) ^ e >>> 3) | 0) + (t[m + 9 & 15] + ((n >>> 17 | n << 15) ^ (n >>> 19 | n << 13) ^ n >>> 10) | 0) | 0, t[m] = h;
		}
		u = ((l + oi[e + 1] | 0) + h | 0) + (c ^ o & (s ^ c)) | 0, u = u + ((o >>> 6 | o << 26) ^ (o >>> 11 | o << 21) ^ (o >>> 25 | o << 7)) | 0, d = ((n >>> 2 | n << 30) ^ (n >>> 13 | n << 19) ^ (n >>> 22 | n << 10)) + (n & r ^ i & (n ^ r)) | 0, l = c, c = s, s = o, o = a + u | 0, a = i, i = r, r = n, n = u + d | 0;
	}
	e[0] = n + e[0] | 0, e[1] = r + e[1] | 0, e[2] = i + e[2] | 0, e[3] = a + e[3] | 0, e[4] = o + e[4] | 0, e[5] = s + e[5] | 0, e[6] = c + e[6] | 0, e[7] = l + e[7] | 0;
}
function ui(e, t, n, r, i, a) {
	a.set(n);
	for (let n = 0;; n += 64) {
		let r = Math.min(64, Math.max(0, t - n)), o = 0;
		for (; o + 4 <= r; o += 4) {
			let t = n + o;
			i[o >>> 2] = e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3];
		}
		for (let e = o >>> 2; e < 16; e++) i[e] = 0;
		let s = 0, c = 24;
		for (; o < r; o++, c -= 8) s |= e[n + o] << c;
		t >= n && r < 64 && (i[o >>> 2] = s | 128 << c);
		let l = t - n < 56;
		if (l && (i[15] = t * 8), li(a, i), l) break;
	}
	let o = new Uint8Array(r);
	for (let e = 0; e < r; e += 4) si(o, e, a[e >>> 2]);
	return o;
}
var di = class extends ri {
	S;
	constructor(e, t) {
		super(64, e, 8, !1);
		let n = /* @__PURE__ */ new Int32Array(8);
		n.set(t), this.S = n;
	}
	get() {
		return this.S;
	}
	_cloneInto(e) {
		return (e ||= new this.constructor()).S.set(this.S), this._cloneIntoMeta(e);
	}
	process(e, t) {
		for (let n = 0; n < 16; n++, t += 4) H[n] = e.getInt32(t, !1);
		li(this.S, H);
	}
	roundClean() {
		for (let e = 0; e < 16; e++) H[e] = 0;
	}
	destroy() {
		this.destroyed = !0, this.buffer.fill(0);
		for (let e = 0; e < 8; e++) this.S[e] = 0;
	}
}, ea = class extends di {
	constructor() {
		super(32, ai);
	}
}, ta = /* @__PURE__ */ function(e, t) {
	let n = e.outputLen;
	return ni(e, 119, (e, r) => function(e, t, n, r) {
		let i = !U, a = i ? H : /* @__PURE__ */ new Int32Array(16), o = i ? ci : /* @__PURE__ */ new Int32Array(8);
		i && (U = !0);
		try {
			return ui(e, t, n, r, a, o);
		} finally {
			for (let e = 0; e < 16; e++) a[e] = 0;
			for (let e = 0; e < 8; e++) o[e] = 0;
			i && (U = !1);
		}
	}(e, r, t, n));
}(/* @__PURE__ */ function(e, t) {
	return function(e, t, n) {
		let r = t(void 0);
		return e.outputLen = r.outputLen, e.blockLen = r.blockLen, e.canXOF = r.canXOF, e.create = (e) => t(e), n && Object.assign(e, n), Object.freeze(e);
	}((t, n) => {
		let r = e(n);
		try {
			return r.update(t).digest();
		} catch (e) {
			throw r.destroy(), e;
		}
	}, e, t);
}(() => new ea(), { oid: Uint8Array.from([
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
	1
]) }), ai), W = 97, G = 32, na = 16, K = {
	Skip: 0,
	Fingerprint: 1,
	IdList: 2
}, q = class e {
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
function J(e) {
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
function Y(e) {
	if (!Number.isSafeInteger(e) || e < 0) throw Error("varint out of range");
	if (e === 0) return new q([0]);
	let t = [];
	for (; e !== 0;) t.push(e % 128), e = Math.floor(e / 128);
	t.reverse();
	for (let e = 0; e < t.length - 1; e++) t[e] |= 128;
	return new q(t);
}
function X(e, t) {
	if (e.length < t) throw Error("parse ends prematurely");
	return e.shiftN(t);
}
var ra = class {
	buf;
	sha256;
	constructor() {
		this.buf = new Uint8Array(G), this.sha256 = async (e) => ta.create().update(e).digest();
	}
	setToZero() {
		this.buf = new Uint8Array(G);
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
		let t = new Uint8Array(G);
		t[0] = 1, this.add(t);
	}
	async getFingerprint(e) {
		let t = new q();
		return t.extend(this.buf), t.extend(Y(e)), (await this.sha256(t.unwrap())).subarray(0, na);
	}
}, ia = class {
	items;
	sealed;
	constructor() {
		this.items = [], this.sealed = !1;
	}
	insert(e, t) {
		if (this.sealed) throw Error("already sealed");
		if ((t = oa(t)).byteLength !== G) throw Error("bad id size for added item");
		this.items.push({
			timestamp: e,
			id: t
		});
	}
	seal() {
		if (this.sealed) throw Error("already sealed");
		this.sealed = !0, this.items.sort(Q);
		for (let e = 1; e < this.items.length; e++) if (Q(this.items[e - 1], this.items[e]) === 0) throw Error("duplicate item inserted");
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
		return this._checkSealed(), this._checkBounds(e, t), this._binarySearch(this.items, e, t, (e) => Q(e, n) < 0);
	}
	async fingerprint(e, t) {
		let n = new ra();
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
}, aa = class {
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
		let e = new q();
		return e.extend([W]), await this.splitRange(0, this.storage.size(), this._bound(Number.MAX_VALUE), e), this._renderOutput(e);
	}
	setInitiator() {
		this.isInitiator = !0;
	}
	async reconcile(e) {
		let t = [], n = [], r = new q(oa(e));
		this.lastTimestampIn = this.lastTimestampOut = 0;
		let i = new q();
		i.extend([W]);
		let a = function(e) {
			return X(e, 1)[0];
		}(r);
		if (a < 96 || a > 111) throw Error("invalid negentropy protocol version byte");
		if (a !== W) {
			if (this.isInitiator) throw Error("unsupported negentropy protocol version requested: " + (a - 96));
			return [
				this._renderOutput(i),
				t,
				n
			];
		}
		let o = this.storage.size(), s = this._bound(0), c = 0, l = !1;
		for (; r.length !== 0;) {
			let e = new q(), a = () => {
				l && (l = !1, e.extend(this.encodeBound(s)), e.extend(Y(K.Skip)));
			}, u = this.decodeBound(r), d = J(r), f = c, p = this.storage.findLowerBound(c, o, u);
			if (d === K.Skip) l = !0;
			else if (d === K.Fingerprint) ca(X(r, na), await this.storage.fingerprint(f, p)) === 0 ? l = !0 : (a(), await this.splitRange(f, p, u, e));
			else if (d === K.IdList) {
				let o = J(r), s = {};
				for (let e = 0; e < o; e++) {
					let e = X(r, G);
					this.isInitiator && (s[e] = e);
				}
				if (this.isInitiator) {
					l = !0, this.storage.iterate(f, p, (e) => {
						let n = e.id;
						return s[n] ? delete s[n] : this.isInitiator && t.push(this.wantUint8ArrayOutput ? n : Z(n)), !0;
					});
					for (let e of Object.values(s)) n.push(this.wantUint8ArrayOutput ? e : Z(e));
				} else {
					a();
					let t = new q(), n = 0, r = u;
					this.storage.iterate(f, p, (e, a) => this.exceededFrameSizeLimit(i.length + t.length) ? (r = e, p = a, !1) : (t.extend(e.id), n++, !0)), e.extend(this.encodeBound(r)), e.extend(Y(K.IdList)), e.extend(Y(n)), e.extend(t), i.extend(e), e = new q();
				}
			} else throw Error("unexpected mode");
			if (this.exceededFrameSizeLimit(i.length + e.length)) {
				let e = await this.storage.fingerprint(p, o);
				i.extend(this.encodeBound(this._bound(Number.MAX_VALUE))), i.extend(Y(K.Fingerprint)), i.extend(e);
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
		if (i < 32) r.extend(this.encodeBound(n)), r.extend(Y(K.IdList)), r.extend(Y(i)), this.storage.iterate(e, t, (e) => (r.extend(e.id), !0));
		else {
			let a = Math.floor(i / 16), o = i % 16, s = e;
			for (let e = 0; e < 16; e++) {
				let i = a + +(e < o), c = await this.storage.fingerprint(s, s + i), l;
				if ((s += i) === t) l = n;
				else {
					let e, t;
					this.storage.iterate(s - 1, s + 1, (n, r) => (r === s - 1 ? e = n : t = n, !0)), l = this.getMinimalBound(e, t);
				}
				r.extend(this.encodeBound(l)), r.extend(Y(K.Fingerprint)), r.extend(c);
			}
		}
	}
	_renderOutput(e) {
		let t = e.unwrap();
		return this.wantUint8ArrayOutput ? t : Z(t);
	}
	exceededFrameSizeLimit(e) {
		return this.frameSizeLimit && e > this.frameSizeLimit - 200;
	}
	decodeTimestampIn(e) {
		let t = J(e);
		return t = t === 0 ? Number.MAX_VALUE : t - 1, this.lastTimestampIn === Number.MAX_VALUE || t === Number.MAX_VALUE ? (this.lastTimestampIn = Number.MAX_VALUE, Number.MAX_VALUE) : (t += this.lastTimestampIn, this.lastTimestampIn = t, t);
	}
	decodeBound(e) {
		let t = this.decodeTimestampIn(e), n = J(e);
		if (n > G) throw Error("bound key too long");
		return {
			timestamp: t,
			id: X(e, n)
		};
	}
	encodeTimestampOut(e) {
		if (e === Number.MAX_VALUE) return this.lastTimestampOut = Number.MAX_VALUE, Y(0);
		let t = e;
		return e -= this.lastTimestampOut, this.lastTimestampOut = t, Y(e + 1);
	}
	encodeBound(e) {
		let t = new q();
		return t.extend(this.encodeTimestampOut(e.timestamp)), t.extend(Y(e.id.length)), t.extend(e.id), t;
	}
	getMinimalBound(e, t) {
		if (t.timestamp !== e.timestamp) return this._bound(t.timestamp);
		{
			let n = 0, r = t.id, i = e.id;
			for (let e = 0; e < G && r[e] === i[e]; e++) n++;
			return this._bound(t.timestamp, t.id.subarray(0, n + 1));
		}
	}
};
function oa(e) {
	return typeof e == "string" && (e = function(e) {
		if (e.startsWith("0x") && (e = e.substr(2)), e.length % 2 == 1) throw Error("odd length of hex string");
		let t = new Uint8Array(e.length / 2);
		for (let n = 0; n < t.length; n++) t[n] = parseInt(e.substr(n * 2, 2), 16);
		return t;
	}(e)), e;
}
var sa = Array(256);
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
	for (let t = 0; t < 256; t++) sa[t] = e[t >>> 4 & 15] + e[t & 15];
}
function Z(e) {
	let t = "";
	for (let n = 0, r = e.length; n < r; n++) t += sa[e[n]];
	return t;
}
function ca(e, t) {
	for (let n = 0; n < e.byteLength; n++) {
		if (e[n] < t[n]) return -1;
		if (e[n] > t[n]) return 1;
	}
	return e.byteLength > t.byteLength ? 1 : e.byteLength < t.byteLength ? -1 : 0;
}
function Q(e, t) {
	return e.timestamp === t.timestamp ? ca(e.id, t.id) : e.timestamp - t.timestamp;
}
var $ = z.extend("negentropy"), la = class extends Error {
	reason;
	constructor(e) {
		super(e), this.reason = e, this.name = "NegentropyError";
	}
};
function ua(e) {
	let t = new ia();
	for (let n of e) t.insert(n.created_at, n.id);
	return t.seal(), t;
}
function da(e, t, n, r) {
	let i = r?.id ?? rn(), o = r?.signal ? function(e) {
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
	}(r.signal) : dt;
	return D(() => {
		if (r?.signal?.aborted) return le;
		let s = new aa(e, r?.frameSizeLimit), l = !1;
		return ut(s.initiate()).pipe(function(e, t) {
			return f(function(t, n) {
				var r = null, i = 0, a = !1, o = function() {
					return a && !r && n.complete();
				};
				t.subscribe(x(n, function(t) {
					r?.unsubscribe(), w(e(t, i++)).subscribe(r = x(n, function(e) {
						return n.next(e);
					}, function() {
						r = null, o();
					}));
				}, function() {
					a = !0, o();
				}));
			});
		}((e) => t.multiplex(() => ($("Sending initial message", i, n, e), [
			"NEG-OPEN",
			i,
			n,
			e
		]), () => ($("Closing sync", i), ["NEG-CLOSE", i]), (e) => (e[0] === "NEG-MSG" || e[0] === "NEG-ERR") && e[1] === i).pipe(h((e) => {
			if (e[0] === "NEG-ERR") throw new la(e[2]);
			return e[2];
		}), function(e, t) {
			return m(t) ? E(e, t, 1) : E(e, 1);
		}(async (e) => {
			let [n, r, a] = await s.reconcile(e);
			return n === null && (l = !0), n !== null && t.next([
				"NEG-MSG",
				i,
				n
			]), {
				followUp: n,
				round: {
					have: r,
					need: a
				}
			};
		}), function(e, t) {
			return t === void 0 && (t = !1), f(function(n, r) {
				var i = 0;
				n.subscribe(x(r, function(n) {
					var a = e(n, i++);
					(a || t) && r.next(n), !a && r.complete();
				}));
			});
		}(({ followUp: e }) => e !== null, !0), h(({ round: e }) => e), function() {
			var e = [...arguments];
			return en.apply(void 0, c([], a(e)));
		}(D(() => l ? le : function(e, t) {
			var n = m(e) ? e : function() {
				return e;
			};
			return new v(function(e) {
				return e.error(n());
			});
		}(() => new la("error: negotiation completed before terminal round")))), function(e) {
			return f(function(t, n) {
				w(e).subscribe(x(n, function() {
					return n.complete();
				}, p)), !n.closed && t.subscribe(n);
			});
		}(o))), function(e) {
			return f(function(t, n) {
				try {
					t.subscribe(n);
				} finally {
					n.add(e);
				}
			});
		}(() => $("Finished sync", i)));
	}).pipe(function(e) {
		e === void 0 && (e = {});
		var t = e.connector, n = t === void 0 ? function() {
			return new se();
		} : t, r = e.resetOnError, i = r === void 0 || r, a = e.resetOnComplete, o = a === void 0 || a, s = e.resetOnRefCountZero, c = s === void 0 || s;
		return function(e) {
			var t, r, a, s = 0, l = !1, u = !1, p = function() {
				r?.unsubscribe(), r = void 0;
			}, m = function() {
				p(), t = a = void 0, l = u = !1;
			}, h = function() {
				var e = t;
				m(), e?.unsubscribe();
			};
			return f(function(e, f) {
				s++, !u && !l && p();
				var g = a ??= n();
				f.add(function() {
					--s === 0 && !u && !l && (r = O(h, c));
				}), g.subscribe(f), !t && s > 0 && (t = new d({
					next: function(e) {
						return g.next(e);
					},
					error: function(e) {
						u = !0, p(), r = O(m, i, e), g.error(e);
					},
					complete: function() {
						l = !0, p(), r = O(m, o), g.complete();
					}
				}), w(e).subscribe(t));
			})(e);
		};
	}());
}
var eo = /^[0-9a-f]{64}$/, to = 1e4, no = 4194304, ro = 256, io = 1e5;
async function ao(e, t = y) {
	let n = /* @__PURE__ */ new Map(), r;
	for (; e.isActive();) {
		let i = await t.getSearchScanChunk({
			pubkeyHex: e.owner,
			cursor: r,
			limit: 500
		});
		if (!e.isActive()) break;
		for (let t of i.items) {
			if (!oo(t, e)) continue;
			let r = t.rawEvent, i = new Set((t.fetchedRelays ?? []).map((e) => oe.normalizeExternalRelayUrl(e)).filter((e) => !!e));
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
function oo(e, t) {
	let n = e.rawEvent, r = e.rawEventVerification;
	return e.pubkeyHex === t.owner && t.kinds.includes(e.kind) && Number.isSafeInteger(e.createdAt) && e.createdAt >= 0 && e.createdAt <= t.until && r?.status === "valid" && r.ruleVersion === 1 && ae(n, e) && eo.test(n.id);
}
async function so(e, t = y) {
	return (await t.getByEventIdsForPubkey({
		pubkeyHex: e.owner,
		eventIds: e.ids
	})).filter((t) => oo(t, e)).map((t) => ({
		event: t.rawEvent,
		relayUrls: [e.relayUrl]
	}));
}
function co(e) {
	return new Promise((t) => {
		let n = null, r = new te(Math.min(35e3, e.timeoutMs), () => t(n));
		if (r.bind(e.signal), !r.reason) {
			r.schedule("first-response", r.startedAt + to, () => r.finish("timeout"));
			try {
				let t = ua(e.seed), i = new Set(e.seed.map(({ id: e }) => e)), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = (e) => {}, c = da(t, {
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
									if (typeof e != "string" || e.length > no || e.length < 2 || e.length % 2 || !/^[0-9a-f]+$/i.test(e) || ++d > ro) throw Error("Invalid Negentropy message");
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
						e.some((e) => !i.has(e)) || t.some((e) => !eo.test(e) || i.has(e)) ? r.finish("error") : (e.forEach((e) => a.add(e)), t.forEach((e) => o.add(e)), o.size > io && r.finish("error"));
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
export { so as readPostHistoryNegentropyMatchedEvents, ao as readPostHistoryNegentropySeeds, co as reconcilePostHistoryRelay };
