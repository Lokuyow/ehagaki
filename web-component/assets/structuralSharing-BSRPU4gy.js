import { At as e, D as t, F as n, J as r, K as i, M as a, Mt as o, U as s, V as c, Z as l, _t as u, gt as d, ht as f, it as p, kt as m, lt as h, mt as g, o as _, q as v, r as y, s as b, t as x, ut as S, wt as C, xt as w, yt as T } from "./index-client-B10c4WQM.js";
import { Dr as ee, Er as te, Ha as ne, Va as E, Xc as re, Yc as D, bs as ie, el as ae, ht as oe, ir as se, kc as O, lo as ce, sa as le } from "./App-B3jIg9zH.js";
import { a as ue } from "./postHistoryEventUtils-DDKfW0Mw.js";
import { _ as de, a as k, c as et, i as tt, n as A, p as nt, r as rt, t as it } from "./usePostHistoryCopyNevent.svelte-svoeA_vd.js";
import { n as at, t as j } from "./sensitiveContentPayloadReader-BtLZvojs.js";
function M(e, t, n = () => void 0) {
	let r = u({}), i = 0, a, o, s;
	S(() => {
		let r = e(), c = t(), l = n();
		(r !== a || c !== o || l !== s) && i++, a = r, o = c, s = l;
	}), x(() => {
		i++;
	});
	async function c(e, n) {
		if (!t() || r[e]) return null;
		let a = i;
		r[e] = !0;
		try {
			let e = await n();
			return t() && a === i ? e : null;
		} finally {
			delete r[e];
		}
	}
	return {
		isPending: (e) => !!r[e],
		broadcast: (t) => c(`broadcast:${t.eventId}`, () => A.broadcast({
			post: t,
			rxNostr: e()
		}).catch(() => ({
			success: !1,
			error: "broadcast_failed"
		}))),
		deletePost: (t) => c(`delete:${t.eventId}`, () => k.requestDeletion({
			post: t,
			rxNostr: e()
		}).catch(() => ({
			success: !1,
			error: "deletion_failed"
		}))),
		reset() {
			i++;
		}
	};
}
var ot = r("<!> <!>", 1), st = r("<p role=\"status\"> </p>"), ct = r("<!> <!> <!> <!> <!>", 1);
function N(t, r) {
	e(r, !0);
	let a = () => b(D, "$_", S), u = () => b(re, "$locale", S), [S, E] = _(), k = y(r, "readOnly", 3, !1), A = y(r, "active", 3, () => !0), j = y(r, "open", 3, !1), M = y(r, "repostPending", 3, !1), N = !1, P = () => !N && A()();
	x(() => {
		N = !0;
	});
	let F = it(), I = w(!1), L = w(!1), R = w(!1), z = w(""), B = w(!1), V = C(() => ({
		client: O.externalNostrClient,
		customUrlTemplate: O.externalNostrClientCustomUrl
	})), H = C(() => ee(p(V))), U = C(() => r.operations.isPending(`delete:${r.post.eventId}`));
	async function W() {
		if (r.onRefresh && !p(R)) {
			T(R, !0);
			try {
				await r.onRefresh();
			} finally {
				T(R, !1);
			}
		}
	}
	async function G() {
		let e = await r.operations.broadcast(r.post);
		e && P() && T(z, e.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0);
	}
	async function K() {
		let e = await r.operations.deletePost(r.post);
		e && P() && (T(z, e.success ? "" : "postHistory.deleteFailed", !0), e.success && (r.onDeleted?.(r.post.eventId, e.deletedAt ?? Date.now(), e.deletionEventId ?? ""), T(L, !1)));
	}
	let q = null, lt = () => q ??= oe({
		getShow: () => P(),
		getOwner: () => r.owner,
		getRxNostr: () => r.rxNostr,
		getRelayConfig: () => r.relayConfig
	});
	async function ut() {
		if (r.onRequestRepost) {
			r.onRequestRepost();
			return;
		}
		if (!r.onRepost || M()) return;
		let e = await r.onRepost(r.post, (e, t) => lt().prepareRepostTarget({
			targetEventId: e.id,
			authorHint: e.pubkey,
			relayHints: t,
			relationKind: "repost",
			scopeKey: "event-menu"
		}, e));
		P() && T(z, e.success ? "repost.sent" : "repost.failed", !0);
	}
	x(() => {
		F.resetState(), q?.reset();
	});
	var J = ct(), Y = g(J);
	{
		let e = (e) => {
			var t = ot(), u = g(t), f = (e) => {
				var t = v(), r = g(t);
				n(r, () => ce, (e, t) => {
					t(e, {
						class: "menu-action-button",
						get disabled() {
							return p(R);
						},
						onSelect: () => void W(),
						children: (e, t) => {
							o();
							var n = l();
							h((e) => s(n, e), [() => a()("postHistory.checkRelatedEvents")]), i(e, n);
						},
						$$slots: { default: !0 }
					});
				}), i(e, t);
			};
			c(u, (e) => {
				r.onRefresh && e(f);
			});
			var m = d(u, 2);
			{
				let e = C(() => F.copyState[r.post.eventId] === "failed"), t = C(() => !k() && !!rt(r.post)), n = C(() => r.operations.isPending(`broadcast:${r.post.eventId}`)), i = C(() => !k() && tt(r.post, r.owner)), o = C(() => p(H) ? a()("postHistory.openInExternalClient", { values: { client: p(H) } }) : a()("postHistory.openInExternalClientFallback")), s = C(() => !k() && r.onRepost && !r.post.deletedAt && ie(r.post.kind) && ue(r.post.rawEvent, r.post) ? () => void ut() : void 0), c = C(() => r.onBroadcastPointerDown ?? (() => {})), l = C(() => r.onBroadcastPost ?? (() => void G()));
				de(m, {
					order: "standard",
					get kind() {
						return r.post.kind;
					},
					get copyFailed() {
						return p(e);
					},
					get showBroadcast() {
						return p(t);
					},
					get broadcastSending() {
						return p(n);
					},
					get showDelete() {
						return p(i);
					},
					showDeleteSeparator: !0,
					get deletionSending() {
						return p(U);
					},
					onCopyPointerDown: (e) => {
						T(B, !0), F.captureCopyPointerPosition(r.post, e);
					},
					onCopyNevent: (e) => {
						T(B, !0), F.handleCopyNevent(r.post, e);
					},
					get externalClientLabel() {
						return p(o);
					},
					onOpenExternalClient: () => {
						let e = te(r.post, p(V), ae.value);
						e && window.open(e, "_blank", "noopener,noreferrer");
					},
					onShowRawJson: () => T(I, !0),
					get onRepost() {
						return p(s);
					},
					get repostPending() {
						return M();
					},
					get onBroadcastPointerDown() {
						return p(c);
					},
					get onBroadcastPost() {
						return p(l);
					},
					onOpenDeleteConfirm: () => {
						r.onDelete ? r.onDelete() : T(L, !0);
					}
				});
			}
			i(e, t);
		}, t = C(() => r.triggerLabel ?? a()("common.showActions")), f = C(() => se(r.post.postedAt, u()));
		nt(Y, {
			get open() {
				return j();
			},
			get onOpenChange() {
				return r.onOpenChange;
			},
			lazy: !0,
			restoreFocusOnClose: !0,
			get triggerAriaLabel() {
				return p(t);
			},
			get timestamp() {
				return p(f);
			},
			items: e,
			$$slots: { items: !0 }
		});
	}
	var X = d(Y, 2), Z = (e) => {
		et(e, {
			open: !0,
			get rawEvent() {
				return r.post.rawEvent;
			},
			onOpenChange: (e) => T(I, e, !0),
			loadPayloadEvent: (e, t) => at({
				structure: e,
				signal: t,
				rxNostr: r.rxNostr,
				relayConfig: r.relayConfig,
				relayHints: r.post.relayHints
			})
		});
	};
	c(X, (e) => {
		p(I) && e(Z);
	});
	var Q = d(X, 2), dt = (e) => {
		{
			let t = C(() => a()("postHistory.deleteRequestTitle")), n = C(() => a()("postHistory.deleteRequestDescription")), r = C(() => a()("postHistory.deleteConfirm")), i = C(() => a()("postHistory.deleteCancel"));
			le(e, {
				open: !0,
				onOpenChange: (e) => T(L, e, !0),
				get title() {
					return p(t);
				},
				get description() {
					return p(n);
				},
				get confirmLabel() {
					return p(r);
				},
				get cancelLabel() {
					return p(i);
				},
				get confirmDisabled() {
					return p(U);
				},
				preventCloseWhileConfirming: !0,
				closeOnConfirm: !1,
				onConfirm: K
			});
		}
	};
	c(Q, (e) => {
		p(L) && e(dt);
	});
	var $ = d(Q, 2), en = (e) => {
		var t = st(), n = f(t, !0);
		h((e) => s(n, e), [() => a()(p(z))]), i(e, t);
	};
	c($, (e) => {
		p(z) && e(en);
	});
	var tn = d($, 2), nn = (e) => {
		ne(e, {
			get show() {
				return F.showCopyFloatingMessage;
			},
			get x() {
				return F.copyFloatingMessageX;
			},
			get y() {
				return F.copyFloatingMessageY;
			},
			children: (e, t) => {
				o();
				var n = l();
				h((e) => s(n, e), [() => a()("postHistory.copied")]), i(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	c(tn, (e) => {
		p(B) && e(nn);
	}), i(t, J), m(), E();
}
var P = r("<span class=\"post-history-thread-toggle-spinner post-history-thread-action-spinner svelte-cenxtw\" aria-hidden=\"true\"></span>"), F = r("<span class=\"post-history-thread-toggle-icon-wrapper svelte-cenxtw\" aria-hidden=\"true\"><span></span></span>"), I = r("<!> <span class=\"post-history-thread-toggle-label\"> </span>", 1), L = {
	hash: "svelte-cenxtw",
	code: "button.post-history-thread-toggle-button {position:relative;justify-self:start;width:auto;padding:0 8px;gap:4px;white-space:nowrap;height:28px;min-height:28px;background:inherit;color:var(--btn-post-preview-action);}.post-history-thread-toggle-button.selected {--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));color:var(--text-light);}\n\n    @media (hover: hover) and (pointer: fine) {.post-history-thread-toggle-button.selected:hover:not(:disabled) {background-color:light-dark(\n                color-mix(in srgb, var(--dialog-bg), black 20%),\n                color-mix(in srgb, var(--dialog-bg), white 30%)\n            );color:light-dark(\n                color-mix(in srgb, var(--text), black 20%),\n                color-mix(in srgb, var(--text), white 30%)\n            );}\n    }.post-history-thread-toggle-icon-wrapper.svelte-cenxtw {position:relative;display:inline-flex;align-items:center;justify-content:center;flex:0 0 22px;}.post-history-thread-toggle-icon.svelte-cenxtw {--icon-size: 24px;--svg: currentColor;}.post-history-thread-toggle-icon-arrow-top-right.svelte-cenxtw {mask-image:var(--ehagaki-icon-6172726f775f746f705f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-thread-toggle-icon-collapse.svelte-cenxtw {--icon-size: 28px;mask-image:var(--ehagaki-icon-636f6c6c617073655f636f6e74656e745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-thread-toggle-spinner.svelte-cenxtw {width:22px;height:22px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;\n        animation: svelte-cenxtw-post-history-thread-toggle-spinner 0.8s linear infinite;}\n\n    @media (prefers-reduced-motion: reduce) {.post-history-thread-toggle-spinner.svelte-cenxtw {\n            animation: none;}\n    }\n\n    @keyframes svelte-cenxtw-post-history-thread-toggle-spinner {\n        to {\n            rotate: 360deg;\n        }\n    }"
};
function R(n, r) {
	e(r, !0), a(n, L);
	let o = () => b(D, "$_", l), [l, u] = _(), v = y(r, "loading", 3, !1), x = C(() => o()(r.expanded ? "postHistory.hideReplyTarget" : "postHistory.showReplyTarget"));
	{
		let e = C(() => v() ? "post-history-thread-toggle-button is-loading" : "post-history-thread-toggle-button");
		E(n, {
			type: "button",
			get className() {
				return p(e);
			},
			get ariaLabel() {
				return p(x);
			},
			get title() {
				return p(x);
			},
			get "aria-expanded"() {
				return r.expanded;
			},
			get "aria-controls"() {
				return r.controls;
			},
			contentLayout: "iconText",
			shape: "rounded",
			get selected() {
				return r.expanded;
			},
			get disabled() {
				return v();
			},
			get onClick() {
				return r.onClick;
			},
			children: (e, n) => {
				var a = I(), l = g(a), u = (e) => {
					var t = P();
					i(e, t);
				}, p = (e) => {
					var n = F(), a = f(n);
					h(() => t(a, 1, `post-history-thread-toggle-icon ${r.expanded ? "post-history-thread-toggle-icon-collapse" : "post-history-thread-toggle-icon-arrow-top-right"} svg-icon`, "svelte-cenxtw")), i(e, n);
				};
				c(l, (e) => {
					v() ? e(u) : e(p, -1);
				});
				var m = d(l, 2), _ = f(m, !0);
				h((e) => s(_, e), [() => o()("postHistory.replyTargetLabel")]), i(e, a);
			},
			$$slots: { default: !0 }
		});
	}
	m(), u();
}
function z(e) {
	let t = /* @__PURE__ */ new Map();
	for (let { eventId: n, emojiUrls: r } of e) for (let e of r) {
		let r = t.get(e);
		r ? r.push(n) : t.set(e, [n]);
	}
	return t;
}
function B(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of t) for (let t of e.get(r) ?? []) n.add(t);
	return n;
}
function V() {
	let e = /* @__PURE__ */ new WeakMap();
	return {
		get: function(t, n, r = []) {
			if (!t) return;
			let i = r.join("\n"), a = e.get(t);
			if (a && a.ownerPubkey === n.ownerPubkey && a.rxNostr === n.rxNostr && a.relayConfig === n.relayConfig && a.relayKey === i) return a.loader;
			let o = j({
				ownerPubkey: n.ownerPubkey,
				structure: t,
				rxNostr: n.rxNostr,
				relayConfig: n.relayConfig,
				...r.length ? { relayHints: [...r] } : {}
			});
			return e.set(t, {
				ownerPubkey: n.ownerPubkey,
				rxNostr: n.rxNostr,
				relayConfig: n.relayConfig,
				relayKey: i,
				loader: o
			}), o;
		},
		clear: function() {
			e = /* @__PURE__ */ new WeakMap();
		}
	};
}
function H(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function U(e, t) {
	let n = e.length === t.length, r = !1, i = t.map((t, i) => {
		let a = G(e[i], t);
		return n &&= a === e[i], r ||= a !== t, a;
	});
	return n ? e : r ? i : t;
}
function W(e, t) {
	let n = Object.keys(t), r = Object.keys(e).length === n.length, i = !1, a = {};
	for (let o of n) {
		let n = G(e[o], t[o]);
		a[o] = n, r &&= n === e[o] && Object.hasOwn(e, o), i ||= n !== t[o];
	}
	return r ? e : i ? a : t;
}
function G(e, t) {
	return Object.is(e, t) ? e : Array.isArray(e) && Array.isArray(t) ? U(e, t) : H(e) && H(t) ? W(e, t) : t;
}
function K(e, t) {
	return e === void 0 ? t : G(e, t);
}
export { R as a, B as i, V as n, N as o, z as r, M as s, K as t };
