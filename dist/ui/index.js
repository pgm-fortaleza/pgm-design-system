import { Fragment as e, cloneElement as t, createContext as n, forwardRef as r, useCallback as i, useContext as a, useEffect as o, useId as s, useLayoutEffect as c, useMemo as l, useRef as u, useState as d, useSyncExternalStore as f } from "react";
import { Fragment as p, jsx as m, jsxs as h } from "react/jsx-runtime";
var g = {
	tooltip: "pgm-tooltip-UA7H96",
	open: "pgm-open-cK0c-u",
	surface: "pgm-surface-X2ssZV",
	top: "pgm-top-m2tnnD",
	topStart: "pgm-topStart-q0BZdz",
	topEnd: "pgm-topEnd-ogUJkO",
	bottom: "pgm-bottom-9Twz48",
	bottomStart: "pgm-bottomStart-EiTttZ",
	bottomEnd: "pgm-bottomEnd-bEOrLB"
}, _ = {
	top: g.top,
	"top-start": g.topStart,
	"top-end": g.topEnd,
	bottom: g.bottom,
	"bottom-start": g.bottomStart,
	"bottom-end": g.bottomEnd
};
function v({ children: e, text: n, placement: r = "top", describes: i = !0, className: a }) {
	let [o, c] = d(!1), l = s(), u = i ? [e.props["aria-describedby"], l].filter(Boolean).join(" ") : e.props["aria-describedby"], f = [
		g.tooltip,
		_[r],
		o ? g.open : void 0,
		a
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ h("span", {
		className: f,
		onBlur: (e) => {
			e.currentTarget.contains(e.relatedTarget) || c(!1);
		},
		onFocus: () => c(!0),
		onKeyDown: (e) => {
			e.key === "Escape" && c(!1);
		},
		onMouseEnter: () => c(!0),
		onMouseLeave: () => c(!1),
		children: [t(e, { "aria-describedby": u || void 0 }), /* @__PURE__ */ m("span", {
			className: g.surface,
			id: l,
			role: "tooltip",
			"aria-hidden": !i || !o,
			children: n
		})]
	});
}
var y = {
	iconButton: "pgm-iconButton-JAF-aL",
	standard: "pgm-standard-TKjxpO",
	outlined: "pgm-outlined-eT6Kl0",
	filled: "pgm-filled-DoiQ0A",
	tonal: "pgm-tonal--DwqBU",
	unselected: "pgm-unselected-8rpL2a",
	selected: "pgm-selected--BRg5D",
	extraSmall: "pgm-extraSmall-jk53mg",
	small: "pgm-small-1mgH-H",
	medium: "pgm-medium--YYLUS",
	large: "pgm-large-jZ1eKX",
	extraLarge: "pgm-extraLarge-TNvdUU",
	narrow: "pgm-narrow-ZorKdC",
	wide: "pgm-wide-UzQHiK",
	round: "pgm-round-WMPPp2",
	square: "pgm-square-YB2x5m",
	icon: "pgm-icon-2DDWye",
	visuallyHidden: "pgm-visuallyHidden-hf5qz8"
}, b = {
	standard: y.standard,
	filled: y.filled,
	tonal: y.tonal,
	outlined: y.outlined
}, x = {
	"extra-small": y.extraSmall,
	small: y.small,
	medium: y.medium,
	large: y.large,
	"extra-large": y.extraLarge
}, S = {
	narrow: y.narrow,
	default: void 0,
	wide: y.wide
}, C = r(function(e, t) {
	let { icon: n, label: r, variant: i = "standard", size: a = "small", width: o = "default", shape: s = "round", density: c, selected: l, softDisabled: u = !1, tooltip: d = !1, type: f = "button", className: p, onClick: g, ..._ } = e, C = l !== void 0, w = /* @__PURE__ */ h("button", {
		..._,
		ref: t,
		type: f,
		"aria-pressed": C ? l : void 0,
		"aria-disabled": u || void 0,
		"data-pgm-density": c === void 0 ? void 0 : String(c),
		onClick: u ? (e) => e.preventDefault() : g,
		className: [
			y.iconButton,
			b[i],
			x[a],
			S[o],
			s === "square" ? y.square : y.round,
			C ? l ? y.selected : y.unselected : void 0,
			p
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ m("span", {
			className: y.icon,
			"aria-hidden": "true",
			children: n
		}), /* @__PURE__ */ m("span", {
			className: y.visuallyHidden,
			children: r
		})]
	});
	return d ? /* @__PURE__ */ m(v, {
		text: r,
		describes: !1,
		placement: d === !0 ? "top" : d,
		children: w
	}) : w;
});
// src/components/internal/useMediaQuery.ts
function w(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function") return;
	let t = window.matchMedia(e);
	return t && typeof t.matches == "boolean" ? t : void 0;
}
function T(e, t = !1) {
	let n = i((t) => {
		let n = w(e);
		return n ? typeof n.addEventListener == "function" ? (n.addEventListener("change", t), () => n.removeEventListener("change", t)) : typeof n.addListener == "function" ? (n.addListener(t), () => n.removeListener(t)) : () => void 0 : () => void 0;
	}, [e]);
	return f(n, () => w(e)?.matches ?? t, () => t);
}
// src/components/internal/mergeRefs.ts
function E(...e) {
	return (t) => {
		for (let n of e) typeof n == "function" ? n(t) : n && (n.current = t);
	};
}
// src/components/internal/useModalDialog.ts
var D = "data-closing";
function O(e) {
	e.removeAttribute(D), e.open && e.close();
}
function k(e, t, n = !0) {
	let r = u(null), i = u(!1);
	return o(() => {
		let t = r.current;
		if (!t) return;
		if (e) {
			t.removeAttribute(D), t.open || t.showModal();
			let { overflow: e } = document.body.style;
			return document.body.style.overflow = "hidden", () => {
				document.body.style.overflow = e;
			};
		}
		if (!t.open) return;
		t.setAttribute(D, "");
		let n = window.getComputedStyle(t).animationName;
		if (!n || n === "none") {
			O(t);
			return;
		}
		let i = window.setTimeout(() => O(t), 1e3), a = (e) => {
			e.target !== t || e.pseudoElement || (window.clearTimeout(i), O(t));
		};
		return t.addEventListener("animationend", a), () => {
			window.clearTimeout(i), t.removeEventListener("animationend", a);
		};
	}, [e]), {
		ref: r,
		onCancel: (e) => {
			e.preventDefault(), n && t();
		},
		onMouseDown: (e) => {
			i.current = e.target === e.currentTarget;
		},
		onClick: (e) => {
			n && i.current && e.target === e.currentTarget && t(), i.current = !1;
		}
	};
}
function A(e, t, n, r = 64) {
	let i = u(null);
	return {
		onTouchStart: (t) => {
			let n = t.touches[0];
			i.current = e === "x" ? n.clientX : n.clientY;
		},
		onTouchMove: (a) => {
			if (i.current === null) return;
			let o = a.touches[0];
			((e === "x" ? o.clientX : o.clientY) - i.current) * t > r && (i.current = null, n());
		},
		onTouchEnd: () => {
			i.current = null;
		}
	};
}
var j = {
	drawer: "pgm-drawer-M4F4Bi",
	standard: "pgm-standard-Jvo048",
	modal: "pgm-modal-WCBIvn",
	enter: "pgm-enter-Cq73pv",
	leave: "pgm-leave-d1C0q4",
	"fade-in": "pgm-fade-in-D4h2XL",
	"fade-out": "pgm-fade-out-WgEFKJ",
	header: "pgm-header-x6AEmE",
	nav: "pgm-nav-c1qVRt",
	headline: "pgm-headline-B-MgAc",
	section: "pgm-section-BgWQV9",
	item: "pgm-item-q-6wFW",
	sectionLabel: "pgm-sectionLabel-lJY9WD",
	active: "pgm-active-yNTMs3",
	label: "pgm-label-hvaKc0",
	badge: "pgm-badge-yIsWQ6",
	divider: "pgm-divider-J8xAIF",
	footer: "pgm-footer-LtvXXz",
	icon: "pgm-icon-eYY8-q"
}, M = n({ navigate: () => void 0 }), N = /* @__PURE__ */ m("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ m("path", { d: "M3 18v-2h13v2H3Zm16.6-1L14.6 12l5-5L21 8.4 17.4 12l3.6 3.6-1.4 1.4ZM3 13v-2h10v2H3Zm0-5V6h13v2H3Z" })
}), ee = r(function(e, t) {
	let { label: n, variant: r = "standard", open: i = !1, onClose: a = () => void 0, closeLabel: o, headline: s, header: c, footer: u, renderLink: d, className: f, children: g, ..._ } = e, v = r === "modal", y = k(v && i, a), b = A("x", -1, a), x = l(() => E(y.ref, t), [y.ref, t]), S = /* @__PURE__ */ h(p, { children: [
		(o || c) && v && /* @__PURE__ */ h("div", {
			className: j.header,
			children: [o && /* @__PURE__ */ m(C, {
				label: o,
				icon: N,
				onClick: a
			}), c]
		}),
		!v && c && /* @__PURE__ */ m("div", {
			className: j.header,
			children: c
		}),
		/* @__PURE__ */ h("nav", {
			"aria-label": n,
			className: j.nav,
			children: [s && /* @__PURE__ */ m("div", {
				className: j.headline,
				children: s
			}), /* @__PURE__ */ m(M.Provider, {
				value: {
					navigate: v ? a : () => void 0,
					renderLink: d
				},
				children: g
			})]
		}),
		u && /* @__PURE__ */ m("div", {
			className: j.footer,
			children: u
		})
	] });
	return v ? /* @__PURE__ */ m("dialog", {
		..._,
		...y,
		ref: x,
		onMouseDown: (e) => {
			y.onMouseDown(e), _.onMouseDown?.(e);
		},
		onClick: (e) => {
			y.onClick(e), _.onClick?.(e);
		},
		"aria-label": n,
		className: [
			j.drawer,
			j.modal,
			f
		].filter(Boolean).join(" "),
		...b,
		children: S
	}) : /* @__PURE__ */ m("div", {
		..._,
		ref: t,
		className: [
			j.drawer,
			j.standard,
			f
		].filter(Boolean).join(" "),
		children: S
	});
}), te = ({ children: e, ...t }) => /* @__PURE__ */ m("a", {
	...t,
	children: e
}), ne = r(function(e, t) {
	let { href: n, icon: r, active: i = !1, badge: o, renderLink: s, onClick: c, className: l, children: u, ...d } = e, f = a(M);
	return (s ?? f.renderLink ?? te)({
		...d,
		ref: t,
		href: n,
		"aria-current": i ? "page" : d["aria-current"],
		className: [
			j.item,
			i ? j.active : void 0,
			l
		].filter(Boolean).join(" "),
		onClick: (e) => {
			c?.(e), e.defaultPrevented || f.navigate();
		},
		children: /* @__PURE__ */ h(p, { children: [
			r && /* @__PURE__ */ m("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${j.icon}`,
				children: r
			}),
			/* @__PURE__ */ m("span", {
				className: j.label,
				children: u
			}),
			o != null && /* @__PURE__ */ m("span", {
				className: j.badge,
				children: o
			})
		] })
	});
}), re = r(function(e, t) {
	let { label: n, className: r, children: i, ...a } = e, o = s();
	return /* @__PURE__ */ h("div", {
		role: "group",
		"aria-labelledby": o,
		...a,
		ref: t,
		className: [j.section, r].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ m("span", {
			id: o,
			className: j.sectionLabel,
			children: n
		}), i]
	});
});
function ie() {
	return /* @__PURE__ */ m("hr", { className: j.divider });
}
var P = {
	shell: "pgm-shell--xp0OC",
	withNavigation: "pgm-withNavigation-zxLKZ9",
	compact: "pgm-compact-YAhTby",
	topBar: "pgm-topBar-iW4BxL",
	navigation: "pgm-navigation-Il8mb5",
	drawer: "pgm-drawer-g7ZcYW",
	content: "pgm-content-6ttS-C",
	skip: "pgm-skip-CEahqQ"
}, ae = n({
	compact: !1,
	hasNavigation: !1,
	navigationOpen: !1,
	openNavigation: () => void 0,
	closeNavigation: () => void 0,
	toggleNavigation: () => void 0
});
function oe() {
	return a(ae);
}
var se = r(function(e, t) {
	let { topBar: n, navigation: r, navigationLabel: a = "Navegação principal", navigationHeadline: o, navigationHeader: c, navigationFooter: u, closeNavigationLabel: f = "Fechar menu", renderLink: p, compactBreakpoint: g = 840, compact: _, navigationOpen: v, onNavigationOpenChange: y, skipLinkLabel: b = "Pular para o conteúdo", contentClassName: x, className: S, children: C, ...w } = e, E = T(`(max-width: ${g - .02}px)`), D = _ ?? E, [O, k] = d(!1), A = D && (v ?? O), j = r != null, M = `${s()}-main`, N = i((e) => {
		v === void 0 && k(e), y?.(e);
	}, [v, y]), te = l(() => ({
		compact: D,
		hasNavigation: j,
		navigationOpen: A,
		openNavigation: () => N(!0),
		closeNavigation: () => N(!1),
		toggleNavigation: () => N(!A)
	}), [
		D,
		j,
		A,
		N
	]);
	return /* @__PURE__ */ m(ae.Provider, {
		value: te,
		children: /* @__PURE__ */ h("div", {
			...w,
			ref: t,
			className: [
				P.shell,
				D ? P.compact : void 0,
				j ? P.withNavigation : void 0,
				S
			].filter(Boolean).join(" "),
			children: [
				/* @__PURE__ */ m("a", {
					className: P.skip,
					href: `#${M}`,
					children: b
				}),
				n && /* @__PURE__ */ m("div", {
					className: P.topBar,
					children: n
				}),
				j && (D ? /* @__PURE__ */ m(ee, {
					variant: "modal",
					label: a,
					open: A,
					onClose: () => N(!1),
					closeLabel: f,
					headline: o,
					header: c,
					footer: u,
					renderLink: p,
					className: P.drawer,
					children: r
				}) : /* @__PURE__ */ m("div", {
					className: P.navigation,
					children: /* @__PURE__ */ m(ee, {
						label: a,
						headline: o,
						header: c,
						footer: u,
						renderLink: p,
						className: P.drawer,
						children: r
					})
				})),
				/* @__PURE__ */ m("main", {
					id: M,
					tabIndex: -1,
					className: [P.content, x].filter(Boolean).join(" "),
					children: C
				})
			]
		})
	});
}), ce = /* @__PURE__ */ m("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ m("path", { d: "M3 18v-2h18v2H3Zm0-5v-2h18v2H3Zm0-5V6h18v2H3Z" })
}), le = r(function(e, t) {
	let { label: n = "Abrir menu", icon: r = ce, ...i } = e, a = oe();
	return !a.compact || !a.hasNavigation ? null : /* @__PURE__ */ m(C, {
		...i,
		ref: t,
		label: n,
		icon: r,
		"aria-haspopup": "dialog",
		"aria-expanded": a.navigationOpen,
		onClick: a.toggleNavigation
	});
}), ue = {
	avatar: "pgm-avatar-3xMuZs",
	extraSmall: "pgm-extraSmall-3mdSou",
	small: "pgm-small-7vy-3E",
	medium: "pgm-medium-C-r6w5",
	large: "pgm-large-o6L9Bv",
	image: "pgm-image-ieqGpz",
	icon: "pgm-icon-zRtulx"
}, de = {
	"extra-small": ue.extraSmall,
	small: ue.small,
	medium: ue.medium,
	large: ue.large
}, fe = /* @__PURE__ */ new Set([
	"da",
	"das",
	"de",
	"di",
	"do",
	"dos",
	"e"
]);
function F(e) {
	let t = e.trim().split(/\s+/).filter((e) => e && !fe.has(e.toLowerCase()));
	return t.length === 0 ? "" : ((Array.from(t[0])[0] ?? "") + (t.length > 1 ? Array.from(t[t.length - 1])[0] ?? "" : "")).toLocaleUpperCase("pt-BR");
}
var I = /* @__PURE__ */ m("svg", {
	viewBox: "0 0 24 24",
	width: "1em",
	height: "1em",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ m("path", { d: "M12 12q-1.65 0-2.83-1.18Q8 9.65 8 8t1.17-2.82Q10.35 4 12 4t2.83 1.18Q16 6.35 16 8t-1.17 2.82Q13.65 12 12 12Zm-8 8v-2.8q0-.85.44-1.56.43-.71 1.16-1.09 1.55-.78 3.15-1.16Q10.35 13 12 13t3.25.39q1.6.38 3.15 1.16.73.38 1.16 1.09.44.71.44 1.56V20H4Z" })
}), L = r(function(e, t) {
	let { name: n, src: r, icon: i, size: a = "medium", decorative: o = !1, className: s, ...c } = e, [l, u] = d(null), f = r && l !== r, p = n ? F(n) : "";
	return /* @__PURE__ */ m("span", {
		...c,
		ref: t,
		role: o ? void 0 : "img",
		"aria-label": o ? void 0 : n,
		"aria-hidden": o || void 0,
		className: [
			ue.avatar,
			de[a],
			s
		].filter(Boolean).join(" "),
		children: f ? /* @__PURE__ */ m("img", {
			className: ue.image,
			src: r,
			alt: "",
			onError: () => u(r)
		}) : p ? /* @__PURE__ */ m("span", {
			"aria-hidden": "true",
			children: p
		}) : /* @__PURE__ */ m("span", {
			"aria-hidden": "true",
			className: ue.icon,
			children: i ?? I
		})
	});
}), pe = {
	wrapper: "pgm-wrapper-DxhQKO",
	badge: "pgm-badge-RsuMzh",
	small: "pgm-small-s7dJqv",
	large: "pgm-large-GM6ZvE",
	anchored: "pgm-anchored-MJLWE0",
	visuallyHidden: "pgm-visuallyHidden-wEy4em"
};
// src/components/Badge/Badge.tsx
function me(e, t = 999) {
	return e > t ? `${t}+` : String(e);
}
var he = r(function(e, t) {
	let { count: n, max: r = 999, dot: i = !1, showZero: a = !1, label: o, className: s, children: c, ...l } = e, u = n !== void 0 && (n > 0 || a), d = u || i && n === void 0, f = !u, p = d ? /* @__PURE__ */ h("span", {
		...l,
		ref: t,
		className: [
			pe.badge,
			f ? pe.small : pe.large,
			c ? pe.anchored : void 0,
			s
		].filter(Boolean).join(" "),
		"aria-hidden": !o || void 0,
		children: [u && me(n, r), o && /* @__PURE__ */ m("span", {
			className: pe.visuallyHidden,
			children: o
		})]
	}) : null;
	return c ? /* @__PURE__ */ h("span", {
		className: pe.wrapper,
		children: [c, p]
	}) : p;
}), R = {
	sheet: "pgm-sheet-Okz1PH",
	enter: "pgm-enter-LIhKyZ",
	leave: "pgm-leave-tYDBbZ",
	"fade-in": "pgm-fade-in-KV38y9",
	"fade-out": "pgm-fade-out-qVIzhl",
	surface: "pgm-surface-Avq-Yj",
	handleArea: "pgm-handleArea-1NP72m",
	handle: "pgm-handle-GWCoKy",
	title: "pgm-title-i5Vuco",
	content: "pgm-content-RGtEaY"
}, ge = r(function({ open: e, onClose: t, title: n, label: r, dragHandle: i = !0, dismissible: a = !0, className: o, children: c, ...u }, d) {
	let f = s(), p = k(e, t, a), g = l(() => E(p.ref, d), [p.ref, d]), _ = A("y", 1, () => a && t(), 80);
	return /* @__PURE__ */ m("dialog", {
		...u,
		...p,
		ref: g,
		onMouseDown: (e) => {
			p.onMouseDown(e), u.onMouseDown?.(e);
		},
		onClick: (e) => {
			p.onClick(e), u.onClick?.(e);
		},
		"aria-labelledby": n ? f : void 0,
		"aria-label": n ? void 0 : r,
		className: [R.sheet, o].filter(Boolean).join(" "),
		children: /* @__PURE__ */ h("div", {
			className: R.surface,
			children: [
				i && /* @__PURE__ */ m("div", {
					className: R.handleArea,
					..._,
					children: /* @__PURE__ */ m("span", {
						"aria-hidden": "true",
						className: R.handle
					})
				}),
				n && /* @__PURE__ */ m("h2", {
					id: f,
					className: R.title,
					children: n
				}),
				/* @__PURE__ */ m("div", {
					className: R.content,
					children: c
				})
			]
		})
	});
}), _e = {
	breadcrumb: "pgm-breadcrumb-TVagKd",
	list: "pgm-list-0leIRP",
	item: "pgm-item-ZczhAj",
	link: "pgm-link-nDu8YG",
	text: "pgm-text-ZWlmP6",
	expand: "pgm-expand-G2JuZu",
	current: "pgm-current-EZHvh2",
	separator: "pgm-separator-qrUX-1"
}, ve = (e, t) => /* @__PURE__ */ m("a", { ...t }), z = r(function(e, t) {
	let { items: n, label: r = "Você está em", maxItems: i, expandLabel: a = "Mostrar o caminho completo", renderLink: s = ve, className: c, ...l } = e, [f, p] = d(!1), g = u(null), _ = u(!1);
	o(() => {
		f && _.current && (_.current = !1, g.current?.querySelectorAll("li")[1]?.querySelector("a, [tabindex]")?.focus());
	}, [f]);
	let v = !f && i !== void 0 && i >= 2 && n.length > i ? [
		n[0],
		null,
		...n.slice(n.length - (i - 1))
	] : n;
	return /* @__PURE__ */ m("nav", {
		...l,
		ref: t,
		"aria-label": r,
		className: [_e.breadcrumb, c].filter(Boolean).join(" "),
		children: /* @__PURE__ */ m("ol", {
			ref: g,
			className: _e.list,
			children: v.map((e, t) => {
				let n = t === v.length - 1;
				return /* @__PURE__ */ h("li", {
					className: _e.item,
					children: [t > 0 && /* @__PURE__ */ m("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${_e.separator}`,
						children: "chevron_right"
					}), e === null ? /* @__PURE__ */ m("button", {
						type: "button",
						className: _e.expand,
						"aria-label": a,
						onClick: () => {
							_.current = !0, p(!0);
						},
						children: "…"
					}) : n || !e.href ? /* @__PURE__ */ m("span", {
						className: n ? _e.current : _e.text,
						"aria-current": n ? "page" : void 0,
						children: e.label
					}) : s(e, {
						href: e.href,
						className: _e.link,
						children: e.label
					})]
				}, t);
			})
		})
	});
}), B = {
	button: "pgm-button-2ZuB7d",
	text: "pgm-text-IDK7tH",
	outlined: "pgm-outlined-jlrKyV",
	filled: "pgm-filled-inpPbv",
	tonal: "pgm-tonal-Seo7FI",
	elevated: "pgm-elevated-XOzEX6",
	unselected: "pgm-unselected-y-mhM9",
	selected: "pgm-selected-DYNjUp",
	error: "pgm-error-piEdSE",
	extraSmall: "pgm-extraSmall-SiAe4Y",
	small: "pgm-small-l39ohd",
	medium: "pgm-medium-KTxdkd",
	large: "pgm-large-6bsb72",
	extraLarge: "pgm-extraLarge-AjTCGQ",
	round: "pgm-round-McmJ9S",
	square: "pgm-square-uZuq2k",
	iconOnly: "pgm-iconOnly-WCpTSh",
	fullWidth: "pgm-fullWidth-36oJTK",
	icon: "pgm-icon--43u5r",
	label: "pgm-label-UJ3Ztm",
	visuallyHidden: "pgm-visuallyHidden-uQvElJ"
}, ye = {
	filled: B.filled,
	tonal: B.tonal,
	outlined: B.outlined,
	text: B.text,
	elevated: B.elevated
}, be = {
	"extra-small": B.extraSmall,
	small: B.small,
	medium: B.medium,
	large: B.large,
	"extra-large": B.extraLarge
}, V = r(function(e, t) {
	let { variant: n = "filled", tone: r = "default", size: i = "small", shape: a = "round", density: o, icon: s, trailingIcon: c, fullWidth: l = !1, disabled: u = !1, softDisabled: d = !1, selected: f, tooltip: g, tooltipPlacement: _ = "top", className: y, children: b, "aria-label": x, ...S } = e, C = b === void 0, w = f !== void 0 && n !== "text", T = u || d, E = [
		B.button,
		ye[n],
		r === "error" ? B.error : void 0,
		be[i],
		a === "square" ? B.square : B.round,
		w ? f ? B.selected : B.unselected : void 0,
		C ? B.iconOnly : void 0,
		l ? B.fullWidth : void 0,
		y
	].filter(Boolean).join(" "), D = /* @__PURE__ */ h(p, { children: [
		s && /* @__PURE__ */ m("span", {
			className: B.icon,
			"aria-hidden": "true",
			children: s
		}),
		C ? /* @__PURE__ */ m("span", {
			className: B.visuallyHidden,
			children: x
		}) : /* @__PURE__ */ m("span", {
			className: B.label,
			children: b
		}),
		c && /* @__PURE__ */ m("span", {
			className: B.icon,
			"aria-hidden": "true",
			children: c
		})
	] }), O = {
		"aria-label": C ? void 0 : x,
		"aria-pressed": w ? f : void 0,
		"data-pgm-density": o === void 0 ? void 0 : String(o),
		className: E
	}, k;
	if ("href" in S && S.href !== void 0) {
		let { href: e, onClick: n, ...r } = S;
		k = /* @__PURE__ */ m("a", {
			...r,
			...O,
			ref: t,
			href: T ? void 0 : e,
			role: T ? "link" : r.role,
			"aria-disabled": T || void 0,
			tabIndex: u ? -1 : r.tabIndex,
			onClick: T ? (e) => e.preventDefault() : n,
			children: D
		});
	} else {
		let { type: e = "button", onClick: n, ...r } = S;
		k = /* @__PURE__ */ m("button", {
			...r,
			...O,
			ref: t,
			type: e,
			disabled: u,
			"aria-disabled": d || void 0,
			onClick: d ? (e) => e.preventDefault() : n,
			children: D
		});
	}
	return g == null || g === !1 ? k : /* @__PURE__ */ m(v, {
		text: g,
		placement: _,
		describes: !(C && g === x),
		children: k
	});
}), H = {
	card: "pgm-card-Cb1o4n",
	filled: "pgm-filled-wikYwK",
	elevated: "pgm-elevated-5VEDwW",
	compact: "pgm-compact-38SGd0",
	flush: "pgm-flush-aiDZio",
	interactive: "pgm-interactive-B8Tah-",
	disabled: "pgm-disabled-0DApsJ",
	selected: "pgm-selected-CTvXQ9",
	header: "pgm-header-PTXf2d",
	headerIcon: "pgm-headerIcon--PkZVv",
	headerText: "pgm-headerText-lI4-IU",
	title: "pgm-title-mSgoon",
	subtitle: "pgm-subtitle-dBqgy5",
	headerActions: "pgm-headerActions-IQvOcX",
	actions: "pgm-actions-AUI-1j"
}, xe = {
	outlined: H.outlined,
	filled: H.filled,
	elevated: H.elevated
}, Se = {
	none: H.flush,
	compact: H.compact,
	normal: void 0
}, Ce = r(function(e, t) {
	let { variant: n = "outlined", padding: r = "normal", selected: i, disabled: a = !1, className: o, children: s, ...c } = e, l = "href" in c && c.href !== void 0 ? "link" : "onClick" in c && c.onClick ? "button" : null, u = [
		H.card,
		xe[n],
		Se[r],
		l ? H.interactive : void 0,
		i ? H.selected : void 0,
		a ? H.disabled : void 0,
		o
	].filter(Boolean).join(" ");
	if (l === "link") {
		let { href: e, onClick: n, ...r } = c;
		return /* @__PURE__ */ m("a", {
			...r,
			ref: t,
			className: u,
			href: a ? void 0 : e,
			role: a ? "link" : r.role,
			"aria-disabled": a || void 0,
			"aria-current": i ? "true" : r["aria-current"],
			onClick: a ? (e) => e.preventDefault() : n,
			children: s
		});
	}
	if (l === "button") {
		let { type: e = "button", ...n } = c;
		return /* @__PURE__ */ m("button", {
			...n,
			ref: t,
			type: e,
			className: u,
			disabled: a,
			"aria-pressed": i === void 0 ? n["aria-pressed"] : i,
			children: s
		});
	}
	return /* @__PURE__ */ m("div", {
		...c,
		ref: t,
		className: u,
		children: s
	});
}), we = r(function(e, t) {
	let { title: n, subtitle: r, icon: i, actions: a, headingLevel: o = 3, className: s, ...c } = e, l = `h${o}`;
	return /* @__PURE__ */ h("div", {
		...c,
		ref: t,
		className: [H.header, s].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ m("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${H.headerIcon}`,
				children: i
			}),
			/* @__PURE__ */ h("div", {
				className: H.headerText,
				children: [/* @__PURE__ */ m(l, {
					className: H.title,
					children: n
				}), r && /* @__PURE__ */ m("p", {
					className: H.subtitle,
					children: r
				})]
			}),
			a && /* @__PURE__ */ m("div", {
				className: H.headerActions,
				children: a
			})
		]
	});
}), Te = r(function(e, t) {
	let { align: n = "end", className: r, ...i } = e;
	return /* @__PURE__ */ m("div", {
		...i,
		ref: t,
		"data-align": n,
		className: [H.actions, r].filter(Boolean).join(" ")
	});
});
// src/components/internal/useStableId.ts
function Ee(e) {
	let t = s().replace(/:/g, "");
	return e ?? `pgm-${t}`;
}
var De = {
	root: "pgm-root-mY3qkL",
	error: "pgm-error-E-bmDc",
	control: "pgm-control-PxoNk8",
	input: "pgm-input-2kt-hM",
	disabled: "pgm-disabled-x7-egG",
	mark: "pgm-mark-MRzLEs",
	check: "pgm-check-4HYWnN",
	dash: "pgm-dash-5Dkdla",
	label: "pgm-label-cwRtIX"
}, Oe = r(function(e, t) {
	let { id: n, label: r, indeterminate: i = !1, error: a = !1, disabled: o, className: s, style: l, ...d } = e, f = Ee(n), p = u(null);
	return c(() => {
		p.current && (p.current.indeterminate = i);
	}, [i]), /* @__PURE__ */ h("label", {
		htmlFor: f,
		style: l,
		className: [
			De.root,
			a ? De.error : void 0,
			o ? De.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ h("span", {
			className: De.control,
			children: [/* @__PURE__ */ m("input", {
				...d,
				ref: E(t, p),
				id: f,
				type: "checkbox",
				disabled: o,
				"aria-invalid": a || void 0,
				className: De.input
			}), /* @__PURE__ */ h("svg", {
				className: De.mark,
				viewBox: "0 0 18 18",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ m("path", {
					className: De.check,
					d: "M7.1 12.6 3.5 9l1.3-1.3 2.3 2.3 6.1-6.1 1.3 1.3Z"
				}), /* @__PURE__ */ m("rect", {
					className: De.dash,
					x: "4",
					y: "8",
					width: "10",
					height: "2"
				})]
			})]
		}), r && /* @__PURE__ */ m("span", {
			className: De.label,
			children: r
		})]
	});
}), U = {
	chip: "pgm-chip-0nys-D",
	withLeading: "pgm-withLeading-wHZNIP",
	withTrailing: "pgm-withTrailing-Pt3Nmo",
	filter: "pgm-filter-MWwE96",
	input: "pgm-input-htC-Yo",
	selected: "pgm-selected-wzeTF8",
	elevated: "pgm-elevated-qeWy5F",
	disabled: "pgm-disabled-5Z-a8v",
	action: "pgm-action--EHB0h",
	label: "pgm-label-Ov9pgy",
	remove: "pgm-remove-PcFU2E",
	icon: "pgm-icon-dtR-Ki",
	trailing: "pgm-trailing-U8AjPK"
}, ke = (e, t) => /* @__PURE__ */ m("span", {
	"aria-hidden": "true",
	className: `material-symbols-rounded ${U.icon} ${t}`,
	children: e
}), Ae = r(function(e, t) {
	let { variant: n = "assist", icon: r, selected: i = !1, onSelectedChange: a, menu: o = !1, elevated: s = !1, onRemove: c, removeLabel: l, disabled: u = !1, type: d = "button", onClick: f, className: p, children: g, ..._ } = e, v = n === "filter", y = n === "input", b = v && i ? "check" : r, x = [
		U.chip,
		U[n],
		i ? U.selected : void 0,
		s ? U.elevated : void 0,
		b ? U.withLeading : void 0,
		o || y && c ? U.withTrailing : void 0,
		u ? U.disabled : void 0,
		p
	].filter(Boolean).join(" ");
	return y ? /* @__PURE__ */ h("span", {
		className: x,
		children: [
			b && ke(b, U.leading),
			/* @__PURE__ */ m("button", {
				..._,
				ref: t,
				type: d,
				disabled: u,
				className: U.action,
				onClick: f,
				onKeyDown: (e) => {
					_.onKeyDown?.(e), c && !e.defaultPrevented && (e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: g
			}),
			c && /* @__PURE__ */ m("button", {
				type: "button",
				disabled: u,
				className: U.remove,
				"aria-label": l ?? (typeof g == "string" ? `Remover ${g}` : "Remover"),
				onClick: c,
				onKeyDown: (e) => {
					(e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: ke("close", U.trailing)
			})
		]
	}) : /* @__PURE__ */ h("button", {
		..._,
		ref: t,
		type: d,
		disabled: u,
		"aria-pressed": v && !o ? i : void 0,
		"aria-haspopup": o ? "menu" : _["aria-haspopup"],
		className: x,
		onClick: (e) => {
			f?.(e), !e.defaultPrevented && v && !o && a?.(!i);
		},
		children: [
			b && ke(b, U.leading),
			/* @__PURE__ */ m("span", {
				className: U.label,
				children: g
			}),
			o && ke("arrow_drop_down", U.trailing)
		]
	});
}), W = {
	field: "pgm-field-1FTjgv",
	container: "pgm-container-TaPMzf",
	withLeading: "pgm-withLeading-6bV6Nc",
	withTrailing: "pgm-withTrailing-DEyIFT",
	multiline: "pgm-multiline-uMs266",
	body: "pgm-body-ubpFYd",
	control: "pgm-control-k34l8-",
	label: "pgm-label-eZKwj5",
	affix: "pgm-affix-mQKJrS",
	outline: "pgm-outline-ULeFMP",
	legend: "pgm-legend-tRqbeZ",
	floating: "pgm-floating-lNOcqq",
	focused: "pgm-focused-NatZND",
	error: "pgm-error-rPrdjQ",
	required: "pgm-required-CwtSOy",
	supporting: "pgm-supporting-gLarXN",
	counter: "pgm-counter-IDbhiR",
	disabled: "pgm-disabled-xMUN3j",
	icon: "pgm-icon-oSNIbL",
	errorIcon: "pgm-errorIcon-kd43BC"
};
// src/components/internal/Field.tsx
function je(e) {
	let { id: t, label: n, required: r = !1, disabled: i = !1, error: a = !1, supportingText: o, leadingIcon: s, trailingIcon: c, trailing: l, prefix: d, suffix: f, placeholder: p, multiline: g = !1, floating: _ = !1, focused: v = !1, counter: y, density: b, className: x, style: S, containerClassName: C, bodyClassName: w, containerRef: T, children: E } = e, D = u(null), O = typeof a == "string" && a ? a : o, k = O || y !== void 0 ? `${t}-supporting` : void 0, A = !!a, j = A && !c && !l;
	return /* @__PURE__ */ h("div", {
		"data-pgm-density": b,
		style: S,
		className: [
			W.field,
			A ? W.error : void 0,
			i ? W.disabled : void 0,
			g ? W.multiline : void 0,
			_ ? W.floating : void 0,
			v ? W.focused : void 0,
			s ? W.withLeading : void 0,
			c || l || j ? W.withTrailing : void 0,
			x
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ h("div", {
			ref: (e) => {
				D.current = e, T?.(e);
			},
			className: [W.container, C].filter(Boolean).join(" "),
			onMouseDown: (e) => {
				let t = e.target;
				i || t.closest("input, textarea, button, a, [role='combobox'], [tabindex]") || (e.preventDefault(), D.current?.querySelector(`.${W.control}`)?.focus());
			},
			children: [
				s && /* @__PURE__ */ m("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${W.icon}`,
					children: s
				}),
				/* @__PURE__ */ h("div", {
					className: [W.body, w].filter(Boolean).join(" "),
					children: [
						d && /* @__PURE__ */ m("span", {
							className: W.affix,
							children: d
						}),
						E({
							id: t,
							className: W.control,
							placeholder: p || " ",
							"aria-describedby": k,
							"aria-invalid": A || void 0
						}),
						f && /* @__PURE__ */ m("span", {
							className: W.affix,
							children: f
						})
					]
				}),
				l,
				(c || j) && /* @__PURE__ */ m("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${W.icon} ${j ? W.errorIcon : ""}`,
					children: c ?? "error"
				}),
				/* @__PURE__ */ h("label", {
					id: `${t}-label`,
					htmlFor: t,
					className: W.label,
					children: [n, r && /* @__PURE__ */ m("span", {
						"aria-hidden": "true",
						className: W.required,
						children: " *"
					})]
				}),
				/* @__PURE__ */ m("fieldset", {
					"aria-hidden": "true",
					className: W.outline,
					children: /* @__PURE__ */ m("legend", {
						className: W.legend,
						children: /* @__PURE__ */ h("span", { children: [n, r ? " *" : ""] })
					})
				})
			]
		}), k && /* @__PURE__ */ h("div", {
			id: k,
			className: W.supporting,
			children: [/* @__PURE__ */ m("span", { children: O }), y !== void 0 && /* @__PURE__ */ m("span", {
				className: W.counter,
				children: y
			})]
		})]
	});
}
// src/components/DatePicker/dates.ts
var Me = (e, t = 2) => String(e).padStart(t, "0");
function Ne({ year: e, month: t, day: n }) {
	return `${Me(e, 4)}-${Me(t + 1)}-${Me(n)}`;
}
function G(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})/.exec(e ?? "");
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]) - 1, i = Number(t[3]), a = new Date(n, r, i, 12);
	return a.getFullYear() !== n || a.getMonth() !== r || a.getDate() !== i ? null : {
		year: n,
		month: r,
		day: i
	};
}
function K(e, t) {
	let n = new Date(e.year, e.month, e.day + t, 12);
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: n.getDate()
	};
}
function Pe(e, t) {
	let n = new Date(e.year, e.month + t, 1, 12), r = Fe(n.getFullYear(), n.getMonth());
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: Math.min(e.day, r)
	};
}
function Fe(e, t) {
	return new Date(e, t + 1, 0, 12).getDate();
}
function Ie(e) {
	return new Date(e.year, e.month, e.day, 12).getDay();
}
function q() {
	let e = /* @__PURE__ */ new Date();
	return {
		year: e.getFullYear(),
		month: e.getMonth(),
		day: e.getDate()
	};
}
function Le(e, t) {
	let n = G(e);
	return !n || t.min && e < t.min.slice(0, 10) || t.max && e > t.max.slice(0, 10) || t.disabledWeekdays?.includes(Ie(n)) || t.disabledDates?.includes(e) ? !0 : !!t.isDateDisabled?.(e);
}
function Re(e, t) {
	let n = Ie({
		year: e,
		month: t,
		day: 1
	}), r = Fe(e, t), i = Array.from({ length: n }, () => null);
	for (let n = 1; n <= r; n += 1) i.push({
		year: e,
		month: t,
		day: n
	});
	for (; i.length % 7 != 0;) i.push(null);
	let a = [];
	for (let e = 0; e < i.length; e += 7) a.push(i.slice(e, e + 7));
	return a;
}
function ze(e) {
	return e.replace(/\D/g, "");
}
function Be(e, t = !1) {
	let n = ze(e).slice(0, t ? 12 : 8), r = n.slice(0, 2);
	return n.length > 2 && (r += `/${n.slice(2, 4)}`), n.length > 4 && (r += `/${n.slice(4, 8)}`), t && n.length > 8 && (r += ` ${n.slice(8, 10)}`), t && n.length > 10 && (r += `:${n.slice(10, 12)}`), r;
}
function Ve(e, t = !1) {
	let n = t ? 12 : 8, r = ze(e).slice(0, n * 2), i = Be(r.slice(0, n), t);
	return r.length > n ? `${i} – ${Be(r.slice(n), t)}` : i;
}
function He(e, t = !1) {
	let n = ze(e);
	if (n.length !== (t ? 12 : 8)) return null;
	let r = `${n.slice(4, 8)}-${n.slice(2, 4)}-${n.slice(0, 2)}`;
	if (!G(r)) return null;
	if (!t) return r;
	let i = Number(n.slice(8, 10)), a = Number(n.slice(10, 12));
	return i > 23 || a > 59 ? null : `${r}T${n.slice(8, 10)}:${n.slice(10, 12)}`;
}
function Ue(e) {
	let t = G(e);
	if (!t || !e) return "";
	let n = `${Me(t.day)}/${Me(t.month + 1)}/${Me(t.year, 4)}`, r = /T(\d{2}):(\d{2})/.exec(e);
	return r ? `${n} ${r[1]}:${r[2]}` : n;
}
function We(e) {
	let t = /T(\d{2}):(\d{2})/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
function Ge(e, t, n) {
	return `${e.slice(0, 10)}T${Me(t)}:${Me(n)}`;
}
function Ke(e, t) {
	let n = e.slice(11, 16);
	return !(t.minTime && n < t.minTime || t.maxTime && n > t.maxTime || t.min && t.min.length > 10 && e < t.min || t.max && t.max.length > 10 && e > t.max);
}
function qe(e, t) {
	let n = G(e), r = G(t);
	if (!n || !r) return 0;
	let i = new Date(r.year, r.month, r.day, 12).getTime() - new Date(n.year, n.month, n.day, 12).getTime();
	return Math.round(i / 864e5);
}
var Je = new Intl.DateTimeFormat("pt-BR", {
	month: "long",
	year: "numeric"
}), Ye = new Intl.DateTimeFormat("pt-BR", {
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric"
});
function Xe(e, t) {
	let n = Je.format(new Date(e, t, 1, 12));
	return n.charAt(0).toUpperCase() + n.slice(1);
}
function Ze(e) {
	return Ye.format(new Date(e.year, e.month, e.day, 12));
}
var Qe = [
	{
		short: "D",
		long: "domingo"
	},
	{
		short: "S",
		long: "segunda-feira"
	},
	{
		short: "T",
		long: "terça-feira"
	},
	{
		short: "Q",
		long: "quarta-feira"
	},
	{
		short: "Q",
		long: "quinta-feira"
	},
	{
		short: "S",
		long: "sexta-feira"
	},
	{
		short: "S",
		long: "sábado"
	}
], J = {
	surface: "pgm-surface-U7R8IP",
	open: "pgm-open-Dayrhy",
	modalBody: "pgm-modalBody-Ch7JCj",
	calendar: "pgm-calendar-ICXhSc",
	header: "pgm-header-mefTNC",
	period: "pgm-period-yBgc6m",
	year: "pgm-year-8N8To9",
	day: "pgm-day-U03J2a",
	nav: "pgm-nav-8mctoP",
	grid: "pgm-grid-hoqeQG",
	weekday: "pgm-weekday-H5lIjK",
	dayLabel: "pgm-dayLabel--VMKO-",
	today: "pgm-today-Fq949G",
	selected: "pgm-selected-RnlS9A",
	inRange: "pgm-inRange-slRWAd",
	rangeStart: "pgm-rangeStart-GRnYQ-",
	rangeEnd: "pgm-rangeEnd-COSiP9",
	empty: "pgm-empty-KSmTLx",
	years: "pgm-years-KWCFhl",
	current: "pgm-current-v---HI",
	time: "pgm-time-cNXPTc",
	timeRange: "pgm-timeRange-8IX8Sw",
	timeLabel: "pgm-timeLabel-lXIyzP",
	timeFields: "pgm-timeFields-Q2M7S9",
	timePart: "pgm-timePart--fhYZX",
	timeBox: "pgm-timeBox-rXXC3w",
	timeHint: "pgm-timeHint-apXg0w",
	timeSeparator: "pgm-timeSeparator-Alxss-",
	timeError: "pgm-timeError-CH73X8",
	actions: "pgm-actions-l4jpCn",
	periodIcon: "pgm-periodIcon-q4IEpD"
}, $e = (e) => /* @__PURE__ */ m("span", {
	className: "material-symbols-rounded",
	children: e
});
function et(e) {
	let { rules: t, selected: n, rangeStart: r, rangeEnd: i, initial: a, autoFocus: s = !1, label: l, onSelect: f } = e, p = q(), g = Ne(p), _ = G(a) ?? G(n) ?? G(r) ?? tt(p, t), [v, y] = d(_), [b, x] = d("days"), S = u(null), w = u(null), T = u(s);
	o(() => {
		T.current && b === "days" && S.current?.querySelector(`[data-date="${Ne(v)}"]`)?.focus();
	}, [v, b]), c(() => {
		if (b !== "years") return;
		let e = w.current?.querySelector(`[data-year="${v.year}"]`);
		e?.focus(), typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "center" });
	}, [b, v.year]);
	let E = G(t.min), D = G(t.max), O = E?.year ?? p.year - 100, k = D?.year ?? p.year + 20, A = E !== null && (v.year < E.year || v.year === E.year && v.month <= E.month), j = D !== null && (v.year > D.year || v.year === D.year && v.month >= D.month), M = (e) => {
		T.current = !0, y(e);
	}, N = (e) => {
		let n = {
			ArrowLeft: () => K(v, -1),
			ArrowRight: () => K(v, 1),
			ArrowUp: () => K(v, -7),
			ArrowDown: () => K(v, 7),
			Home: () => K(v, -Ie(v)),
			End: () => K(v, 6 - Ie(v)),
			PageUp: () => Pe(v, e.shiftKey ? -12 : -1),
			PageDown: () => Pe(v, e.shiftKey ? 12 : 1)
		};
		if (n[e.key]) e.preventDefault(), M(n[e.key]());
		else if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			let n = Ne(v);
			Le(n, t) || f(n);
		}
	}, ee = (e) => !!(r && i && e > r && e < i);
	return /* @__PURE__ */ h("div", {
		className: J.calendar,
		children: [/* @__PURE__ */ h("div", {
			className: J.header,
			children: [/* @__PURE__ */ h("button", {
				type: "button",
				className: J.period,
				"aria-label": b === "days" ? `${Xe(v.year, v.month)}, escolher ano` : "Voltar para os dias",
				onClick: () => x((e) => e === "days" ? "years" : "days"),
				children: [Xe(v.year, v.month), /* @__PURE__ */ m("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${J.periodIcon}`,
					children: b === "days" ? "arrow_drop_down" : "arrow_drop_up"
				})]
			}), b === "days" && /* @__PURE__ */ h("span", {
				className: J.nav,
				children: [/* @__PURE__ */ m(C, {
					label: "Mês anterior",
					icon: $e("chevron_left"),
					disabled: A,
					onClick: () => M(Pe(v, -1))
				}), /* @__PURE__ */ m(C, {
					label: "Próximo mês",
					icon: $e("chevron_right"),
					disabled: j,
					onClick: () => M(Pe(v, 1))
				})]
			})]
		}), b === "years" ? /* @__PURE__ */ m("div", {
			ref: w,
			className: J.years,
			role: "group",
			"aria-label": "Anos",
			children: Array.from({ length: k - O + 1 }, (e, t) => O + t).map((e) => /* @__PURE__ */ m("button", {
				type: "button",
				"data-year": e,
				"aria-pressed": e === v.year,
				className: [J.year, e === p.year ? J.current : void 0].filter(Boolean).join(" "),
				onClick: () => {
					T.current = !0, y(tt({
						...v,
						day: Math.min(v.day, 28),
						year: e
					}, t)), x("days");
				},
				children: e
			}, e))
		}) : /* @__PURE__ */ h("table", {
			ref: S,
			role: "grid",
			"aria-label": `${l}, ${Xe(v.year, v.month)}`,
			className: J.grid,
			onKeyDown: N,
			children: [/* @__PURE__ */ m("thead", { children: /* @__PURE__ */ m("tr", { children: Qe.map((e) => /* @__PURE__ */ m("th", {
				scope: "col",
				abbr: e.long,
				className: J.weekday,
				children: e.short
			}, e.long)) }) }), /* @__PURE__ */ m("tbody", { children: Re(v.year, v.month).map((e, a) => /* @__PURE__ */ m("tr", { children: e.map((e, a) => {
				if (!e) return /* @__PURE__ */ m("td", { className: J.empty }, a);
				let o = Ne(e), s = Le(o, t), c = o === n || o === r || o === i, l = o === Ne(v);
				return /* @__PURE__ */ m("td", {
					role: "gridcell",
					"data-date": o,
					tabIndex: l ? 0 : -1,
					"aria-selected": c,
					"aria-disabled": s || void 0,
					"aria-current": o === g ? "date" : void 0,
					"aria-label": Ze(e),
					className: [
						J.day,
						c ? J.selected : void 0,
						o === g ? J.today : void 0,
						ee(o) ? J.inRange : void 0,
						o === r && i ? J.rangeStart : void 0,
						o === i && r ? J.rangeEnd : void 0
					].filter(Boolean).join(" "),
					onClick: () => {
						M(e), s || f(o);
					},
					children: /* @__PURE__ */ m("span", {
						className: J.dayLabel,
						children: e.day
					})
				}, o);
			}) }, a)) })]
		})]
	});
}
function tt(e, t) {
	let n = Ne(e);
	return t.min && n < t.min.slice(0, 10) ? G(t.min) ?? e : t.max && n > t.max.slice(0, 10) ? G(t.max) ?? e : e;
}
var nt = {
	dialog: "pgm-dialog-gyl5pF",
	enter: "pgm-enter-yI27Ma",
	small: "pgm-small-b9WfG0",
	medium: "pgm-medium-YLYCA2",
	large: "pgm-large-G6sAHU",
	fullscreen: "pgm-fullscreen-ITo6k8",
	rise: "pgm-rise-wXa0xA",
	surface: "pgm-surface-wj-OBm",
	header: "pgm-header-bdJRpy",
	title: "pgm-title-glVA6q",
	content: "pgm-content-eXA1D1",
	actions: "pgm-actions-JRD2KZ",
	icon: "pgm-icon-VHyTcF"
}, rt = {
	small: nt.small,
	medium: nt.medium,
	large: nt.large,
	fullscreen: nt.fullscreen
}, it = r(function({ open: e, onClose: t, title: n, icon: r, closeLabel: i, actions: a, headerActions: c, size: d = "medium", dismissible: f = !0, className: p, classNames: g = {}, children: _, ...v }, y) {
	let b = u(null), x = l(() => E(b, y), [y]), S = u(!1), w = s(), T = d === "fullscreen", D = i ? /* @__PURE__ */ m(C, {
		label: i,
		onClick: t,
		icon: /* @__PURE__ */ m("svg", {
			viewBox: "0 0 24 24",
			width: "24",
			height: "24",
			fill: "currentColor",
			focusable: "false",
			children: /* @__PURE__ */ m("path", { d: "M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" })
		})
	}) : null;
	return o(() => {
		let t = b.current;
		if (!t || (e && !t.open && t.showModal(), !e && t.open && t.close(), !e)) return;
		let { overflow: n } = document.body.style;
		return document.body.style.overflow = "hidden", () => {
			document.body.style.overflow = n;
		};
	}, [e]), /* @__PURE__ */ m("dialog", {
		...v,
		ref: x,
		className: [
			nt.dialog,
			rt[d],
			p
		].filter(Boolean).join(" "),
		"aria-labelledby": n ? w : void 0,
		onCancel: (e) => {
			e.preventDefault(), f && t();
		},
		onMouseDown: (e) => {
			S.current = e.target === e.currentTarget, v.onMouseDown?.(e);
		},
		onClick: (e) => {
			f && S.current && e.target === e.currentTarget && t(), S.current = !1, v.onClick?.(e);
		},
		children: e && /* @__PURE__ */ h("div", {
			className: [nt.surface, g.surface].filter(Boolean).join(" "),
			children: [
				(n || i || c) && /* @__PURE__ */ h("div", {
					className: [nt.header, g.header].filter(Boolean).join(" "),
					children: [
						T && D,
						r && /* @__PURE__ */ m("span", {
							className: nt.icon,
							"aria-hidden": "true",
							children: r
						}),
						n && /* @__PURE__ */ m("h2", {
							id: w,
							className: [nt.title, g.title].filter(Boolean).join(" "),
							children: n
						}),
						c,
						!T && D
					]
				}),
				/* @__PURE__ */ m("div", {
					className: [nt.content, g.content].filter(Boolean).join(" "),
					children: _
				}),
				a && /* @__PURE__ */ m("div", {
					className: [nt.actions, g.actions].filter(Boolean).join(" "),
					children: a
				})
			]
		})
	});
}), at = { popover: "pgm-popover-Ok1tfm" }, ot = 8;
function st(e) {
	try {
		return e.matches(":popover-open");
	} catch {
		return !1;
	}
}
function ct(e) {
	let { open: t, anchor: n, onOutside: r, placement: a = "bottom-start", offset: s = 4, matchWidth: l = !1 } = e, d = u(null), f = u(r);
	f.current = r;
	let p = i(() => {
		let e = d.current, t = n.current;
		if (!e || !t) return;
		let r = t.getBoundingClientRect();
		l && (e.style.minWidth = `${r.width}px`), e.style.top = "0px", e.style.left = "0px";
		let i = e.offsetWidth, o = e.offsetHeight, [c, u] = a.split("-"), f = r.bottom + s, p = r.top - s - o, m = f + o <= window.innerHeight - ot, h = p >= ot, g = c === "bottom" ? m || !h ? f : p : h || !m ? p : f;
		g = Math.max(ot, Math.min(g, window.innerHeight - o - ot));
		let _ = u === "start" ? r.left : r.right - i;
		_ = Math.max(ot, Math.min(_, window.innerWidth - i - ot)), e.style.top = `${g}px`, e.style.left = `${_}px`;
	}, [
		n,
		a,
		s,
		l
	]);
	return c(() => {
		let e = d.current;
		if (e && t) return typeof e.showPopover == "function" && (e.hasAttribute("popover") || e.setAttribute("popover", "manual"), st(e) || e.showPopover()), p(), () => {
			typeof e.hidePopover == "function" && st(e) && e.hidePopover();
		};
	}, [t, p]), o(() => {
		if (!t) return;
		let e = (e) => {
			let t = e.target;
			d.current?.contains(t) || n.current?.contains(t) || f.current(e);
		}, r = typeof ResizeObserver == "function" ? new ResizeObserver(() => p()) : null;
		return d.current && r?.observe(d.current), document.addEventListener("pointerdown", e, !0), window.addEventListener("resize", p), window.addEventListener("scroll", p, !0), () => {
			r?.disconnect(), document.removeEventListener("pointerdown", e, !0), window.removeEventListener("resize", p), window.removeEventListener("scroll", p, !0);
		};
	}, [
		t,
		n,
		p
	]), {
		ref: d,
		position: p
	};
}
// src/components/DatePicker/Surface.tsx
function lt() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches;
}
function ut(e) {
	return e.open ? e.modal ? /* @__PURE__ */ m(it, {
		open: !0,
		title: e.title,
		onClose: () => e.onClose(!0),
		actions: e.actions,
		size: "small",
		children: /* @__PURE__ */ m("div", {
			className: J.modalBody,
			children: e.children
		})
	}) : /* @__PURE__ */ m(dt, { ...e }) : null;
}
function dt({ open: e, anchor: t, title: n, onClose: r, actions: i, children: a }) {
	let { ref: o } = ct({
		open: e,
		anchor: t,
		onOutside: () => r(!1)
	});
	return /* @__PURE__ */ h("div", {
		ref: o,
		role: "dialog",
		"aria-label": n,
		className: `${at.popover} ${J.surface}`,
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), r(!0));
		},
		children: [a, i && /* @__PURE__ */ m("div", {
			className: J.actions,
			children: i
		})]
	});
}
// src/components/DatePicker/TimeInput.tsx
var ft = (e) => String(e).padStart(2, "0"), pt = r(function(e, t) {
	let { value: n, onChange: r, minuteStep: i = 1, error: a, label: o = "Horário" } = e, s = Ee(), [c, l] = d(null), [u, f] = d(null), p = (e, t) => {
		if (e === "hours") r({
			...n,
			hours: (n.hours + t + 24) % 24
		});
		else {
			let e = Math.floor(n.minutes / i) * i + t * i;
			r({
				...n,
				minutes: (e + 60) % 60
			});
		}
	}, g = (e) => (t) => {
		(t.key === "ArrowUp" || t.key === "ArrowDown") && (t.preventDefault(), p(e, t.key === "ArrowUp" ? 1 : -1));
	}, _ = (e, t) => {
		let a = Number(t.replace(/\D/g, ""));
		t === "" || Number.isNaN(a) || r(e === "hours" ? {
			...n,
			hours: Math.min(a, 23)
		} : {
			...n,
			minutes: Math.min(Math.round(Math.min(a, 59) / i) * i, 60 - i)
		});
	};
	return /* @__PURE__ */ h("div", {
		className: J.time,
		role: "group",
		"aria-labelledby": `${s}-label`,
		"aria-describedby": a ? `${s}-error` : void 0,
		children: [
			/* @__PURE__ */ m("span", {
				id: `${s}-label`,
				className: J.timeLabel,
				children: o
			}),
			/* @__PURE__ */ h("div", {
				className: J.timeFields,
				children: [
					/* @__PURE__ */ h("label", {
						className: J.timePart,
						children: [/* @__PURE__ */ m("input", {
							ref: t,
							className: J.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Hora",
							value: c ?? ft(n.hours),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								l(e.target.value), e.target.value.length === 2 && _("hours", e.target.value);
							},
							onBlur: (e) => {
								_("hours", e.target.value), l(null);
							},
							onKeyDown: g("hours")
						}), /* @__PURE__ */ m("span", {
							className: J.timeHint,
							children: "Hora"
						})]
					}),
					/* @__PURE__ */ m("span", {
						"aria-hidden": "true",
						className: J.timeSeparator,
						children: ":"
					}),
					/* @__PURE__ */ h("label", {
						className: J.timePart,
						children: [/* @__PURE__ */ m("input", {
							className: J.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Minuto",
							value: u ?? ft(n.minutes),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								f(e.target.value), e.target.value.length === 2 && _("minutes", e.target.value);
							},
							onBlur: (e) => {
								_("minutes", e.target.value), f(null);
							},
							onKeyDown: g("minutes")
						}), /* @__PURE__ */ m("span", {
							className: J.timeHint,
							children: "Minuto"
						})]
					})
				]
			}),
			a && /* @__PURE__ */ m("span", {
				id: `${s}-error`,
				className: J.timeError,
				role: "alert",
				children: a
			})
		]
	});
}), mt = (e) => /* @__PURE__ */ m("span", {
	className: "material-symbols-rounded",
	children: e
});
function ht(e) {
	return {
		min: e.min,
		max: e.max,
		disabledWeekdays: e.disabledWeekdays,
		disabledDates: e.disabledDates,
		isDateDisabled: e.isDateDisabled
	};
}
function gt(e, t, n, r) {
	return typeof e == "string" && e ? e : t === "invalid" ? n : t === "unavailable" ? r : e;
}
function _t(e) {
	let t = /^(\d{2}):(\d{2})$/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
var vt = r(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: s, withTime: c = !1, minuteStep: l = 1, minTime: f, maxTime: g, required: _, disabled: v, readOnly: y, error: b, supportingText: x, placeholder: S, density: w, className: T, invalidText: D = c ? "Data e hora inválidas" : "Data inválida", unavailableText: O = "Data indisponível", unavailableTimeText: k = "Horário indisponível", openLabel: A = "Abrir calendário", onBlur: j, onKeyDown: M, style: N, min: ee, max: te, disabledWeekdays: ne, disabledDates: re, isDateDisabled: ie, ...P } = e, ae = ht(e), oe = Ee(r), se = u(null), ce = u(null), le = u(null), ue = u(a), [de, fe] = d(() => Ue(a)), [F, I] = d(null), [L, pe] = d(!1), [me, he] = d(!1), [R, ge] = d(null), [_e, ve] = d({
		hours: 0,
		minutes: 0
	}), [z, B] = d();
	o(() => {
		a !== ue.current && (ue.current = a, fe(Ue(a)), I(null));
	}, [a]);
	let ye = (e) => {
		e !== ue.current && (ue.current = e, s(e));
	}, be = (t) => !Le(t.slice(0, 10), ae) && (!c || Ke(t, {
		min: e.min,
		max: e.max,
		minTime: f,
		maxTime: g
	})), H = (e) => {
		ye(e), fe(Ue(e)), I(null);
	}, xe = (e) => {
		let t = Be(e.target.value, c);
		if (fe(t), ze(t).length < (c ? 12 : 8)) {
			I(null), ye(null);
			return;
		}
		let n = He(t, c);
		n ? be(n) ? (I(null), ye(n)) : (I("unavailable"), ye(null)) : (I("invalid"), ye(null));
	}, Se = (e) => {
		let t = ze(de).length;
		t > 0 && t < (c ? 12 : 8) && I("invalid"), j?.(e);
	}, Ce = () => {
		v || y || (ge(a?.slice(0, 10) ?? null), ve(We(a) ?? _t(f) ?? {
			hours: 0,
			minutes: 0
		}), B(void 0), he(lt()), pe(!0));
	}, we = (e) => {
		pe(!1), e && se.current?.focus();
	}, Te = (e) => {
		c ? (ge(e), B(void 0), requestAnimationFrame(() => le.current?.focus())) : (H(e), we(!0));
	}, De = () => {
		if (!R) return;
		let e = Ge(R, _e.hours, _e.minutes);
		be(e) ? (H(e), we(!0)) : B(k);
	}, Oe = (e) => {
		e.altKey && e.key === "ArrowDown" && (e.preventDefault(), Ce());
	};
	return /* @__PURE__ */ h(p, { children: [
		/* @__PURE__ */ m(je, {
			id: oe,
			label: n,
			required: _,
			disabled: v,
			error: gt(b, F, D, O),
			supportingText: x,
			placeholder: S ?? (c ? "dd/mm/aaaa hh:mm" : "dd/mm/aaaa"),
			density: w,
			className: T,
			style: N,
			focused: L,
			containerRef: (e) => {
				ce.current = e;
			},
			trailing: /* @__PURE__ */ m(C, {
				label: A,
				icon: mt(c ? "event_upcoming" : "calendar_today"),
				disabled: v || y,
				"aria-haspopup": "dialog",
				"aria-expanded": L,
				onClick: Ce
			}),
			children: (e) => /* @__PURE__ */ m("input", {
				...P,
				...e,
				ref: E(t, se),
				inputMode: "numeric",
				autoComplete: "off",
				value: de,
				required: _,
				disabled: v,
				readOnly: y,
				onChange: xe,
				onBlur: Se,
				onKeyDown: (e) => {
					M?.(e), e.defaultPrevented || Oe(e);
				}
			})
		}),
		i && /* @__PURE__ */ m("input", {
			type: "hidden",
			name: i,
			value: a ?? ""
		}),
		/* @__PURE__ */ h(ut, {
			open: L,
			modal: me,
			anchor: ce,
			title: c ? "Escolher data e hora" : "Escolher data",
			onClose: we,
			actions: c ? /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m(V, {
				variant: "text",
				onClick: () => we(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ m(V, {
				variant: "text",
				disabled: !R,
				onClick: De,
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ m(et, {
				rules: ae,
				label: c ? "Data" : "Calendário",
				selected: R,
				autoFocus: !0,
				onSelect: Te
			}), c && /* @__PURE__ */ m(pt, {
				ref: le,
				value: _e,
				minuteStep: l,
				error: z,
				onChange: (e) => {
					ve(e), B(void 0);
				}
			})]
		})
	] });
}), yt = r(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: s, minDays: c, maxDays: l, withTime: f = !1, minuteStep: g = 1, defaultStartTime: _ = "00:00", defaultEndTime: v = "23:59", startTimeLabel: y = "Horário de início", endTimeLabel: b = "Horário do fim", required: x, disabled: S, readOnly: w, error: T, supportingText: D, placeholder: O, density: k, className: A, invalidText: j = "Período inválido", unavailableText: M = "Período indisponível", openLabel: N = "Abrir calendário", onBlur: ee, onKeyDown: te, style: ne, min: re, max: ie, disabledWeekdays: P, disabledDates: ae, isDateDisabled: oe, ...se } = e, ce = ht(e), le = Ee(r), ue = u(null), de = u(null), fe = u(null), F = u(a), I = f ? 12 : 8, L = (e) => e.start ? `${Ue(e.start)}${e.end ? ` – ${Ue(e.end)}` : ""}` : "", [pe, me] = d(() => L(a)), [he, R] = d(null), [ge, _e] = d(!1), [ve, z] = d(!1), [B, ye] = d({
		start: null,
		end: null
	}), [be, H] = d({
		hours: 0,
		minutes: 0
	}), [xe, Se] = d({
		hours: 23,
		minutes: 59
	}), [Ce, we] = d();
	o(() => {
		(a.start !== F.current.start || a.end !== F.current.end) && (F.current = a, me(L(a)), R(null));
	}, [a.start, a.end]);
	let Te = (e) => {
		(e.start !== F.current.start || e.end !== F.current.end) && (F.current = e, s(e));
	}, De = (e, t) => {
		let n = qe(e, t) + 1;
		return !(c !== void 0 && n < c || l !== void 0 && n > l);
	}, Oe = (t, n) => !f || Ke(t, {
		min: e.min,
		max: e.max
	}) && Ke(n, {
		min: e.min,
		max: e.max
	}), U = (e) => {
		let t = Ve(e.target.value, f);
		me(t);
		let n = ze(t), r = n.length >= I ? He(n.slice(0, I), f) : null, i = n.length === I * 2 ? He(n.slice(I, I * 2), f) : null;
		n.length < I ? (R(null), Te({
			start: null,
			end: null
		})) : !r || n.length === I * 2 && !i ? (R("invalid"), Te({
			start: null,
			end: null
		})) : Le(r.slice(0, 10), ce) || i && Le(i.slice(0, 10), ce) ? (R("unavailable"), Te({
			start: null,
			end: null
		})) : i && i < r ? (R("invalid"), Te({
			start: null,
			end: null
		})) : i && (!De(r, i) || !Oe(r, i)) ? (R("unavailable"), Te({
			start: null,
			end: null
		})) : (R(null), Te({
			start: r,
			end: i
		}));
	}, ke = (e) => {
		let t = ze(pe).length;
		(t > 0 && t < I || t > I && t < I * 2) && R("invalid"), ee?.(e);
	}, Ae = () => {
		S || w || (ye({
			start: a.start?.slice(0, 10) ?? null,
			end: a.end?.slice(0, 10) ?? null
		}), H(We(a.start) ?? _t(_) ?? {
			hours: 0,
			minutes: 0
		}), Se(We(a.end) ?? _t(v) ?? {
			hours: 23,
			minutes: 59
		}), we(void 0), z(lt()), _e(!0));
	}, W = (e) => {
		_e(!1), e && ue.current?.focus();
	}, Me = !(!B.start || B.end), Ne = Me ? {
		...ce,
		isDateDisabled: (e) => {
			if (ce.isDateDisabled?.(e)) return !0;
			if (e < B.start) return !1;
			let t = qe(B.start, e) + 1;
			return l !== void 0 && t > l || c !== void 0 && t < c;
		}
	} : ce, G = (e) => {
		ye(e), Te(e), me(L(e)), R(null), W(!0);
	};
	return /* @__PURE__ */ h(p, { children: [
		/* @__PURE__ */ m(je, {
			id: le,
			label: n,
			required: x,
			disabled: S,
			error: gt(T, he, j, M),
			supportingText: D,
			placeholder: O ?? (f ? "dd/mm/aaaa hh:mm – dd/mm/aaaa hh:mm" : "dd/mm/aaaa – dd/mm/aaaa"),
			density: k,
			className: A,
			style: ne,
			focused: ge,
			containerRef: (e) => {
				de.current = e;
			},
			trailing: /* @__PURE__ */ m(C, {
				label: N,
				icon: mt("date_range"),
				disabled: S || w,
				"aria-haspopup": "dialog",
				"aria-expanded": ge,
				onClick: Ae
			}),
			children: (e) => /* @__PURE__ */ m("input", {
				...se,
				...e,
				ref: E(t, ue),
				inputMode: "numeric",
				autoComplete: "off",
				value: pe,
				required: x,
				disabled: S,
				readOnly: w,
				onChange: U,
				onBlur: ke,
				onKeyDown: (e) => {
					te?.(e), e.defaultPrevented || e.altKey && e.key === "ArrowDown" && (e.preventDefault(), Ae());
				}
			})
		}),
		i && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("input", {
			type: "hidden",
			name: `${i}[start]`,
			value: a.start ?? ""
		}), /* @__PURE__ */ m("input", {
			type: "hidden",
			name: `${i}[end]`,
			value: a.end ?? ""
		})] }),
		/* @__PURE__ */ h(ut, {
			open: ge,
			modal: ve,
			anchor: de,
			title: f ? "Escolher período e horários" : "Escolher período",
			onClose: W,
			actions: f ? /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m(V, {
				variant: "text",
				onClick: () => W(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ m(V, {
				variant: "text",
				disabled: !B.start || !B.end,
				onClick: () => {
					if (!B.start || !B.end) return;
					let e = Ge(B.start, be.hours, be.minutes), t = Ge(B.end, xe.hours, xe.minutes);
					t < e ? we(j) : Oe(e, t) ? G({
						start: e,
						end: t
					}) : we(M);
				},
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ m(et, {
				rules: Ne,
				label: Me ? "Escolha o fim do período" : "Escolha o início do período",
				rangeStart: B.start,
				rangeEnd: B.end,
				initial: B.end ?? B.start,
				autoFocus: !0,
				onSelect: (e) => {
					if (we(void 0), !B.start || B.end || e < B.start) {
						ye({
							start: e,
							end: null
						});
						return;
					}
					let t = {
						start: B.start,
						end: e
					};
					f ? (ye(t), requestAnimationFrame(() => fe.current?.focus())) : G(t);
				}
			}), f && /* @__PURE__ */ h("div", {
				className: J.timeRange,
				children: [/* @__PURE__ */ m(pt, {
					ref: fe,
					label: y,
					value: be,
					minuteStep: g,
					onChange: (e) => {
						H(e), we(void 0);
					}
				}), /* @__PURE__ */ m(pt, {
					label: b,
					value: xe,
					minuteStep: g,
					error: Ce,
					onChange: (e) => {
						Se(e), we(void 0);
					}
				})]
			})]
		})
	] });
}), bt = {
	list: "pgm-list-fwIXq9",
	item: "pgm-item-ALTmJF",
	full: "pgm-full--rVVPe",
	label: "pgm-label-PWQ4X3",
	value: "pgm-value-UGI5U8",
	inline: "pgm-inline-ecVGqi"
}, xt = (e) => e == null || e === !1 || e === "", St = r(function(e, t) {
	let { items: n, columns: r = 3, layout: i = "stacked", emptyValue: a = "—", minColumnWidth: o, className: s, style: c, ...l } = e, u = {
		...c,
		"--_columns": r,
		...o ? { "--pgm-description-list-min-column-width": o } : {}
	};
	return /* @__PURE__ */ m("dl", {
		...l,
		ref: t,
		style: u,
		className: [
			bt.list,
			i === "inline" ? bt.inline : void 0,
			s
		].filter(Boolean).join(" "),
		children: n.map((e, t) => /* @__PURE__ */ h("div", {
			className: [bt.item, e.fullWidth ? bt.full : void 0].filter(Boolean).join(" "),
			children: [/* @__PURE__ */ m("dt", {
				className: bt.label,
				children: e.label
			}), /* @__PURE__ */ m("dd", {
				className: bt.value,
				children: xt(e.value) ? a : e.value
			})]
		}, e.key ?? t))
	});
}), Ct = {
	emptyState: "pgm-emptyState-OlmHA5",
	title: "pgm-title-xPfUfS",
	description: "pgm-description-oWwH1T",
	action: "pgm-action-dqxw1C",
	icon: "pgm-icon-qVCyhN"
}, wt = r(function(e, t) {
	let { icon: n, title: r, description: i, action: a, className: o, ...s } = e;
	return /* @__PURE__ */ h("div", {
		...s,
		ref: t,
		className: [Ct.emptyState, o].filter(Boolean).join(" "),
		children: [
			n && /* @__PURE__ */ m("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${Ct.icon}`,
				children: n
			}),
			/* @__PURE__ */ m("p", {
				className: Ct.title,
				children: r
			}),
			i && /* @__PURE__ */ m("p", {
				className: Ct.description,
				children: i
			}),
			a && /* @__PURE__ */ m("div", {
				className: Ct.action,
				children: a
			})
		]
	});
}), Y = {
	fab: "pgm-fab-TtaWWe",
	small: "pgm-small-6oPPy-",
	large: "pgm-large-cMKGfn",
	extended: "pgm-extended-jQkO5b",
	lowered: "pgm-lowered-2zZ-5W",
	fixed: "pgm-fixed-H3K9cG",
	primaryContainer: "pgm-primaryContainer-GmyouL",
	secondaryContainer: "pgm-secondaryContainer-6kZuBe",
	tertiaryContainer: "pgm-tertiaryContainer-wFI3yc",
	primary: "pgm-primary-lPiZOz",
	secondary: "pgm-secondary-kwaAe0",
	tertiary: "pgm-tertiary-tan9Ui",
	surface: "pgm-surface-VdBegD",
	icon: "pgm-icon-1x-YJT",
	label: "pgm-label-L0f1PS",
	visuallyHidden: "pgm-visuallyHidden-bjfaqG"
}, Tt = {
	small: Y.small,
	medium: Y.medium,
	large: Y.large
}, Et = {
	"primary-container": Y.primaryContainer,
	"secondary-container": Y.secondaryContainer,
	"tertiary-container": Y.tertiaryContainer,
	primary: Y.primary,
	secondary: Y.secondary,
	tertiary: Y.tertiary,
	surface: Y.surface
}, Dt = r(function(e, t) {
	let { icon: n, label: r, extended: i = !1, size: a = "medium", color: o = "primary-container", lowered: s = !1, position: c = "inline", disabled: l = !1, tooltip: u, tooltipPlacement: d = "top", className: f, ...g } = e, _ = [
		Y.fab,
		Tt[a],
		Et[o],
		i ? Y.extended : void 0,
		s ? Y.lowered : void 0,
		c === "fixed" ? Y.fixed : void 0,
		f
	].filter(Boolean).join(" "), y = /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("span", {
		className: Y.icon,
		"aria-hidden": "true",
		children: n
	}), /* @__PURE__ */ m("span", {
		className: i ? Y.label : Y.visuallyHidden,
		children: r
	})] }), b;
	if ("href" in g && g.href !== void 0) {
		let { href: e, onClick: n, ...r } = g;
		b = /* @__PURE__ */ m("a", {
			...r,
			ref: t,
			className: _,
			href: l ? void 0 : e,
			role: l ? "link" : r.role,
			"aria-disabled": l || void 0,
			onClick: l ? (e) => e.preventDefault() : n,
			children: y
		});
	} else {
		let { type: e = "button", ...n } = g;
		b = /* @__PURE__ */ m("button", {
			...n,
			ref: t,
			type: e,
			className: _,
			disabled: l,
			children: y
		});
	}
	return u ?? !i ? /* @__PURE__ */ m(v, {
		text: r,
		placement: d,
		describes: !1,
		children: b
	}) : b;
}), Ot = {
	container: "pgm-container-XIm-c0",
	grid: "pgm-grid-HIfFqO",
	item: "pgm-item-r5Horg",
	withStart: "pgm-withStart-a4i1PP",
	section: "pgm-section-O-5ALV",
	card: "pgm-card-p4TkkX",
	header: "pgm-header-CDd0AW",
	headerText: "pgm-headerText-cmUIJ8",
	title: "pgm-title-GHGHvv",
	description: "pgm-description-T1ckWR",
	actions: "pgm-actions-MlHc6Y"
}, kt = r(function(e, t) {
	let { className: n, children: r, ...i } = e;
	return /* @__PURE__ */ m("div", {
		...i,
		ref: t,
		className: [Ot.container, n].filter(Boolean).join(" "),
		children: /* @__PURE__ */ m("div", {
			className: Ot.grid,
			children: r
		})
	});
}), At = r(function(e, t) {
	let { span: n = 12, spanMedium: r, start: i, className: a, style: o, children: s, ...c } = e, l = {
		...o,
		"--_span": n,
		"--_span-medium": r ?? (n <= 6 ? 6 : 12),
		...i ? { "--_start": i } : {}
	};
	return /* @__PURE__ */ m("div", {
		...c,
		ref: t,
		style: l,
		className: [
			Ot.item,
			i ? Ot.withStart : void 0,
			a
		].filter(Boolean).join(" "),
		children: s
	});
}), jt = r(function(e, t) {
	let { title: n, description: r, actions: i, variant: a = "card", headingLevel: o = 2, className: c, children: l, id: u, ...d } = e, f = `h${o}`, p = s(), g = n ? `${u ?? p}-title` : void 0;
	return /* @__PURE__ */ h("section", {
		...d,
		id: u,
		ref: t,
		"aria-labelledby": d["aria-labelledby"] ?? g,
		className: [
			Ot.section,
			a === "card" ? Ot.card : void 0,
			c
		].filter(Boolean).join(" "),
		children: [(n || r || i) && /* @__PURE__ */ h("div", {
			className: Ot.header,
			children: [/* @__PURE__ */ h("div", {
				className: Ot.headerText,
				children: [n && /* @__PURE__ */ m(f, {
					id: g,
					className: Ot.title,
					children: n
				}), r && /* @__PURE__ */ m("p", {
					className: Ot.description,
					children: r
				})]
			}), i && /* @__PURE__ */ m("div", {
				className: Ot.actions,
				children: i
			})]
		}), l]
	});
}), Mt = { icon: "pgm-icon-szG-Xx" };
// src/components/Icon/Icon.tsx
function Nt(e, t, n, r) {
	let i = [];
	return e !== void 0 && i.push(`"FILL" ${+!!e}`), n === void 0 ? typeof t == "string" && i.push(`"wght" var(--pgm-sys-icon-${t}-weight${e ? "-filled" : ""})`) : i.push(`"wght" ${n}`), r !== void 0 && i.push(`"GRAD" ${r}`), i.length ? i.join(", ") : void 0;
}
var Pt = r(function(e, t) {
	let { name: n, filled: r, size: i, weight: a, grade: o, label: s, className: c, style: l, ...u } = e, d = i === void 0 ? void 0 : typeof i == "number" ? `${i}px` : `var(--pgm-sys-icon-${i}-size)`, f = { ...l };
	d && (f.fontSize = d);
	let p = Nt(r, i, a, o);
	return p && (f.fontVariationSettings = p), /* @__PURE__ */ m("span", {
		translate: "no",
		...u,
		ref: t,
		role: s ? "img" : u.role,
		"aria-label": s ?? u["aria-label"],
		"aria-hidden": s || u["aria-label"] ? void 0 : !0,
		className: [Mt.icon, c].filter(Boolean).join(" "),
		style: f,
		children: n
	});
}), X = {
	list: "pgm-list-9aWGqB",
	dividers: "pgm-dividers-m7JbIh",
	item: "pgm-item-PzRr9u",
	trailing: "pgm-trailing-JOeRqP",
	multiline: "pgm-multiline-ITCEcz",
	content: "pgm-content-mGq6PJ",
	action: "pgm-action-831Kh3",
	highlighted: "pgm-highlighted-Oy5Ocl",
	selected: "pgm-selected-D01HLQ",
	disabled: "pgm-disabled-pOIfEF",
	leading: "pgm-leading-O-ztsI",
	leadingIcon: "pgm-leadingIcon-KvHaS9",
	symbol: "pgm-symbol-n8d-pN",
	secondary: "pgm-secondary-4PDyEe",
	primary: "pgm-primary-vCOhZI",
	tertiary: "pgm-tertiary-58dx3U",
	error: "pgm-error-isH9uA",
	neutral: "pgm-neutral-ogtk89",
	text: "pgm-text-IsHtzg",
	overline: "pgm-overline-scww6N",
	headline: "pgm-headline-f2zYwA",
	supporting: "pgm-supporting-p18gZi",
	meta: "pgm-meta-omPo8z"
}, Ft = n({}), It = r(function(e, t) {
	let { dividers: n = !0, density: r, renderLink: i, className: a, children: o, ...s } = e;
	return /* @__PURE__ */ m(Ft.Provider, {
		value: { renderLink: i },
		children: /* @__PURE__ */ m("ul", {
			role: "list",
			...s,
			ref: t,
			"data-pgm-density": r === void 0 ? void 0 : String(r),
			className: [
				X.list,
				n ? X.dividers : void 0,
				a
			].filter(Boolean).join(" "),
			children: o
		})
	});
}), Lt = {
	secondary: X.secondary,
	primary: X.primary,
	tertiary: X.tertiary,
	error: X.error,
	neutral: X.neutral
}, Rt = ({ children: e, ...t }) => /* @__PURE__ */ m("a", {
	...t,
	children: e
}), zt = r(function(e, t) {
	let { children: n, supportingText: r, overline: i, leading: o, leadingIcon: s, leadingTone: c = "secondary", meta: l, trailing: u, highlighted: d = !1, selected: f = !1, disabled: g = !1, href: _, target: v, onClick: y, renderLink: b, className: x, ...S } = e, C = a(Ft), w = _ !== void 0 || y !== void 0, T = /* @__PURE__ */ h(p, { children: [
		o ? /* @__PURE__ */ m("span", {
			className: X.leading,
			children: o
		}) : s && /* @__PURE__ */ m("span", {
			"aria-hidden": "true",
			className: `${X.leadingIcon} ${Lt[c]}`,
			children: /* @__PURE__ */ m("span", {
				className: `material-symbols-rounded ${X.symbol}`,
				children: s
			})
		}),
		/* @__PURE__ */ h("span", {
			className: X.text,
			children: [
				i && /* @__PURE__ */ m("span", {
					className: X.overline,
					children: i
				}),
				/* @__PURE__ */ m("span", {
					className: X.headline,
					children: n
				}),
				r && /* @__PURE__ */ m("span", {
					className: X.supporting,
					children: r
				})
			]
		}),
		l && /* @__PURE__ */ m("span", {
			className: X.meta,
			children: l
		})
	] }), E;
	return E = _ !== void 0 && !g ? (b ?? C.renderLink ?? Rt)({
		href: _,
		target: v,
		className: X.action,
		"aria-current": f ? "true" : void 0,
		onClick: y,
		children: T
	}) : y !== void 0 && _ === void 0 ? /* @__PURE__ */ m("button", {
		type: "button",
		className: X.action,
		disabled: g,
		"aria-pressed": f || void 0,
		onClick: y,
		children: T
	}) : /* @__PURE__ */ m("span", {
		className: X.content,
		children: T
	}), /* @__PURE__ */ h("li", {
		...S,
		ref: t,
		"aria-disabled": g || S["aria-disabled"] || void 0,
		className: [
			X.item,
			w ? X.interactive : void 0,
			d ? X.highlighted : void 0,
			f ? X.selected : void 0,
			g ? X.disabled : void 0,
			r || i ? X.multiline : void 0,
			x
		].filter(Boolean).join(" "),
		children: [E, u && /* @__PURE__ */ m("span", {
			className: X.trailing,
			children: u
		})]
	});
});
// src/components/internal/focus.ts
function Bt(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function Vt(e) {
	return e.nodeType === Node.TEXT_NODE ? e.textContent ?? "" : e instanceof Element && e.getAttribute("aria-hidden") === "true" ? "" : Array.from(e.childNodes).map(Vt).join("");
}
function Ht(e, t, n) {
	if (e.length === 0) return null;
	let r = e.indexOf(t), i = r;
	if (n === "ArrowDown" || n === "ArrowRight") i = r < 0 ? 0 : (r + 1) % e.length;
	else if (n === "ArrowUp" || n === "ArrowLeft") i = r < 0 ? e.length - 1 : (r - 1 + e.length) % e.length;
	else if (n === "Home") i = 0;
	else if (n === "End") i = e.length - 1;
	else return null;
	return e[i].focus(), e[i];
}
function Ut(e, t, n) {
	let r = e.indexOf(t), i = Bt(n), a = [...e.slice(r + 1), ...e.slice(0, r + 1)].find((e) => Bt(Vt(e)).trim().startsWith(i));
	return a?.focus(), a ?? null;
}
var Wt = {
	menu: "pgm-menu-uj3BSa",
	open: "pgm-open-xadrD1",
	item: "pgm-item-NMXhaB",
	destructive: "pgm-destructive-7Qc-DI",
	text: "pgm-text-FkVwcX",
	label: "pgm-label-4FBGaH",
	supporting: "pgm-supporting-0MG9XL",
	shortcut: "pgm-shortcut-hA8bNH",
	divider: "pgm-divider-wPiNqr",
	groupLabel: "pgm-groupLabel-Ip7qYx",
	group: "pgm-group-o39Ky9",
	icon: "pgm-icon-n6RdCZ"
}, Gt = n(null), Kt = "[role^=\"menuitem\"]:not([aria-disabled=\"true\"])";
function qt(e) {
	return e ? Array.from(e.querySelectorAll(Kt)) : [];
}
var Jt = r(function(e, t) {
	return e.open ? /* @__PURE__ */ m(Yt, {
		...e,
		ref: t
	}) : null;
}), Yt = r(function(e, t) {
	let { open: n, onClose: r, anchor: a, placement: o, label: s, renderLink: u, className: d, onKeyDown: f, children: p, ...h } = e, { ref: g } = ct({
		open: n,
		anchor: a,
		placement: o,
		onOutside: r
	}), _ = l(() => E(g, t), [g, t]), v = i(() => {
		r(), a.current?.focus();
	}, [a, r]);
	c(() => {
		let e = qt(g.current);
		(e.find((e) => e.getAttribute("aria-checked") === "true" && e.getAttribute("role") === "menuitemradio") ?? e[0])?.focus();
	}, [g]);
	let y = (e) => {
		if (f?.(e), e.defaultPrevented) return;
		let t = qt(g.current);
		e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), v()) : e.key === "Tab" ? r() : Ht(t, document.activeElement, e.key) ? e.preventDefault() : e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && Ut(t, document.activeElement, e.key);
	};
	return /* @__PURE__ */ m(Gt.Provider, {
		value: {
			select: (e) => e === "navigate" ? r() : e ? v() : void 0,
			renderLink: u
		},
		children: /* @__PURE__ */ m("div", {
			...h,
			ref: _,
			role: "menu",
			"aria-label": s,
			tabIndex: -1,
			className: [
				at.popover,
				Wt.menu,
				d
			].filter(Boolean).join(" "),
			onKeyDown: y,
			children: p
		})
	});
}), Xt = {
	item: "menuitem",
	checkbox: "menuitemcheckbox",
	radio: "menuitemradio"
}, Zt = r(function(e, t) {
	let { icon: n, trailingIcon: r, supportingText: i, shortcut: o, type: s = "item", checked: c = !1, destructive: l = !1, closeOnSelect: u, onSelect: d, disabled: f = !1, onClick: p, className: h, children: g, ..._ } = e, v = a(Gt), y = s !== "item", b = y ? c ? "check" : void 0 : n;
	return /* @__PURE__ */ m("button", {
		..._,
		ref: t,
		type: "button",
		role: Xt[s],
		tabIndex: -1,
		"aria-checked": y ? c : void 0,
		"aria-disabled": f || void 0,
		className: [
			Wt.item,
			l ? Wt.destructive : void 0,
			h
		].filter(Boolean).join(" "),
		onClick: (e) => {
			f ? e.preventDefault() : (p?.(e), e.defaultPrevented || (d?.(), v?.select(u ?? s !== "checkbox")));
		},
		children: Qt({
			leading: b,
			selectable: y,
			trailingIcon: r,
			supportingText: i,
			shortcut: o,
			children: g
		})
	});
});
function Qt({ leading: e, selectable: t, trailingIcon: n, supportingText: r, shortcut: i, children: a }) {
	return /* @__PURE__ */ h(p, { children: [
		(e || t) && /* @__PURE__ */ m("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${Wt.icon}`,
			children: e
		}),
		/* @__PURE__ */ h("span", {
			className: Wt.text,
			children: [/* @__PURE__ */ m("span", {
				className: Wt.label,
				children: a
			}), r && /* @__PURE__ */ m("span", {
				className: Wt.supporting,
				children: r
			})]
		}),
		i && /* @__PURE__ */ m("span", {
			className: Wt.shortcut,
			children: i
		}),
		n && /* @__PURE__ */ m("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${Wt.icon}`,
			children: n
		})
	] });
}
var $t = ({ children: e, ...t }) => /* @__PURE__ */ m("a", {
	...t,
	children: e
}), en = r(function(e, t) {
	let { href: n, icon: r, trailingIcon: i, supportingText: o, disabled: s = !1, renderLink: c, onClick: l, onKeyDown: u, className: d, children: f, ...p } = e, m = a(Gt);
	return (c ?? m?.renderLink ?? $t)({
		...p,
		ref: t,
		href: n,
		role: "menuitem",
		tabIndex: -1,
		"aria-disabled": s || void 0,
		className: [Wt.item, d].filter(Boolean).join(" "),
		onClick: (e) => {
			s ? e.preventDefault() : (l?.(e), e.defaultPrevented || m?.select("navigate"));
		},
		onKeyDown: (e) => {
			u?.(e), e.defaultPrevented || e.key !== " " || (e.preventDefault(), e.currentTarget.click());
		},
		children: Qt({
			leading: r,
			trailingIcon: i,
			supportingText: o,
			children: f
		})
	});
});
function tn() {
	return /* @__PURE__ */ m("div", {
		role: "separator",
		className: Wt.divider
	});
}
function nn({ label: e, children: t }) {
	let n = s();
	return /* @__PURE__ */ h("div", {
		role: "group",
		"aria-labelledby": n,
		className: Wt.group,
		children: [/* @__PURE__ */ m("div", {
			id: n,
			className: Wt.groupLabel,
			children: e
		}), t]
	});
}
var rn = {
	rail: "pgm-rail-bvns5-",
	section: "pgm-section-9BctHN",
	sectionLabel: "pgm-sectionLabel-1jsZ5a",
	item: "pgm-item-XEXI9L",
	active: "pgm-active-U3hSUu",
	icon: "pgm-icon--hpb6P",
	label: "pgm-label-zCKyAC"
}, an = ({ children: e, ...t }) => /* @__PURE__ */ m("a", {
	...t,
	children: e
}), on = r(function(t, n) {
	let { label: r, sections: i, onNavigate: a, renderLink: o = an, className: c, ...l } = t, u = s();
	return /* @__PURE__ */ m("nav", {
		...l,
		ref: n,
		"aria-label": r,
		className: [rn.rail, c].filter(Boolean).join(" "),
		children: i.filter((e) => e.items.length > 0).map((t) => {
			let n = `${u}-${t.key}`;
			return /* @__PURE__ */ h("div", {
				role: "group",
				"aria-labelledby": n,
				className: rn.section,
				children: [/* @__PURE__ */ m("span", {
					id: n,
					className: rn.sectionLabel,
					children: t.label
				}), t.items.map((t) => /* @__PURE__ */ m(e, { children: o({
					href: t.href,
					className: [rn.item, t.active ? rn.active : void 0].filter(Boolean).join(" "),
					"aria-current": t.active ? "page" : void 0,
					onClick: a ? () => a() : void 0,
					children: /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${rn.icon}`,
						children: t.icon
					}), /* @__PURE__ */ m("span", {
						className: rn.label,
						children: t.label
					})] })
				}) }, t.key))]
			}, t.key);
		})
	});
}), sn = r(function({ selected: e, onChange: t, ...n }, r) {
	return /* @__PURE__ */ m(Ae, {
		...n,
		ref: r,
		variant: "filter",
		selected: e,
		onSelectedChange: t
	});
});
// src/components/Progress/clamp.ts
function cn(e) {
	return Number.isNaN(e) ? 0 : Math.min(100, Math.max(0, e));
}
var Z = {
	linear: "pgm-linear-u3b-rC",
	bar: "pgm-bar-uC-0x5",
	track: "pgm-track-RVIaoB",
	stop: "pgm-stop-adDfsU",
	determinate: "pgm-determinate-5jslQj",
	indeterminate: "pgm-indeterminate-HojUjo",
	primaryBar: "pgm-primaryBar-VxAhf8",
	primary: "pgm-primary-nvGky-",
	secondaryBar: "pgm-secondaryBar-zK3wmc",
	secondary: "pgm-secondary-aPAWEv",
	circular: "pgm-circular-mCQK-Y",
	rotate: "pgm-rotate-Dzo2MY",
	arc: "pgm-arc-QOP2jb",
	arcTrack: "pgm-arcTrack-5fbYkg",
	spinner: "pgm-spinner-K7FaJX",
	dash: "pgm-dash-e5CB51"
}, ln = 4, un = 4, dn = r(function(e, t) {
	let { value: n, label: r, size: i = 40, className: a, style: o, ...s } = e, c = typeof n == "number", l = c ? cn(n) : void 0, u = (i - ln) / 2, d = 100 / (2 * Math.PI * u), f = ln * d, p = un * d, g = c ? Math.max(l - f, 0) : 0, _ = l + p + f / 2, v = c ? Math.max(100 - l - 2 * p - f, 0) : 0;
	return /* @__PURE__ */ m("div", {
		"aria-label": r,
		...s,
		ref: t,
		role: "progressbar",
		"aria-valuemin": c ? 0 : void 0,
		"aria-valuemax": c ? 100 : void 0,
		"aria-valuenow": l,
		className: [
			Z.circular,
			c ? Z.determinate : Z.indeterminate,
			a
		].filter(Boolean).join(" "),
		style: {
			...o,
			"--_size": `${i}px`
		},
		children: /* @__PURE__ */ h("svg", {
			viewBox: `0 0 ${i} ${i}`,
			"aria-hidden": "true",
			focusable: "false",
			children: [
				c && l === 0 && /* @__PURE__ */ m("circle", {
					className: Z.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				}),
				c && l > 0 && l < 100 && v > 0 && /* @__PURE__ */ m("circle", {
					className: Z.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: `${v} 100`,
					strokeDashoffset: -_
				}),
				c && l > 0 && /* @__PURE__ */ m("circle", {
					className: Z.arc,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: l === 100 ? "100 0" : `${g} 100`,
					strokeDashoffset: l === 100 ? 0 : -f / 2
				}),
				!c && /* @__PURE__ */ m("circle", {
					className: `${Z.arc} ${Z.spinner}`,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				})
			]
		})
	});
}), fn = r(function(e, t) {
	let { value: n, label: r, className: i, style: a, ...o } = e, s = typeof n == "number", c = s ? cn(n) : void 0;
	return /* @__PURE__ */ m("div", {
		"aria-label": r,
		...o,
		ref: t,
		role: "progressbar",
		"aria-valuemin": s ? 0 : void 0,
		"aria-valuemax": s ? 100 : void 0,
		"aria-valuenow": c,
		className: [
			Z.linear,
			s ? Z.determinate : Z.indeterminate,
			i
		].filter(Boolean).join(" "),
		style: {
			...a,
			...s ? {
				"--_value": `${c}%`,
				"--_track-start": c > 0 ? `calc(${c}% + 4px)` : "0px"
			} : {}
		},
		children: s ? /* @__PURE__ */ h(p, { children: [
			c > 0 && /* @__PURE__ */ m("span", { className: Z.bar }),
			c < 100 && /* @__PURE__ */ m("span", { className: Z.track }),
			c < 100 && /* @__PURE__ */ m("span", { className: Z.stop })
		] }) : /* @__PURE__ */ h(p, { children: [
			/* @__PURE__ */ m("span", { className: Z.track }),
			/* @__PURE__ */ m("span", { className: `${Z.bar} ${Z.primaryBar}` }),
			/* @__PURE__ */ m("span", { className: `${Z.bar} ${Z.secondaryBar}` })
		] })
	});
}), pn = {
	root: "pgm-root-pd-2Ky",
	error: "pgm-error-lrqsCO",
	control: "pgm-control-um6CYZ",
	input: "pgm-input-qkBm0r",
	disabled: "pgm-disabled-tibJbl",
	label: "pgm-label-MxI-w-",
	group: "pgm-group-YXEnIL",
	legend: "pgm-legend-8Ab6gP",
	options: "pgm-options-Ijq3w5",
	horizontal: "pgm-horizontal-vsHUVd",
	supporting: "pgm-supporting-Or5Qcl",
	groupError: "pgm-groupError-8elCWF"
}, mn = r(function(e, t) {
	let { id: n, label: r, error: i = !1, disabled: a, className: o, style: s, ...c } = e, l = Ee(n);
	return /* @__PURE__ */ h("label", {
		htmlFor: l,
		style: s,
		className: [
			pn.root,
			i ? pn.error : void 0,
			a ? pn.disabled : void 0,
			o
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ m("span", {
			className: pn.control,
			children: /* @__PURE__ */ m("input", {
				...c,
				ref: t,
				id: l,
				type: "radio",
				disabled: a,
				className: pn.input
			})
		}), r && /* @__PURE__ */ m("span", {
			className: pn.label,
			children: r
		})]
	});
}), hn = r(function(e, t) {
	let { id: n, label: r, name: i, options: a, value: o, defaultValue: s, onChange: c, onValueChange: l, onBlur: u, orientation: d = "vertical", disabled: f, required: p, error: g, supportingText: _, className: v, ...y } = e, b = Ee(n), x = typeof g == "string" && g ? g : _, S = x ? `${b}-supporting` : void 0, C = !!g;
	return /* @__PURE__ */ h("fieldset", {
		...y,
		id: b,
		disabled: f,
		"aria-describedby": S,
		"aria-invalid": C || void 0,
		className: [
			pn.group,
			C ? pn.groupError : void 0,
			v
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ h("legend", {
				className: pn.legend,
				children: [r, p && /* @__PURE__ */ m("span", {
					"aria-hidden": "true",
					children: " *"
				})]
			}),
			/* @__PURE__ */ m("div", {
				className: [pn.options, d === "horizontal" ? pn.horizontal : void 0].filter(Boolean).join(" "),
				children: a.map((e) => /* @__PURE__ */ m(mn, {
					ref: t,
					id: `${b}-${e.value}`,
					name: i,
					value: e.value,
					label: e.label,
					disabled: f || e.disabled,
					required: p,
					error: C,
					checked: o === void 0 ? void 0 : o === e.value,
					defaultChecked: o === void 0 && s !== void 0 ? s === e.value : void 0,
					onChange: (t) => {
						c?.(t), t.target.checked && l?.(e.value);
					},
					onBlur: u
				}, e.value))
			}),
			x && /* @__PURE__ */ m("div", {
				id: S,
				className: pn.supporting,
				children: x
			})
		]
	});
}), gn = /* @__PURE__ */ new Set([
	"date",
	"time",
	"datetime-local",
	"month",
	"week"
]), _n = r(function(e, t) {
	let { id: n, label: r, supportingText: a, error: o, leadingIcon: s, trailingIcon: l, trailing: f, prefix: p, suffix: h, multiline: g = !1, rows: _ = 3, maxRows: v, density: y, className: b, style: x, placeholder: S, maxLength: C, value: w, defaultValue: T, onChange: D, disabled: O, required: k, type: A = "text", renderInput: j, ...M } = e, N = Ee(n), ee = u(null), [te, ne] = d(() => String(w ?? T ?? "").length), re = w === void 0 ? te : String(w).length, ie = i(() => {
		let e = ee.current;
		if (!g || !e) return;
		let t = parseFloat(getComputedStyle(e).lineHeight) || 24;
		e.style.height = "auto";
		let n = v ? v * t : Infinity, r = Math.min(Math.max(e.scrollHeight, _ * t), n);
		e.style.height = `${r}px`, e.style.overflowY = e.scrollHeight > n ? "auto" : "hidden";
	}, [
		g,
		v,
		_
	]);
	c(() => {
		ie(), w === void 0 && ee.current && ne(ee.current.value.length);
	}, [ie, w]);
	let P = (e) => {
		ne(e.target.value.length), ie(), D?.(e);
	}, ae = C === void 0 ? void 0 : `${re}/${C}`;
	return /* @__PURE__ */ m(je, {
		id: N,
		label: r,
		required: k,
		disabled: O,
		error: o,
		supportingText: a,
		leadingIcon: s,
		trailingIcon: l,
		trailing: f,
		prefix: p,
		suffix: h,
		placeholder: S,
		multiline: g,
		floating: gn.has(A),
		counter: ae,
		density: y,
		className: b,
		style: x,
		children: (e) => {
			let n = {
				...M,
				...e,
				ref: E(t, ee),
				value: w,
				defaultValue: T,
				maxLength: C,
				disabled: O,
				required: k,
				onChange: P
			};
			return g ? /* @__PURE__ */ m("textarea", {
				...n,
				rows: _
			}) : j ? j({
				...n,
				type: A
			}) : /* @__PURE__ */ m("input", {
				...n,
				type: A
			});
		}
	});
}), vn = {
	range: "pgm-range-tOmTCM",
	legend: "pgm-legend-k0NhGC",
	fields: "pgm-fields-Em1OYC",
	field: "pgm-field-4gCHCc",
	helper: "pgm-helper-FEiV20",
	invalid: "pgm-invalid-vYyPXz"
}, yn = "pt-BR";
function bn(e, t, n) {
	if (e === null || !Number.isFinite(e)) return "";
	let r = t === "integer" ? 0 : t === "currency" ? 2 : n;
	return new Intl.NumberFormat(yn, {
		minimumFractionDigits: t === "number" ? 0 : r,
		maximumFractionDigits: r
	}).format(e);
}
function xn(e, t, n) {
	if (t === "currency") {
		let t = e.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
		return t ? bn(Number(t) / 100, "currency", 2) : "";
	}
	if (t === "integer") {
		let t = e.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
		return t ? bn(Number(t), "integer", 0) : "";
	}
	let [r, ...i] = e.replace(/[^\d,]/g, "").split(","), a = r.replace(/^0+(?=\d)/, "").slice(0, 15), o = a ? new Intl.NumberFormat(yn).format(Number(a)) : i.length ? "0" : "";
	return !i.length || n === 0 ? o : `${o},${i.join("").slice(0, n)}`;
}
function Sn(e, t) {
	if (!e) return null;
	let n = e.replace(/\./g, "").replace(",", "."), r = Number(n);
	return Number.isFinite(r) ? t === "integer" ? Math.trunc(r) : r : null;
}
var Cn = r(function(e, t) {
	let { id: n, label: r, value: i, onChange: a, format: s = "number", decimals: c = 2, fromLabel: l = `${r} de`, toLabel: f = "até", fromPlaceholder: p, toPlaceholder: g, min: _, max: v, required: y, disabled: b, error: x, supportingText: S, invalidText: C = "O valor inicial é maior que o final", outOfBoundsText: w, density: T, fromInputProps: E, toInputProps: D, onBlur: O, className: k, style: A, ...j } = e, M = Ee(n), N = u(i), [ee, te] = d(() => bn(i.from, s, c)), [ne, re] = d(() => bn(i.to, s, c));
	o(() => {
		(i.from !== N.current.from || i.to !== N.current.to) && (N.current = i, te(bn(i.from, s, c)), re(bn(i.to, s, c)));
	}, [
		i.from,
		i.to,
		s,
		c
	]);
	let ie = (e) => {
		(e.from !== N.current.from || e.to !== N.current.to) && (N.current = e, a(e));
	}, P = (e) => (t) => {
		let n = xn(t.target.value, s, c);
		e === "from" ? te(n) : re(n), ie({
			...N.current,
			[e]: Sn(n, s)
		});
	}, ae = (e) => (t) => {
		let n = N.current[e], r = bn(n, s, c);
		e === "from" ? te(r) : re(r), (e === "from" ? E : D)?.onBlur?.(t), O?.(t);
	}, oe = i.from !== null && i.to !== null && i.from > i.to, se = (e) => e !== null && (_ !== void 0 && e < _ || v !== void 0 && e > v), ce = se(i.from) || se(i.to), le = w ?? (_ !== void 0 && v !== void 0 ? `Use valores entre ${bn(_, s, c)} e ${bn(v, s, c)}` : _ === void 0 ? `Use valores até ${bn(v ?? 0, s, c)}` : `Use valores a partir de ${bn(_, s, c)}`), ue = typeof x == "string" && x ? x : oe ? C : ce ? le : void 0, de = !!x || oe || ce, fe = ue ?? S, F = s === "currency" ? "R$" : void 0, I = (e) => e ?? (s === "currency" ? "0,00" : void 0);
	return /* @__PURE__ */ h("fieldset", {
		...j,
		id: M,
		disabled: b,
		"aria-describedby": fe ? `${M}-helper` : void 0,
		"aria-invalid": de || void 0,
		className: [
			vn.range,
			de ? vn.invalid : void 0,
			k
		].filter(Boolean).join(" "),
		style: A,
		children: [
			/* @__PURE__ */ m("legend", {
				className: vn.legend,
				children: r
			}),
			/* @__PURE__ */ h("div", {
				className: vn.fields,
				children: [/* @__PURE__ */ m(_n, {
					...E,
					ref: t,
					id: `${M}-from`,
					label: l,
					inputMode: s === "integer" ? "numeric" : "decimal",
					autoComplete: "off",
					prefix: F,
					placeholder: I(p),
					value: ee,
					required: y,
					disabled: b,
					density: T,
					error: de,
					className: vn.field,
					onChange: P("from"),
					onBlur: ae("from")
				}), /* @__PURE__ */ m(_n, {
					...D,
					id: `${M}-to`,
					label: f,
					inputMode: s === "integer" ? "numeric" : "decimal",
					autoComplete: "off",
					prefix: F,
					placeholder: I(g),
					value: ne,
					required: y,
					disabled: b,
					density: T,
					error: de,
					className: vn.field,
					onChange: P("to"),
					onBlur: ae("to")
				})]
			}),
			fe && /* @__PURE__ */ m("div", {
				id: `${M}-helper`,
				className: vn.helper,
				role: ue ? "alert" : void 0,
				children: fe
			})
		]
	});
}), wn = {
	group: "pgm-group-DDiQ4f",
	segment: "pgm-segment-z7WWtt",
	selected: "pgm-selected-iv6Cfo",
	label: "pgm-label-Zmq0-3",
	icon: "pgm-icon-Zq9ocw"
}, Tn = r(function(e, t) {
	let { options: n, label: r, density: i, disabled: a = !1, className: o, multiple: s, value: c, onChange: d, onKeyDown: f, ...p } = e, g = u(null), _ = l(() => E(g, t), [t]), v = e.multiple ? e.value : e.value === null ? [] : [e.value], y = (e) => v.includes(e), b = e.multiple ? void 0 : (n.find((e) => y(e.value) && !e.disabled) ?? n.find((e) => !e.disabled))?.value, x = (t) => {
		if (!(a || t.disabled)) {
			if (e.multiple) {
				let r = y(t.value) ? e.value.filter((e) => e !== t.value) : n.filter((n) => n.value === t.value || e.value.includes(n.value)).map((e) => e.value);
				e.onChange(r);
			} else y(t.value) || e.onChange(t.value);
		}
	}, S = (t) => {
		if (e.multiple) return;
		let r = Ht(Array.from(g.current?.querySelectorAll("[role=\"radio\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, t.key);
		if (r) {
			t.preventDefault();
			let e = n.find((e) => e.value === r.dataset.value);
			e && x(e);
		}
	};
	return /* @__PURE__ */ m("div", {
		...p,
		ref: _,
		role: e.multiple ? "group" : "radiogroup",
		"aria-label": r,
		"aria-disabled": a || void 0,
		"data-pgm-density": i,
		className: [wn.group, o].filter(Boolean).join(" "),
		onKeyDown: (e) => {
			f?.(e), e.defaultPrevented || S(e);
		},
		children: n.map((t) => {
			let n = y(t.value), r = a || t.disabled, i = n ? "check" : t.icon;
			return /* @__PURE__ */ h("button", {
				type: "button",
				"data-value": t.value,
				role: e.multiple ? void 0 : "radio",
				"aria-checked": e.multiple ? void 0 : n,
				"aria-pressed": e.multiple ? n : void 0,
				"aria-label": t.ariaLabel,
				"aria-disabled": r || void 0,
				tabIndex: e.multiple ? void 0 : t.value === b ? 0 : -1,
				className: [wn.segment, n ? wn.selected : void 0].filter(Boolean).join(" "),
				onClick: () => x(t),
				children: [i && /* @__PURE__ */ m("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${wn.icon}`,
					children: i
				}), t.label && /* @__PURE__ */ m("span", {
					className: wn.label,
					children: t.label
				})]
			}, t.value);
		})
	});
}), Q = {
	select: "pgm-select-cjdcru",
	trigger: "pgm-trigger-ECKfCQ",
	search: "pgm-search-FrUXxQ",
	placeholder: "pgm-placeholder-yUgBUJ",
	body: "pgm-body-gL0h7Q",
	multiple: "pgm-multiple-cwGECP",
	chip: "pgm-chip-r4NVm7",
	more: "pgm-more-5oieus",
	trailing: "pgm-trailing-ECt-TI",
	listbox: "pgm-listbox-fee5--",
	progress: "pgm-progress-XzzS02",
	option: "pgm-option-Hvo8nq",
	active: "pgm-active-JtS71Z",
	selected: "pgm-selected-8A13Ah",
	optionText: "pgm-optionText-ChRyqi",
	optionLabel: "pgm-optionLabel-FGiUZP",
	optionDescription: "pgm-optionDescription-LkWISq",
	optionActions: "pgm-optionActions-TPakZi",
	optionActionsOpen: "pgm-optionActionsOpen-MfIXvV",
	create: "pgm-create-Lpc6L3",
	createIcon: "pgm-createIcon-V-zk0o",
	box: "pgm-box-mjp-7i",
	boxOn: "pgm-boxOn-ji-Tqn",
	group: "pgm-group-6wjfZY",
	groupLabel: "pgm-groupLabel-aQEyus",
	status: "pgm-status-O0PLSg",
	arrow: "pgm-arrow-w35wW4",
	arrowOpen: "pgm-arrowOpen-n7ObOP"
};
// src/components/Select/Select.tsx
function En(e) {
	return typeof e == "object" && !!e && Array.isArray(e.options);
}
var Dn = (e) => typeof e == "object" && e && "label" in e ? String(e.label) : String(e), On = (e) => typeof e == "object" && e && "value" in e ? String(e.value) : String(e), kn = (e) => /* @__PURE__ */ m("span", {
	className: "material-symbols-rounded",
	children: e
}), An = (e) => `Criar "${e}"`;
function jn(e, t) {
	let { label: n, options: r = [], getOptionLabel: i = Dn, getOptionValue: a = On, getOptionDescription: s, isOptionDisabled: c, searchable: f = !1, loadOptions: g, minQueryLength: _ = 0, debounce: v = 300, clearable: y = !1, placeholder: b, id: x, name: S, required: w, disabled: T = !1, error: D, supportingText: O, leadingIcon: k, density: A, className: j, noOptionsText: M = "Nenhuma opção encontrada", loadingText: N = "Carregando opções", minQueryText: ee, clearLabel: te = "Limpar seleção", creatable: ne = !1, onCreateOption: re, formatCreateLabel: ie = An, optionActions: P, optionActionsLabel: ae, optionActionsHint: oe = "Seta para a direita abre as ações da opção", onBlur: se, style: ce, multiple: le, value: ue, onChange: de, ...fe } = e, F = Ee(x), I = `${F}-listbox`, L = f || !!g || ne, pe = ae ?? ((e) => `Ações de ${i(e)}`), me = e.multiple ? e.value : e.value === null ? [] : [e.value], he = new Set(me.map(a)), R = me.length > 0, ge = u(null), _e = u(null), ve = u(null), [z, B] = d(!1), [ye, be] = d(null), [V, H] = d(-1), [xe, Se] = d([]), [Ce, we] = d(!1), [Te, De] = d(!1), [Oe, U] = d(null), ke = u(null), W = u(null), Me = u(!1), Ne = u(0), G = u(e);
	G.current = e;
	let K = ye ?? "", Pe = !!g && K.length < _;
	o(() => {
		if (!g || !z) return;
		if (Pe) {
			Se([]), we(!1);
			return;
		}
		let e = ++Ne.current;
		we(!0);
		let t = setTimeout(() => {
			g(K).then((t) => {
				e === Ne.current && Se(t);
			}).catch(() => {
				e === Ne.current && Se([]);
			}).finally(() => {
				e === Ne.current && we(!1);
			});
		}, K ? v : 0);
		return () => clearTimeout(t);
	}, [
		g,
		z,
		K,
		Pe,
		v
	]);
	let Fe = g ? xe : r, { rows: Ie, flat: q } = l(() => {
		let e = (f || ne) && !g && K ? Bt(K) : "", t = (t) => !e || Bt(i(t)).includes(e), n = [], r = [];
		return Fe.forEach((e, i) => {
			if (En(e)) {
				let a = e.options.filter(t).map((e) => ({
					option: e,
					index: n.push(e) - 1
				}));
				a.length && r.push({
					kind: "group",
					label: e.label,
					key: `${i}-${e.label}`,
					options: a
				});
			} else t(e) && r.push({
				kind: "option",
				option: e,
				index: n.push(e) - 1
			});
		}), {
			rows: r,
			flat: n
		};
	}, [
		Fe,
		f,
		ne,
		g,
		K,
		i
	]), Le = K.trim(), Re = ne && !!re && Le.length > 0 && !Ce && !Te && !q.some((e) => Bt(i(e)) === Bt(Le)), ze = Re ? q.length : -1, Be = q.length + +!!Re, Ve = (e) => e === ze || e >= 0 && e < q.length && !c?.(q[e]), He = () => {
		for (let e = 0; e < Be; e += 1) if (Ve(e)) return e;
		return -1;
	}, Ue = () => {
		for (let e = Be - 1; e >= 0; --e) if (Ve(e)) return e;
		return -1;
	}, We = (e, t) => {
		for (let n = 1; n <= Be; n += 1) {
			let r = (e + t * n + Be) % Be;
			if (Ve(r)) return r;
		}
		return -1;
	};
	o(() => {
		z && V >= Be && H(He());
	}, [Be, z]), o(() => {
		if (!z || V < 0) return;
		let e = document.getElementById(`${F}-option-${V}`);
		typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "nearest" });
	}, [
		V,
		z,
		F
	]);
	let Ge = () => {
		B(!1), H(-1), be(null), U(null);
	}, { ref: Ke } = ct({
		open: z,
		anchor: _e,
		matchWidth: !0,
		onOutside: (e) => {
			W.current?.contains(e.target) || Ge();
		}
	}), qe = (e) => {
		if (T || z) return;
		B(!0);
		let t = q.findIndex((e) => he.has(a(e)));
		H(e === "last" ? Ue() : t >= 0 && Ve(t) ? t : He());
	}, Je = (e) => {
		if (c?.(e)) return;
		let t = G.current, n = a(e);
		if (t.multiple) {
			let r = t.value.some((e) => a(e) === n) ? t.value.filter((e) => a(e) !== n) : [...t.value, e];
			t.onChange(r), L && be(null);
		} else t.onChange(e), Ge();
	}, Ye = () => {
		if (!Re || !re) return;
		let e = re(Le), t = (e) => {
			De(!1), be(null), e != null && Je(e);
		};
		e && typeof e.then == "function" ? (De(!0), e.then(t, () => De(!1))) : t(e);
	}, Xe = (e) => {
		e === ze ? Ye() : e >= 0 && e < q.length && Je(q[e]);
	}, Ze = (e) => P && e >= 0 && e < q.length ? P(q[e]) : [], Qe = (e) => {
		Ze(e).length && (ke.current = document.getElementById(`${F}-option-${e}-actions`) ?? document.getElementById(`${F}-option-${e}`), Me.current = !1, H(e), U(e));
	}, J = () => {
		U(null), Me.current && Ge(), Me.current = !1, ge.current?.focus();
	}, $e = (t) => {
		e.multiple && (e.onChange(e.value.filter((e) => a(e) !== a(t))), ge.current?.focus());
	}, et = () => {
		e.multiple ? e.onChange([]) : e.onChange(null), be(null), ge.current?.focus();
	}, tt = (t) => {
		let n = t.key;
		if (n === "ArrowDown" || n === "ArrowUp") t.preventDefault(), z ? H((e) => We(e < 0 ? n === "ArrowDown" ? -1 : 0 : e, n === "ArrowDown" ? 1 : -1)) : qe(n === "ArrowUp" ? "last" : "first");
		else if ((n === "Home" || n === "End") && z && !L) t.preventDefault(), H(n === "Home" ? He() : Ue());
		else if (n === "Enter" || n === " " && !L) z && V >= 0 ? (t.preventDefault(), Xe(V)) : !z && !L && (t.preventDefault(), qe());
		else if (n === "ArrowRight" && z && V >= 0 && Ze(V).length > 0 && (!L || t.target.selectionStart === t.target.value.length)) t.preventDefault(), Qe(V);
		else if (n === "Escape") z && (t.preventDefault(), t.stopPropagation(), Ge());
		else if (n === "Tab") z && Ge();
		else if (n === "Backspace" && e.multiple && L && !K && e.value.length) $e(e.value[e.value.length - 1]);
		else if (!L && n.length === 1 && /\S/.test(n) && !t.ctrlKey && !t.metaKey && !t.altKey) {
			let e = Bt(n), t = V < 0 ? -1 : V;
			for (let n = 1; n <= q.length; n += 1) {
				let r = (t + n) % q.length;
				if (Ve(r) && Bt(i(q[r])).startsWith(e)) {
					z || B(!0), H(r);
					break;
				}
			}
		}
	}, nt = !e.multiple && e.value !== null ? i(e.value) : "", rt = e.multiple ? e.maxChips === void 0 ? e.value : e.value.slice(0, e.maxChips) : [], it = e.multiple ? e.value.length - rt.length : 0, ot = z && V >= 0 ? `${F}-option-${V}` : void 0, st = e.multiple && (rt.length > 0 || it > 0) && /* @__PURE__ */ h(p, { children: [rt.map((e) => /* @__PURE__ */ m(Ae, {
		variant: "input",
		disabled: T,
		tabIndex: -1,
		onRemove: () => $e(e),
		removeLabel: `Remover ${i(e)}`,
		className: Q.chip,
		children: i(e)
	}, a(e))), it > 0 && /* @__PURE__ */ h("span", {
		className: Q.more,
		children: ["+", it]
	})] }), lt = (t, n) => {
		let r = he.has(a(t)), o = !!c?.(t), l = s?.(t), u = P ? P(t) : [];
		return /* @__PURE__ */ h("div", {
			id: `${F}-option-${n}`,
			role: "option",
			"aria-selected": r,
			"aria-disabled": o || void 0,
			"aria-describedby": u.length ? `${F}-actions-hint` : void 0,
			className: [
				Q.option,
				n === V ? Q.active : void 0,
				r ? Q.selected : void 0
			].filter(Boolean).join(" "),
			onMouseDown: (e) => e.preventDefault(),
			onMouseMove: () => {
				!o && n !== V && H(n);
			},
			onClick: () => Je(t),
			children: [
				e.multiple && /* @__PURE__ */ m("span", {
					"aria-hidden": "true",
					className: [Q.box, r ? Q.boxOn : void 0].filter(Boolean).join(" ")
				}),
				/* @__PURE__ */ h("span", {
					className: Q.optionText,
					children: [/* @__PURE__ */ m("span", {
						className: Q.optionLabel,
						children: i(t)
					}), l && /* @__PURE__ */ m("span", {
						className: Q.optionDescription,
						children: l
					})]
				}),
				u.length > 0 && /* @__PURE__ */ m("span", {
					id: `${F}-option-${n}-actions`,
					"aria-hidden": "true",
					title: pe(t),
					className: [Q.optionActions, Oe === n ? Q.optionActionsOpen : void 0].filter(Boolean).join(" "),
					onMouseDown: (e) => e.preventDefault(),
					onClick: (e) => {
						e.stopPropagation(), Oe === n ? J() : Qe(n);
					},
					children: /* @__PURE__ */ m("span", {
						className: "material-symbols-rounded",
						children: "more_vert"
					})
				})
			]
		}, `${a(t)}-${n}`);
	}, ut = Oe !== null && Oe < q.length ? q[Oe] : null, dt = Ce ? N : Pe ? ee ?? `Digite pelo menos ${_} caracteres` : q.length === 0 && !Re ? M : null;
	return /* @__PURE__ */ h(p, { children: [
		/* @__PURE__ */ m(je, {
			id: F,
			label: n,
			required: w,
			disabled: T,
			error: D,
			supportingText: O,
			leadingIcon: k,
			placeholder: b,
			floating: R || z || !!K || e.multiple && R,
			focused: z,
			density: A,
			style: ce,
			className: [
				j,
				Q.select,
				e.multiple ? Q.multiple : void 0
			].filter(Boolean).join(" "),
			bodyClassName: e.multiple ? Q.body : void 0,
			containerRef: (e) => {
				_e.current = e;
			},
			trailing: /* @__PURE__ */ h("span", {
				className: Q.trailing,
				children: [y && R && !T && /* @__PURE__ */ m(C, {
					label: te,
					icon: kn("close"),
					size: "extra-small",
					tabIndex: -1,
					onClick: et
				}), /* @__PURE__ */ m("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Q.arrow} ${z ? Q.arrowOpen : ""}`,
					onMouseDown: (e) => {
						e.preventDefault(), z ? Ge() : (ge.current?.focus(), qe());
					},
					children: "arrow_drop_down"
				})]
			}),
			children: (n) => L ? /* @__PURE__ */ h(p, { children: [st, /* @__PURE__ */ m("input", {
				...fe,
				...n,
				ref: E(t, ge),
				role: "combobox",
				"aria-autocomplete": "list",
				"aria-expanded": z,
				"aria-controls": z ? I : void 0,
				"aria-activedescendant": ot,
				autoComplete: "off",
				disabled: T,
				required: w && !R,
				value: ye ?? (z ? "" : nt),
				placeholder: R && e.multiple ? "" : n.placeholder,
				className: [n.className, Q.search].join(" "),
				onChange: (e) => {
					be(e.target.value), z || B(!0), H(0);
				},
				onClick: () => qe(),
				onKeyDown: tt,
				onBlur: (e) => {
					z || be(null), se?.(e);
				}
			})] }) : /* @__PURE__ */ h(p, { children: [st, /* @__PURE__ */ m("div", {
				...fe,
				id: n.id,
				ref: E(t, ge),
				role: "combobox",
				tabIndex: T ? -1 : 0,
				"aria-labelledby": `${F}-label`,
				"aria-describedby": n["aria-describedby"],
				"aria-invalid": n["aria-invalid"],
				"aria-required": w || void 0,
				"aria-disabled": T || void 0,
				"aria-haspopup": "listbox",
				"aria-expanded": z,
				"aria-controls": z ? I : void 0,
				"aria-activedescendant": ot,
				className: [n.className, Q.trigger].join(" "),
				onClick: () => z ? Ge() : qe(),
				onKeyDown: tt,
				onBlur: se,
				children: nt || (!R && b ? /* @__PURE__ */ m("span", {
					className: Q.placeholder,
					children: b
				}) : null)
			})] })
		}),
		S && (e.multiple ? e.value.map((e) => /* @__PURE__ */ m("input", {
			type: "hidden",
			name: S,
			value: a(e)
		}, a(e))) : /* @__PURE__ */ m("input", {
			type: "hidden",
			name: S,
			value: e.value === null ? "" : a(e.value)
		})),
		z && /* @__PURE__ */ h("div", {
			ref: E(Ke, ve),
			id: I,
			role: "listbox",
			"aria-labelledby": `${F}-label`,
			"aria-multiselectable": e.multiple || void 0,
			"aria-busy": Ce || void 0,
			className: `${at.popover} ${Q.listbox}`,
			children: [
				Ce && /* @__PURE__ */ m(fn, {
					label: N,
					className: Q.progress
				}),
				Ie.map((e) => e.kind === "group" ? /* @__PURE__ */ h("div", {
					role: "group",
					"aria-labelledby": `${F}-group-${e.key}`,
					className: Q.group,
					children: [/* @__PURE__ */ m("div", {
						id: `${F}-group-${e.key}`,
						role: "presentation",
						className: Q.groupLabel,
						children: e.label
					}), e.options.map(({ option: e, index: t }) => lt(e, t))]
				}, e.key) : lt(e.option, e.index)),
				Re && /* @__PURE__ */ h("div", {
					id: `${F}-option-${ze}`,
					role: "option",
					"aria-selected": !1,
					className: [
						Q.option,
						Q.create,
						ze === V ? Q.active : void 0
					].filter(Boolean).join(" "),
					onMouseDown: (e) => e.preventDefault(),
					onMouseMove: () => {
						ze !== V && H(ze);
					},
					onClick: Ye,
					children: [/* @__PURE__ */ m("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${Q.createIcon}`,
						children: "add"
					}), /* @__PURE__ */ m("span", {
						className: Q.optionText,
						children: /* @__PURE__ */ m("span", {
							className: Q.optionLabel,
							children: ie(Le)
						})
					})]
				}),
				Te && /* @__PURE__ */ m(fn, {
					label: N,
					className: Q.progress
				}),
				dt && /* @__PURE__ */ m("div", {
					role: "status",
					className: Q.status,
					children: dt
				})
			]
		}),
		z && P && /* @__PURE__ */ m("span", {
			id: `${F}-actions-hint`,
			hidden: !0,
			children: oe
		}),
		z && ut !== null && /* @__PURE__ */ m(Jt, {
			ref: W,
			open: !0,
			anchor: ke,
			placement: "bottom-end",
			label: pe(ut),
			onClose: J,
			onKeyDown: (e) => {
				e.key === "ArrowLeft" ? (e.preventDefault(), J()) : e.key === "Tab" && (Me.current = !0);
			},
			children: P(ut).map((e) => /* @__PURE__ */ m(Zt, {
				icon: e.icon,
				destructive: e.destructive,
				disabled: e.disabled,
				onSelect: () => {
					Me.current = !0, e.onSelect(ut);
				},
				children: e.label
			}, e.label))
		})
	] });
}
var Mn = r(jn), Nn = {
	skeleton: "pgm-skeleton-CB4uFW",
	pulse: "pgm-pulse-8RWFnB",
	text: "pgm-text--A8IFh",
	rect: "pgm-rect-do1uRo",
	circle: "pgm-circle-DYcl8F"
}, Pn = {
	text: Nn.text,
	rect: Nn.rect,
	circle: Nn.circle
}, Fn = r(function(e, t) {
	let { shape: n = "text", width: r, height: i, className: a, style: o, ...s } = e;
	return /* @__PURE__ */ m("span", {
		"aria-hidden": "true",
		...s,
		ref: t,
		className: [
			Nn.skeleton,
			Pn[n],
			a
		].filter(Boolean).join(" "),
		style: {
			width: r,
			height: i,
			...o
		}
	});
}), In = {
	region: "pgm-region-Y66iVb",
	snackbar: "pgm-snackbar-I-JX2X",
	enter: "pgm-enter-6rLKDE",
	message: "pgm-message-Xwrtgt",
	actions: "pgm-actions-Kx-izP",
	action: "pgm-action-juIsxJ",
	close: "pgm-close-A504Kf"
}, Ln = /* @__PURE__ */ m("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ m("path", { d: "M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" })
}), Rn = r(function(e, t) {
	let { message: n, onClose: r, duration: i, action: a, closeLabel: s, messageKey: c, className: l, ...u } = e, d = i ?? (a ? 8e3 : 4e3);
	return o(() => {
		if (!n || d === Infinity) return;
		let e = window.setTimeout(r, d);
		return () => window.clearTimeout(e);
	}, [
		n,
		c,
		d,
		r
	]), /* @__PURE__ */ m("div", {
		...u,
		ref: t,
		className: [In.region, l].filter(Boolean).join(" "),
		role: "status",
		"aria-live": "polite",
		children: n && /* @__PURE__ */ h("div", {
			className: In.snackbar,
			children: [/* @__PURE__ */ m("span", {
				className: In.message,
				children: n
			}), (a || s) && /* @__PURE__ */ h("span", {
				className: In.actions,
				children: [a && /* @__PURE__ */ m("button", {
					type: "button",
					className: In.action,
					onClick: () => {
						a.onClick(), r();
					},
					children: a.label
				}), s && /* @__PURE__ */ m(C, {
					size: "small",
					label: s,
					icon: Ln,
					className: In.close,
					onClick: r
				})]
			})]
		}, c)
	});
}), zn = n(null);
function Bn({ duration: e, closeLabel: t, children: n }) {
	let [r, a] = d([]), o = u(0), s = r[0], c = i((e) => {
		let t = typeof e == "string" ? { message: e } : e;
		o.current += 1;
		let n = o.current;
		a((e) => [...e, {
			...t,
			id: n
		}]);
	}, []), f = i(() => a((e) => e.slice(1)), []), p = l(() => ({
		show: c,
		dismiss: f
	}), [c, f]);
	return /* @__PURE__ */ h(zn.Provider, {
		value: p,
		children: [n, /* @__PURE__ */ m(Rn, {
			message: s ? s.message : null,
			messageKey: s?.id,
			action: s?.action,
			duration: s?.duration ?? e,
			closeLabel: s?.closeLabel ?? t,
			onClose: f
		})]
	});
}
function Vn() {
	let e = a(zn);
	if (!e) throw Error("useSnackbar precisa estar dentro de um SnackbarProvider.");
	return e;
}
var Hn = {
	tag: "pgm-tag-PW9rmB",
	dot: "pgm-dot-3stUL1",
	success: "pgm-success-iYRmcW",
	warning: "pgm-warning-qwxvaw",
	error: "pgm-error-fUOr0Y",
	info: "pgm-info-NJ1r0x",
	secondary: "pgm-secondary-3diook",
	neutral: "pgm-neutral-UKiuwX"
}, Un = {
	success: Hn.success,
	warning: Hn.warning,
	error: Hn.error,
	info: Hn.info,
	secondary: Hn.secondary,
	neutral: Hn.neutral
}, Wn = r(function(e, t) {
	let { tone: n = "neutral", dot: r = !0, className: i, children: a, ...o } = e;
	return /* @__PURE__ */ h("span", {
		...o,
		ref: t,
		className: [
			Hn.tag,
			Un[n],
			i
		].filter(Boolean).join(" "),
		children: [r && /* @__PURE__ */ m("span", {
			"aria-hidden": "true",
			className: Hn.dot
		}), a]
	});
}), Gn = {
	root: "pgm-root-Y5YdiP",
	labelStart: "pgm-labelStart-R3cn7O",
	track: "pgm-track-7ObdZu",
	input: "pgm-input-5BPNuU",
	handle: "pgm-handle-PPVe6S",
	withIcons: "pgm-withIcons-e4TTqm",
	disabled: "pgm-disabled-2aZ0Vy",
	icon: "pgm-icon-xBv4rL",
	on: "pgm-on-N2Ubjw",
	off: "pgm-off-ZV23-W",
	label: "pgm-label-LrH7VP"
}, Kn = r(function(e, t) {
	let { id: n, label: r, icons: i = !1, labelPlacement: a = "end", disabled: o, className: s, style: c, ...l } = e, u = Ee(n);
	return /* @__PURE__ */ h("label", {
		htmlFor: u,
		style: c,
		className: [
			Gn.root,
			i ? Gn.withIcons : void 0,
			a === "start" ? Gn.labelStart : void 0,
			o ? Gn.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ h("span", {
			className: Gn.track,
			children: [/* @__PURE__ */ m("input", {
				...l,
				ref: t,
				id: u,
				type: "checkbox",
				role: "switch",
				disabled: o,
				className: Gn.input
			}), /* @__PURE__ */ m("span", {
				className: Gn.handle,
				"aria-hidden": "true",
				children: i && /* @__PURE__ */ h(p, { children: [/* @__PURE__ */ m("span", {
					className: `material-symbols-rounded ${Gn.icon} ${Gn.on}`,
					children: "check"
				}), /* @__PURE__ */ m("span", {
					className: `material-symbols-rounded ${Gn.icon} ${Gn.off}`,
					children: "close"
				})] })
			})]
		}), r && /* @__PURE__ */ m("span", {
			className: Gn.label,
			children: r
		})]
	});
}), $ = {
	container: "pgm-container-Kb-5qP",
	table: "pgm-table-Dkosn-",
	headerCell: "pgm-headerCell-vZciRs",
	row: "pgm-row-DD8KmZ",
	cell: "pgm-cell-nJrDKD",
	alignStart: "pgm-alignStart-65i5rJ",
	alignCenter: "pgm-alignCenter-YiUQyx",
	alignEnd: "pgm-alignEnd-Qro5FG",
	compactList: "pgm-compactList-Rt-SLd",
	compactItem: "pgm-compactItem-fwUE2T",
	empty: "pgm-empty-O1nyDu",
	visuallyHidden: "pgm-visuallyHidden-R8taXi",
	hideOnCompact: "pgm-hideOnCompact-WtFeDs",
	pagination: "pgm-pagination-xnrjkm",
	perPage: "pgm-perPage-lcbuZd",
	paginationControls: "pgm-paginationControls-bfvazL",
	paginationRange: "pgm-paginationRange-11i1Wn"
}, qn = {
	start: $.alignStart,
	center: $.alignCenter,
	end: $.alignEnd
}, Jn = (e) => Array.from({ length: e }, (e, t) => t);
function Yn({ caption: e, columns: t, rows: n, rowKey: r, loading: i = !1, loadingRows: a = 5, emptyState: o, renderCompactRow: s, className: c, ...l }, u) {
	let d = !i && n.length === 0;
	return /* @__PURE__ */ h("div", {
		...l,
		ref: u,
		className: [$.container, c].filter(Boolean).join(" "),
		"aria-busy": i,
		children: [
			/* @__PURE__ */ h("table", {
				className: [$.table, s ? $.hideOnCompact : void 0].filter(Boolean).join(" "),
				children: [
					/* @__PURE__ */ m("caption", {
						className: $.visuallyHidden,
						children: e
					}),
					/* @__PURE__ */ m("thead", { children: /* @__PURE__ */ m("tr", { children: t.map((e) => /* @__PURE__ */ m("th", {
						scope: "col",
						className: `${$.headerCell} ${qn[e.align ?? "start"]}`,
						style: e.width ? { width: e.width } : void 0,
						children: /* @__PURE__ */ m("span", {
							className: e.srOnlyHeader ? $.visuallyHidden : void 0,
							children: e.header
						})
					}, e.key)) }) }),
					/* @__PURE__ */ h("tbody", { children: [i && Jn(a).map((e) => /* @__PURE__ */ m("tr", {
						className: $.row,
						children: t.map((e) => /* @__PURE__ */ m("td", {
							className: $.cell,
							children: /* @__PURE__ */ m(Fn, {})
						}, e.key))
					}, `skeleton-${e}`)), !i && n.map((e) => /* @__PURE__ */ m("tr", {
						className: $.row,
						children: t.map((t) => /* @__PURE__ */ m("td", {
							className: `${$.cell} ${qn[t.align ?? "start"]}`,
							children: t.render(e)
						}, t.key))
					}, r(e)))] })
				]
			}),
			s && /* @__PURE__ */ h("ul", {
				className: $.compactList,
				"aria-label": e,
				children: [i && Jn(a).map((e) => /* @__PURE__ */ h("li", {
					className: $.compactItem,
					children: [/* @__PURE__ */ m(Fn, {}), /* @__PURE__ */ m(Fn, { width: "50%" })]
				}, `skeleton-${e}`)), !i && n.map((e) => /* @__PURE__ */ m("li", {
					className: $.compactItem,
					children: s(e)
				}, r(e)))]
			}),
			i && /* @__PURE__ */ m("span", {
				className: $.visuallyHidden,
				role: "status",
				children: e
			}),
			d && o && /* @__PURE__ */ m("div", {
				className: $.empty,
				children: typeof o == "string" ? /* @__PURE__ */ m(wt, { title: o }) : o
			})
		]
	});
}
var Xn = r(Yn), Zn = (e, t, n) => `${e}–${t} de ${n}`, Qn = (e) => /* @__PURE__ */ m("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ m("path", { d: e })
}), $n = {
	first: "M6 18V6h2v12Zm11 0-6-6 6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
	previous: "M14 18 8 12l6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
	next: "M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6Z",
	last: "M6.6 18 5.2 16.6 9.8 12 5.2 7.4 6.6 6l6 6Zm9.4 0V6h2v12Z"
}, er = r(function({ page: e, perPage: t, total: n, onChange: r, perPageOptions: i, onPerPageChange: a, showFirstLast: o = !0, disabled: s = !1, label: c = "Paginação", previousLabel: l = "Página anterior", nextLabel: f = "Próxima página", firstLabel: p = "Primeira página", lastLabel: g = "Última página", perPageLabel: _ = "Itens por página", formatRange: v = Zn, className: y, ...b }, x) {
	let S = Ee(), w = u(null), [T, E] = d(!1), D = !!(i?.length && a), O = D ? Math.min(t, ...i) : t;
	if (n <= 0 || n <= O) return null;
	let k = Math.max(1, Math.ceil(n / t)), A = Math.min(Math.max(1, e), k), j = (A - 1) * t + 1, M = Math.min(A * t, n), N = s || A <= 1, ee = s || A >= k, te = (e) => {
		e !== t && a?.(e, Math.floor((j - 1) / e) + 1);
	};
	return /* @__PURE__ */ h("nav", {
		...b,
		ref: x,
		className: [$.pagination, y].filter(Boolean).join(" "),
		"aria-label": c,
		children: [D && /* @__PURE__ */ h("span", {
			className: $.perPage,
			children: [
				/* @__PURE__ */ m("span", {
					id: `${S}-per-page`,
					className: $.paginationRange,
					children: _
				}),
				/* @__PURE__ */ m(V, {
					ref: w,
					variant: "text",
					size: "extra-small",
					disabled: s,
					"aria-haspopup": "menu",
					"aria-expanded": T,
					"aria-labelledby": `${S}-per-page ${S}-per-page-value`,
					trailingIcon: /* @__PURE__ */ m("span", {
						className: "material-symbols-rounded",
						children: "arrow_drop_down"
					}),
					onClick: () => E((e) => !e),
					children: /* @__PURE__ */ m("span", {
						id: `${S}-per-page-value`,
						children: t
					})
				}),
				/* @__PURE__ */ m(Jt, {
					open: T,
					onClose: () => E(!1),
					anchor: w,
					placement: "top-start",
					label: _,
					children: i.map((e) => /* @__PURE__ */ m(Zt, {
						type: "radio",
						checked: e === t,
						onSelect: () => te(e),
						children: String(e)
					}, e))
				})
			]
		}), /* @__PURE__ */ h("span", {
			className: $.paginationControls,
			children: [
				/* @__PURE__ */ m("span", {
					className: $.paginationRange,
					"aria-live": "polite",
					children: v(j, M, n)
				}),
				o && /* @__PURE__ */ m(C, {
					label: p,
					tooltip: !0,
					disabled: N,
					onClick: () => r(1),
					icon: Qn($n.first)
				}),
				/* @__PURE__ */ m(C, {
					label: l,
					tooltip: !0,
					disabled: N,
					onClick: () => r(A - 1),
					icon: Qn($n.previous)
				}),
				/* @__PURE__ */ m(C, {
					label: f,
					tooltip: !0,
					disabled: ee,
					onClick: () => r(A + 1),
					icon: Qn($n.next)
				}),
				o && /* @__PURE__ */ m(C, {
					label: g,
					tooltip: !0,
					disabled: ee,
					onClick: () => r(k),
					icon: Qn($n.last)
				})
			]
		})]
	});
}), tr = {
	tablist: "pgm-tablist-WR6agm",
	scrollable: "pgm-scrollable-L837Tz",
	tab: "pgm-tab-IdDYcw",
	fixed: "pgm-fixed-i-JbY6",
	stacked: "pgm-stacked-Y3mXW4",
	content: "pgm-content-A4evFG",
	labelRow: "pgm-labelRow-MH5NE5",
	label: "pgm-label-Md8x8S",
	count: "pgm-count-XABSpa",
	primary: "pgm-primary-nC-oxw",
	secondary: "pgm-secondary-cype8g",
	panel: "pgm-panel-08i9cz",
	icon: "pgm-icon-LYFixy"
}, nr = new Intl.NumberFormat("pt-BR"), rr = r(function(e, t) {
	let { items: n, value: r, onChange: i, label: a, variant: c = "primary", scrollable: l = !1, keepMounted: d = !1, classNames: f = {}, className: p, ...g } = e, _ = s().replace(/:/g, ""), v = u(null), y = n.some((e) => e.content !== void 0), b = c === "primary" && n.some((e) => e.icon);
	o(() => {
		if (!l) return;
		let e = v.current?.querySelector("[aria-selected=\"true\"]");
		typeof e?.scrollIntoView == "function" && e.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		});
	}, [r, l]);
	let x = (e) => {
		if (![
			"ArrowLeft",
			"ArrowRight",
			"Home",
			"End"
		].includes(e.key)) return;
		let t = Ht(Array.from(v.current?.querySelectorAll("[role=\"tab\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, e.key);
		t?.dataset.value && (e.preventDefault(), i(t.dataset.value));
	};
	return /* @__PURE__ */ h("div", {
		...g,
		ref: t,
		className: [
			tr.tabs,
			tr[c],
			p
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ m("div", {
			ref: v,
			role: "tablist",
			"aria-label": a,
			className: [
				tr.tablist,
				l ? tr.scrollable : tr.fixed,
				f.tablist
			].filter(Boolean).join(" "),
			onKeyDown: x,
			children: n.map((e) => {
				let t = e.value === r;
				return /* @__PURE__ */ m("button", {
					type: "button",
					role: "tab",
					id: `${_}-tab-${e.value}`,
					"data-value": e.value,
					"aria-selected": t,
					"aria-controls": e.content === void 0 ? void 0 : `${_}-panel-${e.value}`,
					"aria-disabled": e.disabled || void 0,
					tabIndex: t ? 0 : -1,
					className: [
						tr.tab,
						b ? tr.stacked : void 0,
						f.tab
					].filter(Boolean).join(" "),
					onClick: () => {
						!e.disabled && !t && i(e.value);
					},
					children: /* @__PURE__ */ h("span", {
						className: tr.content,
						children: [e.icon && /* @__PURE__ */ m("span", {
							"aria-hidden": "true",
							className: `material-symbols-rounded ${tr.icon}`,
							children: e.icon
						}), /* @__PURE__ */ h("span", {
							className: tr.labelRow,
							children: [/* @__PURE__ */ m("span", {
								className: tr.label,
								children: e.label
							}), typeof e.count == "number" && /* @__PURE__ */ m("span", {
								className: tr.count,
								children: nr.format(e.count)
							})]
						})]
					})
				}, e.value);
			})
		}), y && n.map((e) => {
			if (e.content === void 0) return null;
			let t = e.value === r;
			return !t && !d ? null : /* @__PURE__ */ m("div", {
				role: "tabpanel",
				id: `${_}-panel-${e.value}`,
				"aria-labelledby": `${_}-tab-${e.value}`,
				tabIndex: 0,
				hidden: !t,
				className: [tr.panel, f.panel].filter(Boolean).join(" "),
				children: e.content
			}, e.value);
		})]
	});
}), ir = {
	bar: "pgm-bar-mP5Avw",
	sticky: "pgm-sticky-7aRYoV",
	leading: "pgm-leading-OGWAps",
	actions: "pgm-actions-eyCu5C",
	title: "pgm-title-EYMwtB",
	content: "pgm-content-LsgUaN",
	small: "pgm-small-4k2eGs",
	centerAligned: "pgm-centerAligned-zipxDt"
};
// src/components/TopAppBar/TopAppBar.tsx
function ar(e, t) {
	let [n, r] = d(!1);
	return o(() => {
		if (!e) return;
		let n = t?.current ?? null, i = n ?? window, a = () => r((n ? n.scrollTop : window.scrollY) > 0);
		return a(), i.addEventListener("scroll", a, { passive: !0 }), () => i.removeEventListener("scroll", a);
	}, [e, t]), n;
}
var or = {
	small: ir.small,
	"center-aligned": ir.centerAligned
}, sr = r(function(e, t) {
	let { variant: n = "small", title: r, leading: i, actions: a, sticky: o = !1, scrolled: s, scrollTarget: c, className: l, children: u, ...d } = e, f = ar(s === void 0 && o, c), p = s ?? f;
	return /* @__PURE__ */ h("header", {
		...d,
		ref: t,
		"data-scrolled": p || void 0,
		className: [
			ir.bar,
			or[n],
			o ? ir.sticky : void 0,
			l
		].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ m("div", {
				className: ir.leading,
				children: i
			}),
			r && /* @__PURE__ */ m("div", {
				className: ir.title,
				children: r
			}),
			u && /* @__PURE__ */ m("div", {
				className: ir.content,
				children: u
			}),
			a && /* @__PURE__ */ m("div", {
				className: ir.actions,
				children: a
			})
		]
	});
});
export { se as AppShell, le as AppShellMenuButton, L as Avatar, he as Badge, ge as BottomSheet, z as Breadcrumb, V as Button, Ce as Card, Te as CardActions, we as CardHeader, Oe as Checkbox, Ae as Chip, dn as CircularProgress, vt as DatePicker, yt as DateRangePicker, St as DescriptionList, it as Dialog, wt as EmptyState, Dt as FAB, kt as FormGrid, At as FormGridItem, jt as FormSection, Pt as Icon, C as IconButton, fn as LinearProgress, It as List, zt as ListItem, Jt as Menu, tn as MenuDivider, nn as MenuGroup, Zt as MenuItem, en as MenuLinkItem, ee as NavigationDrawer, ie as NavigationDrawerDivider, ne as NavigationDrawerItem, re as NavigationDrawerSection, on as NavigationRail, er as Pagination, sn as Pill, mn as Radio, hn as RadioGroup, Cn as RangeField, Tn as SegmentedButton, Mn as Select, Fn as Skeleton, Rn as Snackbar, Bn as SnackbarProvider, Wn as StatusTag, Kn as Switch, Xn as Table, rr as Tabs, _n as TextField, v as Tooltip, sr as TopAppBar, me as badgeText, F as initials, oe as useAppShell, Vn as useSnackbar };

//# sourceMappingURL=index.js.map