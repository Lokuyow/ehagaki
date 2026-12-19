import { At as e, D as t, E as n, F as r, Ft as i, I as a, J as o, K as s, Lt as c, M as l, U as u, V as d, Z as f, _t as p, gt as m, ht as h, it as g, kt as _, lt as v, mt as y, o as b, q as x, r as S, s as C, t as w, ut as T, wt as E, xt as D, yt as O } from "./index-client-BT0G1IZp.js";
import { a as ee } from "./postHistoryEventUtils-CRavKef0.js";
import { Y as k, Z as A } from "./create-id-CKC7oW-9.js";
import { g as j } from "./postHistoryRepository-Copm-rT-.js";
import { t as M } from "./appUtils-qT-VilDm.js";
import { a as N, i as P, n as te, s as F } from "./postHistoryExternalClient-DEdUJWmh.js";
import { n as I, t as L } from "./Button-9_UETx-2.js";
import { q as ne, s as re } from "./usePostHistoryEmojiState.svelte-CdBHIt6W.js";
import { a as R, i as z } from "./menu-trigger-BgY7PQh0.js";
import { a as B } from "./clipboardUtils-kYAPKACk.js";
import { t as V } from "./appAssetUrl-ZSflQC3N.js";
import { Et as ie, mt as ae } from "./App-CJLvP9Ut.js";
import { h as H, i as U, n as oe, p as se, r as ce, s as le, t as W } from "./postBroadcastService-IXEiSYpB.js";
import { n as ue, t as G } from "./sensitiveContentPayloadReader-CEIsl-mw.js";
function K(e, t, n = () => void 0) {
	let r = p({}), i = 0, a, o, s;
	T(() => {
		let r = e(), c = t(), l = n();
		(r !== a || c !== o || l !== s) && i++, a = r, o = c, s = l;
	}), w(() => {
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
		broadcast: (t) => c(`broadcast:${t.eventId}`, () => W.broadcast({
			post: t,
			rxNostr: e()
		}).catch(() => ({
			success: !1,
			error: "broadcast_failed"
		}))),
		deletePost: (t) => c(`delete:${t.eventId}`, () => U.requestDeletion({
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
function de() {
	let e = 0, t = /* @__PURE__ */ new Set(), n = D(p({})), r = D(!1), i = D(0), a = D(0), o, s = D(void 0);
	function c(e) {
		return N(e, ie.value);
	}
	function l() {
		o &&= (clearTimeout(o), void 0), O(r, !1), O(s, void 0);
	}
	function u(e, t) {
		O(s, {
			eventId: e.eventId,
			...M(t.clientX, t.clientY)
		}, !0);
	}
	function d(e, t) {
		if (g(s)?.eventId === e.eventId) return {
			x: g(s).x,
			y: g(s).y
		};
		let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
		return M(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
	}
	function f(e, t) {
		o && clearTimeout(o), O(i, e, !0), O(a, t, !0), O(r, !0), o = setTimeout(() => {
			O(r, !1), o = void 0;
		}, 1800);
	}
	async function m(r, i) {
		let a = e, o = d(r, i), s = c(r), l = s ? await B(s, "nevent", navigator, window) : !1;
		if (a !== e) return;
		if (l) {
			O(n, {
				...g(n),
				[r.eventId]: void 0
			}, !0), f(o.x, o.y);
			return;
		}
		O(n, {
			...g(n),
			[r.eventId]: "failed"
		}, !0);
		let u = setTimeout(() => {
			t.delete(u), a === e && O(n, {
				...g(n),
				[r.eventId]: void 0
			}, !0);
		}, 1800);
		t.add(u);
	}
	function h() {
		e++, t.forEach(clearTimeout), t.clear(), O(n, {}, !0), l();
	}
	return {
		get copyState() {
			return g(n);
		},
		get showCopyFloatingMessage() {
			return g(r);
		},
		get copyFloatingMessageX() {
			return g(i);
		},
		get copyFloatingMessageY() {
			return g(a);
		},
		captureCopyPointerPosition: u,
		hideCopyFloatingMessage: l,
		handleCopyNevent: m,
		resetState: h
	};
}
var q = o("<div class=\"copy-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), J = o("<div class=\"raw-json-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), Y = o("<!> <!>", 1), fe = o("<div class=\"open-in-new-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), pe = o("<div class=\"broadcast-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), X = o("<div class=\"trash-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), me = o("<!> <!> <!> <!> <!>", 1), he = {
	hash: "svelte-8tu42h",
	code: ".open-in-new-icon {mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function ge(t, i) {
	e(i, !0), l(t, he);
	let o = () => C(k, "$_", f), [f, p] = b(), g = (e) => {
		var t = x(), a = y(t);
		r(a, () => R, (e, t) => {
			t(e, {
				class: "menu-action-button",
				get onpointerdown() {
					return i.onCopyPointerDown;
				},
				get onSelect() {
					return i.onCopyNevent;
				},
				children: (e, t) => {
					var r = q(), a = y(r);
					let c;
					var l = m(a, 2), d = h(l, !0);
					v((e, t) => {
						c = n(a, "", c, { "mask-image": e }), u(d, t);
					}, [() => `url("${V("icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => i.copyFailed ? o()("postHistory.copyFailed") : o()("postHistory.copyNevent")]), s(e, r);
				},
				$$slots: { default: !0 }
			});
		}), s(e, t);
	}, w = (e) => {
		var t = Y(), a = y(t), c = (e) => {
			H(e, {
				get pending() {
					return ee();
				},
				get onSelect() {
					return O();
				}
			});
		};
		d(a, (e) => {
			O() && e(c);
		});
		var l = m(a, 2);
		r(l, () => R, (e, t) => {
			t(e, {
				class: "menu-action-button",
				onSelect: () => i.onShowRawJson(),
				children: (e, t) => {
					var r = J(), i = y(r);
					let a;
					var c = m(i, 2), l = h(c, !0);
					v((e, t) => {
						a = n(i, "", a, { "mask-image": e }), u(l, t);
					}, [() => `url("${V("icons/data_object_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => o()("postHistory.rawJson")]), s(e, r);
				},
				$$slots: { default: !0 }
			});
		}), s(e, t);
	}, T = S(i, "externalClientLabel", 3, void 0), E = S(i, "onOpenExternalClient", 3, void 0), D = S(i, "afterExternalClient", 3, void 0), O = S(i, "onRepost", 3, void 0), ee = S(i, "repostPending", 3, !1);
	var A = me(), j = y(A), M = (e) => {
		var t = Y(), n = y(t);
		r(n, () => R, (e, t) => {
			t(e, {
				class: "menu-action-button",
				get onSelect() {
					return E();
				},
				children: (e, t) => {
					var n = fe(), r = m(y(n), 2), i = h(r, !0);
					v(() => u(i, T())), s(e, n);
				},
				$$slots: { default: !0 }
			});
		});
		var i = m(n, 2);
		r(i, () => z, (e, t) => {
			t(e, { class: "post-history-menu-separator" });
		}), s(e, t);
	};
	d(j, (e) => {
		T() && E() && e(M);
	});
	var N = m(j, 2);
	a(N, () => D() ?? c);
	var P = m(N, 2), te = (e) => {
		var t = Y(), n = y(t);
		w(n);
		var r = m(n, 2);
		g(r), s(e, t);
	}, F = (e) => {
		var t = Y(), n = y(t);
		g(n);
		var r = m(n, 2);
		w(r), s(e, t);
	};
	d(P, (e) => {
		i.order === "raw-json-first" ? e(te) : e(F, -1);
	});
	var I = m(P, 2), L = (e) => {
		var t = x(), a = y(t);
		r(a, () => R, (e, t) => {
			t(e, {
				class: "menu-action-button",
				get disabled() {
					return i.broadcastSending;
				},
				get onpointerdown() {
					return i.onBroadcastPointerDown;
				},
				get onSelect() {
					return i.onBroadcastPost;
				},
				children: (e, t) => {
					var r = pe(), i = y(r);
					let a;
					var c = m(i, 2), l = h(c, !0);
					v((e, t) => {
						a = n(i, "", a, { "mask-image": e }), u(l, t);
					}, [() => `url("${V("icons/cell_tower_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => o()("postHistory.broadcast")]), s(e, r);
				},
				$$slots: { default: !0 }
			});
		}), s(e, t);
	};
	d(I, (e) => {
		i.showBroadcast && e(L);
	});
	var ne = m(I, 2), re = (e) => {
		var t = Y(), a = y(t), c = (e) => {
			var t = x(), n = y(t);
			r(n, () => z, (e, t) => {
				t(e, { class: "post-history-menu-separator" });
			}), s(e, t);
		};
		d(a, (e) => {
			i.showDeleteSeparator && e(c);
		});
		var l = m(a, 2);
		r(l, () => R, (e, t) => {
			t(e, {
				class: "menu-action-button menu-action-button-danger",
				get disabled() {
					return i.deletionSending;
				},
				onSelect: () => i.onOpenDeleteConfirm(),
				children: (e, t) => {
					var r = X(), a = y(r);
					let c;
					var l = m(a, 2), d = h(l, !0);
					v((e, t) => {
						c = n(a, "", c, { "mask-image": e }), u(d, t);
					}, [() => `url("${V("icons/delete_forever_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => i.deletionSending ? o()("postHistory.deleteSending") : o()("postHistory.delete")]), s(e, r);
				},
				$$slots: { default: !0 }
			});
		}), s(e, t);
	};
	d(ne, (e) => {
		i.showDelete && e(re);
	}), s(t, A), _(), p();
}
var _e = o("<!> <!>", 1), ve = o("<p role=\"status\"> </p>"), ye = o("<!> <!> <!> <!> <!>", 1);
function Z(t, n) {
	e(n, !0);
	let a = () => C(k, "$_", c), o = () => C(A, "$locale", c), [c, l] = b(), p = S(n, "readOnly", 3, !1), T = S(n, "active", 3, () => !0), M = S(n, "open", 3, !1), N = S(n, "repostPending", 3, !1), L = !1, z = () => !L && T()();
	w(() => {
		L = !0;
	});
	let B = de(), V = D(!1), H = D(!1), U = D(!1), W = D(""), G = D(!1), K = E(() => ({
		client: F.externalNostrClient,
		customUrlTemplate: F.externalNostrClientCustomUrl
	})), q = E(() => P(g(K))), J = E(() => n.operations.isPending(`delete:${n.post.eventId}`));
	async function Y() {
		if (n.onRefresh && !g(U)) {
			O(U, !0);
			try {
				await n.onRefresh();
			} finally {
				O(U, !1);
			}
		}
	}
	async function fe() {
		let e = await n.operations.broadcast(n.post);
		e && z() && O(W, e.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0);
	}
	async function pe() {
		let e = await n.operations.deletePost(n.post);
		e && z() && (O(W, e.success ? "" : "postHistory.deleteFailed", !0), e.success && (n.onDeleted?.(n.post.eventId, e.deletedAt ?? Date.now(), e.deletionEventId ?? ""), O(H, !1)));
	}
	let X = null, me = () => X ??= re({
		getShow: () => z(),
		getOwner: () => n.owner,
		getRxNostr: () => n.rxNostr,
		getRelayConfig: () => n.relayConfig
	});
	async function he() {
		if (n.onRequestRepost) {
			n.onRequestRepost();
			return;
		}
		if (!n.onRepost || N()) return;
		let e = await n.onRepost(n.post, (e, t) => me().prepareRepostTarget({
			targetEventId: e.id,
			authorHint: e.pubkey,
			relayHints: t,
			relationKind: "repost",
			scopeKey: "event-menu"
		}, e));
		z() && O(W, e.success ? "repost.sent" : "repost.failed", !0);
	}
	w(() => {
		B.resetState(), X?.reset();
	});
	var Z = ye(), Q = y(Z);
	{
		let e = (e) => {
			var t = _e(), o = y(t), c = (e) => {
				var t = x(), n = y(t);
				r(n, () => R, (e, t) => {
					t(e, {
						class: "menu-action-button",
						get disabled() {
							return g(U);
						},
						onSelect: () => void Y(),
						children: (e, t) => {
							i();
							var n = f();
							v((e) => u(n, e), [() => a()("postHistory.checkRelatedEvents")]), s(e, n);
						},
						$$slots: { default: !0 }
					});
				}), s(e, t);
			};
			d(o, (e) => {
				n.onRefresh && e(c);
			});
			var l = m(o, 2);
			{
				let e = E(() => B.copyState[n.post.eventId] === "failed"), t = E(() => !p() && !!oe(n.post)), r = E(() => n.operations.isPending(`broadcast:${n.post.eventId}`)), i = E(() => !p() && ce(n.post, n.owner)), o = E(() => g(q) ? a()("postHistory.openInExternalClient", { values: { client: g(q) } }) : a()("postHistory.openInExternalClientFallback")), s = E(() => !p() && n.onRepost && !n.post.deletedAt && j(n.post.kind) && ee(n.post.rawEvent, n.post) ? () => void he() : void 0), c = E(() => n.onBroadcastPointerDown ?? (() => {})), u = E(() => n.onBroadcastPost ?? (() => void fe()));
				ge(l, {
					order: "standard",
					get copyFailed() {
						return g(e);
					},
					get showBroadcast() {
						return g(t);
					},
					get broadcastSending() {
						return g(r);
					},
					get showDelete() {
						return g(i);
					},
					showDeleteSeparator: !0,
					get deletionSending() {
						return g(J);
					},
					onCopyPointerDown: (e) => {
						O(G, !0), B.captureCopyPointerPosition(n.post, e);
					},
					onCopyNevent: (e) => {
						O(G, !0), B.handleCopyNevent(n.post, e);
					},
					get externalClientLabel() {
						return g(o);
					},
					onOpenExternalClient: () => {
						let e = te(n.post, g(K), ie.value);
						e && window.open(e, "_blank", "noopener,noreferrer");
					},
					onShowRawJson: () => O(V, !0),
					get onRepost() {
						return g(s);
					},
					get repostPending() {
						return N();
					},
					get onBroadcastPointerDown() {
						return g(c);
					},
					get onBroadcastPost() {
						return g(u);
					},
					onOpenDeleteConfirm: () => {
						n.onDelete ? n.onDelete() : O(H, !0);
					}
				});
			}
			s(e, t);
		}, t = E(() => n.triggerLabel ?? a()("common.showActions")), c = E(() => ne(n.post.postedAt, o()));
		se(Q, {
			get open() {
				return M();
			},
			get onOpenChange() {
				return n.onOpenChange;
			},
			lazy: !0,
			restoreFocusOnClose: !0,
			get triggerAriaLabel() {
				return g(t);
			},
			get timestamp() {
				return g(c);
			},
			items: e,
			$$slots: { items: !0 }
		});
	}
	var $ = m(Q, 2), be = (e) => {
		le(e, {
			open: !0,
			get rawEvent() {
				return n.post.rawEvent;
			},
			onOpenChange: (e) => O(V, e, !0),
			loadPayloadEvent: (e, t) => ue({
				structure: e,
				signal: t,
				rxNostr: n.rxNostr,
				relayConfig: n.relayConfig,
				relayHints: n.post.relayHints
			})
		});
	};
	d($, (e) => {
		g(V) && e(be);
	});
	var xe = m($, 2), Se = (e) => {
		{
			let t = E(() => a()("postHistory.deleteRequestTitle")), n = E(() => a()("postHistory.deleteRequestDescription")), r = E(() => a()("postHistory.deleteConfirm")), i = E(() => a()("postHistory.deleteCancel"));
			ae(e, {
				open: !0,
				onOpenChange: (e) => O(H, e, !0),
				get title() {
					return g(t);
				},
				get description() {
					return g(n);
				},
				get confirmLabel() {
					return g(r);
				},
				get cancelLabel() {
					return g(i);
				},
				get confirmDisabled() {
					return g(J);
				},
				preventCloseWhileConfirming: !0,
				closeOnConfirm: !1,
				onConfirm: pe
			});
		}
	};
	d(xe, (e) => {
		g(H) && e(Se);
	});
	var Ce = m(xe, 2), we = (e) => {
		var t = ve(), n = h(t, !0);
		v((e) => u(n, e), [() => a()(g(W))]), s(e, t);
	};
	d(Ce, (e) => {
		g(W) && e(we);
	});
	var Te = m(Ce, 2), Ee = (e) => {
		I(e, {
			get show() {
				return B.showCopyFloatingMessage;
			},
			get x() {
				return B.copyFloatingMessageX;
			},
			get y() {
				return B.copyFloatingMessageY;
			},
			children: (e, t) => {
				i();
				var n = f();
				v((e) => u(n, e), [() => a()("postHistory.copied")]), s(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	d(Te, (e) => {
		g(G) && e(Ee);
	}), s(t, Z), _(), l();
}
var Q = o("<span class=\"post-history-thread-toggle-spinner post-history-thread-action-spinner svelte-cenxtw\" aria-hidden=\"true\"></span>"), $ = o("<span class=\"post-history-thread-toggle-icon-wrapper svelte-cenxtw\" aria-hidden=\"true\"><span></span></span>"), be = o("<!> <span class=\"post-history-thread-toggle-label\"> </span>", 1), xe = {
	hash: "svelte-cenxtw",
	code: "button.post-history-thread-toggle-button {position:relative;justify-self:start;width:auto;padding:0 8px;gap:4px;white-space:nowrap;height:28px;min-height:28px;background:inherit;color:var(--btn-post-preview-action);}.post-history-thread-toggle-button.selected {--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));color:var(--text-light);}\n\n    @media (hover: hover) and (pointer: fine) {.post-history-thread-toggle-button.selected:hover:not(:disabled) {background-color:light-dark(\n                color-mix(in srgb, var(--dialog-bg), black 20%),\n                color-mix(in srgb, var(--dialog-bg), white 30%)\n            );color:light-dark(\n                color-mix(in srgb, var(--text), black 20%),\n                color-mix(in srgb, var(--text), white 30%)\n            );}\n    }.post-history-thread-toggle-icon-wrapper.svelte-cenxtw {position:relative;display:inline-flex;align-items:center;justify-content:center;flex:0 0 22px;}.post-history-thread-toggle-icon.svelte-cenxtw {--icon-size: 24px;--svg: currentColor;}.post-history-thread-toggle-icon-arrow-top-right.svelte-cenxtw {mask-image:var(--ehagaki-icon-6172726f775f746f705f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-thread-toggle-icon-collapse.svelte-cenxtw {--icon-size: 28px;mask-image:var(--ehagaki-icon-636f6c6c617073655f636f6e74656e745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-thread-toggle-spinner.svelte-cenxtw {width:22px;height:22px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;\n        animation: svelte-cenxtw-post-history-thread-toggle-spinner 0.8s linear infinite;}\n\n    @media (prefers-reduced-motion: reduce) {.post-history-thread-toggle-spinner.svelte-cenxtw {\n            animation: none;}\n    }\n\n    @keyframes svelte-cenxtw-post-history-thread-toggle-spinner {\n        to {\n            rotate: 360deg;\n        }\n    }"
};
function Se(n, r) {
	e(r, !0), l(n, xe);
	let i = () => C(k, "$_", a), [a, o] = b(), c = S(r, "loading", 3, !1), f = E(() => i()(r.expanded ? "postHistory.hideReplyTarget" : "postHistory.showReplyTarget"));
	{
		let e = E(() => c() ? "post-history-thread-toggle-button is-loading" : "post-history-thread-toggle-button");
		L(n, {
			type: "button",
			get className() {
				return g(e);
			},
			get ariaLabel() {
				return g(f);
			},
			get title() {
				return g(f);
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
				return c();
			},
			get onClick() {
				return r.onClick;
			},
			children: (e, n) => {
				var a = be(), o = y(a), l = (e) => {
					var t = Q();
					s(e, t);
				}, f = (e) => {
					var n = $(), i = h(n);
					v(() => t(i, 1, `post-history-thread-toggle-icon ${r.expanded ? "post-history-thread-toggle-icon-collapse" : "post-history-thread-toggle-icon-arrow-top-right"} svg-icon`, "svelte-cenxtw")), s(e, n);
				};
				d(o, (e) => {
					c() ? e(l) : e(f, -1);
				});
				var p = m(o, 2), g = h(p, !0);
				v((e) => u(g, e), [() => i()("postHistory.replyTargetLabel")]), s(e, a);
			},
			$$slots: { default: !0 }
		});
	}
	_(), o();
}
function Ce(e) {
	let t = /* @__PURE__ */ new Map();
	for (let { eventId: n, emojiUrls: r } of e) for (let e of r) {
		let r = t.get(e);
		r ? r.push(n) : t.set(e, [n]);
	}
	return t;
}
function we(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of t) for (let t of e.get(r) ?? []) n.add(t);
	return n;
}
function Te() {
	let e = /* @__PURE__ */ new WeakMap();
	function t(t, n, r = []) {
		if (!t) return;
		let i = r.join("\n"), a = e.get(t);
		if (a && a.ownerPubkey === n.ownerPubkey && a.rxNostr === n.rxNostr && a.relayConfig === n.relayConfig && a.relayKey === i) return a.loader;
		let o = G({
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
	}
	function n() {
		e = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: t,
		clear: n
	};
}
function Ee(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function De(e, t) {
	let n = e.length === t.length, r = !1, i = t.map((t, i) => {
		let a = ke(e[i], t);
		return n &&= a === e[i], r ||= a !== t, a;
	});
	return n ? e : r ? i : t;
}
function Oe(e, t) {
	let n = Object.keys(t), r = Object.keys(e).length === n.length, i = !1, a = {};
	for (let o of n) {
		let n = ke(e[o], t[o]);
		a[o] = n, r &&= n === e[o] && Object.hasOwn(e, o), i ||= n !== t[o];
	}
	return r ? e : i ? a : t;
}
function ke(e, t) {
	return Object.is(e, t) ? e : Array.isArray(e) && Array.isArray(t) ? De(e, t) : Ee(e) && Ee(t) ? Oe(e, t) : t;
}
function Ae(e, t) {
	return e === void 0 ? t : ke(e, t);
}
export { Se as a, de as c, we as i, K as l, Te as n, Z as o, Ce as r, ge as s, Ae as t };
