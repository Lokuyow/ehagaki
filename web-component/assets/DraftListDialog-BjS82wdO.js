import { $ as e, Aa as t, Ca as n, Ea as r, Gi as i, Ha as a, Oc as o, Tc as s, Va as c, Yc as l, at as u, dr as d, et as f, io as p, it as m, nt as h, rt as g, tt as ee, ua as _, wa as v, zt as y } from "./App-B3jIg9zH.js";
import { $ as te, A as ne, At as re, B as ie, D as ae, F as oe, J as b, K as x, M as se, Mt as S, Nt as C, Q as w, R as T, U as E, V as D, Z as O, _t as ce, a as le, f as ue, gt as k, ht as A, it as j, kt as de, lt as M, mt as N, n as et, o as tt, pt as P, q as nt, r as F, s as rt, t as it, ut as at, wt as I, x as ot, xt as L, yt as R, z as st } from "./index-client-B10c4WQM.js";
import { t as ct } from "./EmptyStamp-BN7ku1dg.js";
import { t as lt } from "./InfoPopoverButton-CfnBmI0T.js";
import { n as ut } from "./listEdgeObserver-CuC4q6YD.js";
import { t as z } from "./domSanitizer-Dmz5-hoC.js";
function B(e) {
	return e ? z(e).trim() : "";
}
function V(e) {
	return e.length <= 16 ? e : o(e, 10, 4);
}
function H(e) {
	var i;
	return v(e.referencedEvent?.kind) && !r(e.referencedEvent) ? V(e.eventId) : (n(e) ? e.authorDisplayName?.trim() : null) || ((i = t(e)) ? s(i) : "") || V(e.eventId);
}
function U(e) {
	return v(e.referencedEvent?.kind) ? B(r(e.referencedEvent)?.comment) : B(e.referencedEvent && i(e.referencedEvent));
}
function W(e) {
	return "reply" in e || "quotes" in e;
}
function G(e, t, n) {
	let r = m(e.content, e.galleryItems, n), i = r.firstLine.trim(), a = [];
	r.hasImage && a.push(t.image), r.hasVideo && a.push(t.video), r.hasAudio && a.push(t.audio);
	let o = a.join("");
	if (!i) return o;
	if (!o) return i.length > 50 ? `${i.substring(0, 50)}...` : i;
	let s = `${i} ${o}`;
	if (s.length <= 50) return s;
	let c = 50 - o.length - 4;
	return c > 0 ? `${i.substring(0, c)}... ${o}` : o;
}
function dt(e, t, n = document) {
	var r, i;
	let a = [];
	if (e.channelData) {
		let n = u(e.channelData);
		a.push({
			kind: "channel",
			label: t.channel,
			name: function(e) {
				let t = u(e);
				return t.name?.trim() || `ID: ${V(t.eventId)}`;
			}(e.channelData),
			detail: B(n.about)
		});
	}
	let o = (r = e.replyQuoteData) ? W(r) ? r.reply ?? null : r.mode === "reply" ? r : null : null;
	o && a.push({
		kind: "reply",
		label: t.reply,
		name: H(o),
		detail: U(o)
	}), ((i = e.replyQuoteData) ? W(i) ? i.quotes : i.mode === "quote" ? [i] : [] : []).forEach((e) => {
		a.push({
			kind: "quote",
			label: t.quote,
			name: H(e),
			detail: U(e)
		});
	});
	let s = G(e, t, n);
	return {
		title: a.length > 0 ? a.map((e) => `${e.label}: ${e.name}`).join(" / ") : s || e.preview,
		bodyPreview: s,
		contexts: a
	};
}
var en = b("<div class=\"save-draft-icon svg-icon svelte-1gnpyqn\"></div> <span class=\"btn-text\"> </span>", 1), tn = b("<div class=\"xmark-icon svg-icon svelte-1gnpyqn\"></div>"), nn = b("<div class=\"dialog-footer-actions svelte-1gnpyqn\"><!></div> <!>", 1), rn = b("<div class=\"trash-icon svg-icon svelte-1gnpyqn\"></div> <span class=\"delete-all-label\"> </span>", 1), an = b("<div class=\"load-error svelte-1gnpyqn\"><div role=\"alert\"> </div> <!></div>"), on = b("<div class=\"empty-message svelte-1gnpyqn\"> </div>"), sn = b("<span class=\"empty-draft-icon svg-icon svelte-1gnpyqn\"></span>"), cn = b("<div class=\"thumbtack-icon svg-icon svelte-1gnpyqn\"></div>"), ln = b("<span class=\"context-detail svelte-1gnpyqn\"> </span>"), un = b("<span><span class=\"preview-mode-icon svg-icon svelte-1gnpyqn\"></span> <span class=\"context-name svelte-1gnpyqn\"> </span> <!></span>"), dn = b("<span class=\"draft-preview svelte-1gnpyqn\"> </span>"), er = b("<span class=\"draft-context-list svelte-1gnpyqn\"></span> <!>", 1), tr = b("<div class=\"trash-icon svg-icon svelte-1gnpyqn\"></div>"), nr = b("<li class=\"draft-item svelte-1gnpyqn\"><!> <button type=\"button\" class=\"draft-content svelte-1gnpyqn\"><span class=\"draft-main svelte-1gnpyqn\"><!></span> <span class=\"draft-timestamp svelte-1gnpyqn\"> </span></button> <!></li>"), rr = b("<div class=\"draft-list-sentinel svelte-1gnpyqn\" aria-hidden=\"true\"></div>"), ir = b("<ul class=\"draft-list svelte-1gnpyqn\"></ul> <!>", 1), ar = b("<div class=\"dialog-heading-container svelte-1gnpyqn\"><div class=\"dialog-heading-wrapper svelte-1gnpyqn\"><h3 class=\"dialog-heading svelte-1gnpyqn\"> </h3> <!></div> <!></div> <div class=\"draft-list-container svelte-1gnpyqn\"><!></div>", 1), or = b("<div> </div>"), sr = b("<!> <!>", 1), cr = {
	hash: "svelte-1gnpyqn",
	code: ".draft-list-dialog {max-height:calc(100svh - 32px);overflow:hidden;}.draft-list-dialog .dialog-content {padding:0;flex:1 1 auto;min-height:0;overflow:hidden;}.dialog-heading-container.svelte-1gnpyqn {display:flex;justify-content:space-between;align-items:center;margin:0;padding:18px 16px;font-size:1.25rem;font-weight:700;color:var(--text);width:100%;border-bottom:1px solid var(--border-hr);}.dialog-heading-wrapper.svelte-1gnpyqn {display:flex;align-items:center;}.dialog-heading.svelte-1gnpyqn {margin:0;}.draft-list-container.svelte-1gnpyqn {width:100%;flex:1 1 auto;min-height:0;overflow-y:auto;}.draft-list-sentinel.svelte-1gnpyqn {height:1px;}.dialog-footer-actions.svelte-1gnpyqn {display:flex;flex-direction:column;width:100%;}.save-draft-button {width:100%;height:50px;justify-content:center;}.save-draft-icon.svelte-1gnpyqn {width:24px;height:24px;mask-image:var(--ehagaki-icon-736176655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.empty-message.svelte-1gnpyqn {display:flex;justify-content:center;align-items:center;height:100px;color:var(--text-muted);font-size:1rem;}.load-error.svelte-1gnpyqn {display:grid;justify-items:center;gap:12px;padding:24px 16px;color:var(--text-muted);text-align:center;}.draft-list.svelte-1gnpyqn {list-style:none;margin:0;padding:0;width:100%;}.draft-item.svelte-1gnpyqn {display:flex;align-items:stretch;min-height:50px;border-bottom:1px solid var(--border-hr);&:last-child {border-bottom:none;}.delete-button {width:50px;height:auto;--btn-bg: var(--dialog-bg);.trash-icon:where(.svelte-1gnpyqn) {width:24px;height:24px;}}.pin-button {width:44px;height:auto;--btn-bg: var(--dialog-bg);.thumbtack-icon:where(.svelte-1gnpyqn) {width:20px;height:20px;opacity:0.38;transition:opacity 0.15s ease;}&.pinned .thumbtack-icon {opacity:1;}}button.draft-content:where(.svelte-1gnpyqn) {flex:1;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;--btn-bg: var(--dialog-bg);border:none;cursor:pointer;text-align:start;color:var(--text);font-size:1rem;min-width:0;height:auto;}}.draft-main.svelte-1gnpyqn {flex:1;display:grid;gap:6px;min-width:0;}.draft-preview.svelte-1gnpyqn {display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.draft-preview.svelte-1gnpyqn {font-size:1rem;color:var(--text);}.draft-context-list.svelte-1gnpyqn {display:grid;gap:4px;min-width:0;}.draft-context-row.svelte-1gnpyqn {display:flex;align-items:center;gap:6px;min-width:0;color:var(--text-muted);font-size:0.9rem;line-height:1.3;}.preview-mode-icon.svelte-1gnpyqn {width:18px;height:18px;flex-shrink:0;color:inherit;--svg: currentColor;--icon-hover-color: currentColor;--icon-selected-hover-color: currentColor;}.channel-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-666f72756d5f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.reply-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-636861745f627562626c655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.quote-context.svelte-1gnpyqn .preview-mode-icon:where(.svelte-1gnpyqn) {mask-image:var(--ehagaki-icon-666f726d61745f71756f74655f323464705f3030303030305f46494c4c315f776768743430305f47524144305f6f70737a32342e737667);}.context-name.svelte-1gnpyqn,\n    .context-detail.svelte-1gnpyqn {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.context-name.svelte-1gnpyqn {flex:1 1 auto;min-width:3em;}.channel-context.svelte-1gnpyqn .context-name:where(.svelte-1gnpyqn) {flex:0 1 auto;min-width:0;}.context-detail.svelte-1gnpyqn {flex:0 1 auto;min-width:0;color:var(--text-muted);}.channel-context.svelte-1gnpyqn .context-detail:where(.svelte-1gnpyqn) {flex:1 1 0;}.draft-timestamp.svelte-1gnpyqn {flex-shrink:0;font-size:1rem;font-weight:400;color:var(--text-muted);}.trash-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-64656c6574655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.empty-draft-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-656469745f6e6f74655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.thumbtack-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-6b6565705f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}.xmark-icon.svelte-1gnpyqn {mask-image:var(--ehagaki-icon-636c6f73655f323464705f3030303030305f46494c4c305f776768743430305f47524144305f6f70737a32342e737667);}"
};
function K(t, n) {
	re(n, !0), se(t, cr);
	let r = () => rt(l, "$_", i), [i, o] = tt(), s = F(n, "show", 15, !1), u = F(n, "pubkeyHex", 3, null), m = typeof IntersectionObserver < "u", v = L(ce([])), b = L(20), w = L(null), z = I(() => m ? j(v).slice(0, j(b)) : j(v)), B = L("idle"), V = L("loading"), H = L(void 0), U = L(!1), W, G = 0, K = 0, q = !1;
	function lr() {
		return {
			channel: r()("channelComposer.selected_label") || "チャンネル",
			reply: r()("replyQuote.reply_label") || "返信",
			quote: r()("replyQuote.quote_label") || "引用",
			image: r()("draft.media.image") || "[画像]",
			video: r()("draft.media.video") || "[動画]",
			audio: r()("draft.media.audio") || "[音声]"
		};
	}
	let ur = I(() => d.postStatus), dr = I(() => d.isUploading), J = I(() => j(V) === "ready" && j(H) !== void 0 && j(H) === u()), ei = I(() => !n.canSaveDraft || j(ur).sending || j(dr) || j(B) !== "idle" || !j(J)), Y = I(() => j(B) !== "idle" || !j(J));
	function X() {
		s(!1), n.onClose?.();
	}
	_(() => s(), X, !0);
	function ti() {
		W !== void 0 && (clearTimeout(W), W = void 0);
	}
	async function Z(e, t = !1) {
		if (!s() || e !== u()) return;
		let n = ++G;
		R(V, "loading"), t && (R(v, [], !0), R(H, void 0));
		try {
			let t = await h({ pubkeyHex: e });
			!q && s() && e === u() && n === G && (R(v, t, !0), R(H, e, !0), R(V, "ready"));
		} catch (t) {
			!q && s() && e === u() && n === G && (R(v, [], !0), R(H, void 0), R(V, "failed")), console.error("下書き一覧の読み込みに失敗:", t);
		}
	}
	function ni(e) {
		s() && e.pubkeyHex === u() && (ti(), R(U, !0), W = setTimeout(() => {
			q || (R(U, !1), W = void 0);
		}, 2e3), Z(e.pubkeyHex));
	}
	et(() => n.subscribeToDraftSaveCompleted(ni)), it(() => {
		q = !0, G += 1, K += 1, ti();
	}), at(() => {
		let e = u();
		R(b, 20), s() ? (K += 1, R(B, "idle"), Z(e, !0)) : (G += 1, K += 1, R(v, [], !0), R(H, void 0), R(V, "loading"), R(B, "idle"));
	});
	async function ri() {
		if (j(ei)) return;
		let e = u(), t = ++K;
		R(B, "saving");
		try {
			await n.onSaveDraft();
		} finally {
			!q && t === K && e === u() && R(B, "idle");
		}
	}
	async function Q(e) {
		if (j(Y) || j(H) === void 0 || j(H) !== u()) return;
		let t = j(H), n = ++K;
		R(B, "mutating-list");
		try {
			if (await e({ pubkeyHex: t }), q || n !== K || t !== u()) return;
			await Z(t);
		} catch (e) {
			console.error("下書き一覧の更新に失敗:", e);
		} finally {
			!q && n === K && t === u() && R(B, "idle");
		}
	}
	async function ii(e) {
		await Q((t) => f(e, t));
	}
	async function ai(e) {
		await Q((t) => g(e.id, !e.pinned, t));
	}
	async function oi() {
		await Q((t) => e(t));
	}
	function si() {
		s() && j(V) === "failed" && Z(u(), !0);
	}
	function ci() {
		return !s() || !j(J) || j(b) >= j(v).length ? !1 : (R(b, j(b) + 20), !0);
	}
	var li = sr(), $ = N(li);
	{
		let e = (e) => {
			var t = nn(), n = N(t), i = P(n);
			{
				let e = I(() => r()("draft.save") || "下書き保存");
				c(i, {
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
						var n = en(), i = k(N(n), 2), a = A(i, !0);
						M((e) => E(a, e), [() => r()("draft.save") || "下書き保存"]), x(e, n);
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
						let t = I(() => r()("global.close") || "閉じる");
						c(e, le(n, {
							className: "modal-close",
							shape: "square",
							get ariaLabel() {
								return j(t);
							},
							children: (e, t) => {
								var n = tn();
								M((e) => ot(n, "aria-label", e), [() => r()("global.close") || "閉じる"]), x(e, n);
							},
							$$slots: { default: !0 }
						}));
					}
				};
				oe(a, () => p, (t, n) => {
					n(t, {
						child: e,
						$$slots: { child: !0 }
					});
				});
			}
			x(e, t);
		}, t = I(() => r()("draft.list_title") || "下書き一覧"), i = I(() => r()("draft.list_description") || "保存した下書きを選択して復元");
		y($, {
			onOpenChange: (e) => !e && X(),
			get title() {
				return j(t);
			},
			get description() {
				return j(i);
			},
			contentClass: "draft-list-dialog",
			footerVariant: "close-button",
			initialFocus: "content",
			get open() {
				return s();
			},
			set open(e) {
				s(e);
			},
			footer: e,
			children: (e, t) => {
				var i = ar(), a = N(i), o = P(a), l = P(o), d = A(l, !0), f = k(l, 2);
				{
					let e = I(() => r()("draft.info") || "下書き情報");
					lt(f, {
						side: "bottom",
						sideOffset: 8,
						get ariaLabel() {
							return j(e);
						},
						children: (e, t) => {
							S();
							var n = O();
							M((e) => E(n, e), [() => r()("draft.info") || "下書きはブラウザに保存されます。ブラウザのデータを削除したり、ログアウトすると下書きは削除されます。"]), x(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				C(o);
				var p = k(o, 2);
				{
					let e = I(() => r()("draft.delete_all") || "全て削除");
					c(p, {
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
							var n = rn(), i = k(N(n), 2), a = A(i, !0);
							M((e) => E(a, e), [() => r()("draft.delete_all") || "全て削除"]), x(e, n);
						},
						$$slots: { default: !0 }
					});
				}
				C(a);
				var m = k(a, 2), h = P(m), g = (e) => {
					var t = an(), n = P(t), i = A(n, !0), a = k(n, 2);
					{
						let e = I(() => r()("draft.retry_load") || "再試行");
						c(a, {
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
								M((e) => E(n, e), [() => r()("draft.retry_load") || "再試行"]), x(e, n);
							},
							$$slots: { default: !0 }
						});
					}
					C(t), M((e) => E(i, e), [() => r()("draft.load_failed") || "下書き一覧を読み込めませんでした。"]), x(e, t);
				}, _ = (e) => {
					var t = on(), n = A(t, !0);
					M((e) => E(n, e), [() => r()("loadingPlaceholder.loading") || "読み込み中..."]), x(e, t);
				}, y = (e) => {
					ct(e, {
						icon: (e) => {
							var t = sn();
							x(e, t);
						},
						children: (e, t) => {
							S();
							var n = O();
							M((e) => E(n, e), [() => r()("draft.no_drafts") || "下書きがありません"]), x(e, n);
						},
						$$slots: {
							icon: !0,
							default: !0
						}
					});
				}, re = (e) => {
					var t = ir(), i = N(t);
					T(i, 21, () => j(z), (e) => e.id, (e, t) => {
						let i = I(() => dt(j(t), lr(), document));
						var a = nr(), o = P(a);
						{
							let e = I(() => `pin-button ${j(t).pinned ? "pinned" : ""}`), n = I(() => j(t).pinned ? r()("draft.unpin") || "ピン留めを解除" : r()("draft.pin") || "ピン留め"), i = I(() => j(t).pinned ? "true" : "false");
							c(o, {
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
									var n = cn();
									x(e, n);
								},
								$$slots: { default: !0 }
							});
						}
						var s = k(o, 2), l = P(s), d = P(l), f = (e) => {
							var t = er(), n = N(t);
							T(n, 21, () => j(i).contexts, st, (e, t) => {
								var n = un();
								let r;
								var i = k(P(n), 2), a = A(i, !0), o = k(i, 2), s = (e) => {
									var n = ln(), r = A(n, !0);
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
							}), C(n);
							var r = k(n, 2), a = (e) => {
								var t = dn(), n = A(t, !0);
								M(() => E(n, j(i).bodyPreview)), x(e, t);
							};
							D(r, (e) => {
								j(i).bodyPreview && e(a);
							}), x(e, t);
						}, p = (e) => {
							var t = dn(), n = A(t, !0);
							M(() => E(n, j(i).title)), x(e, t);
						};
						D(d, (e) => {
							j(i).contexts.length > 0 ? e(f) : e(p, -1);
						}), C(l);
						var m = k(l, 2), h = A(m, !0);
						C(s);
						var g = k(s, 2);
						{
							let e = I(() => r()("draft.delete") || "削除");
							c(g, {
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
						C(a), M((e) => {
							s.disabled = j(Y), E(h, e);
						}, [() => ee(j(t).timestamp)]), te("click", s, () => function(e) {
							j(Y) || j(H) !== u() || (n.onApplyDraft(e), X());
						}(j(t))), x(e, a);
					}), C(i);
					var a = k(i, 2), o = (e) => {
						var t = nt(), n = N(t);
						ie(n, () => j(b), (e) => {
							var t = rr();
							ne(t, () => (e) => ut(j(w), e, ci)), x(e, t);
						}), x(e, t);
					};
					D(a, (e) => {
						s() && j(z).length < j(v).length && e(o);
					}), x(e, t);
				};
				D(h, (e) => {
					j(V) === "failed" ? e(g) : j(V) === "loading" || j(H) !== u() ? e(_, 1) : j(V) === "ready" && j(H) === u() && j(v).length === 0 ? e(y, 2) : j(V) === "ready" && j(H) === u() && e(re, 3);
				}), C(m), ue(m, (e) => R(w, e), () => j(w)), M((e) => E(d, e), [() => r()("draft.title") || "下書き"]), x(e, i);
			},
			$$slots: {
				footer: !0,
				default: !0
			}
		});
	}
	var ui = k($, 2);
	a(ui, {
		get show() {
			return j(U);
		},
		variant: "top-right",
		children: (e, t) => {
			var n = or(), i = A(n, !0);
			M((e) => E(i, e), [() => r()("draft.saved") || "下書きを保存しました"]), x(e, n);
		},
		$$slots: { default: !0 }
	}), x(t, li), de(), o();
}
w(["click"]);
export { K as default };
