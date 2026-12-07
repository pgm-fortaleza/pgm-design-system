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
function ee(e) {
	I(e) || (typeof e.showModal == "function" ? e.showModal() : e.setAttribute("open", ""));
}
function R(e, t, n = !0) {
	let r = p(null), i = p(!1);
	return l(() => {
		let t = r.current;
		if (!t) return;
		if (e) {
			t.removeAttribute(P), ee(t);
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
function z(e, t, n, r = 64) {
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
var B = {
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
}, te = r({ navigate: () => void 0 }), ne = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M3 18v-2h13v2H3Zm16.6-1L14.6 12l5-5L21 8.4 17.4 12l3.6 3.6-1.4 1.4ZM3 13v-2h10v2H3Zm0-5V6h13v2H3Z" })
}), re = a(function(e, t) {
	let { label: n, variant: r = "standard", open: i = !1, onClose: a = () => void 0, closeLabel: o, headline: s, header: c, footer: l, renderLink: u, className: d, children: p, ...m } = e, h = r === "modal", y = R(h && i, a), b = z("x", -1, a), x = f(() => N(y.ref, t), [y.ref, t]), S = /* @__PURE__ */ v(g, { children: [
		(o || c) && h && /* @__PURE__ */ v("div", {
			className: B.header,
			children: [o && /* @__PURE__ */ _(A, {
				label: o,
				icon: ne,
				onClick: a
			}), c]
		}),
		!h && c && /* @__PURE__ */ _("div", {
			className: B.header,
			children: c
		}),
		/* @__PURE__ */ v("nav", {
			"aria-label": n,
			className: B.nav,
			children: [s && /* @__PURE__ */ _("div", {
				className: B.headline,
				children: s
			}), /* @__PURE__ */ _(te.Provider, {
				value: {
					navigate: h ? a : () => void 0,
					renderLink: u
				},
				children: p
			})]
		}),
		l && /* @__PURE__ */ _("div", {
			className: B.footer,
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
			B.drawer,
			B.modal,
			d
		].filter(Boolean).join(" "),
		...b,
		children: S
	}) : /* @__PURE__ */ _("div", {
		...m,
		ref: t,
		className: [
			B.drawer,
			B.standard,
			d
		].filter(Boolean).join(" "),
		children: S
	});
}), ie = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), V = a(function(e, t) {
	let { href: n, icon: r, active: i = !1, badge: a, renderLink: o, onClick: s, className: l, children: u, ...d } = e, f = c(te);
	return (o ?? f.renderLink ?? ie)({
		...d,
		ref: t,
		href: n,
		"aria-current": i ? "page" : d["aria-current"],
		className: [
			B.item,
			i ? B.active : void 0,
			l
		].filter(Boolean).join(" "),
		onClick: (e) => {
			s?.(e), e.defaultPrevented || f.navigate();
		},
		children: /* @__PURE__ */ v(g, { children: [
			r && /* @__PURE__ */ _("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${B.icon}`,
				children: r
			}),
			/* @__PURE__ */ _("span", {
				className: B.label,
				children: u
			}),
			a != null && /* @__PURE__ */ _("span", {
				className: B.badge,
				children: a
			})
		] })
	});
}), ae = a(function(e, t) {
	let { label: n, className: r, children: i, ...a } = e, o = u();
	return /* @__PURE__ */ v("div", {
		role: "group",
		"aria-labelledby": o,
		...a,
		ref: t,
		className: [B.section, r].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("span", {
			id: o,
			className: B.sectionLabel,
			children: n
		}), i]
	});
});
function H() {
	return /* @__PURE__ */ _("hr", { className: B.divider });
}
var U = {
	shell: "pgm-shell--xp0OC",
	withNavigation: "pgm-withNavigation-zxLKZ9",
	compact: "pgm-compact-YAhTby",
	topBar: "pgm-topBar-iW4BxL",
	navigation: "pgm-navigation-Il8mb5",
	drawer: "pgm-drawer-g7ZcYW",
	content: "pgm-content-6ttS-C",
	skip: "pgm-skip-CEahqQ"
}, W = r({
	inside: !1,
	compact: !1,
	hasNavigation: !1,
	navigationOpen: !1,
	openNavigation: () => void 0,
	closeNavigation: () => void 0,
	toggleNavigation: () => void 0
});
function oe() {
	return c(W);
}
var se = a(function(e, t) {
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
	return /* @__PURE__ */ _(W.Provider, {
		value: P,
		children: /* @__PURE__ */ v("div", {
			...w,
			ref: t,
			className: [
				U.shell,
				E ? U.compact : void 0,
				A ? U.withNavigation : void 0,
				S
			].filter(Boolean).join(" "),
			children: [
				/* @__PURE__ */ _("a", {
					className: U.skip,
					href: `#${j}`,
					children: b
				}),
				n && /* @__PURE__ */ _("div", {
					className: U.topBar,
					children: n
				}),
				A && (E ? /* @__PURE__ */ _(re, {
					variant: "modal",
					label: i,
					open: k,
					onClose: () => N(!1),
					closeLabel: l,
					headline: a,
					header: o,
					footer: c,
					renderLink: d,
					className: U.drawer,
					children: r
				}) : /* @__PURE__ */ _("div", {
					className: U.navigation,
					children: /* @__PURE__ */ _(re, {
						label: i,
						headline: a,
						header: o,
						footer: c,
						renderLink: d,
						className: U.drawer,
						children: r
					})
				})),
				/* @__PURE__ */ _("main", {
					id: j,
					tabIndex: -1,
					className: [U.content, x].filter(Boolean).join(" "),
					children: C
				})
			]
		})
	});
}), ce = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M3 18v-2h18v2H3Zm0-5v-2h18v2H3Zm0-5V6h18v2H3Z" })
}), le = a(function(e, t) {
	let { label: n = "Abrir menu", icon: r = ce, ...i } = e, a = oe();
	return !a.compact || !a.hasNavigation ? null : /* @__PURE__ */ _(A, {
		...i,
		ref: t,
		label: n,
		icon: r,
		"aria-haspopup": "dialog",
		"aria-expanded": a.navigationOpen,
		onClick: a.toggleNavigation
	});
}), G = {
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
}, ue = a(function({ title: e, supportingText: t, actions: n, open: r = !0, position: i = "sticky", bleed: a, label: o = "Ações da seleção", onClear: s, clearLabel: c = "Desmarcar todos", className: l, ...u }, d) {
	let f = oe(), p = a ?? f.inside;
	return r ? /* @__PURE__ */ v("section", {
		...u,
		ref: d,
		"aria-label": o,
		className: [
			G.bar,
			G[i],
			p && i === "sticky" ? G.bleed : void 0,
			f.compact ? G.compact : void 0,
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("div", {
			className: G.summary,
			children: [/* @__PURE__ */ _("div", {
				className: G.title,
				"aria-live": "polite",
				"aria-atomic": "true",
				children: e
			}), (t || s) && /* @__PURE__ */ v("div", {
				className: G.supporting,
				children: [t, s && /* @__PURE__ */ _(T, {
					variant: "text",
					size: "extra-small",
					className: G.clear,
					onClick: s,
					children: c
				})]
			})]
		}), n && /* @__PURE__ */ _("div", {
			className: G.actions,
			children: n
		})]
	}) : null;
}), de = {
	avatar: "pgm-avatar-3xMuZs",
	extraSmall: "pgm-extraSmall-3mdSou",
	small: "pgm-small-7vy-3E",
	medium: "pgm-medium-C-r6w5",
	large: "pgm-large-o6L9Bv",
	image: "pgm-image-ieqGpz",
	icon: "pgm-icon-zRtulx"
}, K = {
	"extra-small": de.extraSmall,
	small: de.small,
	medium: de.medium,
	large: de.large
}, fe = /* @__PURE__ */ new Set([
	"da",
	"das",
	"de",
	"di",
	"do",
	"dos",
	"e"
]);
function q(e) {
	let t = e.trim().split(/\s+/).filter((e) => e && !fe.has(e.toLowerCase()));
	return t.length === 0 ? "" : ((Array.from(t[0])[0] ?? "") + (t.length > 1 ? Array.from(t[t.length - 1])[0] ?? "" : "")).toLocaleUpperCase("pt-BR");
}
var pe = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "1em",
	height: "1em",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M12 12q-1.65 0-2.83-1.18Q8 9.65 8 8t1.17-2.82Q10.35 4 12 4t2.83 1.18Q16 6.35 16 8t-1.17 2.82Q13.65 12 12 12Zm-8 8v-2.8q0-.85.44-1.56.43-.71 1.16-1.09 1.55-.78 3.15-1.16Q10.35 13 12 13t3.25.39q1.6.38 3.15 1.16.73.38 1.16 1.09.44.71.44 1.56V20H4Z" })
}), me = a(function(e, t) {
	let { name: n, src: r, icon: i, size: a = "medium", decorative: o = !1, className: s, ...c } = e, [l, u] = m(null), d = r && l !== r, f = n ? q(n) : "";
	return /* @__PURE__ */ _("span", {
		...c,
		ref: t,
		role: o ? void 0 : "img",
		"aria-label": o ? void 0 : n,
		"aria-hidden": o || void 0,
		className: [
			de.avatar,
			K[a],
			s
		].filter(Boolean).join(" "),
		children: d ? /* @__PURE__ */ _("img", {
			className: de.image,
			src: r,
			alt: "",
			onError: () => u(r)
		}) : f ? /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			children: f
		}) : /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: de.icon,
			children: i ?? pe
		})
	});
}), he = {
	wrapper: "pgm-wrapper-DxhQKO",
	badge: "pgm-badge-RsuMzh",
	small: "pgm-small-s7dJqv",
	large: "pgm-large-GM6ZvE",
	anchored: "pgm-anchored-MJLWE0",
	visuallyHidden: "pgm-visuallyHidden-wEy4em"
};
// src/components/Badge/Badge.tsx
function ge(e, t = 999) {
	return e > t ? `${t}+` : String(e);
}
var _e = a(function(e, t) {
	let { count: n, max: r = 999, dot: i = !1, showZero: a = !1, label: o, className: s, children: c, ...l } = e, u = n !== void 0 && (n > 0 || a), d = u || i && n === void 0, f = !u, p = d ? /* @__PURE__ */ v("span", {
		...l,
		ref: t,
		className: [
			he.badge,
			f ? he.small : he.large,
			c ? he.anchored : void 0,
			s
		].filter(Boolean).join(" "),
		"aria-hidden": !o || void 0,
		children: [u && ge(n, r), o && /* @__PURE__ */ _("span", {
			className: he.visuallyHidden,
			children: o
		})]
	}) : null;
	return c ? /* @__PURE__ */ v("span", {
		className: he.wrapper,
		children: [c, p]
	}) : p;
}), ve = {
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
}, ye = a(function({ open: e, onClose: t, title: n, label: r, dragHandle: i = !0, dismissible: a = !0, className: o, children: s, ...c }, l) {
	let d = u(), p = R(e, t, a), m = f(() => N(p.ref, l), [p.ref, l]), h = z("y", 1, () => a && t(), 80);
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
		className: [ve.sheet, o].filter(Boolean).join(" "),
		children: /* @__PURE__ */ v("div", {
			className: ve.surface,
			children: [
				i && /* @__PURE__ */ _("div", {
					className: ve.handleArea,
					...h,
					children: /* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: ve.handle
					})
				}),
				n && /* @__PURE__ */ _("h2", {
					id: d,
					className: ve.title,
					children: n
				}),
				/* @__PURE__ */ _("div", {
					className: ve.content,
					children: s
				})
			]
		})
	});
}), be = {
	breadcrumb: "pgm-breadcrumb-TVagKd",
	list: "pgm-list-0leIRP",
	item: "pgm-item-ZczhAj",
	link: "pgm-link-nDu8YG",
	text: "pgm-text-ZWlmP6",
	expand: "pgm-expand-G2JuZu",
	current: "pgm-current-EZHvh2",
	separator: "pgm-separator-qrUX-1"
}, xe = (e, t) => /* @__PURE__ */ _("a", { ...t }), Se = a(function(e, t) {
	let { items: n, label: r = "Você está em", maxItems: i, expandLabel: a = "Mostrar o caminho completo", renderLink: o = xe, className: s, ...c } = e, [u, d] = m(!1), f = p(null), h = p(!1);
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
		className: [be.breadcrumb, s].filter(Boolean).join(" "),
		children: /* @__PURE__ */ _("ol", {
			ref: f,
			className: be.list,
			children: g.map((e, t) => {
				let n = t === g.length - 1;
				return /* @__PURE__ */ v("li", {
					className: be.item,
					children: [t > 0 && /* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${be.separator}`,
						children: "chevron_right"
					}), e === null ? /* @__PURE__ */ _("button", {
						type: "button",
						className: be.expand,
						"aria-label": a,
						onClick: () => {
							h.current = !0, d(!0);
						},
						children: "…"
					}) : n || !e.href ? /* @__PURE__ */ _("span", {
						className: n ? be.current : be.text,
						"aria-current": n ? "page" : void 0,
						children: e.label
					}) : o(e, {
						href: e.href,
						className: be.link,
						children: e.label
					})]
				}, t);
			})
		})
	});
}), Ce = {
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
}, we = {
	neutral: "info",
	info: "info",
	success: "check_circle",
	warning: "warning",
	error: "error"
}, Te = {
	neutral: void 0,
	info: Ce.info,
	success: Ce.success,
	warning: Ce.warning,
	error: Ce.error
}, Ee = a(function(e, t) {
	let { tone: n = "neutral", title: r, icon: i, actions: a, live: o = !1, onClose: s, closeLabel: c = "Fechar aviso", className: l, children: u, ...d } = e, f = i === void 0 ? we[n] : i;
	return /* @__PURE__ */ v("div", {
		role: o ? n === "error" || n === "warning" ? "alert" : "status" : void 0,
		...d,
		ref: t,
		className: [
			Ce.callout,
			Te[n],
			l
		].filter(Boolean).join(" "),
		children: [
			f !== !1 && f !== null && /* @__PURE__ */ _("span", {
				className: Ce.icon,
				"aria-hidden": "true",
				children: typeof f == "string" ? /* @__PURE__ */ _("span", {
					className: "material-symbols-rounded",
					children: f
				}) : f
			}),
			/* @__PURE__ */ v("div", {
				className: Ce.body,
				children: [
					r && /* @__PURE__ */ _("div", {
						className: Ce.title,
						children: r
					}),
					u && /* @__PURE__ */ _("div", {
						className: Ce.text,
						children: u
					}),
					a && /* @__PURE__ */ _("div", {
						className: Ce.actions,
						children: a
					})
				]
			}),
			s && /* @__PURE__ */ _(A, {
				className: Ce.close,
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
}), De = {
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
}, Oe = {
	outlined: De.outlined,
	filled: De.filled,
	elevated: De.elevated
}, ke = {
	none: De.flush,
	compact: De.compact,
	normal: void 0
}, Ae = a(function(e, t) {
	let { variant: n = "outlined", padding: r = "normal", selected: i, disabled: a = !1, className: o, children: s, ...c } = e, l = "href" in c && c.href !== void 0 ? "link" : "onClick" in c && c.onClick ? "button" : null, u = [
		De.card,
		Oe[n],
		ke[r],
		l ? De.interactive : void 0,
		i ? De.selected : void 0,
		a ? De.disabled : void 0,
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
}), je = a(function(e, t) {
	let { title: n, subtitle: r, icon: i, actions: a, headingLevel: o = 3, className: s, ...c } = e, l = `h${o}`;
	return /* @__PURE__ */ v("div", {
		...c,
		ref: t,
		className: [De.header, s].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ _("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${De.headerIcon}`,
				children: i
			}),
			/* @__PURE__ */ v("div", {
				className: De.headerText,
				children: [/* @__PURE__ */ _(l, {
					className: De.title,
					children: n
				}), r && /* @__PURE__ */ _("p", {
					className: De.subtitle,
					children: r
				})]
			}),
			a && /* @__PURE__ */ _("div", {
				className: De.headerActions,
				children: a
			})
		]
	});
}), Me = a(function(e, t) {
	let { align: n = "end", className: r, ...i } = e;
	return /* @__PURE__ */ _("div", {
		...i,
		ref: t,
		"data-align": n,
		className: [De.actions, r].filter(Boolean).join(" ")
	});
});
// src/components/internal/useStableId.ts
function Ne(e) {
	let t = u().replace(/:/g, "");
	return e ?? `pgm-${t}`;
}
var Pe = {
	carousel: "pgm-carousel-OzYspo",
	track: "pgm-track-5PA8hW",
	item: "pgm-item-AWH0pm",
	controls: "pgm-controls-hrRvl9",
	indicator: "pgm-indicator-pFN5GK",
	dot: "pgm-dot-vEB56M",
	dotActive: "pgm-dotActive-OSSUg2"
}, Fe = a(function(e, t) {
	let { className: n, children: r, ...i } = e;
	return /* @__PURE__ */ _("div", {
		role: "group",
		"aria-roledescription": "slide",
		...i,
		ref: t,
		className: [Pe.item, n].filter(Boolean).join(" "),
		children: r
	});
}), Ie = (e, t) => `${e} de ${t}`, Le = (e, t) => `Ir para ${e} de ${t}`, Re = a(function(t, r) {
	let { label: i, children: a, itemWidth: c = "100%", gap: u = "var(--pgm-sys-space-100)", index: d, onIndexChange: f, showControls: h = !0, showIndicator: g = !0, previousLabel: y = "Anterior", nextLabel: b = "Próximo", formatSlideLabel: x = Ie, formatIndicatorLabel: S = Le, className: C, style: w, onKeyDown: T, ...E } = t, D = Ne(), O = p(null), k = e.toArray(a).filter(o), j = k.length, [M, N] = m(0), P = Math.min(Math.max(0, d ?? M), Math.max(0, j - 1)), F = p(!1), I = s((e, t = !0) => {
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
	let ee = () => {
		let e = O.current;
		if (!e || F.current) return;
		let t = Array.from(e.children), n = 0, r = Infinity;
		t.forEach((t, i) => {
			let a = Math.abs(t.offsetLeft - e.offsetLeft - e.scrollLeft);
			a < r && (r = a, n = i);
		}), n !== P && (d === void 0 && N(n), f?.(n));
	}, R = (e) => {
		T?.(e), e.defaultPrevented || (e.key === "ArrowRight" ? (e.preventDefault(), L(P + 1)) : e.key === "ArrowLeft" && (e.preventDefault(), L(P - 1)));
	}, z = {
		...w,
		"--pgm-carousel-item-width": c,
		"--pgm-carousel-gap": u
	};
	return /* @__PURE__ */ v("section", {
		...E,
		ref: r,
		"aria-roledescription": "carousel",
		"aria-label": i,
		style: z,
		className: [Pe.carousel, C].filter(Boolean).join(" "),
		onKeyDown: R,
		children: [/* @__PURE__ */ _("div", {
			ref: O,
			id: `${D}-track`,
			className: Pe.track,
			tabIndex: 0,
			"aria-live": "polite",
			onScroll: ee,
			children: k.map((e, t) => n(e, {
				key: e.key ?? t,
				"aria-label": e.props["aria-label"] ?? x(t + 1, j),
				"aria-hidden": t !== P || void 0
			}))
		}), j > 1 && (h || g) && /* @__PURE__ */ v("div", {
			className: Pe.controls,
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
					className: Pe.indicator,
					children: k.map((e, t) => /* @__PURE__ */ _("button", {
						type: "button",
						className: [Pe.dot, t === P ? Pe.dotActive : void 0].filter(Boolean).join(" "),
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
}), ze = [
	"blue",
	"orange",
	"teal",
	"pink",
	"green",
	"purple",
	"yellow",
	"red",
	"gray"
], Be = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
], Ve = [
	"primary5",
	"extra2",
	"success5",
	"warning5",
	"extra4",
	"danger4",
	"extra6",
	"extra8",
	"neutral5"
], He = (e) => `--pgm-sys-color-${e}`;
function Ue(e, t) {
	if (!t || typeof window > "u" || typeof getComputedStyle != "function") return `var(${e})`;
	let n = t === !0 ? document.documentElement : t;
	return getComputedStyle(n).getPropertyValue(e).trim() || `var(${e})`;
}
function We(e, t) {
	return t === "solid" ? `chart-${e}` : t === "container" ? `chart-${e}-container` : t === "on-solid" ? `chart-on-${e}` : `chart-on-${e}-container`;
}
function Ge(e, t = {}) {
	return Ue(He(We(e, t.variant ?? "solid")), t.resolve);
}
function Ke(e = ze.length, t = {}) {
	let n = t.families?.length ? t.families : ze;
	return Array.from({ length: Math.max(0, e) }, (e, r) => Ge(n[r % n.length], t));
}
function qe(e = {}) {
	let { resolve: t } = e, n = t && typeof window < "u" ? Ue("--pgm-sys-typescale-body-small-font", t) : "var(--pgm-sys-typescale-body-small-font)";
	return {
		text: Ue(He("on-surface"), t),
		mutedText: Ue(He("on-surface-variant"), t),
		axis: Ue(He("outline"), t),
		grid: Ue(He("outline-variant"), t),
		surface: Ue(He("surface-container-lowest"), t),
		tooltipBackground: Ue(He("inverse-surface"), t),
		tooltipText: Ue(He("inverse-on-surface"), t),
		primary: Ue(He("primary"), t),
		font: n
	};
}
function Je(e, t = {}) {
	let n = `categorical-${e}`;
	return {
		number: e,
		token: n,
		color: Ue(He(n), t.resolve),
		onColor: Ue(He(`on-${n}`), t.resolve),
		container: Ue(He(`${n}-container`), t.resolve),
		onContainer: Ue(He(`on-${n}-container`), t.resolve)
	};
}
function Ye(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= 9;
}
function Xe(e) {
	if (!e) return null;
	let t = e.trim(), n = t.match(/categorical-([1-9])\b/);
	if (n) return Number(n[1]);
	let r = t.replace(/^var\(\s*--/, "").replace(/\s*\)$/, "").replace(/^--/, ""), i = Ve.indexOf(r);
	return i === -1 ? null : i + 1;
}
var Ze = {
	root: "pgm-root-mY3qkL",
	error: "pgm-error-E-bmDc",
	control: "pgm-control-PxoNk8",
	input: "pgm-input-2kt-hM",
	disabled: "pgm-disabled-x7-egG",
	mark: "pgm-mark-MRzLEs",
	check: "pgm-check-4HYWnN",
	dash: "pgm-dash-5Dkdla",
	label: "pgm-label-cwRtIX"
}, Qe = a(function(e, t) {
	let { id: n, label: r, indeterminate: i = !1, error: a = !1, disabled: o, className: s, style: c, ...l } = e, u = Ne(n), f = p(null);
	return d(() => {
		f.current && (f.current.indeterminate = i);
	}, [i]), /* @__PURE__ */ v("label", {
		htmlFor: u,
		style: c,
		className: [
			Ze.root,
			a ? Ze.error : void 0,
			o ? Ze.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("span", {
			className: Ze.control,
			children: [/* @__PURE__ */ _("input", {
				...l,
				ref: N(t, f),
				id: u,
				type: "checkbox",
				disabled: o,
				"aria-invalid": a || void 0,
				className: Ze.input
			}), /* @__PURE__ */ v("svg", {
				className: Ze.mark,
				viewBox: "0 0 18 18",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ _("path", {
					className: Ze.check,
					d: "M7.1 12.6 3.5 9l1.3-1.3 2.3 2.3 6.1-6.1 1.3 1.3Z"
				}), /* @__PURE__ */ _("rect", {
					className: Ze.dash,
					x: "4",
					y: "8",
					width: "10",
					height: "2"
				})]
			})]
		}), r && /* @__PURE__ */ _("span", {
			className: Ze.label,
			children: r
		})]
	});
}), $e = {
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
}, et = (e, t) => /* @__PURE__ */ _("span", {
	"aria-hidden": "true",
	className: `material-symbols-rounded ${$e.icon} ${t}`,
	children: e
}), tt = a(function(e, t) {
	let { variant: n = "assist", icon: r, selected: i = !1, onSelectedChange: a, menu: o = !1, elevated: s = !1, onRemove: c, removeLabel: l, color: u, disabled: d = !1, type: f = "button", onClick: p, className: m, style: h, children: g, ...y } = e, b = n === "filter", x = n === "input", S = b && i ? "check" : r, C = u !== void 0 && !S, w = u === void 0 ? h : {
		...h,
		"--_cat": `var(--pgm-sys-color-categorical-${u})`,
		"--_cat-container": `var(--pgm-sys-color-categorical-${u}-container)`,
		"--_on-cat-container": `var(--pgm-sys-color-on-categorical-${u}-container)`
	}, T = C ? /* @__PURE__ */ _("span", {
		"aria-hidden": "true",
		className: $e.dot
	}) : null, E = [
		$e.chip,
		$e[n],
		i ? $e.selected : void 0,
		s ? $e.elevated : void 0,
		S || C ? $e.withLeading : void 0,
		u === void 0 ? void 0 : $e.categorical,
		o || x && c ? $e.withTrailing : void 0,
		d ? $e.disabled : void 0,
		m
	].filter(Boolean).join(" ");
	return x ? /* @__PURE__ */ v("span", {
		className: E,
		style: w,
		children: [
			S && et(S, $e.leading),
			T,
			/* @__PURE__ */ _("button", {
				...y,
				ref: t,
				type: f,
				disabled: d,
				className: $e.action,
				onClick: p,
				onKeyDown: (e) => {
					y.onKeyDown?.(e), c && !e.defaultPrevented && (e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: g
			}),
			c && /* @__PURE__ */ _("button", {
				type: "button",
				disabled: d,
				className: $e.remove,
				"aria-label": l ?? (typeof g == "string" ? `Remover ${g}` : "Remover"),
				onClick: c,
				onKeyDown: (e) => {
					(e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: et("close", $e.trailing)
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
			S && et(S, $e.leading),
			T,
			/* @__PURE__ */ _("span", {
				className: $e.label,
				children: g
			}),
			o && et("arrow_drop_down", $e.trailing)
		]
	});
}), J = {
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
function nt(e) {
	let { id: t, label: n, required: r = !1, disabled: i = !1, error: a = !1, supportingText: o, leadingIcon: s, trailingIcon: c, trailing: l, prefix: u, suffix: d, placeholder: f, multiline: m = !1, floating: h = !1, focused: g = !1, counter: y, density: b, className: x, style: S, containerClassName: C, bodyClassName: w, containerRef: T, children: E } = e, D = p(null), O = typeof a == "string" && a ? a : o, k = O || y !== void 0 ? `${t}-supporting` : void 0, A = !!a, j = A && !c && !l;
	return /* @__PURE__ */ v("div", {
		"data-pgm-density": b,
		style: S,
		className: [
			J.field,
			A ? J.error : void 0,
			i ? J.disabled : void 0,
			m ? J.multiline : void 0,
			h ? J.floating : void 0,
			g ? J.focused : void 0,
			s ? J.withLeading : void 0,
			c || l || j ? J.withTrailing : void 0,
			x
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("div", {
			ref: (e) => {
				D.current = e, T?.(e);
			},
			className: [J.container, C].filter(Boolean).join(" "),
			onMouseDown: (e) => {
				let t = e.target;
				i || t.closest("input, textarea, button, a, [role='combobox'], [tabindex]") || (e.preventDefault(), D.current?.querySelector(`.${J.control}`)?.focus());
			},
			children: [
				s && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${J.icon}`,
					children: s
				}),
				/* @__PURE__ */ v("div", {
					className: [J.body, w].filter(Boolean).join(" "),
					children: [
						u && /* @__PURE__ */ _("span", {
							className: J.affix,
							children: u
						}),
						E({
							id: t,
							className: J.control,
							placeholder: f || " ",
							"aria-describedby": k,
							"aria-invalid": A || void 0
						}),
						d && /* @__PURE__ */ _("span", {
							className: J.affix,
							children: d
						})
					]
				}),
				l,
				(c || j) && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${J.icon} ${j ? J.errorIcon : ""}`,
					children: c ?? "error"
				}),
				/* @__PURE__ */ v("label", {
					id: `${t}-label`,
					htmlFor: t,
					className: J.label,
					children: [n, r && /* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: J.required,
						children: " *"
					})]
				}),
				/* @__PURE__ */ _("fieldset", {
					"aria-hidden": "true",
					className: J.outline,
					children: /* @__PURE__ */ _("legend", {
						className: J.legend,
						children: /* @__PURE__ */ v("span", { children: [n, r ? " *" : ""] })
					})
				})
			]
		}), k && /* @__PURE__ */ v("div", {
			id: k,
			className: J.supporting,
			children: [/* @__PURE__ */ _("span", { children: O }), y !== void 0 && /* @__PURE__ */ _("span", {
				className: J.counter,
				children: y
			})]
		})]
	});
}
// src/components/DatePicker/dates.ts
var rt = (e, t = 2) => String(e).padStart(t, "0");
function it({ year: e, month: t, day: n }) {
	return `${rt(e, 4)}-${rt(t + 1)}-${rt(n)}`;
}
function at(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})/.exec(e ?? "");
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]) - 1, i = Number(t[3]), a = new Date(n, r, i, 12);
	return a.getFullYear() !== n || a.getMonth() !== r || a.getDate() !== i ? null : {
		year: n,
		month: r,
		day: i
	};
}
function ot(e, t) {
	let n = new Date(e.year, e.month, e.day + t, 12);
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: n.getDate()
	};
}
function st(e, t) {
	let n = new Date(e.year, e.month + t, 1, 12), r = ct(n.getFullYear(), n.getMonth());
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: Math.min(e.day, r)
	};
}
function ct(e, t) {
	return new Date(e, t + 1, 0, 12).getDate();
}
function lt(e) {
	return new Date(e.year, e.month, e.day, 12).getDay();
}
function ut() {
	let e = /* @__PURE__ */ new Date();
	return {
		year: e.getFullYear(),
		month: e.getMonth(),
		day: e.getDate()
	};
}
function dt(e, t) {
	let n = at(e);
	return !n || t.min && e < t.min.slice(0, 10) || t.max && e > t.max.slice(0, 10) || t.disabledWeekdays?.includes(lt(n)) || t.disabledDates?.includes(e) ? !0 : !!t.isDateDisabled?.(e);
}
function ft(e, t) {
	let n = lt({
		year: e,
		month: t,
		day: 1
	}), r = ct(e, t), i = Array.from({ length: n }, () => null);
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
function pt(e) {
	return e.replace(/\D/g, "");
}
function mt(e, t = !1) {
	let n = pt(e).slice(0, t ? 12 : 8), r = n.slice(0, 2);
	return n.length > 2 && (r += `/${n.slice(2, 4)}`), n.length > 4 && (r += `/${n.slice(4, 8)}`), t && n.length > 8 && (r += ` ${n.slice(8, 10)}`), t && n.length > 10 && (r += `:${n.slice(10, 12)}`), r;
}
function ht(e, t = !1) {
	let n = t ? 12 : 8, r = pt(e).slice(0, n * 2), i = mt(r.slice(0, n), t);
	return r.length > n ? `${i} – ${mt(r.slice(n), t)}` : i;
}
function gt(e, t = !1) {
	let n = pt(e);
	if (n.length !== (t ? 12 : 8)) return null;
	let r = `${n.slice(4, 8)}-${n.slice(2, 4)}-${n.slice(0, 2)}`;
	if (!at(r)) return null;
	if (!t) return r;
	let i = Number(n.slice(8, 10)), a = Number(n.slice(10, 12));
	return i > 23 || a > 59 ? null : `${r}T${n.slice(8, 10)}:${n.slice(10, 12)}`;
}
function _t(e) {
	let t = at(e);
	if (!t || !e) return "";
	let n = `${rt(t.day)}/${rt(t.month + 1)}/${rt(t.year, 4)}`, r = /T(\d{2}):(\d{2})/.exec(e);
	return r ? `${n} ${r[1]}:${r[2]}` : n;
}
function vt(e) {
	let t = /T(\d{2}):(\d{2})/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
function yt(e, t, n) {
	return `${e.slice(0, 10)}T${rt(t)}:${rt(n)}`;
}
function bt(e, t) {
	let n = e.slice(11, 16);
	return !(t.minTime && n < t.minTime || t.maxTime && n > t.maxTime || t.min && t.min.length > 10 && e < t.min || t.max && t.max.length > 10 && e > t.max);
}
function xt(e, t) {
	let n = at(e), r = at(t);
	if (!n || !r) return 0;
	let i = new Date(r.year, r.month, r.day, 12).getTime() - new Date(n.year, n.month, n.day, 12).getTime();
	return Math.round(i / 864e5);
}
var St = new Intl.DateTimeFormat("pt-BR", {
	month: "long",
	year: "numeric"
}), Ct = new Intl.DateTimeFormat("pt-BR", {
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric"
});
function wt(e, t) {
	let n = St.format(new Date(e, t, 1, 12));
	return n.charAt(0).toUpperCase() + n.slice(1);
}
function Tt(e) {
	return Ct.format(new Date(e.year, e.month, e.day, 12));
}
var Et = [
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
], Y = {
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
}, Dt = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
});
function Ot(e) {
	let { rules: t, selected: n, rangeStart: r, rangeEnd: i, initial: a, autoFocus: o = !1, label: s, onSelect: c } = e, u = ut(), f = it(u), h = at(a) ?? at(n) ?? at(r) ?? kt(u, t), [g, y] = m(h), [b, x] = m("days"), S = p(null), C = p(null), w = p(o);
	l(() => {
		w.current && b === "days" && S.current?.querySelector(`[data-date="${it(g)}"]`)?.focus();
	}, [g, b]), d(() => {
		if (b !== "years") return;
		let e = C.current?.querySelector(`[data-year="${g.year}"]`);
		e?.focus(), typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "center" });
	}, [b, g.year]);
	let T = at(t.min), E = at(t.max), D = T?.year ?? u.year - 100, O = E?.year ?? u.year + 20, k = T !== null && (g.year < T.year || g.year === T.year && g.month <= T.month), j = E !== null && (g.year > E.year || g.year === E.year && g.month >= E.month), M = (e) => {
		w.current = !0, y(e);
	}, N = (e) => {
		let n = {
			ArrowLeft: () => ot(g, -1),
			ArrowRight: () => ot(g, 1),
			ArrowUp: () => ot(g, -7),
			ArrowDown: () => ot(g, 7),
			Home: () => ot(g, -lt(g)),
			End: () => ot(g, 6 - lt(g)),
			PageUp: () => st(g, e.shiftKey ? -12 : -1),
			PageDown: () => st(g, e.shiftKey ? 12 : 1)
		};
		if (n[e.key]) e.preventDefault(), M(n[e.key]());
		else if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			let n = it(g);
			dt(n, t) || c(n);
		}
	}, P = (e) => !!(r && i && e > r && e < i);
	return /* @__PURE__ */ v("div", {
		className: Y.calendar,
		children: [/* @__PURE__ */ v("div", {
			className: Y.header,
			children: [/* @__PURE__ */ v("button", {
				type: "button",
				className: Y.period,
				"aria-label": b === "days" ? `${wt(g.year, g.month)}, escolher ano` : "Voltar para os dias",
				onClick: () => x((e) => e === "days" ? "years" : "days"),
				children: [wt(g.year, g.month), /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Y.periodIcon}`,
					children: b === "days" ? "arrow_drop_down" : "arrow_drop_up"
				})]
			}), b === "days" && /* @__PURE__ */ v("span", {
				className: Y.nav,
				children: [/* @__PURE__ */ _(A, {
					label: "Mês anterior",
					icon: Dt("chevron_left"),
					disabled: k,
					onClick: () => M(st(g, -1))
				}), /* @__PURE__ */ _(A, {
					label: "Próximo mês",
					icon: Dt("chevron_right"),
					disabled: j,
					onClick: () => M(st(g, 1))
				})]
			})]
		}), b === "years" ? /* @__PURE__ */ _("div", {
			ref: C,
			className: Y.years,
			role: "group",
			"aria-label": "Anos",
			children: Array.from({ length: O - D + 1 }, (e, t) => D + t).map((e) => /* @__PURE__ */ _("button", {
				type: "button",
				"data-year": e,
				"aria-pressed": e === g.year,
				className: [Y.year, e === u.year ? Y.current : void 0].filter(Boolean).join(" "),
				onClick: () => {
					w.current = !0, y(kt({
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
			"aria-label": `${s}, ${wt(g.year, g.month)}`,
			className: Y.grid,
			onKeyDown: N,
			children: [/* @__PURE__ */ _("thead", { children: /* @__PURE__ */ _("tr", { children: Et.map((e) => /* @__PURE__ */ _("th", {
				scope: "col",
				abbr: e.long,
				className: Y.weekday,
				children: e.short
			}, e.long)) }) }), /* @__PURE__ */ _("tbody", { children: ft(g.year, g.month).map((e, a) => /* @__PURE__ */ _("tr", { children: e.map((e, a) => {
				if (!e) return /* @__PURE__ */ _("td", { className: Y.empty }, a);
				let o = it(e), s = dt(o, t), l = o === n || o === r || o === i, u = o === it(g);
				return /* @__PURE__ */ _("td", {
					role: "gridcell",
					"data-date": o,
					tabIndex: u ? 0 : -1,
					"aria-selected": l,
					"aria-disabled": s || void 0,
					"aria-current": o === f ? "date" : void 0,
					"aria-label": Tt(e),
					className: [
						Y.day,
						l ? Y.selected : void 0,
						o === f ? Y.today : void 0,
						P(o) ? Y.inRange : void 0,
						o === r && i ? Y.rangeStart : void 0,
						o === i && r ? Y.rangeEnd : void 0
					].filter(Boolean).join(" "),
					onClick: () => {
						M(e), s || c(o);
					},
					children: /* @__PURE__ */ _("span", {
						className: Y.dayLabel,
						children: e.day
					})
				}, o);
			}) }, a)) })]
		})]
	});
}
function kt(e, t) {
	let n = it(e);
	return t.min && n < t.min.slice(0, 10) ? at(t.min) ?? e : t.max && n > t.max.slice(0, 10) ? at(t.max) ?? e : e;
}
var At = {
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
}, jt = {
	small: At.small,
	medium: At.medium,
	large: At.large,
	fullscreen: At.fullscreen
}, Mt = a(function({ open: e, onClose: t, title: n, icon: r, closeLabel: i, actions: a, headerActions: o, size: s = "medium", dismissible: c = !0, className: d, classNames: m = {}, children: h, ...g }, y) {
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
		if (!t || (e ? ee(t) : L(t), !e)) return;
		let { overflow: n } = document.body.style;
		return document.body.style.overflow = "hidden", () => {
			document.body.style.overflow = n;
		};
	}, [e]), /* @__PURE__ */ _("dialog", {
		...g,
		ref: x,
		className: [
			At.dialog,
			jt[s],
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
			className: [At.surface, m.surface].filter(Boolean).join(" "),
			children: [
				(n || i || o) && /* @__PURE__ */ v("div", {
					className: [At.header, m.header].filter(Boolean).join(" "),
					children: [
						w && T,
						r && /* @__PURE__ */ _("span", {
							className: At.icon,
							"aria-hidden": "true",
							children: r
						}),
						n && /* @__PURE__ */ _("h2", {
							id: C,
							className: [At.title, m.title].filter(Boolean).join(" "),
							children: n
						}),
						o,
						!w && T
					]
				}),
				/* @__PURE__ */ _("div", {
					className: [At.content, m.content].filter(Boolean).join(" "),
					children: h
				}),
				a && /* @__PURE__ */ _("div", {
					className: [At.actions, m.actions].filter(Boolean).join(" "),
					children: a
				})
			]
		})
	});
}), Nt = { popover: "pgm-popover-Ok1tfm" }, Pt = 8;
function Ft(e) {
	try {
		return e.matches(":popover-open");
	} catch {
		return !1;
	}
}
function It(e) {
	let { open: t, anchor: n, onOutside: r, placement: i = "bottom-start", offset: a = 4, matchWidth: o = !1 } = e, c = p(null), u = p(r);
	u.current = r;
	let f = s(() => {
		let e = c.current, t = n.current;
		if (!e || !t) return;
		let r = t.getBoundingClientRect();
		o && (e.style.minWidth = `${r.width}px`), o === "exact" && (e.style.width = `${r.width}px`), e.style.top = "0px", e.style.left = "0px";
		let s = e.offsetWidth, l = e.offsetHeight, [u, d] = i.split("-"), f = r.bottom + a, p = r.top - a - l, m = f + l <= window.innerHeight - Pt, h = p >= Pt, g = u === "bottom" ? m || !h ? f : p : h || !m ? p : f;
		g = Math.max(Pt, Math.min(g, window.innerHeight - l - Pt));
		let _ = d === "start" ? r.left : r.right - s;
		_ = Math.max(Pt, Math.min(_, window.innerWidth - s - Pt)), e.style.top = `${g}px`, e.style.left = `${_}px`;
	}, [
		n,
		i,
		a,
		o
	]);
	return d(() => {
		let e = c.current;
		if (e && t) return typeof e.showPopover == "function" && (e.hasAttribute("popover") || e.setAttribute("popover", "manual"), Ft(e) || e.showPopover()), f(), () => {
			typeof e.hidePopover == "function" && Ft(e) && e.hidePopover();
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
function Lt() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches;
}
function Rt(e) {
	return e.open ? e.modal ? /* @__PURE__ */ _(Mt, {
		open: !0,
		title: e.title,
		onClose: () => e.onClose(!0),
		actions: e.actions,
		size: "small",
		children: /* @__PURE__ */ _("div", {
			className: Y.modalBody,
			children: e.children
		})
	}) : /* @__PURE__ */ _(zt, { ...e }) : null;
}
function zt({ open: e, anchor: t, title: n, onClose: r, actions: i, children: a }) {
	let { ref: o } = It({
		open: e,
		anchor: t,
		onOutside: () => r(!1)
	});
	return /* @__PURE__ */ v("div", {
		ref: o,
		role: "dialog",
		"aria-label": n,
		className: `${Nt.popover} ${Y.surface}`,
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), r(!0));
		},
		children: [a, i && /* @__PURE__ */ _("div", {
			className: Y.actions,
			children: i
		})]
	});
}
// src/components/DatePicker/TimeInput.tsx
var Bt = (e) => String(e).padStart(2, "0"), Vt = a(function(e, t) {
	let { value: n, onChange: r, minuteStep: i = 1, error: a, label: o = "Horário" } = e, s = Ne(), [c, l] = m(null), [u, d] = m(null), f = (e, t) => {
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
		className: Y.time,
		role: "group",
		"aria-labelledby": `${s}-label`,
		"aria-describedby": a ? `${s}-error` : void 0,
		children: [
			/* @__PURE__ */ _("span", {
				id: `${s}-label`,
				className: Y.timeLabel,
				children: o
			}),
			/* @__PURE__ */ v("div", {
				className: Y.timeFields,
				children: [
					/* @__PURE__ */ v("label", {
						className: Y.timePart,
						children: [/* @__PURE__ */ _("input", {
							ref: t,
							className: Y.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Hora",
							value: c ?? Bt(n.hours),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								l(e.target.value), e.target.value.length === 2 && h("hours", e.target.value);
							},
							onBlur: (e) => {
								h("hours", e.target.value), l(null);
							},
							onKeyDown: p("hours")
						}), /* @__PURE__ */ _("span", {
							className: Y.timeHint,
							children: "Hora"
						})]
					}),
					/* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: Y.timeSeparator,
						children: ":"
					}),
					/* @__PURE__ */ v("label", {
						className: Y.timePart,
						children: [/* @__PURE__ */ _("input", {
							className: Y.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Minuto",
							value: u ?? Bt(n.minutes),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								d(e.target.value), e.target.value.length === 2 && h("minutes", e.target.value);
							},
							onBlur: (e) => {
								h("minutes", e.target.value), d(null);
							},
							onKeyDown: p("minutes")
						}), /* @__PURE__ */ _("span", {
							className: Y.timeHint,
							children: "Minuto"
						})]
					})
				]
			}),
			a && /* @__PURE__ */ _("span", {
				id: `${s}-error`,
				className: Y.timeError,
				role: "alert",
				children: a
			})
		]
	});
}), Ht = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
});
function Ut(e) {
	return {
		min: e.min,
		max: e.max,
		disabledWeekdays: e.disabledWeekdays,
		disabledDates: e.disabledDates,
		isDateDisabled: e.isDateDisabled
	};
}
function Wt(e, t, n, r) {
	return typeof e == "string" && e ? e : t === "invalid" ? n : t === "unavailable" ? r : e;
}
function Gt(e) {
	let t = /^(\d{2}):(\d{2})$/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
var Kt = a(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: o, withTime: s = !1, minuteStep: c = 1, minTime: u, maxTime: d, required: f, disabled: h, readOnly: y, error: b, supportingText: x, placeholder: S, density: C, className: w, invalidText: E = s ? "Data e hora inválidas" : "Data inválida", unavailableText: D = "Data indisponível", unavailableTimeText: O = "Horário indisponível", openLabel: k = "Abrir calendário", onBlur: j, onKeyDown: M, style: P, min: F, max: I, disabledWeekdays: L, disabledDates: ee, isDateDisabled: R, ...z } = e, B = Ut(e), te = Ne(r), ne = p(null), re = p(null), ie = p(null), V = p(a), [ae, H] = m(() => _t(a)), [U, W] = m(null), [oe, se] = m(!1), [ce, le] = m(!1), [G, ue] = m(null), [de, K] = m({
		hours: 0,
		minutes: 0
	}), [fe, q] = m();
	l(() => {
		a !== V.current && (V.current = a, H(_t(a)), W(null));
	}, [a]);
	let pe = (e) => {
		e !== V.current && (V.current = e, o(e));
	}, me = (t) => !dt(t.slice(0, 10), B) && (!s || bt(t, {
		min: e.min,
		max: e.max,
		minTime: u,
		maxTime: d
	})), he = (e) => {
		pe(e), H(_t(e)), W(null);
	}, ge = (e) => {
		let t = mt(e.target.value, s);
		if (H(t), pt(t).length < (s ? 12 : 8)) {
			W(null), pe(null);
			return;
		}
		let n = gt(t, s);
		n ? me(n) ? (W(null), pe(n)) : (W("unavailable"), pe(null)) : (W("invalid"), pe(null));
	}, _e = (e) => {
		let t = pt(ae).length;
		t > 0 && t < (s ? 12 : 8) && W("invalid"), j?.(e);
	}, ve = () => {
		h || y || (ue(a?.slice(0, 10) ?? null), K(vt(a) ?? Gt(u) ?? {
			hours: 0,
			minutes: 0
		}), q(void 0), le(Lt()), se(!0));
	}, ye = (e) => {
		se(!1), e && ne.current?.focus();
	}, be = (e) => {
		s ? (ue(e), q(void 0), requestAnimationFrame(() => ie.current?.focus())) : (he(e), ye(!0));
	}, xe = () => {
		if (!G) return;
		let e = yt(G, de.hours, de.minutes);
		me(e) ? (he(e), ye(!0)) : q(O);
	}, Se = (e) => {
		e.altKey && e.key === "ArrowDown" && (e.preventDefault(), ve());
	};
	return /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ _(nt, {
			id: te,
			label: n,
			required: f,
			disabled: h,
			error: Wt(b, U, E, D),
			supportingText: x,
			placeholder: S ?? (s ? "dd/mm/aaaa hh:mm" : "dd/mm/aaaa"),
			density: C,
			className: w,
			style: P,
			focused: oe,
			containerRef: (e) => {
				re.current = e;
			},
			trailing: /* @__PURE__ */ _(A, {
				label: k,
				icon: Ht(s ? "event_upcoming" : "calendar_today"),
				disabled: h || y,
				"aria-haspopup": "dialog",
				"aria-expanded": oe,
				onClick: ve
			}),
			children: (e) => /* @__PURE__ */ _("input", {
				...z,
				...e,
				ref: N(t, ne),
				inputMode: "numeric",
				autoComplete: "off",
				value: ae,
				required: f,
				disabled: h,
				readOnly: y,
				onChange: ge,
				onBlur: _e,
				onKeyDown: (e) => {
					M?.(e), e.defaultPrevented || Se(e);
				}
			})
		}),
		i && /* @__PURE__ */ _("input", {
			type: "hidden",
			name: i,
			value: a ?? ""
		}),
		/* @__PURE__ */ v(Rt, {
			open: oe,
			modal: ce,
			anchor: re,
			title: s ? "Escolher data e hora" : "Escolher data",
			onClose: ye,
			actions: s ? /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _(T, {
				variant: "text",
				onClick: () => ye(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ _(T, {
				variant: "text",
				disabled: !G,
				onClick: xe,
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ _(Ot, {
				rules: B,
				label: s ? "Data" : "Calendário",
				selected: G,
				autoFocus: !0,
				onSelect: be
			}), s && /* @__PURE__ */ _(Vt, {
				ref: ie,
				value: de,
				minuteStep: c,
				error: fe,
				onChange: (e) => {
					K(e), q(void 0);
				}
			})]
		})
	] });
}), qt = a(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: o, minDays: s, maxDays: c, withTime: u = !1, minuteStep: d = 1, defaultStartTime: f = "00:00", defaultEndTime: h = "23:59", startTimeLabel: y = "Horário de início", endTimeLabel: b = "Horário do fim", required: x, disabled: S, readOnly: C, error: w, supportingText: E, placeholder: D, density: O, className: k, invalidText: j = "Período inválido", unavailableText: M = "Período indisponível", openLabel: P = "Abrir calendário", onBlur: F, onKeyDown: I, style: L, min: ee, max: R, disabledWeekdays: z, disabledDates: B, isDateDisabled: te, ...ne } = e, re = Ut(e), ie = Ne(r), V = p(null), ae = p(null), H = p(null), U = p(a), W = u ? 12 : 8, oe = (e) => e.start ? `${_t(e.start)}${e.end ? ` – ${_t(e.end)}` : ""}` : "", [se, ce] = m(() => oe(a)), [le, G] = m(null), [ue, de] = m(!1), [K, fe] = m(!1), [q, pe] = m({
		start: null,
		end: null
	}), [me, he] = m({
		hours: 0,
		minutes: 0
	}), [ge, _e] = m({
		hours: 23,
		minutes: 59
	}), [ve, ye] = m();
	l(() => {
		(a.start !== U.current.start || a.end !== U.current.end) && (U.current = a, ce(oe(a)), G(null));
	}, [a.start, a.end]);
	let be = (e) => {
		(e.start !== U.current.start || e.end !== U.current.end) && (U.current = e, o(e));
	}, xe = (e, t) => {
		let n = xt(e, t) + 1;
		return !(s !== void 0 && n < s || c !== void 0 && n > c);
	}, Se = (t, n) => !u || bt(t, {
		min: e.min,
		max: e.max
	}) && bt(n, {
		min: e.min,
		max: e.max
	}), Ce = (e) => {
		let t = ht(e.target.value, u);
		ce(t);
		let n = pt(t), r = n.length >= W ? gt(n.slice(0, W), u) : null, i = n.length === W * 2 ? gt(n.slice(W, W * 2), u) : null;
		n.length < W ? (G(null), be({
			start: null,
			end: null
		})) : !r || n.length === W * 2 && !i ? (G("invalid"), be({
			start: null,
			end: null
		})) : dt(r.slice(0, 10), re) || i && dt(i.slice(0, 10), re) ? (G("unavailable"), be({
			start: null,
			end: null
		})) : i && i < r ? (G("invalid"), be({
			start: null,
			end: null
		})) : i && (!xe(r, i) || !Se(r, i)) ? (G("unavailable"), be({
			start: null,
			end: null
		})) : (G(null), be({
			start: r,
			end: i
		}));
	}, we = (e) => {
		let t = pt(se).length;
		(t > 0 && t < W || t > W && t < W * 2) && G("invalid"), F?.(e);
	}, Te = () => {
		S || C || (pe({
			start: a.start?.slice(0, 10) ?? null,
			end: a.end?.slice(0, 10) ?? null
		}), he(vt(a.start) ?? Gt(f) ?? {
			hours: 0,
			minutes: 0
		}), _e(vt(a.end) ?? Gt(h) ?? {
			hours: 23,
			minutes: 59
		}), ye(void 0), fe(Lt()), de(!0));
	}, Ee = (e) => {
		de(!1), e && V.current?.focus();
	}, De = !(!q.start || q.end), Oe = De ? {
		...re,
		isDateDisabled: (e) => {
			if (re.isDateDisabled?.(e)) return !0;
			if (e < q.start) return !1;
			let t = xt(q.start, e) + 1;
			return c !== void 0 && t > c || s !== void 0 && t < s;
		}
	} : re, ke = (e) => {
		pe(e), be(e), ce(oe(e)), G(null), Ee(!0);
	};
	return /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ _(nt, {
			id: ie,
			label: n,
			required: x,
			disabled: S,
			error: Wt(w, le, j, M),
			supportingText: E,
			placeholder: D ?? (u ? "dd/mm/aaaa hh:mm – dd/mm/aaaa hh:mm" : "dd/mm/aaaa – dd/mm/aaaa"),
			density: O,
			className: k,
			style: L,
			focused: ue,
			containerRef: (e) => {
				ae.current = e;
			},
			trailing: /* @__PURE__ */ _(A, {
				label: P,
				icon: Ht("date_range"),
				disabled: S || C,
				"aria-haspopup": "dialog",
				"aria-expanded": ue,
				onClick: Te
			}),
			children: (e) => /* @__PURE__ */ _("input", {
				...ne,
				...e,
				ref: N(t, V),
				inputMode: "numeric",
				autoComplete: "off",
				value: se,
				required: x,
				disabled: S,
				readOnly: C,
				onChange: Ce,
				onBlur: we,
				onKeyDown: (e) => {
					I?.(e), e.defaultPrevented || e.altKey && e.key === "ArrowDown" && (e.preventDefault(), Te());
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
		/* @__PURE__ */ v(Rt, {
			open: ue,
			modal: K,
			anchor: ae,
			title: u ? "Escolher período e horários" : "Escolher período",
			onClose: Ee,
			actions: u ? /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _(T, {
				variant: "text",
				onClick: () => Ee(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ _(T, {
				variant: "text",
				disabled: !q.start || !q.end,
				onClick: () => {
					if (!q.start || !q.end) return;
					let e = yt(q.start, me.hours, me.minutes), t = yt(q.end, ge.hours, ge.minutes);
					t < e ? ye(j) : Se(e, t) ? ke({
						start: e,
						end: t
					}) : ye(M);
				},
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ _(Ot, {
				rules: Oe,
				label: De ? "Escolha o fim do período" : "Escolha o início do período",
				rangeStart: q.start,
				rangeEnd: q.end,
				initial: q.end ?? q.start,
				autoFocus: !0,
				onSelect: (e) => {
					if (ye(void 0), !q.start || q.end || e < q.start) {
						pe({
							start: e,
							end: null
						});
						return;
					}
					let t = {
						start: q.start,
						end: e
					};
					u ? (pe(t), requestAnimationFrame(() => H.current?.focus())) : ke(t);
				}
			}), u && /* @__PURE__ */ v("div", {
				className: Y.timeRange,
				children: [/* @__PURE__ */ _(Vt, {
					ref: H,
					label: y,
					value: me,
					minuteStep: d,
					onChange: (e) => {
						he(e), ye(void 0);
					}
				}), /* @__PURE__ */ _(Vt, {
					label: b,
					value: ge,
					minuteStep: d,
					error: ve,
					onChange: (e) => {
						_e(e), ye(void 0);
					}
				})]
			})]
		})
	] });
}), Jt = {
	list: "pgm-list-fwIXq9",
	item: "pgm-item-ALTmJF",
	full: "pgm-full--rVVPe",
	label: "pgm-label-PWQ4X3",
	value: "pgm-value-UGI5U8",
	inline: "pgm-inline-ecVGqi"
}, Yt = (e) => e == null || e === !1 || e === "", Xt = a(function(e, t) {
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
			Jt.list,
			i === "inline" ? Jt.inline : void 0,
			s
		].filter(Boolean).join(" "),
		children: n.map((e, t) => /* @__PURE__ */ v("div", {
			className: [Jt.item, e.fullWidth ? Jt.full : void 0].filter(Boolean).join(" "),
			children: [/* @__PURE__ */ _("dt", {
				className: Jt.label,
				children: e.label
			}), /* @__PURE__ */ _("dd", {
				className: Jt.value,
				children: Yt(e.value) ? a : e.value
			})]
		}, e.key ?? t))
	});
}), Zt = {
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
}, Qt = {
	plain: void 0,
	filled: Zt.filled,
	outlined: Zt.outlined
}, $t = (e) => e == null || e === !1 || e === "", en = a(function(e, t) {
	let { title: n, headingLevel: r = 1, breadcrumb: i, overline: a, supportingText: o, leading: s, status: c, actions: l, items: u, emptyValue: d = "—", variant: f = "plain", sticky: p = !1, className: m, children: h, ...g } = e, y = `h${r}`;
	return /* @__PURE__ */ v("header", {
		...g,
		ref: t,
		className: [
			Zt.header,
			Qt[f],
			p ? Zt.sticky : void 0,
			m
		].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ _("div", {
				className: Zt.breadcrumb,
				children: i
			}),
			/* @__PURE__ */ v("div", {
				className: Zt.main,
				children: [
					s && /* @__PURE__ */ _("div", {
						className: Zt.leading,
						children: s
					}),
					/* @__PURE__ */ v("div", {
						className: Zt.titles,
						children: [
							a && /* @__PURE__ */ _("span", {
								className: Zt.overline,
								children: a
							}),
							/* @__PURE__ */ v("div", {
								className: Zt.titleRow,
								children: [/* @__PURE__ */ _(y, {
									className: Zt.title,
									children: n
								}), c && /* @__PURE__ */ _("span", {
									className: Zt.status,
									children: c
								})]
							}),
							o && /* @__PURE__ */ _("div", {
								className: Zt.supporting,
								children: o
							})
						]
					}),
					l && /* @__PURE__ */ _("div", {
						className: Zt.actions,
						children: l
					})
				]
			}),
			u && u.length > 0 && /* @__PURE__ */ _("dl", {
				className: Zt.items,
				children: u.map((e, t) => /* @__PURE__ */ v("div", {
					className: Zt.item,
					children: [/* @__PURE__ */ _("dt", {
						className: Zt.itemLabel,
						children: e.label
					}), /* @__PURE__ */ _("dd", {
						className: [Zt.itemValue, e.emphasis ? Zt.emphasis : void 0].filter(Boolean).join(" "),
						children: $t(e.value) ? d : e.value
					})]
				}, e.key ?? t))
			}),
			h
		]
	});
}), tn = {
	emptyState: "pgm-emptyState-OlmHA5",
	title: "pgm-title-xPfUfS",
	description: "pgm-description-oWwH1T",
	action: "pgm-action-dqxw1C",
	icon: "pgm-icon-qVCyhN"
}, nn = a(function(e, t) {
	let { icon: n, title: r, description: i, action: a, className: o, ...s } = e;
	return /* @__PURE__ */ v("div", {
		...s,
		ref: t,
		className: [tn.emptyState, o].filter(Boolean).join(" "),
		children: [
			n && /* @__PURE__ */ _("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${tn.icon}`,
				children: n
			}),
			/* @__PURE__ */ _("p", {
				className: tn.title,
				children: r
			}),
			i && /* @__PURE__ */ _("p", {
				className: tn.description,
				children: i
			}),
			a && /* @__PURE__ */ _("div", {
				className: tn.action,
				children: a
			})
		]
	});
}), rn = {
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
}, an = r(null), on = a(function(e, t) {
	let { multiple: n = !0, expanded: r, defaultExpanded: i = [], onExpandedChange: a, className: o, children: s, ...c } = e, [l, u] = m([...i]), d = r ?? l;
	return /* @__PURE__ */ _(an.Provider, {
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
			className: [rn.accordion, o].filter(Boolean).join(" "),
			children: s
		})
	});
}), sn = {
	outlined: rn.outlined,
	filled: rn.filled,
	plain: rn.plain
}, cn = a(function(e, t) {
	let { title: n, value: r, supportingText: i, meta: a, actions: o, leading: s, expanded: l, defaultExpanded: u = !1, onExpandedChange: d, headingLevel: f = 3, variant: p = "outlined", iconPosition: h = "start", disabled: g = !1, keepMounted: y = !1, flush: b = !1, id: x, className: S, children: C, ...w } = e, T = Ne(x), E = c(an), D = !!(E && r !== void 0), [O, k] = m(u), A = D ? E.isExpanded(r) : l ?? O, j = `h${f}`, M = () => {
		g || (D ? E.toggle(r) : l === void 0 && k(!A), d?.(!A));
	}, N = /* @__PURE__ */ _("span", {
		className: rn.chevron,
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
			rn.section,
			sn[p],
			A ? rn.expanded : void 0,
			g ? rn.disabled : void 0,
			S
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("div", {
			className: rn.header,
			children: [
				/* @__PURE__ */ _(j, {
					className: rn.heading,
					children: /* @__PURE__ */ v("button", {
						type: "button",
						id: `${T}-trigger`,
						className: rn.trigger,
						"aria-expanded": A,
						"aria-controls": `${T}-panel`,
						disabled: g,
						onClick: M,
						children: [
							h === "start" && N,
							s && /* @__PURE__ */ _("span", {
								className: rn.leading,
								children: s
							}),
							/* @__PURE__ */ v("span", {
								className: rn.titles,
								children: [/* @__PURE__ */ _("span", {
									className: rn.title,
									children: n
								}), i && /* @__PURE__ */ _("span", {
									className: rn.supporting,
									children: i
								})]
							}),
							h === "end" && !a && !o && N
						]
					})
				}),
				a && /* @__PURE__ */ _("span", {
					className: rn.meta,
					children: a
				}),
				o && /* @__PURE__ */ _("span", {
					className: rn.actions,
					children: o
				}),
				h === "end" && (a || o) && /* @__PURE__ */ _("span", {
					className: rn.endChevron,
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
			className: [rn.panel, b ? rn.flush : void 0].filter(Boolean).join(" "),
			children: C
		})]
	});
}), ln = {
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
}, un = {
	small: ln.small,
	medium: ln.medium,
	large: ln.large
}, dn = {
	"primary-container": ln.primaryContainer,
	"secondary-container": ln.secondaryContainer,
	"tertiary-container": ln.tertiaryContainer,
	primary: ln.primary,
	secondary: ln.secondary,
	tertiary: ln.tertiary,
	surface: ln.surface
}, fn = a(function(e, t) {
	let { icon: n, label: r, extended: i = !1, size: a = "medium", color: o = "primary-container", lowered: s = !1, position: c = "inline", disabled: l = !1, tooltip: u, tooltipPlacement: d = "top", className: f, ...p } = e, m = [
		ln.fab,
		un[a],
		dn[o],
		i ? ln.extended : void 0,
		s ? ln.lowered : void 0,
		c === "fixed" ? ln.fixed : void 0,
		f
	].filter(Boolean).join(" "), h = /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
		className: ln.icon,
		"aria-hidden": "true",
		children: n
	}), /* @__PURE__ */ _("span", {
		className: i ? ln.label : ln.visuallyHidden,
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
function pn(e) {
	return Number.isNaN(e) ? 0 : Math.min(100, Math.max(0, e));
}
var mn = {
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
}, hn = 4, gn = 4, _n = a(function(e, t) {
	let { value: n, label: r, size: i = 40, className: a, style: o, ...s } = e, c = typeof n == "number", l = c ? pn(n) : void 0, u = (i - hn) / 2, d = 100 / (2 * Math.PI * u), f = hn * d, p = gn * d, m = c ? Math.max(l - f, 0) : 0, h = l + p + f / 2, g = c ? Math.max(100 - l - 2 * p - f, 0) : 0;
	return /* @__PURE__ */ _("div", {
		"aria-label": r,
		...s,
		ref: t,
		role: "progressbar",
		"aria-valuemin": c ? 0 : void 0,
		"aria-valuemax": c ? 100 : void 0,
		"aria-valuenow": l,
		className: [
			mn.circular,
			c ? mn.determinate : mn.indeterminate,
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
					className: mn.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				}),
				c && l > 0 && l < 100 && g > 0 && /* @__PURE__ */ _("circle", {
					className: mn.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: `${g} 100`,
					strokeDashoffset: -h
				}),
				c && l > 0 && /* @__PURE__ */ _("circle", {
					className: mn.arc,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: l === 100 ? "100 0" : `${m} 100`,
					strokeDashoffset: l === 100 ? 0 : -f / 2
				}),
				!c && /* @__PURE__ */ _("circle", {
					className: `${mn.arc} ${mn.spinner}`,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				})
			]
		})
	});
}), vn = a(function(e, t) {
	let { value: n, label: r, className: i, style: a, ...o } = e, s = typeof n == "number", c = s ? pn(n) : void 0;
	return /* @__PURE__ */ _("div", {
		"aria-label": r,
		...o,
		ref: t,
		role: "progressbar",
		"aria-valuemin": s ? 0 : void 0,
		"aria-valuemax": s ? 100 : void 0,
		"aria-valuenow": c,
		className: [
			mn.linear,
			s ? mn.determinate : mn.indeterminate,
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
			c > 0 && /* @__PURE__ */ _("span", { className: mn.bar }),
			c < 100 && /* @__PURE__ */ _("span", { className: mn.track }),
			c < 100 && /* @__PURE__ */ _("span", { className: mn.stop })
		] }) : /* @__PURE__ */ v(g, { children: [
			/* @__PURE__ */ _("span", { className: mn.track }),
			/* @__PURE__ */ _("span", { className: `${mn.bar} ${mn.primaryBar}` }),
			/* @__PURE__ */ _("span", { className: `${mn.bar} ${mn.secondaryBar}` })
		] })
	});
});
// src/components/FileUpload/files.ts
function yn(e) {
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
function bn(e, t) {
	if (!t) return !0;
	let n = e.name.toLowerCase(), r = (e.type || "").toLowerCase();
	return t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean).some((e) => e.startsWith(".") ? n.endsWith(e) : e.endsWith("/*") ? r.startsWith(e.slice(0, -1)) : r === e);
}
function xn(e, t) {
	let n = e.toLowerCase(), r = (t || "").toLowerCase();
	return r === "application/pdf" || n.endsWith(".pdf") ? "picture_as_pdf" : r.startsWith("image/") || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/.test(n) ? "image" : /\.(xlsx?|csv|ods)$/.test(n) || r.includes("spreadsheet") || r === "text/csv" ? "table_view" : /\.(docx?|odt|rtf|txt)$/.test(n) || r.includes("word") ? "description" : /\.(zip|rar|7z|tar|gz)$/.test(n) ? "folder_zip" : "draft";
}
function Sn(e, t) {
	let { accept: n, maxSize: r, maxFiles: i, current: a = 0 } = t, o = t.typeMessage ?? (() => "Tipo de arquivo não aceito"), s = t.sizeMessage ?? ((e, t) => `Arquivo maior que ${yn(t)}`), c = t.countMessage ?? ((e, t) => t === 1 ? "Envie só 1 arquivo" : `Envie no máximo ${t} arquivos`), l = [], u = [];
	for (let t of e) bn(t, n) ? r !== void 0 && t.size > r ? u.push({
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
var X = {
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
}, Cn = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), wn = a(function(e, t) {
	let { name: n, size: r, type: i, meta: a, status: o = "idle", progress: s, error: c, icon: l, href: u, extra: d, disabled: f = !1, onPreview: p, onRemove: m, onRetry: h, labels: g = {}, className: y, ...b } = e, x = l ?? xn(n, i), S = o === "uploading", C = o === "error", w = g.uploading ?? ((e) => e === void 0 ? "Enviando…" : `Enviando… ${Math.round(e)}%`), T = r === void 0 ? void 0 : yn(r), E = C ? c ?? "Falha no envio" : S ? w(s) : a ?? T;
	return /* @__PURE__ */ v("div", {
		...b,
		ref: t,
		"aria-busy": S || void 0,
		className: [
			X.file,
			C ? X.fileError : void 0,
			y
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ _("span", {
				className: [X.fileIcon, x === "picture_as_pdf" ? X.pdf : void 0].filter(Boolean).join(" "),
				"aria-hidden": "true",
				children: typeof x == "string" ? Cn(C ? "error" : x) : x
			}),
			/* @__PURE__ */ v("div", {
				className: X.fileText,
				children: [
					u && !S ? /* @__PURE__ */ _("a", {
						className: X.fileName,
						href: u,
						target: "_blank",
						rel: "noreferrer",
						children: n
					}) : /* @__PURE__ */ _("span", {
						className: X.fileName,
						children: n
					}),
					E && /* @__PURE__ */ _("span", {
						className: X.fileMeta,
						children: E
					}),
					S && /* @__PURE__ */ _(vn, {
						className: X.fileProgress,
						value: s,
						label: `${n}: ${w(s)}`
					})
				]
			}),
			d && /* @__PURE__ */ _("div", {
				className: X.fileExtra,
				children: d
			}),
			/* @__PURE__ */ v("div", {
				className: X.fileActions,
				children: [
					C && h && /* @__PURE__ */ _(A, {
						size: "small",
						icon: Cn("refresh"),
						label: (g.retry ?? ((e) => `Enviar ${e} de novo`))(n),
						disabled: f,
						onClick: h
					}),
					p && !S && !C && /* @__PURE__ */ _(A, {
						size: "small",
						icon: Cn("visibility"),
						label: (g.preview ?? ((e) => `Visualizar ${e}`))(n),
						disabled: f,
						onClick: p
					}),
					m && /* @__PURE__ */ _(A, {
						size: "small",
						icon: Cn(S ? "close" : "delete"),
						label: (g.remove ?? ((e) => `Remover ${e}`))(n),
						disabled: f,
						onClick: m
					})
				]
			})
		]
	});
}), Tn = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), En = a(function(e, t) {
	let { onFilesAdd: n, files: r = [], onRemove: i, onPreview: a, onRetry: o, onReject: s, label: c, accept: l, multiple: u = !0, maxSize: d, maxFiles: h, disabled: g = !1, required: y, name: b, variant: x = "dropzone", dropText: S, browseText: C = "selecione no computador", buttonLabel: w, icon: E = "upload_file", supportingText: D, error: O, messages: k = {}, fileLabels: A, inputProps: j, id: M, className: P, ...F } = e, I = Ne(M), L = p(null), ee = f(() => N(L, t), [t]), R = p(0), [z, B] = m(!1), [te, ne] = m([]), re = h !== void 0 && r.length >= h, ie = g || re, V = typeof O == "string" && O ? O : void 0, ae = !!O, H = (e) => {
		if (ie || !e || e.length === 0) return;
		let { accepted: t, rejected: i } = Sn(u ? Array.from(e) : Array.from(e).slice(0, 1), {
			accept: l,
			maxSize: d,
			maxFiles: h,
			current: r.length,
			typeMessage: k.type,
			sizeMessage: k.size,
			countMessage: k.count
		});
		ne(i), i.length && s?.(i), t.length && n(t);
	}, U = () => {
		ie || L.current?.click();
	}, W = x === "dropzone" ? {
		onDragEnter: (e) => {
			e.preventDefault(), ie || (R.current += 1, B(!0));
		},
		onDragOver: (e) => {
			e.preventDefault(), ie || (e.dataTransfer.dropEffect = "copy");
		},
		onDragLeave: () => {
			R.current = Math.max(0, R.current - 1), R.current === 0 && B(!1);
		},
		onDrop: (e) => {
			e.preventDefault(), R.current = 0, B(!1), H(e.dataTransfer.files);
		}
	} : {}, oe = `${I}-helper`, se = `${I}-label`, ce = V ?? D, le = u ? "Arraste arquivos aqui ou" : "Arraste o arquivo aqui ou";
	return /* @__PURE__ */ v("div", {
		...F,
		role: "group",
		"aria-labelledby": c ? se : void 0,
		className: [
			X.upload,
			ae ? X.invalid : void 0,
			g ? X.disabled : void 0,
			P
		].filter(Boolean).join(" "),
		children: [
			c && /* @__PURE__ */ v("span", {
				id: se,
				className: X.label,
				children: [c, y && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					children: " *"
				})]
			}),
			/* @__PURE__ */ _("input", {
				...j,
				ref: ee,
				id: I,
				type: "file",
				name: b,
				accept: l,
				multiple: u,
				disabled: ie,
				required: y && r.length === 0,
				tabIndex: -1,
				"aria-hidden": "true",
				className: X.input,
				onChange: (e) => {
					H(e.target.files), e.target.value = "";
				}
			}),
			x === "dropzone" ? /* @__PURE__ */ v("div", {
				...W,
				className: [
					X.dropzone,
					z ? X.dragging : void 0,
					ie ? X.dropzoneInactive : void 0
				].filter(Boolean).join(" "),
				onClick: (e) => {
					e.target.closest("button") || U();
				},
				children: [
					/* @__PURE__ */ _("span", {
						className: X.dropIcon,
						"aria-hidden": "true",
						children: Tn(E)
					}),
					/* @__PURE__ */ v("span", {
						className: X.dropText,
						children: [
							S ?? le,
							" ",
							/* @__PURE__ */ _("button", {
								type: "button",
								className: X.browse,
								disabled: ie,
								"aria-describedby": ce ? oe : void 0,
								onClick: U,
								children: C
							})
						]
					}),
					ce && /* @__PURE__ */ _("span", {
						id: oe,
						className: V ? X.errorText : X.dropHint,
						children: ce
					})
				]
			}) : /* @__PURE__ */ v("div", {
				className: X.buttonRow,
				children: [/* @__PURE__ */ _(T, {
					variant: "outlined",
					icon: Tn("attach_file"),
					disabled: ie,
					"aria-describedby": ce ? oe : void 0,
					onClick: U,
					children: w ?? (u ? "Anexar arquivos" : "Anexar arquivo")
				}), ce && /* @__PURE__ */ _("span", {
					id: oe,
					className: V ? X.errorText : X.hint,
					children: ce
				})]
			}),
			/* @__PURE__ */ _("div", {
				role: "alert",
				className: X.rejections,
				children: te.length > 0 && /* @__PURE__ */ _("ul", {
					className: X.rejectionList,
					children: te.map((e, t) => /* @__PURE__ */ v("li", { children: [
						/* @__PURE__ */ _("strong", { children: e.file.name }),
						": ",
						e.message
					] }, `${e.file.name}-${t}`))
				})
			}),
			r.length > 0 && /* @__PURE__ */ _("ul", {
				className: X.list,
				children: r.map((e) => /* @__PURE__ */ _("li", { children: /* @__PURE__ */ _(wn, {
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
}), Dn = {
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
}, On = a(function(e, t) {
	let { className: n, children: r, ...i } = e;
	return /* @__PURE__ */ _("div", {
		...i,
		ref: t,
		className: [Dn.container, n].filter(Boolean).join(" "),
		children: /* @__PURE__ */ _("div", {
			className: Dn.grid,
			children: r
		})
	});
}), kn = a(function(e, t) {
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
			Dn.item,
			i ? Dn.withStart : void 0,
			a
		].filter(Boolean).join(" "),
		children: s
	});
}), An = a(function(e, t) {
	let { title: n, description: r, actions: i, variant: a = "card", headingLevel: o = 2, className: s, children: c, id: l, ...d } = e, f = `h${o}`, p = u(), m = n ? `${l ?? p}-title` : void 0;
	return /* @__PURE__ */ v("section", {
		...d,
		id: l,
		ref: t,
		"aria-labelledby": d["aria-labelledby"] ?? m,
		className: [
			Dn.section,
			a === "card" ? Dn.card : void 0,
			s
		].filter(Boolean).join(" "),
		children: [(n || r || i) && /* @__PURE__ */ v("div", {
			className: Dn.header,
			children: [/* @__PURE__ */ v("div", {
				className: Dn.headerText,
				children: [n && /* @__PURE__ */ _(f, {
					id: m,
					className: Dn.title,
					children: n
				}), r && /* @__PURE__ */ _("p", {
					className: Dn.description,
					children: r
				})]
			}), i && /* @__PURE__ */ _("div", {
				className: Dn.actions,
				children: i
			})]
		}), c]
	});
}), jn = { icon: "pgm-icon-szG-Xx" };
// src/components/Icon/Icon.tsx
function Mn(e, t, n, r) {
	let i = [];
	return e !== void 0 && i.push(`"FILL" ${+!!e}`), n === void 0 ? typeof t == "string" && i.push(`"wght" var(--pgm-sys-icon-${t}-weight${e ? "-filled" : ""})`) : i.push(`"wght" ${n}`), r !== void 0 && i.push(`"GRAD" ${r}`), i.length ? i.join(", ") : void 0;
}
var Nn = a(function(e, t) {
	let { name: n, filled: r, size: i, weight: a, grade: o, label: s, className: c, style: l, ...u } = e, d = i === void 0 ? void 0 : typeof i == "number" ? `${i}px` : `var(--pgm-sys-icon-${i}-size)`, f = { ...l };
	d && (f.fontSize = d);
	let p = Mn(r, i, a, o);
	return p && (f.fontVariationSettings = p), /* @__PURE__ */ _("span", {
		translate: "no",
		...u,
		ref: t,
		role: s ? "img" : u.role,
		"aria-label": s ?? u["aria-label"],
		"aria-hidden": s || u["aria-label"] ? void 0 : !0,
		className: [jn.icon, c].filter(Boolean).join(" "),
		style: f,
		children: n
	});
}), Z = {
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
}, Pn = r({}), Fn = a(function(e, t) {
	let { dividers: n = !0, density: r, renderLink: i, className: a, children: o, ...s } = e;
	return /* @__PURE__ */ _(Pn.Provider, {
		value: { renderLink: i },
		children: /* @__PURE__ */ _("ul", {
			role: "list",
			...s,
			ref: t,
			"data-pgm-density": r === void 0 ? void 0 : String(r),
			className: [
				Z.list,
				n ? Z.dividers : void 0,
				a
			].filter(Boolean).join(" "),
			children: o
		})
	});
}), In = {
	secondary: Z.secondary,
	primary: Z.primary,
	tertiary: Z.tertiary,
	error: Z.error,
	neutral: Z.neutral
}, Ln = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), Rn = a(function(e, t) {
	let { children: n, supportingText: r, overline: i, leading: a, leadingIcon: o, leadingTone: s = "secondary", meta: l, trailing: u, highlighted: d = !1, selected: f = !1, disabled: p = !1, href: m, target: h, onClick: y, renderLink: b, className: x, ...S } = e, C = c(Pn), w = m !== void 0 || y !== void 0, T = /* @__PURE__ */ v(g, { children: [
		a ? /* @__PURE__ */ _("span", {
			className: Z.leading,
			children: a
		}) : o && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: `${Z.leadingIcon} ${In[s]}`,
			children: /* @__PURE__ */ _("span", {
				className: `material-symbols-rounded ${Z.symbol}`,
				children: o
			})
		}),
		/* @__PURE__ */ v("span", {
			className: Z.text,
			children: [
				i && /* @__PURE__ */ _("span", {
					className: Z.overline,
					children: i
				}),
				/* @__PURE__ */ _("span", {
					className: Z.headline,
					children: n
				}),
				r && /* @__PURE__ */ _("span", {
					className: Z.supporting,
					children: r
				})
			]
		}),
		l && /* @__PURE__ */ _("span", {
			className: Z.meta,
			children: l
		})
	] }), E;
	return E = m !== void 0 && !p ? (b ?? C.renderLink ?? Ln)({
		href: m,
		target: h,
		className: Z.action,
		"aria-current": f ? "true" : void 0,
		onClick: y,
		children: T
	}) : y !== void 0 && m === void 0 ? /* @__PURE__ */ _("button", {
		type: "button",
		className: Z.action,
		disabled: p,
		"aria-pressed": f || void 0,
		onClick: y,
		children: T
	}) : /* @__PURE__ */ _("span", {
		className: Z.content,
		children: T
	}), /* @__PURE__ */ v("li", {
		...S,
		ref: t,
		"aria-disabled": p || S["aria-disabled"] || void 0,
		className: [
			Z.item,
			w ? Z.interactive : void 0,
			d ? Z.highlighted : void 0,
			f ? Z.selected : void 0,
			p ? Z.disabled : void 0,
			r || i ? Z.multiline : void 0,
			x
		].filter(Boolean).join(" "),
		children: [E, u && /* @__PURE__ */ _("span", {
			className: Z.trailing,
			children: u
		})]
	});
});
// src/components/internal/focus.ts
function zn(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function Bn(e) {
	return e.nodeType === Node.TEXT_NODE ? e.textContent ?? "" : e instanceof Element && e.getAttribute("aria-hidden") === "true" ? "" : Array.from(e.childNodes).map(Bn).join("");
}
function Vn(e, t, n) {
	if (e.length === 0) return null;
	let r = e.indexOf(t), i = r;
	if (n === "ArrowDown" || n === "ArrowRight") i = r < 0 ? 0 : (r + 1) % e.length;
	else if (n === "ArrowUp" || n === "ArrowLeft") i = r < 0 ? e.length - 1 : (r - 1 + e.length) % e.length;
	else if (n === "Home") i = 0;
	else if (n === "End") i = e.length - 1;
	else return null;
	return e[i].focus(), e[i];
}
function Hn(e, t, n) {
	let r = e.indexOf(t), i = zn(n), a = [...e.slice(r + 1), ...e.slice(0, r + 1)].find((e) => zn(Bn(e)).trim().startsWith(i));
	return a?.focus(), a ?? null;
}
var Un = {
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
}, Wn = r(null), Gn = "[role^=\"menuitem\"]:not([aria-disabled=\"true\"])";
function Kn(e) {
	return e ? Array.from(e.querySelectorAll(Gn)) : [];
}
var qn = a(function(e, t) {
	return e.open ? /* @__PURE__ */ _(Jn, {
		...e,
		ref: t
	}) : null;
}), Jn = a(function(e, t) {
	let { open: n, onClose: r, anchor: i, placement: a, label: o, renderLink: c, className: l, onKeyDown: u, children: p, ...m } = e, { ref: h } = It({
		open: n,
		anchor: i,
		placement: a,
		onOutside: r
	}), g = f(() => N(h, t), [h, t]), v = s(() => {
		r(), i.current?.focus();
	}, [i, r]);
	d(() => {
		let e = Kn(h.current);
		(e.find((e) => e.getAttribute("aria-checked") === "true" && e.getAttribute("role") === "menuitemradio") ?? e[0])?.focus();
	}, [h]);
	let y = (e) => {
		if (u?.(e), e.defaultPrevented) return;
		let t = Kn(h.current);
		e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), v()) : e.key === "Tab" ? r() : Vn(t, document.activeElement, e.key) ? e.preventDefault() : e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && Hn(t, document.activeElement, e.key);
	};
	return /* @__PURE__ */ _(Wn.Provider, {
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
				Nt.popover,
				Un.menu,
				l
			].filter(Boolean).join(" "),
			onKeyDown: y,
			children: p
		})
	});
}), Yn = {
	item: "menuitem",
	checkbox: "menuitemcheckbox",
	radio: "menuitemradio"
}, Xn = a(function(e, t) {
	let { icon: n, trailingIcon: r, supportingText: i, shortcut: a, type: o = "item", checked: s = !1, destructive: l = !1, closeOnSelect: u, onSelect: d, disabled: f = !1, onClick: p, className: m, children: h, ...g } = e, v = c(Wn), y = o !== "item", b = y ? s ? "check" : void 0 : n;
	return /* @__PURE__ */ _("button", {
		...g,
		ref: t,
		type: "button",
		role: Yn[o],
		tabIndex: -1,
		"aria-checked": y ? s : void 0,
		"aria-disabled": f || void 0,
		className: [
			Un.item,
			l ? Un.destructive : void 0,
			m
		].filter(Boolean).join(" "),
		onClick: (e) => {
			f ? e.preventDefault() : (p?.(e), e.defaultPrevented || (d?.(), v?.select(u ?? o !== "checkbox")));
		},
		children: Zn({
			leading: b,
			selectable: y,
			trailingIcon: r,
			supportingText: i,
			shortcut: a,
			children: h
		})
	});
});
function Zn({ leading: e, selectable: t, trailingIcon: n, supportingText: r, shortcut: i, children: a }) {
	return /* @__PURE__ */ v(g, { children: [
		(e || t) && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${Un.icon}`,
			children: e
		}),
		/* @__PURE__ */ v("span", {
			className: Un.text,
			children: [/* @__PURE__ */ _("span", {
				className: Un.label,
				children: a
			}), r && /* @__PURE__ */ _("span", {
				className: Un.supporting,
				children: r
			})]
		}),
		i && /* @__PURE__ */ _("span", {
			className: Un.shortcut,
			children: i
		}),
		n && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${Un.icon}`,
			children: n
		})
	] });
}
var Qn = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), $n = a(function(e, t) {
	let { href: n, icon: r, trailingIcon: i, supportingText: a, disabled: o = !1, renderLink: s, onClick: l, onKeyDown: u, className: d, children: f, ...p } = e, m = c(Wn);
	return (s ?? m?.renderLink ?? Qn)({
		...p,
		ref: t,
		href: n,
		role: "menuitem",
		tabIndex: -1,
		"aria-disabled": o || void 0,
		className: [Un.item, d].filter(Boolean).join(" "),
		onClick: (e) => {
			o ? e.preventDefault() : (l?.(e), e.defaultPrevented || m?.select("navigate"));
		},
		onKeyDown: (e) => {
			u?.(e), e.defaultPrevented || e.key !== " " || (e.preventDefault(), e.currentTarget.click());
		},
		children: Zn({
			leading: r,
			trailingIcon: i,
			supportingText: a,
			children: f
		})
	});
});
function er() {
	return /* @__PURE__ */ _("div", {
		role: "separator",
		className: Un.divider
	});
}
function tr({ label: e, children: t }) {
	let n = u();
	return /* @__PURE__ */ v("div", {
		role: "group",
		"aria-labelledby": n,
		className: Un.group,
		children: [/* @__PURE__ */ _("div", {
			id: n,
			className: Un.groupLabel,
			children: e
		}), t]
	});
}
var nr = {
	skeleton: "pgm-skeleton-CB4uFW",
	pulse: "pgm-pulse-8RWFnB",
	text: "pgm-text--A8IFh",
	rect: "pgm-rect-do1uRo",
	circle: "pgm-circle-DYcl8F"
}, rr = {
	text: nr.text,
	rect: nr.rect,
	circle: nr.circle
}, ir = a(function(e, t) {
	let { shape: n = "text", width: r, height: i, className: a, style: o, ...s } = e;
	return /* @__PURE__ */ _("span", {
		"aria-hidden": "true",
		...s,
		ref: t,
		className: [
			nr.skeleton,
			rr[n],
			a
		].filter(Boolean).join(" "),
		style: {
			width: r,
			height: i,
			...o
		}
	});
}), ar = {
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
}, or = {
	up: "trending_up",
	down: "trending_down",
	neutral: "trending_flat"
}, sr = {
	positive: ar.positive,
	negative: ar.negative,
	neutral: ar.neutral
};
function cr(e) {
	if (typeof e != "string" && typeof e != "number") return "neutral";
	let t = String(e).trim();
	return /^[-−–]/.test(t) ? "down" : /^\+/.test(t) || typeof e == "number" && e > 0 ? "up" : "neutral";
}
var lr = a(function(e, t) {
	let { label: n, value: r, delta: i, trend: a, sentiment: o, trendLabels: s = {}, supportingText: c, icon: l, action: u, size: d = "medium", variant: f = "outlined", padding: p = "normal", loading: m = !1, className: h, children: g, ...y } = e, b = a ?? cr(i), x = o ?? (b === "up" ? "positive" : b === "down" ? "negative" : "neutral"), S = {
		up: s.up ?? "Alta",
		down: s.down ?? "Queda",
		neutral: s.neutral ?? "Estável"
	}[b], C = i != null && i !== !1 && i !== "";
	return /* @__PURE__ */ v(Ae, {
		...y,
		ref: t,
		variant: f,
		padding: p,
		"aria-busy": m || void 0,
		className: [
			ar.metric,
			d === "small" ? ar.small : void 0,
			h
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ v("div", {
				className: ar.head,
				children: [
					l && /* @__PURE__ */ _("span", {
						className: ar.icon,
						"aria-hidden": "true",
						children: typeof l == "string" ? /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							children: l
						}) : l
					}),
					/* @__PURE__ */ _("span", {
						className: ar.label,
						children: n
					}),
					u && /* @__PURE__ */ _("span", {
						className: ar.action,
						children: u
					})
				]
			}),
			/* @__PURE__ */ _("span", {
				className: ar.value,
				children: m ? /* @__PURE__ */ _(ir, {
					width: "60%",
					className: ar.skeleton
				}) : r
			}),
			C && !m && /* @__PURE__ */ v("span", {
				className: [ar.delta, sr[x]].join(" "),
				children: [
					/* @__PURE__ */ _("span", {
						className: `material-symbols-rounded ${ar.trendIcon}`,
						"aria-hidden": "true",
						children: or[b]
					}),
					/* @__PURE__ */ v("span", {
						className: ar.visuallyHidden,
						children: [S, ": "]
					}),
					i
				]
			}),
			c && (m ? /* @__PURE__ */ _(ir, { width: "80%" }) : /* @__PURE__ */ _("span", {
				className: ar.supporting,
				children: c
			})),
			g && /* @__PURE__ */ _("div", {
				className: ar.content,
				children: g
			})
		]
	});
}), ur = {
	rail: "pgm-rail-bvns5-",
	section: "pgm-section-9BctHN",
	sectionLabel: "pgm-sectionLabel-1jsZ5a",
	item: "pgm-item-XEXI9L",
	active: "pgm-active-U3hSUu",
	icon: "pgm-icon--hpb6P",
	label: "pgm-label-zCKyAC"
}, dr = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), fr = a(function(e, n) {
	let { label: r, sections: i, onNavigate: a, renderLink: o = dr, className: s, ...c } = e, l = u();
	return /* @__PURE__ */ _("nav", {
		...c,
		ref: n,
		"aria-label": r,
		className: [ur.rail, s].filter(Boolean).join(" "),
		children: i.filter((e) => e.items.length > 0).map((e) => {
			let n = `${l}-${e.key}`;
			return /* @__PURE__ */ v("div", {
				role: "group",
				"aria-labelledby": n,
				className: ur.section,
				children: [/* @__PURE__ */ _("span", {
					id: n,
					className: ur.sectionLabel,
					children: e.label
				}), e.items.map((e) => /* @__PURE__ */ _(t, { children: o({
					href: e.href,
					className: [ur.item, e.active ? ur.active : void 0].filter(Boolean).join(" "),
					"aria-current": e.active ? "page" : void 0,
					onClick: a ? () => a() : void 0,
					children: /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${ur.icon}`,
						children: e.icon
					}), /* @__PURE__ */ _("span", {
						className: ur.label,
						children: e.label
					})] })
				}) }, e.key))]
			}, e.key);
		})
	});
}), pr = a(function({ selected: e, onChange: t, ...n }, r) {
	return /* @__PURE__ */ _(tt, {
		...n,
		ref: r,
		variant: "filter",
		selected: e,
		onSelectedChange: t
	});
}), mr = {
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
function hr(e) {
	return (e?.parentElement?.closest("[data-pgm-theme]"))?.getAttribute("data-pgm-theme") ?? document.documentElement.getAttribute("data-pgm-theme") ?? void 0;
}
var gr = a(function(e, t) {
	let { header: n, footer: r, orientation: i = "portrait", margin: a = "15mm", preview: o = !0, isolate: s = !0, theme: c, className: l, style: u, children: h, ...g } = e, y = p(null), b = f(() => N(y, t), [t]), [x, S] = m(void 0);
	d(() => {
		c || S(hr(y.current));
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
			mr.page,
			i === "landscape" ? mr.landscape : void 0,
			o ? mr.preview : void 0,
			s ? mr.isolate : void 0,
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("style", { children: `@page { size: A4 ${i}; margin: ${a}; }` }), /* @__PURE__ */ v("table", {
			className: mr.frame,
			role: "presentation",
			children: [
				n && /* @__PURE__ */ _("thead", { children: /* @__PURE__ */ _("tr", { children: /* @__PURE__ */ _("td", {
					className: mr.header,
					children: n
				}) }) }),
				r && /* @__PURE__ */ _("tfoot", { children: /* @__PURE__ */ _("tr", { children: /* @__PURE__ */ _("td", {
					className: mr.footer,
					children: r
				}) }) }),
				/* @__PURE__ */ _("tbody", { children: /* @__PURE__ */ _("tr", { children: /* @__PURE__ */ _("td", {
					className: mr.body,
					children: h
				}) }) })
			]
		})]
	});
}), _r = a(function(e, t) {
	let { avoidBreak: n = !0, breakBefore: r = !1, className: i, children: a, ...o } = e;
	return /* @__PURE__ */ _("div", {
		...o,
		ref: t,
		className: [
			mr.section,
			n ? mr.avoid : void 0,
			r ? mr.breakBefore : void 0,
			i
		].filter(Boolean).join(" "),
		children: a
	});
}), vr = a(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ _("div", {
		"aria-hidden": "true",
		...t,
		ref: n,
		className: [mr.pageBreak, e].filter(Boolean).join(" ")
	});
}), yr = mr.printOnly, br = mr.screenOnly, xr = {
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
}, Sr = a(function(e, t) {
	let { id: n, label: r, error: i = !1, disabled: a, className: o, style: s, ...c } = e, l = Ne(n);
	return /* @__PURE__ */ v("label", {
		htmlFor: l,
		style: s,
		className: [
			xr.root,
			i ? xr.error : void 0,
			a ? xr.disabled : void 0,
			o
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("span", {
			className: xr.control,
			children: /* @__PURE__ */ _("input", {
				...c,
				ref: t,
				id: l,
				type: "radio",
				disabled: a,
				className: xr.input
			})
		}), r && /* @__PURE__ */ _("span", {
			className: xr.label,
			children: r
		})]
	});
}), Cr = a(function(e, t) {
	let { id: n, label: r, name: i, options: a, value: o, defaultValue: s, onChange: c, onValueChange: l, onBlur: u, orientation: d = "vertical", disabled: f, required: p, error: m, supportingText: h, className: g, ...y } = e, b = Ne(n), x = typeof m == "string" && m ? m : h, S = x ? `${b}-supporting` : void 0, C = !!m;
	return /* @__PURE__ */ v("fieldset", {
		...y,
		id: b,
		disabled: f,
		"aria-describedby": S,
		"aria-invalid": C || void 0,
		className: [
			xr.group,
			C ? xr.groupError : void 0,
			g
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ v("legend", {
				className: xr.legend,
				children: [r, p && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					children: " *"
				})]
			}),
			/* @__PURE__ */ _("div", {
				className: [xr.options, d === "horizontal" ? xr.horizontal : void 0].filter(Boolean).join(" "),
				children: a.map((e) => /* @__PURE__ */ _(Sr, {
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
				className: xr.supporting,
				children: x
			})
		]
	});
}), wr = /* @__PURE__ */ new Set([
	"date",
	"time",
	"datetime-local",
	"month",
	"week"
]), Tr = a(function(e, t) {
	let { id: n, label: r, supportingText: i, error: a, leadingIcon: o, trailingIcon: c, trailing: l, prefix: u, suffix: f, multiline: h = !1, rows: g = 3, maxRows: v, density: y, className: b, style: x, placeholder: S, maxLength: C, value: w, defaultValue: T, onChange: E, disabled: D, required: O, type: k = "text", renderInput: A, ...j } = e, M = Ne(n), P = p(null), [F, I] = m(() => String(w ?? T ?? "").length), L = w === void 0 ? F : String(w).length, ee = s(() => {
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
		ee(), w === void 0 && P.current && I(P.current.value.length);
	}, [ee, w]);
	let R = (e) => {
		I(e.target.value.length), ee(), E?.(e);
	}, z = C === void 0 ? void 0 : `${L}/${C}`;
	return /* @__PURE__ */ _(nt, {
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
		floating: wr.has(k),
		counter: z,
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
				onChange: R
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
}), Er = {
	range: "pgm-range-tOmTCM",
	legend: "pgm-legend-k0NhGC",
	fields: "pgm-fields-Em1OYC",
	field: "pgm-field-4gCHCc",
	helper: "pgm-helper-FEiV20",
	invalid: "pgm-invalid-vYyPXz"
}, Dr = "pt-BR";
function Or(e, t, n) {
	if (e === null || !Number.isFinite(e)) return "";
	let r = t === "integer" ? 0 : t === "currency" ? 2 : n;
	return new Intl.NumberFormat(Dr, {
		minimumFractionDigits: t === "number" ? 0 : r,
		maximumFractionDigits: r
	}).format(e);
}
function kr(e, t, n) {
	if (t === "currency") {
		let t = e.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
		return t ? Or(Number(t) / 100, "currency", 2) : "";
	}
	if (t === "integer") {
		let t = e.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
		return t ? Or(Number(t), "integer", 0) : "";
	}
	let [r, ...i] = e.replace(/[^\d,]/g, "").split(","), a = r.replace(/^0+(?=\d)/, "").slice(0, 15), o = a ? new Intl.NumberFormat(Dr).format(Number(a)) : i.length ? "0" : "";
	return !i.length || n === 0 ? o : `${o},${i.join("").slice(0, n)}`;
}
function Ar(e, t) {
	if (!e) return null;
	let n = e.replace(/\./g, "").replace(",", "."), r = Number(n);
	return Number.isFinite(r) ? t === "integer" ? Math.trunc(r) : r : null;
}
var jr = a(function(e, t) {
	let { id: n, label: r, value: i, onChange: a, format: o = "number", decimals: s = 2, fromLabel: c = `${r} de`, toLabel: u = "até", fromPlaceholder: d, toPlaceholder: f, min: h, max: g, required: y, disabled: b, error: x, supportingText: S, invalidText: C = "O valor inicial é maior que o final", outOfBoundsText: w, density: T, fromInputProps: E, toInputProps: D, onBlur: O, className: k, style: A, ...j } = e, M = Ne(n), N = p(i), [P, F] = m(() => Or(i.from, o, s)), [I, L] = m(() => Or(i.to, o, s));
	l(() => {
		(i.from !== N.current.from || i.to !== N.current.to) && (N.current = i, F(Or(i.from, o, s)), L(Or(i.to, o, s)));
	}, [
		i.from,
		i.to,
		o,
		s
	]);
	let ee = (e) => {
		(e.from !== N.current.from || e.to !== N.current.to) && (N.current = e, a(e));
	}, R = (e) => (t) => {
		let n = kr(t.target.value, o, s);
		e === "from" ? F(n) : L(n), ee({
			...N.current,
			[e]: Ar(n, o)
		});
	}, z = (e) => (t) => {
		let n = N.current[e], r = Or(n, o, s);
		e === "from" ? F(r) : L(r), (e === "from" ? E : D)?.onBlur?.(t), O?.(t);
	}, B = i.from !== null && i.to !== null && i.from > i.to, te = (e) => e !== null && (h !== void 0 && e < h || g !== void 0 && e > g), ne = te(i.from) || te(i.to), re = w ?? (h !== void 0 && g !== void 0 ? `Use valores entre ${Or(h, o, s)} e ${Or(g, o, s)}` : h === void 0 ? `Use valores até ${Or(g ?? 0, o, s)}` : `Use valores a partir de ${Or(h, o, s)}`), ie = typeof x == "string" && x ? x : B ? C : ne ? re : void 0, V = !!x || B || ne, ae = ie ?? S, H = o === "currency" ? "R$" : void 0, U = (e) => e ?? (o === "currency" ? "0,00" : void 0);
	return /* @__PURE__ */ v("fieldset", {
		...j,
		id: M,
		disabled: b,
		"aria-describedby": ae ? `${M}-helper` : void 0,
		"aria-invalid": V || void 0,
		className: [
			Er.range,
			V ? Er.invalid : void 0,
			k
		].filter(Boolean).join(" "),
		style: A,
		children: [
			/* @__PURE__ */ _("legend", {
				className: Er.legend,
				children: r
			}),
			/* @__PURE__ */ v("div", {
				className: Er.fields,
				children: [/* @__PURE__ */ _(Tr, {
					...E,
					ref: t,
					id: `${M}-from`,
					label: c,
					inputMode: o === "integer" ? "numeric" : "decimal",
					autoComplete: "off",
					prefix: H,
					placeholder: U(d),
					value: P,
					required: y,
					disabled: b,
					density: T,
					error: V,
					className: Er.field,
					onChange: R("from"),
					onBlur: z("from")
				}), /* @__PURE__ */ _(Tr, {
					...D,
					id: `${M}-to`,
					label: u,
					inputMode: o === "integer" ? "numeric" : "decimal",
					autoComplete: "off",
					prefix: H,
					placeholder: U(f),
					value: I,
					required: y,
					disabled: b,
					density: T,
					error: V,
					className: Er.field,
					onChange: R("to"),
					onBlur: z("to")
				})]
			}),
			ae && /* @__PURE__ */ _("div", {
				id: `${M}-helper`,
				className: Er.helper,
				role: ie ? "alert" : void 0,
				children: ae
			})
		]
	});
}), Mr = {
	list: "pgm-list-aHrnLh",
	sorting: "pgm-sorting-m4OhOp",
	item: "pgm-item-FdSxGb",
	lifted: "pgm-lifted-rY38el",
	handle: "pgm-handle-HHLfdl",
	following: "pgm-following-fzYOXN",
	content: "pgm-content-202pwG",
	visuallyHidden: "pgm-visuallyHidden-hjrou1"
}, Nr = {
	grab: (e, t, n) => `${e} levantado. Posição ${t} de ${n}.`,
	move: (e, t, n) => `${e}: posição ${t} de ${n}.`,
	drop: (e, t, n) => `${e} solto na posição ${t} de ${n}.`,
	cancel: (e, t, n) => `Movimento cancelado. ${e} voltou para a posição ${t} de ${n}.`
};
function Pr(e, t, n) {
	let r = e.slice(), [i] = r.splice(t, 1);
	return r.splice(n, 0, i), r;
}
function Fr(e, t) {
	let { items: n, getKey: r, getLabel: i, renderItem: a, onReorder: o, disabled: s = !1, label: c, handleLabel: l = (e) => `Mover ${e}`, instructions: u = "Tecle espaço para pegar, use as setas para mover e espaço de novo para soltar. Esc cancela.", announcements: f = {}, className: h, ...y } = e, b = Ne(), [x, S] = m(null), [C, w] = m(null), [T, E] = m(null), [D, O] = m(""), k = p(/* @__PURE__ */ new Map()), A = p(/* @__PURE__ */ new Map()), j = p(null), M = p(null), N = p({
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
		...Nr,
		...f
	}, I = p(F);
	I.current = F;
	let L = P.length, ee = (e) => {
		j.current = e, S(e);
	}, R = () => {
		let e = M.current;
		if (!e) return;
		let t = k.current.get(e.key);
		if (!t) return;
		t.style.transform = "";
		let n = t.getBoundingClientRect().top;
		t.style.transform = `translateY(${e.y - e.offset - n}px)`;
	};
	d(() => {
		T === "pointer" && R(), T === "keyboard" && C !== null && A.current.get(C)?.focus();
	}, [
		P,
		C,
		T
	]), d(() => () => M.current?.cleanup(), []);
	let z = (e, t) => {
		w(e), E(t), ee(N.current.items.slice());
	}, B = (e, t, n) => {
		let { items: r, onReorder: i, getKey: a, getLabel: o } = N.current, s = j.current ?? r.slice(), c = s.some((e, t) => a(e) !== a(r[t]));
		if (n) {
			let t = s.find((t) => a(t) === e);
			c && i(s), t && O(I.current.drop(o(t), s.indexOf(t) + 1, s.length));
		} else {
			let t = r.find((t) => a(t) === e);
			t && O(I.current.cancel(o(t), r.indexOf(t) + 1, r.length));
		}
		ee(null), w(t === "keyboard" && n ? e : null), E(null);
	}, te = (e) => {
		let t = j.current;
		if (C === null || !t) return;
		let n = t.findIndex((e) => r(e) === C), a = Math.min(Math.max(0, n + e), t.length - 1);
		if (a === n) return;
		let o = Pr(t, n, a);
		ee(o), O(F.move(i(o[a]), a + 1, o.length));
	}, ne = (e, t) => (r) => {
		if (T === "pointer") return;
		let a = T === "keyboard" && C === e;
		r.key === " " || r.key === "Enter" ? (r.preventDefault(), a ? B(e, "keyboard", !0) : (z(e, "keyboard"), O(F.grab(i(t), n.indexOf(t) + 1, n.length)))) : a && (r.key === "ArrowUp" || r.key === "ArrowDown") ? (r.preventDefault(), te(r.key === "ArrowUp" ? -1 : 1)) : a && (r.key === "Home" || r.key === "End") ? (r.preventDefault(), te(r.key === "Home" ? -L : L)) : a && r.key === "Escape" && (r.preventDefault(), r.stopPropagation(), B(e, "keyboard", !1));
	}, re = (e) => {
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
		i !== -1 && a !== i ? ee(Pr(n, i, a)) : R();
	}, ie = (e) => (t) => {
		if (s || t.button !== 0 || M.current || T === "keyboard") return;
		t.preventDefault();
		let n = k.current.get(e), r = n ? n.getBoundingClientRect().top : t.clientY, i = (e) => {
			e.preventDefault(), re(e.clientY);
		}, a = (e) => {
			let t = M.current;
			if (!t) return;
			t.cleanup(), M.current = null;
			let n = k.current.get(t.key);
			n && (n.style.transform = ""), B(t.key, "pointer", e);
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
		}, z(e, "pointer");
	};
	return /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ _("ul", {
			...y,
			ref: t,
			"aria-label": c,
			className: [
				Mr.list,
				T === "pointer" ? Mr.sorting : void 0,
				h
			].filter(Boolean).join(" "),
			children: P.map((e, t) => {
				let n = r(e), o = C === n && T !== null;
				return /* @__PURE__ */ v("li", {
					ref: (e) => {
						e ? k.current.set(n, e) : k.current.delete(n);
					},
					className: [
						Mr.item,
						o ? Mr.lifted : void 0,
						o && T === "pointer" ? Mr.following : void 0
					].filter(Boolean).join(" "),
					children: [/* @__PURE__ */ _("button", {
						type: "button",
						ref: (e) => {
							e ? A.current.set(n, e) : A.current.delete(n);
						},
						className: Mr.handle,
						disabled: s,
						"aria-label": l(i(e)),
						"aria-describedby": `${b}-instructions`,
						"aria-pressed": T === "keyboard" ? C === n : void 0,
						onKeyDown: ne(n, e),
						onBlur: (e) => T === "keyboard" && C === n && e.relatedTarget && B(n, "keyboard", !1),
						onPointerDown: ie(n),
						children: /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							"aria-hidden": "true",
							children: "drag_indicator"
						})
					}), /* @__PURE__ */ _("div", {
						className: Mr.content,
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
			className: Mr.visuallyHidden,
			children: u
		}),
		/* @__PURE__ */ _("span", {
			className: Mr.visuallyHidden,
			role: "status",
			"aria-live": "assertive",
			children: D
		})
	] });
}
var Ir = a(Fr), Lr = {
	anchor: "pgm-anchor-CMZ5--",
	surface: "pgm-surface-WoQWso",
	actions: "pgm-actions-HQnnGx",
	title: "pgm-title-isMWIx",
	text: "pgm-text-RXFeJw"
}, Rr = 150, zr = a(function(e, t) {
	let { children: r, text: i, title: a, actions: o, persistent: s = !!o, placement: c = "bottom-start", open: u, onOpenChange: d, label: h, surfaceClassName: g, className: y, onMouseEnter: b, onMouseLeave: x, onFocus: S, onBlur: C, onKeyDown: w, ...T } = e, E = Ne(), D = p(null), O = p(), [k, A] = m(!1), j = u ?? k, M = f(() => N(D, t), [t]), P = (e) => {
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
			x?.(e), clearTimeout(O.current), O.current = setTimeout(() => P(!1), Rr);
		},
		onFocus: (e) => {
			S?.(e), P(!0);
		}
	};
	return /* @__PURE__ */ v("span", {
		...T,
		...L,
		ref: M,
		className: [Lr.anchor, y].filter(Boolean).join(" "),
		onBlur: (e) => {
			C?.(e), !s && !e.currentTarget.contains(e.relatedTarget) && P(!1);
		},
		onKeyDown: (e) => {
			w?.(e), e.key === "Escape" && j && (e.stopPropagation(), P(!1), s && D.current?.querySelector("[aria-haspopup]")?.focus());
		},
		children: [I, j && /* @__PURE__ */ _(Br, {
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
function Br({ id: e, anchor: t, placement: n, persistent: r, title: i, text: a, actions: o, label: s, className: c, onOutside: l, onEnter: u }) {
	let { ref: d } = It({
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
			Nt.popover,
			Lr.surface,
			c
		].filter(Boolean).join(" "),
		onMouseEnter: u,
		children: [
			i && /* @__PURE__ */ _("span", {
				id: f,
				className: Lr.title,
				children: i
			}),
			/* @__PURE__ */ _("span", {
				className: Lr.text,
				children: a
			}),
			o && /* @__PURE__ */ _("span", {
				className: Lr.actions,
				children: o
			})
		]
	});
}
var Vr = {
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
}, Hr = /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: "search"
});
function Ur(e, t) {
	let { label: n, value: r, onChange: i, onSubmit: a, suggestions: o, onSuggestionSelect: s, placeholder: c, name: u, disabled: d = !1, autoFocus: h, loading: g = !1, loadingText: y = "Buscando…", emptyText: b, suggestionsLabel: x = "Sugestões", supportingText: S, leading: C = Hr, trailing: w, clearLabel: T = "Limpar busca", size: E = "medium", fullWidth: D = !1, inputProps: O, id: k, className: j, onBlur: M, ...P } = e, F = Ne(k), I = p(null), L = p(null), ee = f(() => N(L, t), [t]), [R, z] = m(!1), [B, te] = m(!1), [ne, re] = m(-1), ie = o ?? [], V = ie.map((e, t) => e.disabled ? -1 : t).filter((e) => e >= 0), ae = !!b && !g && r.trim() !== "" && o !== void 0 && ie.length === 0, H = o !== void 0 && (ie.length > 0 || g || ae), U = R && !B && !d && H, W = `${F}-list`, oe = `${F}-helper`, se = (e) => `${F}-option-${e}`;
	l(() => re(-1), [o]);
	let ce = () => {
		te(!0), re(-1);
	}, le = (e) => {
		e.disabled || (s?.(e), ce());
	}, G = (e) => {
		if (!V.length) return;
		let t = V.indexOf(ne), n = t === -1 ? e === 1 ? 0 : V.length - 1 : (t + e + V.length) % V.length;
		re(V[n]);
	}, ue = (e) => {
		if (O?.onKeyDown?.(e), !e.defaultPrevented) {
			if (e.key === "ArrowDown" || e.key === "ArrowUp") {
				if (e.preventDefault(), !U) {
					te(!1);
					return;
				}
				G(e.key === "ArrowDown" ? 1 : -1);
			} else if (e.key === "Enter") {
				if (e.nativeEvent.isComposing) return;
				e.preventDefault(), U && ne >= 0 && ie[ne] ? le(ie[ne]) : (a?.(r), ce());
			} else e.key === "Escape" ? U ? (e.preventDefault(), e.stopPropagation(), ce()) : r && (e.preventDefault(), e.stopPropagation(), i("")) : e.key === "Tab" && ce();
		}
	};
	return /* @__PURE__ */ v("div", {
		...P,
		role: "search",
		className: [
			Vr.search,
			E === "small" ? Vr.small : void 0,
			D ? Vr.fullWidth : void 0,
			d ? Vr.disabled : void 0,
			j
		].filter(Boolean).join(" "),
		onBlur: (e) => {
			M?.(e), e.currentTarget.contains(e.relatedTarget) || (z(!1), re(-1));
		},
		children: [
			/* @__PURE__ */ v("div", {
				ref: I,
				className: [Vr.bar, U ? Vr.open : void 0].filter(Boolean).join(" "),
				onClick: () => L.current?.focus(),
				children: [
					C && /* @__PURE__ */ _("span", {
						className: Vr.leading,
						"aria-hidden": "true",
						children: C
					}),
					/* @__PURE__ */ _("input", {
						...O,
						ref: ee,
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
						"aria-expanded": o === void 0 ? void 0 : U,
						"aria-controls": U ? W : void 0,
						"aria-activedescendant": U && ne >= 0 ? se(ne) : void 0,
						"aria-describedby": [O?.["aria-describedby"], S ? oe : void 0].filter(Boolean).join(" ") || void 0,
						className: [Vr.input, O?.className].filter(Boolean).join(" "),
						onChange: (e) => {
							te(!1), i(e.target.value);
						},
						onFocus: (e) => {
							O?.onFocus?.(e), z(!0), te(!1);
						},
						onKeyDown: ue
					}),
					r && !d && /* @__PURE__ */ _(A, {
						size: "small",
						label: T,
						icon: /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							children: "close"
						}),
						onClick: (e) => {
							e.stopPropagation(), i(""), te(!1), L.current?.focus();
						}
					}),
					w && /* @__PURE__ */ _("span", {
						className: Vr.trailing,
						onClick: (e) => e.stopPropagation(),
						children: w
					})
				]
			}),
			U && /* @__PURE__ */ v(Wr, {
				anchor: I,
				onOutside: ce,
				children: [
					g && /* @__PURE__ */ _(vn, {
						className: Vr.progress,
						label: y
					}),
					ie.length > 0 && /* @__PURE__ */ _("ul", {
						id: W,
						role: "listbox",
						"aria-label": x,
						className: Vr.listbox,
						children: ie.map((e, t) => /* @__PURE__ */ v("li", {
							id: se(t),
							role: "option",
							"aria-selected": t === ne,
							"aria-disabled": e.disabled || void 0,
							className: [Vr.option, t === ne ? Vr.active : void 0].filter(Boolean).join(" "),
							onMouseDown: (e) => e.preventDefault(),
							onMouseMove: () => !e.disabled && t !== ne && re(t),
							onClick: () => le(e),
							children: [
								e.leading && /* @__PURE__ */ _("span", {
									className: Vr.optionLeading,
									children: e.leading
								}),
								/* @__PURE__ */ v("span", {
									className: Vr.optionText,
									children: [/* @__PURE__ */ _("span", {
										className: Vr.optionLabel,
										children: e.label
									}), e.supportingText && /* @__PURE__ */ _("span", {
										className: Vr.optionSupporting,
										children: e.supportingText
									})]
								}),
								e.trailing && /* @__PURE__ */ _("span", {
									className: Vr.optionTrailing,
									children: e.trailing
								})
							]
						}, e.key))
					}),
					g && ie.length === 0 && /* @__PURE__ */ _("div", {
						className: Vr.status,
						role: "status",
						children: y
					}),
					ae && /* @__PURE__ */ _("div", {
						className: Vr.status,
						role: "status",
						children: b
					})
				]
			}),
			S && /* @__PURE__ */ _("div", {
				id: oe,
				className: Vr.helper,
				children: S
			})
		]
	});
}
function Wr({ anchor: e, onOutside: t, children: n }) {
	let { ref: r } = It({
		open: !0,
		anchor: e,
		onOutside: t,
		offset: 0,
		matchWidth: "exact"
	});
	return /* @__PURE__ */ _("div", {
		ref: r,
		className: `${Nt.popover} ${Vr.panel}`,
		onMouseDown: (e) => e.preventDefault(),
		children: n
	});
}
var Gr = a(Ur), Kr = {
	group: "pgm-group-DDiQ4f",
	segment: "pgm-segment-z7WWtt",
	selected: "pgm-selected-iv6Cfo",
	label: "pgm-label-Zmq0-3",
	icon: "pgm-icon-Zq9ocw"
}, qr = a(function(e, t) {
	let { options: n, label: r, density: i, disabled: a = !1, className: o, multiple: s, value: c, onChange: l, onKeyDown: u, ...d } = e, m = p(null), h = f(() => N(m, t), [t]), g = e.multiple ? e.value : e.value === null ? [] : [e.value], y = (e) => g.includes(e), b = e.multiple ? void 0 : (n.find((e) => y(e.value) && !e.disabled) ?? n.find((e) => !e.disabled))?.value, x = (t) => {
		if (!(a || t.disabled)) {
			if (e.multiple) {
				let r = y(t.value) ? e.value.filter((e) => e !== t.value) : n.filter((n) => n.value === t.value || e.value.includes(n.value)).map((e) => e.value);
				e.onChange(r);
			} else y(t.value) || e.onChange(t.value);
		}
	}, S = (t) => {
		if (e.multiple) return;
		let r = Vn(Array.from(m.current?.querySelectorAll("[role=\"radio\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, t.key);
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
		className: [Kr.group, o].filter(Boolean).join(" "),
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
				className: [Kr.segment, n ? Kr.selected : void 0].filter(Boolean).join(" "),
				onClick: () => x(t),
				children: [i && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Kr.icon}`,
					children: i
				}), t.label && /* @__PURE__ */ _("span", {
					className: Kr.label,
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
function Jr(e) {
	return typeof e == "object" && !!e && Array.isArray(e.options);
}
var Yr = (e) => typeof e == "object" && e && "label" in e ? String(e.label) : String(e), Xr = (e) => typeof e == "object" && e && "value" in e ? String(e.value) : String(e), Zr = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), Qr = (e) => `Criar "${e}"`;
function $r(e, t) {
	let { label: n, options: r = [], getOptionLabel: i = Yr, getOptionValue: a = Xr, getOptionDescription: o, isOptionDisabled: s, searchable: c = !1, loadOptions: u, minQueryLength: d = 0, debounce: h = 300, clearable: y = !1, placeholder: b, id: x, name: S, required: C, disabled: w = !1, error: T, supportingText: E, leadingIcon: D, density: O, className: k, noOptionsText: j = "Nenhuma opção encontrada", loadingText: M = "Carregando opções", minQueryText: P, clearLabel: F = "Limpar seleção", creatable: I = !1, onCreateOption: L, formatCreateLabel: ee = Qr, optionActions: R, optionActionsLabel: z, optionActionsHint: B = "Seta para a direita abre as ações da opção", onBlur: te, style: ne, multiple: re, value: ie, onChange: V, ...ae } = e, H = Ne(x), U = `${H}-listbox`, W = c || !!u || I, oe = z ?? ((e) => `Ações de ${i(e)}`), se = e.multiple ? e.value : e.value === null ? [] : [e.value], ce = new Set(se.map(a)), le = se.length > 0, G = p(null), ue = p(null), de = p(null), [K, fe] = m(!1), [q, pe] = m(null), [me, he] = m(-1), [ge, _e] = m([]), [ve, ye] = m(!1), [be, xe] = m(!1), [Se, Ce] = m(null), we = p(null), Te = p(null), Ee = p(!1), De = p(0), Oe = p(e);
	Oe.current = e;
	let ke = q ?? "", Ae = !!u && ke.length < d;
	l(() => {
		if (!u || !K) return;
		if (Ae) {
			_e([]), ye(!1);
			return;
		}
		let e = ++De.current;
		ye(!0);
		let t = setTimeout(() => {
			u(ke).then((t) => {
				e === De.current && _e(t);
			}).catch(() => {
				e === De.current && _e([]);
			}).finally(() => {
				e === De.current && ye(!1);
			});
		}, ke ? h : 0);
		return () => clearTimeout(t);
	}, [
		u,
		K,
		ke,
		Ae,
		h
	]);
	let je = u ? ge : r, { rows: Me, flat: Pe } = f(() => {
		let e = (c || I) && !u && ke ? zn(ke) : "", t = (t) => !e || zn(i(t)).includes(e), n = [], r = [];
		return je.forEach((e, i) => {
			if (Jr(e)) {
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
		je,
		c,
		I,
		u,
		ke,
		i
	]), Fe = ke.trim(), Ie = I && !!L && Fe.length > 0 && !ve && !be && !Pe.some((e) => zn(i(e)) === zn(Fe)), Le = Ie ? Pe.length : -1, Re = Pe.length + +!!Ie, ze = (e) => e === Le || e >= 0 && e < Pe.length && !s?.(Pe[e]), Be = () => {
		for (let e = 0; e < Re; e += 1) if (ze(e)) return e;
		return -1;
	}, Ve = () => {
		for (let e = Re - 1; e >= 0; --e) if (ze(e)) return e;
		return -1;
	}, He = (e, t) => {
		for (let n = 1; n <= Re; n += 1) {
			let r = (e + t * n + Re) % Re;
			if (ze(r)) return r;
		}
		return -1;
	};
	l(() => {
		K && me >= Re && he(Be());
	}, [Re, K]), l(() => {
		if (!K || me < 0) return;
		let e = document.getElementById(`${H}-option-${me}`);
		typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "nearest" });
	}, [
		me,
		K,
		H
	]);
	let Ue = () => {
		fe(!1), he(-1), pe(null), Ce(null);
	}, { ref: We } = It({
		open: K,
		anchor: ue,
		matchWidth: !0,
		onOutside: (e) => {
			Te.current?.contains(e.target) || Ue();
		}
	}), Ge = (e) => {
		if (w || K) return;
		fe(!0);
		let t = Pe.findIndex((e) => ce.has(a(e)));
		he(e === "last" ? Ve() : t >= 0 && ze(t) ? t : Be());
	}, Ke = (e) => {
		if (s?.(e)) return;
		let t = Oe.current, n = a(e);
		if (t.multiple) {
			let r = t.value.some((e) => a(e) === n) ? t.value.filter((e) => a(e) !== n) : [...t.value, e];
			t.onChange(r), W && pe(null);
		} else t.onChange(e), Ue();
	}, qe = () => {
		if (!Ie || !L) return;
		let e = L(Fe), t = (e) => {
			xe(!1), pe(null), e != null && Ke(e);
		};
		e && typeof e.then == "function" ? (xe(!0), e.then(t, () => xe(!1))) : t(e);
	}, Je = (e) => {
		e === Le ? qe() : e >= 0 && e < Pe.length && Ke(Pe[e]);
	}, Ye = (e) => R && e >= 0 && e < Pe.length ? R(Pe[e]) : [], Xe = (e) => {
		Ye(e).length && (we.current = document.getElementById(`${H}-option-${e}-actions`) ?? document.getElementById(`${H}-option-${e}`), Ee.current = !1, he(e), Ce(e));
	}, Ze = () => {
		Ce(null), Ee.current && Ue(), Ee.current = !1, G.current?.focus();
	}, Qe = (t) => {
		e.multiple && (e.onChange(e.value.filter((e) => a(e) !== a(t))), G.current?.focus());
	}, $e = () => {
		e.multiple ? e.onChange([]) : e.onChange(null), pe(null), G.current?.focus();
	}, et = (t) => {
		let n = t.key;
		if (n === "ArrowDown" || n === "ArrowUp") t.preventDefault(), K ? he((e) => He(e < 0 ? n === "ArrowDown" ? -1 : 0 : e, n === "ArrowDown" ? 1 : -1)) : Ge(n === "ArrowUp" ? "last" : "first");
		else if ((n === "Home" || n === "End") && K && !W) t.preventDefault(), he(n === "Home" ? Be() : Ve());
		else if (n === "Enter" || n === " " && !W) K && me >= 0 ? (t.preventDefault(), Je(me)) : !K && !W && (t.preventDefault(), Ge());
		else if (n === "ArrowRight" && K && me >= 0 && Ye(me).length > 0 && (!W || t.target.selectionStart === t.target.value.length)) t.preventDefault(), Xe(me);
		else if (n === "Escape") K && (t.preventDefault(), t.stopPropagation(), Ue());
		else if (n === "Tab") K && Ue();
		else if (n === "Backspace" && e.multiple && W && !ke && e.value.length) Qe(e.value[e.value.length - 1]);
		else if (!W && n.length === 1 && /\S/.test(n) && !t.ctrlKey && !t.metaKey && !t.altKey) {
			let e = zn(n), t = me < 0 ? -1 : me;
			for (let n = 1; n <= Pe.length; n += 1) {
				let r = (t + n) % Pe.length;
				if (ze(r) && zn(i(Pe[r])).startsWith(e)) {
					K || fe(!0), he(r);
					break;
				}
			}
		}
	}, J = !e.multiple && e.value !== null ? i(e.value) : "", rt = e.multiple ? e.maxChips === void 0 ? e.value : e.value.slice(0, e.maxChips) : [], it = e.multiple ? e.value.length - rt.length : 0, at = K && me >= 0 ? `${H}-option-${me}` : void 0, ot = e.multiple && (rt.length > 0 || it > 0) && /* @__PURE__ */ v(g, { children: [rt.map((e) => /* @__PURE__ */ _(tt, {
		variant: "input",
		disabled: w,
		tabIndex: -1,
		onRemove: () => Qe(e),
		removeLabel: `Remover ${i(e)}`,
		className: Q.chip,
		children: i(e)
	}, a(e))), it > 0 && /* @__PURE__ */ v("span", {
		className: Q.more,
		children: ["+", it]
	})] }), st = (t, n) => {
		let r = ce.has(a(t)), c = !!s?.(t), l = o?.(t), u = R ? R(t) : [];
		return /* @__PURE__ */ v("div", {
			id: `${H}-option-${n}`,
			role: "option",
			"aria-selected": r,
			"aria-disabled": c || void 0,
			"aria-describedby": u.length ? `${H}-actions-hint` : void 0,
			className: [
				Q.option,
				n === me ? Q.active : void 0,
				r ? Q.selected : void 0
			].filter(Boolean).join(" "),
			onMouseDown: (e) => e.preventDefault(),
			onMouseMove: () => {
				!c && n !== me && he(n);
			},
			onClick: () => Ke(t),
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
					id: `${H}-option-${n}-actions`,
					"aria-hidden": "true",
					title: oe(t),
					className: [Q.optionActions, Se === n ? Q.optionActionsOpen : void 0].filter(Boolean).join(" "),
					onMouseDown: (e) => e.preventDefault(),
					onClick: (e) => {
						e.stopPropagation(), Se === n ? Ze() : Xe(n);
					},
					children: /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "more_vert"
					})
				})
			]
		}, `${a(t)}-${n}`);
	}, ct = Se !== null && Se < Pe.length ? Pe[Se] : null, lt = ve ? M : Ae ? P ?? `Digite pelo menos ${d} caracteres` : Pe.length === 0 && !Ie ? j : null;
	return /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ _(nt, {
			id: H,
			label: n,
			required: C,
			disabled: w,
			error: T,
			supportingText: E,
			leadingIcon: D,
			placeholder: b,
			floating: le || K || !!ke || e.multiple && le,
			focused: K,
			density: O,
			style: ne,
			className: [
				k,
				Q.select,
				e.multiple ? Q.multiple : void 0
			].filter(Boolean).join(" "),
			bodyClassName: e.multiple ? Q.body : void 0,
			containerRef: (e) => {
				ue.current = e;
			},
			trailing: /* @__PURE__ */ v("span", {
				className: Q.trailing,
				children: [y && le && !w && /* @__PURE__ */ _(A, {
					label: F,
					icon: Zr("close"),
					size: "extra-small",
					tabIndex: -1,
					onClick: $e
				}), /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Q.arrow} ${K ? Q.arrowOpen : ""}`,
					onMouseDown: (e) => {
						e.preventDefault(), K ? Ue() : (G.current?.focus(), Ge());
					},
					children: "arrow_drop_down"
				})]
			}),
			children: (n) => W ? /* @__PURE__ */ v(g, { children: [ot, /* @__PURE__ */ _("input", {
				...ae,
				...n,
				ref: N(t, G),
				role: "combobox",
				"aria-autocomplete": "list",
				"aria-expanded": K,
				"aria-controls": K ? U : void 0,
				"aria-activedescendant": at,
				autoComplete: "off",
				disabled: w,
				required: C && !le,
				value: q ?? (K ? "" : J),
				placeholder: le && e.multiple ? "" : n.placeholder,
				className: [n.className, Q.search].join(" "),
				onChange: (e) => {
					pe(e.target.value), K || fe(!0), he(0);
				},
				onClick: () => Ge(),
				onKeyDown: et,
				onBlur: (e) => {
					K || pe(null), te?.(e);
				}
			})] }) : /* @__PURE__ */ v(g, { children: [ot, /* @__PURE__ */ _("div", {
				...ae,
				id: n.id,
				ref: N(t, G),
				role: "combobox",
				tabIndex: w ? -1 : 0,
				"aria-labelledby": `${H}-label`,
				"aria-describedby": n["aria-describedby"],
				"aria-invalid": n["aria-invalid"],
				"aria-required": C || void 0,
				"aria-disabled": w || void 0,
				"aria-haspopup": "listbox",
				"aria-expanded": K,
				"aria-controls": K ? U : void 0,
				"aria-activedescendant": at,
				className: [n.className, Q.trigger].join(" "),
				onClick: () => K ? Ue() : Ge(),
				onKeyDown: et,
				onBlur: te,
				children: J || (!le && b ? /* @__PURE__ */ _("span", {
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
		K && /* @__PURE__ */ v("div", {
			ref: N(We, de),
			id: U,
			role: "listbox",
			"aria-labelledby": `${H}-label`,
			"aria-multiselectable": e.multiple || void 0,
			"aria-busy": ve || void 0,
			className: `${Nt.popover} ${Q.listbox}`,
			children: [
				ve && /* @__PURE__ */ _(vn, {
					label: M,
					className: Q.progress
				}),
				Me.map((e) => e.kind === "group" ? /* @__PURE__ */ v("div", {
					role: "group",
					"aria-labelledby": `${H}-group-${e.key}`,
					className: Q.group,
					children: [/* @__PURE__ */ _("div", {
						id: `${H}-group-${e.key}`,
						role: "presentation",
						className: Q.groupLabel,
						children: e.label
					}), e.options.map(({ option: e, index: t }) => st(e, t))]
				}, e.key) : st(e.option, e.index)),
				Ie && /* @__PURE__ */ v("div", {
					id: `${H}-option-${Le}`,
					role: "option",
					"aria-selected": !1,
					className: [
						Q.option,
						Q.create,
						Le === me ? Q.active : void 0
					].filter(Boolean).join(" "),
					onMouseDown: (e) => e.preventDefault(),
					onMouseMove: () => {
						Le !== me && he(Le);
					},
					onClick: qe,
					children: [/* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${Q.createIcon}`,
						children: "add"
					}), /* @__PURE__ */ _("span", {
						className: Q.optionText,
						children: /* @__PURE__ */ _("span", {
							className: Q.optionLabel,
							children: ee(Fe)
						})
					})]
				}),
				be && /* @__PURE__ */ _(vn, {
					label: M,
					className: Q.progress
				}),
				lt && /* @__PURE__ */ _("div", {
					role: "status",
					className: Q.status,
					children: lt
				})
			]
		}),
		K && R && /* @__PURE__ */ _("span", {
			id: `${H}-actions-hint`,
			hidden: !0,
			children: B
		}),
		K && ct !== null && /* @__PURE__ */ _(qn, {
			ref: Te,
			open: !0,
			anchor: we,
			placement: "bottom-end",
			label: oe(ct),
			onClose: Ze,
			onKeyDown: (e) => {
				e.key === "ArrowLeft" ? (e.preventDefault(), Ze()) : e.key === "Tab" && (Ee.current = !0);
			},
			children: R(ct).map((e) => /* @__PURE__ */ _(Xn, {
				icon: e.icon,
				destructive: e.destructive,
				disabled: e.disabled,
				onSelect: () => {
					Ee.current = !0, e.onSelect(ct);
				},
				children: e.label
			}, e.label))
		})
	] });
}
var ei = a($r), ti = {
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
}, ni = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), ri = a(function(e, t) {
	let { open: n, onClose: r, title: i, label: a, modal: o = !0, side: s = "end", width: c, onBack: l, backLabel: d = "Voltar", closeLabel: p = "Fechar", headerActions: m, actions: h, dismissible: g = !0, className: y, style: b, children: x, ...S } = e, C = u(), w = R(o && n, r, g), T = f(() => N(w.ref, t), [w.ref, t]), E = z("x", s === "end" ? 1 : -1, () => g && r(), 80), D = c ? {
		...b,
		"--pgm-side-sheet-width": c
	} : b, O = [
		ti.sheet,
		o ? ti.modal : ti.standard,
		s === "start" ? ti.start : ti.end,
		y
	].filter(Boolean).join(" "), k = /* @__PURE__ */ v("div", {
		className: ti.surface,
		...o ? E : {},
		children: [
			/* @__PURE__ */ v("div", {
				className: ti.header,
				children: [
					l && /* @__PURE__ */ _(A, {
						icon: ni("arrow_back"),
						label: d,
						onClick: l
					}),
					i && /* @__PURE__ */ _("h2", {
						id: C,
						className: ti.title,
						children: i
					}),
					!i && /* @__PURE__ */ _("span", { className: ti.spacer }),
					m,
					(!o || g) && /* @__PURE__ */ _(A, {
						icon: ni("close"),
						label: p,
						onClick: r
					})
				]
			}),
			/* @__PURE__ */ _("div", {
				className: ti.content,
				children: x
			}),
			h && /* @__PURE__ */ _("div", {
				className: ti.actions,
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
}), ii = {
	region: "pgm-region-Y66iVb",
	snackbar: "pgm-snackbar-I-JX2X",
	enter: "pgm-enter-6rLKDE",
	message: "pgm-message-Xwrtgt",
	actions: "pgm-actions-Kx-izP",
	action: "pgm-action-juIsxJ",
	close: "pgm-close-A504Kf"
}, ai = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" })
}), oi = a(function(e, t) {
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
		className: [ii.region, c].filter(Boolean).join(" "),
		role: "status",
		"aria-live": "polite",
		children: n && /* @__PURE__ */ v("div", {
			className: ii.snackbar,
			children: [/* @__PURE__ */ _("span", {
				className: ii.message,
				children: n
			}), (a || o) && /* @__PURE__ */ v("span", {
				className: ii.actions,
				children: [a && /* @__PURE__ */ _("button", {
					type: "button",
					className: ii.action,
					onClick: () => {
						a.onClick(), r();
					},
					children: a.label
				}), o && /* @__PURE__ */ _(A, {
					size: "small",
					label: o,
					icon: ai,
					className: ii.close,
					onClick: r
				})]
			})]
		}, s)
	});
}), si = r(null);
function ci({ duration: e, closeLabel: t, children: n }) {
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
	return /* @__PURE__ */ v(si.Provider, {
		value: u,
		children: [n, /* @__PURE__ */ _(oi, {
			message: o ? o.message : null,
			messageKey: o?.id,
			action: o?.action,
			duration: o?.duration ?? e,
			closeLabel: o?.closeLabel ?? t,
			onClose: l
		})]
	});
}
function li() {
	let e = c(si);
	if (!e) throw Error("useSnackbar precisa estar dentro de um SnackbarProvider.");
	return e;
}
var ui = {
	split: "pgm-split-aKEC3H",
	large: "pgm-large-zWF9b0",
	extraLarge: "pgm-extraLarge-f-lkcs",
	leading: "pgm-leading--USMiv",
	trailing: "pgm-trailing-7XMfoB",
	open: "pgm-open-ZCGmpU",
	arrow: "pgm-arrow-q8aas4"
}, di = {
	"extra-small": void 0,
	small: void 0,
	medium: void 0,
	large: ui.large,
	"extra-large": ui.extraLarge
}, fi = a(function(e, t) {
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
			ui.split,
			di[l],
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
				className: ui.leading,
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
					className: `material-symbols-rounded ${ui.arrow}`,
					children: "arrow_drop_down"
				}),
				className: [ui.trailing, w ? ui.open : void 0].filter(Boolean).join(" "),
				onClick: () => E((e) => !e)
			}),
			/* @__PURE__ */ _(qn, {
				open: w,
				onClose: () => E(!1),
				anchor: C,
				placement: g,
				label: h,
				children: r
			})
		]
	});
}), pi = {
	tag: "pgm-tag-PW9rmB",
	dot: "pgm-dot-3stUL1",
	success: "pgm-success-iYRmcW",
	warning: "pgm-warning-qwxvaw",
	error: "pgm-error-fUOr0Y",
	info: "pgm-info-NJ1r0x",
	secondary: "pgm-secondary-3diook",
	neutral: "pgm-neutral-UKiuwX"
}, mi = {
	success: pi.success,
	warning: pi.warning,
	error: pi.error,
	info: pi.info,
	secondary: pi.secondary,
	neutral: pi.neutral
}, hi = a(function(e, t) {
	let { tone: n = "neutral", dot: r = !0, className: i, children: a, ...o } = e;
	return /* @__PURE__ */ v("span", {
		...o,
		ref: t,
		className: [
			pi.tag,
			mi[n],
			i
		].filter(Boolean).join(" "),
		children: [r && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: pi.dot
		}), a]
	});
}), gi = {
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
}, _i = (e, t) => `Etapa ${e} de ${t}`, vi = a(function(e, t) {
	let { steps: n, active: r, onStepClick: i, orientation: a = "horizontal", label: o = "Etapas", stateLabels: s = {}, formatProgress: c = _i, className: l, ...u } = e, d = {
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
			gi.stepper,
			a === "vertical" ? gi.vertical : gi.horizontal,
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("p", {
			className: gi.progress,
			"aria-hidden": "true",
			children: c(f + 1, n.length)
		}), /* @__PURE__ */ _("ol", {
			className: gi.list,
			children: n.map((e, t) => {
				let r = e.error ? "error" : t < f ? "complete" : t === f ? "current" : "upcoming", a = !!i && !e.disabled && t !== f && (t < f || e.error), o = r === "complete" ? d.complete : r === "current" ? d.current : r === "error" ? d.error : void 0, s = /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
					className: gi.marker,
					"aria-hidden": "true",
					children: r === "complete" ? /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "check"
					}) : r === "error" ? /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "priority_high"
					}) : t + 1
				}), /* @__PURE__ */ v("span", {
					className: gi.text,
					children: [/* @__PURE__ */ v("span", {
						className: gi.label,
						children: [e.label, o && /* @__PURE__ */ v("span", {
							className: gi.visuallyHidden,
							children: [
								" (",
								o,
								")"
							]
						})]
					}), (e.supportingText || e.optional) && /* @__PURE__ */ _("span", {
						className: gi.supporting,
						children: e.supportingText ?? d.optional
					})]
				})] });
				return /* @__PURE__ */ v("li", {
					className: [
						gi.step,
						gi[r],
						e.disabled ? gi.disabled : void 0
					].filter(Boolean).join(" "),
					"aria-current": r === "current" || e.error && t === f ? "step" : void 0,
					children: [a ? /* @__PURE__ */ _("button", {
						type: "button",
						className: gi.button,
						onClick: () => i?.(t),
						children: s
					}) : /* @__PURE__ */ _("span", {
						className: gi.button,
						children: s
					}), t < n.length - 1 && /* @__PURE__ */ _("span", {
						className: gi.connector,
						"aria-hidden": "true"
					})]
				}, e.key ?? t);
			})
		})]
	});
}), yi = {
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
}, bi = a(function(e, t) {
	let { id: n, label: r, icons: i = !1, labelPlacement: a = "end", disabled: o, className: s, style: c, ...l } = e, u = Ne(n);
	return /* @__PURE__ */ v("label", {
		htmlFor: u,
		style: c,
		className: [
			yi.root,
			i ? yi.withIcons : void 0,
			a === "start" ? yi.labelStart : void 0,
			o ? yi.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("span", {
			className: yi.track,
			children: [/* @__PURE__ */ _("input", {
				...l,
				ref: t,
				id: u,
				type: "checkbox",
				role: "switch",
				disabled: o,
				className: yi.input
			}), /* @__PURE__ */ _("span", {
				className: yi.handle,
				"aria-hidden": "true",
				children: i && /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
					className: `material-symbols-rounded ${yi.icon} ${yi.on}`,
					children: "check"
				}), /* @__PURE__ */ _("span", {
					className: `material-symbols-rounded ${yi.icon} ${yi.off}`,
					children: "close"
				})] })
			})]
		}), r && /* @__PURE__ */ _("span", {
			className: yi.label,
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
}, xi = r("body"), Si = {
	start: $.alignStart,
	center: $.alignCenter,
	end: $.alignEnd
}, Ci = (...e) => e.filter(Boolean).join(" "), wi = a(function({ caption: e, showCaption: t = !1, toolbar: n, footer: r, afterTable: i, density: a, tableClassName: o, className: s, children: c, ...l }, u) {
	return /* @__PURE__ */ v("div", {
		...l,
		ref: u,
		className: Ci($.container, s),
		"data-pgm-density": a === void 0 ? void 0 : String(a),
		children: [
			n,
			/* @__PURE__ */ _("div", {
				className: $.scroll,
				children: /* @__PURE__ */ v("table", {
					className: Ci($.table, o),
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
}), Ti = a(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ _("div", {
		...t,
		ref: n,
		className: Ci($.toolbar, e)
	});
}), Ei = a(function(e, t) {
	return /* @__PURE__ */ _(xi.Provider, {
		value: "head",
		children: /* @__PURE__ */ _("thead", {
			...e,
			ref: t
		})
	});
}), Di = a(function(e, t) {
	return /* @__PURE__ */ _(xi.Provider, {
		value: "body",
		children: /* @__PURE__ */ _("tbody", {
			...e,
			ref: t
		})
	});
}), Oi = a(function(e, t) {
	return /* @__PURE__ */ _(xi.Provider, {
		value: "foot",
		children: /* @__PURE__ */ _("tfoot", {
			...e,
			ref: t
		})
	});
}), ki = "a, button, input, select, textarea, label, [role=\"button\"], [role=\"menuitem\"], [role=\"checkbox\"], [contenteditable=\"true\"]", Ai = a(function({ selected: e, total: t, onActivate: n, className: r, onClick: i, onKeyDown: a, tabIndex: o, ...s }, l) {
	let u = c(xi), d = (e, t) => {
		let n = e.closest?.(ki);
		return !!(n && n !== t && t.contains(n));
	};
	return /* @__PURE__ */ _("tr", {
		...s,
		ref: l,
		"aria-selected": u === "body" && e !== void 0 ? e : void 0,
		tabIndex: n ? o ?? 0 : o,
		className: Ci(u === "head" ? $.headRow : $.row, e && $.selected, t && $.total, n && $.clickable, r),
		onClick: (e) => {
			i?.(e), !n || e.defaultPrevented || d(e.target, e.currentTarget) || n(e);
		},
		onKeyDown: (e) => {
			a?.(e), n && !e.defaultPrevented && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), n(e));
		}
	});
}), ji = a(function({ align: e, numeric: t = !1, header: n, width: r, srOnly: i = !1, className: a, style: o, scope: s, children: l, ...u }, d) {
	let f = c(xi), p = n ?? f === "head", m = p ? "th" : "td", h = e ?? (t ? "end" : "start");
	return /* @__PURE__ */ _(m, {
		...u,
		ref: d,
		scope: p ? s ?? (f === "head" ? "col" : "row") : void 0,
		style: r ? {
			width: r,
			...o
		} : o,
		className: Ci(f === "head" ? $.headerCell : $.cell, Si[h], t && $.numeric, p && f !== "head" && $.rowHeader, a),
		children: i ? /* @__PURE__ */ _("span", {
			className: $.visuallyHidden,
			children: l
		}) : l
	});
}), Mi = a(function({ checked: e, indeterminate: t = !1, disabled: n, label: r, onChange: i, inputProps: a, className: o, children: s, ...l }, u) {
	let d = c(xi);
	return /* @__PURE__ */ _(d === "head" ? "th" : "td", {
		...l,
		ref: u,
		scope: d === "head" ? "col" : void 0,
		className: Ci(d === "head" ? $.headerCell : $.cell, $.checkboxCell, o),
		children: /* @__PURE__ */ v("span", {
			className: $.checkboxWrap,
			children: [/* @__PURE__ */ _(Qe, {
				...a,
				"aria-label": r,
				checked: e,
				indeterminate: t,
				disabled: n,
				onChange: (e) => i(e.target.checked, e)
			}), s]
		})
	});
}), Ni = (e) => Array.from({ length: e }, (e, t) => t), Pi = "a, button, input, select, textarea, label, [role=\"button\"], [role=\"menuitem\"], [role=\"checkbox\"]", Fi = (e) => e === void 0 ? "Todos os resultados" : `Todos os ${e} resultados`;
function Ii({ caption: e, columns: t, rows: n, rowKey: r, loading: a = !1, loadingRows: o = 5, emptyState: s, renderCompactRow: c, toolbar: l, footer: u, density: d, totals: f, totalsLabel: h = "Total", onRowClick: y, rowProps: b, selectedKeys: x = [], onSelectionChange: S, isRowSelectable: C, getRowLabel: w, allResultsSelected: T = !1, onAllResultsSelectedChange: E, totalCount: D, selectionLabels: O = {}, className: k, ...j }, M) {
	let N = p(null), [P, F] = m(!1), I = !!S, L = !a && n.length === 0, ee = new Set(x), R = (e) => !C || C(e), z = n.filter(R).map(r), B = (e) => R(e) && (T || ee.has(r(e))), te = T || z.length > 0 && z.every((e) => ee.has(e)), ne = !te && z.some((e) => ee.has(e)), re = {
		header: O.header ?? "Selecionar todos da página",
		menu: O.menu ?? "Opções de seleção",
		page: O.page ?? "Todos da página",
		none: O.none ?? "Nenhum",
		all: O.all ?? Fi
	}, ie = (e) => w?.(e) ?? `Selecionar ${String(r(e))}`, V = (e) => S?.(Array.from(new Set(e))), ae = () => {
		T && E?.(!1);
	}, H = (e) => {
		e ? V([...x, ...z]) : (ae(), V(x.filter((e) => !z.includes(e))));
	}, U = (e, t) => {
		let n = r(e);
		T ? (ae(), V(t ? z : z.filter((e) => e !== n))) : V(t ? [...x, n] : x.filter((e) => e !== n));
	}, W = (e) => y ? (t) => y(e, t) : void 0, oe = t.length + +!!I, se = !!f && !a && n.length > 0, ce = /* @__PURE__ */ v(g, { children: [
		c && /* @__PURE__ */ v("ul", {
			className: $.compactList,
			"aria-label": e,
			children: [
				a && Ni(o).map((e) => /* @__PURE__ */ v("li", {
					className: $.compactItem,
					children: [/* @__PURE__ */ _(ir, {}), /* @__PURE__ */ _(ir, { width: "50%" })]
				}, `skeleton-${e}`)),
				!a && n.map((e) => {
					let t = B(e), n = W(e), i = c(e, { selected: t });
					return /* @__PURE__ */ _("li", {
						className: [
							$.compactItem,
							t && I ? $.selected : void 0,
							n ? $.clickable : void 0
						].filter(Boolean).join(" "),
						tabIndex: n ? 0 : void 0,
						onClick: (e) => {
							if (!n) return;
							let t = e.target.closest(Pi);
							t && e.currentTarget.contains(t) || n(e);
						},
						onKeyDown: (e) => {
							n && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), n(e));
						},
						children: I ? /* @__PURE__ */ v("div", {
							className: $.compactSelectable,
							children: [/* @__PURE__ */ _(Qe, {
								"aria-label": ie(e),
								checked: t,
								disabled: !R(e),
								onChange: (t) => U(e, t.target.checked)
							}), /* @__PURE__ */ _("div", {
								className: $.compactContent,
								children: i
							})]
						}) : i
					}, r(e));
				}),
				se && /* @__PURE__ */ _("li", {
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
		I && /* @__PURE__ */ v(qn, {
			open: P,
			onClose: () => F(!1),
			anchor: N,
			label: re.menu,
			children: [
				E && /* @__PURE__ */ _(Xn, {
					type: "radio",
					checked: T,
					onSelect: () => {
						E(!0), V([...x, ...z]);
					},
					children: re.all(D)
				}),
				/* @__PURE__ */ _(Xn, {
					type: "radio",
					checked: !T && te,
					onSelect: () => {
						let e = T ? z : [...x, ...z];
						ae(), V(e);
					},
					children: re.page
				}),
				/* @__PURE__ */ _(Xn, {
					type: "radio",
					checked: !T && x.length === 0,
					onSelect: () => {
						ae(), V([]);
					},
					children: re.none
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
			children: typeof s == "string" ? /* @__PURE__ */ _(nn, { title: s }) : s
		})
	] });
	return /* @__PURE__ */ v(wi, {
		...j,
		ref: M,
		"aria-busy": a,
		caption: e,
		toolbar: l ? /* @__PURE__ */ _(Ti, { children: l }) : void 0,
		footer: u,
		afterTable: ce,
		density: d,
		tableClassName: c ? $.hideOnCompact : void 0,
		className: k,
		children: [
			/* @__PURE__ */ _(Ei, { children: /* @__PURE__ */ v(Ai, { children: [I && /* @__PURE__ */ _(Mi, {
				label: re.header,
				checked: te,
				indeterminate: ne,
				disabled: a || z.length === 0,
				onChange: H,
				children: /* @__PURE__ */ _(A, {
					ref: N,
					size: "extra-small",
					label: re.menu,
					"aria-haspopup": "menu",
					"aria-expanded": P,
					disabled: a,
					icon: /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "arrow_drop_down"
					}),
					onClick: () => F((e) => !e)
				})
			}), t.map((e) => /* @__PURE__ */ _(ji, {
				align: e.align,
				numeric: e.numeric,
				width: e.width,
				srOnly: e.srOnlyHeader,
				children: e.header
			}, e.key))] }) }),
			/* @__PURE__ */ v(Di, { children: [a && Ni(o).map((e) => /* @__PURE__ */ _(Ai, { children: Array.from({ length: oe }, (e, t) => /* @__PURE__ */ _(ji, { children: /* @__PURE__ */ _(ir, {}) }, t)) }, `skeleton-${e}`)), !a && n.map((e, n) => {
				let a = B(e);
				return /* @__PURE__ */ i(Ai, {
					...b?.(e),
					key: r(e),
					selected: I ? a : void 0,
					onActivate: W(e)
				}, I && /* @__PURE__ */ _(Mi, {
					label: ie(e),
					checked: a,
					disabled: !R(e),
					onChange: (t) => U(e, t)
				}), t.map((t) => /* @__PURE__ */ _(ji, {
					align: t.align,
					numeric: t.numeric,
					children: t.render(e, n)
				}, t.key)));
			})] }),
			se && /* @__PURE__ */ _(Oi, { children: /* @__PURE__ */ v(Ai, {
				total: !0,
				children: [I && /* @__PURE__ */ _(ji, { "aria-hidden": "true" }), t.map((e, t) => /* @__PURE__ */ _(ji, {
					align: e.align,
					numeric: e.numeric,
					header: t === 0 && f[e.key] === void 0 || void 0,
					children: f[e.key] ?? (t === 0 ? h : null)
				}, e.key))]
			}) })
		]
	});
}
var Li = a(Ii), Ri = (e, t, n) => `${e}–${t} de ${n}`, zi = (e) => /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: e })
}), Bi = {
	first: "M6 18V6h2v12Zm11 0-6-6 6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
	previous: "M14 18 8 12l6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
	next: "M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6Z",
	last: "M6.6 18 5.2 16.6 9.8 12 5.2 7.4 6.6 6l6 6Zm9.4 0V6h2v12Z"
}, Vi = a(function({ page: e, perPage: t, total: n, onChange: r, perPageOptions: i, onPerPageChange: a, showFirstLast: o = !0, disabled: s = !1, label: c = "Paginação", previousLabel: l = "Página anterior", nextLabel: u = "Próxima página", firstLabel: d = "Primeira página", lastLabel: f = "Última página", perPageLabel: h = "Itens por página", formatRange: g = Ri, className: y, ...b }, x) {
	let S = Ne(), C = p(null), [w, E] = m(!1), D = !!(i?.length && a), O = D ? Math.min(t, ...i) : t;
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
				/* @__PURE__ */ _(qn, {
					open: w,
					onClose: () => E(!1),
					anchor: C,
					placement: "top-start",
					label: h,
					children: i.map((e) => /* @__PURE__ */ _(Xn, {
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
					icon: zi(Bi.first)
				}),
				/* @__PURE__ */ _(A, {
					label: l,
					tooltip: !0,
					disabled: P,
					onClick: () => r(j - 1),
					icon: zi(Bi.previous)
				}),
				/* @__PURE__ */ _(A, {
					label: u,
					tooltip: !0,
					disabled: F,
					onClick: () => r(j + 1),
					icon: zi(Bi.next)
				}),
				o && /* @__PURE__ */ _(A, {
					label: f,
					tooltip: !0,
					disabled: F,
					onClick: () => r(k),
					icon: zi(Bi.last)
				})
			]
		})]
	});
}), Hi = {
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
}, Ui = new Intl.NumberFormat("pt-BR"), Wi = a(function(e, t) {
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
		let t = Vn(Array.from(g.current?.querySelectorAll("[role=\"tab\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, e.key);
		t?.dataset.value && (e.preventDefault(), i(t.dataset.value));
	};
	return /* @__PURE__ */ v("div", {
		...m,
		ref: t,
		className: [
			Hi.tabs,
			Hi[o],
			f
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("div", {
			ref: g,
			role: "tablist",
			"aria-label": a,
			className: [
				Hi.tablist,
				s ? Hi.scrollable : Hi.fixed,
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
						Hi.tab,
						b ? Hi.stacked : void 0,
						d.tab
					].filter(Boolean).join(" "),
					onClick: () => {
						!e.disabled && !t && i(e.value);
					},
					children: /* @__PURE__ */ v("span", {
						className: Hi.content,
						children: [e.icon && /* @__PURE__ */ _("span", {
							"aria-hidden": "true",
							className: `material-symbols-rounded ${Hi.icon}`,
							children: e.icon
						}), /* @__PURE__ */ v("span", {
							className: Hi.labelRow,
							children: [/* @__PURE__ */ _("span", {
								className: Hi.label,
								children: e.label
							}), typeof e.count == "number" && /* @__PURE__ */ _("span", {
								className: Hi.count,
								children: Ui.format(e.count)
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
				className: [Hi.panel, d.panel].filter(Boolean).join(" "),
				children: e.content
			}, e.value);
		})]
	});
}), Gi = {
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
}, Ki = {
	pending: "schedule",
	running: "progress_activity",
	done: "check_circle",
	error: "error"
}, qi = (e, t, n) => {
	let r = [`${e} de ${n} concluídos`];
	return t && r.push(t === 1 ? "1 com erro" : `${t} com erro`), r.join(" · ");
}, Ji = a(function(e, t) {
	let { title: n, items: r, total: i, completed: a, failed: o, progress: s, supportingText: c, expanded: l, defaultExpanded: u = !1, onExpandedChange: d, onClose: f, onCancel: p, onRetry: h, actions: g, position: y = "fixed", labels: b = {}, className: x, ...S } = e, C = Ne(), [w, E] = m(u), D = l ?? w, O = r ?? [], k = i ?? O.length, j = o ?? O.filter((e) => e.status === "error").length, M = a ?? O.filter((e) => e.status === "done").length, N = k > 0 && M + j >= k, P = s ?? (k ? Math.round((M + j) / k * 100) : void 0), F = {
		pending: b.status?.pending ?? "Na fila",
		running: b.status?.running ?? "Em andamento",
		done: b.status?.done ?? "Concluído",
		error: b.status?.error ?? "Com erro"
	}, I = (b.summary ?? qi)(M, j, k), L = N ? j ? "error" : "done" : "running", ee = () => {
		l === void 0 && E(!D), d?.(!D);
	};
	return /* @__PURE__ */ v("section", {
		...S,
		ref: t,
		"aria-label": b.region ?? "Progresso da tarefa",
		className: [
			Gi.task,
			y === "fixed" ? Gi.fixed : void 0,
			Gi[L],
			x
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ v("div", {
				className: Gi.head,
				children: [
					/* @__PURE__ */ _("span", {
						className: Gi.stateIcon,
						"aria-hidden": "true",
						children: /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							children: L === "done" ? "check_circle" : L === "error" ? "error" : "sync"
						})
					}),
					/* @__PURE__ */ v("div", {
						className: Gi.titles,
						children: [/* @__PURE__ */ _("span", {
							className: Gi.title,
							"aria-live": "polite",
							children: n
						}), /* @__PURE__ */ _("span", {
							className: Gi.summary,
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
						onClick: ee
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
			!N && /* @__PURE__ */ _(vn, {
				className: Gi.progress,
				value: P,
				label: typeof n == "string" ? n : I
			}),
			D && O.length > 0 && /* @__PURE__ */ _("ul", {
				id: `${C}-items`,
				className: Gi.items,
				children: O.map((e) => /* @__PURE__ */ v("li", {
					className: [Gi.item, Gi[`item-${e.status}`]].join(" "),
					children: [
						/* @__PURE__ */ _("span", {
							className: Gi.itemIcon,
							"aria-hidden": "true",
							children: /* @__PURE__ */ _("span", {
								className: "material-symbols-rounded",
								children: Ki[e.status]
							})
						}),
						/* @__PURE__ */ v("span", {
							className: Gi.itemText,
							children: [/* @__PURE__ */ _("span", {
								className: Gi.itemLabel,
								children: e.label
							}), /* @__PURE__ */ _("span", {
								className: Gi.itemStatus,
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
				className: Gi.actions,
				children: [g, p && !N && /* @__PURE__ */ _(T, {
					variant: "text",
					size: "extra-small",
					onClick: p,
					children: b.cancel ?? "Cancelar"
				})]
			})
		]
	});
}), Yi = {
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
}, Xi = a(function(e, t) {
	let { label: n, density: r, className: i, children: a, ...o } = e;
	return /* @__PURE__ */ _("ol", {
		"aria-label": n,
		...o,
		ref: t,
		"data-pgm-density": r === void 0 ? void 0 : String(r),
		className: [Yi.timeline, i].filter(Boolean).join(" "),
		children: a
	});
}), Zi = a(function(e, t) {
	let { label: n, dateTime: r, headingLevel: i = 3, className: a, children: o, ...s } = e, c = `h${i}`;
	return /* @__PURE__ */ v("li", {
		...s,
		ref: t,
		className: [Yi.group, a].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _(c, {
			className: Yi.groupLabel,
			children: r ? /* @__PURE__ */ _("time", {
				dateTime: r,
				children: n
			}) : n
		}), /* @__PURE__ */ _("ol", {
			className: Yi.timeline,
			children: o
		})]
	});
}), Qi = {
	neutral: void 0,
	primary: Yi.primary,
	success: Yi.success,
	warning: Yi.warning,
	error: Yi.error
}, $i = a(function(e, t) {
	let { title: n, icon: r = "circle", tone: i = "neutral", supportingText: a, time: o, dateTime: s, actions: c, className: l, children: u, ...d } = e;
	return /* @__PURE__ */ v("li", {
		...d,
		ref: t,
		className: [
			Yi.item,
			Qi[i],
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("span", {
			className: Yi.dot,
			"aria-hidden": "true",
			children: typeof r == "string" ? /* @__PURE__ */ _("span", {
				className: "material-symbols-rounded",
				children: r
			}) : r
		}), /* @__PURE__ */ v("div", {
			className: Yi.body,
			children: [
				/* @__PURE__ */ v("div", {
					className: Yi.head,
					children: [/* @__PURE__ */ _("span", {
						className: Yi.title,
						children: n
					}), o && /* @__PURE__ */ _("span", {
						className: Yi.time,
						children: s ? /* @__PURE__ */ _("time", {
							dateTime: s,
							children: o
						}) : o
					})]
				}),
				a && /* @__PURE__ */ _("div", {
					className: Yi.supporting,
					children: a
				}),
				u && /* @__PURE__ */ _("div", {
					className: Yi.content,
					children: u
				}),
				c && /* @__PURE__ */ _("div", {
					className: Yi.actions,
					children: c
				})
			]
		})]
	});
}), ea = {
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
function ta(e, t) {
	let [n, r] = m(!1);
	return l(() => {
		if (!e) return;
		let n = t?.current ?? null, i = n ?? window, a = () => r((n ? n.scrollTop : window.scrollY) > 0);
		return a(), i.addEventListener("scroll", a, { passive: !0 }), () => i.removeEventListener("scroll", a);
	}, [e, t]), n;
}
var na = {
	small: ea.small,
	"center-aligned": ea.centerAligned
}, ra = a(function(e, t) {
	let { variant: n = "small", title: r, leading: i, actions: a, sticky: o = !1, scrolled: s, scrollTarget: c, className: l, children: u, ...d } = e, f = ta(s === void 0 && o, c), p = s ?? f;
	return /* @__PURE__ */ v("header", {
		...d,
		ref: t,
		"data-scrolled": p || void 0,
		className: [
			ea.bar,
			na[n],
			o ? ea.sticky : void 0,
			l
		].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ _("div", {
				className: ea.leading,
				children: i
			}),
			r && /* @__PURE__ */ _("div", {
				className: ea.title,
				children: r
			}),
			u && /* @__PURE__ */ _("div", {
				className: ea.content,
				children: u
			}),
			a && /* @__PURE__ */ _("div", {
				className: ea.actions,
				children: a
			})
		]
	});
});
export { on as Accordion, ue as ActionBar, se as AppShell, le as AppShellMenuButton, me as Avatar, _e as Badge, ye as BottomSheet, Se as Breadcrumb, T as Button, Be as CATEGORICAL_COLORS, ze as CHART_COLOR_FAMILIES, Ee as Callout, Ae as Card, Me as CardActions, je as CardHeader, Re as Carousel, Fe as CarouselItem, Qe as Checkbox, tt as Chip, _n as CircularProgress, Kt as DatePicker, qt as DateRangePicker, Xt as DescriptionList, en as DetailHeader, Mt as Dialog, nn as EmptyState, cn as ExpandableSection, fn as FAB, wn as FileItem, En as FileUpload, On as FormGrid, kn as FormGridItem, An as FormSection, Nn as Icon, A as IconButton, Ve as LEGACY_CATEGORICAL_VARIABLES, vn as LinearProgress, Fn as List, Rn as ListItem, qn as Menu, er as MenuDivider, tr as MenuGroup, Xn as MenuItem, $n as MenuLinkItem, lr as MetricCard, re as NavigationDrawer, H as NavigationDrawerDivider, V as NavigationDrawerItem, ae as NavigationDrawerSection, fr as NavigationRail, Vi as Pagination, pr as Pill, gr as PrintPage, vr as PrintPageBreak, _r as PrintSection, Sr as Radio, Cr as RadioGroup, jr as RangeField, Ir as ReorderableList, zr as RichTooltip, Gr as Search, qr as SegmentedButton, ei as Select, ri as SideSheet, ir as Skeleton, oi as Snackbar, ci as SnackbarProvider, fi as SplitButton, hi as StatusTag, vi as Stepper, bi as Switch, Li as Table, Di as TableBody, ji as TableCell, Mi as TableCheckboxCell, wi as TableContainer, Oi as TableFooter, Ei as TableHead, Ai as TableRow, Ti as TableToolbar, Wi as Tabs, Ji as TaskProgress, Tr as TextField, Xi as Timeline, Zi as TimelineGroup, $i as TimelineItem, x as Tooltip, ra as TopAppBar, bn as acceptsFile, ge as badgeText, Je as categoricalColor, Xe as categoricalFromLegacy, Ge as chartColor, Ke as chartColors, qe as chartTheme, xn as fileIcon, yn as formatFileSize, q as initials, Ye as isCategoricalColor, yr as printOnlyClassName, br as screenOnlyClassName, oe as useAppShell, li as useSnackbar, Sn as validateFiles };

//# sourceMappingURL=index.js.map