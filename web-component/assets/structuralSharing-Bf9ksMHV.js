import { Ct as e, D as t, Dt as n, E as r, F as i, Ft as a, I as o, J as s, K as c, M as l, Nt as u, Ot as d, U as f, V as p, Z as m, bt as h, gt as g, ht as _, it as v, lt as y, mt as b, o as x, pt as S, q as C, r as w, s as T, t as E, ut as D, vt as O } from "./index-client-CqCiFHFs.js";
import { a as ee } from "./postHistoryEventUtils-CRavKef0.js";
import { Y as k, Z as te } from "./create-id-Cd4xXLEB.js";
import { g as A } from "./postHistoryRepository-D93c3Ew3.js";
import { n as j, v as M } from "./settingsStore.svelte-C_-fGjOv.js";
import { t as N } from "./appUtils-BX40RgB6.js";
import { n as ne, t as P } from "./Button-CTMIHhRx.js";
import { V as F, m as re } from "./usePostHistoryEmojiState.svelte-BVrk1YhL.js";
import { a as I, i as L } from "./menu-trigger-jcH2fKyH.js";
import { a as R } from "./clipboardUtils-CSBfZyZo.js";
import { t as z } from "./appAssetUrl-ZSflQC3N.js";
import { a as B, i as ie, n as ae } from "./postHistoryExternalClient-COrKgQQJ.js";
import { ct as oe } from "./App-DLNzR2tf.js";
import { f as se, i as V, m as H, n as ce, r as le, s as ue, t as U } from "./postBroadcastService-Chf9wsod.js";
import { n as de, t as W } from "./sensitiveContentPayloadReader-BmO0SGIs.js";
function G(e, t, n = () => void 0) {
	let r = g({}), i = 0, a, o, s;
	D(() => {
		let r = e(), c = t(), l = n();
		(r !== a || c !== o || l !== s) && i++, a = r, o = c, s = l;
	}), E(() => {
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
		broadcast: (t) => c(`broadcast:${t.eventId}`, () => U.broadcast({
			post: t,
			rxNostr: e()
		}).catch(() => ({
			success: !1,
			error: "broadcast_failed"
		}))),
		deletePost: (t) => c(`delete:${t.eventId}`, () => V.requestDeletion({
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
function fe() {
	let e = 0, t = /* @__PURE__ */ new Set(), n = h(g({})), r = h(!1), i = h(0), a = h(0), o, s = h(void 0);
	function c(e) {
		return B(e, M.value);
	}
	function l() {
		o &&= (clearTimeout(o), void 0), O(r, !1), O(s, void 0);
	}
	function u(e, t) {
		O(s, {
			eventId: e.eventId,
			...N(t.clientX, t.clientY)
		}, !0);
	}
	function d(e, t) {
		if (v(s)?.eventId === e.eventId) return {
			x: v(s).x,
			y: v(s).y
		};
		let n = t.currentTarget, r = n instanceof HTMLElement ? n.getBoundingClientRect() : null;
		return N(r ? r.left + r.width / 2 : 0, r ? r.bottom + 8 : 0);
	}
	function f(e, t) {
		o && clearTimeout(o), O(i, e, !0), O(a, t, !0), O(r, !0), o = setTimeout(() => {
			O(r, !1), o = void 0;
		}, 1800);
	}
	async function p(r, i) {
		let a = e, o = d(r, i), s = c(r), l = s ? await R(s, "nevent", navigator, window) : !1;
		if (a !== e) return;
		if (l) {
			O(n, {
				...v(n),
				[r.eventId]: void 0
			}, !0), f(o.x, o.y);
			return;
		}
		O(n, {
			...v(n),
			[r.eventId]: "failed"
		}, !0);
		let u = setTimeout(() => {
			t.delete(u), a === e && O(n, {
				...v(n),
				[r.eventId]: void 0
			}, !0);
		}, 1800);
		t.add(u);
	}
	function m() {
		e++, t.forEach(clearTimeout), t.clear(), O(n, {}, !0), l();
	}
	return {
		get copyState() {
			return v(n);
		},
		get showCopyFloatingMessage() {
			return v(r);
		},
		get copyFloatingMessageX() {
			return v(i);
		},
		get copyFloatingMessageY() {
			return v(a);
		},
		captureCopyPointerPosition: u,
		hideCopyFloatingMessage: l,
		handleCopyNevent: p,
		resetState: m
	};
}
var K = s("<div class=\"copy-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), q = s("<div class=\"raw-json-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), J = s("<!> <!>", 1), pe = s("<div class=\"open-in-new-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), me = s("<div class=\"broadcast-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), Y = s("<div class=\"trash-icon svg-icon\" aria-hidden=\"true\"></div> <span> </span>", 1), he = s("<!> <!> <!> <!> <!>", 1), ge = {
	hash: "svelte-8tu42h",
	code: ".open-in-new-icon {mask-image:var(--ehagaki-icon-6f70656e5f696e5f6e65775f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function _e(e, t) {
	d(t, !0), l(e, ge);
	let s = () => T(k, "$_", u), [u, m] = x(), h = (e) => {
		var n = C(), a = S(n);
		i(a, () => I, (e, n) => {
			n(e, {
				class: "menu-action-button",
				get onpointerdown() {
					return t.onCopyPointerDown;
				},
				get onSelect() {
					return t.onCopyNevent;
				},
				children: (e, n) => {
					var i = K(), a = S(i);
					let o;
					var l = _(a, 2), u = b(l, !0);
					y((e, t) => {
						o = r(a, "", o, { "mask-image": e }), f(u, t);
					}, [() => `url("${z("icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => t.copyFailed ? s()("postHistory.copyFailed") : s()("postHistory.copyNevent")]), c(e, i);
				},
				$$slots: { default: !0 }
			});
		}), c(e, n);
	}, g = (e) => {
		var n = J(), a = S(n), o = (e) => {
			H(e, {
				get pending() {
					return ee();
				},
				get onSelect() {
					return O();
				}
			});
		};
		p(a, (e) => {
			O() && e(o);
		});
		var l = _(a, 2);
		i(l, () => I, (e, n) => {
			n(e, {
				class: "menu-action-button",
				onSelect: () => t.onShowRawJson(),
				children: (e, t) => {
					var n = q(), i = S(n);
					let a;
					var o = _(i, 2), l = b(o, !0);
					y((e, t) => {
						a = r(i, "", a, { "mask-image": e }), f(l, t);
					}, [() => `url("${z("icons/data_object_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => s()("postHistory.rawJson")]), c(e, n);
				},
				$$slots: { default: !0 }
			});
		}), c(e, n);
	}, v = w(t, "externalClientLabel", 3, void 0), E = w(t, "onOpenExternalClient", 3, void 0), D = w(t, "afterExternalClient", 3, void 0), O = w(t, "onRepost", 3, void 0), ee = w(t, "repostPending", 3, !1);
	var te = he(), A = S(te), j = (e) => {
		var t = J(), n = S(t);
		i(n, () => I, (e, t) => {
			t(e, {
				class: "menu-action-button",
				get onSelect() {
					return E();
				},
				children: (e, t) => {
					var n = pe(), r = _(S(n), 2), i = b(r, !0);
					y(() => f(i, v())), c(e, n);
				},
				$$slots: { default: !0 }
			});
		});
		var r = _(n, 2);
		i(r, () => L, (e, t) => {
			t(e, { class: "post-history-menu-separator" });
		}), c(e, t);
	};
	p(A, (e) => {
		v() && E() && e(j);
	});
	var M = _(A, 2);
	o(M, () => D() ?? a);
	var N = _(M, 2), ne = (e) => {
		var t = J(), n = S(t);
		g(n);
		var r = _(n, 2);
		h(r), c(e, t);
	}, P = (e) => {
		var t = J(), n = S(t);
		h(n);
		var r = _(n, 2);
		g(r), c(e, t);
	};
	p(N, (e) => {
		t.order === "raw-json-first" ? e(ne) : e(P, -1);
	});
	var F = _(N, 2), re = (e) => {
		var n = C(), a = S(n);
		i(a, () => I, (e, n) => {
			n(e, {
				class: "menu-action-button",
				get disabled() {
					return t.broadcastSending;
				},
				get onpointerdown() {
					return t.onBroadcastPointerDown;
				},
				get onSelect() {
					return t.onBroadcastPost;
				},
				children: (e, t) => {
					var n = me(), i = S(n);
					let a;
					var o = _(i, 2), l = b(o, !0);
					y((e, t) => {
						a = r(i, "", a, { "mask-image": e }), f(l, t);
					}, [() => `url("${z("icons/cell_tower_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => s()("postHistory.broadcast")]), c(e, n);
				},
				$$slots: { default: !0 }
			});
		}), c(e, n);
	};
	p(F, (e) => {
		t.showBroadcast && e(re);
	});
	var R = _(F, 2), B = (e) => {
		var n = J(), a = S(n), o = (e) => {
			var t = C(), n = S(t);
			i(n, () => L, (e, t) => {
				t(e, { class: "post-history-menu-separator" });
			}), c(e, t);
		};
		p(a, (e) => {
			t.showDeleteSeparator && e(o);
		});
		var l = _(a, 2);
		i(l, () => I, (e, n) => {
			n(e, {
				class: "menu-action-button menu-action-button-danger",
				get disabled() {
					return t.deletionSending;
				},
				onSelect: () => t.onOpenDeleteConfirm(),
				children: (e, n) => {
					var i = Y(), a = S(i);
					let o;
					var l = _(a, 2), u = b(l, !0);
					y((e, t) => {
						o = r(a, "", o, { "mask-image": e }), f(u, t);
					}, [() => `url("${z("icons/delete_forever_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg")}")`, () => t.deletionSending ? s()("postHistory.deleteSending") : s()("postHistory.delete")]), c(e, i);
				},
				$$slots: { default: !0 }
			});
		}), c(e, n);
	};
	p(R, (e) => {
		t.showDelete && e(B);
	}), c(e, te), n(), m();
}
var ve = s("<!> <!>", 1), ye = s("<p role=\"status\"> </p>"), be = s("<!> <!> <!> <!> <!>", 1);
function X(t, r) {
	d(r, !0);
	let a = () => T(k, "$_", s), o = () => T(te, "$locale", s), [s, l] = x(), g = w(r, "readOnly", 3, !1), D = w(r, "active", 3, () => !0), N = w(r, "open", 3, !1), P = w(r, "repostPending", 3, !1), L = !1, R = () => !L && D()();
	E(() => {
		L = !0;
	});
	let z = fe(), B = h(!1), V = h(!1), H = h(!1), U = h(""), W = h(!1), G = e(() => ({
		client: j.externalNostrClient,
		customUrlTemplate: j.externalNostrClientCustomUrl
	})), K = e(() => ie(v(G))), q = e(() => r.operations.isPending(`delete:${r.post.eventId}`));
	async function J() {
		if (r.onRefresh && !v(H)) {
			O(H, !0);
			try {
				await r.onRefresh();
			} finally {
				O(H, !1);
			}
		}
	}
	async function pe() {
		let e = await r.operations.broadcast(r.post);
		e && R() && O(U, e.success ? "postHistory.broadcastSent" : "postHistory.broadcastFailed", !0);
	}
	async function me() {
		let e = await r.operations.deletePost(r.post);
		e && R() && (O(U, e.success ? "" : "postHistory.deleteFailed", !0), e.success && (r.onDeleted?.(r.post.eventId, e.deletedAt ?? Date.now(), e.deletionEventId ?? ""), O(V, !1)));
	}
	let Y = null, he = () => Y ??= re({
		getShow: () => R(),
		getOwner: () => r.owner,
		getRxNostr: () => r.rxNostr,
		getRelayConfig: () => r.relayConfig
	});
	async function ge() {
		if (r.onRequestRepost) {
			r.onRequestRepost();
			return;
		}
		if (!r.onRepost || P()) return;
		let e = await r.onRepost(r.post, (e, t) => he().prepareRepostTarget({
			targetEventId: e.id,
			authorHint: e.pubkey,
			relayHints: t,
			relationKind: "repost",
			scopeKey: "event-menu"
		}, e));
		R() && O(U, e.success ? "repost.sent" : "repost.failed", !0);
	}
	E(() => {
		z.resetState(), Y?.reset();
	});
	var X = be(), Z = S(X);
	{
		let t = (t) => {
			var n = ve(), o = S(n), s = (e) => {
				var t = C(), n = S(t);
				i(n, () => I, (e, t) => {
					t(e, {
						class: "menu-action-button",
						get disabled() {
							return v(H);
						},
						onSelect: () => void J(),
						children: (e, t) => {
							u();
							var n = m();
							y((e) => f(n, e), [() => a()("postHistory.checkRelatedEvents")]), c(e, n);
						},
						$$slots: { default: !0 }
					});
				}), c(e, t);
			};
			p(o, (e) => {
				r.onRefresh && e(s);
			});
			var l = _(o, 2);
			{
				let t = e(() => z.copyState[r.post.eventId] === "failed"), n = e(() => !g() && !!ce(r.post)), i = e(() => r.operations.isPending(`broadcast:${r.post.eventId}`)), o = e(() => !g() && le(r.post, r.owner)), s = e(() => v(K) ? a()("postHistory.openInExternalClient", { values: { client: v(K) } }) : a()("postHistory.openInExternalClientFallback")), c = e(() => !g() && r.onRepost && !r.post.deletedAt && A(r.post.kind) && ee(r.post.rawEvent, r.post) ? () => void ge() : void 0), u = e(() => r.onBroadcastPointerDown ?? (() => {})), d = e(() => r.onBroadcastPost ?? (() => void pe()));
				_e(l, {
					order: "standard",
					get copyFailed() {
						return v(t);
					},
					get showBroadcast() {
						return v(n);
					},
					get broadcastSending() {
						return v(i);
					},
					get showDelete() {
						return v(o);
					},
					showDeleteSeparator: !0,
					get deletionSending() {
						return v(q);
					},
					onCopyPointerDown: (e) => {
						O(W, !0), z.captureCopyPointerPosition(r.post, e);
					},
					onCopyNevent: (e) => {
						O(W, !0), z.handleCopyNevent(r.post, e);
					},
					get externalClientLabel() {
						return v(s);
					},
					onOpenExternalClient: () => {
						let e = ae(r.post, v(G), M.value);
						e && window.open(e, "_blank", "noopener,noreferrer");
					},
					onShowRawJson: () => O(B, !0),
					get onRepost() {
						return v(c);
					},
					get repostPending() {
						return P();
					},
					get onBroadcastPointerDown() {
						return v(u);
					},
					get onBroadcastPost() {
						return v(d);
					},
					onOpenDeleteConfirm: () => {
						r.onDelete ? r.onDelete() : O(V, !0);
					}
				});
			}
			c(t, n);
		}, n = e(() => r.triggerLabel ?? a()("common.showActions")), s = e(() => F(r.post.postedAt, o()));
		se(Z, {
			get open() {
				return N();
			},
			get onOpenChange() {
				return r.onOpenChange;
			},
			lazy: !0,
			restoreFocusOnClose: !0,
			get triggerAriaLabel() {
				return v(n);
			},
			get timestamp() {
				return v(s);
			},
			items: t,
			$$slots: { items: !0 }
		});
	}
	var Q = _(Z, 2), xe = (e) => {
		ue(e, {
			open: !0,
			get rawEvent() {
				return r.post.rawEvent;
			},
			onOpenChange: (e) => O(B, e, !0),
			loadPayloadEvent: (e, t) => de({
				structure: e,
				signal: t,
				rxNostr: r.rxNostr,
				relayConfig: r.relayConfig,
				relayHints: r.post.relayHints
			})
		});
	};
	p(Q, (e) => {
		v(B) && e(xe);
	});
	var Se = _(Q, 2), Ce = (t) => {
		{
			let n = e(() => a()("postHistory.deleteRequestTitle")), r = e(() => a()("postHistory.deleteRequestDescription")), i = e(() => a()("postHistory.deleteConfirm")), o = e(() => a()("postHistory.deleteCancel"));
			oe(t, {
				open: !0,
				onOpenChange: (e) => O(V, e, !0),
				get title() {
					return v(n);
				},
				get description() {
					return v(r);
				},
				get confirmLabel() {
					return v(i);
				},
				get cancelLabel() {
					return v(o);
				},
				get confirmDisabled() {
					return v(q);
				},
				preventCloseWhileConfirming: !0,
				closeOnConfirm: !1,
				onConfirm: me
			});
		}
	};
	p(Se, (e) => {
		v(V) && e(Ce);
	});
	var we = _(Se, 2), Te = (e) => {
		var t = ye(), n = b(t, !0);
		y((e) => f(n, e), [() => a()(v(U))]), c(e, t);
	};
	p(we, (e) => {
		v(U) && e(Te);
	});
	var Ee = _(we, 2), De = (e) => {
		ne(e, {
			get show() {
				return z.showCopyFloatingMessage;
			},
			get x() {
				return z.copyFloatingMessageX;
			},
			get y() {
				return z.copyFloatingMessageY;
			},
			children: (e, t) => {
				u();
				var n = m();
				y((e) => f(n, e), [() => a()("postHistory.copied")]), c(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	p(Ee, (e) => {
		v(W) && e(De);
	}), c(t, X), n(), l();
}
var Z = s("<span class=\"post-history-thread-toggle-spinner post-history-thread-action-spinner svelte-cenxtw\" aria-hidden=\"true\"></span>"), Q = s("<span class=\"post-history-thread-toggle-icon-wrapper svelte-cenxtw\" aria-hidden=\"true\"><span></span></span>"), xe = s("<!> <span class=\"post-history-thread-toggle-label\"> </span>", 1), Se = {
	hash: "svelte-cenxtw",
	code: "button.post-history-thread-toggle-button {position:relative;justify-self:start;width:auto;padding:0 8px;gap:4px;white-space:nowrap;height:28px;min-height:28px;background:inherit;color:var(--btn-post-preview-action);}.post-history-thread-toggle-button.selected {--btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));color:var(--text-light);}\n\n    @media (hover: hover) and (pointer: fine) {.post-history-thread-toggle-button.selected:hover:not(:disabled) {background-color:light-dark(\n                color-mix(in srgb, var(--dialog-bg), black 20%),\n                color-mix(in srgb, var(--dialog-bg), white 30%)\n            );color:light-dark(\n                color-mix(in srgb, var(--text), black 20%),\n                color-mix(in srgb, var(--text), white 30%)\n            );}\n    }.post-history-thread-toggle-icon-wrapper.svelte-cenxtw {position:relative;display:inline-flex;align-items:center;justify-content:center;flex:0 0 22px;}.post-history-thread-toggle-icon.svelte-cenxtw {--icon-size: 24px;--svg: currentColor;}.post-history-thread-toggle-icon-arrow-top-right.svelte-cenxtw {mask-image:var(--ehagaki-icon-6172726f775f746f705f72696768745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-thread-toggle-icon-collapse.svelte-cenxtw {--icon-size: 28px;mask-image:var(--ehagaki-icon-636f6c6c617073655f636f6e74656e745f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.post-history-thread-toggle-spinner.svelte-cenxtw {width:22px;height:22px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;\n        animation: svelte-cenxtw-post-history-thread-toggle-spinner 0.8s linear infinite;}\n\n    @media (prefers-reduced-motion: reduce) {.post-history-thread-toggle-spinner.svelte-cenxtw {\n            animation: none;}\n    }\n\n    @keyframes svelte-cenxtw-post-history-thread-toggle-spinner {\n        to {\n            rotate: 360deg;\n        }\n    }"
};
function Ce(r, i) {
	d(i, !0), l(r, Se);
	let a = () => T(k, "$_", o), [o, s] = x(), u = w(i, "loading", 3, !1), m = e(() => a()(i.expanded ? "postHistory.hideReplyTarget" : "postHistory.showReplyTarget"));
	{
		let n = e(() => u() ? "post-history-thread-toggle-button is-loading" : "post-history-thread-toggle-button");
		P(r, {
			type: "button",
			get className() {
				return v(n);
			},
			get ariaLabel() {
				return v(m);
			},
			get title() {
				return v(m);
			},
			get "aria-expanded"() {
				return i.expanded;
			},
			get "aria-controls"() {
				return i.controls;
			},
			contentLayout: "iconText",
			shape: "rounded",
			get selected() {
				return i.expanded;
			},
			get disabled() {
				return u();
			},
			get onClick() {
				return i.onClick;
			},
			children: (e, n) => {
				var r = xe(), o = S(r), s = (e) => {
					var t = Z();
					c(e, t);
				}, l = (e) => {
					var n = Q(), r = b(n);
					y(() => t(r, 1, `post-history-thread-toggle-icon ${i.expanded ? "post-history-thread-toggle-icon-collapse" : "post-history-thread-toggle-icon-arrow-top-right"} svg-icon`, "svelte-cenxtw")), c(e, n);
				};
				p(o, (e) => {
					u() ? e(s) : e(l, -1);
				});
				var d = _(o, 2), m = b(d, !0);
				y((e) => f(m, e), [() => a()("postHistory.replyTargetLabel")]), c(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	n(), s();
}
function we() {
	let e = /* @__PURE__ */ new WeakMap();
	function t(t, n, r = []) {
		if (!t) return;
		let i = r.join("\n"), a = e.get(t);
		if (a && a.ownerPubkey === n.ownerPubkey && a.rxNostr === n.rxNostr && a.relayConfig === n.relayConfig && a.relayKey === i) return a.loader;
		let o = W({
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
function Te(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function Ee(e, t) {
	let n = e.length === t.length, r = !1, i = t.map((t, i) => {
		let a = $(e[i], t);
		return n &&= a === e[i], r ||= a !== t, a;
	});
	return n ? e : r ? i : t;
}
function De(e, t) {
	let n = Object.keys(t), r = Object.keys(e).length === n.length, i = !1, a = {};
	for (let o of n) {
		let n = $(e[o], t[o]);
		a[o] = n, r &&= n === e[o] && Object.hasOwn(e, o), i ||= n !== t[o];
	}
	return r ? e : i ? a : t;
}
function $(e, t) {
	return Object.is(e, t) ? e : Array.isArray(e) && Array.isArray(t) ? Ee(e, t) : Te(e) && Te(t) ? De(e, t) : t;
}
function Oe(e, t) {
	return e === void 0 ? t : $(e, t);
}
export { _e as a, X as i, we as n, fe as o, Ce as r, G as s, Oe as t };
