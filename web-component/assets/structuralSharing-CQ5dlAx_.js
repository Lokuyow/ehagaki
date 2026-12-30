import { Et as f, F as it, H, J, M as i, Ot as a, Pt as o, Q, Rt as c, St as l, Vt as u, W, Y as e, at as p, bt as m, k, mt as g, o as _, pt as v, q, r as b, s, t as S, vt as C, xt as w, zt as T } from "./index-client-w1jwvPgF.js";
import { Fc as E, Ja as D, Nr as O, Pr as ee, Ts as te, Ya as ne, gt as re, lr as ie, ma as ae, mo as oe, nl as se, ol as h, tl as A } from "./App-BWe8HNPG.js";
import { a as ce } from "./postHistoryEventUtils-CwZ99Mmh.js";
import { _ as le, a as j, i as ue, n as M, p as de, r as et, s as tt, t as nt } from "./usePostHistoryCopyNevent.svelte-CvngMxDh.js";
import { n as rt, t as N } from "./sensitiveContentPayloadReader-Ntk-YX1P.js";
function t(e, t, n = () => void 0) {
	let r = l({}), i = 0, a, o, Q;
	g(() => {
		let r = e(), c = t(), l = n();
		(r !== a || c !== o || l !== Q) && i++, a = r, o = c, Q = l;
	}), S(() => {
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
		broadcast: (t) => c(`broadcast:${t.eventId}`, () => M.broadcast({
			post: t,
			rxNostr: e()
		}).catch(() => ({
			success: !1,
			error: "broadcast_failed"
		}))),
		deletePost: (t) => c(`delete:${t.eventId}`, () => j.requestDeletion({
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
var P = e("<!> <!>", 1), F = e("<p role=\"status\"> </p>"), I = e("<!> <!> <!> <!> <!>", 1);
function n(e, t) {
	T(t, !0);
	let n = () => s(A, "$_", r), [r, i] = _(), l = b(t, "readOnly", 3, !1), k = b(t, "active", 3, () => !0), g = b(t, "open", 3, !1), D = b(t, "repostPending", 3, !1), j = !1, M = () => !j && k()();
	S(() => {
		j = !0;
	});
	let N = nt(), R = a(!1), z = a(!1), B = a(!1), L = a(""), U = a(!1), d = o(() => ({
		client: E.externalNostrClient,
		customUrlTemplate: E.externalNostrClientCustomUrl
	})), G = o(() => ee(p(d))), K = o(() => t.operations.isPending(`delete:${t.post.eventId}`));
	async function y() {
		if (t.onRefresh && !p(B)) {
			f(B, !0);
			try {
				await t.onRefresh();
			} finally {
				f(B, !1);
			}
		}
	}
	async function at() {
		let e = await t.operations.broadcast(t.post);
		e && M() && f(L, e.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0);
	}
	async function ot() {
		let e = await t.operations.deletePost(t.post);
		e && M() && (f(L, e.success ? "" : "postHistory.deleteFailed", !0), e.success && (t.onDeleted?.(t.post.eventId, e.deletedAt ?? Date.now(), e.deletionEventId ?? ""), f(z, !1)));
	}
	let V = null;
	async function st() {
		if (t.onRequestRepost) {
			t.onRequestRepost();
			return;
		}
		if (!t.onRepost || D()) return;
		let e = await t.onRepost(t.post, (e, n) => (V ??= re({
			getShow: () => M(),
			getOwner: () => t.owner,
			getRxNostr: () => t.rxNostr,
			getRelayConfig: () => t.relayConfig
		})).prepareRepostTarget({
			targetEventId: e.id,
			authorHint: e.pubkey,
			relayHints: n,
			relationKind: "repost",
			scopeKey: "event-menu"
		}, e));
		M() && f(L, e.success ? "repost.sent" : "repost.failed", !0);
	}
	S(() => {
		N.resetState(), V?.reset();
	});
	var Y = I(), X = C(Y);
	{
		let e = (e) => {
			var r = P(), i = C(r), a = (e) => {
				var t = J(), r = C(t);
				it(r, () => oe, (e, t) => {
					t(e, {
						class: "menu-action-button",
						get disabled() {
							return p(B);
						},
						onSelect: () => void y(),
						children: (e, t) => {
							u();
							var r = Q();
							v((e) => W(r, e), [() => n()("postHistory.checkRelatedEvents")]), q(e, r);
						},
						$$slots: { default: !0 }
					});
				}), q(e, t);
			};
			H(i, (e) => {
				t.onRefresh && e(a);
			});
			var c = w(i, 2);
			{
				let e = o(() => N.copyState[t.post.eventId] === "failed"), r = o(() => !l() && !!et(t.post)), i = o(() => t.operations.isPending(`broadcast:${t.post.eventId}`)), a = o(() => !l() && ue(t.post, t.owner)), Q = o(() => p(G) ? n()("postHistory.openInExternalClient", { values: { client: p(G) } }) : n()("postHistory.openInExternalClientFallback")), u = o(() => !l() && t.onRepost && !t.post.deletedAt && te(t.post.kind) && ce(t.post.rawEvent, t.post) ? () => void st() : void 0), W = o(() => t.onBroadcastPointerDown ?? (() => {})), m = o(() => t.onBroadcastPost ?? (() => void at()));
				le(c, {
					order: "standard",
					get kind() {
						return t.post.kind;
					},
					get copyFailed() {
						return p(e);
					},
					get showBroadcast() {
						return p(r);
					},
					get broadcastSending() {
						return p(i);
					},
					get showDelete() {
						return p(a);
					},
					showDeleteSeparator: !0,
					get deletionSending() {
						return p(K);
					},
					onCopyPointerDown: (e) => {
						f(U, !0), N.captureCopyPointerPosition(t.post, e);
					},
					onCopyNevent: (e) => {
						f(U, !0), N.handleCopyNevent(t.post, e);
					},
					get externalClientLabel() {
						return p(Q);
					},
					onOpenExternalClient: () => {
						let e = O(t.post, p(d), h.value);
						e && window.open(e, "_blank", "noopener,noreferrer");
					},
					onShowRawJson: () => f(R, !0),
					get onRepost() {
						return p(u);
					},
					get repostPending() {
						return D();
					},
					get onBroadcastPointerDown() {
						return p(W);
					},
					get onBroadcastPost() {
						return p(m);
					},
					onOpenDeleteConfirm: () => {
						t.onDelete ? t.onDelete() : f(z, !0);
					}
				});
			}
			q(e, r);
		}, i = o(() => t.triggerLabel ?? n()("common.showActions")), a = o(() => ie(t.post.postedAt, s(se, "$locale", r)));
		de(X, {
			get open() {
				return g();
			},
			get onOpenChange() {
				return t.onOpenChange;
			},
			lazy: !0,
			restoreFocusOnClose: !0,
			get triggerAriaLabel() {
				return p(i);
			},
			get timestamp() {
				return p(a);
			},
			items: e,
			$$slots: { items: !0 }
		});
	}
	var Z = w(X, 2), ct = (e) => {
		tt(e, {
			open: !0,
			get rawEvent() {
				return t.post.rawEvent;
			},
			onOpenChange: (e) => f(R, e, !0),
			loadPayloadEvent: (e, n) => rt({
				structure: e,
				signal: n,
				rxNostr: t.rxNostr,
				relayConfig: t.relayConfig,
				relayHints: t.post.relayHints
			})
		});
	};
	H(Z, (e) => {
		p(R) && e(ct);
	});
	var x = w(Z, 2), lt = (e) => {
		{
			let t = o(() => n()("postHistory.deleteRequestTitle")), r = o(() => n()("postHistory.deleteRequestDescription")), i = o(() => n()("postHistory.deleteConfirm")), a = o(() => n()("postHistory.deleteCancel"));
			ae(e, {
				open: !0,
				onOpenChange: (e) => f(z, e, !0),
				get title() {
					return p(t);
				},
				get description() {
					return p(r);
				},
				get confirmLabel() {
					return p(i);
				},
				get cancelLabel() {
					return p(a);
				},
				get confirmDisabled() {
					return p(K);
				},
				preventCloseWhileConfirming: !0,
				closeOnConfirm: !1,
				onConfirm: ot
			});
		}
	};
	H(x, (e) => {
		p(z) && e(lt);
	});
	var $ = w(x, 2), ut = (e) => {
		var t = F(), r = m(t, !0);
		v((e) => W(r, e), [() => n()(p(L))]), q(e, t);
	};
	H($, (e) => {
		p(L) && e(ut);
	});
	var dt = w($, 2), en = (e) => {
		ne(e, {
			get show() {
				return N.showCopyFloatingMessage;
			},
			get x() {
				return N.copyFloatingMessageX;
			},
			get y() {
				return N.copyFloatingMessageY;
			},
			children: (e, t) => {
				u();
				var r = Q();
				v((e) => W(r, e), [() => n()("postHistory.copied")]), q(e, r);
			},
			$$slots: { default: !0 }
		});
	};
	H(dt, (e) => {
		p(U) && e(en);
	}), q(e, Y), c(), i();
}
var R = e("<span class=\"post-history-thread-toggle-spinner post-history-thread-action-spinner svelte-cenxtw\" aria-hidden=\"true\"></span>"), z = e("<span class=\"post-history-thread-toggle-icon-wrapper svelte-cenxtw\" aria-hidden=\"true\"><span></span></span>"), B = {
	hash: "svelte-cenxtw",
	code: "button.post-history-thread-toggle-button {position:relative;justify-self:start;width:36px;min-width:36px;padding:0;box-sizing:border-box;white-space:nowrap;height:32px;min-height:32px;--btn-bg: transparent;--button-selected-bg: color-mix(in srgb, var(--dialog-bg), var(--border-hr) 28%);--button-hover-bg: var(--btn-hover-bg);--button-selected-hover-bg: var(--btn-hover-bg);background-color:transparent;border:none;color:var(--btn-post-preview-action);}button.post-history-thread-toggle-button.selected {background-color:color-mix(in srgb, var(--dialog-bg), var(--border-hr) 28%);color:var(--text-light);}\n\n    @media (hover: hover) and (pointer: fine) {button.post-history-thread-toggle-button:hover:not(:disabled) {background-color:var(--btn-hover-bg);color:var(--text);}button.post-history-thread-toggle-button.selected:hover:not(:disabled) {background-color:var(--btn-hover-bg);color:var(--text);}\n    }.post-history-thread-toggle-icon-wrapper.svelte-cenxtw {position:relative;display:inline-flex;align-items:center;justify-content:center;flex:0 0 20px;}.post-history-thread-toggle-icon.svelte-cenxtw {--icon-size: 20px;--svg: currentColor;}.post-history-thread-toggle-icon-arrow-top-right.svelte-cenxtw {mask-image:var(--ehagaki-icon-6172726f775f746f705f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-thread-toggle-icon-collapse.svelte-cenxtw {--icon-size: 22px;mask-image:var(--ehagaki-icon-636f6c6c617073655f636f6e74656e745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-thread-toggle-spinner.svelte-cenxtw {width:18px;height:18px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;\n        animation: svelte-cenxtw-post-history-thread-toggle-spinner 0.8s linear infinite;}\n\n    @media (prefers-reduced-motion: reduce) {.post-history-thread-toggle-spinner.svelte-cenxtw {\n            animation: none;}\n    }\n\n    @keyframes svelte-cenxtw-post-history-thread-toggle-spinner {\n        to {\n            rotate: 360deg;\n        }\n    }"
};
function r(e, t) {
	T(t, !0), i(e, B);
	let [n, r] = _(), a = b(t, "loading", 3, !1), Q = o(() => s(A, "$_", n)(t.expanded ? "postHistory.hideReplyTarget" : "postHistory.showReplyTarget"));
	{
		let n = o(() => a() ? "post-history-thread-toggle-button is-loading" : "post-history-thread-toggle-button");
		D(e, {
			type: "button",
			get className() {
				return p(n);
			},
			get ariaLabel() {
				return p(Q);
			},
			get title() {
				return p(Q);
			},
			get "aria-expanded"() {
				return t.expanded;
			},
			get "aria-controls"() {
				return t.controls;
			},
			contentLayout: "icon",
			shape: "rounded",
			get selected() {
				return t.expanded;
			},
			get disabled() {
				return a();
			},
			get onClick() {
				return t.onClick;
			},
			children: (e, n) => {
				var r = J(), i = C(r), o = (e) => {
					var t = R();
					q(e, t);
				}, Q = (e) => {
					var n = z(), r = m(n);
					v(() => k(r, 1, `post-history-thread-toggle-icon ${t.expanded ? "post-history-thread-toggle-icon-collapse" : "post-history-thread-toggle-icon-arrow-top-right"} svg-icon`, "svelte-cenxtw")), q(e, n);
				};
				H(i, (e) => {
					a() ? e(o) : e(Q, -1);
				}), q(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	c(), r();
}
function L(e) {
	let t = /* @__PURE__ */ new Map();
	for (let { eventId: n, emojiUrls: r } of e) for (let e of r) {
		let r = t.get(e);
		r ? r.push(n) : t.set(e, [n]);
	}
	return t;
}
function U(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of t) for (let t of e.get(r) ?? []) n.add(t);
	return n;
}
function d() {
	let e = /* @__PURE__ */ new WeakMap();
	return {
		get: function(t, n, r = []) {
			if (!t) return;
			let i = r.join("\n"), a = e.get(t);
			if (a && a.ownerPubkey === n.ownerPubkey && a.rxNostr === n.rxNostr && a.relayConfig === n.relayConfig && a.relayKey === i) return a.loader;
			let o = N({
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
function G(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function K(e, t) {
	return Object.is(e, t) ? e : Array.isArray(e) && Array.isArray(t) ? function(e, t) {
		let n = e.length === t.length, r = !1, i = t.map((t, i) => {
			let a = K(e[i], t);
			return n &&= a === e[i], r ||= a !== t, a;
		});
		return n ? e : r ? i : t;
	}(e, t) : G(e) && G(t) ? function(e, t) {
		let n = Object.keys(t), r = Object.keys(e).length === n.length, i = !1, a = {};
		for (let o of n) {
			let n = K(e[o], t[o]);
			a[o] = n, r &&= n === e[o] && Object.hasOwn(e, o), i ||= n !== t[o];
		}
		return r ? e : i ? a : t;
	}(e, t) : t;
}
function y(e, t) {
	return e === void 0 ? t : K(e, t);
}
export { r as a, U as i, d as n, n as o, L as r, t as s, y as t };
