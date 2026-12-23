import { $ as e, Ea as t, Gc as n, La as r, Ra as i, Sa as a, Ui as o, at as s, ba as c, ca as l, eo as u, et as d, it as f, nt as p, rt as m, tt as ee, ur as h, wc as g, xc as _, ya as v, zt as te } from "./App-UDTR5mux.js";
import { $ as ne, A as re, At as y, B as ie, D as ae, F as oe, J as b, K as x, M as se, Mt as S, Nt as C, Q as w, R as T, U as E, V as D, Z as O, _t as ce, a as le, f as ue, gt as k, ht as A, it as j, kt as de, lt as M, mt as N, n as et, o as tt, pt as P, q as nt, r as rt, s as it, t as at, ut as ot, wt as F, x as st, xt as I, yt as L, z as ct } from "./index-client-B10c4WQM.js";
import { t as lt } from "./EmptyStamp-DRmS7CP7.js";
import { t as ut } from "./InfoPopoverButton-Co2SK6pJ.js";
import { n as dt } from "./listEdgeObserver-CuC4q6YD.js";
import { t as R } from "./domSanitizer-9b9q9h6s.js";
function z(e) {
	return e ? R(e).trim() : "";
}
function B(e) {
	return e.length <= 16 ? e : g(e, 10, 4);
}
function V(e) {
	var n;
	return c(e.referencedEvent?.kind) && !a(e.referencedEvent) ? B(e.eventId) : (v(e) ? e.authorDisplayName?.trim() : null) || ((n = t(e)) ? _(n) : "") || B(e.eventId);
}
function H(e) {
	return c(e.referencedEvent?.kind) ? z(a(e.referencedEvent)?.comment) : z(e.referencedEvent && o(e.referencedEvent));
}
function U(e) {
	return "reply" in e || "quotes" in e;
}
function W(e, t, n) {
	let r = f(e.content, e.galleryItems, n), i = r.firstLine.trim(), a = [];
	r.hasImage && a.push(t.image), r.hasVideo && a.push(t.video), r.hasAudio && a.push(t.audio);
	let o = a.join("");
	if (!i) return o;
	if (!o) return i.length > 50 ? `${i.substring(0, 50)}...` : i;
	let s = `${i} ${o}`;
	if (s.length <= 50) return s;
	let c = 50 - o.length - 4;
	return c > 0 ? `${i.substring(0, c)}... ${o}` : o;
}
function en(e, t, n = document) {
	var r, i;
	let a = [];
	if (e.channelData) {
		let n = s(e.channelData);
		a.push({
			kind: "channel",
			label: t.channel,
			name: function(e) {
				let t = s(e);
				return t.name?.trim() || `ID: ${B(t.eventId)}`;
			}(e.channelData),
			detail: z(n.about)
		});
	}
	let o = (r = e.replyQuoteData) ? U(r) ? r.reply ?? null : r.mode === "reply" ? r : null : null;
	o && a.push({
		kind: "reply",
		label: t.reply,
		name: V(o),
		detail: H(o)
	}), ((i = e.replyQuoteData) ? U(i) ? i.quotes : i.mode === "quote" ? [i] : [] : []).forEach((e) => {
		a.push({
			kind: "quote",
			label: t.quote,
			name: V(e),
			detail: H(e)
		});
	});
	let c = W(e, t, n);
	return {
		title: a.length > 0 ? a.map((e) => `${e.label}: ${e.name}`).join(" / ") : c || e.preview,
		bodyPreview: c,
		contexts: a
	};
}
var tn = b("<div class=\"save-draft-icon svg-icon svelte-1gnpyqn\"></div> <span class=\"btn-text\"> </span>", 1), nn = b("<div class=\"xmark-icon svg-icon svelte-1gnpyqn\"></div>"), rn = b("<div class=\"dialog-footer-actions svelte-1gnpyqn\"><!></div> <!>", 1), an = b("<div class=\"trash-icon svg-icon svelte-1gnpyqn\"></div> <span class=\"delete-all-label\"> </span>", 1), on = b("<div class=\"load-error svelte-1gnpyqn\"><div role=\"alert\"> </div> <!></div>"), sn = b("<div class=\"empty-message svelte-1gnpyqn\"> </div>"), cn = b("<span class=\"empty-draft-icon svg-icon svelte-1gnpyqn\"></span>"), ln = b("<div class=\"thumbtack-icon svg-icon svelte-1gnpyqn\"></div>"), un = b("<span class=\"context-detail svelte-1gnpyqn\"> </span>"), dn = b("<span><span class=\"preview-mode-icon svg-icon svelte-1gnpyqn\"></span> <span class=\"context-name svelte-1gnpyqn\"> </span> <!></span>"), G = b("<span class=\"draft-preview svelte-1gnpyqn\"> </span>"), er = b("<span class=\"draft-context-list svelte-1gnpyqn\"></span> <!>", 1), tr = b("<div class=\"trash-icon svg-icon svelte-1gnpyqn\"></div>"), nr = b("<li class=\"draft-item svelte-1gnpyqn\"><!> <button type=\"button\" class=\"draft-content svelte-1gnpyqn\"><span class=\"draft-main svelte-1gnpyqn\"><!></span> <span class=\"draft-timestamp svelte-1gnpyqn\"> </span></button> <!></li>"), rr = b("<div class=\"draft-list-sentinel svelte-1gnpyqn\" aria-hidden=\"true\"></div>"), ir = b("<ul class=\"draft-list svelte-1gnpyqn\"></ul> <!>", 1), ar = b("<div class=\"dialog-heading-container svelte-1gnpyqn\"><div class=\"dialog-heading-wrapper svelte-1gnpyqn\"><h3 class=\"dialog-heading svelte-1gnpyqn\"> </h3> <!></div> <!></div> <div class=\"draft-list-container svelte-1gnpyqn\"><!></div>", 1), or = b("<div> </div>"), sr = b("<!> <!>", 1), cr = {
	hash: "svelte-1gnpyqn",
	code: ".draft-list-dialog {max-height:calc(100svh - 32px);overflow:hidden;}.draft-list-dialog .dialog-content {padding:0;flex:1 1 auto;min-height:0;overflow:hidden;}.dialog-heading-container.svelte-1gnpyqn {display:flex;justify-content:space-between;align-items:center;margin:0;padding:18px 16px;font-size:1.25rem;font-weight:700;color:var(--text);width:100%;border-bottom:1px solid var(--border-hr);}.dialog-heading-wrapper.svelte-1gnpyqn {display:flex;align-items:center;}.dialog-heading.svelte-1gnpyqn {margin:0;}.draft-list-container.svelte-1gnpyqn {width:100%;flex:1 1 auto;min-height:0;overflow-y:auto;}.draft-list-sentinel.svelte-1gnpyqn {height:1px;}.dialog-footer-actions.svelte-1gnpyqn {display:flex;flex-direction:column;width:100%;}.save-draft-button {width:100%;height:50px;justify-content:center;}.save-draft-icon.svelte-1gnpyqn {width:24px;height:24px;mask-image:var(--ehagaki-icon-736176655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.empty-message.svelte-1gnpyqn {display:flex;justify-content:center;align-items:center;height:100px;color:var(--text-muted);font-size:1rem;}.load-error.svelte-1gnpyqn {display:grid;justify-items:center;gap:12px;padding:24px 16px;color:var(--text-muted);text-align:center;}.draft-list.svelte-1gnpyqn {list-style:none;margin:0;padding:0;width:100%;}.draft-item.svelte-1gnpyqn {display:flex;align-items:stretch;min-height:50px;border-bottom:1px solid var(--border-hr);&:last-child {border-bottom:none;}.delete-button {width:50px;height:auto;--btn-bg: var(--dialog-bg);.trash-icon:where(.svelte-1gnpyqn) {width:24px;height:24px;}}.pin-button {width:44px;height:auto;--btn-bg: var(--dialog-bg);.thumbtack-icon:where(.svelte-1gnpyqn) {width:20px;height:20px;opacity:0.38;transition:opacity 0.15s ease;}&.pinned .thumbtack-icon {opacity:1;}}button.draft-content:where(.svelte-1gnpyqn) {flex:1;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;--btn-bg: var(--dialog-bg);border:none;cursor:pointer;text-align:start;color:var(--text);font-size:1rem;min-width:0;height:auto;}}.draft-main.svelte-1gnpyqn {flex:1;display:grid;gap:6px;min-width:0;}.draft-preview.svelte-1gnpyqn {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.draft-preview.svelte-1gnpyqn {font-size:1rem;color:var(--text);}.draft-context-list.svelte-1gnpyqn {display:grid;gap:4px;min-width:0;}.draft-context-row.svelte-1gnpyqn {display:flex;align-items:center;gap:6px;min-width:0;color:var(--text-muted);font-size:0.9rem;line-height:1.3;}.preview-mode-icon.svelte-1gnpyqn {width:18px;height:18px;flex-shrink:0;color:inherit;--svg: currentColor;--icon-hover-color: currentColor;--icon-selected-hover-color: currentColor;}.channel-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.reply-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-636861745f627562626c655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.quote-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-666f726d61745f71756f74655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.context-name.svelte-1gnpyqn,\n    .context-detail.svelte-1gnpyqn {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.context-name.svelte-1gnpyqn {flex:1 1 auto;min-width:3em;}.channel-context.svelte-1gnpyqn .context-name:where(.svelte-1gnpyqn) {flex:0 1 auto;min-width:0;}.context-detail.svelte-1gnpyqn {flex:0 1 auto;min-width:0;color:var(--text-muted);}.channel-context.svelte-1gnpyqn .context-detail:where(.svelte-1gnpyqn) {flex:1 1 0;}.draft-timestamp.svelte-1gnpyqn {flex-shrink:0;font-size:1rem;font-weight:400;color:var(--text-muted);}.trash-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-64656c6574655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.empty-draft-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-656469745f6e6f74655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.thumbtack-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-6b6565705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.xmark-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function K(t, a) {
	y(a, !0), se(t, cr);
	let o = () => it(n, "$_", s), [s, c] = tt(), f = rt(a, "show", 15, !1), g = rt(a, "pubkeyHex", 3, null), _ = typeof IntersectionObserver < "u", v = I(ce([])), b = I(20), w = I(null), R = F(() => _ ? j(v).slice(0, j(b)) : j(v)), z = I("idle"), B = I("loading"), V = I(void 0), H = I(!1), U, W = 0, K = 0, q = !1;
	function lr() {
		return {
			channel: o()("channelComposer.selected_label") || "チャンネル",
			reply: o()("replyQuote.reply_label") || "返信",
			quote: o()("replyQuote.quote_label") || "引用",
			image: o()("draft.media.image") || "[画像]",
			video: o()("draft.media.video") || "[動画]",
			audio: o()("draft.media.audio") || "[音声]"
		};
	}
	let ur = F(() => h.postStatus), dr = F(() => h.isUploading), J = F(() => j(B) === "ready" && j(V) !== void 0 && j(V) === g()), ei = F(() => !a.canSaveDraft || j(ur).sending || j(dr) || j(z) !== "idle" || !j(J)), Y = F(() => j(z) !== "idle" || !j(J));
	function X() {
		f(!1), a.onClose?.();
	}
	l(() => f(), X, !0);
	function ti() {
		U !== void 0 && (clearTimeout(U), U = void 0);
	}
	async function Z(e, t = !1) {
		if (!f() || e !== g()) return;
		let n = ++W;
		L(B, "loading"), t && (L(v, [], !0), L(V, void 0));
		try {
			let t = await p({ pubkeyHex: e });
			!q && f() && e === g() && n === W && (L(v, t, !0), L(V, e, !0), L(B, "ready"));
		} catch (t) {
			!q && f() && e === g() && n === W && (L(v, [], !0), L(V, void 0), L(B, "failed")), console.error("下書き一覧の読み込みに失敗:", t);
		}
	}
	function ni(e) {
		f() && e.pubkeyHex === g() && (ti(), L(H, !0), U = setTimeout(() => {
			q || (L(H, !1), U = void 0);
		}, 2e3), Z(e.pubkeyHex));
	}
	et(() => a.subscribeToDraftSaveCompleted(ni)), at(() => {
		q = !0, W += 1, K += 1, ti();
	}), ot(() => {
		let e = g();
		L(b, 20), f() ? (K += 1, L(z, "idle"), Z(e, !0)) : (W += 1, K += 1, L(v, [], !0), L(V, void 0), L(B, "loading"), L(z, "idle"));
	});
	async function ri() {
		if (j(ei)) return;
		let e = g(), t = ++K;
		L(z, "saving");
		try {
			await a.onSaveDraft();
		} finally {
			!q && t === K && e === g() && L(z, "idle");
		}
	}
	async function Q(e) {
		if (j(Y) || j(V) === void 0 || j(V) !== g()) return;
		let t = j(V), n = ++K;
		L(z, "mutating-list");
		try {
			if (await e({ pubkeyHex: t }), q || n !== K || t !== g()) return;
			await Z(t);
		} catch (e) {
			console.error("下書き一覧の更新に失敗:", e);
		} finally {
			!q && n === K && t === g() && L(z, "idle");
		}
	}
	async function ii(e) {
		await Q((t) => d(e, t));
	}
	async function ai(e) {
		await Q((t) => m(e.id, !e.pinned, t));
	}
	async function oi() {
		await Q((t) => e(t));
	}
	function si() {
		f() && j(B) === "failed" && Z(g(), !0);
	}
	function ci() {
		return !f() || !j(J) || j(b) >= j(v).length ? !1 : (L(b, j(b) + 20), !0);
	}
	var li = sr(), $ = N(li);
	{
		let e = (e) => {
			var t = rn(), n = N(t), i = P(n);
			{
				let e = F(() => o()("draft.save") || "下書き保存");
				r(i, {
					className: "save-draft-button",
					variant: "primary",
					shape: "square",
					contentLayout: "iconText",
					get ariaLabel() {
						return j(e);
					},
					get disabled() {
						return j(ei);
					},
					onClick: ri,
					children: (e, t) => {
						var n = tn(), r = k(N(n), 2), i = A(r, !0);
						M((e) => E(i, e), [() => o()("draft.save") || "下書き保存"]), x(e, n);
					},
					$$slots: { default: !0 }
				});
			}
			C(n);
			var a = k(n, 2);
			{
				let e = (e, t) => {
					let n = () => (t?.()).props;
					{
						let t = F(() => o()("global.close") || "閉じる");
						r(e, le(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return j(t);
							},
							children: (e, t) => {
								var n = nn();
								M((e) => st(n, "aria-label", e), [() => o()("global.close") || "閉じる"]), x(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				oe(a, () => u, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			x(e, t);
		}, t = F(() => o()("draft.list_title") || "下書き一覧"), n = F(() => o()("draft.list_description") || "保存した下書きを選択して復元");
		te($, {
			onOpenChange: (e) => !e && X(),
			get title() {
				return j(t);
			},
			get description() {
				return j(n);
			},
			contentClass: "draft-list-dialog",
			footerVariant: "close-button",
			initialFocus: "content",
			get open() {
				return f();
			},
			set open(e) {
				f(e);
			},
			footer: e,
			children: (e, t) => {
				var n = ar(), i = N(n), s = P(i), c = P(s), l = A(c, !0), u = k(c, 2);
				{
					let e = F(() => o()("draft.info") || "下書き情報");
					ut(u, {
						side: "bottom",
						sideOffset: 8,
						get ariaLabel() {
							return j(e);
						},
						children: (e, t) => {
							S();
							var n = O();
							M((e) => E(n, e), [() => o()("draft.info") || "下書きはブラウザに保存されます。ブラウザのデータを削除したり、ログアウトすると下書きは削除されます。"]), x(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				C(s);
				var d = k(s, 2);
				{
					let e = F(() => o()("draft.delete_all") || "全て削除");
					r(d, {
						className: "delete-all-button",
						variant: "default",
						shape: "rounded",
						get ariaLabel() {
							return j(e);
						},
						get disabled() {
							return j(Y);
						},
						onClick: oi,
						children: (e, t) => {
							var n = an(), r = k(N(n), 2), i = A(r, !0);
							M((e) => E(i, e), [() => o()("draft.delete_all") || "全て削除"]), x(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				C(i);
				var p = k(i, 2), m = P(p), h = (e) => {
					var t = on(), n = P(t), i = A(n, !0), a = k(n, 2);
					{
						let e = F(() => o()("draft.retry_load") || "再試行");
						r(a, {
							className: "retry-load-button",
							variant: "secondary",
							shape: "square",
							get ariaLabel() {
								return j(e);
							},
							onClick: si,
							children: (e, t) => {
								S();
								var n = O();
								M((e) => E(n, e), [() => o()("draft.retry_load") || "再試行"]), x(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					C(t), M((e) => E(i, e), [() => o()("draft.load_failed") || "下書き一覧を読み込めませんでした。"]), x(e, t);
				}, _ = (e) => {
					var t = sn(), n = A(t, !0);
					M((e) => E(n, e), [() => o()("loadingPlaceholder.loading") || "読み込み中..."]), x(e, t);
				}, te = (e) => {
					lt(e, {
						icon: (e) => {
							var t = cn();
							x(e, t);
						},
						children: (e, t) => {
							S();
							var n = O();
							M((e) => E(n, e), [() => o()("draft.no_drafts") || "下書きがありません"]), x(e, n);
						},
						$$slots: {
							icon: !0,
							default: !0
						}
					});
				}, y = (e) => {
					var t = ir(), n = N(t);
					T(n, 21, () => j(R), (e) => e.id, (e, t) => {
						let n = F(() => en(j(t), lr(), document));
						var i = nr(), s = P(i);
						{
							let e = F(() => `pin-button ${j(t).pinned ? "pinned" : ""}`), n = F(() => j(t).pinned ? o()("draft.unpin") || "ピン留めを解除" : o()("draft.pin") || "ピン留め"), i = F(() => j(t).pinned ? "true" : "false");
							r(s, {
								get className() {
									return j(e);
								},
								variant: "default",
								shape: "square",
								get ariaLabel() {
									return j(n);
								},
								get "aria-pressed"() {
									return j(i);
								},
								get disabled() {
									return j(Y);
								},
								onClick: () => void ai(j(t)),
								children: (e, t) => {
									var n = ln();
									x(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						var c = k(s, 2), l = P(c), u = P(l), d = (e) => {
							var t = er(), r = N(t);
							T(r, 21, () => j(n).contexts, ct, (e, t) => {
								var n = dn();
								let r;
								var i = k(P(n), 2), a = A(i, !0), o = k(i, 2), s = (e) => {
									var n = un(), r = A(n, !0);
									M(() => E(r, j(t).detail)), x(e, n);
								};
								D(o, (e) => {
									j(t).detail && e(s);
								}), C(n), M(() => {
									r = ae(n, 1, "draft-context-row svelte-1gnpyqn", null, r, {
										"channel-context": j(t).kind === "channel",
										"reply-context": j(t).kind === "reply",
										"quote-context": j(t).kind === "quote"
									}), E(a, j(t).name);
								}), x(e, n);
							}), C(r);
							var i = k(r, 2), a = (e) => {
								var t = G(), r = A(t, !0);
								M(() => E(r, j(n).bodyPreview)), x(e, t);
							};
							D(i, (e) => {
								j(n).bodyPreview && e(a);
							}), x(e, t);
						}, f = (e) => {
							var t = G(), r = A(t, !0);
							M(() => E(r, j(n).title)), x(e, t);
						};
						D(u, (e) => {
							j(n).contexts.length > 0 ? e(d) : e(f, -1);
						}), C(l);
						var p = k(l, 2), m = A(p, !0);
						C(c);
						var h = k(c, 2);
						{
							let e = F(() => o()("draft.delete") || "削除");
							r(h, {
								className: "delete-button",
								variant: "default",
								shape: "square",
								get ariaLabel() {
									return j(e);
								},
								get disabled() {
									return j(Y);
								},
								onClick: () => void ii(j(t).id),
								children: (e, t) => {
									var n = tr();
									x(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						C(i), M((e) => {
							c.disabled = j(Y), E(m, e);
						}, [() => ee(j(t).timestamp)]), ne("click", c, () => function(e) {
							j(Y) || j(V) !== g() || (a.onApplyDraft(e), X());
						}(j(t))), x(e, i);
					}), C(n);
					var i = k(n, 2), s = (e) => {
						var t = nt(), n = N(t);
						ie(n, () => j(b), (e) => {
							var t = rr();
							re(t, () => (e) => dt(j(w), e, ci)), x(e, t);
						}), x(e, t);
					};
					D(i, (e) => {
						f() && j(R).length < j(v).length && e(s);
					}), x(e, t);
				};
				D(m, (e) => {
					j(B) === "failed" ? e(h) : j(B) === "loading" || j(V) !== g() ? e(_, 1) : j(B) === "ready" && j(V) === g() && j(v).length === 0 ? e(te, 2) : j(B) === "ready" && j(V) === g() && e(y, 3);
				}), C(p), ue(p, (e) => L(w, e), () => j(w)), M((e) => E(l, e), [() => o()("draft.title") || "下書き"]), x(e, n);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var ui = k($, 2);
	i(ui, {
		get show() {
			return j(H);
		},
		variant: "top-right",
		children: (e, t) => {
			var n = or(), r = A(n, !0);
			M((e) => E(r, e), [() => o()("draft.saved") || "下書きを保存しました"]), x(e, n);
		},
		$$slots: { default: !0 }
	}), x(t, li), de(), c();
}
w(["click"]);
export { K as default };
