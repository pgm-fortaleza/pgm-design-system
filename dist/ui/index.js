import { Children as e, Fragment as t, cloneElement as n, createContext as r, createElement as i, forwardRef as a, isValidElement as o, useCallback as s, useContext as c, useEffect as l, useId as u, useLayoutEffect as d, useMemo as f, useRef as p, useState as m, useSyncExternalStore as h } from "react";
import { Fragment as g, jsx as _, jsxs as v } from "react/jsx-runtime";
var y = {
	tooltip: "pgm-tooltip-UA7H96",
	open: "pgm-open-cK0c-u",
	surface: "pgm-surface-X2ssZV",
	top: "pgm-top-m2tnnD",
	topStart: "pgm-topStart-q0BZdz",
	topEnd: "pgm-topEnd-ogUJkO",
	bottom: "pgm-bottom-9Twz48",
	bottomStart: "pgm-bottomStart-EiTttZ",
	bottomEnd: "pgm-bottomEnd-bEOrLB"
}, b = {
	top: y.top,
	"top-start": y.topStart,
	"top-end": y.topEnd,
	bottom: y.bottom,
	"bottom-start": y.bottomStart,
	"bottom-end": y.bottomEnd
};
function x({ children: e, text: t, placement: r = "top", describes: i = !0, className: a }) {
	let [o, s] = m(!1), c = u(), l = i ? [e.props["aria-describedby"], c].filter(Boolean).join(" ") : e.props["aria-describedby"], d = [
		y.tooltip,
		b[r],
		o ? y.open : void 0,
		a
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ v("span", {
		className: d,
		onBlur: (e) => {
			e.currentTarget.contains(e.relatedTarget) || s(!1);
		},
		onFocus: () => s(!0),
		onKeyDown: (e) => {
			e.key === "Escape" && s(!1);
		},
		onMouseEnter: () => s(!0),
		onMouseLeave: () => s(!1),
		children: [n(e, { "aria-describedby": l || void 0 }), /* @__PURE__ */ _("span", {
			className: y.surface,
			id: c,
			role: "tooltip",
			"aria-hidden": !i || !o,
			children: t
		})]
	});
}
var S = {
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
}, C = {
	filled: S.filled,
	tonal: S.tonal,
	outlined: S.outlined,
	text: S.text,
	elevated: S.elevated
}, w = {
	"extra-small": S.extraSmall,
	small: S.small,
	medium: S.medium,
	large: S.large,
	"extra-large": S.extraLarge
}, T = a(function(e, t) {
	let { variant: n = "filled", tone: r = "default", size: i = "small", shape: a = "round", density: o, icon: s, trailingIcon: c, fullWidth: l = !1, disabled: u = !1, softDisabled: d = !1, selected: f, tooltip: p, tooltipPlacement: m = "top", className: h, children: y, "aria-label": b, ...T } = e, E = y === void 0, D = f !== void 0 && n !== "text", O = u || d, k = [
		S.button,
		C[n],
		r === "error" ? S.error : void 0,
		w[i],
		a === "square" ? S.square : S.round,
		D ? f ? S.selected : S.unselected : void 0,
		E ? S.iconOnly : void 0,
		l ? S.fullWidth : void 0,
		h
	].filter(Boolean).join(" "), A = /* @__PURE__ */ v(g, { children: [
		s && /* @__PURE__ */ _("span", {
			className: S.icon,
			"aria-hidden": "true",
			children: s
		}),
		E ? /* @__PURE__ */ _("span", {
			className: S.visuallyHidden,
			children: b
		}) : /* @__PURE__ */ _("span", {
			className: S.label,
			children: y
		}),
		c && /* @__PURE__ */ _("span", {
			className: S.icon,
			"aria-hidden": "true",
			children: c
		})
	] }), j = {
		"aria-label": E ? void 0 : b,
		"aria-pressed": D ? f : void 0,
		"data-pgm-density": o === void 0 ? void 0 : String(o),
		className: k
	}, M;
	if ("href" in T && T.href !== void 0) {
		let { href: e, onClick: n, ...r } = T;
		M = /* @__PURE__ */ _("a", {
			...r,
			...j,
			ref: t,
			href: O ? void 0 : e,
			role: O ? "link" : r.role,
			"aria-disabled": O || void 0,
			tabIndex: u ? -1 : r.tabIndex,
			onClick: O ? (e) => e.preventDefault() : n,
			children: A
		});
	} else {
		let { type: e = "button", onClick: n, ...r } = T;
		M = /* @__PURE__ */ _("button", {
			...r,
			...j,
			ref: t,
			type: e,
			disabled: u,
			"aria-disabled": d || void 0,
			onClick: d ? (e) => e.preventDefault() : n,
			children: A
		});
	}
	return p == null || p === !1 ? M : /* @__PURE__ */ _(x, {
		text: p,
		placement: m,
		describes: !(E && p === b),
		children: M
	});
}), E = {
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
}, D = {
	standard: E.standard,
	filled: E.filled,
	tonal: E.tonal,
	outlined: E.outlined
}, O = {
	"extra-small": E.extraSmall,
	small: E.small,
	medium: E.medium,
	large: E.large,
	"extra-large": E.extraLarge
}, k = {
	narrow: E.narrow,
	default: void 0,
	wide: E.wide
}, A = a(function(e, t) {
	let { icon: n, label: r, variant: i = "standard", size: a = "small", width: o = "default", shape: s = "round", density: c, selected: l, softDisabled: u = !1, tooltip: d = !1, type: f = "button", className: p, onClick: m, ...h } = e, g = l !== void 0, y = /* @__PURE__ */ v("button", {
		...h,
		ref: t,
		type: f,
		"aria-pressed": g ? l : void 0,
		"aria-disabled": u || void 0,
		"data-pgm-density": c === void 0 ? void 0 : String(c),
		onClick: u ? (e) => e.preventDefault() : m,
		className: [
			E.iconButton,
			D[i],
			O[a],
			k[o],
			s === "square" ? E.square : E.round,
			g ? l ? E.selected : E.unselected : void 0,
			p
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("span", {
			className: E.icon,
			"aria-hidden": "true",
			children: n
		}), /* @__PURE__ */ _("span", {
			className: E.visuallyHidden,
			children: r
		})]
	});
	return d ? /* @__PURE__ */ _(x, {
		text: r,
		describes: !1,
		placement: d === !0 ? "top" : d,
		children: y
	}) : y;
});
// src/components/internal/useMediaQuery.ts
function j(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function") return;
	let t = window.matchMedia(e);
	return t && typeof t.matches == "boolean" ? t : void 0;
}
function M(e, t = !1) {
	let n = s((t) => {
		let n = j(e);
		return n ? typeof n.addEventListener == "function" ? (n.addEventListener("change", t), () => n.removeEventListener("change", t)) : typeof n.addListener == "function" ? (n.addListener(t), () => n.removeListener(t)) : () => void 0 : () => void 0;
	}, [e]);
	return h(n, () => j(e)?.matches ?? t, () => t);
}
// src/components/internal/mergeRefs.ts
function N(...e) {
	return (t) => {
		for (let n of e) typeof n == "function" ? n(t) : n && (n.current = t);
	};
}
// src/components/internal/useModalDialog.ts
var P = "data-closing";
function F(e) {
	e.removeAttribute(P), L(e);
}
function I(e) {
	return typeof e.open == "boolean" ? e.open : e.hasAttribute("open");
}
function L(e) {
	I(e) && (typeof e.close == "function" ? e.close() : e.removeAttribute("open"));
}
function R(e) {
	I(e) || (typeof e.showModal == "function" ? e.showModal() : e.setAttribute("open", ""));
}
function z(e, t, n = !0) {
	let r = p(null), i = p(!1);
	return l(() => {
		let t = r.current;
		if (!t) return;
		if (e) {
			t.removeAttribute(P), R(t);
			let { overflow: e } = document.body.style;
			return document.body.style.overflow = "hidden", () => {
				document.body.style.overflow = e;
			};
		}
		if (!I(t)) return;
		t.setAttribute(P, "");
		let n = window.getComputedStyle(t).animationName;
		if (!n || n === "none") {
			F(t);
			return;
		}
		let i = window.setTimeout(() => F(t), 1e3), a = (e) => {
			e.target !== t || e.pseudoElement || (window.clearTimeout(i), F(t));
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
function B(e, t, n, r = 64) {
	let i = p(null);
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
var V = {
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
}, ee = r({ navigate: () => void 0 }), te = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M3 18v-2h13v2H3Zm16.6-1L14.6 12l5-5L21 8.4 17.4 12l3.6 3.6-1.4 1.4ZM3 13v-2h10v2H3Zm0-5V6h13v2H3Z" })
}), ne = a(function(e, t) {
	let { label: n, variant: r = "standard", open: i = !1, onClose: a = () => void 0, closeLabel: o, headline: s, header: c, footer: l, renderLink: u, className: d, children: p, ...m } = e, h = r === "modal", y = z(h && i, a), b = B("x", -1, a), x = f(() => N(y.ref, t), [y.ref, t]), S = /* @__PURE__ */ v(g, { children: [
		(o || c) && h && /* @__PURE__ */ v("div", {
			className: V.header,
			children: [o && /* @__PURE__ */ _(A, {
				label: o,
				icon: te,
				onClick: a
			}), c]
		}),
		!h && c && /* @__PURE__ */ _("div", {
			className: V.header,
			children: c
		}),
		/* @__PURE__ */ v("nav", {
			"aria-label": n,
			className: V.nav,
			children: [s && /* @__PURE__ */ _("div", {
				className: V.headline,
				children: s
			}), /* @__PURE__ */ _(ee.Provider, {
				value: {
					navigate: h ? a : () => void 0,
					renderLink: u
				},
				children: p
			})]
		}),
		l && /* @__PURE__ */ _("div", {
			className: V.footer,
			children: l
		})
	] });
	return h ? /* @__PURE__ */ _("dialog", {
		...m,
		...y,
		ref: x,
		onMouseDown: (e) => {
			y.onMouseDown(e), m.onMouseDown?.(e);
		},
		onClick: (e) => {
			y.onClick(e), m.onClick?.(e);
		},
		"aria-label": n,
		className: [
			V.drawer,
			V.modal,
			d
		].filter(Boolean).join(" "),
		...b,
		children: S
	}) : /* @__PURE__ */ _("div", {
		...m,
		ref: t,
		className: [
			V.drawer,
			V.standard,
			d
		].filter(Boolean).join(" "),
		children: S
	});
}), H = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), U = a(function(e, t) {
	let { href: n, icon: r, active: i = !1, badge: a, renderLink: o, onClick: s, className: l, children: u, ...d } = e, f = c(ee);
	return (o ?? f.renderLink ?? H)({
		...d,
		ref: t,
		href: n,
		"aria-current": i ? "page" : d["aria-current"],
		className: [
			V.item,
			i ? V.active : void 0,
			l
		].filter(Boolean).join(" "),
		onClick: (e) => {
			s?.(e), e.defaultPrevented || f.navigate();
		},
		children: /* @__PURE__ */ v(g, { children: [
			r && /* @__PURE__ */ _("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${V.icon}`,
				children: r
			}),
			/* @__PURE__ */ _("span", {
				className: V.label,
				children: u
			}),
			a != null && /* @__PURE__ */ _("span", {
				className: V.badge,
				children: a
			})
		] })
	});
}), re = a(function(e, t) {
	let { label: n, className: r, children: i, ...a } = e, o = u();
	return /* @__PURE__ */ v("div", {
		role: "group",
		"aria-labelledby": o,
		...a,
		ref: t,
		className: [V.section, r].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("span", {
			id: o,
			className: V.sectionLabel,
			children: n
		}), i]
	});
});
function W() {
	return /* @__PURE__ */ _("hr", { className: V.divider });
}
var G = {
	shell: "pgm-shell--xp0OC",
	withNavigation: "pgm-withNavigation-zxLKZ9",
	compact: "pgm-compact-YAhTby",
	topBar: "pgm-topBar-iW4BxL",
	navigation: "pgm-navigation-Il8mb5",
	drawer: "pgm-drawer-g7ZcYW",
	content: "pgm-content-6ttS-C",
	skip: "pgm-skip-CEahqQ"
}, K = r({
	inside: !1,
	compact: !1,
	hasNavigation: !1,
	navigationOpen: !1,
	openNavigation: () => void 0,
	closeNavigation: () => void 0,
	toggleNavigation: () => void 0
});
function ie() {
	return c(K);
}
var ae = a(function(e, t) {
	let { topBar: n, navigation: r, navigationLabel: i = "Navegação principal", navigationHeadline: a, navigationHeader: o, navigationFooter: c, closeNavigationLabel: l = "Fechar menu", renderLink: d, compactBreakpoint: p = 840, compact: h, navigationOpen: g, onNavigationOpenChange: y, skipLinkLabel: b = "Pular para o conteúdo", contentClassName: x, className: S, children: C, ...w } = e, T = M(`(max-width: ${p - .02}px)`), E = h ?? T, [D, O] = m(!1), k = E && (g ?? D), A = r != null, j = `${u()}-main`, N = s((e) => {
		g === void 0 && O(e), y?.(e);
	}, [g, y]), P = f(() => ({
		inside: !0,
		compact: E,
		hasNavigation: A,
		navigationOpen: k,
		openNavigation: () => N(!0),
		closeNavigation: () => N(!1),
		toggleNavigation: () => N(!k)
	}), [
		E,
		A,
		k,
		N
	]);
	return /* @__PURE__ */ _(K.Provider, {
		value: P,
		children: /* @__PURE__ */ v("div", {
			...w,
			ref: t,
			className: [
				G.shell,
				E ? G.compact : void 0,
				A ? G.withNavigation : void 0,
				S
			].filter(Boolean).join(" "),
			children: [
				/* @__PURE__ */ _("a", {
					className: G.skip,
					href: `#${j}`,
					children: b
				}),
				n && /* @__PURE__ */ _("div", {
					className: G.topBar,
					children: n
				}),
				A && (E ? /* @__PURE__ */ _(ne, {
					variant: "modal",
					label: i,
					open: k,
					onClose: () => N(!1),
					closeLabel: l,
					headline: a,
					header: o,
					footer: c,
					renderLink: d,
					className: G.drawer,
					children: r
				}) : /* @__PURE__ */ _("div", {
					className: G.navigation,
					children: /* @__PURE__ */ _(ne, {
						label: i,
						headline: a,
						header: o,
						footer: c,
						renderLink: d,
						className: G.drawer,
						children: r
					})
				})),
				/* @__PURE__ */ _("main", {
					id: j,
					tabIndex: -1,
					className: [G.content, x].filter(Boolean).join(" "),
					children: C
				})
			]
		})
	});
}), oe = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M3 18v-2h18v2H3Zm0-5v-2h18v2H3Zm0-5V6h18v2H3Z" })
}), se = a(function(e, t) {
	let { label: n = "Abrir menu", icon: r = oe, ...i } = e, a = ie();
	return !a.compact || !a.hasNavigation ? null : /* @__PURE__ */ _(A, {
		...i,
		ref: t,
		label: n,
		icon: r,
		"aria-haspopup": "dialog",
		"aria-expanded": a.navigationOpen,
		onClick: a.toggleNavigation
	});
}), q = {
	bar: "pgm-bar-SkZL80",
	enter: "pgm-enter-50gH73",
	sticky: "pgm-sticky-TXHYjK",
	fixed: "pgm-fixed-RRMhK0",
	static: "pgm-static-jYcaPc",
	bleed: "pgm-bleed-KzPIRc",
	compact: "pgm-compact-7ZYSTF",
	summary: "pgm-summary-p6e7CW",
	title: "pgm-title-EObZDA",
	supporting: "pgm-supporting-u-eazH",
	clear: "pgm-clear-lrDpE9",
	actions: "pgm-actions-dcaKb-"
}, ce = a(function({ title: e, supportingText: t, actions: n, open: r = !0, position: i = "sticky", bleed: a, label: o = "Ações da seleção", onClear: s, clearLabel: c = "Desmarcar todos", className: l, ...u }, d) {
	let f = ie(), p = a ?? f.inside;
	return r ? /* @__PURE__ */ v("section", {
		...u,
		ref: d,
		"aria-label": o,
		className: [
			q.bar,
			q[i],
			p && i === "sticky" ? q.bleed : void 0,
			f.compact ? q.compact : void 0,
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("div", {
			className: q.summary,
			children: [/* @__PURE__ */ _("div", {
				className: q.title,
				"aria-live": "polite",
				"aria-atomic": "true",
				children: e
			}), (t || s) && /* @__PURE__ */ v("div", {
				className: q.supporting,
				children: [t, s && /* @__PURE__ */ _(T, {
					variant: "text",
					size: "extra-small",
					className: q.clear,
					onClick: s,
					children: c
				})]
			})]
		}), n && /* @__PURE__ */ _("div", {
			className: q.actions,
			children: n
		})]
	}) : null;
}), le = {
	avatar: "pgm-avatar-3xMuZs",
	extraSmall: "pgm-extraSmall-3mdSou",
	small: "pgm-small-7vy-3E",
	medium: "pgm-medium-C-r6w5",
	large: "pgm-large-o6L9Bv",
	image: "pgm-image-ieqGpz",
	icon: "pgm-icon-zRtulx"
}, J = {
	"extra-small": le.extraSmall,
	small: le.small,
	medium: le.medium,
	large: le.large
}, ue = /* @__PURE__ */ new Set([
	"da",
	"das",
	"de",
	"di",
	"do",
	"dos",
	"e"
]);
function de(e) {
	let t = e.trim().split(/\s+/).filter((e) => e && !ue.has(e.toLowerCase()));
	return t.length === 0 ? "" : ((Array.from(t[0])[0] ?? "") + (t.length > 1 ? Array.from(t[t.length - 1])[0] ?? "" : "")).toLocaleUpperCase("pt-BR");
}
var fe = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "1em",
	height: "1em",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M12 12q-1.65 0-2.83-1.18Q8 9.65 8 8t1.17-2.82Q10.35 4 12 4t2.83 1.18Q16 6.35 16 8t-1.17 2.82Q13.65 12 12 12Zm-8 8v-2.8q0-.85.44-1.56.43-.71 1.16-1.09 1.55-.78 3.15-1.16Q10.35 13 12 13t3.25.39q1.6.38 3.15 1.16.73.38 1.16 1.09.44.71.44 1.56V20H4Z" })
}), pe = a(function(e, t) {
	let { name: n, src: r, icon: i, size: a = "medium", decorative: o = !1, className: s, ...c } = e, [l, u] = m(null), d = r && l !== r, f = n ? de(n) : "";
	return /* @__PURE__ */ _("span", {
		...c,
		ref: t,
		role: o ? void 0 : "img",
		"aria-label": o ? void 0 : n,
		"aria-hidden": o || void 0,
		className: [
			le.avatar,
			J[a],
			s
		].filter(Boolean).join(" "),
		children: d ? /* @__PURE__ */ _("img", {
			className: le.image,
			src: r,
			alt: "",
			onError: () => u(r)
		}) : f ? /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			children: f
		}) : /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: le.icon,
			children: i ?? fe
		})
	});
}), me = {
	wrapper: "pgm-wrapper-DxhQKO",
	badge: "pgm-badge-RsuMzh",
	small: "pgm-small-s7dJqv",
	large: "pgm-large-GM6ZvE",
	anchored: "pgm-anchored-MJLWE0",
	visuallyHidden: "pgm-visuallyHidden-wEy4em"
};
// src/components/Badge/Badge.tsx
function he(e, t = 999) {
	return e > t ? `${t}+` : String(e);
}
var ge = a(function(e, t) {
	let { count: n, max: r = 999, dot: i = !1, showZero: a = !1, label: o, className: s, children: c, ...l } = e, u = n !== void 0 && (n > 0 || a), d = u || i && n === void 0, f = !u, p = d ? /* @__PURE__ */ v("span", {
		...l,
		ref: t,
		className: [
			me.badge,
			f ? me.small : me.large,
			c ? me.anchored : void 0,
			s
		].filter(Boolean).join(" "),
		"aria-hidden": !o || void 0,
		children: [u && he(n, r), o && /* @__PURE__ */ _("span", {
			className: me.visuallyHidden,
			children: o
		})]
	}) : null;
	return c ? /* @__PURE__ */ v("span", {
		className: me.wrapper,
		children: [c, p]
	}) : p;
}), _e = {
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
}, ve = a(function({ open: e, onClose: t, title: n, label: r, dragHandle: i = !0, dismissible: a = !0, className: o, children: s, ...c }, l) {
	let d = u(), p = z(e, t, a), m = f(() => N(p.ref, l), [p.ref, l]), h = B("y", 1, () => a && t(), 80);
	return /* @__PURE__ */ _("dialog", {
		...c,
		...p,
		ref: m,
		onMouseDown: (e) => {
			p.onMouseDown(e), c.onMouseDown?.(e);
		},
		onClick: (e) => {
			p.onClick(e), c.onClick?.(e);
		},
		"aria-labelledby": n ? d : void 0,
		"aria-label": n ? void 0 : r,
		className: [_e.sheet, o].filter(Boolean).join(" "),
		children: /* @__PURE__ */ v("div", {
			className: _e.surface,
			children: [
				i && /* @__PURE__ */ _("div", {
					className: _e.handleArea,
					...h,
					children: /* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: _e.handle
					})
				}),
				n && /* @__PURE__ */ _("h2", {
					id: d,
					className: _e.title,
					children: n
				}),
				/* @__PURE__ */ _("div", {
					className: _e.content,
					children: s
				})
			]
		})
	});
}), ye = {
	breadcrumb: "pgm-breadcrumb-TVagKd",
	list: "pgm-list-0leIRP",
	item: "pgm-item-ZczhAj",
	link: "pgm-link-nDu8YG",
	text: "pgm-text-ZWlmP6",
	expand: "pgm-expand-G2JuZu",
	current: "pgm-current-EZHvh2",
	separator: "pgm-separator-qrUX-1"
}, be = (e, t) => /* @__PURE__ */ _("a", { ...t }), xe = a(function(e, t) {
	let { items: n, label: r = "Você está em", maxItems: i, expandLabel: a = "Mostrar o caminho completo", renderLink: o = be, className: s, ...c } = e, [u, d] = m(!1), f = p(null), h = p(!1);
	l(() => {
		u && h.current && (h.current = !1, f.current?.querySelectorAll("li")[1]?.querySelector("a, [tabindex]")?.focus());
	}, [u]);
	let g = !u && i !== void 0 && i >= 2 && n.length > i ? [
		n[0],
		null,
		...n.slice(n.length - (i - 1))
	] : n;
	return /* @__PURE__ */ _("nav", {
		...c,
		ref: t,
		"aria-label": r,
		className: [ye.breadcrumb, s].filter(Boolean).join(" "),
		children: /* @__PURE__ */ _("ol", {
			ref: f,
			className: ye.list,
			children: g.map((e, t) => {
				let n = t === g.length - 1;
				return /* @__PURE__ */ v("li", {
					className: ye.item,
					children: [t > 0 && /* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${ye.separator}`,
						children: "chevron_right"
					}), e === null ? /* @__PURE__ */ _("button", {
						type: "button",
						className: ye.expand,
						"aria-label": a,
						onClick: () => {
							h.current = !0, d(!0);
						},
						children: "…"
					}) : n || !e.href ? /* @__PURE__ */ _("span", {
						className: n ? ye.current : ye.text,
						"aria-current": n ? "page" : void 0,
						children: e.label
					}) : o(e, {
						href: e.href,
						className: ye.link,
						children: e.label
					})]
				}, t);
			})
		})
	});
}), Se = {
	callout: "pgm-callout-VjxW18",
	info: "pgm-info-8BypuE",
	success: "pgm-success-TMOLrs",
	warning: "pgm-warning-D4YVUK",
	error: "pgm-error-GJPWfn",
	icon: "pgm-icon-Wr6Y8k",
	body: "pgm-body-MCyger",
	title: "pgm-title-Fxnovo",
	text: "pgm-text-zXbfk6",
	actions: "pgm-actions-8N4whn",
	close: "pgm-close-LFHaPq"
}, Ce = {
	neutral: "info",
	info: "info",
	success: "check_circle",
	warning: "warning",
	error: "error"
}, we = {
	neutral: void 0,
	info: Se.info,
	success: Se.success,
	warning: Se.warning,
	error: Se.error
}, Te = a(function(e, t) {
	let { tone: n = "neutral", title: r, icon: i, actions: a, live: o = !1, onClose: s, closeLabel: c = "Fechar aviso", className: l, children: u, ...d } = e, f = i === void 0 ? Ce[n] : i;
	return /* @__PURE__ */ v("div", {
		role: o ? n === "error" || n === "warning" ? "alert" : "status" : void 0,
		...d,
		ref: t,
		className: [
			Se.callout,
			we[n],
			l
		].filter(Boolean).join(" "),
		children: [
			f !== !1 && f !== null && /* @__PURE__ */ _("span", {
				className: Se.icon,
				"aria-hidden": "true",
				children: typeof f == "string" ? /* @__PURE__ */ _("span", {
					className: "material-symbols-rounded",
					children: f
				}) : f
			}),
			/* @__PURE__ */ v("div", {
				className: Se.body,
				children: [
					r && /* @__PURE__ */ _("div", {
						className: Se.title,
						children: r
					}),
					u && /* @__PURE__ */ _("div", {
						className: Se.text,
						children: u
					}),
					a && /* @__PURE__ */ _("div", {
						className: Se.actions,
						children: a
					})
				]
			}),
			s && /* @__PURE__ */ _(A, {
				className: Se.close,
				size: "small",
				label: c,
				icon: /* @__PURE__ */ _("span", {
					className: "material-symbols-rounded",
					children: "close"
				}),
				onClick: s
			})
		]
	});
}), Ee = {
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
}, De = {
	outlined: Ee.outlined,
	filled: Ee.filled,
	elevated: Ee.elevated
}, Oe = {
	none: Ee.flush,
	compact: Ee.compact,
	normal: void 0
}, ke = a(function(e, t) {
	let { variant: n = "outlined", padding: r = "normal", selected: i, disabled: a = !1, className: o, children: s, ...c } = e, l = "href" in c && c.href !== void 0 ? "link" : "onClick" in c && c.onClick ? "button" : null, u = [
		Ee.card,
		De[n],
		Oe[r],
		l ? Ee.interactive : void 0,
		i ? Ee.selected : void 0,
		a ? Ee.disabled : void 0,
		o
	].filter(Boolean).join(" ");
	if (l === "link") {
		let { href: e, onClick: n, ...r } = c;
		return /* @__PURE__ */ _("a", {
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
		return /* @__PURE__ */ _("button", {
			...n,
			ref: t,
			type: e,
			className: u,
			disabled: a,
			"aria-pressed": i === void 0 ? n["aria-pressed"] : i,
			children: s
		});
	}
	return /* @__PURE__ */ _("div", {
		...c,
		ref: t,
		className: u,
		children: s
	});
}), Ae = a(function(e, t) {
	let { title: n, subtitle: r, icon: i, actions: a, headingLevel: o = 3, className: s, ...c } = e, l = `h${o}`;
	return /* @__PURE__ */ v("div", {
		...c,
		ref: t,
		className: [Ee.header, s].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ _("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${Ee.headerIcon}`,
				children: i
			}),
			/* @__PURE__ */ v("div", {
				className: Ee.headerText,
				children: [/* @__PURE__ */ _(l, {
					className: Ee.title,
					children: n
				}), r && /* @__PURE__ */ _("p", {
					className: Ee.subtitle,
					children: r
				})]
			}),
			a && /* @__PURE__ */ _("div", {
				className: Ee.headerActions,
				children: a
			})
		]
	});
}), je = a(function(e, t) {
	let { align: n = "end", className: r, ...i } = e;
	return /* @__PURE__ */ _("div", {
		...i,
		ref: t,
		"data-align": n,
		className: [Ee.actions, r].filter(Boolean).join(" ")
	});
});
// src/components/internal/useStableId.ts
function Me(e) {
	let t = u().replace(/:/g, "");
	return e ?? `pgm-${t}`;
}
var Ne = {
	carousel: "pgm-carousel-OzYspo",
	track: "pgm-track-5PA8hW",
	item: "pgm-item-AWH0pm",
	controls: "pgm-controls-hrRvl9",
	indicator: "pgm-indicator-pFN5GK",
	dot: "pgm-dot-vEB56M",
	dotActive: "pgm-dotActive-OSSUg2"
}, Pe = a(function(e, t) {
	let { className: n, children: r, ...i } = e;
	return /* @__PURE__ */ _("div", {
		role: "group",
		"aria-roledescription": "slide",
		...i,
		ref: t,
		className: [Ne.item, n].filter(Boolean).join(" "),
		children: r
	});
}), Fe = (e, t) => `${e} de ${t}`, Ie = (e, t) => `Ir para ${e} de ${t}`, Le = a(function(t, r) {
	let { label: i, children: a, itemWidth: c = "100%", gap: u = "var(--pgm-sys-space-100)", index: d, onIndexChange: f, showControls: h = !0, showIndicator: g = !0, previousLabel: y = "Anterior", nextLabel: b = "Próximo", formatSlideLabel: x = Fe, formatIndicatorLabel: S = Ie, className: C, style: w, onKeyDown: T, ...E } = t, D = Me(), O = p(null), k = e.toArray(a).filter(o), j = k.length, [M, N] = m(0), P = Math.min(Math.max(0, d ?? M), Math.max(0, j - 1)), F = p(!1), I = s((e, t = !0) => {
		let n = O.current, r = n?.children[e];
		if (!n || !r) return;
		F.current = !0;
		let i = r.offsetLeft - n.offsetLeft;
		typeof n.scrollTo == "function" ? n.scrollTo({
			left: i,
			behavior: t ? "smooth" : "auto"
		}) : n.scrollLeft = i, window.setTimeout(() => {
			F.current = !1;
		}, 400);
	}, []), L = (e) => {
		let t = Math.min(Math.max(0, e), j - 1);
		d === void 0 && N(t), f?.(t), I(t);
	};
	l(() => {
		d !== void 0 && I(d);
	}, [d, I]), l(() => {
		let e = O.current;
		e && Array.from(e.children).forEach((e, t) => {
			t === P ? e.removeAttribute("inert") : e.setAttribute("inert", "");
		});
	}, [P, j]);
	let R = () => {
		let e = O.current;
		if (!e || F.current) return;
		let t = Array.from(e.children), n = 0, r = Infinity;
		t.forEach((t, i) => {
			let a = Math.abs(t.offsetLeft - e.offsetLeft - e.scrollLeft);
			a < r && (r = a, n = i);
		}), n !== P && (d === void 0 && N(n), f?.(n));
	}, z = (e) => {
		T?.(e), e.defaultPrevented || (e.key === "ArrowRight" ? (e.preventDefault(), L(P + 1)) : e.key === "ArrowLeft" && (e.preventDefault(), L(P - 1)));
	}, B = {
		...w,
		"--pgm-carousel-item-width": c,
		"--pgm-carousel-gap": u
	};
	return /* @__PURE__ */ v("section", {
		...E,
		ref: r,
		"aria-roledescription": "carousel",
		"aria-label": i,
		style: B,
		className: [Ne.carousel, C].filter(Boolean).join(" "),
		onKeyDown: z,
		children: [/* @__PURE__ */ _("div", {
			ref: O,
			id: `${D}-track`,
			className: Ne.track,
			tabIndex: 0,
			"aria-live": "polite",
			onScroll: R,
			children: k.map((e, t) => n(e, {
				key: e.key ?? t,
				"aria-label": e.props["aria-label"] ?? x(t + 1, j),
				"aria-hidden": t !== P || void 0
			}))
		}), j > 1 && (h || g) && /* @__PURE__ */ v("div", {
			className: Ne.controls,
			children: [
				h && /* @__PURE__ */ _(A, {
					size: "small",
					variant: "tonal",
					label: y,
					"aria-controls": `${D}-track`,
					disabled: P === 0,
					icon: /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "chevron_left"
					}),
					onClick: () => L(P - 1)
				}),
				g && /* @__PURE__ */ _("div", {
					className: Ne.indicator,
					children: k.map((e, t) => /* @__PURE__ */ _("button", {
						type: "button",
						className: [Ne.dot, t === P ? Ne.dotActive : void 0].filter(Boolean).join(" "),
						"aria-label": S(t + 1, j),
						"aria-current": t === P ? "true" : void 0,
						"aria-controls": `${D}-track`,
						onClick: () => L(t)
					}, e.key ?? t))
				}),
				h && /* @__PURE__ */ _(A, {
					size: "small",
					variant: "tonal",
					label: b,
					"aria-controls": `${D}-track`,
					disabled: P === j - 1,
					icon: /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "chevron_right"
					}),
					onClick: () => L(P + 1)
				})
			]
		})]
	});
}), Re = [
	"blue",
	"orange",
	"teal",
	"pink",
	"green",
	"purple",
	"yellow",
	"red",
	"gray"
], ze = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
], Be = [
	"primary5",
	"extra2",
	"success5",
	"warning5",
	"extra4",
	"danger4",
	"extra6",
	"extra8",
	"neutral5"
], Ve = (e) => `--pgm-sys-color-${e}`;
function He(e, t) {
	if (!t || typeof window > "u" || typeof getComputedStyle != "function") return `var(${e})`;
	let n = t === !0 ? document.documentElement : t;
	return getComputedStyle(n).getPropertyValue(e).trim() || `var(${e})`;
}
function Ue(e, t) {
	return t === "solid" ? `chart-${e}` : t === "container" ? `chart-${e}-container` : t === "on-solid" ? `chart-on-${e}` : `chart-on-${e}-container`;
}
function We(e, t = {}) {
	return He(Ve(Ue(e, t.variant ?? "solid")), t.resolve);
}
function Ge(e = Re.length, t = {}) {
	let n = t.families?.length ? t.families : Re;
	return Array.from({ length: Math.max(0, e) }, (e, r) => We(n[r % n.length], t));
}
function Ke(e = {}) {
	let { resolve: t } = e, n = t && typeof window < "u" ? He("--pgm-sys-typescale-body-small-font", t) : "var(--pgm-sys-typescale-body-small-font)";
	return {
		text: He(Ve("on-surface"), t),
		mutedText: He(Ve("on-surface-variant"), t),
		axis: He(Ve("outline"), t),
		grid: He(Ve("outline-variant"), t),
		surface: He(Ve("surface-container-lowest"), t),
		tooltipBackground: He(Ve("inverse-surface"), t),
		tooltipText: He(Ve("inverse-on-surface"), t),
		primary: He(Ve("primary"), t),
		font: n
	};
}
function qe(e, t = {}) {
	let n = `categorical-${e}`;
	return {
		number: e,
		token: n,
		color: He(Ve(n), t.resolve),
		onColor: He(Ve(`on-${n}`), t.resolve),
		container: He(Ve(`${n}-container`), t.resolve),
		onContainer: He(Ve(`on-${n}-container`), t.resolve)
	};
}
function Je(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= 9;
}
function Ye(e) {
	if (!e) return null;
	let t = e.trim(), n = t.match(/categorical-([1-9])\b/);
	if (n) return Number(n[1]);
	let r = t.replace(/^var\(\s*--/, "").replace(/\s*\)$/, "").replace(/^--/, ""), i = Be.indexOf(r);
	return i === -1 ? null : i + 1;
}
var Xe = {
	skeleton: "pgm-skeleton-CB4uFW",
	pulse: "pgm-pulse-8RWFnB",
	text: "pgm-text--A8IFh",
	rect: "pgm-rect-do1uRo",
	circle: "pgm-circle-DYcl8F"
}, Ze = {
	text: Xe.text,
	rect: Xe.rect,
	circle: Xe.circle
}, Qe = a(function(e, t) {
	let { shape: n = "text", width: r, height: i, className: a, style: o, ...s } = e;
	return /* @__PURE__ */ _("span", {
		"aria-hidden": "true",
		...s,
		ref: t,
		className: [
			Xe.skeleton,
			Ze[n],
			a
		].filter(Boolean).join(" "),
		style: {
			width: r,
			height: i,
			...o
		}
	});
}), Y = {
	chart: "pgm-chart-2zxbSh",
	plot: "pgm-plot-qcHVxq",
	svg: "pgm-svg-T6v-Fq",
	gridLine: "pgm-gridLine-IOhbVw",
	baseline: "pgm-baseline-2Dw-DH",
	axisLabel: "pgm-axisLabel-hOzfY1",
	categoryLabel: "pgm-categoryLabel-WLxiSo",
	highlight: "pgm-highlight-5VhE9F",
	cursor: "pgm-cursor-yBrsxO",
	dimmed: "pgm-dimmed-I7Bjlt",
	line: "pgm-line-qajxdj",
	area: "pgm-area-e7Hcc6",
	point: "pgm-point-RMg-Ua",
	tooltip: "pgm-tooltip-pnZ3Hz",
	tooltipLeftSide: "pgm-tooltipLeftSide-IwXOxV",
	tooltipTitle: "pgm-tooltipTitle-tiZJRC",
	tooltipRow: "pgm-tooltipRow-hwkRUx",
	tooltipLabel: "pgm-tooltipLabel-aQz-Ue",
	tooltipValue: "pgm-tooltipValue-OYsEin",
	legend: "pgm-legend-lII2Z6",
	legendItem: "pgm-legendItem-1Hk9Rc",
	legendValue: "pgm-legendValue--Ssdby",
	swatch: "pgm-swatch-CI6rTB",
	swatchDashed: "pgm-swatchDashed-vlW6Kf",
	empty: "pgm-empty-3BTyef",
	donutFigure: "pgm-donutFigure-SR7qkJ",
	donut: "pgm-donut-PI1eql",
	donutCenter: "pgm-donutCenter-MqjjPi",
	donutValue: "pgm-donutValue-fOpSgY",
	donutLabel: "pgm-donutLabel-ltqc93",
	barList: "pgm-barList-LYshg-",
	barRow: "pgm-barRow-ljdm8i",
	barLabel: "pgm-barLabel-f7ZK7-",
	barSupporting: "pgm-barSupporting-1uO3Di",
	barTrack: "pgm-barTrack-5T1RQW",
	barFill: "pgm-barFill-mt3yqp",
	barValue: "pgm-barValue-0uA9ka",
	visuallyHidden: "pgm-visuallyHidden-0rgjpa"
}, $e = a(function({ items: e, className: t, ...n }, r) {
	return /* @__PURE__ */ _("ul", {
		...n,
		ref: r,
		className: [Y.legend, t].filter(Boolean).join(" "),
		children: e.map((e, t) => /* @__PURE__ */ v("li", {
			className: Y.legendItem,
			children: [
				/* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: [Y.swatch, e.dashed ? Y.swatchDashed : void 0].filter(Boolean).join(" "),
					style: {
						background: e.dashed ? void 0 : e.color,
						borderColor: e.color
					}
				}),
				/* @__PURE__ */ _("span", { children: e.label }),
				e.value !== void 0 && /* @__PURE__ */ _("span", {
					className: Y.legendValue,
					children: e.value
				})
			]
		}, e.key ?? t))
	});
});
// src/components/charts/scale.ts
function et(e) {
	if (!Number.isFinite(e) || e <= 0) return 1;
	let t = Math.floor(Math.log10(e)), n = e / 10 ** t;
	return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * 10 ** t;
}
function tt(e, t = 4) {
	let n = et((e > 0 ? e : 1) / t), r = Math.max(n, Math.ceil((e > 0 ? e : 1) / n) * n), i = [];
	for (let e = 0; e <= r + n / 2; e += n) i.push(Number(e.toPrecision(12)));
	return {
		top: r,
		ticks: i
	};
}
var nt = new Intl.NumberFormat("pt-BR", {
	notation: "compact",
	maximumFractionDigits: 1
}), rt = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 }), it = (e) => nt.format(e), at = (e) => rt.format(e);
// src/components/charts/useWidth.ts
function ot(e = 640) {
	let [t, n] = m(null), [r, i] = m(e), a = s((e) => n(e), []);
	return d(() => {
		if (!t) return;
		let e = () => {
			let e = t.getBoundingClientRect().width;
			e > 0 && i(Math.round(e));
		};
		if (e(), typeof ResizeObserver != "function") return;
		let n = new ResizeObserver(e);
		return n.observe(t), () => n.disconnect();
	}, [t]), [a, r];
}
// src/components/charts/CartesianChart.tsx
var st = {
	top: 12,
	right: 8,
	bottom: 28
}, ct = a(function(e, t) {
	let { kind: n, stacked: r = !1, label: i, categories: a, series: o, height: s = 240, max: c, highlight: l, loading: u = !1, emptyText: d = "Sem dados no período", showLegend: f = o.length > 1, showTable: p = !0, formatValue: h = at, formatAxis: g = it, formatCategory: y = (e) => e, className: b, ...x } = e, [S, C] = ot(), [w, T] = m(null), E = Ge(o.length), D = o.map((e, t) => e.color ?? E[t]), O = (e, t) => {
		let n = e.data[t];
		return typeof n == "number" && Number.isFinite(n) ? n : null;
	}, k = a.map((e, t) => o.reduce((e, n) => e + Math.max(0, O(n, t) ?? 0), 0)), A = r ? Math.max(0, ...k) : Math.max(0, ...o.flatMap((e) => a.map((t, n) => O(e, n) ?? 0))), j = a.length === 0 || o.every((e) => a.every((t, n) => O(e, n) === null)), M = c ? {
		top: c,
		ticks: [
			0,
			.25,
			.5,
			.75,
			1
		].map((e) => e * c)
	} : tt(A), N = M.top, P = M.ticks, F = Math.max(32, Math.max(...P.map((e) => g(e).length)) * 7 + 12), I = Math.max(10, C - F - st.right), L = Math.max(10, s - st.top - st.bottom), R = I / Math.max(1, a.length), z = (e) => st.top + L - L * Math.max(0, e) / N, B = (e) => F + R * e + R / 2, V = r ? Math.min(28, R - 8) : Math.max(2, Math.min(18, (R - 8) / Math.max(1, o.length) - 2)), ee = (e) => {
		if (a.length) {
			if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
				e.preventDefault();
				let t = e.key === "ArrowRight" ? 1 : -1;
				T((e) => e === null ? t === 1 ? 0 : a.length - 1 : Math.min(a.length - 1, Math.max(0, e + t)));
			} else e.key === "Home" || e.key === "End" ? (e.preventDefault(), T(e.key === "Home" ? 0 : a.length - 1)) : e.key === "Escape" && T(null);
		}
	}, te = 6.4, ne = Math.max(1, ...a.map((e) => e.length)), H = Math.floor((R - 6) / te), U = ne <= 4, re = U && H < ne ? Math.ceil((ne * te + 6) / R) : 1, W = (e, t) => re > 1 && t !== l && (t % re !== 0 || l !== void 0 && Math.abs(t - l) < re) ? null : U || e.length <= H ? e : `${e.slice(0, Math.max(3, H - 1))}…`, G = w !== null && B(w) + R / 2 + 200 > C, K = w === null ? 0 : G ? B(w) - R / 2 - 8 : B(w) + R / 2 + 8;
	return /* @__PURE__ */ v("figure", {
		...x,
		ref: t,
		className: [Y.chart, b].filter(Boolean).join(" "),
		children: [
			u ? /* @__PURE__ */ _(Qe, {
				shape: "rect",
				height: s
			}) : j ? /* @__PURE__ */ _("div", {
				className: Y.empty,
				style: { height: s },
				children: d
			}) : /* @__PURE__ */ v("div", {
				ref: S,
				className: Y.plot,
				role: "img",
				"aria-label": i,
				tabIndex: 0,
				onKeyDown: ee,
				onBlur: () => T(null),
				onMouseLeave: () => T(null),
				children: [/* @__PURE__ */ v("svg", {
					width: C,
					height: s,
					viewBox: `0 0 ${C} ${s}`,
					"aria-hidden": "true",
					className: Y.svg,
					children: [
						P.map((e, t) => /* @__PURE__ */ v("g", { children: [/* @__PURE__ */ _("line", {
							x1: F,
							x2: C - st.right,
							y1: z(e),
							y2: z(e),
							className: t === 0 ? Y.baseline : Y.gridLine
						}), /* @__PURE__ */ _("text", {
							x: F - 8,
							y: z(e) + 4,
							textAnchor: "end",
							className: Y.axisLabel,
							children: g(e)
						})] }, e)),
						a.map((e, t) => /* @__PURE__ */ v("g", { children: [w === t && /* @__PURE__ */ _("rect", {
							x: F + R * t,
							y: st.top,
							width: R,
							height: L,
							className: Y.cursor
						}), /* @__PURE__ */ _("text", {
							x: B(t),
							y: s - 8,
							textAnchor: "middle",
							className: [Y.categoryLabel, l === t ? Y.highlight : void 0].filter(Boolean).join(" "),
							children: W(e, t)
						})] }, `${e}-${t}`)),
						n === "bar" && a.map((e, t) => {
							let n = 0, i = B(t) - (r ? V / 2 : (o.length * (V + 2) - 2) / 2);
							return /* @__PURE__ */ _("g", { children: o.map((e, a) => {
								let o = O(e, t);
								if (o === null || o <= 0) return null;
								let s = r ? i : i + a * (V + 2), c = z(n + o), l = z(n) - c;
								r && (n += o);
								let u = Math.min(V / 2, 6, l);
								return /* @__PURE__ */ _("path", {
									d: `M${s},${c + l} V${c + u} Q${s},${c} ${s + u},${c} H${s + V - u} Q${s + V},${c} ${s + V},${c + u} V${c + l} Z`,
									fill: D[a],
									className: w !== null && w !== t ? Y.dimmed : void 0
								}, e.key);
							}) }, t);
						}),
						n === "line" && o.map((e, t) => {
							let n = a.map((t, n) => ({
								index: n,
								amount: O(e, n)
							})).filter((e) => e.amount !== null);
							if (!n.length) return null;
							let r = n.map((e, t) => `${t ? "L" : "M"}${B(e.index)},${z(e.amount)}`).join(" ");
							return /* @__PURE__ */ v("g", { children: [
								e.area && /* @__PURE__ */ _("path", {
									d: `${r} L${B(n[n.length - 1].index)},${z(0)} L${B(n[0].index)},${z(0)} Z`,
									fill: D[t],
									className: Y.area
								}),
								/* @__PURE__ */ _("path", {
									d: r,
									fill: "none",
									stroke: D[t],
									strokeDasharray: e.dashed ? "6 5" : void 0,
									className: Y.line
								}),
								n.map((e) => /* @__PURE__ */ _("circle", {
									cx: B(e.index),
									cy: z(e.amount),
									r: w === e.index ? 5 : 3,
									fill: D[t],
									className: Y.point
								}, e.index))
							] }, e.key);
						}),
						a.map((e, t) => /* @__PURE__ */ _("rect", {
							x: F + R * t,
							y: st.top,
							width: R,
							height: L,
							fill: "transparent",
							onMouseEnter: () => T(t)
						}, t))
					]
				}), w !== null && /* @__PURE__ */ v("div", {
					className: [Y.tooltip, G ? Y.tooltipLeftSide : void 0].filter(Boolean).join(" "),
					style: { left: Math.max(0, K) },
					"aria-hidden": "true",
					children: [/* @__PURE__ */ _("span", {
						className: Y.tooltipTitle,
						children: y(a[w], w)
					}), o.map((e, t) => {
						let n = O(e, w);
						return /* @__PURE__ */ v("span", {
							className: Y.tooltipRow,
							children: [
								/* @__PURE__ */ _("span", {
									className: Y.swatch,
									style: {
										background: D[t],
										borderColor: D[t]
									}
								}),
								/* @__PURE__ */ _("span", {
									className: Y.tooltipLabel,
									children: e.label
								}),
								/* @__PURE__ */ _("span", {
									className: Y.tooltipValue,
									children: n === null ? "—" : h(n)
								})
							]
						}, e.key);
					})]
				})]
			}),
			f && !u && !j && /* @__PURE__ */ _($e, { items: o.map((e, t) => ({
				key: e.key,
				label: e.label,
				color: D[t],
				dashed: e.dashed
			})) }),
			p && !u && !j && /* @__PURE__ */ v("table", {
				className: Y.visuallyHidden,
				children: [
					/* @__PURE__ */ _("caption", { children: i }),
					/* @__PURE__ */ _("thead", { children: /* @__PURE__ */ v("tr", { children: [/* @__PURE__ */ _("th", {
						scope: "col",
						children: " "
					}), o.map((e) => /* @__PURE__ */ _("th", {
						scope: "col",
						children: e.label
					}, e.key))] }) }),
					/* @__PURE__ */ _("tbody", { children: a.map((e, t) => /* @__PURE__ */ v("tr", { children: [/* @__PURE__ */ _("th", {
						scope: "row",
						children: y(e, t)
					}), o.map((e) => {
						let n = O(e, t);
						return /* @__PURE__ */ _("td", { children: n === null ? "—" : h(n) }, e.key);
					})] }, `${e}-${t}`)) })
				]
			})
		]
	});
}), lt = a(function(e, t) {
	return /* @__PURE__ */ _(ct, {
		...e,
		ref: t,
		kind: "bar"
	});
}), ut = a(function(e, t) {
	return /* @__PURE__ */ _(ct, {
		...e,
		ref: t,
		kind: "line"
	});
}), dt = a(function(e, t) {
	let { items: n, max: r, loading: i = !1, loadingRows: a = 4, formatValue: o = at, className: s, ...c } = e, l = r ?? Math.max(0, ...n.map((e) => e.value));
	return /* @__PURE__ */ _("ul", {
		...c,
		ref: t,
		"aria-busy": i || void 0,
		className: [Y.barList, s].filter(Boolean).join(" "),
		children: i ? Array.from({ length: a }, (e, t) => /* @__PURE__ */ v("li", {
			className: Y.barRow,
			children: [
				/* @__PURE__ */ _(Qe, { width: "60%" }),
				/* @__PURE__ */ _(Qe, {}),
				/* @__PURE__ */ _(Qe, { width: "80%" })
			]
		}, t)) : n.map((e) => {
			let t = l > 0 ? Math.min(100, Math.max(0, e.value) / l * 100) : 0;
			return /* @__PURE__ */ v("li", {
				className: Y.barRow,
				children: [
					/* @__PURE__ */ v("span", {
						className: Y.barLabel,
						children: [e.label, e.supportingText && /* @__PURE__ */ _("span", {
							className: Y.barSupporting,
							children: e.supportingText
						})]
					}),
					/* @__PURE__ */ _("span", {
						className: Y.barTrack,
						"aria-hidden": "true",
						children: /* @__PURE__ */ _("span", {
							className: Y.barFill,
							style: {
								width: `${t}%`,
								background: e.color ?? "var(--pgm-sys-color-primary)"
							}
						})
					}),
					/* @__PURE__ */ _("span", {
						className: Y.barValue,
						children: e.displayValue ?? o(e.value)
					})
				]
			}, e.key);
		})
	});
}), ft = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }), pt = (e) => `${ft.format(e)}%`, mt = a(function(e, t) {
	let { label: n, segments: r, centerValue: i, centerLabel: a, size: o = 180, thickness: s = 22, loading: c = !1, emptyText: l = "Sem dados no período", showLegend: u = !0, showPercent: d = !0, formatValue: f = at, formatPercent: p = pt, className: h, ...y } = e, [b, x] = m(null), S = Ge(r.length), C = r.map((e, t) => ({
		...e,
		value: Math.max(0, e.value || 0),
		color: e.color ?? S[t]
	})), w = C.reduce((e, t) => e + t.value, 0), T = (o - s) / 2, E = 2 * Math.PI * T, D = C.filter((e) => e.value > 0).length > 1 ? 2 : 0, O = 0, k = (e) => w ? e / w * 100 : 0;
	return /* @__PURE__ */ v("figure", {
		...y,
		ref: t,
		className: [
			Y.chart,
			Y.donutFigure,
			h
		].filter(Boolean).join(" "),
		children: [
			c ? /* @__PURE__ */ _(Qe, {
				shape: "circle",
				width: o,
				height: o
			}) : w === 0 ? /* @__PURE__ */ _("div", {
				className: Y.empty,
				style: { height: o },
				children: l
			}) : /* @__PURE__ */ v("div", {
				className: Y.donut,
				style: {
					width: o,
					height: o
				},
				role: "img",
				"aria-label": n,
				children: [/* @__PURE__ */ _("svg", {
					width: o,
					height: o,
					viewBox: `0 0 ${o} ${o}`,
					"aria-hidden": "true",
					children: C.map((e, t) => {
						let n = e.value / w * E, r = Math.max(0, n - D), i = /* @__PURE__ */ _("circle", {
							cx: o / 2,
							cy: o / 2,
							r: T,
							fill: "none",
							stroke: e.color,
							strokeWidth: b === t ? s + 4 : s,
							strokeDasharray: `${r} ${E - r}`,
							strokeDashoffset: -O,
							transform: `rotate(-90 ${o / 2} ${o / 2})`,
							className: b !== null && b !== t ? Y.dimmed : void 0,
							onMouseEnter: () => x(t),
							onMouseLeave: () => x(null)
						}, e.key);
						return O += n, i;
					})
				}), /* @__PURE__ */ _("div", {
					className: Y.donutCenter,
					"aria-hidden": "true",
					children: b === null ? /* @__PURE__ */ v(g, { children: [i !== void 0 && /* @__PURE__ */ _("span", {
						className: Y.donutValue,
						children: i
					}), a !== void 0 && /* @__PURE__ */ _("span", {
						className: Y.donutLabel,
						children: a
					})] }) : /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
						className: Y.donutValue,
						children: f(C[b].value)
					}), /* @__PURE__ */ _("span", {
						className: Y.donutLabel,
						children: C[b].label
					})] })
				})]
			}),
			u && !c && w > 0 && /* @__PURE__ */ _($e, { items: C.map((e) => ({
				key: e.key,
				label: e.label,
				color: e.color,
				value: d ? p(k(e.value)) : void 0
			})) }),
			!c && w > 0 && /* @__PURE__ */ v("table", {
				className: Y.visuallyHidden,
				children: [/* @__PURE__ */ _("caption", { children: n }), /* @__PURE__ */ _("tbody", { children: C.map((e) => /* @__PURE__ */ v("tr", { children: [
					/* @__PURE__ */ _("th", {
						scope: "row",
						children: e.label
					}),
					/* @__PURE__ */ _("td", { children: f(e.value) }),
					/* @__PURE__ */ _("td", { children: p(k(e.value)) })
				] }, e.key)) })]
			})
		]
	});
}), ht = {
	root: "pgm-root-mY3qkL",
	error: "pgm-error-E-bmDc",
	control: "pgm-control-PxoNk8",
	input: "pgm-input-2kt-hM",
	disabled: "pgm-disabled-x7-egG",
	mark: "pgm-mark-MRzLEs",
	check: "pgm-check-4HYWnN",
	dash: "pgm-dash-5Dkdla",
	label: "pgm-label-cwRtIX"
}, gt = a(function(e, t) {
	let { id: n, label: r, indeterminate: i = !1, error: a = !1, disabled: o, className: s, style: c, ...l } = e, u = Me(n), f = p(null);
	return d(() => {
		f.current && (f.current.indeterminate = i);
	}, [i]), /* @__PURE__ */ v("label", {
		htmlFor: u,
		style: c,
		className: [
			ht.root,
			a ? ht.error : void 0,
			o ? ht.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("span", {
			className: ht.control,
			children: [/* @__PURE__ */ _("input", {
				...l,
				ref: N(t, f),
				id: u,
				type: "checkbox",
				disabled: o,
				"aria-invalid": a || void 0,
				className: ht.input
			}), /* @__PURE__ */ v("svg", {
				className: ht.mark,
				viewBox: "0 0 18 18",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ _("path", {
					className: ht.check,
					d: "M7.1 12.6 3.5 9l1.3-1.3 2.3 2.3 6.1-6.1 1.3 1.3Z"
				}), /* @__PURE__ */ _("rect", {
					className: ht.dash,
					x: "4",
					y: "8",
					width: "10",
					height: "2"
				})]
			})]
		}), r && /* @__PURE__ */ _("span", {
			className: ht.label,
			children: r
		})]
	});
}), _t = {
	chip: "pgm-chip-0nys-D",
	withLeading: "pgm-withLeading-wHZNIP",
	withTrailing: "pgm-withTrailing-Pt3Nmo",
	filter: "pgm-filter-MWwE96",
	input: "pgm-input-htC-Yo",
	selected: "pgm-selected-wzeTF8",
	dot: "pgm-dot--BrvNq",
	categorical: "pgm-categorical-flrIDP",
	elevated: "pgm-elevated-qeWy5F",
	disabled: "pgm-disabled-5Z-a8v",
	action: "pgm-action--EHB0h",
	label: "pgm-label-Ov9pgy",
	remove: "pgm-remove-PcFU2E",
	icon: "pgm-icon-dtR-Ki",
	trailing: "pgm-trailing-U8AjPK"
}, vt = (e, t) => /* @__PURE__ */ _("span", {
	"aria-hidden": "true",
	className: `material-symbols-rounded ${_t.icon} ${t}`,
	children: e
}), yt = a(function(e, t) {
	let { variant: n = "assist", icon: r, selected: i = !1, onSelectedChange: a, menu: o = !1, elevated: s = !1, onRemove: c, removeLabel: l, color: u, disabled: d = !1, type: f = "button", onClick: p, className: m, style: h, children: g, ...y } = e, b = n === "filter", x = n === "input", S = b && i ? "check" : r, C = u !== void 0 && !S, w = u === void 0 ? h : {
		...h,
		"--_cat": `var(--pgm-sys-color-categorical-${u})`,
		"--_cat-container": `var(--pgm-sys-color-categorical-${u}-container)`,
		"--_on-cat-container": `var(--pgm-sys-color-on-categorical-${u}-container)`
	}, T = C ? /* @__PURE__ */ _("span", {
		"aria-hidden": "true",
		className: _t.dot
	}) : null, E = [
		_t.chip,
		_t[n],
		i ? _t.selected : void 0,
		s ? _t.elevated : void 0,
		S || C ? _t.withLeading : void 0,
		u === void 0 ? void 0 : _t.categorical,
		o || x && c ? _t.withTrailing : void 0,
		d ? _t.disabled : void 0,
		m
	].filter(Boolean).join(" ");
	return x ? /* @__PURE__ */ v("span", {
		className: E,
		style: w,
		children: [
			S && vt(S, _t.leading),
			T,
			/* @__PURE__ */ _("button", {
				...y,
				ref: t,
				type: f,
				disabled: d,
				className: _t.action,
				onClick: p,
				onKeyDown: (e) => {
					y.onKeyDown?.(e), c && !e.defaultPrevented && (e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: g
			}),
			c && /* @__PURE__ */ _("button", {
				type: "button",
				disabled: d,
				className: _t.remove,
				"aria-label": l ?? (typeof g == "string" ? `Remover ${g}` : "Remover"),
				onClick: c,
				onKeyDown: (e) => {
					(e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: vt("close", _t.trailing)
			})
		]
	}) : /* @__PURE__ */ v("button", {
		...y,
		ref: t,
		type: f,
		disabled: d,
		"aria-pressed": b && !o ? i : void 0,
		"aria-haspopup": o ? "menu" : y["aria-haspopup"],
		className: E,
		style: w,
		onClick: (e) => {
			p?.(e), !e.defaultPrevented && b && !o && a?.(!i);
		},
		children: [
			S && vt(S, _t.leading),
			T,
			/* @__PURE__ */ _("span", {
				className: _t.label,
				children: g
			}),
			o && vt("arrow_drop_down", _t.trailing)
		]
	});
}), bt = {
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
function xt(e) {
	let { id: t, label: n, required: r = !1, disabled: i = !1, error: a = !1, supportingText: o, leadingIcon: s, trailingIcon: c, trailing: l, prefix: u, suffix: d, placeholder: f, multiline: m = !1, floating: h = !1, focused: g = !1, counter: y, density: b, className: x, style: S, containerClassName: C, bodyClassName: w, containerRef: T, children: E } = e, D = p(null), O = typeof a == "string" && a ? a : o, k = O || y !== void 0 ? `${t}-supporting` : void 0, A = !!a, j = A && !c && !l;
	return /* @__PURE__ */ v("div", {
		"data-pgm-density": b,
		style: S,
		className: [
			bt.field,
			A ? bt.error : void 0,
			i ? bt.disabled : void 0,
			m ? bt.multiline : void 0,
			h ? bt.floating : void 0,
			g ? bt.focused : void 0,
			s ? bt.withLeading : void 0,
			c || l || j ? bt.withTrailing : void 0,
			x
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("div", {
			ref: (e) => {
				D.current = e, T?.(e);
			},
			className: [bt.container, C].filter(Boolean).join(" "),
			onMouseDown: (e) => {
				let t = e.target;
				i || t.closest("input, textarea, button, a, [role='combobox'], [tabindex]") || (e.preventDefault(), D.current?.querySelector(`.${bt.control}`)?.focus());
			},
			children: [
				s && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${bt.icon}`,
					children: s
				}),
				/* @__PURE__ */ v("div", {
					className: [bt.body, w].filter(Boolean).join(" "),
					children: [
						u && /* @__PURE__ */ _("span", {
							className: bt.affix,
							children: u
						}),
						E({
							id: t,
							className: bt.control,
							placeholder: f || " ",
							"aria-describedby": k,
							"aria-invalid": A || void 0
						}),
						d && /* @__PURE__ */ _("span", {
							className: bt.affix,
							children: d
						})
					]
				}),
				l,
				(c || j) && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${bt.icon} ${j ? bt.errorIcon : ""}`,
					children: c ?? "error"
				}),
				/* @__PURE__ */ v("label", {
					id: `${t}-label`,
					htmlFor: t,
					className: bt.label,
					children: [n, r && /* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: bt.required,
						children: " *"
					})]
				}),
				/* @__PURE__ */ _("fieldset", {
					"aria-hidden": "true",
					className: bt.outline,
					children: /* @__PURE__ */ _("legend", {
						className: bt.legend,
						children: /* @__PURE__ */ v("span", { children: [n, r ? " *" : ""] })
					})
				})
			]
		}), k && /* @__PURE__ */ v("div", {
			id: k,
			className: bt.supporting,
			children: [/* @__PURE__ */ _("span", { children: O }), y !== void 0 && /* @__PURE__ */ _("span", {
				className: bt.counter,
				children: y
			})]
		})]
	});
}
// src/components/DatePicker/dates.ts
var St = (e, t = 2) => String(e).padStart(t, "0");
function Ct({ year: e, month: t, day: n }) {
	return `${St(e, 4)}-${St(t + 1)}-${St(n)}`;
}
function wt(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})/.exec(e ?? "");
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]) - 1, i = Number(t[3]), a = new Date(n, r, i, 12);
	return a.getFullYear() !== n || a.getMonth() !== r || a.getDate() !== i ? null : {
		year: n,
		month: r,
		day: i
	};
}
function Tt(e, t) {
	let n = new Date(e.year, e.month, e.day + t, 12);
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: n.getDate()
	};
}
function Et(e, t) {
	let n = new Date(e.year, e.month + t, 1, 12), r = Dt(n.getFullYear(), n.getMonth());
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: Math.min(e.day, r)
	};
}
function Dt(e, t) {
	return new Date(e, t + 1, 0, 12).getDate();
}
function Ot(e) {
	return new Date(e.year, e.month, e.day, 12).getDay();
}
function kt() {
	let e = /* @__PURE__ */ new Date();
	return {
		year: e.getFullYear(),
		month: e.getMonth(),
		day: e.getDate()
	};
}
function At(e, t) {
	let n = wt(e);
	return !n || t.min && e < t.min.slice(0, 10) || t.max && e > t.max.slice(0, 10) || t.disabledWeekdays?.includes(Ot(n)) || t.disabledDates?.includes(e) ? !0 : !!t.isDateDisabled?.(e);
}
function jt(e, t) {
	let n = Ot({
		year: e,
		month: t,
		day: 1
	}), r = Dt(e, t), i = Array.from({ length: n }, () => null);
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
function Mt(e) {
	return e.replace(/\D/g, "");
}
function Nt(e, t = !1) {
	let n = Mt(e).slice(0, t ? 12 : 8), r = n.slice(0, 2);
	return n.length > 2 && (r += `/${n.slice(2, 4)}`), n.length > 4 && (r += `/${n.slice(4, 8)}`), t && n.length > 8 && (r += ` ${n.slice(8, 10)}`), t && n.length > 10 && (r += `:${n.slice(10, 12)}`), r;
}
function Pt(e, t = !1) {
	let n = t ? 12 : 8, r = Mt(e).slice(0, n * 2), i = Nt(r.slice(0, n), t);
	return r.length > n ? `${i} – ${Nt(r.slice(n), t)}` : i;
}
function Ft(e, t = !1) {
	let n = Mt(e);
	if (n.length !== (t ? 12 : 8)) return null;
	let r = `${n.slice(4, 8)}-${n.slice(2, 4)}-${n.slice(0, 2)}`;
	if (!wt(r)) return null;
	if (!t) return r;
	let i = Number(n.slice(8, 10)), a = Number(n.slice(10, 12));
	return i > 23 || a > 59 ? null : `${r}T${n.slice(8, 10)}:${n.slice(10, 12)}`;
}
function It(e) {
	let t = wt(e);
	if (!t || !e) return "";
	let n = `${St(t.day)}/${St(t.month + 1)}/${St(t.year, 4)}`, r = /T(\d{2}):(\d{2})/.exec(e);
	return r ? `${n} ${r[1]}:${r[2]}` : n;
}
function Lt(e) {
	let t = /T(\d{2}):(\d{2})/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
function Rt(e, t, n) {
	return `${e.slice(0, 10)}T${St(t)}:${St(n)}`;
}
function zt(e, t) {
	let n = e.slice(11, 16);
	return !(t.minTime && n < t.minTime || t.maxTime && n > t.maxTime || t.min && t.min.length > 10 && e < t.min || t.max && t.max.length > 10 && e > t.max);
}
function Bt(e, t) {
	let n = wt(e), r = wt(t);
	if (!n || !r) return 0;
	let i = new Date(r.year, r.month, r.day, 12).getTime() - new Date(n.year, n.month, n.day, 12).getTime();
	return Math.round(i / 864e5);
}
var Vt = new Intl.DateTimeFormat("pt-BR", {
	month: "long",
	year: "numeric"
}), Ht = new Intl.DateTimeFormat("pt-BR", {
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric"
});
function Ut(e, t) {
	let n = Vt.format(new Date(e, t, 1, 12));
	return n.charAt(0).toUpperCase() + n.slice(1);
}
function Wt(e) {
	return Ht.format(new Date(e.year, e.month, e.day, 12));
}
var Gt = [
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
], X = {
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
}, Kt = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
});
function qt(e) {
	let { rules: t, selected: n, rangeStart: r, rangeEnd: i, initial: a, autoFocus: o = !1, label: s, onSelect: c } = e, u = kt(), f = Ct(u), h = wt(a) ?? wt(n) ?? wt(r) ?? Jt(u, t), [g, y] = m(h), [b, x] = m("days"), S = p(null), C = p(null), w = p(o);
	l(() => {
		w.current && b === "days" && S.current?.querySelector(`[data-date="${Ct(g)}"]`)?.focus();
	}, [g, b]), d(() => {
		if (b !== "years") return;
		let e = C.current?.querySelector(`[data-year="${g.year}"]`);
		e?.focus(), typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "center" });
	}, [b, g.year]);
	let T = wt(t.min), E = wt(t.max), D = T?.year ?? u.year - 100, O = E?.year ?? u.year + 20, k = T !== null && (g.year < T.year || g.year === T.year && g.month <= T.month), j = E !== null && (g.year > E.year || g.year === E.year && g.month >= E.month), M = (e) => {
		w.current = !0, y(e);
	}, N = (e) => {
		let n = {
			ArrowLeft: () => Tt(g, -1),
			ArrowRight: () => Tt(g, 1),
			ArrowUp: () => Tt(g, -7),
			ArrowDown: () => Tt(g, 7),
			Home: () => Tt(g, -Ot(g)),
			End: () => Tt(g, 6 - Ot(g)),
			PageUp: () => Et(g, e.shiftKey ? -12 : -1),
			PageDown: () => Et(g, e.shiftKey ? 12 : 1)
		};
		if (n[e.key]) e.preventDefault(), M(n[e.key]());
		else if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			let n = Ct(g);
			At(n, t) || c(n);
		}
	}, P = (e) => !!(r && i && e > r && e < i);
	return /* @__PURE__ */ v("div", {
		className: X.calendar,
		children: [/* @__PURE__ */ v("div", {
			className: X.header,
			children: [/* @__PURE__ */ v("button", {
				type: "button",
				className: X.period,
				"aria-label": b === "days" ? `${Ut(g.year, g.month)}, escolher ano` : "Voltar para os dias",
				onClick: () => x((e) => e === "days" ? "years" : "days"),
				children: [Ut(g.year, g.month), /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${X.periodIcon}`,
					children: b === "days" ? "arrow_drop_down" : "arrow_drop_up"
				})]
			}), b === "days" && /* @__PURE__ */ v("span", {
				className: X.nav,
				children: [/* @__PURE__ */ _(A, {
					label: "Mês anterior",
					icon: Kt("chevron_left"),
					disabled: k,
					onClick: () => M(Et(g, -1))
				}), /* @__PURE__ */ _(A, {
					label: "Próximo mês",
					icon: Kt("chevron_right"),
					disabled: j,
					onClick: () => M(Et(g, 1))
				})]
			})]
		}), b === "years" ? /* @__PURE__ */ _("div", {
			ref: C,
			className: X.years,
			role: "group",
			"aria-label": "Anos",
			children: Array.from({ length: O - D + 1 }, (e, t) => D + t).map((e) => /* @__PURE__ */ _("button", {
				type: "button",
				"data-year": e,
				"aria-pressed": e === g.year,
				className: [X.year, e === u.year ? X.current : void 0].filter(Boolean).join(" "),
				onClick: () => {
					w.current = !0, y(Jt({
						...g,
						day: Math.min(g.day, 28),
						year: e
					}, t)), x("days");
				},
				children: e
			}, e))
		}) : /* @__PURE__ */ v("table", {
			ref: S,
			role: "grid",
			"aria-label": `${s}, ${Ut(g.year, g.month)}`,
			className: X.grid,
			onKeyDown: N,
			children: [/* @__PURE__ */ _("thead", { children: /* @__PURE__ */ _("tr", { children: Gt.map((e) => /* @__PURE__ */ _("th", {
				scope: "col",
				abbr: e.long,
				className: X.weekday,
				children: e.short
			}, e.long)) }) }), /* @__PURE__ */ _("tbody", { children: jt(g.year, g.month).map((e, a) => /* @__PURE__ */ _("tr", { children: e.map((e, a) => {
				if (!e) return /* @__PURE__ */ _("td", { className: X.empty }, a);
				let o = Ct(e), s = At(o, t), l = o === n || o === r || o === i, u = o === Ct(g);
				return /* @__PURE__ */ _("td", {
					role: "gridcell",
					"data-date": o,
					tabIndex: u ? 0 : -1,
					"aria-selected": l,
					"aria-disabled": s || void 0,
					"aria-current": o === f ? "date" : void 0,
					"aria-label": Wt(e),
					className: [
						X.day,
						l ? X.selected : void 0,
						o === f ? X.today : void 0,
						P(o) ? X.inRange : void 0,
						o === r && i ? X.rangeStart : void 0,
						o === i && r ? X.rangeEnd : void 0
					].filter(Boolean).join(" "),
					onClick: () => {
						M(e), s || c(o);
					},
					children: /* @__PURE__ */ _("span", {
						className: X.dayLabel,
						children: e.day
					})
				}, o);
			}) }, a)) })]
		})]
	});
}
function Jt(e, t) {
	let n = Ct(e);
	return t.min && n < t.min.slice(0, 10) ? wt(t.min) ?? e : t.max && n > t.max.slice(0, 10) ? wt(t.max) ?? e : e;
}
var Yt = {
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
}, Xt = {
	small: Yt.small,
	medium: Yt.medium,
	large: Yt.large,
	fullscreen: Yt.fullscreen
}, Zt = a(function({ open: e, onClose: t, title: n, icon: r, closeLabel: i, actions: a, headerActions: o, size: s = "medium", dismissible: c = !0, className: d, classNames: m = {}, children: h, ...g }, y) {
	let b = p(null), x = f(() => N(b, y), [y]), S = p(!1), C = u(), w = s === "fullscreen", T = i ? /* @__PURE__ */ _(A, {
		label: i,
		onClick: t,
		icon: /* @__PURE__ */ _("svg", {
			viewBox: "0 0 24 24",
			width: "24",
			height: "24",
			fill: "currentColor",
			focusable: "false",
			children: /* @__PURE__ */ _("path", { d: "M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" })
		})
	}) : null;
	return l(() => {
		let t = b.current;
		if (!t || (e ? R(t) : L(t), !e)) return;
		let { overflow: n } = document.body.style;
		return document.body.style.overflow = "hidden", () => {
			document.body.style.overflow = n;
		};
	}, [e]), /* @__PURE__ */ _("dialog", {
		...g,
		ref: x,
		className: [
			Yt.dialog,
			Xt[s],
			d
		].filter(Boolean).join(" "),
		"aria-labelledby": n ? C : void 0,
		onCancel: (e) => {
			e.preventDefault(), c && t();
		},
		onMouseDown: (e) => {
			S.current = e.target === e.currentTarget, g.onMouseDown?.(e);
		},
		onClick: (e) => {
			c && S.current && e.target === e.currentTarget && t(), S.current = !1, g.onClick?.(e);
		},
		children: e && /* @__PURE__ */ v("div", {
			className: [Yt.surface, m.surface].filter(Boolean).join(" "),
			children: [
				(n || i || o) && /* @__PURE__ */ v("div", {
					className: [Yt.header, m.header].filter(Boolean).join(" "),
					children: [
						w && T,
						r && /* @__PURE__ */ _("span", {
							className: Yt.icon,
							"aria-hidden": "true",
							children: r
						}),
						n && /* @__PURE__ */ _("h2", {
							id: C,
							className: [Yt.title, m.title].filter(Boolean).join(" "),
							children: n
						}),
						o,
						!w && T
					]
				}),
				/* @__PURE__ */ _("div", {
					className: [Yt.content, m.content].filter(Boolean).join(" "),
					children: h
				}),
				a && /* @__PURE__ */ _("div", {
					className: [Yt.actions, m.actions].filter(Boolean).join(" "),
					children: a
				})
			]
		})
	});
}), Qt = { popover: "pgm-popover-Ok1tfm" }, $t = 8;
function en(e) {
	try {
		return e.matches(":popover-open");
	} catch {
		return !1;
	}
}
function tn(e) {
	let { open: t, anchor: n, onOutside: r, placement: i = "bottom-start", offset: a = 4, matchWidth: o = !1 } = e, c = p(null), u = p(r);
	u.current = r;
	let f = s(() => {
		let e = c.current, t = n.current;
		if (!e || !t) return;
		let r = t.getBoundingClientRect();
		o && (e.style.minWidth = `${r.width}px`), o === "exact" && (e.style.width = `${r.width}px`), e.style.top = "0px", e.style.left = "0px";
		let s = e.offsetWidth, l = e.offsetHeight, [u, d] = i.split("-"), f = r.bottom + a, p = r.top - a - l, m = f + l <= window.innerHeight - $t, h = p >= $t, g = u === "bottom" ? m || !h ? f : p : h || !m ? p : f;
		g = Math.max($t, Math.min(g, window.innerHeight - l - $t));
		let _ = d === "start" ? r.left : r.right - s;
		_ = Math.max($t, Math.min(_, window.innerWidth - s - $t)), e.style.top = `${g}px`, e.style.left = `${_}px`;
	}, [
		n,
		i,
		a,
		o
	]);
	return d(() => {
		let e = c.current;
		if (e && t) return typeof e.showPopover == "function" && (e.hasAttribute("popover") || e.setAttribute("popover", "manual"), en(e) || e.showPopover()), f(), () => {
			typeof e.hidePopover == "function" && en(e) && e.hidePopover();
		};
	}, [t, f]), l(() => {
		if (!t) return;
		let e = (e) => {
			let t = e.target;
			c.current?.contains(t) || n.current?.contains(t) || u.current(e);
		}, r = typeof ResizeObserver == "function" ? new ResizeObserver(() => f()) : null;
		return c.current && r?.observe(c.current), document.addEventListener("pointerdown", e, !0), window.addEventListener("resize", f), window.addEventListener("scroll", f, !0), () => {
			r?.disconnect(), document.removeEventListener("pointerdown", e, !0), window.removeEventListener("resize", f), window.removeEventListener("scroll", f, !0);
		};
	}, [
		t,
		n,
		f
	]), {
		ref: c,
		position: f
	};
}
// src/components/DatePicker/Surface.tsx
function nn() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches;
}
function rn(e) {
	return e.open ? e.modal ? /* @__PURE__ */ _(Zt, {
		open: !0,
		title: e.title,
		onClose: () => e.onClose(!0),
		actions: e.actions,
		size: "small",
		children: /* @__PURE__ */ _("div", {
			className: X.modalBody,
			children: e.children
		})
	}) : /* @__PURE__ */ _(an, { ...e }) : null;
}
function an({ open: e, anchor: t, title: n, onClose: r, actions: i, children: a }) {
	let { ref: o } = tn({
		open: e,
		anchor: t,
		onOutside: () => r(!1)
	});
	return /* @__PURE__ */ v("div", {
		ref: o,
		role: "dialog",
		"aria-label": n,
		className: `${Qt.popover} ${X.surface}`,
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), r(!0));
		},
		children: [a, i && /* @__PURE__ */ _("div", {
			className: X.actions,
			children: i
		})]
	});
}
// src/components/DatePicker/TimeInput.tsx
var on = (e) => String(e).padStart(2, "0"), sn = a(function(e, t) {
	let { value: n, onChange: r, minuteStep: i = 1, error: a, label: o = "Horário" } = e, s = Me(), [c, l] = m(null), [u, d] = m(null), f = (e, t) => {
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
	}, p = (e) => (t) => {
		(t.key === "ArrowUp" || t.key === "ArrowDown") && (t.preventDefault(), f(e, t.key === "ArrowUp" ? 1 : -1));
	}, h = (e, t) => {
		let a = Number(t.replace(/\D/g, ""));
		t === "" || Number.isNaN(a) || r(e === "hours" ? {
			...n,
			hours: Math.min(a, 23)
		} : {
			...n,
			minutes: Math.min(Math.round(Math.min(a, 59) / i) * i, 60 - i)
		});
	};
	return /* @__PURE__ */ v("div", {
		className: X.time,
		role: "group",
		"aria-labelledby": `${s}-label`,
		"aria-describedby": a ? `${s}-error` : void 0,
		children: [
			/* @__PURE__ */ _("span", {
				id: `${s}-label`,
				className: X.timeLabel,
				children: o
			}),
			/* @__PURE__ */ v("div", {
				className: X.timeFields,
				children: [
					/* @__PURE__ */ v("label", {
						className: X.timePart,
						children: [/* @__PURE__ */ _("input", {
							ref: t,
							className: X.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Hora",
							value: c ?? on(n.hours),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								l(e.target.value), e.target.value.length === 2 && h("hours", e.target.value);
							},
							onBlur: (e) => {
								h("hours", e.target.value), l(null);
							},
							onKeyDown: p("hours")
						}), /* @__PURE__ */ _("span", {
							className: X.timeHint,
							children: "Hora"
						})]
					}),
					/* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: X.timeSeparator,
						children: ":"
					}),
					/* @__PURE__ */ v("label", {
						className: X.timePart,
						children: [/* @__PURE__ */ _("input", {
							className: X.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Minuto",
							value: u ?? on(n.minutes),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								d(e.target.value), e.target.value.length === 2 && h("minutes", e.target.value);
							},
							onBlur: (e) => {
								h("minutes", e.target.value), d(null);
							},
							onKeyDown: p("minutes")
						}), /* @__PURE__ */ _("span", {
							className: X.timeHint,
							children: "Minuto"
						})]
					})
				]
			}),
			a && /* @__PURE__ */ _("span", {
				id: `${s}-error`,
				className: X.timeError,
				role: "alert",
				children: a
			})
		]
	});
}), cn = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
});
function ln(e) {
	return {
		min: e.min,
		max: e.max,
		disabledWeekdays: e.disabledWeekdays,
		disabledDates: e.disabledDates,
		isDateDisabled: e.isDateDisabled
	};
}
function un(e, t, n, r) {
	return typeof e == "string" && e ? e : t === "invalid" ? n : t === "unavailable" ? r : e;
}
function dn(e) {
	let t = /^(\d{2}):(\d{2})$/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
var fn = a(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: o, withTime: s = !1, minuteStep: c = 1, minTime: u, maxTime: d, required: f, disabled: h, readOnly: y, error: b, supportingText: x, placeholder: S, density: C, className: w, invalidText: E = s ? "Data e hora inválidas" : "Data inválida", unavailableText: D = "Data indisponível", unavailableTimeText: O = "Horário indisponível", openLabel: k = "Abrir calendário", onBlur: j, onKeyDown: M, style: P, min: F, max: I, disabledWeekdays: L, disabledDates: R, isDateDisabled: z, ...B } = e, V = ln(e), ee = Me(r), te = p(null), ne = p(null), H = p(null), U = p(a), [re, W] = m(() => It(a)), [G, K] = m(null), [ie, ae] = m(!1), [oe, se] = m(!1), [q, ce] = m(null), [le, J] = m({
		hours: 0,
		minutes: 0
	}), [ue, de] = m();
	l(() => {
		a !== U.current && (U.current = a, W(It(a)), K(null));
	}, [a]);
	let fe = (e) => {
		e !== U.current && (U.current = e, o(e));
	}, pe = (t) => !At(t.slice(0, 10), V) && (!s || zt(t, {
		min: e.min,
		max: e.max,
		minTime: u,
		maxTime: d
	})), me = (e) => {
		fe(e), W(It(e)), K(null);
	}, he = (e) => {
		let t = Nt(e.target.value, s);
		if (W(t), Mt(t).length < (s ? 12 : 8)) {
			K(null), fe(null);
			return;
		}
		let n = Ft(t, s);
		n ? pe(n) ? (K(null), fe(n)) : (K("unavailable"), fe(null)) : (K("invalid"), fe(null));
	}, ge = (e) => {
		let t = Mt(re).length;
		t > 0 && t < (s ? 12 : 8) && K("invalid"), j?.(e);
	}, _e = () => {
		h || y || (ce(a?.slice(0, 10) ?? null), J(Lt(a) ?? dn(u) ?? {
			hours: 0,
			minutes: 0
		}), de(void 0), se(nn()), ae(!0));
	}, ve = (e) => {
		ae(!1), e && te.current?.focus();
	}, ye = (e) => {
		s ? (ce(e), de(void 0), requestAnimationFrame(() => H.current?.focus())) : (me(e), ve(!0));
	}, be = () => {
		if (!q) return;
		let e = Rt(q, le.hours, le.minutes);
		pe(e) ? (me(e), ve(!0)) : de(O);
	}, xe = (e) => {
		e.altKey && e.key === "ArrowDown" && (e.preventDefault(), _e());
	};
	return /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ _(xt, {
			id: ee,
			label: n,
			required: f,
			disabled: h,
			error: un(b, G, E, D),
			supportingText: x,
			placeholder: S ?? (s ? "dd/mm/aaaa hh:mm" : "dd/mm/aaaa"),
			density: C,
			className: w,
			style: P,
			focused: ie,
			containerRef: (e) => {
				ne.current = e;
			},
			trailing: /* @__PURE__ */ _(A, {
				label: k,
				icon: cn(s ? "event_upcoming" : "calendar_today"),
				disabled: h || y,
				"aria-haspopup": "dialog",
				"aria-expanded": ie,
				onClick: _e
			}),
			children: (e) => /* @__PURE__ */ _("input", {
				...B,
				...e,
				ref: N(t, te),
				inputMode: "numeric",
				autoComplete: "off",
				value: re,
				required: f,
				disabled: h,
				readOnly: y,
				onChange: he,
				onBlur: ge,
				onKeyDown: (e) => {
					M?.(e), e.defaultPrevented || xe(e);
				}
			})
		}),
		i && /* @__PURE__ */ _("input", {
			type: "hidden",
			name: i,
			value: a ?? ""
		}),
		/* @__PURE__ */ v(rn, {
			open: ie,
			modal: oe,
			anchor: ne,
			title: s ? "Escolher data e hora" : "Escolher data",
			onClose: ve,
			actions: s ? /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _(T, {
				variant: "text",
				onClick: () => ve(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ _(T, {
				variant: "text",
				disabled: !q,
				onClick: be,
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ _(qt, {
				rules: V,
				label: s ? "Data" : "Calendário",
				selected: q,
				autoFocus: !0,
				onSelect: ye
			}), s && /* @__PURE__ */ _(sn, {
				ref: H,
				value: le,
				minuteStep: c,
				error: ue,
				onChange: (e) => {
					J(e), de(void 0);
				}
			})]
		})
	] });
}), pn = a(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: o, minDays: s, maxDays: c, withTime: u = !1, minuteStep: d = 1, defaultStartTime: f = "00:00", defaultEndTime: h = "23:59", startTimeLabel: y = "Horário de início", endTimeLabel: b = "Horário do fim", required: x, disabled: S, readOnly: C, error: w, supportingText: E, placeholder: D, density: O, className: k, invalidText: j = "Período inválido", unavailableText: M = "Período indisponível", openLabel: P = "Abrir calendário", onBlur: F, onKeyDown: I, style: L, min: R, max: z, disabledWeekdays: B, disabledDates: V, isDateDisabled: ee, ...te } = e, ne = ln(e), H = Me(r), U = p(null), re = p(null), W = p(null), G = p(a), K = u ? 12 : 8, ie = (e) => e.start ? `${It(e.start)}${e.end ? ` – ${It(e.end)}` : ""}` : "", [ae, oe] = m(() => ie(a)), [se, q] = m(null), [ce, le] = m(!1), [J, ue] = m(!1), [de, fe] = m({
		start: null,
		end: null
	}), [pe, me] = m({
		hours: 0,
		minutes: 0
	}), [he, ge] = m({
		hours: 23,
		minutes: 59
	}), [_e, ve] = m();
	l(() => {
		(a.start !== G.current.start || a.end !== G.current.end) && (G.current = a, oe(ie(a)), q(null));
	}, [a.start, a.end]);
	let ye = (e) => {
		(e.start !== G.current.start || e.end !== G.current.end) && (G.current = e, o(e));
	}, be = (e, t) => {
		let n = Bt(e, t) + 1;
		return !(s !== void 0 && n < s || c !== void 0 && n > c);
	}, xe = (t, n) => !u || zt(t, {
		min: e.min,
		max: e.max
	}) && zt(n, {
		min: e.min,
		max: e.max
	}), Se = (e) => {
		let t = Pt(e.target.value, u);
		oe(t);
		let n = Mt(t), r = n.length >= K ? Ft(n.slice(0, K), u) : null, i = n.length === K * 2 ? Ft(n.slice(K, K * 2), u) : null;
		n.length < K ? (q(null), ye({
			start: null,
			end: null
		})) : !r || n.length === K * 2 && !i ? (q("invalid"), ye({
			start: null,
			end: null
		})) : At(r.slice(0, 10), ne) || i && At(i.slice(0, 10), ne) ? (q("unavailable"), ye({
			start: null,
			end: null
		})) : i && i < r ? (q("invalid"), ye({
			start: null,
			end: null
		})) : i && (!be(r, i) || !xe(r, i)) ? (q("unavailable"), ye({
			start: null,
			end: null
		})) : (q(null), ye({
			start: r,
			end: i
		}));
	}, Ce = (e) => {
		let t = Mt(ae).length;
		(t > 0 && t < K || t > K && t < K * 2) && q("invalid"), F?.(e);
	}, we = () => {
		S || C || (fe({
			start: a.start?.slice(0, 10) ?? null,
			end: a.end?.slice(0, 10) ?? null
		}), me(Lt(a.start) ?? dn(f) ?? {
			hours: 0,
			minutes: 0
		}), ge(Lt(a.end) ?? dn(h) ?? {
			hours: 23,
			minutes: 59
		}), ve(void 0), ue(nn()), le(!0));
	}, Te = (e) => {
		le(!1), e && U.current?.focus();
	}, Ee = !(!de.start || de.end), De = Ee ? {
		...ne,
		isDateDisabled: (e) => {
			if (ne.isDateDisabled?.(e)) return !0;
			if (e < de.start) return !1;
			let t = Bt(de.start, e) + 1;
			return c !== void 0 && t > c || s !== void 0 && t < s;
		}
	} : ne, Oe = (e) => {
		fe(e), ye(e), oe(ie(e)), q(null), Te(!0);
	};
	return /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ _(xt, {
			id: H,
			label: n,
			required: x,
			disabled: S,
			error: un(w, se, j, M),
			supportingText: E,
			placeholder: D ?? (u ? "dd/mm/aaaa hh:mm – dd/mm/aaaa hh:mm" : "dd/mm/aaaa – dd/mm/aaaa"),
			density: O,
			className: k,
			style: L,
			focused: ce,
			containerRef: (e) => {
				re.current = e;
			},
			trailing: /* @__PURE__ */ _(A, {
				label: P,
				icon: cn("date_range"),
				disabled: S || C,
				"aria-haspopup": "dialog",
				"aria-expanded": ce,
				onClick: we
			}),
			children: (e) => /* @__PURE__ */ _("input", {
				...te,
				...e,
				ref: N(t, U),
				inputMode: "numeric",
				autoComplete: "off",
				value: ae,
				required: x,
				disabled: S,
				readOnly: C,
				onChange: Se,
				onBlur: Ce,
				onKeyDown: (e) => {
					I?.(e), e.defaultPrevented || e.altKey && e.key === "ArrowDown" && (e.preventDefault(), we());
				}
			})
		}),
		i && /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("input", {
			type: "hidden",
			name: `${i}[start]`,
			value: a.start ?? ""
		}), /* @__PURE__ */ _("input", {
			type: "hidden",
			name: `${i}[end]`,
			value: a.end ?? ""
		})] }),
		/* @__PURE__ */ v(rn, {
			open: ce,
			modal: J,
			anchor: re,
			title: u ? "Escolher período e horários" : "Escolher período",
			onClose: Te,
			actions: u ? /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _(T, {
				variant: "text",
				onClick: () => Te(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ _(T, {
				variant: "text",
				disabled: !de.start || !de.end,
				onClick: () => {
					if (!de.start || !de.end) return;
					let e = Rt(de.start, pe.hours, pe.minutes), t = Rt(de.end, he.hours, he.minutes);
					t < e ? ve(j) : xe(e, t) ? Oe({
						start: e,
						end: t
					}) : ve(M);
				},
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ _(qt, {
				rules: De,
				label: Ee ? "Escolha o fim do período" : "Escolha o início do período",
				rangeStart: de.start,
				rangeEnd: de.end,
				initial: de.end ?? de.start,
				autoFocus: !0,
				onSelect: (e) => {
					if (ve(void 0), !de.start || de.end || e < de.start) {
						fe({
							start: e,
							end: null
						});
						return;
					}
					let t = {
						start: de.start,
						end: e
					};
					u ? (fe(t), requestAnimationFrame(() => W.current?.focus())) : Oe(t);
				}
			}), u && /* @__PURE__ */ v("div", {
				className: X.timeRange,
				children: [/* @__PURE__ */ _(sn, {
					ref: W,
					label: y,
					value: pe,
					minuteStep: d,
					onChange: (e) => {
						me(e), ve(void 0);
					}
				}), /* @__PURE__ */ _(sn, {
					label: b,
					value: he,
					minuteStep: d,
					error: _e,
					onChange: (e) => {
						ge(e), ve(void 0);
					}
				})]
			})]
		})
	] });
}), mn = {
	list: "pgm-list-fwIXq9",
	item: "pgm-item-ALTmJF",
	full: "pgm-full--rVVPe",
	label: "pgm-label-PWQ4X3",
	value: "pgm-value-UGI5U8",
	inline: "pgm-inline-ecVGqi"
}, hn = (e) => e == null || e === !1 || e === "", gn = a(function(e, t) {
	let { items: n, columns: r = 3, layout: i = "stacked", emptyValue: a = "—", minColumnWidth: o, className: s, style: c, ...l } = e, u = {
		...c,
		"--_columns": r,
		...o ? { "--pgm-description-list-min-column-width": o } : {}
	};
	return /* @__PURE__ */ _("dl", {
		...l,
		ref: t,
		style: u,
		className: [
			mn.list,
			i === "inline" ? mn.inline : void 0,
			s
		].filter(Boolean).join(" "),
		children: n.map((e, t) => /* @__PURE__ */ v("div", {
			className: [mn.item, e.fullWidth ? mn.full : void 0].filter(Boolean).join(" "),
			children: [/* @__PURE__ */ _("dt", {
				className: mn.label,
				children: e.label
			}), /* @__PURE__ */ _("dd", {
				className: mn.value,
				children: hn(e.value) ? a : e.value
			})]
		}, e.key ?? t))
	});
}), _n = {
	header: "pgm-header-zIA-4t",
	filled: "pgm-filled-xbdl7l",
	outlined: "pgm-outlined-1JBr8b",
	sticky: "pgm-sticky-aQwey8",
	breadcrumb: "pgm-breadcrumb-znSV5j",
	main: "pgm-main-QBV0Ef",
	leading: "pgm-leading-ow38wL",
	titles: "pgm-titles-79BuK1",
	overline: "pgm-overline-v76ETa",
	titleRow: "pgm-titleRow-gFZUPo",
	title: "pgm-title-V9URWx",
	status: "pgm-status-x4ZPJO",
	supporting: "pgm-supporting-4FBB-x",
	actions: "pgm-actions-0DLqnO",
	items: "pgm-items-nKfoJm",
	item: "pgm-item-hsp7wW",
	itemLabel: "pgm-itemLabel-YPyeUE",
	itemValue: "pgm-itemValue-1Fupch",
	emphasis: "pgm-emphasis-ixJwUh"
}, vn = {
	plain: void 0,
	filled: _n.filled,
	outlined: _n.outlined
}, yn = (e) => e == null || e === !1 || e === "", bn = a(function(e, t) {
	let { title: n, headingLevel: r = 1, breadcrumb: i, overline: a, supportingText: o, leading: s, status: c, actions: l, items: u, emptyValue: d = "—", variant: f = "plain", sticky: p = !1, className: m, children: h, ...g } = e, y = `h${r}`;
	return /* @__PURE__ */ v("header", {
		...g,
		ref: t,
		className: [
			_n.header,
			vn[f],
			p ? _n.sticky : void 0,
			m
		].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ _("div", {
				className: _n.breadcrumb,
				children: i
			}),
			/* @__PURE__ */ v("div", {
				className: _n.main,
				children: [
					s && /* @__PURE__ */ _("div", {
						className: _n.leading,
						children: s
					}),
					/* @__PURE__ */ v("div", {
						className: _n.titles,
						children: [
							a && /* @__PURE__ */ _("span", {
								className: _n.overline,
								children: a
							}),
							/* @__PURE__ */ v("div", {
								className: _n.titleRow,
								children: [/* @__PURE__ */ _(y, {
									className: _n.title,
									children: n
								}), c && /* @__PURE__ */ _("span", {
									className: _n.status,
									children: c
								})]
							}),
							o && /* @__PURE__ */ _("div", {
								className: _n.supporting,
								children: o
							})
						]
					}),
					l && /* @__PURE__ */ _("div", {
						className: _n.actions,
						children: l
					})
				]
			}),
			u && u.length > 0 && /* @__PURE__ */ _("dl", {
				className: _n.items,
				children: u.map((e, t) => /* @__PURE__ */ v("div", {
					className: _n.item,
					children: [/* @__PURE__ */ _("dt", {
						className: _n.itemLabel,
						children: e.label
					}), /* @__PURE__ */ _("dd", {
						className: [_n.itemValue, e.emphasis ? _n.emphasis : void 0].filter(Boolean).join(" "),
						children: yn(e.value) ? d : e.value
					})]
				}, e.key ?? t))
			}),
			h
		]
	});
}), xn = {
	emptyState: "pgm-emptyState-OlmHA5",
	title: "pgm-title-xPfUfS",
	description: "pgm-description-oWwH1T",
	action: "pgm-action-dqxw1C",
	icon: "pgm-icon-qVCyhN"
}, Sn = a(function(e, t) {
	let { icon: n, title: r, description: i, action: a, className: o, ...s } = e;
	return /* @__PURE__ */ v("div", {
		...s,
		ref: t,
		className: [xn.emptyState, o].filter(Boolean).join(" "),
		children: [
			n && /* @__PURE__ */ _("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${xn.icon}`,
				children: n
			}),
			/* @__PURE__ */ _("p", {
				className: xn.title,
				children: r
			}),
			i && /* @__PURE__ */ _("p", {
				className: xn.description,
				children: i
			}),
			a && /* @__PURE__ */ _("div", {
				className: xn.action,
				children: a
			})
		]
	});
}), Cn = {
	accordion: "pgm-accordion-4uCf4h",
	section: "pgm-section-uCcolj",
	outlined: "pgm-outlined-SS9mIr",
	filled: "pgm-filled-H0ETnd",
	plain: "pgm-plain-FHheji",
	header: "pgm-header-9xL4Hl",
	heading: "pgm-heading-6zXn-0",
	trigger: "pgm-trigger-52r02m",
	disabled: "pgm-disabled--3YOTS",
	titles: "pgm-titles-HulL3O",
	chevron: "pgm-chevron--Uo5bd",
	expanded: "pgm-expanded-Z3jOxL",
	endChevron: "pgm-endChevron-reEKZr",
	leading: "pgm-leading-i7JxEQ",
	title: "pgm-title-YXXGwU",
	supporting: "pgm-supporting-oUcphE",
	meta: "pgm-meta-DGQBdA",
	actions: "pgm-actions-thZsdS",
	panel: "pgm-panel-3Wv4mv",
	flush: "pgm-flush-q05V-q"
}, wn = r(null), Tn = a(function(e, t) {
	let { multiple: n = !0, expanded: r, defaultExpanded: i = [], onExpandedChange: a, className: o, children: s, ...c } = e, [l, u] = m([...i]), d = r ?? l;
	return /* @__PURE__ */ _(wn.Provider, {
		value: {
			isExpanded: (e) => d.includes(e),
			toggle: (e) => {
				let t = d.includes(e) ? d.filter((t) => t !== e) : n ? [...d, e] : [e];
				r === void 0 && u(t), a?.(t);
			}
		},
		children: /* @__PURE__ */ _("div", {
			...c,
			ref: t,
			className: [Cn.accordion, o].filter(Boolean).join(" "),
			children: s
		})
	});
}), En = {
	outlined: Cn.outlined,
	filled: Cn.filled,
	plain: Cn.plain
}, Dn = a(function(e, t) {
	let { title: n, value: r, supportingText: i, meta: a, actions: o, leading: s, expanded: l, defaultExpanded: u = !1, onExpandedChange: d, headingLevel: f = 3, variant: p = "outlined", iconPosition: h = "start", disabled: g = !1, keepMounted: y = !1, flush: b = !1, id: x, className: S, children: C, ...w } = e, T = Me(x), E = c(wn), D = !!(E && r !== void 0), [O, k] = m(u), A = D ? E.isExpanded(r) : l ?? O, j = `h${f}`, M = () => {
		g || (D ? E.toggle(r) : l === void 0 && k(!A), d?.(!A));
	}, N = /* @__PURE__ */ _("span", {
		className: Cn.chevron,
		"aria-hidden": "true",
		children: /* @__PURE__ */ _("span", {
			className: "material-symbols-rounded",
			children: "expand_more"
		})
	});
	return /* @__PURE__ */ v("section", {
		...w,
		ref: t,
		id: T,
		className: [
			Cn.section,
			En[p],
			A ? Cn.expanded : void 0,
			g ? Cn.disabled : void 0,
			S
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("div", {
			className: Cn.header,
			children: [
				/* @__PURE__ */ _(j, {
					className: Cn.heading,
					children: /* @__PURE__ */ v("button", {
						type: "button",
						id: `${T}-trigger`,
						className: Cn.trigger,
						"aria-expanded": A,
						"aria-controls": `${T}-panel`,
						disabled: g,
						onClick: M,
						children: [
							h === "start" && N,
							s && /* @__PURE__ */ _("span", {
								className: Cn.leading,
								children: s
							}),
							/* @__PURE__ */ v("span", {
								className: Cn.titles,
								children: [/* @__PURE__ */ _("span", {
									className: Cn.title,
									children: n
								}), i && /* @__PURE__ */ _("span", {
									className: Cn.supporting,
									children: i
								})]
							}),
							h === "end" && !a && !o && N
						]
					})
				}),
				a && /* @__PURE__ */ _("span", {
					className: Cn.meta,
					children: a
				}),
				o && /* @__PURE__ */ _("span", {
					className: Cn.actions,
					children: o
				}),
				h === "end" && (a || o) && /* @__PURE__ */ _("span", {
					className: Cn.endChevron,
					onClick: M,
					"aria-hidden": "true",
					children: N
				})
			]
		}), (A || y) && /* @__PURE__ */ _("div", {
			id: `${T}-panel`,
			role: "region",
			"aria-labelledby": `${T}-trigger`,
			hidden: !A,
			className: [Cn.panel, b ? Cn.flush : void 0].filter(Boolean).join(" "),
			children: C
		})]
	});
}), On = {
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
}, kn = {
	small: On.small,
	medium: On.medium,
	large: On.large
}, An = {
	"primary-container": On.primaryContainer,
	"secondary-container": On.secondaryContainer,
	"tertiary-container": On.tertiaryContainer,
	primary: On.primary,
	secondary: On.secondary,
	tertiary: On.tertiary,
	surface: On.surface
}, jn = a(function(e, t) {
	let { icon: n, label: r, extended: i = !1, size: a = "medium", color: o = "primary-container", lowered: s = !1, position: c = "inline", disabled: l = !1, tooltip: u, tooltipPlacement: d = "top", className: f, ...p } = e, m = [
		On.fab,
		kn[a],
		An[o],
		i ? On.extended : void 0,
		s ? On.lowered : void 0,
		c === "fixed" ? On.fixed : void 0,
		f
	].filter(Boolean).join(" "), h = /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
		className: On.icon,
		"aria-hidden": "true",
		children: n
	}), /* @__PURE__ */ _("span", {
		className: i ? On.label : On.visuallyHidden,
		children: r
	})] }), y;
	if ("href" in p && p.href !== void 0) {
		let { href: e, onClick: n, ...r } = p;
		y = /* @__PURE__ */ _("a", {
			...r,
			ref: t,
			className: m,
			href: l ? void 0 : e,
			role: l ? "link" : r.role,
			"aria-disabled": l || void 0,
			onClick: l ? (e) => e.preventDefault() : n,
			children: h
		});
	} else {
		let { type: e = "button", ...n } = p;
		y = /* @__PURE__ */ _("button", {
			...n,
			ref: t,
			type: e,
			className: m,
			disabled: l,
			children: h
		});
	}
	return u ?? !i ? /* @__PURE__ */ _(x, {
		text: r,
		placement: d,
		describes: !1,
		children: y
	}) : y;
});
// src/components/Progress/clamp.ts
function Mn(e) {
	return Number.isNaN(e) ? 0 : Math.min(100, Math.max(0, e));
}
var Nn = {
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
}, Pn = 4, Fn = 4, In = a(function(e, t) {
	let { value: n, label: r, size: i = 40, className: a, style: o, ...s } = e, c = typeof n == "number", l = c ? Mn(n) : void 0, u = (i - Pn) / 2, d = 100 / (2 * Math.PI * u), f = Pn * d, p = Fn * d, m = c ? Math.max(l - f, 0) : 0, h = l + p + f / 2, g = c ? Math.max(100 - l - 2 * p - f, 0) : 0;
	return /* @__PURE__ */ _("div", {
		"aria-label": r,
		...s,
		ref: t,
		role: "progressbar",
		"aria-valuemin": c ? 0 : void 0,
		"aria-valuemax": c ? 100 : void 0,
		"aria-valuenow": l,
		className: [
			Nn.circular,
			c ? Nn.determinate : Nn.indeterminate,
			a
		].filter(Boolean).join(" "),
		style: {
			...o,
			"--_size": `${i}px`
		},
		children: /* @__PURE__ */ v("svg", {
			viewBox: `0 0 ${i} ${i}`,
			"aria-hidden": "true",
			focusable: "false",
			children: [
				c && l === 0 && /* @__PURE__ */ _("circle", {
					className: Nn.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				}),
				c && l > 0 && l < 100 && g > 0 && /* @__PURE__ */ _("circle", {
					className: Nn.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: `${g} 100`,
					strokeDashoffset: -h
				}),
				c && l > 0 && /* @__PURE__ */ _("circle", {
					className: Nn.arc,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: l === 100 ? "100 0" : `${m} 100`,
					strokeDashoffset: l === 100 ? 0 : -f / 2
				}),
				!c && /* @__PURE__ */ _("circle", {
					className: `${Nn.arc} ${Nn.spinner}`,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				})
			]
		})
	});
}), Ln = a(function(e, t) {
	let { value: n, label: r, className: i, style: a, ...o } = e, s = typeof n == "number", c = s ? Mn(n) : void 0;
	return /* @__PURE__ */ _("div", {
		"aria-label": r,
		...o,
		ref: t,
		role: "progressbar",
		"aria-valuemin": s ? 0 : void 0,
		"aria-valuemax": s ? 100 : void 0,
		"aria-valuenow": c,
		className: [
			Nn.linear,
			s ? Nn.determinate : Nn.indeterminate,
			i
		].filter(Boolean).join(" "),
		style: {
			...a,
			...s ? {
				"--_value": `${c}%`,
				"--_track-start": c > 0 ? `calc(${c}% + 4px)` : "0px"
			} : {}
		},
		children: s ? /* @__PURE__ */ v(g, { children: [
			c > 0 && /* @__PURE__ */ _("span", { className: Nn.bar }),
			c < 100 && /* @__PURE__ */ _("span", { className: Nn.track }),
			c < 100 && /* @__PURE__ */ _("span", { className: Nn.stop })
		] }) : /* @__PURE__ */ v(g, { children: [
			/* @__PURE__ */ _("span", { className: Nn.track }),
			/* @__PURE__ */ _("span", { className: `${Nn.bar} ${Nn.primaryBar}` }),
			/* @__PURE__ */ _("span", { className: `${Nn.bar} ${Nn.secondaryBar}` })
		] })
	});
});
// src/components/FileUpload/files.ts
function Rn(e) {
	if (!Number.isFinite(e) || e < 0) return "";
	if (e < 1024) return `${e} B`;
	let t = [
		"KB",
		"MB",
		"GB",
		"TB"
	], n = e / 1024, r = 0;
	for (; n >= 1024 && r < t.length - 1;) n /= 1024, r += 1;
	let i = n >= 100 || r === 0 ? 0 : 1;
	return `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: i }).format(n)} ${t[r]}`;
}
function zn(e, t) {
	if (!t) return !0;
	let n = e.name.toLowerCase(), r = (e.type || "").toLowerCase();
	return t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean).some((e) => e.startsWith(".") ? n.endsWith(e) : e.endsWith("/*") ? r.startsWith(e.slice(0, -1)) : r === e);
}
function Bn(e, t) {
	let n = e.toLowerCase(), r = (t || "").toLowerCase();
	return r === "application/pdf" || n.endsWith(".pdf") ? "picture_as_pdf" : r.startsWith("image/") || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/.test(n) ? "image" : /\.(xlsx?|csv|ods)$/.test(n) || r.includes("spreadsheet") || r === "text/csv" ? "table_view" : /\.(docx?|odt|rtf|txt)$/.test(n) || r.includes("word") ? "description" : /\.(zip|rar|7z|tar|gz)$/.test(n) ? "folder_zip" : "draft";
}
function Vn(e, t) {
	let { accept: n, maxSize: r, maxFiles: i, current: a = 0 } = t, o = t.typeMessage ?? (() => "Tipo de arquivo não aceito"), s = t.sizeMessage ?? ((e, t) => `Arquivo maior que ${Rn(t)}`), c = t.countMessage ?? ((e, t) => t === 1 ? "Envie só 1 arquivo" : `Envie no máximo ${t} arquivos`), l = [], u = [];
	for (let t of e) zn(t, n) ? r !== void 0 && t.size > r ? u.push({
		file: t,
		reason: "size",
		message: s(t, r)
	}) : i !== void 0 && a + l.length >= i ? u.push({
		file: t,
		reason: "count",
		message: c(t, i)
	}) : l.push(t) : u.push({
		file: t,
		reason: "type",
		message: o(t)
	});
	return {
		accepted: l,
		rejected: u
	};
}
var Z = {
	upload: "pgm-upload-YHAtrK",
	label: "pgm-label-lbMkx3",
	input: "pgm-input-QwBxmQ",
	dropzone: "pgm-dropzone-jqua06",
	dropzoneInactive: "pgm-dropzoneInactive-TxR15A",
	dragging: "pgm-dragging-T14Yoe",
	invalid: "pgm-invalid-jkwMLq",
	disabled: "pgm-disabled-WNUUlI",
	dropIcon: "pgm-dropIcon-YUDPFG",
	dropText: "pgm-dropText-2wTfF1",
	browse: "pgm-browse-vj74oQ",
	dropHint: "pgm-dropHint-f5gxBG",
	hint: "pgm-hint-8dXlko",
	errorText: "pgm-errorText-UlxIKu",
	buttonRow: "pgm-buttonRow-SBV7Wd",
	rejections: "pgm-rejections-cii-xt",
	rejectionList: "pgm-rejectionList-1-k229",
	list: "pgm-list-Gr2qjs",
	file: "pgm-file-Lp-dRY",
	fileError: "pgm-fileError-YdQ1-E",
	fileIcon: "pgm-fileIcon-8kSNYO",
	pdf: "pgm-pdf-KlXurH",
	fileText: "pgm-fileText-pcK0F0",
	fileName: "pgm-fileName-xhFK5K",
	fileMeta: "pgm-fileMeta-LTnN2f",
	fileProgress: "pgm-fileProgress-8UWRoi",
	fileExtra: "pgm-fileExtra-Xv4ne5",
	fileActions: "pgm-fileActions-8Ry1Rw"
}, Hn = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), Un = a(function(e, t) {
	let { name: n, size: r, type: i, meta: a, status: o = "idle", progress: s, error: c, icon: l, href: u, extra: d, disabled: f = !1, onPreview: p, onRemove: m, onRetry: h, labels: g = {}, className: y, ...b } = e, x = l ?? Bn(n, i), S = o === "uploading", C = o === "error", w = g.uploading ?? ((e) => e === void 0 ? "Enviando…" : `Enviando… ${Math.round(e)}%`), T = r === void 0 ? void 0 : Rn(r), E = C ? c ?? "Falha no envio" : S ? w(s) : a ?? T;
	return /* @__PURE__ */ v("div", {
		...b,
		ref: t,
		"aria-busy": S || void 0,
		className: [
			Z.file,
			C ? Z.fileError : void 0,
			y
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ _("span", {
				className: [Z.fileIcon, x === "picture_as_pdf" ? Z.pdf : void 0].filter(Boolean).join(" "),
				"aria-hidden": "true",
				children: typeof x == "string" ? Hn(C ? "error" : x) : x
			}),
			/* @__PURE__ */ v("div", {
				className: Z.fileText,
				children: [
					u && !S ? /* @__PURE__ */ _("a", {
						className: Z.fileName,
						href: u,
						target: "_blank",
						rel: "noreferrer",
						children: n
					}) : /* @__PURE__ */ _("span", {
						className: Z.fileName,
						children: n
					}),
					E && /* @__PURE__ */ _("span", {
						className: Z.fileMeta,
						children: E
					}),
					S && /* @__PURE__ */ _(Ln, {
						className: Z.fileProgress,
						value: s,
						label: `${n}: ${w(s)}`
					})
				]
			}),
			d && /* @__PURE__ */ _("div", {
				className: Z.fileExtra,
				children: d
			}),
			/* @__PURE__ */ v("div", {
				className: Z.fileActions,
				children: [
					C && h && /* @__PURE__ */ _(A, {
						size: "small",
						icon: Hn("refresh"),
						label: (g.retry ?? ((e) => `Enviar ${e} de novo`))(n),
						disabled: f,
						onClick: h
					}),
					p && !S && !C && /* @__PURE__ */ _(A, {
						size: "small",
						icon: Hn("visibility"),
						label: (g.preview ?? ((e) => `Visualizar ${e}`))(n),
						disabled: f,
						onClick: p
					}),
					m && /* @__PURE__ */ _(A, {
						size: "small",
						icon: Hn(S ? "close" : "delete"),
						label: (g.remove ?? ((e) => `Remover ${e}`))(n),
						disabled: f,
						onClick: m
					})
				]
			})
		]
	});
}), Wn = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), Gn = a(function(e, t) {
	let { onFilesAdd: n, files: r = [], onRemove: i, onPreview: a, onRetry: o, onReject: s, label: c, accept: l, multiple: u = !0, maxSize: d, maxFiles: h, disabled: g = !1, required: y, name: b, variant: x = "dropzone", dropText: S, browseText: C = "selecione no computador", buttonLabel: w, icon: E = "upload_file", supportingText: D, error: O, messages: k = {}, fileLabels: A, inputProps: j, id: M, className: P, ...F } = e, I = Me(M), L = p(null), R = f(() => N(L, t), [t]), z = p(0), [B, V] = m(!1), [ee, te] = m([]), ne = h !== void 0 && r.length >= h, H = g || ne, U = typeof O == "string" && O ? O : void 0, re = !!O, W = (e) => {
		if (H || !e || e.length === 0) return;
		let { accepted: t, rejected: i } = Vn(u ? Array.from(e) : Array.from(e).slice(0, 1), {
			accept: l,
			maxSize: d,
			maxFiles: h,
			current: r.length,
			typeMessage: k.type,
			sizeMessage: k.size,
			countMessage: k.count
		});
		te(i), i.length && s?.(i), t.length && n(t);
	}, G = () => {
		H || L.current?.click();
	}, K = x === "dropzone" ? {
		onDragEnter: (e) => {
			e.preventDefault(), H || (z.current += 1, V(!0));
		},
		onDragOver: (e) => {
			e.preventDefault(), H || (e.dataTransfer.dropEffect = "copy");
		},
		onDragLeave: () => {
			z.current = Math.max(0, z.current - 1), z.current === 0 && V(!1);
		},
		onDrop: (e) => {
			e.preventDefault(), z.current = 0, V(!1), W(e.dataTransfer.files);
		}
	} : {}, ie = `${I}-helper`, ae = `${I}-label`, oe = U ?? D, se = u ? "Arraste arquivos aqui ou" : "Arraste o arquivo aqui ou";
	return /* @__PURE__ */ v("div", {
		...F,
		role: "group",
		"aria-labelledby": c ? ae : void 0,
		className: [
			Z.upload,
			re ? Z.invalid : void 0,
			g ? Z.disabled : void 0,
			P
		].filter(Boolean).join(" "),
		children: [
			c && /* @__PURE__ */ v("span", {
				id: ae,
				className: Z.label,
				children: [c, y && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					children: " *"
				})]
			}),
			/* @__PURE__ */ _("input", {
				...j,
				ref: R,
				id: I,
				type: "file",
				name: b,
				accept: l,
				multiple: u,
				disabled: H,
				required: y && r.length === 0,
				tabIndex: -1,
				"aria-hidden": "true",
				className: Z.input,
				onChange: (e) => {
					W(e.target.files), e.target.value = "";
				}
			}),
			x === "dropzone" ? /* @__PURE__ */ v("div", {
				...K,
				className: [
					Z.dropzone,
					B ? Z.dragging : void 0,
					H ? Z.dropzoneInactive : void 0
				].filter(Boolean).join(" "),
				onClick: (e) => {
					e.target.closest("button") || G();
				},
				children: [
					/* @__PURE__ */ _("span", {
						className: Z.dropIcon,
						"aria-hidden": "true",
						children: Wn(E)
					}),
					/* @__PURE__ */ v("span", {
						className: Z.dropText,
						children: [
							S ?? se,
							" ",
							/* @__PURE__ */ _("button", {
								type: "button",
								className: Z.browse,
								disabled: H,
								"aria-describedby": oe ? ie : void 0,
								onClick: G,
								children: C
							})
						]
					}),
					oe && /* @__PURE__ */ _("span", {
						id: ie,
						className: U ? Z.errorText : Z.dropHint,
						children: oe
					})
				]
			}) : /* @__PURE__ */ v("div", {
				className: Z.buttonRow,
				children: [/* @__PURE__ */ _(T, {
					variant: "outlined",
					icon: Wn("attach_file"),
					disabled: H,
					"aria-describedby": oe ? ie : void 0,
					onClick: G,
					children: w ?? (u ? "Anexar arquivos" : "Anexar arquivo")
				}), oe && /* @__PURE__ */ _("span", {
					id: ie,
					className: U ? Z.errorText : Z.hint,
					children: oe
				})]
			}),
			/* @__PURE__ */ _("div", {
				role: "alert",
				className: Z.rejections,
				children: ee.length > 0 && /* @__PURE__ */ _("ul", {
					className: Z.rejectionList,
					children: ee.map((e, t) => /* @__PURE__ */ v("li", { children: [
						/* @__PURE__ */ _("strong", { children: e.file.name }),
						": ",
						e.message
					] }, `${e.file.name}-${t}`))
				})
			}),
			r.length > 0 && /* @__PURE__ */ _("ul", {
				className: Z.list,
				children: r.map((e) => /* @__PURE__ */ _("li", { children: /* @__PURE__ */ _(Un, {
					name: e.name,
					size: e.size,
					type: e.type,
					meta: e.meta,
					status: e.status,
					progress: e.progress,
					error: e.error,
					href: e.href,
					extra: e.extra,
					disabled: g,
					labels: A,
					onRemove: i ? () => i(e) : void 0,
					onPreview: a ? () => a(e) : void 0,
					onRetry: o ? () => o(e) : void 0
				}) }, e.key))
			})
		]
	});
}), Kn = {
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
}, qn = a(function(e, t) {
	let { className: n, children: r, ...i } = e;
	return /* @__PURE__ */ _("div", {
		...i,
		ref: t,
		className: [Kn.container, n].filter(Boolean).join(" "),
		children: /* @__PURE__ */ _("div", {
			className: Kn.grid,
			children: r
		})
	});
}), Jn = a(function(e, t) {
	let { span: n = 12, spanMedium: r, start: i, className: a, style: o, children: s, ...c } = e, l = {
		...o,
		"--_span": n,
		"--_span-medium": r ?? (n <= 6 ? 6 : 12),
		...i ? { "--_start": i } : {}
	};
	return /* @__PURE__ */ _("div", {
		...c,
		ref: t,
		style: l,
		className: [
			Kn.item,
			i ? Kn.withStart : void 0,
			a
		].filter(Boolean).join(" "),
		children: s
	});
}), Yn = a(function(e, t) {
	let { title: n, description: r, actions: i, variant: a = "card", headingLevel: o = 2, className: s, children: c, id: l, ...d } = e, f = `h${o}`, p = u(), m = n ? `${l ?? p}-title` : void 0;
	return /* @__PURE__ */ v("section", {
		...d,
		id: l,
		ref: t,
		"aria-labelledby": d["aria-labelledby"] ?? m,
		className: [
			Kn.section,
			a === "card" ? Kn.card : void 0,
			s
		].filter(Boolean).join(" "),
		children: [(n || r || i) && /* @__PURE__ */ v("div", {
			className: Kn.header,
			children: [/* @__PURE__ */ v("div", {
				className: Kn.headerText,
				children: [n && /* @__PURE__ */ _(f, {
					id: m,
					className: Kn.title,
					children: n
				}), r && /* @__PURE__ */ _("p", {
					className: Kn.description,
					children: r
				})]
			}), i && /* @__PURE__ */ _("div", {
				className: Kn.actions,
				children: i
			})]
		}), c]
	});
}), Xn = { icon: "pgm-icon-szG-Xx" };
// src/components/Icon/Icon.tsx
function Zn(e, t, n, r) {
	let i = [];
	return e !== void 0 && i.push(`"FILL" ${+!!e}`), n === void 0 ? typeof t == "string" && i.push(`"wght" var(--pgm-sys-icon-${t}-weight${e ? "-filled" : ""})`) : i.push(`"wght" ${n}`), r !== void 0 && i.push(`"GRAD" ${r}`), i.length ? i.join(", ") : void 0;
}
var Qn = a(function(e, t) {
	let { name: n, filled: r, size: i, weight: a, grade: o, label: s, className: c, style: l, ...u } = e, d = i === void 0 ? void 0 : typeof i == "number" ? `${i}px` : `var(--pgm-sys-icon-${i}-size)`, f = { ...l };
	d && (f.fontSize = d);
	let p = Zn(r, i, a, o);
	return p && (f.fontVariationSettings = p), /* @__PURE__ */ _("span", {
		translate: "no",
		...u,
		ref: t,
		role: s ? "img" : u.role,
		"aria-label": s ?? u["aria-label"],
		"aria-hidden": s || u["aria-label"] ? void 0 : !0,
		className: [Xn.icon, c].filter(Boolean).join(" "),
		style: f,
		children: n
	});
}), $n = {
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
}, er = r({}), tr = a(function(e, t) {
	let { dividers: n = !0, density: r, renderLink: i, className: a, children: o, ...s } = e;
	return /* @__PURE__ */ _(er.Provider, {
		value: { renderLink: i },
		children: /* @__PURE__ */ _("ul", {
			role: "list",
			...s,
			ref: t,
			"data-pgm-density": r === void 0 ? void 0 : String(r),
			className: [
				$n.list,
				n ? $n.dividers : void 0,
				a
			].filter(Boolean).join(" "),
			children: o
		})
	});
}), nr = {
	secondary: $n.secondary,
	primary: $n.primary,
	tertiary: $n.tertiary,
	error: $n.error,
	neutral: $n.neutral
}, rr = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), ir = a(function(e, t) {
	let { children: n, supportingText: r, overline: i, leading: a, leadingIcon: o, leadingTone: s = "secondary", meta: l, trailing: u, highlighted: d = !1, selected: f = !1, disabled: p = !1, href: m, target: h, onClick: y, renderLink: b, className: x, ...S } = e, C = c(er), w = m !== void 0 || y !== void 0, T = /* @__PURE__ */ v(g, { children: [
		a ? /* @__PURE__ */ _("span", {
			className: $n.leading,
			children: a
		}) : o && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: `${$n.leadingIcon} ${nr[s]}`,
			children: /* @__PURE__ */ _("span", {
				className: `material-symbols-rounded ${$n.symbol}`,
				children: o
			})
		}),
		/* @__PURE__ */ v("span", {
			className: $n.text,
			children: [
				i && /* @__PURE__ */ _("span", {
					className: $n.overline,
					children: i
				}),
				/* @__PURE__ */ _("span", {
					className: $n.headline,
					children: n
				}),
				r && /* @__PURE__ */ _("span", {
					className: $n.supporting,
					children: r
				})
			]
		}),
		l && /* @__PURE__ */ _("span", {
			className: $n.meta,
			children: l
		})
	] }), E;
	return E = m !== void 0 && !p ? (b ?? C.renderLink ?? rr)({
		href: m,
		target: h,
		className: $n.action,
		"aria-current": f ? "true" : void 0,
		onClick: y,
		children: T
	}) : y !== void 0 && m === void 0 ? /* @__PURE__ */ _("button", {
		type: "button",
		className: $n.action,
		disabled: p,
		"aria-pressed": f || void 0,
		onClick: y,
		children: T
	}) : /* @__PURE__ */ _("span", {
		className: $n.content,
		children: T
	}), /* @__PURE__ */ v("li", {
		...S,
		ref: t,
		"aria-disabled": p || S["aria-disabled"] || void 0,
		className: [
			$n.item,
			w ? $n.interactive : void 0,
			d ? $n.highlighted : void 0,
			f ? $n.selected : void 0,
			p ? $n.disabled : void 0,
			r || i ? $n.multiline : void 0,
			x
		].filter(Boolean).join(" "),
		children: [E, u && /* @__PURE__ */ _("span", {
			className: $n.trailing,
			children: u
		})]
	});
});
// src/components/internal/focus.ts
function ar(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function or(e) {
	return e.nodeType === Node.TEXT_NODE ? e.textContent ?? "" : e instanceof Element && e.getAttribute("aria-hidden") === "true" ? "" : Array.from(e.childNodes).map(or).join("");
}
function sr(e, t, n) {
	if (e.length === 0) return null;
	let r = e.indexOf(t), i = r;
	if (n === "ArrowDown" || n === "ArrowRight") i = r < 0 ? 0 : (r + 1) % e.length;
	else if (n === "ArrowUp" || n === "ArrowLeft") i = r < 0 ? e.length - 1 : (r - 1 + e.length) % e.length;
	else if (n === "Home") i = 0;
	else if (n === "End") i = e.length - 1;
	else return null;
	return e[i].focus(), e[i];
}
function cr(e, t, n) {
	let r = e.indexOf(t), i = ar(n), a = [...e.slice(r + 1), ...e.slice(0, r + 1)].find((e) => ar(or(e)).trim().startsWith(i));
	return a?.focus(), a ?? null;
}
var lr = {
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
}, ur = r(null), dr = "[role^=\"menuitem\"]:not([aria-disabled=\"true\"])";
function fr(e) {
	return e ? Array.from(e.querySelectorAll(dr)) : [];
}
var pr = a(function(e, t) {
	return e.open ? /* @__PURE__ */ _(mr, {
		...e,
		ref: t
	}) : null;
}), mr = a(function(e, t) {
	let { open: n, onClose: r, anchor: i, placement: a, label: o, renderLink: c, className: l, onKeyDown: u, children: p, ...m } = e, { ref: h } = tn({
		open: n,
		anchor: i,
		placement: a,
		onOutside: r
	}), g = f(() => N(h, t), [h, t]), v = s(() => {
		r(), i.current?.focus();
	}, [i, r]);
	d(() => {
		let e = fr(h.current);
		(e.find((e) => e.getAttribute("aria-checked") === "true" && e.getAttribute("role") === "menuitemradio") ?? e[0])?.focus();
	}, [h]);
	let y = (e) => {
		if (u?.(e), e.defaultPrevented) return;
		let t = fr(h.current);
		e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), v()) : e.key === "Tab" ? r() : sr(t, document.activeElement, e.key) ? e.preventDefault() : e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && cr(t, document.activeElement, e.key);
	};
	return /* @__PURE__ */ _(ur.Provider, {
		value: {
			select: (e) => e === "navigate" ? r() : e ? v() : void 0,
			renderLink: c
		},
		children: /* @__PURE__ */ _("div", {
			...m,
			ref: g,
			role: "menu",
			"aria-label": o,
			tabIndex: -1,
			className: [
				Qt.popover,
				lr.menu,
				l
			].filter(Boolean).join(" "),
			onKeyDown: y,
			children: p
		})
	});
}), hr = {
	item: "menuitem",
	checkbox: "menuitemcheckbox",
	radio: "menuitemradio"
}, gr = a(function(e, t) {
	let { icon: n, trailingIcon: r, supportingText: i, shortcut: a, type: o = "item", checked: s = !1, destructive: l = !1, closeOnSelect: u, onSelect: d, disabled: f = !1, onClick: p, className: m, children: h, ...g } = e, v = c(ur), y = o !== "item", b = y ? s ? "check" : void 0 : n;
	return /* @__PURE__ */ _("button", {
		...g,
		ref: t,
		type: "button",
		role: hr[o],
		tabIndex: -1,
		"aria-checked": y ? s : void 0,
		"aria-disabled": f || void 0,
		className: [
			lr.item,
			l ? lr.destructive : void 0,
			m
		].filter(Boolean).join(" "),
		onClick: (e) => {
			f ? e.preventDefault() : (p?.(e), e.defaultPrevented || (d?.(), v?.select(u ?? o !== "checkbox")));
		},
		children: _r({
			leading: b,
			selectable: y,
			trailingIcon: r,
			supportingText: i,
			shortcut: a,
			children: h
		})
	});
});
function _r({ leading: e, selectable: t, trailingIcon: n, supportingText: r, shortcut: i, children: a }) {
	return /* @__PURE__ */ v(g, { children: [
		(e || t) && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${lr.icon}`,
			children: e
		}),
		/* @__PURE__ */ v("span", {
			className: lr.text,
			children: [/* @__PURE__ */ _("span", {
				className: lr.label,
				children: a
			}), r && /* @__PURE__ */ _("span", {
				className: lr.supporting,
				children: r
			})]
		}),
		i && /* @__PURE__ */ _("span", {
			className: lr.shortcut,
			children: i
		}),
		n && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${lr.icon}`,
			children: n
		})
	] });
}
var vr = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), yr = a(function(e, t) {
	let { href: n, icon: r, trailingIcon: i, supportingText: a, disabled: o = !1, renderLink: s, onClick: l, onKeyDown: u, className: d, children: f, ...p } = e, m = c(ur);
	return (s ?? m?.renderLink ?? vr)({
		...p,
		ref: t,
		href: n,
		role: "menuitem",
		tabIndex: -1,
		"aria-disabled": o || void 0,
		className: [lr.item, d].filter(Boolean).join(" "),
		onClick: (e) => {
			o ? e.preventDefault() : (l?.(e), e.defaultPrevented || m?.select("navigate"));
		},
		onKeyDown: (e) => {
			u?.(e), e.defaultPrevented || e.key !== " " || (e.preventDefault(), e.currentTarget.click());
		},
		children: _r({
			leading: r,
			trailingIcon: i,
			supportingText: a,
			children: f
		})
	});
});
function br() {
	return /* @__PURE__ */ _("div", {
		role: "separator",
		className: lr.divider
	});
}
function xr({ label: e, children: t }) {
	let n = u();
	return /* @__PURE__ */ v("div", {
		role: "group",
		"aria-labelledby": n,
		className: lr.group,
		children: [/* @__PURE__ */ _("div", {
			id: n,
			className: lr.groupLabel,
			children: e
		}), t]
	});
}
var Sr = {
	metric: "pgm-metric-G6e5aq",
	head: "pgm-head-htYHz2",
	icon: "pgm-icon-nMO3He",
	label: "pgm-label-SDSekV",
	action: "pgm-action-iB75nh",
	value: "pgm-value-Hl78Y8",
	small: "pgm-small-Ynicx6",
	skeleton: "pgm-skeleton-rmC1t0",
	delta: "pgm-delta-hE1bpa",
	positive: "pgm-positive-M0eiqj",
	negative: "pgm-negative-o4EutV",
	neutral: "pgm-neutral-hQ-P5y",
	supporting: "pgm-supporting-8NsvSl",
	content: "pgm-content-doNCd4",
	visuallyHidden: "pgm-visuallyHidden-LNts9D",
	trendIcon: "pgm-trendIcon-NuQD08"
}, Cr = {
	up: "trending_up",
	down: "trending_down",
	neutral: "trending_flat"
}, wr = {
	positive: Sr.positive,
	negative: Sr.negative,
	neutral: Sr.neutral
};
function Tr(e) {
	if (typeof e != "string" && typeof e != "number") return "neutral";
	let t = String(e).trim();
	return /^[-−–]/.test(t) ? "down" : /^\+/.test(t) || typeof e == "number" && e > 0 ? "up" : "neutral";
}
var Er = a(function(e, t) {
	let { label: n, value: r, delta: i, trend: a, sentiment: o, trendLabels: s = {}, supportingText: c, icon: l, action: u, size: d = "medium", variant: f = "outlined", padding: p = "normal", loading: m = !1, className: h, children: g, ...y } = e, b = a ?? Tr(i), x = o ?? (b === "up" ? "positive" : b === "down" ? "negative" : "neutral"), S = {
		up: s.up ?? "Alta",
		down: s.down ?? "Queda",
		neutral: s.neutral ?? "Estável"
	}[b], C = i != null && i !== !1 && i !== "";
	return /* @__PURE__ */ v(ke, {
		...y,
		ref: t,
		variant: f,
		padding: p,
		"aria-busy": m || void 0,
		className: [
			Sr.metric,
			d === "small" ? Sr.small : void 0,
			h
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ v("div", {
				className: Sr.head,
				children: [
					l && /* @__PURE__ */ _("span", {
						className: Sr.icon,
						"aria-hidden": "true",
						children: typeof l == "string" ? /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							children: l
						}) : l
					}),
					/* @__PURE__ */ _("span", {
						className: Sr.label,
						children: n
					}),
					u && /* @__PURE__ */ _("span", {
						className: Sr.action,
						children: u
					})
				]
			}),
			/* @__PURE__ */ _("span", {
				className: Sr.value,
				children: m ? /* @__PURE__ */ _(Qe, {
					width: "60%",
					className: Sr.skeleton
				}) : r
			}),
			C && !m && /* @__PURE__ */ v("span", {
				className: [Sr.delta, wr[x]].join(" "),
				children: [
					/* @__PURE__ */ _("span", {
						className: `material-symbols-rounded ${Sr.trendIcon}`,
						"aria-hidden": "true",
						children: Cr[b]
					}),
					/* @__PURE__ */ v("span", {
						className: Sr.visuallyHidden,
						children: [S, ": "]
					}),
					i
				]
			}),
			c && (m ? /* @__PURE__ */ _(Qe, { width: "80%" }) : /* @__PURE__ */ _("span", {
				className: Sr.supporting,
				children: c
			})),
			g && /* @__PURE__ */ _("div", {
				className: Sr.content,
				children: g
			})
		]
	});
}), Dr = {
	rail: "pgm-rail-bvns5-",
	section: "pgm-section-9BctHN",
	sectionLabel: "pgm-sectionLabel-1jsZ5a",
	item: "pgm-item-XEXI9L",
	active: "pgm-active-U3hSUu",
	icon: "pgm-icon--hpb6P",
	label: "pgm-label-zCKyAC"
}, Or = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), kr = a(function(e, n) {
	let { label: r, sections: i, onNavigate: a, renderLink: o = Or, className: s, ...c } = e, l = u();
	return /* @__PURE__ */ _("nav", {
		...c,
		ref: n,
		"aria-label": r,
		className: [Dr.rail, s].filter(Boolean).join(" "),
		children: i.filter((e) => e.items.length > 0).map((e) => {
			let n = `${l}-${e.key}`;
			return /* @__PURE__ */ v("div", {
				role: "group",
				"aria-labelledby": n,
				className: Dr.section,
				children: [/* @__PURE__ */ _("span", {
					id: n,
					className: Dr.sectionLabel,
					children: e.label
				}), e.items.map((e) => /* @__PURE__ */ _(t, { children: o({
					href: e.href,
					className: [Dr.item, e.active ? Dr.active : void 0].filter(Boolean).join(" "),
					"aria-current": e.active ? "page" : void 0,
					onClick: a ? () => a() : void 0,
					children: /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${Dr.icon}`,
						children: e.icon
					}), /* @__PURE__ */ _("span", {
						className: Dr.label,
						children: e.label
					})] })
				}) }, e.key))]
			}, e.key);
		})
	});
}), Ar = a(function({ selected: e, onChange: t, ...n }, r) {
	return /* @__PURE__ */ _(yt, {
		...n,
		ref: r,
		variant: "filter",
		selected: e,
		onSelectedChange: t
	});
}), jr = {
	page: "pgm-page-DZ-U6S",
	landscape: "pgm-landscape-GUKZM5",
	preview: "pgm-preview-P1-sCt",
	frame: "pgm-frame-WZih5H",
	header: "pgm-header-VpFnCE",
	footer: "pgm-footer-gpf6Gn",
	section: "pgm-section-gVNRxN",
	avoid: "pgm-avoid-QMclzD",
	breakBefore: "pgm-breakBefore-65-w-r",
	pageBreak: "pgm-pageBreak-xNJQPe",
	printOnly: "pgm-printOnly-QMRZ50",
	screenOnly: "pgm-screenOnly-X-9veB",
	body: "pgm-body-JOP1h2",
	isolate: "pgm-isolate-103yGp"
};
// src/components/PrintPage/PrintPage.tsx
function Mr(e) {
	return (e?.parentElement?.closest("[data-pgm-theme]"))?.getAttribute("data-pgm-theme") ?? document.documentElement.getAttribute("data-pgm-theme") ?? void 0;
}
var Nr = a(function(e, t) {
	let { header: n, footer: r, orientation: i = "portrait", margin: a = "15mm", preview: o = !0, isolate: s = !0, theme: c, className: l, style: u, children: h, ...g } = e, y = p(null), b = f(() => N(y, t), [t]), [x, S] = m(void 0);
	d(() => {
		c || S(Mr(y.current));
	}, [c]);
	let C = c ?? x, w = {
		...u,
		"--pgm-print-page-margin": a
	};
	return /* @__PURE__ */ v("div", {
		...g,
		ref: b,
		"data-pgm-theme": C,
		"data-pgm-mode": "light",
		"data-pgm-print-page": "",
		style: w,
		className: [
			jr.page,
			i === "landscape" ? jr.landscape : void 0,
			o ? jr.preview : void 0,
			s ? jr.isolate : void 0,
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("style", { children: `@page { size: A4 ${i}; margin: ${a}; }` }), /* @__PURE__ */ v("table", {
			className: jr.frame,
			role: "presentation",
			children: [
				n && /* @__PURE__ */ _("thead", { children: /* @__PURE__ */ _("tr", { children: /* @__PURE__ */ _("td", {
					className: jr.header,
					children: n
				}) }) }),
				r && /* @__PURE__ */ _("tfoot", { children: /* @__PURE__ */ _("tr", { children: /* @__PURE__ */ _("td", {
					className: jr.footer,
					children: r
				}) }) }),
				/* @__PURE__ */ _("tbody", { children: /* @__PURE__ */ _("tr", { children: /* @__PURE__ */ _("td", {
					className: jr.body,
					children: h
				}) }) })
			]
		})]
	});
}), Pr = a(function(e, t) {
	let { avoidBreak: n = !0, breakBefore: r = !1, className: i, children: a, ...o } = e;
	return /* @__PURE__ */ _("div", {
		...o,
		ref: t,
		className: [
			jr.section,
			n ? jr.avoid : void 0,
			r ? jr.breakBefore : void 0,
			i
		].filter(Boolean).join(" "),
		children: a
	});
}), Fr = a(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ _("div", {
		"aria-hidden": "true",
		...t,
		ref: n,
		className: [jr.pageBreak, e].filter(Boolean).join(" ")
	});
}), Ir = jr.printOnly, Lr = jr.screenOnly, Rr = {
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
}, zr = a(function(e, t) {
	let { id: n, label: r, error: i = !1, disabled: a, className: o, style: s, ...c } = e, l = Me(n);
	return /* @__PURE__ */ v("label", {
		htmlFor: l,
		style: s,
		className: [
			Rr.root,
			i ? Rr.error : void 0,
			a ? Rr.disabled : void 0,
			o
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("span", {
			className: Rr.control,
			children: /* @__PURE__ */ _("input", {
				...c,
				ref: t,
				id: l,
				type: "radio",
				disabled: a,
				className: Rr.input
			})
		}), r && /* @__PURE__ */ _("span", {
			className: Rr.label,
			children: r
		})]
	});
}), Br = a(function(e, t) {
	let { id: n, label: r, name: i, options: a, value: o, defaultValue: s, onChange: c, onValueChange: l, onBlur: u, orientation: d = "vertical", disabled: f, required: p, error: m, supportingText: h, className: g, ...y } = e, b = Me(n), x = typeof m == "string" && m ? m : h, S = x ? `${b}-supporting` : void 0, C = !!m;
	return /* @__PURE__ */ v("fieldset", {
		...y,
		id: b,
		disabled: f,
		"aria-describedby": S,
		"aria-invalid": C || void 0,
		className: [
			Rr.group,
			C ? Rr.groupError : void 0,
			g
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ v("legend", {
				className: Rr.legend,
				children: [r, p && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					children: " *"
				})]
			}),
			/* @__PURE__ */ _("div", {
				className: [Rr.options, d === "horizontal" ? Rr.horizontal : void 0].filter(Boolean).join(" "),
				children: a.map((e) => /* @__PURE__ */ _(zr, {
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
			x && /* @__PURE__ */ _("div", {
				id: S,
				className: Rr.supporting,
				children: x
			})
		]
	});
}), Vr = /* @__PURE__ */ new Set([
	"date",
	"time",
	"datetime-local",
	"month",
	"week"
]), Hr = a(function(e, t) {
	let { id: n, label: r, supportingText: i, error: a, leadingIcon: o, trailingIcon: c, trailing: l, prefix: u, suffix: f, multiline: h = !1, rows: g = 3, maxRows: v, density: y, className: b, style: x, placeholder: S, maxLength: C, value: w, defaultValue: T, onChange: E, disabled: D, required: O, type: k = "text", renderInput: A, ...j } = e, M = Me(n), P = p(null), [F, I] = m(() => String(w ?? T ?? "").length), L = w === void 0 ? F : String(w).length, R = s(() => {
		let e = P.current;
		if (!h || !e) return;
		let t = parseFloat(getComputedStyle(e).lineHeight) || 24;
		e.style.height = "auto";
		let n = v ? v * t : Infinity, r = Math.min(Math.max(e.scrollHeight, g * t), n);
		e.style.height = `${r}px`, e.style.overflowY = e.scrollHeight > n ? "auto" : "hidden";
	}, [
		h,
		v,
		g
	]);
	d(() => {
		R(), w === void 0 && P.current && I(P.current.value.length);
	}, [R, w]);
	let z = (e) => {
		I(e.target.value.length), R(), E?.(e);
	}, B = C === void 0 ? void 0 : `${L}/${C}`;
	return /* @__PURE__ */ _(xt, {
		id: M,
		label: r,
		required: O,
		disabled: D,
		error: a,
		supportingText: i,
		leadingIcon: o,
		trailingIcon: c,
		trailing: l,
		prefix: u,
		suffix: f,
		placeholder: S,
		multiline: h,
		floating: Vr.has(k),
		counter: B,
		density: y,
		className: b,
		style: x,
		children: (e) => {
			let n = {
				...j,
				...e,
				ref: N(t, P),
				value: w,
				defaultValue: T,
				maxLength: C,
				disabled: D,
				required: O,
				onChange: z
			};
			return h ? /* @__PURE__ */ _("textarea", {
				...n,
				rows: g
			}) : A ? A({
				...n,
				type: k
			}) : /* @__PURE__ */ _("input", {
				...n,
				type: k
			});
		}
	});
}), Ur = {
	range: "pgm-range-tOmTCM",
	legend: "pgm-legend-k0NhGC",
	fields: "pgm-fields-Em1OYC",
	field: "pgm-field-4gCHCc",
	helper: "pgm-helper-FEiV20",
	invalid: "pgm-invalid-vYyPXz"
}, Wr = "pt-BR";
function Gr(e, t, n) {
	if (e === null || !Number.isFinite(e)) return "";
	let r = t === "integer" ? 0 : t === "currency" ? 2 : n;
	return new Intl.NumberFormat(Wr, {
		minimumFractionDigits: t === "number" ? 0 : r,
		maximumFractionDigits: r
	}).format(e);
}
function Kr(e, t, n) {
	if (t === "currency") {
		let t = e.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
		return t ? Gr(Number(t) / 100, "currency", 2) : "";
	}
	if (t === "integer") {
		let t = e.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
		return t ? Gr(Number(t), "integer", 0) : "";
	}
	let [r, ...i] = e.replace(/[^\d,]/g, "").split(","), a = r.replace(/^0+(?=\d)/, "").slice(0, 15), o = a ? new Intl.NumberFormat(Wr).format(Number(a)) : i.length ? "0" : "";
	return !i.length || n === 0 ? o : `${o},${i.join("").slice(0, n)}`;
}
function qr(e, t) {
	if (!e) return null;
	let n = e.replace(/\./g, "").replace(",", "."), r = Number(n);
	return Number.isFinite(r) ? t === "integer" ? Math.trunc(r) : r : null;
}
var Jr = a(function(e, t) {
	let { id: n, label: r, value: i, onChange: a, format: o = "number", decimals: s = 2, fromLabel: c = `${r} de`, toLabel: u = "até", fromPlaceholder: d, toPlaceholder: f, min: h, max: g, required: y, disabled: b, error: x, supportingText: S, invalidText: C = "O valor inicial é maior que o final", outOfBoundsText: w, density: T, fromInputProps: E, toInputProps: D, onBlur: O, className: k, style: A, ...j } = e, M = Me(n), N = p(i), [P, F] = m(() => Gr(i.from, o, s)), [I, L] = m(() => Gr(i.to, o, s));
	l(() => {
		(i.from !== N.current.from || i.to !== N.current.to) && (N.current = i, F(Gr(i.from, o, s)), L(Gr(i.to, o, s)));
	}, [
		i.from,
		i.to,
		o,
		s
	]);
	let R = (e) => {
		(e.from !== N.current.from || e.to !== N.current.to) && (N.current = e, a(e));
	}, z = (e) => (t) => {
		let n = Kr(t.target.value, o, s);
		e === "from" ? F(n) : L(n), R({
			...N.current,
			[e]: qr(n, o)
		});
	}, B = (e) => (t) => {
		let n = N.current[e], r = Gr(n, o, s);
		e === "from" ? F(r) : L(r), (e === "from" ? E : D)?.onBlur?.(t), O?.(t);
	}, V = i.from !== null && i.to !== null && i.from > i.to, ee = (e) => e !== null && (h !== void 0 && e < h || g !== void 0 && e > g), te = ee(i.from) || ee(i.to), ne = w ?? (h !== void 0 && g !== void 0 ? `Use valores entre ${Gr(h, o, s)} e ${Gr(g, o, s)}` : h === void 0 ? `Use valores até ${Gr(g ?? 0, o, s)}` : `Use valores a partir de ${Gr(h, o, s)}`), H = typeof x == "string" && x ? x : V ? C : te ? ne : void 0, U = !!x || V || te, re = H ?? S, W = o === "currency" ? "R$" : void 0, G = (e) => e ?? (o === "currency" ? "0,00" : void 0);
	return /* @__PURE__ */ v("fieldset", {
		...j,
		id: M,
		disabled: b,
		"aria-describedby": re ? `${M}-helper` : void 0,
		"aria-invalid": U || void 0,
		className: [
			Ur.range,
			U ? Ur.invalid : void 0,
			k
		].filter(Boolean).join(" "),
		style: A,
		children: [
			/* @__PURE__ */ _("legend", {
				className: Ur.legend,
				children: r
			}),
			/* @__PURE__ */ v("div", {
				className: Ur.fields,
				children: [/* @__PURE__ */ _(Hr, {
					...E,
					ref: t,
					id: `${M}-from`,
					label: c,
					inputMode: o === "integer" ? "numeric" : "decimal",
					autoComplete: "off",
					prefix: W,
					placeholder: G(d),
					value: P,
					required: y,
					disabled: b,
					density: T,
					error: U,
					className: Ur.field,
					onChange: z("from"),
					onBlur: B("from")
				}), /* @__PURE__ */ _(Hr, {
					...D,
					id: `${M}-to`,
					label: u,
					inputMode: o === "integer" ? "numeric" : "decimal",
					autoComplete: "off",
					prefix: W,
					placeholder: G(f),
					value: I,
					required: y,
					disabled: b,
					density: T,
					error: U,
					className: Ur.field,
					onChange: z("to"),
					onBlur: B("to")
				})]
			}),
			re && /* @__PURE__ */ _("div", {
				id: `${M}-helper`,
				className: Ur.helper,
				role: H ? "alert" : void 0,
				children: re
			})
		]
	});
}), Yr = {
	list: "pgm-list-aHrnLh",
	sorting: "pgm-sorting-m4OhOp",
	item: "pgm-item-FdSxGb",
	lifted: "pgm-lifted-rY38el",
	handle: "pgm-handle-HHLfdl",
	following: "pgm-following-fzYOXN",
	content: "pgm-content-202pwG",
	visuallyHidden: "pgm-visuallyHidden-hjrou1"
}, Xr = {
	grab: (e, t, n) => `${e} levantado. Posição ${t} de ${n}.`,
	move: (e, t, n) => `${e}: posição ${t} de ${n}.`,
	drop: (e, t, n) => `${e} solto na posição ${t} de ${n}.`,
	cancel: (e, t, n) => `Movimento cancelado. ${e} voltou para a posição ${t} de ${n}.`
};
function Zr(e, t, n) {
	let r = e.slice(), [i] = r.splice(t, 1);
	return r.splice(n, 0, i), r;
}
function Qr(e, t) {
	let { items: n, getKey: r, getLabel: i, renderItem: a, onReorder: o, disabled: s = !1, label: c, handleLabel: l = (e) => `Mover ${e}`, instructions: u = "Tecle espaço para pegar, use as setas para mover e espaço de novo para soltar. Esc cancela.", announcements: f = {}, className: h, ...y } = e, b = Me(), [x, S] = m(null), [C, w] = m(null), [T, E] = m(null), [D, O] = m(""), k = p(/* @__PURE__ */ new Map()), A = p(/* @__PURE__ */ new Map()), j = p(null), M = p(null), N = p({
		items: n,
		onReorder: o,
		getKey: r,
		getLabel: i
	});
	N.current = {
		items: n,
		onReorder: o,
		getKey: r,
		getLabel: i
	};
	let P = x ?? n.slice(), F = {
		...Xr,
		...f
	}, I = p(F);
	I.current = F;
	let L = P.length, R = (e) => {
		j.current = e, S(e);
	}, z = () => {
		let e = M.current;
		if (!e) return;
		let t = k.current.get(e.key);
		if (!t) return;
		t.style.transform = "";
		let n = t.getBoundingClientRect().top;
		t.style.transform = `translateY(${e.y - e.offset - n}px)`;
	};
	d(() => {
		T === "pointer" && z(), T === "keyboard" && C !== null && A.current.get(C)?.focus();
	}, [
		P,
		C,
		T
	]), d(() => () => M.current?.cleanup(), []);
	let B = (e, t) => {
		w(e), E(t), R(N.current.items.slice());
	}, V = (e, t, n) => {
		let { items: r, onReorder: i, getKey: a, getLabel: o } = N.current, s = j.current ?? r.slice(), c = s.some((e, t) => a(e) !== a(r[t]));
		if (n) {
			let t = s.find((t) => a(t) === e);
			c && i(s), t && O(I.current.drop(o(t), s.indexOf(t) + 1, s.length));
		} else {
			let t = r.find((t) => a(t) === e);
			t && O(I.current.cancel(o(t), r.indexOf(t) + 1, r.length));
		}
		R(null), w(t === "keyboard" && n ? e : null), E(null);
	}, ee = (e) => {
		let t = j.current;
		if (C === null || !t) return;
		let n = t.findIndex((e) => r(e) === C), a = Math.min(Math.max(0, n + e), t.length - 1);
		if (a === n) return;
		let o = Zr(t, n, a);
		R(o), O(F.move(i(o[a]), a + 1, o.length));
	}, te = (e, t) => (r) => {
		if (T === "pointer") return;
		let a = T === "keyboard" && C === e;
		r.key === " " || r.key === "Enter" ? (r.preventDefault(), a ? V(e, "keyboard", !0) : (B(e, "keyboard"), O(F.grab(i(t), n.indexOf(t) + 1, n.length)))) : a && (r.key === "ArrowUp" || r.key === "ArrowDown") ? (r.preventDefault(), ee(r.key === "ArrowUp" ? -1 : 1)) : a && (r.key === "Home" || r.key === "End") ? (r.preventDefault(), ee(r.key === "Home" ? -L : L)) : a && r.key === "Escape" && (r.preventDefault(), r.stopPropagation(), V(e, "keyboard", !1));
	}, ne = (e) => {
		let t = M.current, n = j.current;
		if (!t || !n) return;
		t.y = e;
		let r = N.current.getKey, i = n.findIndex((e) => r(e) === t.key), a = 0;
		for (let i of n) {
			let n = r(i);
			if (n === t.key) continue;
			let o = k.current.get(n);
			if (!o) continue;
			let s = o.getBoundingClientRect();
			e > s.top + s.height / 2 && (a += 1);
		}
		i !== -1 && a !== i ? R(Zr(n, i, a)) : z();
	}, H = (e) => (t) => {
		if (s || t.button !== 0 || M.current || T === "keyboard") return;
		t.preventDefault();
		let n = k.current.get(e), r = n ? n.getBoundingClientRect().top : t.clientY, i = (e) => {
			e.preventDefault(), ne(e.clientY);
		}, a = (e) => {
			let t = M.current;
			if (!t) return;
			t.cleanup(), M.current = null;
			let n = k.current.get(t.key);
			n && (n.style.transform = ""), V(t.key, "pointer", e);
		}, o = () => a(!0), c = () => a(!1), l = (e) => {
			e.key === "Escape" && (e.preventDefault(), a(!1));
		};
		window.addEventListener("pointermove", i, { passive: !1 }), window.addEventListener("pointerup", o), window.addEventListener("pointercancel", c), window.addEventListener("blur", c), window.addEventListener("keydown", l, !0), M.current = {
			key: e,
			offset: t.clientY - r,
			y: t.clientY,
			cleanup: () => {
				window.removeEventListener("pointermove", i), window.removeEventListener("pointerup", o), window.removeEventListener("pointercancel", c), window.removeEventListener("blur", c), window.removeEventListener("keydown", l, !0);
			}
		}, B(e, "pointer");
	};
	return /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ _("ul", {
			...y,
			ref: t,
			"aria-label": c,
			className: [
				Yr.list,
				T === "pointer" ? Yr.sorting : void 0,
				h
			].filter(Boolean).join(" "),
			children: P.map((e, t) => {
				let n = r(e), o = C === n && T !== null;
				return /* @__PURE__ */ v("li", {
					ref: (e) => {
						e ? k.current.set(n, e) : k.current.delete(n);
					},
					className: [
						Yr.item,
						o ? Yr.lifted : void 0,
						o && T === "pointer" ? Yr.following : void 0
					].filter(Boolean).join(" "),
					children: [/* @__PURE__ */ _("button", {
						type: "button",
						ref: (e) => {
							e ? A.current.set(n, e) : A.current.delete(n);
						},
						className: Yr.handle,
						disabled: s,
						"aria-label": l(i(e)),
						"aria-describedby": `${b}-instructions`,
						"aria-pressed": T === "keyboard" ? C === n : void 0,
						onKeyDown: te(n, e),
						onBlur: (e) => T === "keyboard" && C === n && e.relatedTarget && V(n, "keyboard", !1),
						onPointerDown: H(n),
						children: /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							"aria-hidden": "true",
							children: "drag_indicator"
						})
					}), /* @__PURE__ */ _("div", {
						className: Yr.content,
						children: a(e, {
							index: t,
							dragging: o
						})
					})]
				}, n);
			})
		}),
		/* @__PURE__ */ _("span", {
			id: `${b}-instructions`,
			className: Yr.visuallyHidden,
			children: u
		}),
		/* @__PURE__ */ _("span", {
			className: Yr.visuallyHidden,
			role: "status",
			"aria-live": "assertive",
			children: D
		})
	] });
}
var $r = a(Qr), ei = {
	anchor: "pgm-anchor-CMZ5--",
	surface: "pgm-surface-WoQWso",
	actions: "pgm-actions-HQnnGx",
	title: "pgm-title-isMWIx",
	text: "pgm-text-RXFeJw"
}, ti = 150, ni = a(function(e, t) {
	let { children: r, text: i, title: a, actions: o, persistent: s = !!o, placement: c = "bottom-start", open: u, onOpenChange: d, label: h, surfaceClassName: g, className: y, onMouseEnter: b, onMouseLeave: x, onFocus: S, onBlur: C, onKeyDown: w, ...T } = e, E = Me(), D = p(null), O = p(), [k, A] = m(!1), j = u ?? k, M = f(() => N(D, t), [t]), P = (e) => {
		clearTimeout(O.current), e !== j && (u === void 0 && A(e), d?.(e));
	};
	l(() => () => clearTimeout(O.current), []);
	let F = r.props, I = s ? n(r, {
		"aria-expanded": j,
		"aria-haspopup": "dialog",
		"aria-controls": j ? E : void 0,
		onClick: (e) => {
			F.onClick?.(e), e.defaultPrevented || P(!j);
		}
	}) : n(r, { "aria-describedby": [F["aria-describedby"], j ? E : void 0].filter(Boolean).join(" ") || void 0 }), L = s ? {} : {
		onMouseEnter: (e) => {
			b?.(e), P(!0);
		},
		onMouseLeave: (e) => {
			x?.(e), clearTimeout(O.current), O.current = setTimeout(() => P(!1), ti);
		},
		onFocus: (e) => {
			S?.(e), P(!0);
		}
	};
	return /* @__PURE__ */ v("span", {
		...T,
		...L,
		ref: M,
		className: [ei.anchor, y].filter(Boolean).join(" "),
		onBlur: (e) => {
			C?.(e), !s && !e.currentTarget.contains(e.relatedTarget) && P(!1);
		},
		onKeyDown: (e) => {
			w?.(e), e.key === "Escape" && j && (e.stopPropagation(), P(!1), s && D.current?.querySelector("[aria-haspopup]")?.focus());
		},
		children: [I, j && /* @__PURE__ */ _(ri, {
			id: E,
			anchor: D,
			placement: c,
			persistent: s,
			title: a,
			text: i,
			actions: o,
			label: h,
			className: g,
			onOutside: () => P(!1),
			onEnter: () => clearTimeout(O.current)
		})]
	});
});
function ri({ id: e, anchor: t, placement: n, persistent: r, title: i, text: a, actions: o, label: s, className: c, onOutside: l, onEnter: u }) {
	let { ref: d } = tn({
		open: !0,
		anchor: t,
		placement: n,
		onOutside: l,
		offset: 4
	}), f = `${e}-title`;
	return /* @__PURE__ */ v("div", {
		ref: d,
		id: e,
		role: r ? "dialog" : "tooltip",
		"aria-labelledby": r && i ? f : void 0,
		"aria-label": r && !i ? s : void 0,
		className: [
			Qt.popover,
			ei.surface,
			c
		].filter(Boolean).join(" "),
		onMouseEnter: u,
		children: [
			i && /* @__PURE__ */ _("span", {
				id: f,
				className: ei.title,
				children: i
			}),
			/* @__PURE__ */ _("span", {
				className: ei.text,
				children: a
			}),
			o && /* @__PURE__ */ _("span", {
				className: ei.actions,
				children: o
			})
		]
	});
}
var ii = {
	search: "pgm-search-YyGYRR",
	small: "pgm-small-dMhz99",
	fullWidth: "pgm-fullWidth-82gQVP",
	bar: "pgm-bar-owuQAp",
	open: "pgm-open-NW3rA3",
	leading: "pgm-leading-WTxqv-",
	trailing: "pgm-trailing-sgs8Jq",
	input: "pgm-input-sjnK81",
	disabled: "pgm-disabled-i0B4df",
	panel: "pgm-panel-4Yx0kt",
	progress: "pgm-progress-AtbGiA",
	listbox: "pgm-listbox-KqPu5t",
	option: "pgm-option-vAAP0s",
	active: "pgm-active-jgdQ6k",
	optionLeading: "pgm-optionLeading-iM-2br",
	optionTrailing: "pgm-optionTrailing-vh8gF1",
	optionText: "pgm-optionText-38RWBI",
	optionLabel: "pgm-optionLabel--PegBw",
	optionSupporting: "pgm-optionSupporting-Zzsf0r",
	status: "pgm-status-eNdG9k",
	helper: "pgm-helper-ORe1ne"
}, ai = /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: "search"
});
function oi(e, t) {
	let { label: n, value: r, onChange: i, onSubmit: a, suggestions: o, onSuggestionSelect: s, placeholder: c, name: u, disabled: d = !1, autoFocus: h, loading: g = !1, loadingText: y = "Buscando…", emptyText: b, suggestionsLabel: x = "Sugestões", supportingText: S, leading: C = ai, trailing: w, clearLabel: T = "Limpar busca", size: E = "medium", fullWidth: D = !1, inputProps: O, id: k, className: j, onBlur: M, ...P } = e, F = Me(k), I = p(null), L = p(null), R = f(() => N(L, t), [t]), [z, B] = m(!1), [V, ee] = m(!1), [te, ne] = m(-1), H = o ?? [], U = H.map((e, t) => e.disabled ? -1 : t).filter((e) => e >= 0), re = !!b && !g && r.trim() !== "" && o !== void 0 && H.length === 0, W = o !== void 0 && (H.length > 0 || g || re), G = z && !V && !d && W, K = `${F}-list`, ie = `${F}-helper`, ae = (e) => `${F}-option-${e}`;
	l(() => ne(-1), [o]);
	let oe = () => {
		ee(!0), ne(-1);
	}, se = (e) => {
		e.disabled || (s?.(e), oe());
	}, q = (e) => {
		if (!U.length) return;
		let t = U.indexOf(te), n = t === -1 ? e === 1 ? 0 : U.length - 1 : (t + e + U.length) % U.length;
		ne(U[n]);
	}, ce = (e) => {
		if (O?.onKeyDown?.(e), !e.defaultPrevented) {
			if (e.key === "ArrowDown" || e.key === "ArrowUp") {
				if (e.preventDefault(), !G) {
					ee(!1);
					return;
				}
				q(e.key === "ArrowDown" ? 1 : -1);
			} else if (e.key === "Enter") {
				if (e.nativeEvent.isComposing) return;
				e.preventDefault(), G && te >= 0 && H[te] ? se(H[te]) : (a?.(r), oe());
			} else e.key === "Escape" ? G ? (e.preventDefault(), e.stopPropagation(), oe()) : r && (e.preventDefault(), e.stopPropagation(), i("")) : e.key === "Tab" && oe();
		}
	};
	return /* @__PURE__ */ v("div", {
		...P,
		role: "search",
		className: [
			ii.search,
			E === "small" ? ii.small : void 0,
			D ? ii.fullWidth : void 0,
			d ? ii.disabled : void 0,
			j
		].filter(Boolean).join(" "),
		onBlur: (e) => {
			M?.(e), e.currentTarget.contains(e.relatedTarget) || (B(!1), ne(-1));
		},
		children: [
			/* @__PURE__ */ v("div", {
				ref: I,
				className: [ii.bar, G ? ii.open : void 0].filter(Boolean).join(" "),
				onClick: () => L.current?.focus(),
				children: [
					C && /* @__PURE__ */ _("span", {
						className: ii.leading,
						"aria-hidden": "true",
						children: C
					}),
					/* @__PURE__ */ _("input", {
						...O,
						ref: R,
						id: F,
						type: "search",
						role: "combobox",
						name: u,
						value: r,
						placeholder: c,
						disabled: d,
						autoFocus: h,
						autoComplete: "off",
						enterKeyHint: "search",
						"aria-label": n,
						"aria-autocomplete": o === void 0 ? void 0 : "list",
						"aria-expanded": o === void 0 ? void 0 : G,
						"aria-controls": G ? K : void 0,
						"aria-activedescendant": G && te >= 0 ? ae(te) : void 0,
						"aria-describedby": [O?.["aria-describedby"], S ? ie : void 0].filter(Boolean).join(" ") || void 0,
						className: [ii.input, O?.className].filter(Boolean).join(" "),
						onChange: (e) => {
							ee(!1), i(e.target.value);
						},
						onFocus: (e) => {
							O?.onFocus?.(e), B(!0), ee(!1);
						},
						onKeyDown: ce
					}),
					r && !d && /* @__PURE__ */ _(A, {
						size: "small",
						label: T,
						icon: /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							children: "close"
						}),
						onClick: (e) => {
							e.stopPropagation(), i(""), ee(!1), L.current?.focus();
						}
					}),
					w && /* @__PURE__ */ _("span", {
						className: ii.trailing,
						onClick: (e) => e.stopPropagation(),
						children: w
					})
				]
			}),
			G && /* @__PURE__ */ v(si, {
				anchor: I,
				onOutside: oe,
				children: [
					g && /* @__PURE__ */ _(Ln, {
						className: ii.progress,
						label: y
					}),
					H.length > 0 && /* @__PURE__ */ _("ul", {
						id: K,
						role: "listbox",
						"aria-label": x,
						className: ii.listbox,
						children: H.map((e, t) => /* @__PURE__ */ v("li", {
							id: ae(t),
							role: "option",
							"aria-selected": t === te,
							"aria-disabled": e.disabled || void 0,
							className: [ii.option, t === te ? ii.active : void 0].filter(Boolean).join(" "),
							onMouseDown: (e) => e.preventDefault(),
							onMouseMove: () => !e.disabled && t !== te && ne(t),
							onClick: () => se(e),
							children: [
								e.leading && /* @__PURE__ */ _("span", {
									className: ii.optionLeading,
									children: e.leading
								}),
								/* @__PURE__ */ v("span", {
									className: ii.optionText,
									children: [/* @__PURE__ */ _("span", {
										className: ii.optionLabel,
										children: e.label
									}), e.supportingText && /* @__PURE__ */ _("span", {
										className: ii.optionSupporting,
										children: e.supportingText
									})]
								}),
								e.trailing && /* @__PURE__ */ _("span", {
									className: ii.optionTrailing,
									children: e.trailing
								})
							]
						}, e.key))
					}),
					g && H.length === 0 && /* @__PURE__ */ _("div", {
						className: ii.status,
						role: "status",
						children: y
					}),
					re && /* @__PURE__ */ _("div", {
						className: ii.status,
						role: "status",
						children: b
					})
				]
			}),
			S && /* @__PURE__ */ _("div", {
				id: ie,
				className: ii.helper,
				children: S
			})
		]
	});
}
function si({ anchor: e, onOutside: t, children: n }) {
	let { ref: r } = tn({
		open: !0,
		anchor: e,
		onOutside: t,
		offset: 0,
		matchWidth: "exact"
	});
	return /* @__PURE__ */ _("div", {
		ref: r,
		className: `${Qt.popover} ${ii.panel}`,
		onMouseDown: (e) => e.preventDefault(),
		children: n
	});
}
var ci = a(oi), li = {
	group: "pgm-group-DDiQ4f",
	segment: "pgm-segment-z7WWtt",
	selected: "pgm-selected-iv6Cfo",
	label: "pgm-label-Zmq0-3",
	icon: "pgm-icon-Zq9ocw"
}, ui = a(function(e, t) {
	let { options: n, label: r, density: i, disabled: a = !1, className: o, multiple: s, value: c, onChange: l, onKeyDown: u, ...d } = e, m = p(null), h = f(() => N(m, t), [t]), g = e.multiple ? e.value : e.value === null ? [] : [e.value], y = (e) => g.includes(e), b = e.multiple ? void 0 : (n.find((e) => y(e.value) && !e.disabled) ?? n.find((e) => !e.disabled))?.value, x = (t) => {
		if (!(a || t.disabled)) {
			if (e.multiple) {
				let r = y(t.value) ? e.value.filter((e) => e !== t.value) : n.filter((n) => n.value === t.value || e.value.includes(n.value)).map((e) => e.value);
				e.onChange(r);
			} else y(t.value) || e.onChange(t.value);
		}
	}, S = (t) => {
		if (e.multiple) return;
		let r = sr(Array.from(m.current?.querySelectorAll("[role=\"radio\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, t.key);
		if (r) {
			t.preventDefault();
			let e = n.find((e) => e.value === r.dataset.value);
			e && x(e);
		}
	};
	return /* @__PURE__ */ _("div", {
		...d,
		ref: h,
		role: e.multiple ? "group" : "radiogroup",
		"aria-label": r,
		"aria-disabled": a || void 0,
		"data-pgm-density": i,
		className: [li.group, o].filter(Boolean).join(" "),
		onKeyDown: (e) => {
			u?.(e), e.defaultPrevented || S(e);
		},
		children: n.map((t) => {
			let n = y(t.value), r = a || t.disabled, i = n ? "check" : t.icon;
			return /* @__PURE__ */ v("button", {
				type: "button",
				"data-value": t.value,
				role: e.multiple ? void 0 : "radio",
				"aria-checked": e.multiple ? void 0 : n,
				"aria-pressed": e.multiple ? n : void 0,
				"aria-label": t.ariaLabel,
				"aria-disabled": r || void 0,
				tabIndex: e.multiple ? void 0 : t.value === b ? 0 : -1,
				className: [li.segment, n ? li.selected : void 0].filter(Boolean).join(" "),
				onClick: () => x(t),
				children: [i && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${li.icon}`,
					children: i
				}), t.label && /* @__PURE__ */ _("span", {
					className: li.label,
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
function di(e) {
	return typeof e == "object" && !!e && Array.isArray(e.options);
}
var fi = (e) => typeof e == "object" && e && "label" in e ? String(e.label) : String(e), pi = (e) => typeof e == "object" && e && "value" in e ? String(e.value) : String(e), mi = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), hi = (e) => `Criar "${e}"`;
function gi(e, t) {
	let { label: n, options: r = [], getOptionLabel: i = fi, getOptionValue: a = pi, getOptionDescription: o, isOptionDisabled: s, searchable: c = !1, loadOptions: u, minQueryLength: d = 0, debounce: h = 300, clearable: y = !1, placeholder: b, id: x, name: S, required: C, disabled: w = !1, error: T, supportingText: E, leadingIcon: D, density: O, className: k, noOptionsText: j = "Nenhuma opção encontrada", loadingText: M = "Carregando opções", minQueryText: P, clearLabel: F = "Limpar seleção", creatable: I = !1, onCreateOption: L, formatCreateLabel: R = hi, optionActions: z, optionActionsLabel: B, optionActionsHint: V = "Seta para a direita abre as ações da opção", onBlur: ee, style: te, multiple: ne, value: H, onChange: U, ...re } = e, W = Me(x), G = `${W}-listbox`, K = c || !!u || I, ie = B ?? ((e) => `Ações de ${i(e)}`), ae = e.multiple ? e.value : e.value === null ? [] : [e.value], oe = new Set(ae.map(a)), se = ae.length > 0, q = p(null), ce = p(null), le = p(null), [J, ue] = m(!1), [de, fe] = m(null), [pe, me] = m(-1), [he, ge] = m([]), [_e, ve] = m(!1), [ye, be] = m(!1), [xe, Se] = m(null), Ce = p(null), we = p(null), Te = p(!1), Ee = p(0), De = p(e);
	De.current = e;
	let Oe = de ?? "", ke = !!u && Oe.length < d;
	l(() => {
		if (!u || !J) return;
		if (ke) {
			ge([]), ve(!1);
			return;
		}
		let e = ++Ee.current;
		ve(!0);
		let t = setTimeout(() => {
			u(Oe).then((t) => {
				e === Ee.current && ge(t);
			}).catch(() => {
				e === Ee.current && ge([]);
			}).finally(() => {
				e === Ee.current && ve(!1);
			});
		}, Oe ? h : 0);
		return () => clearTimeout(t);
	}, [
		u,
		J,
		Oe,
		ke,
		h
	]);
	let Ae = u ? he : r, { rows: je, flat: Ne } = f(() => {
		let e = (c || I) && !u && Oe ? ar(Oe) : "", t = (t) => !e || ar(i(t)).includes(e), n = [], r = [];
		return Ae.forEach((e, i) => {
			if (di(e)) {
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
		Ae,
		c,
		I,
		u,
		Oe,
		i
	]), Pe = Oe.trim(), Fe = I && !!L && Pe.length > 0 && !_e && !ye && !Ne.some((e) => ar(i(e)) === ar(Pe)), Ie = Fe ? Ne.length : -1, Le = Ne.length + +!!Fe, Re = (e) => e === Ie || e >= 0 && e < Ne.length && !s?.(Ne[e]), ze = () => {
		for (let e = 0; e < Le; e += 1) if (Re(e)) return e;
		return -1;
	}, Be = () => {
		for (let e = Le - 1; e >= 0; --e) if (Re(e)) return e;
		return -1;
	}, Ve = (e, t) => {
		for (let n = 1; n <= Le; n += 1) {
			let r = (e + t * n + Le) % Le;
			if (Re(r)) return r;
		}
		return -1;
	};
	l(() => {
		J && pe >= Le && me(ze());
	}, [Le, J]), l(() => {
		if (!J || pe < 0) return;
		let e = document.getElementById(`${W}-option-${pe}`);
		typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "nearest" });
	}, [
		pe,
		J,
		W
	]);
	let He = () => {
		ue(!1), me(-1), fe(null), Se(null);
	}, { ref: Ue } = tn({
		open: J,
		anchor: ce,
		matchWidth: !0,
		onOutside: (e) => {
			we.current?.contains(e.target) || He();
		}
	}), We = (e) => {
		if (w || J) return;
		ue(!0);
		let t = Ne.findIndex((e) => oe.has(a(e)));
		me(e === "last" ? Be() : t >= 0 && Re(t) ? t : ze());
	}, Ge = (e) => {
		if (s?.(e)) return;
		let t = De.current, n = a(e);
		if (t.multiple) {
			let r = t.value.some((e) => a(e) === n) ? t.value.filter((e) => a(e) !== n) : [...t.value, e];
			t.onChange(r), K && fe(null);
		} else t.onChange(e), He();
	}, Ke = () => {
		if (!Fe || !L) return;
		let e = L(Pe), t = (e) => {
			be(!1), fe(null), e != null && Ge(e);
		};
		e && typeof e.then == "function" ? (be(!0), e.then(t, () => be(!1))) : t(e);
	}, qe = (e) => {
		e === Ie ? Ke() : e >= 0 && e < Ne.length && Ge(Ne[e]);
	}, Je = (e) => z && e >= 0 && e < Ne.length ? z(Ne[e]) : [], Ye = (e) => {
		Je(e).length && (Ce.current = document.getElementById(`${W}-option-${e}-actions`) ?? document.getElementById(`${W}-option-${e}`), Te.current = !1, me(e), Se(e));
	}, Xe = () => {
		Se(null), Te.current && He(), Te.current = !1, q.current?.focus();
	}, Ze = (t) => {
		e.multiple && (e.onChange(e.value.filter((e) => a(e) !== a(t))), q.current?.focus());
	}, Qe = () => {
		e.multiple ? e.onChange([]) : e.onChange(null), fe(null), q.current?.focus();
	}, Y = (t) => {
		let n = t.key;
		if (n === "ArrowDown" || n === "ArrowUp") t.preventDefault(), J ? me((e) => Ve(e < 0 ? n === "ArrowDown" ? -1 : 0 : e, n === "ArrowDown" ? 1 : -1)) : We(n === "ArrowUp" ? "last" : "first");
		else if ((n === "Home" || n === "End") && J && !K) t.preventDefault(), me(n === "Home" ? ze() : Be());
		else if (n === "Enter" || n === " " && !K) J && pe >= 0 ? (t.preventDefault(), qe(pe)) : !J && !K && (t.preventDefault(), We());
		else if (n === "ArrowRight" && J && pe >= 0 && Je(pe).length > 0 && (!K || t.target.selectionStart === t.target.value.length)) t.preventDefault(), Ye(pe);
		else if (n === "Escape") J && (t.preventDefault(), t.stopPropagation(), He());
		else if (n === "Tab") J && He();
		else if (n === "Backspace" && e.multiple && K && !Oe && e.value.length) Ze(e.value[e.value.length - 1]);
		else if (!K && n.length === 1 && /\S/.test(n) && !t.ctrlKey && !t.metaKey && !t.altKey) {
			let e = ar(n), t = pe < 0 ? -1 : pe;
			for (let n = 1; n <= Ne.length; n += 1) {
				let r = (t + n) % Ne.length;
				if (Re(r) && ar(i(Ne[r])).startsWith(e)) {
					J || ue(!0), me(r);
					break;
				}
			}
		}
	}, $e = !e.multiple && e.value !== null ? i(e.value) : "", et = e.multiple ? e.maxChips === void 0 ? e.value : e.value.slice(0, e.maxChips) : [], tt = e.multiple ? e.value.length - et.length : 0, nt = J && pe >= 0 ? `${W}-option-${pe}` : void 0, rt = e.multiple && (et.length > 0 || tt > 0) && /* @__PURE__ */ v(g, { children: [et.map((e) => /* @__PURE__ */ _(yt, {
		variant: "input",
		disabled: w,
		tabIndex: -1,
		onRemove: () => Ze(e),
		removeLabel: `Remover ${i(e)}`,
		className: Q.chip,
		children: i(e)
	}, a(e))), tt > 0 && /* @__PURE__ */ v("span", {
		className: Q.more,
		children: ["+", tt]
	})] }), it = (t, n) => {
		let r = oe.has(a(t)), c = !!s?.(t), l = o?.(t), u = z ? z(t) : [];
		return /* @__PURE__ */ v("div", {
			id: `${W}-option-${n}`,
			role: "option",
			"aria-selected": r,
			"aria-disabled": c || void 0,
			"aria-describedby": u.length ? `${W}-actions-hint` : void 0,
			className: [
				Q.option,
				n === pe ? Q.active : void 0,
				r ? Q.selected : void 0
			].filter(Boolean).join(" "),
			onMouseDown: (e) => e.preventDefault(),
			onMouseMove: () => {
				!c && n !== pe && me(n);
			},
			onClick: () => Ge(t),
			children: [
				e.multiple && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: [Q.box, r ? Q.boxOn : void 0].filter(Boolean).join(" ")
				}),
				/* @__PURE__ */ v("span", {
					className: Q.optionText,
					children: [/* @__PURE__ */ _("span", {
						className: Q.optionLabel,
						children: i(t)
					}), l && /* @__PURE__ */ _("span", {
						className: Q.optionDescription,
						children: l
					})]
				}),
				u.length > 0 && /* @__PURE__ */ _("span", {
					id: `${W}-option-${n}-actions`,
					"aria-hidden": "true",
					title: ie(t),
					className: [Q.optionActions, xe === n ? Q.optionActionsOpen : void 0].filter(Boolean).join(" "),
					onMouseDown: (e) => e.preventDefault(),
					onClick: (e) => {
						e.stopPropagation(), xe === n ? Xe() : Ye(n);
					},
					children: /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "more_vert"
					})
				})
			]
		}, `${a(t)}-${n}`);
	}, at = xe !== null && xe < Ne.length ? Ne[xe] : null, ot = _e ? M : ke ? P ?? `Digite pelo menos ${d} caracteres` : Ne.length === 0 && !Fe ? j : null;
	return /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ _(xt, {
			id: W,
			label: n,
			required: C,
			disabled: w,
			error: T,
			supportingText: E,
			leadingIcon: D,
			placeholder: b,
			floating: se || J || !!Oe || e.multiple && se,
			focused: J,
			density: O,
			style: te,
			className: [
				k,
				Q.select,
				e.multiple ? Q.multiple : void 0
			].filter(Boolean).join(" "),
			bodyClassName: e.multiple ? Q.body : void 0,
			containerRef: (e) => {
				ce.current = e;
			},
			trailing: /* @__PURE__ */ v("span", {
				className: Q.trailing,
				children: [y && se && !w && /* @__PURE__ */ _(A, {
					label: F,
					icon: mi("close"),
					size: "extra-small",
					tabIndex: -1,
					onClick: Qe
				}), /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Q.arrow} ${J ? Q.arrowOpen : ""}`,
					onMouseDown: (e) => {
						e.preventDefault(), J ? He() : (q.current?.focus(), We());
					},
					children: "arrow_drop_down"
				})]
			}),
			children: (n) => K ? /* @__PURE__ */ v(g, { children: [rt, /* @__PURE__ */ _("input", {
				...re,
				...n,
				ref: N(t, q),
				role: "combobox",
				"aria-autocomplete": "list",
				"aria-expanded": J,
				"aria-controls": J ? G : void 0,
				"aria-activedescendant": nt,
				autoComplete: "off",
				disabled: w,
				required: C && !se,
				value: de ?? (J ? "" : $e),
				placeholder: se && e.multiple ? "" : n.placeholder,
				className: [n.className, Q.search].join(" "),
				onChange: (e) => {
					fe(e.target.value), J || ue(!0), me(0);
				},
				onClick: () => We(),
				onKeyDown: Y,
				onBlur: (e) => {
					J || fe(null), ee?.(e);
				}
			})] }) : /* @__PURE__ */ v(g, { children: [rt, /* @__PURE__ */ _("div", {
				...re,
				id: n.id,
				ref: N(t, q),
				role: "combobox",
				tabIndex: w ? -1 : 0,
				"aria-labelledby": `${W}-label`,
				"aria-describedby": n["aria-describedby"],
				"aria-invalid": n["aria-invalid"],
				"aria-required": C || void 0,
				"aria-disabled": w || void 0,
				"aria-haspopup": "listbox",
				"aria-expanded": J,
				"aria-controls": J ? G : void 0,
				"aria-activedescendant": nt,
				className: [n.className, Q.trigger].join(" "),
				onClick: () => J ? He() : We(),
				onKeyDown: Y,
				onBlur: ee,
				children: $e || (!se && b ? /* @__PURE__ */ _("span", {
					className: Q.placeholder,
					children: b
				}) : null)
			})] })
		}),
		S && (e.multiple ? e.value.map((e) => /* @__PURE__ */ _("input", {
			type: "hidden",
			name: S,
			value: a(e)
		}, a(e))) : /* @__PURE__ */ _("input", {
			type: "hidden",
			name: S,
			value: e.value === null ? "" : a(e.value)
		})),
		J && /* @__PURE__ */ v("div", {
			ref: N(Ue, le),
			id: G,
			role: "listbox",
			"aria-labelledby": `${W}-label`,
			"aria-multiselectable": e.multiple || void 0,
			"aria-busy": _e || void 0,
			className: `${Qt.popover} ${Q.listbox}`,
			children: [
				_e && /* @__PURE__ */ _(Ln, {
					label: M,
					className: Q.progress
				}),
				je.map((e) => e.kind === "group" ? /* @__PURE__ */ v("div", {
					role: "group",
					"aria-labelledby": `${W}-group-${e.key}`,
					className: Q.group,
					children: [/* @__PURE__ */ _("div", {
						id: `${W}-group-${e.key}`,
						role: "presentation",
						className: Q.groupLabel,
						children: e.label
					}), e.options.map(({ option: e, index: t }) => it(e, t))]
				}, e.key) : it(e.option, e.index)),
				Fe && /* @__PURE__ */ v("div", {
					id: `${W}-option-${Ie}`,
					role: "option",
					"aria-selected": !1,
					className: [
						Q.option,
						Q.create,
						Ie === pe ? Q.active : void 0
					].filter(Boolean).join(" "),
					onMouseDown: (e) => e.preventDefault(),
					onMouseMove: () => {
						Ie !== pe && me(Ie);
					},
					onClick: Ke,
					children: [/* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${Q.createIcon}`,
						children: "add"
					}), /* @__PURE__ */ _("span", {
						className: Q.optionText,
						children: /* @__PURE__ */ _("span", {
							className: Q.optionLabel,
							children: R(Pe)
						})
					})]
				}),
				ye && /* @__PURE__ */ _(Ln, {
					label: M,
					className: Q.progress
				}),
				ot && /* @__PURE__ */ _("div", {
					role: "status",
					className: Q.status,
					children: ot
				})
			]
		}),
		J && z && /* @__PURE__ */ _("span", {
			id: `${W}-actions-hint`,
			hidden: !0,
			children: V
		}),
		J && at !== null && /* @__PURE__ */ _(pr, {
			ref: we,
			open: !0,
			anchor: Ce,
			placement: "bottom-end",
			label: ie(at),
			onClose: Xe,
			onKeyDown: (e) => {
				e.key === "ArrowLeft" ? (e.preventDefault(), Xe()) : e.key === "Tab" && (Te.current = !0);
			},
			children: z(at).map((e) => /* @__PURE__ */ _(gr, {
				icon: e.icon,
				destructive: e.destructive,
				disabled: e.disabled,
				onSelect: () => {
					Te.current = !0, e.onSelect(at);
				},
				children: e.label
			}, e.label))
		})
	] });
}
var _i = a(gi), vi = {
	sheet: "pgm-sheet-ojFKsP",
	modal: "pgm-modal-6ZWOF7",
	end: "pgm-end-XH7mBh",
	start: "pgm-start-I0MLUh",
	"enter-end": "pgm-enter-end-3in-Th",
	"enter-start": "pgm-enter-start-y1fQ10",
	"leave-end": "pgm-leave-end-6am0z6",
	"leave-start": "pgm-leave-start-y7t-lX",
	"fade-in": "pgm-fade-in-OitqCq",
	"fade-out": "pgm-fade-out-Wa2S0d",
	standard: "pgm-standard-XM6MfS",
	surface: "pgm-surface-id22Ux",
	header: "pgm-header--JevBb",
	title: "pgm-title-s3TK7g",
	spacer: "pgm-spacer-FHDib6",
	content: "pgm-content-baxaf-",
	actions: "pgm-actions-dV6Cgr"
}, yi = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), bi = a(function(e, t) {
	let { open: n, onClose: r, title: i, label: a, modal: o = !0, side: s = "end", width: c, onBack: l, backLabel: d = "Voltar", closeLabel: p = "Fechar", headerActions: m, actions: h, dismissible: g = !0, className: y, style: b, children: x, ...S } = e, C = u(), w = z(o && n, r, g), T = f(() => N(w.ref, t), [w.ref, t]), E = B("x", s === "end" ? 1 : -1, () => g && r(), 80), D = c ? {
		...b,
		"--pgm-side-sheet-width": c
	} : b, O = [
		vi.sheet,
		o ? vi.modal : vi.standard,
		s === "start" ? vi.start : vi.end,
		y
	].filter(Boolean).join(" "), k = /* @__PURE__ */ v("div", {
		className: vi.surface,
		...o ? E : {},
		children: [
			/* @__PURE__ */ v("div", {
				className: vi.header,
				children: [
					l && /* @__PURE__ */ _(A, {
						icon: yi("arrow_back"),
						label: d,
						onClick: l
					}),
					i && /* @__PURE__ */ _("h2", {
						id: C,
						className: vi.title,
						children: i
					}),
					!i && /* @__PURE__ */ _("span", { className: vi.spacer }),
					m,
					(!o || g) && /* @__PURE__ */ _(A, {
						icon: yi("close"),
						label: p,
						onClick: r
					})
				]
			}),
			/* @__PURE__ */ _("div", {
				className: vi.content,
				children: x
			}),
			h && /* @__PURE__ */ _("div", {
				className: vi.actions,
				children: h
			})
		]
	}), j = {
		"aria-labelledby": i ? C : void 0,
		"aria-label": i ? void 0 : a
	};
	return o ? /* @__PURE__ */ _("dialog", {
		...S,
		...w,
		...j,
		ref: T,
		style: D,
		onMouseDown: (e) => {
			w.onMouseDown(e), S.onMouseDown?.(e);
		},
		onClick: (e) => {
			w.onClick(e), S.onClick?.(e);
		},
		className: O,
		children: k
	}) : n ? /* @__PURE__ */ _("aside", {
		...S,
		...j,
		ref: t,
		style: D,
		className: O,
		children: k
	}) : null;
}), xi = {
	region: "pgm-region-Y66iVb",
	snackbar: "pgm-snackbar-I-JX2X",
	enter: "pgm-enter-6rLKDE",
	message: "pgm-message-Xwrtgt",
	actions: "pgm-actions-Kx-izP",
	action: "pgm-action-juIsxJ",
	close: "pgm-close-A504Kf"
}, Si = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" })
}), Ci = a(function(e, t) {
	let { message: n, onClose: r, duration: i, action: a, closeLabel: o, messageKey: s, className: c, ...u } = e, d = i ?? (a ? 8e3 : 4e3);
	return l(() => {
		if (!n || d === Infinity) return;
		let e = window.setTimeout(r, d);
		return () => window.clearTimeout(e);
	}, [
		n,
		s,
		d,
		r
	]), /* @__PURE__ */ _("div", {
		...u,
		ref: t,
		className: [xi.region, c].filter(Boolean).join(" "),
		role: "status",
		"aria-live": "polite",
		children: n && /* @__PURE__ */ v("div", {
			className: xi.snackbar,
			children: [/* @__PURE__ */ _("span", {
				className: xi.message,
				children: n
			}), (a || o) && /* @__PURE__ */ v("span", {
				className: xi.actions,
				children: [a && /* @__PURE__ */ _("button", {
					type: "button",
					className: xi.action,
					onClick: () => {
						a.onClick(), r();
					},
					children: a.label
				}), o && /* @__PURE__ */ _(A, {
					size: "small",
					label: o,
					icon: Si,
					className: xi.close,
					onClick: r
				})]
			})]
		}, s)
	});
}), wi = r(null);
function Ti({ duration: e, closeLabel: t, children: n }) {
	let [r, i] = m([]), a = p(0), o = r[0], c = s((e) => {
		let t = typeof e == "string" ? { message: e } : e;
		a.current += 1;
		let n = a.current;
		i((e) => [...e, {
			...t,
			id: n
		}]);
	}, []), l = s(() => i((e) => e.slice(1)), []), u = f(() => ({
		show: c,
		dismiss: l
	}), [c, l]);
	return /* @__PURE__ */ v(wi.Provider, {
		value: u,
		children: [n, /* @__PURE__ */ _(Ci, {
			message: o ? o.message : null,
			messageKey: o?.id,
			action: o?.action,
			duration: o?.duration ?? e,
			closeLabel: o?.closeLabel ?? t,
			onClose: l
		})]
	});
}
function Ei() {
	let e = c(wi);
	if (!e) throw Error("useSnackbar precisa estar dentro de um SnackbarProvider.");
	return e;
}
var Di = {
	split: "pgm-split-aKEC3H",
	large: "pgm-large-zWF9b0",
	extraLarge: "pgm-extraLarge-f-lkcs",
	leading: "pgm-leading--USMiv",
	trailing: "pgm-trailing-7XMfoB",
	open: "pgm-open-ZCGmpU",
	arrow: "pgm-arrow-q8aas4"
}, Oi = {
	"extra-small": void 0,
	small: void 0,
	medium: void 0,
	large: Di.large,
	"extra-large": Di.extraLarge
}, ki = a(function(e, t) {
	let { children: n, menu: r, icon: i, onClick: a, type: o = "button", variant: s = "filled", tone: c = "default", size: l = "small", density: u, disabled: d = !1, menuDisabled: f = !1, menuLabel: h = "Mais opções", menuPlacement: g = "bottom-end", buttonProps: y, menuButtonProps: b, className: x, ...S } = e, C = p(null), [w, E] = m(!1), D = {
		variant: s,
		tone: c,
		size: l,
		density: u
	};
	return /* @__PURE__ */ v("div", {
		...S,
		ref: t,
		className: [
			Di.split,
			Oi[l],
			x
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ _(T, {
				...y,
				...D,
				type: o,
				icon: i,
				disabled: d,
				onClick: a,
				className: Di.leading,
				children: n
			}),
			/* @__PURE__ */ _(T, {
				...b,
				...D,
				ref: C,
				"aria-label": h,
				"aria-haspopup": "menu",
				"aria-expanded": w,
				disabled: d || f,
				icon: /* @__PURE__ */ _("span", {
					className: `material-symbols-rounded ${Di.arrow}`,
					children: "arrow_drop_down"
				}),
				className: [Di.trailing, w ? Di.open : void 0].filter(Boolean).join(" "),
				onClick: () => E((e) => !e)
			}),
			/* @__PURE__ */ _(pr, {
				open: w,
				onClose: () => E(!1),
				anchor: C,
				placement: g,
				label: h,
				children: r
			})
		]
	});
}), Ai = {
	tag: "pgm-tag-PW9rmB",
	dot: "pgm-dot-3stUL1",
	success: "pgm-success-iYRmcW",
	warning: "pgm-warning-qwxvaw",
	error: "pgm-error-fUOr0Y",
	info: "pgm-info-NJ1r0x",
	secondary: "pgm-secondary-3diook",
	neutral: "pgm-neutral-UKiuwX"
}, ji = {
	success: Ai.success,
	warning: Ai.warning,
	error: Ai.error,
	info: Ai.info,
	secondary: Ai.secondary,
	neutral: Ai.neutral
}, Mi = a(function(e, t) {
	let { tone: n = "neutral", dot: r = !0, className: i, children: a, ...o } = e;
	return /* @__PURE__ */ v("span", {
		...o,
		ref: t,
		className: [
			Ai.tag,
			ji[n],
			i
		].filter(Boolean).join(" "),
		children: [r && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: Ai.dot
		}), a]
	});
}), Ni = {
	stepper: "pgm-stepper-w3qjQE",
	progress: "pgm-progress-B8ogY7",
	list: "pgm-list-41uJyG",
	horizontal: "pgm-horizontal-USHT1r",
	vertical: "pgm-vertical-d4mOsg",
	step: "pgm-step-s2nqLS",
	button: "pgm-button-mjEHkC",
	label: "pgm-label-8irAIj",
	marker: "pgm-marker-KMnQy0",
	current: "pgm-current-7hfEwL",
	complete: "pgm-complete-rDOEkF",
	error: "pgm-error-C40-lU",
	text: "pgm-text-KujR45",
	supporting: "pgm-supporting-Icwr0A",
	disabled: "pgm-disabled-s9sC7g",
	connector: "pgm-connector-lyeWpY",
	visuallyHidden: "pgm-visuallyHidden-3hO-OF"
}, Pi = (e, t) => `Etapa ${e} de ${t}`, Fi = a(function(e, t) {
	let { steps: n, active: r, onStepClick: i, orientation: a = "horizontal", label: o = "Etapas", stateLabels: s = {}, formatProgress: c = Pi, className: l, ...u } = e, d = {
		complete: s.complete ?? "concluída",
		current: s.current ?? "atual",
		error: s.error ?? "com erro",
		optional: s.optional ?? "Opcional"
	}, f = Math.min(Math.max(0, r), n.length - 1);
	return /* @__PURE__ */ v("nav", {
		...u,
		ref: t,
		"aria-label": o,
		className: [
			Ni.stepper,
			a === "vertical" ? Ni.vertical : Ni.horizontal,
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("p", {
			className: Ni.progress,
			"aria-hidden": "true",
			children: c(f + 1, n.length)
		}), /* @__PURE__ */ _("ol", {
			className: Ni.list,
			children: n.map((e, t) => {
				let r = e.error ? "error" : t < f ? "complete" : t === f ? "current" : "upcoming", a = !!i && !e.disabled && t !== f && (t < f || e.error), o = r === "complete" ? d.complete : r === "current" ? d.current : r === "error" ? d.error : void 0, s = /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
					className: Ni.marker,
					"aria-hidden": "true",
					children: r === "complete" ? /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "check"
					}) : r === "error" ? /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "priority_high"
					}) : t + 1
				}), /* @__PURE__ */ v("span", {
					className: Ni.text,
					children: [/* @__PURE__ */ v("span", {
						className: Ni.label,
						children: [e.label, o && /* @__PURE__ */ v("span", {
							className: Ni.visuallyHidden,
							children: [
								" (",
								o,
								")"
							]
						})]
					}), (e.supportingText || e.optional) && /* @__PURE__ */ _("span", {
						className: Ni.supporting,
						children: e.supportingText ?? d.optional
					})]
				})] });
				return /* @__PURE__ */ v("li", {
					className: [
						Ni.step,
						Ni[r],
						e.disabled ? Ni.disabled : void 0
					].filter(Boolean).join(" "),
					"aria-current": r === "current" || e.error && t === f ? "step" : void 0,
					children: [a ? /* @__PURE__ */ _("button", {
						type: "button",
						className: Ni.button,
						onClick: () => i?.(t),
						children: s
					}) : /* @__PURE__ */ _("span", {
						className: Ni.button,
						children: s
					}), t < n.length - 1 && /* @__PURE__ */ _("span", {
						className: Ni.connector,
						"aria-hidden": "true"
					})]
				}, e.key ?? t);
			})
		})]
	});
}), Ii = {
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
}, Li = a(function(e, t) {
	let { id: n, label: r, icons: i = !1, labelPlacement: a = "end", disabled: o, className: s, style: c, ...l } = e, u = Me(n);
	return /* @__PURE__ */ v("label", {
		htmlFor: u,
		style: c,
		className: [
			Ii.root,
			i ? Ii.withIcons : void 0,
			a === "start" ? Ii.labelStart : void 0,
			o ? Ii.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("span", {
			className: Ii.track,
			children: [/* @__PURE__ */ _("input", {
				...l,
				ref: t,
				id: u,
				type: "checkbox",
				role: "switch",
				disabled: o,
				className: Ii.input
			}), /* @__PURE__ */ _("span", {
				className: Ii.handle,
				"aria-hidden": "true",
				children: i && /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
					className: `material-symbols-rounded ${Ii.icon} ${Ii.on}`,
					children: "check"
				}), /* @__PURE__ */ _("span", {
					className: `material-symbols-rounded ${Ii.icon} ${Ii.off}`,
					children: "close"
				})] })
			})]
		}), r && /* @__PURE__ */ _("span", {
			className: Ii.label,
			children: r
		})]
	});
}), $ = {
	container: "pgm-container-Kb-5qP",
	scroll: "pgm-scroll-unrJpn",
	caption: "pgm-caption-9vU1IL",
	toolbar: "pgm-toolbar-gXEJIL",
	footer: "pgm-footer-gGrs2O",
	table: "pgm-table-Dkosn-",
	headerCell: "pgm-headerCell-vZciRs",
	row: "pgm-row-DD8KmZ",
	cell: "pgm-cell-nJrDKD",
	selected: "pgm-selected-DTjQsz",
	compactItem: "pgm-compactItem-fwUE2T",
	total: "pgm-total-RljVBk",
	clickable: "pgm-clickable-B6Si-4",
	numeric: "pgm-numeric-AjNdHf",
	rowHeader: "pgm-rowHeader-BTDF0B",
	checkboxCell: "pgm-checkboxCell-tMAzVK",
	checkboxWrap: "pgm-checkboxWrap-NNkecZ",
	alignStart: "pgm-alignStart-65i5rJ",
	alignCenter: "pgm-alignCenter-YiUQyx",
	alignEnd: "pgm-alignEnd-Qro5FG",
	compactList: "pgm-compactList-Rt-SLd",
	compactSelectable: "pgm-compactSelectable-zPZaA7",
	compactContent: "pgm-compactContent-jCAf-D",
	compactTotal: "pgm-compactTotal-QT-iml",
	compactTotalRow: "pgm-compactTotalRow-La-5p7",
	empty: "pgm-empty-O1nyDu",
	visuallyHidden: "pgm-visuallyHidden-R8taXi",
	hideOnCompact: "pgm-hideOnCompact-WtFeDs",
	pagination: "pgm-pagination-xnrjkm",
	perPage: "pgm-perPage-lcbuZd",
	paginationControls: "pgm-paginationControls-bfvazL",
	paginationRange: "pgm-paginationRange-11i1Wn"
}, Ri = r("body"), zi = {
	start: $.alignStart,
	center: $.alignCenter,
	end: $.alignEnd
}, Bi = (...e) => e.filter(Boolean).join(" "), Vi = a(function({ caption: e, showCaption: t = !1, toolbar: n, footer: r, afterTable: i, density: a, tableClassName: o, className: s, children: c, ...l }, u) {
	return /* @__PURE__ */ v("div", {
		...l,
		ref: u,
		className: Bi($.container, s),
		"data-pgm-density": a === void 0 ? void 0 : String(a),
		children: [
			n,
			/* @__PURE__ */ _("div", {
				className: $.scroll,
				children: /* @__PURE__ */ v("table", {
					className: Bi($.table, o),
					children: [/* @__PURE__ */ _("caption", {
						className: t ? $.caption : $.visuallyHidden,
						children: e
					}), c]
				})
			}),
			i,
			r && /* @__PURE__ */ _("div", {
				className: $.footer,
				children: r
			})
		]
	});
}), Hi = a(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ _("div", {
		...t,
		ref: n,
		className: Bi($.toolbar, e)
	});
}), Ui = a(function(e, t) {
	return /* @__PURE__ */ _(Ri.Provider, {
		value: "head",
		children: /* @__PURE__ */ _("thead", {
			...e,
			ref: t
		})
	});
}), Wi = a(function(e, t) {
	return /* @__PURE__ */ _(Ri.Provider, {
		value: "body",
		children: /* @__PURE__ */ _("tbody", {
			...e,
			ref: t
		})
	});
}), Gi = a(function(e, t) {
	return /* @__PURE__ */ _(Ri.Provider, {
		value: "foot",
		children: /* @__PURE__ */ _("tfoot", {
			...e,
			ref: t
		})
	});
}), Ki = "a, button, input, select, textarea, label, [role=\"button\"], [role=\"menuitem\"], [role=\"checkbox\"], [contenteditable=\"true\"]", qi = a(function({ selected: e, total: t, onActivate: n, className: r, onClick: i, onKeyDown: a, tabIndex: o, ...s }, l) {
	let u = c(Ri), d = (e, t) => {
		let n = e.closest?.(Ki);
		return !!(n && n !== t && t.contains(n));
	};
	return /* @__PURE__ */ _("tr", {
		...s,
		ref: l,
		"aria-selected": u === "body" && e !== void 0 ? e : void 0,
		tabIndex: n ? o ?? 0 : o,
		className: Bi(u === "head" ? $.headRow : $.row, e && $.selected, t && $.total, n && $.clickable, r),
		onClick: (e) => {
			i?.(e), !n || e.defaultPrevented || d(e.target, e.currentTarget) || n(e);
		},
		onKeyDown: (e) => {
			a?.(e), n && !e.defaultPrevented && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), n(e));
		}
	});
}), Ji = a(function({ align: e, numeric: t = !1, header: n, width: r, srOnly: i = !1, className: a, style: o, scope: s, children: l, ...u }, d) {
	let f = c(Ri), p = n ?? f === "head", m = p ? "th" : "td", h = e ?? (t ? "end" : "start");
	return /* @__PURE__ */ _(m, {
		...u,
		ref: d,
		scope: p ? s ?? (f === "head" ? "col" : "row") : void 0,
		style: r ? {
			width: r,
			...o
		} : o,
		className: Bi(f === "head" ? $.headerCell : $.cell, zi[h], t && $.numeric, p && f !== "head" && $.rowHeader, a),
		children: i ? /* @__PURE__ */ _("span", {
			className: $.visuallyHidden,
			children: l
		}) : l
	});
}), Yi = a(function({ checked: e, indeterminate: t = !1, disabled: n, label: r, onChange: i, inputProps: a, className: o, children: s, ...l }, u) {
	let d = c(Ri);
	return /* @__PURE__ */ _(d === "head" ? "th" : "td", {
		...l,
		ref: u,
		scope: d === "head" ? "col" : void 0,
		className: Bi(d === "head" ? $.headerCell : $.cell, $.checkboxCell, o),
		children: /* @__PURE__ */ v("span", {
			className: $.checkboxWrap,
			children: [/* @__PURE__ */ _(gt, {
				...a,
				"aria-label": r,
				checked: e,
				indeterminate: t,
				disabled: n,
				onChange: (e) => i(e.target.checked, e)
			}), s]
		})
	});
}), Xi = (e) => Array.from({ length: e }, (e, t) => t), Zi = "a, button, input, select, textarea, label, [role=\"button\"], [role=\"menuitem\"], [role=\"checkbox\"]", Qi = (e) => e === void 0 ? "Todos os resultados" : `Todos os ${e} resultados`;
function $i({ caption: e, columns: t, rows: n, rowKey: r, loading: a = !1, loadingRows: o = 5, emptyState: s, renderCompactRow: c, toolbar: l, footer: u, density: d, totals: f, totalsLabel: h = "Total", onRowClick: y, rowProps: b, selectedKeys: x = [], onSelectionChange: S, isRowSelectable: C, getRowLabel: w, allResultsSelected: T = !1, onAllResultsSelectedChange: E, totalCount: D, selectionLabels: O = {}, className: k, ...j }, M) {
	let N = p(null), [P, F] = m(!1), I = !!S, L = !a && n.length === 0, R = new Set(x), z = (e) => !C || C(e), B = n.filter(z).map(r), V = (e) => z(e) && (T || R.has(r(e))), ee = T || B.length > 0 && B.every((e) => R.has(e)), te = !ee && B.some((e) => R.has(e)), ne = {
		header: O.header ?? "Selecionar todos da página",
		menu: O.menu ?? "Opções de seleção",
		page: O.page ?? "Todos da página",
		none: O.none ?? "Nenhum",
		all: O.all ?? Qi
	}, H = (e) => w?.(e) ?? `Selecionar ${String(r(e))}`, U = (e) => S?.(Array.from(new Set(e))), re = () => {
		T && E?.(!1);
	}, W = (e) => {
		e ? U([...x, ...B]) : (re(), U(x.filter((e) => !B.includes(e))));
	}, G = (e, t) => {
		let n = r(e);
		T ? (re(), U(t ? B : B.filter((e) => e !== n))) : U(t ? [...x, n] : x.filter((e) => e !== n));
	}, K = (e) => y ? (t) => y(e, t) : void 0, ie = t.length + +!!I, ae = !!f && !a && n.length > 0, oe = /* @__PURE__ */ v(g, { children: [
		c && /* @__PURE__ */ v("ul", {
			className: $.compactList,
			"aria-label": e,
			children: [
				a && Xi(o).map((e) => /* @__PURE__ */ v("li", {
					className: $.compactItem,
					children: [/* @__PURE__ */ _(Qe, {}), /* @__PURE__ */ _(Qe, { width: "50%" })]
				}, `skeleton-${e}`)),
				!a && n.map((e) => {
					let t = V(e), n = K(e), i = c(e, { selected: t });
					return /* @__PURE__ */ _("li", {
						className: [
							$.compactItem,
							t && I ? $.selected : void 0,
							n ? $.clickable : void 0
						].filter(Boolean).join(" "),
						tabIndex: n ? 0 : void 0,
						onClick: (e) => {
							if (!n) return;
							let t = e.target.closest(Zi);
							t && e.currentTarget.contains(t) || n(e);
						},
						onKeyDown: (e) => {
							n && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), n(e));
						},
						children: I ? /* @__PURE__ */ v("div", {
							className: $.compactSelectable,
							children: [/* @__PURE__ */ _(gt, {
								"aria-label": H(e),
								checked: t,
								disabled: !z(e),
								onChange: (t) => G(e, t.target.checked)
							}), /* @__PURE__ */ _("div", {
								className: $.compactContent,
								children: i
							})]
						}) : i
					}, r(e));
				}),
				ae && /* @__PURE__ */ _("li", {
					className: [$.compactItem, $.compactTotal].join(" "),
					children: t.filter((e) => f[e.key] !== void 0).map((e) => /* @__PURE__ */ v("span", {
						className: $.compactTotalRow,
						children: [/* @__PURE__ */ _("span", { children: typeof e.header == "string" ? e.header : h }), /* @__PURE__ */ _("strong", {
							className: $.numeric,
							children: f[e.key]
						})]
					}, e.key))
				})
			]
		}),
		I && /* @__PURE__ */ v(pr, {
			open: P,
			onClose: () => F(!1),
			anchor: N,
			label: ne.menu,
			children: [
				E && /* @__PURE__ */ _(gr, {
					type: "radio",
					checked: T,
					onSelect: () => {
						E(!0), U([...x, ...B]);
					},
					children: ne.all(D)
				}),
				/* @__PURE__ */ _(gr, {
					type: "radio",
					checked: !T && ee,
					onSelect: () => {
						let e = T ? B : [...x, ...B];
						re(), U(e);
					},
					children: ne.page
				}),
				/* @__PURE__ */ _(gr, {
					type: "radio",
					checked: !T && x.length === 0,
					onSelect: () => {
						re(), U([]);
					},
					children: ne.none
				})
			]
		}),
		a && /* @__PURE__ */ _("span", {
			className: $.visuallyHidden,
			role: "status",
			children: e
		}),
		L && s && /* @__PURE__ */ _("div", {
			className: $.empty,
			children: typeof s == "string" ? /* @__PURE__ */ _(Sn, { title: s }) : s
		})
	] });
	return /* @__PURE__ */ v(Vi, {
		...j,
		ref: M,
		"aria-busy": a,
		caption: e,
		toolbar: l ? /* @__PURE__ */ _(Hi, { children: l }) : void 0,
		footer: u,
		afterTable: oe,
		density: d,
		tableClassName: c ? $.hideOnCompact : void 0,
		className: k,
		children: [
			/* @__PURE__ */ _(Ui, { children: /* @__PURE__ */ v(qi, { children: [I && /* @__PURE__ */ _(Yi, {
				label: ne.header,
				checked: ee,
				indeterminate: te,
				disabled: a || B.length === 0,
				onChange: W,
				children: /* @__PURE__ */ _(A, {
					ref: N,
					size: "extra-small",
					label: ne.menu,
					"aria-haspopup": "menu",
					"aria-expanded": P,
					disabled: a,
					icon: /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "arrow_drop_down"
					}),
					onClick: () => F((e) => !e)
				})
			}), t.map((e) => /* @__PURE__ */ _(Ji, {
				align: e.align,
				numeric: e.numeric,
				width: e.width,
				srOnly: e.srOnlyHeader,
				children: e.header
			}, e.key))] }) }),
			/* @__PURE__ */ v(Wi, { children: [a && Xi(o).map((e) => /* @__PURE__ */ _(qi, { children: Array.from({ length: ie }, (e, t) => /* @__PURE__ */ _(Ji, { children: /* @__PURE__ */ _(Qe, {}) }, t)) }, `skeleton-${e}`)), !a && n.map((e, n) => {
				let a = V(e);
				return /* @__PURE__ */ i(qi, {
					...b?.(e),
					key: r(e),
					selected: I ? a : void 0,
					onActivate: K(e)
				}, I && /* @__PURE__ */ _(Yi, {
					label: H(e),
					checked: a,
					disabled: !z(e),
					onChange: (t) => G(e, t)
				}), t.map((t) => /* @__PURE__ */ _(Ji, {
					align: t.align,
					numeric: t.numeric,
					children: t.render(e, n)
				}, t.key)));
			})] }),
			ae && /* @__PURE__ */ _(Gi, { children: /* @__PURE__ */ v(qi, {
				total: !0,
				children: [I && /* @__PURE__ */ _(Ji, { "aria-hidden": "true" }), t.map((e, t) => /* @__PURE__ */ _(Ji, {
					align: e.align,
					numeric: e.numeric,
					header: t === 0 && f[e.key] === void 0 || void 0,
					children: f[e.key] ?? (t === 0 ? h : null)
				}, e.key))]
			}) })
		]
	});
}
var ea = a($i), ta = (e, t, n) => `${e}–${t} de ${n}`, na = (e) => /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: e })
}), ra = {
	first: "M6 18V6h2v12Zm11 0-6-6 6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
	previous: "M14 18 8 12l6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
	next: "M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6Z",
	last: "M6.6 18 5.2 16.6 9.8 12 5.2 7.4 6.6 6l6 6Zm9.4 0V6h2v12Z"
}, ia = a(function({ page: e, perPage: t, total: n, onChange: r, perPageOptions: i, onPerPageChange: a, showFirstLast: o = !0, disabled: s = !1, label: c = "Paginação", previousLabel: l = "Página anterior", nextLabel: u = "Próxima página", firstLabel: d = "Primeira página", lastLabel: f = "Última página", perPageLabel: h = "Itens por página", formatRange: g = ta, className: y, ...b }, x) {
	let S = Me(), C = p(null), [w, E] = m(!1), D = !!(i?.length && a), O = D ? Math.min(t, ...i) : t;
	if (n <= 0 || n <= O) return null;
	let k = Math.max(1, Math.ceil(n / t)), j = Math.min(Math.max(1, e), k), M = (j - 1) * t + 1, N = Math.min(j * t, n), P = s || j <= 1, F = s || j >= k, I = (e) => {
		e !== t && a?.(e, Math.floor((M - 1) / e) + 1);
	};
	return /* @__PURE__ */ v("nav", {
		...b,
		ref: x,
		className: [$.pagination, y].filter(Boolean).join(" "),
		"aria-label": c,
		children: [D && /* @__PURE__ */ v("span", {
			className: $.perPage,
			children: [
				/* @__PURE__ */ _("span", {
					id: `${S}-per-page`,
					className: $.paginationRange,
					children: h
				}),
				/* @__PURE__ */ _(T, {
					ref: C,
					variant: "text",
					size: "extra-small",
					disabled: s,
					"aria-haspopup": "menu",
					"aria-expanded": w,
					"aria-labelledby": `${S}-per-page ${S}-per-page-value`,
					trailingIcon: /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "arrow_drop_down"
					}),
					onClick: () => E((e) => !e),
					children: /* @__PURE__ */ _("span", {
						id: `${S}-per-page-value`,
						children: t
					})
				}),
				/* @__PURE__ */ _(pr, {
					open: w,
					onClose: () => E(!1),
					anchor: C,
					placement: "top-start",
					label: h,
					children: i.map((e) => /* @__PURE__ */ _(gr, {
						type: "radio",
						checked: e === t,
						onSelect: () => I(e),
						children: String(e)
					}, e))
				})
			]
		}), /* @__PURE__ */ v("span", {
			className: $.paginationControls,
			children: [
				/* @__PURE__ */ _("span", {
					className: $.paginationRange,
					"aria-live": "polite",
					children: g(M, N, n)
				}),
				o && /* @__PURE__ */ _(A, {
					label: d,
					tooltip: !0,
					disabled: P,
					onClick: () => r(1),
					icon: na(ra.first)
				}),
				/* @__PURE__ */ _(A, {
					label: l,
					tooltip: !0,
					disabled: P,
					onClick: () => r(j - 1),
					icon: na(ra.previous)
				}),
				/* @__PURE__ */ _(A, {
					label: u,
					tooltip: !0,
					disabled: F,
					onClick: () => r(j + 1),
					icon: na(ra.next)
				}),
				o && /* @__PURE__ */ _(A, {
					label: f,
					tooltip: !0,
					disabled: F,
					onClick: () => r(k),
					icon: na(ra.last)
				})
			]
		})]
	});
}), aa = {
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
}, oa = new Intl.NumberFormat("pt-BR"), sa = a(function(e, t) {
	let { items: n, value: r, onChange: i, label: a, variant: o = "primary", scrollable: s = !1, keepMounted: c = !1, classNames: d = {}, className: f, ...m } = e, h = u().replace(/:/g, ""), g = p(null), y = n.some((e) => e.content !== void 0), b = o === "primary" && n.some((e) => e.icon);
	l(() => {
		if (!s) return;
		let e = g.current?.querySelector("[aria-selected=\"true\"]");
		typeof e?.scrollIntoView == "function" && e.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		});
	}, [r, s]);
	let x = (e) => {
		if (![
			"ArrowLeft",
			"ArrowRight",
			"Home",
			"End"
		].includes(e.key)) return;
		let t = sr(Array.from(g.current?.querySelectorAll("[role=\"tab\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, e.key);
		t?.dataset.value && (e.preventDefault(), i(t.dataset.value));
	};
	return /* @__PURE__ */ v("div", {
		...m,
		ref: t,
		className: [
			aa.tabs,
			aa[o],
			f
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("div", {
			ref: g,
			role: "tablist",
			"aria-label": a,
			className: [
				aa.tablist,
				s ? aa.scrollable : aa.fixed,
				d.tablist
			].filter(Boolean).join(" "),
			onKeyDown: x,
			children: n.map((e) => {
				let t = e.value === r;
				return /* @__PURE__ */ _("button", {
					type: "button",
					role: "tab",
					id: `${h}-tab-${e.value}`,
					"data-value": e.value,
					"aria-selected": t,
					"aria-controls": e.content === void 0 ? void 0 : `${h}-panel-${e.value}`,
					"aria-disabled": e.disabled || void 0,
					tabIndex: t ? 0 : -1,
					className: [
						aa.tab,
						b ? aa.stacked : void 0,
						d.tab
					].filter(Boolean).join(" "),
					onClick: () => {
						!e.disabled && !t && i(e.value);
					},
					children: /* @__PURE__ */ v("span", {
						className: aa.content,
						children: [e.icon && /* @__PURE__ */ _("span", {
							"aria-hidden": "true",
							className: `material-symbols-rounded ${aa.icon}`,
							children: e.icon
						}), /* @__PURE__ */ v("span", {
							className: aa.labelRow,
							children: [/* @__PURE__ */ _("span", {
								className: aa.label,
								children: e.label
							}), typeof e.count == "number" && /* @__PURE__ */ _("span", {
								className: aa.count,
								children: oa.format(e.count)
							})]
						})]
					})
				}, e.value);
			})
		}), y && n.map((e) => {
			if (e.content === void 0) return null;
			let t = e.value === r;
			return !t && !c ? null : /* @__PURE__ */ _("div", {
				role: "tabpanel",
				id: `${h}-panel-${e.value}`,
				"aria-labelledby": `${h}-tab-${e.value}`,
				tabIndex: 0,
				hidden: !t,
				className: [aa.panel, d.panel].filter(Boolean).join(" "),
				children: e.content
			}, e.value);
		})]
	});
}), ca = {
	task: "pgm-task-Iki39C",
	fixed: "pgm-fixed-JhFabr",
	head: "pgm-head-fQDFux",
	stateIcon: "pgm-stateIcon-555-5C",
	done: "pgm-done-HoF-kY",
	error: "pgm-error-NOea-f",
	running: "pgm-running-UHI2tE",
	spin: "pgm-spin-HdBK8W",
	titles: "pgm-titles-DHeC7W",
	title: "pgm-title-UaFeln",
	summary: "pgm-summary-58EdnN",
	progress: "pgm-progress-dp4JBR",
	items: "pgm-items--RzwPI",
	item: "pgm-item-MpcWX3",
	itemIcon: "pgm-itemIcon-k1Kxqx",
	"item-done": "pgm-item-done--bAHqm",
	"item-error": "pgm-item-error-alcraD",
	itemStatus: "pgm-itemStatus-qazJo9",
	"item-running": "pgm-item-running-NJuC-m",
	itemText: "pgm-itemText-oOUwme",
	itemLabel: "pgm-itemLabel--kxyuB",
	actions: "pgm-actions-2Zfwqj"
}, la = {
	pending: "schedule",
	running: "progress_activity",
	done: "check_circle",
	error: "error"
}, ua = (e, t, n) => {
	let r = [`${e} de ${n} concluídos`];
	return t && r.push(t === 1 ? "1 com erro" : `${t} com erro`), r.join(" · ");
}, da = a(function(e, t) {
	let { title: n, items: r, total: i, completed: a, failed: o, progress: s, supportingText: c, expanded: l, defaultExpanded: u = !1, onExpandedChange: d, onClose: f, onCancel: p, onRetry: h, actions: g, position: y = "fixed", labels: b = {}, className: x, ...S } = e, C = Me(), [w, E] = m(u), D = l ?? w, O = r ?? [], k = i ?? O.length, j = o ?? O.filter((e) => e.status === "error").length, M = a ?? O.filter((e) => e.status === "done").length, N = k > 0 && M + j >= k, P = s ?? (k ? Math.round((M + j) / k * 100) : void 0), F = {
		pending: b.status?.pending ?? "Na fila",
		running: b.status?.running ?? "Em andamento",
		done: b.status?.done ?? "Concluído",
		error: b.status?.error ?? "Com erro"
	}, I = (b.summary ?? ua)(M, j, k), L = N ? j ? "error" : "done" : "running", R = () => {
		l === void 0 && E(!D), d?.(!D);
	};
	return /* @__PURE__ */ v("section", {
		...S,
		ref: t,
		"aria-label": b.region ?? "Progresso da tarefa",
		className: [
			ca.task,
			y === "fixed" ? ca.fixed : void 0,
			ca[L],
			x
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ v("div", {
				className: ca.head,
				children: [
					/* @__PURE__ */ _("span", {
						className: ca.stateIcon,
						"aria-hidden": "true",
						children: /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							children: L === "done" ? "check_circle" : L === "error" ? "error" : "sync"
						})
					}),
					/* @__PURE__ */ v("div", {
						className: ca.titles,
						children: [/* @__PURE__ */ _("span", {
							className: ca.title,
							"aria-live": "polite",
							children: n
						}), /* @__PURE__ */ _("span", {
							className: ca.summary,
							children: c ?? I
						})]
					}),
					O.length > 0 && /* @__PURE__ */ _(A, {
						size: "small",
						"aria-expanded": D,
						"aria-controls": `${C}-items`,
						label: D ? b.collapse ?? "Ocultar itens" : b.expand ?? "Mostrar itens",
						icon: /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							children: D ? "expand_more" : "expand_less"
						}),
						onClick: R
					}),
					f && N && /* @__PURE__ */ _(A, {
						size: "small",
						label: b.close ?? "Fechar",
						icon: /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							children: "close"
						}),
						onClick: f
					})
				]
			}),
			!N && /* @__PURE__ */ _(Ln, {
				className: ca.progress,
				value: P,
				label: typeof n == "string" ? n : I
			}),
			D && O.length > 0 && /* @__PURE__ */ _("ul", {
				id: `${C}-items`,
				className: ca.items,
				children: O.map((e) => /* @__PURE__ */ v("li", {
					className: [ca.item, ca[`item-${e.status}`]].join(" "),
					children: [
						/* @__PURE__ */ _("span", {
							className: ca.itemIcon,
							"aria-hidden": "true",
							children: /* @__PURE__ */ _("span", {
								className: "material-symbols-rounded",
								children: la[e.status]
							})
						}),
						/* @__PURE__ */ v("span", {
							className: ca.itemText,
							children: [/* @__PURE__ */ _("span", {
								className: ca.itemLabel,
								children: e.label
							}), /* @__PURE__ */ _("span", {
								className: ca.itemStatus,
								children: e.status === "error" && e.error ? e.error : F[e.status]
							})]
						}),
						e.status === "error" && h && /* @__PURE__ */ _(A, {
							size: "small",
							label: (b.retry ?? ((e) => `Tentar de novo ${typeof e == "string" ? e : ""}`.trim()))(e.label),
							icon: /* @__PURE__ */ _("span", {
								className: "material-symbols-rounded",
								children: "refresh"
							}),
							onClick: () => h(e)
						})
					]
				}, e.key))
			}),
			(g || p && !N) && /* @__PURE__ */ v("div", {
				className: ca.actions,
				children: [g, p && !N && /* @__PURE__ */ _(T, {
					variant: "text",
					size: "extra-small",
					onClick: p,
					children: b.cancel ?? "Cancelar"
				})]
			})
		]
	});
}), fa = {
	timeline: "pgm-timeline-utrkAh",
	group: "pgm-group-JHYVT5",
	groupLabel: "pgm-groupLabel-npoCMj",
	item: "pgm-item-T5xdQN",
	primary: "pgm-primary-jXnc27",
	success: "pgm-success-OprqzT",
	warning: "pgm-warning-tf2z9E",
	error: "pgm-error-3--zTO",
	dot: "pgm-dot-VTZP3a",
	body: "pgm-body-KpMJ6E",
	head: "pgm-head-3u0Kid",
	title: "pgm-title-DxfAXW",
	time: "pgm-time-bBGzvx",
	supporting: "pgm-supporting-p3tOKX",
	content: "pgm-content-CSC1i5",
	actions: "pgm-actions-YogM7z"
}, pa = a(function(e, t) {
	let { label: n, density: r, className: i, children: a, ...o } = e;
	return /* @__PURE__ */ _("ol", {
		"aria-label": n,
		...o,
		ref: t,
		"data-pgm-density": r === void 0 ? void 0 : String(r),
		className: [fa.timeline, i].filter(Boolean).join(" "),
		children: a
	});
}), ma = a(function(e, t) {
	let { label: n, dateTime: r, headingLevel: i = 3, className: a, children: o, ...s } = e, c = `h${i}`;
	return /* @__PURE__ */ v("li", {
		...s,
		ref: t,
		className: [fa.group, a].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _(c, {
			className: fa.groupLabel,
			children: r ? /* @__PURE__ */ _("time", {
				dateTime: r,
				children: n
			}) : n
		}), /* @__PURE__ */ _("ol", {
			className: fa.timeline,
			children: o
		})]
	});
}), ha = {
	neutral: void 0,
	primary: fa.primary,
	success: fa.success,
	warning: fa.warning,
	error: fa.error
}, ga = a(function(e, t) {
	let { title: n, icon: r = "circle", tone: i = "neutral", supportingText: a, time: o, dateTime: s, actions: c, className: l, children: u, ...d } = e;
	return /* @__PURE__ */ v("li", {
		...d,
		ref: t,
		className: [
			fa.item,
			ha[i],
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("span", {
			className: fa.dot,
			"aria-hidden": "true",
			children: typeof r == "string" ? /* @__PURE__ */ _("span", {
				className: "material-symbols-rounded",
				children: r
			}) : r
		}), /* @__PURE__ */ v("div", {
			className: fa.body,
			children: [
				/* @__PURE__ */ v("div", {
					className: fa.head,
					children: [/* @__PURE__ */ _("span", {
						className: fa.title,
						children: n
					}), o && /* @__PURE__ */ _("span", {
						className: fa.time,
						children: s ? /* @__PURE__ */ _("time", {
							dateTime: s,
							children: o
						}) : o
					})]
				}),
				a && /* @__PURE__ */ _("div", {
					className: fa.supporting,
					children: a
				}),
				u && /* @__PURE__ */ _("div", {
					className: fa.content,
					children: u
				}),
				c && /* @__PURE__ */ _("div", {
					className: fa.actions,
					children: c
				})
			]
		})]
	});
}), _a = {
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
function va(e, t) {
	let [n, r] = m(!1);
	return l(() => {
		if (!e) return;
		let n = t?.current ?? null, i = n ?? window, a = () => r((n ? n.scrollTop : window.scrollY) > 0);
		return a(), i.addEventListener("scroll", a, { passive: !0 }), () => i.removeEventListener("scroll", a);
	}, [e, t]), n;
}
var ya = {
	small: _a.small,
	"center-aligned": _a.centerAligned
}, ba = a(function(e, t) {
	let { variant: n = "small", title: r, leading: i, actions: a, sticky: o = !1, scrolled: s, scrollTarget: c, className: l, children: u, ...d } = e, f = va(s === void 0 && o, c), p = s ?? f;
	return /* @__PURE__ */ v("header", {
		...d,
		ref: t,
		"data-scrolled": p || void 0,
		className: [
			_a.bar,
			ya[n],
			o ? _a.sticky : void 0,
			l
		].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ _("div", {
				className: _a.leading,
				children: i
			}),
			r && /* @__PURE__ */ _("div", {
				className: _a.title,
				children: r
			}),
			u && /* @__PURE__ */ _("div", {
				className: _a.content,
				children: u
			}),
			a && /* @__PURE__ */ _("div", {
				className: _a.actions,
				children: a
			})
		]
	});
});
export { Tn as Accordion, ce as ActionBar, ae as AppShell, se as AppShellMenuButton, pe as Avatar, ge as Badge, lt as BarChart, dt as BarList, ve as BottomSheet, xe as Breadcrumb, T as Button, ze as CATEGORICAL_COLORS, Re as CHART_COLOR_FAMILIES, Te as Callout, ke as Card, je as CardActions, Ae as CardHeader, Le as Carousel, Pe as CarouselItem, $e as ChartLegend, gt as Checkbox, yt as Chip, In as CircularProgress, fn as DatePicker, pn as DateRangePicker, gn as DescriptionList, bn as DetailHeader, Zt as Dialog, mt as DonutChart, Sn as EmptyState, Dn as ExpandableSection, jn as FAB, Un as FileItem, Gn as FileUpload, qn as FormGrid, Jn as FormGridItem, Yn as FormSection, Qn as Icon, A as IconButton, Be as LEGACY_CATEGORICAL_VARIABLES, ut as LineChart, Ln as LinearProgress, tr as List, ir as ListItem, pr as Menu, br as MenuDivider, xr as MenuGroup, gr as MenuItem, yr as MenuLinkItem, Er as MetricCard, ne as NavigationDrawer, W as NavigationDrawerDivider, U as NavigationDrawerItem, re as NavigationDrawerSection, kr as NavigationRail, ia as Pagination, Ar as Pill, Nr as PrintPage, Fr as PrintPageBreak, Pr as PrintSection, zr as Radio, Br as RadioGroup, Jr as RangeField, $r as ReorderableList, ni as RichTooltip, ci as Search, ui as SegmentedButton, _i as Select, bi as SideSheet, Qe as Skeleton, Ci as Snackbar, Ti as SnackbarProvider, ki as SplitButton, Mi as StatusTag, Fi as Stepper, Li as Switch, ea as Table, Wi as TableBody, Ji as TableCell, Yi as TableCheckboxCell, Vi as TableContainer, Gi as TableFooter, Ui as TableHead, qi as TableRow, Hi as TableToolbar, sa as Tabs, da as TaskProgress, Hr as TextField, pa as Timeline, ma as TimelineGroup, ga as TimelineItem, x as Tooltip, ba as TopAppBar, zn as acceptsFile, he as badgeText, qe as categoricalColor, Ye as categoricalFromLegacy, We as chartColor, Ge as chartColors, Ke as chartTheme, Bn as fileIcon, it as formatCompactNumber, Rn as formatFileSize, de as initials, Je as isCategoricalColor, Ir as printOnlyClassName, Lr as screenOnlyClassName, ie as useAppShell, Ei as useSnackbar, Vn as validateFiles };

//# sourceMappingURL=index.js.map