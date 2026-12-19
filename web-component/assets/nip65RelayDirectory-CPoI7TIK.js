import { d as e } from "./esm-D0lnBI_d.js";
import { n as t, r as n, t as r } from "./relayConfigUtils-DCjtcA7g.js";
import { n as i } from "./operation-BvvVb9hz.js";
import { i as a, r as o } from "./hostRelayRuntime-IBhotscs.js";
import { i as s, n as c } from "./query-ek3--mC4.js";
var l = 3e3, u = 3e5, d = 15e3, f = 4;
function p(t, n) {
	if (!t || typeof t != "object") return !1;
	let r = t;
	return r.kind === 10002 && r.pubkey === n && e(r.id) && typeof r.created_at == "number" && Number.isSafeInteger(r.created_at) && r.created_at >= 0 && Array.isArray(r.tags);
}
function m(e, t) {
	return {
		pubkey: e,
		status: t,
		readRelays: [],
		writeRelays: [],
		createdAt: null,
		eventId: null
	};
}
function h(e) {
	return {
		...e,
		readRelays: [...e.readRelays],
		writeRelays: [...e.writeRelays]
	};
}
function g(e) {
	let n = r.parseKind10002Tags(e.tags), i = t.sanitizeExternalRelayUrls(t.extractReadRelays(n)), a = t.sanitizeExternalRelayUrls(t.extractWriteRelays(n));
	return {
		pubkey: e.pubkey,
		status: i.length || a.length ? "found" : "empty",
		readRelays: i,
		writeRelays: a,
		createdAt: e.created_at,
		eventId: e.id
	};
}
var _ = class {
	rxNostr;
	now;
	setTimeoutFn;
	clearTimeoutFn;
	cache = /* @__PURE__ */ new Map();
	inFlight = /* @__PURE__ */ new Map();
	queue = [];
	activeLookups = 0;
	constructor(e, t = Date.now, n = (e, t) => setTimeout(e, t), r = (e) => clearTimeout(e)) {
		this.rxNostr = e, this.now = t, this.setTimeoutFn = n, this.clearTimeoutFn = r;
	}
	lookup(e, r = {}) {
		let i = t.sanitizeExternalRelayUrls(a() ? o() : n), s = t.sanitizeExternalRelayUrls([...i, ...r.discoveryRelays ?? []]), c = this.cache.get(e), l = !!c && c.expiresAt > this.now(), u = this.inFlight.get(e);
		if (u && !u.done) {
			let t = /* @__PURE__ */ new Set([
				...l ? c.searchedSources : [],
				...u.coveredSources,
				...u.pendingSources
			]);
			return s.filter((e) => !t.has(e)).forEach((e) => u.pendingSources.add(e)), this.launchPendingSources(e, u), this.forConsumer(e, u, r);
		}
		if (l) {
			let t = s.filter((e) => !c.searchedSources.has(e));
			if (t.length === 0) return Promise.resolve(r.deadlineAt !== void 0 && c.receivedAt >= r.deadlineAt ? m(e, "network-error") : h(c.entry));
			let n = this.startLookup(e, t, c);
			return this.forConsumer(e, n, r);
		}
		let d = t.sanitizeExternalRelayUrls([...s, ...c ? [...c.searchedSources] : []]), f = this.startLookup(e, d, c);
		return this.forConsumer(e, f, r);
	}
	startLookup(e, t, n) {
		let r, i = new Promise((e) => {
			r = e;
		}), a = {
			promise: i,
			pendingSources: new Set(t),
			coveredSources: /* @__PURE__ */ new Set(),
			searchedSources: new Set(n?.searchedSources ?? []),
			candidates: /* @__PURE__ */ new Map(),
			candidateListeners: /* @__PURE__ */ new Set(),
			previous: n?.entry.createdAt == null ? void 0 : {
				entry: h(n.entry),
				receivedAt: n.receivedAt
			},
			started: !1,
			activeBatches: 0,
			hadNetworkError: t.length === 0,
			completedAt: void 0,
			finish: () => {
				if (a.done) return;
				a.done = !0, a.completedAt = this.now();
				let t = this.snapshot(e, a);
				this.cache.set(e, {
					entry: h(t),
					receivedAt: t.eventId === a.previous?.entry.eventId ? a.previous.receivedAt : a.candidates.get(t.eventId)?.receivedAt ?? this.now(),
					expiresAt: this.now() + (t.status === "found" ? u : d),
					searchedSources: new Set(a.searchedSources)
				}), r(t);
			},
			done: !1
		};
		return this.inFlight.set(e, a), a.promise = this.withConcurrencySlot(async () => (a.started = !0, this.launchPendingSources(e, a), i)).finally(() => {
			this.inFlight.get(e) === a && this.inFlight.delete(e);
		}), a;
	}
	launchPendingSources(e, t) {
		if (!t.started || t.done) return;
		let n = [...t.pendingSources];
		t.pendingSources.clear(), n.length === 0 ? t.activeBatches === 0 && t.finish() : (n.forEach((e) => {
			t.coveredSources.add(e), t.searchedSources.add(e);
		}), t.activeBatches += 1, this.fetchLatest(e, n, (e, n) => {
			t.candidates.has(e.eventId) || (t.candidates.set(e.eventId, {
				entry: e,
				receivedAt: n
			}), t.candidateListeners.forEach((e) => e()));
		}).then((n) => {
			t.hadNetworkError ||= n.status === "network-error", --t.activeBatches, this.launchPendingSources(e, t);
		}));
	}
	snapshot(e, t, n = Infinity) {
		let r = t.previous && t.previous.receivedAt < n ? t.previous.entry : void 0;
		for (let { entry: e, receivedAt: i } of t.candidates.values()) i < n && this.isNewer(e, r) && (r = e);
		if (r) return h(r);
		let i = t.completedAt !== void 0 && t.completedAt < n;
		return m(e, t.hadNetworkError || !i ? "network-error" : "not-found");
	}
	forConsumer(e, t, n) {
		let r = n.deadlineAt ?? Infinity;
		return n.deadlineAt === void 0 && !n.resolveOnReadRoute ? t.promise : r <= this.now() ? Promise.resolve(this.snapshot(e, t, r)) : new Promise((a) => {
			let o = !1, s, c = {}, l, u = () => {
				o || (o = !0, l?.(), n.operation ? s?.unschedule(c) : s?.finish(), t.candidateListeners.delete(d), a(this.snapshot(e, t, r)));
			}, d = () => {
				let n = this.snapshot(e, t, r);
				if (n.readRelays.length === 0) return;
				let i = this.cache.get(e), a = i !== void 0 && i.expiresAt > this.now() && i.entry.eventId === n.eventId, o = n.eventId === null ? void 0 : t.candidates.get(n.eventId), s = o !== void 0 && o.receivedAt < r;
				(a || s) && u();
			};
			n.resolveOnReadRoute && (t.candidateListeners.add(d), d()), !o && Number.isFinite(r) && (s = n.operation ?? new i(r - this.now(), u, {
				now: this.now,
				setTimeoutFn: this.setTimeoutFn,
				clearTimeoutFn: this.clearTimeoutFn
			}), n.operation && (s.schedule(c, r, u), l = s.add(u))), t.promise.then(u);
		});
	}
	isNewer(e, t) {
		return !t || t.createdAt === null || t.eventId === null ? !0 : e.createdAt === null || e.eventId === null ? !1 : e.createdAt === t.createdAt ? e.eventId.localeCompare(t.eventId) < 0 : e.createdAt > t.createdAt;
	}
	async withConcurrencySlot(e) {
		this.activeLookups >= f ? await new Promise((e) => this.queue.push(e)) : this.activeLookups += 1;
		try {
			return await e();
		} finally {
			let e = this.queue.shift();
			e ? e() : --this.activeLookups;
		}
	}
	fetchLatest(e, t, n) {
		return t.length === 0 ? Promise.resolve(m(e, "network-error")) : new Promise((r) => {
			let i = s(), a, o, u = !1, d, f = () => {
				o?.unsubscribe?.(), o = void 0;
			}, h = (t = !1) => {
				u || (u = !0, f(), r(a || m(e, t ? "network-error" : "not-found")));
			};
			try {
				let r = c(this.rxNostr, i, { on: { relays: t } }, {
					timeoutMs: l,
					now: this.now,
					setTimeoutFn: this.setTimeoutFn,
					clearTimeoutFn: this.clearTimeoutFn,
					onEnd: (e) => {
						d = e;
					}
				}).subscribe({
					next: (t) => {
						if (u || !p(t.event, e)) return;
						let r = this.now(), i = g(t.event);
						n(i, r), this.isNewer(i, a) && (a = i);
					},
					complete: () => h(d !== void 0 && !d.complete && !a),
					error: () => h(!0)
				});
				if (u) {
					r.unsubscribe?.();
					return;
				}
				o = r, i.emit({
					authors: [e],
					kinds: [10002],
					until: Math.floor(this.now() / 1e3),
					limit: 1
				}), i.over();
			} catch {
				h(!0);
			}
		});
	}
}, v = /* @__PURE__ */ new WeakMap();
function y(e) {
	let t = v.get(e);
	return t || (t = new _(e), v.set(e, t)), t;
}
export { y as t };
