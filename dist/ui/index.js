import { Children as e, Fragment as t, cloneElement as n, createContext as r, createElement as i, forwardRef as a, isValidElement as o, useCallback as s, useContext as c, useEffect as l, useId as u, useLayoutEffect as d, useMemo as f, useRef as p, useState as m, useSyncExternalStore as h } from "react";
import { Fragment as g, jsx as _, jsxs as v } from "react/jsx-runtime";
var y = { popover: "pgm-popover-Ok1tfm" }, b = 8;
function x(e) {
	try {
		return e.matches(":popover-open");
	} catch {
		return !1;
	}
}
function S(e) {
	let { open: t, anchor: n, onOutside: r, placement: i = "bottom-start", offset: a = 4, matchWidth: o = !1 } = e, c = p(null), u = p(r);
	u.current = r;
	let f = s(() => {
		let e = c.current, t = n.current;
		if (!e || !t) return;
		let r = t.getBoundingClientRect();
		o && (e.style.minWidth = `${r.width}px`), o === "exact" && (e.style.width = `${r.width}px`), e.style.top = "0px", e.style.left = "0px";
		let s = e.offsetWidth, l = e.offsetHeight, [u, d] = i.split("-"), f = r.bottom + a, p = r.top - a - l, m = f + l <= window.innerHeight - b, h = p >= b, g = u === "bottom" ? m || !h ? f : p : h || !m ? p : f;
		g = Math.max(b, Math.min(g, window.innerHeight - l - b));
		let _ = d === "start" ? r.left : d === "end" ? r.right - s : r.left + (r.width - s) / 2;
		_ = Math.max(b, Math.min(_, window.innerWidth - s - b)), e.style.top = `${g}px`, e.style.left = `${_}px`;
	}, [
		n,
		i,
		a,
		o
	]);
	return d(() => {
		let e = c.current;
		if (e && t) return typeof e.showPopover == "function" && (e.hasAttribute("popover") || e.setAttribute("popover", "manual"), x(e) || e.showPopover()), f(), () => {
			typeof e.hidePopover == "function" && x(e) && e.hidePopover();
		};
	}, [t, f]), l(() => {
		if (!t) return;
		let e = (e) => {
			let t = e.target;
			c.current?.contains(t) || n.current?.contains(t) || u.current?.(e);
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
var C = {
	tooltip: "pgm-tooltip-UA7H96",
	surface: "pgm-surface-X2ssZV",
	open: "pgm-open-cK0c-u"
};
// src/components/Tooltip/Tooltip.tsx
function w({ children: e, text: t, placement: r = "top", describes: i = !0, className: a }) {
	let [o, s] = m(!1), c = u(), l = p(null), { ref: d } = S({
		open: o,
		anchor: l,
		placement: r,
		offset: 4
	}), f = i ? [e.props["aria-describedby"], c].filter(Boolean).join(" ") : e.props["aria-describedby"], h = [
		C.tooltip,
		o ? C.open : void 0,
		a
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ v("span", {
		ref: l,
		className: h,
		onBlur: (e) => {
			e.currentTarget.contains(e.relatedTarget) || s(!1);
		},
		onFocus: () => s(!0),
		onKeyDown: (e) => {
			e.key === "Escape" && s(!1);
		},
		onMouseEnter: () => s(!0),
		onMouseLeave: () => s(!1),
		children: [n(e, { "aria-describedby": f || void 0 }), /* @__PURE__ */ _("span", {
			ref: d,
			className: [y.popover, C.surface].join(" "),
			id: c,
			role: "tooltip",
			"aria-hidden": !i || !o,
			children: t
		})]
	});
}
var T = {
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
}, E = {
	filled: T.filled,
	tonal: T.tonal,
	outlined: T.outlined,
	text: T.text,
	elevated: T.elevated
}, D = {
	"extra-small": T.extraSmall,
	small: T.small,
	medium: T.medium,
	large: T.large,
	"extra-large": T.extraLarge
}, O = a(function(e, t) {
	let { variant: n = "filled", tone: r = "default", size: i = "small", shape: a = "round", density: o, icon: s, trailingIcon: c, fullWidth: l = !1, disabled: u = !1, softDisabled: d = !1, selected: f, tooltip: p, tooltipPlacement: m = "top", className: h, children: y, "aria-label": b, ...x } = e, S = y === void 0, C = f !== void 0 && n !== "text", O = u || d, k = [
		T.button,
		E[n],
		r === "error" ? T.error : void 0,
		D[i],
		a === "square" ? T.square : T.round,
		C ? f ? T.selected : T.unselected : void 0,
		S ? T.iconOnly : void 0,
		l ? T.fullWidth : void 0,
		h
	].filter(Boolean).join(" "), A = /* @__PURE__ */ v(g, { children: [
		s && /* @__PURE__ */ _("span", {
			className: T.icon,
			"aria-hidden": "true",
			children: s
		}),
		S ? /* @__PURE__ */ _("span", {
			className: T.visuallyHidden,
			children: b
		}) : /* @__PURE__ */ _("span", {
			className: T.label,
			children: y
		}),
		c && /* @__PURE__ */ _("span", {
			className: T.icon,
			"aria-hidden": "true",
			children: c
		})
	] }), j = {
		"aria-label": S ? void 0 : b,
		"aria-pressed": C ? f : void 0,
		"data-pgm-density": o === void 0 ? void 0 : String(o),
		className: k
	}, M;
	if ("href" in x && x.href !== void 0) {
		let { href: e, onClick: n, ...r } = x;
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
		let { type: e = "button", onClick: n, ...r } = x;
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
	return p == null || p === !1 ? M : /* @__PURE__ */ _(w, {
		text: p,
		placement: m,
		describes: !(S && p === b),
		children: M
	});
}), k = {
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
}, A = {
	standard: k.standard,
	filled: k.filled,
	tonal: k.tonal,
	outlined: k.outlined
}, j = {
	"extra-small": k.extraSmall,
	small: k.small,
	medium: k.medium,
	large: k.large,
	"extra-large": k.extraLarge
}, M = {
	narrow: k.narrow,
	default: void 0,
	wide: k.wide
}, N = a(function(e, t) {
	let { icon: n, label: r, variant: i = "standard", size: a = "small", width: o = "default", shape: s = "round", density: c, selected: l, softDisabled: u = !1, tooltip: d = !1, type: f = "button", className: p, onClick: m, ...h } = e, g = l !== void 0, y = /* @__PURE__ */ v("button", {
		...h,
		ref: t,
		type: f,
		"aria-pressed": g ? l : void 0,
		"aria-disabled": u || void 0,
		"data-pgm-density": c === void 0 ? void 0 : String(c),
		onClick: u ? (e) => e.preventDefault() : m,
		className: [
			k.iconButton,
			A[i],
			j[a],
			M[o],
			s === "square" ? k.square : k.round,
			g ? l ? k.selected : k.unselected : void 0,
			p
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("span", {
			className: k.icon,
			"aria-hidden": "true",
			children: n
		}), /* @__PURE__ */ _("span", {
			className: k.visuallyHidden,
			children: r
		})]
	});
	return d ? /* @__PURE__ */ _(w, {
		text: r,
		describes: !1,
		placement: d === !0 ? "top" : d,
		children: y
	}) : y;
});
// src/components/internal/useMediaQuery.ts
function P(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function") return;
	let t = window.matchMedia(e);
	return t && typeof t.matches == "boolean" ? t : void 0;
}
function F(e, t = !1) {
	let n = s((t) => {
		let n = P(e);
		return n ? typeof n.addEventListener == "function" ? (n.addEventListener("change", t), () => n.removeEventListener("change", t)) : typeof n.addListener == "function" ? (n.addListener(t), () => n.removeListener(t)) : () => void 0 : () => void 0;
	}, [e]);
	return h(n, () => P(e)?.matches ?? t, () => t);
}
// src/components/internal/mergeRefs.ts
function I(...e) {
	return (t) => {
		for (let n of e) typeof n == "function" ? n(t) : n && (n.current = t);
	};
}
// src/components/internal/useModalDialog.ts
var L = "data-closing";
function R(e) {
	e.removeAttribute(L), B(e);
}
function z(e) {
	return typeof e.open == "boolean" ? e.open : e.hasAttribute("open");
}
function B(e) {
	z(e) && (typeof e.close == "function" ? e.close() : e.removeAttribute("open"));
}
function V(e) {
	z(e) || (typeof e.showModal == "function" ? e.showModal() : e.setAttribute("open", ""));
}
function ee(e, t, n = !0) {
	let r = p(null), i = p(!1);
	return l(() => {
		let t = r.current;
		if (!t) return;
		if (e) {
			t.removeAttribute(L), V(t);
			let { overflow: e } = document.body.style;
			return document.body.style.overflow = "hidden", () => {
				document.body.style.overflow = e;
			};
		}
		if (!z(t)) return;
		t.setAttribute(L, "");
		let n = window.getComputedStyle(t).animationName;
		if (!n || n === "none") {
			R(t);
			return;
		}
		let i = window.setTimeout(() => R(t), 1e3), a = (e) => {
			e.target !== t || e.pseudoElement || (window.clearTimeout(i), R(t));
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
function te(e, t, n, r = 64) {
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
var H = {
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
	group: "pgm-group-QGeTTe",
	groupHeader: "pgm-groupHeader-leELEi",
	groupItems: "pgm-groupItems-T8SFCC",
	groupOpen: "pgm-groupOpen-qCnsYf",
	groupInner: "pgm-groupInner-PYm4yI",
	groupItemsIndented: "pgm-groupItemsIndented-P-rPk3",
	divider: "pgm-divider-J8xAIF",
	footer: "pgm-footer-LtvXXz",
	chevron: "pgm-chevron-7TE6AK",
	icon: "pgm-icon-eYY8-q"
}, U = r({ navigate: () => void 0 }), W = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M3 18v-2h13v2H3Zm16.6-1L14.6 12l5-5L21 8.4 17.4 12l3.6 3.6-1.4 1.4ZM3 13v-2h10v2H3Zm0-5V6h13v2H3Z" })
}), ne = a(function(e, t) {
	let { label: n, variant: r = "standard", open: i = !1, onClose: a = () => void 0, closeLabel: o, headline: s, header: c, footer: l, renderLink: u, className: d, children: p, ...m } = e, h = r === "modal", y = ee(h && i, a), b = te("x", -1, a), x = f(() => I(y.ref, t), [y.ref, t]), S = /* @__PURE__ */ v(g, { children: [
		(o || c) && h && /* @__PURE__ */ v("div", {
			className: H.header,
			children: [o && /* @__PURE__ */ _(N, {
				label: o,
				icon: W,
				onClick: a
			}), c]
		}),
		!h && c && /* @__PURE__ */ _("div", {
			className: H.header,
			children: c
		}),
		/* @__PURE__ */ v("nav", {
			"aria-label": n,
			className: H.nav,
			children: [s && /* @__PURE__ */ _("div", {
				className: H.headline,
				children: s
			}), /* @__PURE__ */ _(U.Provider, {
				value: {
					navigate: h ? a : () => void 0,
					renderLink: u
				},
				children: p
			})]
		}),
		l && /* @__PURE__ */ _("div", {
			className: H.footer,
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
			H.drawer,
			H.modal,
			d
		].filter(Boolean).join(" "),
		...b,
		children: S
	}) : /* @__PURE__ */ _("div", {
		...m,
		ref: t,
		className: [
			H.drawer,
			H.standard,
			d
		].filter(Boolean).join(" "),
		children: S
	});
}), re = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), G = r(null), K = a(function(e, t) {
	let { href: n, icon: r, active: i = !1, badge: a, renderLink: o, onClick: s, className: l, children: f, ...p } = e, m = c(U), h = c(G), y = u(), b = o ?? m.renderLink ?? re;
	return d(() => {
		if (h) return h.report(y, i), () => h.report(y, !1);
	}, [
		h,
		y,
		i
	]), b({
		...p,
		ref: t,
		href: n,
		"aria-current": i ? "page" : p["aria-current"],
		className: [
			H.item,
			i ? H.active : void 0,
			l
		].filter(Boolean).join(" "),
		onClick: (e) => {
			s?.(e), e.defaultPrevented || m.navigate();
		},
		children: /* @__PURE__ */ v(g, { children: [
			r && /* @__PURE__ */ _("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${H.icon}`,
				children: r
			}),
			/* @__PURE__ */ _("span", {
				className: H.label,
				children: f
			}),
			a != null && /* @__PURE__ */ _("span", {
				className: H.badge,
				children: a
			})
		] })
	});
}), ie = a(function(e, t) {
	let { label: n, className: r, children: i, ...a } = e, o = u();
	return /* @__PURE__ */ v("div", {
		role: "group",
		"aria-labelledby": o,
		...a,
		ref: t,
		className: [H.section, r].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("span", {
			id: o,
			className: H.sectionLabel,
			children: n
		}), i]
	});
}), ae = a(function(e, t) {
	let { label: n, icon: r, open: i, defaultOpen: a = !1, onOpenChange: o, className: c, children: l, ...d } = e, h = u(), g = p(/* @__PURE__ */ new Set()), [y, b] = m(!1), [x, S] = m(a), C = i ?? x, w = (e) => {
		i === void 0 && S(e), o?.(e);
	}, T = s((e, t) => {
		t ? g.current.add(e) : g.current.delete(e);
		let n = g.current.size > 0;
		b(n), n && i === void 0 && S(!0);
	}, [i]), E = f(() => ({ report: T }), [T]);
	return /* @__PURE__ */ v("div", {
		...d,
		ref: t,
		className: [
			H.group,
			C ? H.groupOpen : void 0,
			c
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("button", {
			type: "button",
			id: `${h}-button`,
			"aria-expanded": C,
			"aria-controls": `${h}-items`,
			className: [
				H.item,
				H.groupHeader,
				y && !C ? H.active : void 0
			].filter(Boolean).join(" "),
			onClick: () => w(!C),
			children: [
				r && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${H.icon}`,
					children: r
				}),
				/* @__PURE__ */ _("span", {
					className: H.label,
					children: n
				}),
				/* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${H.chevron}`,
					children: "expand_more"
				})
			]
		}), /* @__PURE__ */ _("div", {
			id: `${h}-items`,
			role: "group",
			"aria-labelledby": `${h}-button`,
			className: [H.groupItems, r ? H.groupItemsIndented : void 0].filter(Boolean).join(" "),
			children: /* @__PURE__ */ _("div", {
				className: H.groupInner,
				children: /* @__PURE__ */ _(G.Provider, {
					value: E,
					children: l
				})
			})
		})]
	});
});
function oe() {
	return /* @__PURE__ */ _("hr", { className: H.divider });
}
var se = {
	shell: "pgm-shell--xp0OC",
	withNavigation: "pgm-withNavigation-zxLKZ9",
	compact: "pgm-compact-YAhTby",
	topBar: "pgm-topBar-iW4BxL",
	navigation: "pgm-navigation-Il8mb5",
	drawer: "pgm-drawer-g7ZcYW",
	content: "pgm-content-6ttS-C",
	skip: "pgm-skip-CEahqQ"
}, ce = r({
	inside: !1,
	compact: !1,
	hasNavigation: !1,
	navigationOpen: !1,
	openNavigation: () => void 0,
	closeNavigation: () => void 0,
	toggleNavigation: () => void 0
});
function le() {
	return c(ce);
}
var ue = a(function(e, t) {
	let { topBar: n, navigation: r, navigationLabel: i = "Navegação principal", navigationHeadline: a, navigationHeader: o, navigationFooter: c, closeNavigationLabel: l = "Fechar menu", renderLink: d, compactBreakpoint: p = 840, compact: h, navigationOpen: g, onNavigationOpenChange: y, skipLinkLabel: b = "Pular para o conteúdo", contentClassName: x, className: S, children: C, ...w } = e, T = F(`(max-width: ${p - .02}px)`), E = h ?? T, [D, O] = m(!1), k = E && (g ?? D), A = r != null, j = `${u()}-main`, M = s((e) => {
		g === void 0 && O(e), y?.(e);
	}, [g, y]), N = f(() => ({
		inside: !0,
		compact: E,
		hasNavigation: A,
		navigationOpen: k,
		openNavigation: () => M(!0),
		closeNavigation: () => M(!1),
		toggleNavigation: () => M(!k)
	}), [
		E,
		A,
		k,
		M
	]);
	return /* @__PURE__ */ _(ce.Provider, {
		value: N,
		children: /* @__PURE__ */ v("div", {
			...w,
			ref: t,
			className: [
				se.shell,
				E ? se.compact : void 0,
				A ? se.withNavigation : void 0,
				S
			].filter(Boolean).join(" "),
			children: [
				/* @__PURE__ */ _("a", {
					className: se.skip,
					href: `#${j}`,
					children: b
				}),
				n && /* @__PURE__ */ _("div", {
					className: se.topBar,
					children: n
				}),
				A && (E ? /* @__PURE__ */ _(ne, {
					variant: "modal",
					label: i,
					open: k,
					onClose: () => M(!1),
					closeLabel: l,
					headline: a,
					header: o,
					footer: c,
					renderLink: d,
					className: se.drawer,
					children: r
				}) : /* @__PURE__ */ _("div", {
					className: se.navigation,
					children: /* @__PURE__ */ _(ne, {
						label: i,
						headline: a,
						header: o,
						footer: c,
						renderLink: d,
						className: se.drawer,
						children: r
					})
				})),
				/* @__PURE__ */ _("main", {
					id: j,
					tabIndex: -1,
					className: [se.content, x].filter(Boolean).join(" "),
					children: C
				})
			]
		})
	});
}), de = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M3 18v-2h18v2H3Zm0-5v-2h18v2H3Zm0-5V6h18v2H3Z" })
}), fe = a(function(e, t) {
	let { label: n = "Abrir menu", icon: r = de, ...i } = e, a = le();
	return !a.compact || !a.hasNavigation ? null : /* @__PURE__ */ _(N, {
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
}, pe = a(function({ title: e, supportingText: t, actions: n, open: r = !0, position: i = "sticky", bleed: a, label: o = "Ações da seleção", onClear: s, clearLabel: c = "Desmarcar todos", className: l, ...u }, d) {
	let f = le(), p = a ?? f.inside;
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
				children: [t, s && /* @__PURE__ */ _(O, {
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
}), me = {
	avatar: "pgm-avatar-3xMuZs",
	extraSmall: "pgm-extraSmall-3mdSou",
	small: "pgm-small-7vy-3E",
	medium: "pgm-medium-C-r6w5",
	large: "pgm-large-o6L9Bv",
	image: "pgm-image-ieqGpz",
	icon: "pgm-icon-zRtulx"
}, he = {
	"extra-small": me.extraSmall,
	small: me.small,
	medium: me.medium,
	large: me.large
}, ge = /* @__PURE__ */ new Set([
	"da",
	"das",
	"de",
	"di",
	"do",
	"dos",
	"e"
]);
function _e(e) {
	let t = e.trim().split(/\s+/).filter((e) => e && !ge.has(e.toLowerCase()));
	return t.length === 0 ? "" : ((Array.from(t[0])[0] ?? "") + (t.length > 1 ? Array.from(t[t.length - 1])[0] ?? "" : "")).toLocaleUpperCase("pt-BR");
}
var ve = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "1em",
	height: "1em",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M12 12q-1.65 0-2.83-1.18Q8 9.65 8 8t1.17-2.82Q10.35 4 12 4t2.83 1.18Q16 6.35 16 8t-1.17 2.82Q13.65 12 12 12Zm-8 8v-2.8q0-.85.44-1.56.43-.71 1.16-1.09 1.55-.78 3.15-1.16Q10.35 13 12 13t3.25.39q1.6.38 3.15 1.16.73.38 1.16 1.09.44.71.44 1.56V20H4Z" })
}), ye = a(function(e, t) {
	let { name: n, src: r, icon: i, size: a = "medium", decorative: o = !1, className: s, ...c } = e, [l, u] = m(null), d = r && l !== r, f = n ? _e(n) : "";
	return /* @__PURE__ */ _("span", {
		...c,
		ref: t,
		role: o ? void 0 : "img",
		"aria-label": o ? void 0 : n,
		"aria-hidden": o || void 0,
		className: [
			me.avatar,
			he[a],
			s
		].filter(Boolean).join(" "),
		children: d ? /* @__PURE__ */ _("img", {
			className: me.image,
			src: r,
			alt: "",
			onError: () => u(r)
		}) : f ? /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			children: f
		}) : /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: me.icon,
			children: i ?? ve
		})
	});
}), be = {
	wrapper: "pgm-wrapper-DxhQKO",
	badge: "pgm-badge-RsuMzh",
	small: "pgm-small-s7dJqv",
	large: "pgm-large-GM6ZvE",
	anchored: "pgm-anchored-MJLWE0",
	visuallyHidden: "pgm-visuallyHidden-wEy4em"
};
// src/components/Badge/Badge.tsx
function xe(e, t = 999) {
	return e > t ? `${t}+` : String(e);
}
var Se = a(function(e, t) {
	let { count: n, max: r = 999, dot: i = !1, showZero: a = !1, label: o, className: s, children: c, ...l } = e, u = n !== void 0 && (n > 0 || a), d = u || i && n === void 0, f = !u, p = d ? /* @__PURE__ */ v("span", {
		...l,
		ref: t,
		className: [
			be.badge,
			f ? be.small : be.large,
			c ? be.anchored : void 0,
			s
		].filter(Boolean).join(" "),
		"aria-hidden": !o || void 0,
		children: [u && xe(n, r), o && /* @__PURE__ */ _("span", {
			className: be.visuallyHidden,
			children: o
		})]
	}) : null;
	return c ? /* @__PURE__ */ v("span", {
		className: be.wrapper,
		children: [c, p]
	}) : p;
}), Ce = {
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
}, we = a(function({ open: e, onClose: t, title: n, label: r, dragHandle: i = !0, dismissible: a = !0, className: o, children: s, ...c }, l) {
	let d = u(), p = ee(e, t, a), m = f(() => I(p.ref, l), [p.ref, l]), h = te("y", 1, () => a && t(), 80);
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
		className: [Ce.sheet, o].filter(Boolean).join(" "),
		children: /* @__PURE__ */ v("div", {
			className: Ce.surface,
			children: [
				i && /* @__PURE__ */ _("div", {
					className: Ce.handleArea,
					...h,
					children: /* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: Ce.handle
					})
				}),
				n && /* @__PURE__ */ _("h2", {
					id: d,
					className: Ce.title,
					children: n
				}),
				/* @__PURE__ */ _("div", {
					className: Ce.content,
					children: s
				})
			]
		})
	});
}), Te = {
	breadcrumb: "pgm-breadcrumb-TVagKd",
	list: "pgm-list-0leIRP",
	item: "pgm-item-ZczhAj",
	link: "pgm-link-nDu8YG",
	text: "pgm-text-ZWlmP6",
	expand: "pgm-expand-G2JuZu",
	current: "pgm-current-EZHvh2",
	separator: "pgm-separator-qrUX-1"
}, Ee = (e, t) => /* @__PURE__ */ _("a", { ...t }), De = a(function(e, t) {
	let { items: n, label: r = "Você está em", maxItems: i, expandLabel: a = "Mostrar o caminho completo", renderLink: o = Ee, className: s, ...c } = e, [u, d] = m(!1), f = p(null), h = p(!1);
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
		className: [Te.breadcrumb, s].filter(Boolean).join(" "),
		children: /* @__PURE__ */ _("ol", {
			ref: f,
			className: Te.list,
			children: g.map((e, t) => {
				let n = t === g.length - 1;
				return /* @__PURE__ */ v("li", {
					className: Te.item,
					children: [t > 0 && /* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${Te.separator}`,
						children: "chevron_right"
					}), e === null ? /* @__PURE__ */ _("button", {
						type: "button",
						className: Te.expand,
						"aria-label": a,
						onClick: () => {
							h.current = !0, d(!0);
						},
						children: "…"
					}) : n || !e.href ? /* @__PURE__ */ _("span", {
						className: n ? Te.current : Te.text,
						"aria-current": n ? "page" : void 0,
						children: e.label
					}) : o(e, {
						href: e.href,
						className: Te.link,
						children: e.label
					})]
				}, t);
			})
		})
	});
}), Oe = {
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
}, ke = {
	neutral: "info",
	info: "info",
	success: "check_circle",
	warning: "warning",
	error: "error"
}, Ae = {
	neutral: void 0,
	info: Oe.info,
	success: Oe.success,
	warning: Oe.warning,
	error: Oe.error
}, je = a(function(e, t) {
	let { tone: n = "neutral", title: r, icon: i, actions: a, live: o = !1, onClose: s, closeLabel: c = "Fechar aviso", className: l, children: u, ...d } = e, f = i === void 0 ? ke[n] : i;
	return /* @__PURE__ */ v("div", {
		role: o ? n === "error" || n === "warning" ? "alert" : "status" : void 0,
		...d,
		ref: t,
		className: [
			Oe.callout,
			Ae[n],
			l
		].filter(Boolean).join(" "),
		children: [
			f !== !1 && f !== null && /* @__PURE__ */ _("span", {
				className: Oe.icon,
				"aria-hidden": "true",
				children: typeof f == "string" ? /* @__PURE__ */ _("span", {
					className: "material-symbols-rounded",
					children: f
				}) : f
			}),
			/* @__PURE__ */ v("div", {
				className: Oe.body,
				children: [
					r && /* @__PURE__ */ _("div", {
						className: Oe.title,
						children: r
					}),
					u && /* @__PURE__ */ _("div", {
						className: Oe.text,
						children: u
					}),
					a && /* @__PURE__ */ _("div", {
						className: Oe.actions,
						children: a
					})
				]
			}),
			s && /* @__PURE__ */ _(N, {
				className: Oe.close,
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
}), Me = {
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
}, Ne = {
	outlined: Me.outlined,
	filled: Me.filled,
	elevated: Me.elevated
}, Pe = {
	none: Me.flush,
	compact: Me.compact,
	normal: void 0
}, Fe = a(function(e, t) {
	let { variant: n = "outlined", padding: r = "normal", selected: i, disabled: a = !1, className: o, children: s, ...c } = e, l = "href" in c && c.href !== void 0 ? "link" : "onClick" in c && c.onClick ? "button" : null, u = [
		Me.card,
		Ne[n],
		Pe[r],
		l ? Me.interactive : void 0,
		i ? Me.selected : void 0,
		a ? Me.disabled : void 0,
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
}), Ie = a(function(e, t) {
	let { title: n, subtitle: r, icon: i, actions: a, headingLevel: o = 3, className: s, ...c } = e, l = `h${o}`;
	return /* @__PURE__ */ v("div", {
		...c,
		ref: t,
		className: [Me.header, s].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ _("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${Me.headerIcon}`,
				children: i
			}),
			/* @__PURE__ */ v("div", {
				className: Me.headerText,
				children: [/* @__PURE__ */ _(l, {
					className: Me.title,
					children: n
				}), r && /* @__PURE__ */ _("p", {
					className: Me.subtitle,
					children: r
				})]
			}),
			a && /* @__PURE__ */ _("div", {
				className: Me.headerActions,
				children: a
			})
		]
	});
}), Le = a(function(e, t) {
	let { align: n = "end", className: r, ...i } = e;
	return /* @__PURE__ */ _("div", {
		...i,
		ref: t,
		"data-align": n,
		className: [Me.actions, r].filter(Boolean).join(" ")
	});
});
// src/components/internal/useStableId.ts
function Re(e) {
	let t = u().replace(/:/g, "");
	return e ?? `pgm-${t}`;
}
var ze = {
	carousel: "pgm-carousel-OzYspo",
	track: "pgm-track-5PA8hW",
	item: "pgm-item-AWH0pm",
	controls: "pgm-controls-hrRvl9",
	indicator: "pgm-indicator-pFN5GK",
	dot: "pgm-dot-vEB56M",
	dotActive: "pgm-dotActive-OSSUg2"
}, Be = a(function(e, t) {
	let { className: n, children: r, ...i } = e;
	return /* @__PURE__ */ _("div", {
		role: "group",
		"aria-roledescription": "slide",
		...i,
		ref: t,
		className: [ze.item, n].filter(Boolean).join(" "),
		children: r
	});
}), Ve = (e, t) => `${e} de ${t}`, He = (e, t) => `Ir para ${e} de ${t}`, Ue = a(function(t, r) {
	let { label: i, children: a, itemWidth: c = "100%", gap: u = "var(--pgm-sys-space-100)", index: d, onIndexChange: f, showControls: h = !0, showIndicator: g = !0, previousLabel: y = "Anterior", nextLabel: b = "Próximo", formatSlideLabel: x = Ve, formatIndicatorLabel: S = He, className: C, style: w, onKeyDown: T, ...E } = t, D = Re(), O = p(null), k = e.toArray(a).filter(o), A = k.length, [j, M] = m(0), P = Math.min(Math.max(0, d ?? j), Math.max(0, A - 1)), F = p(!1), I = s((e, t = !0) => {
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
		let t = Math.min(Math.max(0, e), A - 1);
		d === void 0 && M(t), f?.(t), I(t);
	};
	l(() => {
		d !== void 0 && I(d);
	}, [d, I]), l(() => {
		let e = O.current;
		e && Array.from(e.children).forEach((e, t) => {
			t === P ? e.removeAttribute("inert") : e.setAttribute("inert", "");
		});
	}, [P, A]);
	let R = () => {
		let e = O.current;
		if (!e || F.current) return;
		let t = Array.from(e.children), n = 0, r = Infinity;
		t.forEach((t, i) => {
			let a = Math.abs(t.offsetLeft - e.offsetLeft - e.scrollLeft);
			a < r && (r = a, n = i);
		}), n !== P && (d === void 0 && M(n), f?.(n));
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
		className: [ze.carousel, C].filter(Boolean).join(" "),
		onKeyDown: z,
		children: [/* @__PURE__ */ _("div", {
			ref: O,
			id: `${D}-track`,
			className: ze.track,
			tabIndex: 0,
			"aria-live": "polite",
			onScroll: R,
			children: k.map((e, t) => n(e, {
				key: e.key ?? t,
				"aria-label": e.props["aria-label"] ?? x(t + 1, A),
				"aria-hidden": t !== P || void 0
			}))
		}), A > 1 && (h || g) && /* @__PURE__ */ v("div", {
			className: ze.controls,
			children: [
				h && /* @__PURE__ */ _(N, {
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
					className: ze.indicator,
					children: k.map((e, t) => /* @__PURE__ */ _("button", {
						type: "button",
						className: [ze.dot, t === P ? ze.dotActive : void 0].filter(Boolean).join(" "),
						"aria-label": S(t + 1, A),
						"aria-current": t === P ? "true" : void 0,
						"aria-controls": `${D}-track`,
						onClick: () => L(t)
					}, e.key ?? t))
				}),
				h && /* @__PURE__ */ _(N, {
					size: "small",
					variant: "tonal",
					label: b,
					"aria-controls": `${D}-track`,
					disabled: P === A - 1,
					icon: /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "chevron_right"
					}),
					onClick: () => L(P + 1)
				})
			]
		})]
	});
}), We = [
	"blue",
	"orange",
	"teal",
	"pink",
	"green",
	"purple",
	"yellow",
	"red",
	"gray"
], Ge = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9
], Ke = [
	"primary5",
	"extra2",
	"success5",
	"warning5",
	"extra4",
	"danger4",
	"extra6",
	"extra8",
	"neutral5"
], qe = (e) => `--pgm-sys-color-${e}`;
function Je(e, t) {
	if (!t || typeof window > "u" || typeof getComputedStyle != "function") return `var(${e})`;
	let n = t === !0 ? document.documentElement : t;
	return getComputedStyle(n).getPropertyValue(e).trim() || `var(${e})`;
}
function Ye(e, t) {
	return t === "solid" ? `chart-${e}` : t === "container" ? `chart-${e}-container` : t === "on-solid" ? `chart-on-${e}` : `chart-on-${e}-container`;
}
function Xe(e, t = {}) {
	return Je(qe(Ye(e, t.variant ?? "solid")), t.resolve);
}
function Ze(e = We.length, t = {}) {
	let n = t.families?.length ? t.families : We;
	return Array.from({ length: Math.max(0, e) }, (e, r) => Xe(n[r % n.length], t));
}
function Qe(e = {}) {
	let { resolve: t } = e, n = t && typeof window < "u" ? Je("--pgm-sys-typescale-body-small-font", t) : "var(--pgm-sys-typescale-body-small-font)";
	return {
		text: Je(qe("on-surface"), t),
		mutedText: Je(qe("on-surface-variant"), t),
		axis: Je(qe("outline"), t),
		grid: Je(qe("outline-variant"), t),
		surface: Je(qe("surface-container-lowest"), t),
		tooltipBackground: Je(qe("inverse-surface"), t),
		tooltipText: Je(qe("inverse-on-surface"), t),
		primary: Je(qe("primary"), t),
		font: n
	};
}
function $e(e, t = {}) {
	let n = `categorical-${e}`;
	return {
		number: e,
		token: n,
		color: Je(qe(n), t.resolve),
		onColor: Je(qe(`on-${n}`), t.resolve),
		container: Je(qe(`${n}-container`), t.resolve),
		onContainer: Je(qe(`on-${n}-container`), t.resolve)
	};
}
function et(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= 9;
}
function tt(e) {
	if (!e) return null;
	let t = e.trim(), n = t.match(/categorical-([1-9])\b/);
	if (n) return Number(n[1]);
	let r = t.replace(/^var\(\s*--/, "").replace(/\s*\)$/, "").replace(/^--/, ""), i = Ke.indexOf(r);
	return i === -1 ? null : i + 1;
}
var nt = {
	skeleton: "pgm-skeleton-CB4uFW",
	pulse: "pgm-pulse-8RWFnB",
	text: "pgm-text--A8IFh",
	rect: "pgm-rect-do1uRo",
	circle: "pgm-circle-DYcl8F"
}, rt = {
	text: nt.text,
	rect: nt.rect,
	circle: nt.circle
}, it = a(function(e, t) {
	let { shape: n = "text", width: r, height: i, className: a, style: o, ...s } = e;
	return /* @__PURE__ */ _("span", {
		"aria-hidden": "true",
		...s,
		ref: t,
		className: [
			nt.skeleton,
			rt[n],
			a
		].filter(Boolean).join(" "),
		style: {
			width: r,
			height: i,
			...o
		}
	});
}), J = {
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
}, at = a(function({ items: e, className: t, ...n }, r) {
	return /* @__PURE__ */ _("ul", {
		...n,
		ref: r,
		className: [J.legend, t].filter(Boolean).join(" "),
		children: e.map((e, t) => /* @__PURE__ */ v("li", {
			className: J.legendItem,
			children: [
				/* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: [J.swatch, e.dashed ? J.swatchDashed : void 0].filter(Boolean).join(" "),
					style: {
						background: e.dashed ? void 0 : e.color,
						borderColor: e.color
					}
				}),
				/* @__PURE__ */ _("span", { children: e.label }),
				e.value !== void 0 && /* @__PURE__ */ _("span", {
					className: J.legendValue,
					children: e.value
				})
			]
		}, e.key ?? t))
	});
});
// src/components/charts/scale.ts
function ot(e) {
	if (!Number.isFinite(e) || e <= 0) return 1;
	let t = Math.floor(Math.log10(e)), n = e / 10 ** t;
	return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * 10 ** t;
}
function st(e, t = 4) {
	let n = ot((e > 0 ? e : 1) / t), r = Math.max(n, Math.ceil((e > 0 ? e : 1) / n) * n), i = [];
	for (let e = 0; e <= r + n / 2; e += n) i.push(Number(e.toPrecision(12)));
	return {
		top: r,
		ticks: i
	};
}
var ct = new Intl.NumberFormat("pt-BR", {
	notation: "compact",
	maximumFractionDigits: 1
}), lt = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 }), ut = (e) => ct.format(e), dt = (e) => lt.format(e);
// src/components/charts/useWidth.ts
function ft(e = 640) {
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
var pt = {
	top: 12,
	right: 8,
	bottom: 28
}, mt = a(function(e, t) {
	let { kind: n, stacked: r = !1, label: i, categories: a, series: o, height: s = 240, max: c, highlight: l, loading: u = !1, emptyText: d = "Sem dados no período", showLegend: f = o.length > 1, showTable: p = !0, formatValue: h = dt, formatAxis: g = ut, formatCategory: y = (e) => e, className: b, ...x } = e, [S, C] = ft(), [w, T] = m(null), E = Ze(o.length), D = o.map((e, t) => e.color ?? E[t]), O = (e, t) => {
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
	} : st(A), N = M.top, P = M.ticks, F = Math.max(32, Math.max(...P.map((e) => g(e).length)) * 7 + 12), I = Math.max(10, C - F - pt.right), L = Math.max(10, s - pt.top - pt.bottom), R = I / Math.max(1, a.length), z = (e) => pt.top + L - L * Math.max(0, e) / N, B = (e) => F + R * e + R / 2, V = r ? Math.min(28, R - 8) : Math.max(2, Math.min(18, (R - 8) / Math.max(1, o.length) - 2)), ee = (e) => {
		if (a.length) {
			if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
				e.preventDefault();
				let t = e.key === "ArrowRight" ? 1 : -1;
				T((e) => e === null ? t === 1 ? 0 : a.length - 1 : Math.min(a.length - 1, Math.max(0, e + t)));
			} else e.key === "Home" || e.key === "End" ? (e.preventDefault(), T(e.key === "Home" ? 0 : a.length - 1)) : e.key === "Escape" && T(null);
		}
	}, te = 6.4, H = Math.max(1, ...a.map((e) => e.length)), U = Math.floor((R - 6) / te), W = H <= 4, ne = W && U < H ? Math.ceil((H * te + 6) / R) : 1, re = (e, t) => ne > 1 && t !== l && (t % ne !== 0 || l !== void 0 && Math.abs(t - l) < ne) ? null : W || e.length <= U ? e : `${e.slice(0, Math.max(3, U - 1))}…`, G = w !== null && B(w) + R / 2 + 200 > C, K = w === null ? 0 : G ? B(w) - R / 2 - 8 : B(w) + R / 2 + 8;
	return /* @__PURE__ */ v("figure", {
		...x,
		ref: t,
		className: [J.chart, b].filter(Boolean).join(" "),
		children: [
			u ? /* @__PURE__ */ _(it, {
				shape: "rect",
				height: s
			}) : j ? /* @__PURE__ */ _("div", {
				className: J.empty,
				style: { height: s },
				children: d
			}) : /* @__PURE__ */ v("div", {
				ref: S,
				className: J.plot,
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
					className: J.svg,
					children: [
						P.map((e, t) => /* @__PURE__ */ v("g", { children: [/* @__PURE__ */ _("line", {
							x1: F,
							x2: C - pt.right,
							y1: z(e),
							y2: z(e),
							className: t === 0 ? J.baseline : J.gridLine
						}), /* @__PURE__ */ _("text", {
							x: F - 8,
							y: z(e) + 4,
							textAnchor: "end",
							className: J.axisLabel,
							children: g(e)
						})] }, e)),
						a.map((e, t) => /* @__PURE__ */ v("g", { children: [w === t && /* @__PURE__ */ _("rect", {
							x: F + R * t,
							y: pt.top,
							width: R,
							height: L,
							className: J.cursor
						}), /* @__PURE__ */ _("text", {
							x: B(t),
							y: s - 8,
							textAnchor: "middle",
							className: [J.categoryLabel, l === t ? J.highlight : void 0].filter(Boolean).join(" "),
							children: re(e, t)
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
									className: w !== null && w !== t ? J.dimmed : void 0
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
									className: J.area
								}),
								/* @__PURE__ */ _("path", {
									d: r,
									fill: "none",
									stroke: D[t],
									strokeDasharray: e.dashed ? "6 5" : void 0,
									className: J.line
								}),
								n.map((e) => /* @__PURE__ */ _("circle", {
									cx: B(e.index),
									cy: z(e.amount),
									r: w === e.index ? 5 : 3,
									fill: D[t],
									className: J.point
								}, e.index))
							] }, e.key);
						}),
						a.map((e, t) => /* @__PURE__ */ _("rect", {
							x: F + R * t,
							y: pt.top,
							width: R,
							height: L,
							fill: "transparent",
							onMouseEnter: () => T(t)
						}, t))
					]
				}), w !== null && /* @__PURE__ */ v("div", {
					className: [J.tooltip, G ? J.tooltipLeftSide : void 0].filter(Boolean).join(" "),
					style: { left: Math.max(0, K) },
					"aria-hidden": "true",
					children: [/* @__PURE__ */ _("span", {
						className: J.tooltipTitle,
						children: y(a[w], w)
					}), o.map((e, t) => {
						let n = O(e, w);
						return /* @__PURE__ */ v("span", {
							className: J.tooltipRow,
							children: [
								/* @__PURE__ */ _("span", {
									className: J.swatch,
									style: {
										background: D[t],
										borderColor: D[t]
									}
								}),
								/* @__PURE__ */ _("span", {
									className: J.tooltipLabel,
									children: e.label
								}),
								/* @__PURE__ */ _("span", {
									className: J.tooltipValue,
									children: n === null ? "—" : h(n)
								})
							]
						}, e.key);
					})]
				})]
			}),
			f && !u && !j && /* @__PURE__ */ _(at, { items: o.map((e, t) => ({
				key: e.key,
				label: e.label,
				color: D[t],
				dashed: e.dashed
			})) }),
			p && !u && !j && /* @__PURE__ */ v("table", {
				className: J.visuallyHidden,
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
}), ht = a(function(e, t) {
	return /* @__PURE__ */ _(mt, {
		...e,
		ref: t,
		kind: "bar"
	});
}), gt = a(function(e, t) {
	return /* @__PURE__ */ _(mt, {
		...e,
		ref: t,
		kind: "line"
	});
}), _t = a(function(e, t) {
	let { items: n, max: r, loading: i = !1, loadingRows: a = 4, formatValue: o = dt, className: s, ...c } = e, l = r ?? Math.max(0, ...n.map((e) => e.value));
	return /* @__PURE__ */ _("ul", {
		...c,
		ref: t,
		"aria-busy": i || void 0,
		className: [J.barList, s].filter(Boolean).join(" "),
		children: i ? Array.from({ length: a }, (e, t) => /* @__PURE__ */ v("li", {
			className: J.barRow,
			children: [
				/* @__PURE__ */ _(it, { width: "60%" }),
				/* @__PURE__ */ _(it, {}),
				/* @__PURE__ */ _(it, { width: "80%" })
			]
		}, t)) : n.map((e) => {
			let t = l > 0 ? Math.min(100, Math.max(0, e.value) / l * 100) : 0;
			return /* @__PURE__ */ v("li", {
				className: J.barRow,
				children: [
					/* @__PURE__ */ v("span", {
						className: J.barLabel,
						children: [e.label, e.supportingText && /* @__PURE__ */ _("span", {
							className: J.barSupporting,
							children: e.supportingText
						})]
					}),
					/* @__PURE__ */ _("span", {
						className: J.barTrack,
						"aria-hidden": "true",
						children: /* @__PURE__ */ _("span", {
							className: J.barFill,
							style: {
								width: `${t}%`,
								background: e.color ?? "var(--pgm-sys-color-primary)"
							}
						})
					}),
					/* @__PURE__ */ _("span", {
						className: J.barValue,
						children: e.displayValue ?? o(e.value)
					})
				]
			}, e.key);
		})
	});
}), vt = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }), yt = (e) => `${vt.format(e)}%`, bt = a(function(e, t) {
	let { label: n, segments: r, centerValue: i, centerLabel: a, size: o = 180, thickness: s = 22, loading: c = !1, emptyText: l = "Sem dados no período", showLegend: u = !0, showPercent: d = !0, formatValue: f = dt, formatPercent: p = yt, className: h, ...y } = e, [b, x] = m(null), S = Ze(r.length), C = r.map((e, t) => ({
		...e,
		value: Math.max(0, e.value || 0),
		color: e.color ?? S[t]
	})), w = C.reduce((e, t) => e + t.value, 0), T = (o - s) / 2, E = 2 * Math.PI * T, D = C.filter((e) => e.value > 0).length > 1 ? 2 : 0, O = 0, k = (e) => w ? e / w * 100 : 0;
	return /* @__PURE__ */ v("figure", {
		...y,
		ref: t,
		className: [
			J.chart,
			J.donutFigure,
			h
		].filter(Boolean).join(" "),
		children: [
			c ? /* @__PURE__ */ _(it, {
				shape: "circle",
				width: o,
				height: o
			}) : w === 0 ? /* @__PURE__ */ _("div", {
				className: J.empty,
				style: { height: o },
				children: l
			}) : /* @__PURE__ */ v("div", {
				className: J.donut,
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
							className: b !== null && b !== t ? J.dimmed : void 0,
							onMouseEnter: () => x(t),
							onMouseLeave: () => x(null)
						}, e.key);
						return O += n, i;
					})
				}), /* @__PURE__ */ _("div", {
					className: J.donutCenter,
					"aria-hidden": "true",
					children: b === null ? /* @__PURE__ */ v(g, { children: [i !== void 0 && /* @__PURE__ */ _("span", {
						className: J.donutValue,
						children: i
					}), a !== void 0 && /* @__PURE__ */ _("span", {
						className: J.donutLabel,
						children: a
					})] }) : /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
						className: J.donutValue,
						children: f(C[b].value)
					}), /* @__PURE__ */ _("span", {
						className: J.donutLabel,
						children: C[b].label
					})] })
				})]
			}),
			u && !c && w > 0 && /* @__PURE__ */ _(at, { items: C.map((e) => ({
				key: e.key,
				label: e.label,
				color: e.color,
				value: d ? p(k(e.value)) : void 0
			})) }),
			!c && w > 0 && /* @__PURE__ */ v("table", {
				className: J.visuallyHidden,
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
}), xt = {
	root: "pgm-root-mY3qkL",
	error: "pgm-error-E-bmDc",
	control: "pgm-control-PxoNk8",
	input: "pgm-input-2kt-hM",
	disabled: "pgm-disabled-x7-egG",
	mark: "pgm-mark-MRzLEs",
	check: "pgm-check-4HYWnN",
	dash: "pgm-dash-5Dkdla",
	label: "pgm-label-cwRtIX"
}, St = a(function(e, t) {
	let { id: n, label: r, indeterminate: i = !1, error: a = !1, disabled: o, className: s, style: c, ...l } = e, u = Re(n), f = p(null);
	return d(() => {
		f.current && (f.current.indeterminate = i);
	}, [i]), /* @__PURE__ */ v("label", {
		htmlFor: u,
		style: c,
		className: [
			xt.root,
			a ? xt.error : void 0,
			o ? xt.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("span", {
			className: xt.control,
			children: [/* @__PURE__ */ _("input", {
				...l,
				ref: I(t, f),
				id: u,
				type: "checkbox",
				disabled: o,
				"aria-invalid": a || void 0,
				className: xt.input
			}), /* @__PURE__ */ v("svg", {
				className: xt.mark,
				viewBox: "0 0 18 18",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ _("path", {
					className: xt.check,
					d: "M7.1 12.6 3.5 9l1.3-1.3 2.3 2.3 6.1-6.1 1.3 1.3Z"
				}), /* @__PURE__ */ _("rect", {
					className: xt.dash,
					x: "4",
					y: "8",
					width: "10",
					height: "2"
				})]
			})]
		}), r && /* @__PURE__ */ _("span", {
			className: xt.label,
			children: r
		})]
	});
}), Ct = {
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
}, wt = (e, t) => /* @__PURE__ */ _("span", {
	"aria-hidden": "true",
	className: `material-symbols-rounded ${Ct.icon} ${t}`,
	children: e
}), Tt = a(function(e, t) {
	let { variant: n = "assist", icon: r, selected: i = !1, onSelectedChange: a, menu: o = !1, elevated: s = !1, onRemove: c, removeLabel: l, color: u, disabled: d = !1, type: f = "button", onClick: p, className: m, style: h, children: g, ...y } = e, b = n === "filter", x = n === "input", S = b && i ? "check" : r, C = u !== void 0 && !S, w = u === void 0 ? h : {
		...h,
		"--_cat": `var(--pgm-sys-color-categorical-${u})`,
		"--_cat-container": `var(--pgm-sys-color-categorical-${u}-container)`,
		"--_on-cat-container": `var(--pgm-sys-color-on-categorical-${u}-container)`
	}, T = C ? /* @__PURE__ */ _("span", {
		"aria-hidden": "true",
		className: Ct.dot
	}) : null, E = [
		Ct.chip,
		Ct[n],
		i ? Ct.selected : void 0,
		s ? Ct.elevated : void 0,
		S || C ? Ct.withLeading : void 0,
		u === void 0 ? void 0 : Ct.categorical,
		o || x && c ? Ct.withTrailing : void 0,
		d ? Ct.disabled : void 0,
		m
	].filter(Boolean).join(" ");
	return x ? /* @__PURE__ */ v("span", {
		className: E,
		style: w,
		children: [
			S && wt(S, Ct.leading),
			T,
			/* @__PURE__ */ _("button", {
				...y,
				ref: t,
				type: f,
				disabled: d,
				className: Ct.action,
				onClick: p,
				onKeyDown: (e) => {
					y.onKeyDown?.(e), c && !e.defaultPrevented && (e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: g
			}),
			c && /* @__PURE__ */ _("button", {
				type: "button",
				disabled: d,
				className: Ct.remove,
				"aria-label": l ?? (typeof g == "string" ? `Remover ${g}` : "Remover"),
				onClick: c,
				onKeyDown: (e) => {
					(e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: wt("close", Ct.trailing)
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
			S && wt(S, Ct.leading),
			T,
			/* @__PURE__ */ _("span", {
				className: Ct.label,
				children: g
			}),
			o && wt("arrow_drop_down", Ct.trailing)
		]
	});
}), Et = {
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
function Dt(e) {
	let { id: t, label: n, required: r = !1, disabled: i = !1, error: a = !1, supportingText: o, leadingIcon: s, trailingIcon: c, trailing: l, prefix: u, suffix: d, placeholder: f, multiline: m = !1, floating: h = !1, focused: g = !1, counter: y, density: b, className: x, style: S, containerClassName: C, bodyClassName: w, containerRef: T, children: E } = e, D = p(null), O = typeof a == "string" && a ? a : o, k = O || y !== void 0 ? `${t}-supporting` : void 0, A = !!a, j = A && !c && !l;
	return /* @__PURE__ */ v("div", {
		"data-pgm-density": b,
		style: S,
		className: [
			Et.field,
			A ? Et.error : void 0,
			i ? Et.disabled : void 0,
			m ? Et.multiline : void 0,
			h ? Et.floating : void 0,
			g ? Et.focused : void 0,
			s ? Et.withLeading : void 0,
			c || l || j ? Et.withTrailing : void 0,
			x
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("div", {
			ref: (e) => {
				D.current = e, T?.(e);
			},
			className: [Et.container, C].filter(Boolean).join(" "),
			onMouseDown: (e) => {
				let t = e.target;
				i || t.closest("input, textarea, button, a, [role='combobox'], [tabindex]") || (e.preventDefault(), D.current?.querySelector(`.${Et.control}`)?.focus());
			},
			children: [
				s && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Et.icon}`,
					children: s
				}),
				/* @__PURE__ */ v("div", {
					className: [Et.body, w].filter(Boolean).join(" "),
					children: [
						u && /* @__PURE__ */ _("span", {
							className: Et.affix,
							children: u
						}),
						E({
							id: t,
							className: Et.control,
							placeholder: f || " ",
							"aria-describedby": k,
							"aria-invalid": A || void 0
						}),
						d && /* @__PURE__ */ _("span", {
							className: Et.affix,
							children: d
						})
					]
				}),
				l,
				(c || j) && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Et.icon} ${j ? Et.errorIcon : ""}`,
					children: c ?? "error"
				}),
				/* @__PURE__ */ v("label", {
					id: `${t}-label`,
					htmlFor: t,
					className: Et.label,
					children: [n, r && /* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: Et.required,
						children: " *"
					})]
				}),
				/* @__PURE__ */ _("fieldset", {
					"aria-hidden": "true",
					className: Et.outline,
					children: /* @__PURE__ */ _("legend", {
						className: Et.legend,
						children: /* @__PURE__ */ v("span", { children: [n, r ? " *" : ""] })
					})
				})
			]
		}), k && /* @__PURE__ */ v("div", {
			id: k,
			className: Et.supporting,
			children: [/* @__PURE__ */ _("span", { children: O }), y !== void 0 && /* @__PURE__ */ _("span", {
				className: Et.counter,
				children: y
			})]
		})]
	});
}
// src/components/DatePicker/dates.ts
var Ot = (e, t = 2) => String(e).padStart(t, "0");
function kt({ year: e, month: t, day: n }) {
	return `${Ot(e, 4)}-${Ot(t + 1)}-${Ot(n)}`;
}
function At(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})/.exec(e ?? "");
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]) - 1, i = Number(t[3]), a = new Date(n, r, i, 12);
	return a.getFullYear() !== n || a.getMonth() !== r || a.getDate() !== i ? null : {
		year: n,
		month: r,
		day: i
	};
}
function jt(e, t) {
	let n = new Date(e.year, e.month, e.day + t, 12);
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: n.getDate()
	};
}
function Mt(e, t) {
	let n = new Date(e.year, e.month + t, 1, 12), r = Nt(n.getFullYear(), n.getMonth());
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: Math.min(e.day, r)
	};
}
function Nt(e, t) {
	return new Date(e, t + 1, 0, 12).getDate();
}
function Pt(e) {
	return new Date(e.year, e.month, e.day, 12).getDay();
}
function Ft() {
	let e = /* @__PURE__ */ new Date();
	return {
		year: e.getFullYear(),
		month: e.getMonth(),
		day: e.getDate()
	};
}
function It(e, t) {
	let n = At(e);
	return !n || t.min && e < t.min.slice(0, 10) || t.max && e > t.max.slice(0, 10) || t.disabledWeekdays?.includes(Pt(n)) || t.disabledDates?.includes(e) ? !0 : !!t.isDateDisabled?.(e);
}
function Lt(e, t) {
	let n = Pt({
		year: e,
		month: t,
		day: 1
	}), r = Nt(e, t), i = Array.from({ length: n }, () => null);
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
function Rt(e) {
	return e.replace(/\D/g, "");
}
function zt(e, t = !1) {
	let n = Rt(e).slice(0, t ? 12 : 8), r = n.slice(0, 2);
	return n.length > 2 && (r += `/${n.slice(2, 4)}`), n.length > 4 && (r += `/${n.slice(4, 8)}`), t && n.length > 8 && (r += ` ${n.slice(8, 10)}`), t && n.length > 10 && (r += `:${n.slice(10, 12)}`), r;
}
function Bt(e, t = !1) {
	let n = t ? 12 : 8, r = Rt(e).slice(0, n * 2), i = zt(r.slice(0, n), t);
	return r.length > n ? `${i} – ${zt(r.slice(n), t)}` : i;
}
function Vt(e, t = !1) {
	let n = Rt(e);
	if (n.length !== (t ? 12 : 8)) return null;
	let r = `${n.slice(4, 8)}-${n.slice(2, 4)}-${n.slice(0, 2)}`;
	if (!At(r)) return null;
	if (!t) return r;
	let i = Number(n.slice(8, 10)), a = Number(n.slice(10, 12));
	return i > 23 || a > 59 ? null : `${r}T${n.slice(8, 10)}:${n.slice(10, 12)}`;
}
function Ht(e) {
	let t = At(e);
	if (!t || !e) return "";
	let n = `${Ot(t.day)}/${Ot(t.month + 1)}/${Ot(t.year, 4)}`, r = /T(\d{2}):(\d{2})/.exec(e);
	return r ? `${n} ${r[1]}:${r[2]}` : n;
}
function Ut(e) {
	let t = /T(\d{2}):(\d{2})/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
function Wt(e, t, n) {
	return `${e.slice(0, 10)}T${Ot(t)}:${Ot(n)}`;
}
function Gt(e, t) {
	let n = e.slice(11, 16);
	return !(t.minTime && n < t.minTime || t.maxTime && n > t.maxTime || t.min && t.min.length > 10 && e < t.min || t.max && t.max.length > 10 && e > t.max);
}
function Kt(e, t) {
	let n = At(e), r = At(t);
	if (!n || !r) return 0;
	let i = new Date(r.year, r.month, r.day, 12).getTime() - new Date(n.year, n.month, n.day, 12).getTime();
	return Math.round(i / 864e5);
}
var qt = new Intl.DateTimeFormat("pt-BR", {
	month: "long",
	year: "numeric"
}), Jt = new Intl.DateTimeFormat("pt-BR", {
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric"
});
function Yt(e, t) {
	let n = qt.format(new Date(e, t, 1, 12));
	return n.charAt(0).toUpperCase() + n.slice(1);
}
function Xt(e) {
	return Jt.format(new Date(e.year, e.month, e.day, 12));
}
var Zt = [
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
}, Qt = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
});
function $t(e) {
	let { rules: t, selected: n, rangeStart: r, rangeEnd: i, initial: a, autoFocus: o = !1, label: s, onSelect: c } = e, u = Ft(), f = kt(u), h = At(a) ?? At(n) ?? At(r) ?? en(u, t), [g, y] = m(h), [b, x] = m("days"), S = p(null), C = p(null), w = p(o);
	l(() => {
		w.current && b === "days" && S.current?.querySelector(`[data-date="${kt(g)}"]`)?.focus();
	}, [g, b]), d(() => {
		if (b !== "years") return;
		let e = C.current?.querySelector(`[data-year="${g.year}"]`);
		e?.focus(), typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "center" });
	}, [b, g.year]);
	let T = At(t.min), E = At(t.max), D = T?.year ?? u.year - 100, O = E?.year ?? u.year + 20, k = T !== null && (g.year < T.year || g.year === T.year && g.month <= T.month), A = E !== null && (g.year > E.year || g.year === E.year && g.month >= E.month), j = (e) => {
		w.current = !0, y(e);
	}, M = (e) => {
		let n = {
			ArrowLeft: () => jt(g, -1),
			ArrowRight: () => jt(g, 1),
			ArrowUp: () => jt(g, -7),
			ArrowDown: () => jt(g, 7),
			Home: () => jt(g, -Pt(g)),
			End: () => jt(g, 6 - Pt(g)),
			PageUp: () => Mt(g, e.shiftKey ? -12 : -1),
			PageDown: () => Mt(g, e.shiftKey ? 12 : 1)
		};
		if (n[e.key]) e.preventDefault(), j(n[e.key]());
		else if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			let n = kt(g);
			It(n, t) || c(n);
		}
	}, P = (e) => !!(r && i && e > r && e < i);
	return /* @__PURE__ */ v("div", {
		className: Y.calendar,
		children: [/* @__PURE__ */ v("div", {
			className: Y.header,
			children: [/* @__PURE__ */ v("button", {
				type: "button",
				className: Y.period,
				"aria-label": b === "days" ? `${Yt(g.year, g.month)}, escolher ano` : "Voltar para os dias",
				onClick: () => x((e) => e === "days" ? "years" : "days"),
				children: [Yt(g.year, g.month), /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Y.periodIcon}`,
					children: b === "days" ? "arrow_drop_down" : "arrow_drop_up"
				})]
			}), b === "days" && /* @__PURE__ */ v("span", {
				className: Y.nav,
				children: [/* @__PURE__ */ _(N, {
					label: "Mês anterior",
					icon: Qt("chevron_left"),
					disabled: k,
					onClick: () => j(Mt(g, -1))
				}), /* @__PURE__ */ _(N, {
					label: "Próximo mês",
					icon: Qt("chevron_right"),
					disabled: A,
					onClick: () => j(Mt(g, 1))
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
					w.current = !0, y(en({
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
			"aria-label": `${s}, ${Yt(g.year, g.month)}`,
			className: Y.grid,
			onKeyDown: M,
			children: [/* @__PURE__ */ _("thead", { children: /* @__PURE__ */ _("tr", { children: Zt.map((e) => /* @__PURE__ */ _("th", {
				scope: "col",
				abbr: e.long,
				className: Y.weekday,
				children: e.short
			}, e.long)) }) }), /* @__PURE__ */ _("tbody", { children: Lt(g.year, g.month).map((e, a) => /* @__PURE__ */ _("tr", { children: e.map((e, a) => {
				if (!e) return /* @__PURE__ */ _("td", { className: Y.empty }, a);
				let o = kt(e), s = It(o, t), l = o === n || o === r || o === i, u = o === kt(g);
				return /* @__PURE__ */ _("td", {
					role: "gridcell",
					"data-date": o,
					tabIndex: u ? 0 : -1,
					"aria-selected": l,
					"aria-disabled": s || void 0,
					"aria-current": o === f ? "date" : void 0,
					"aria-label": Xt(e),
					className: [
						Y.day,
						l ? Y.selected : void 0,
						o === f ? Y.today : void 0,
						P(o) ? Y.inRange : void 0,
						o === r && i ? Y.rangeStart : void 0,
						o === i && r ? Y.rangeEnd : void 0
					].filter(Boolean).join(" "),
					onClick: () => {
						j(e), s || c(o);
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
function en(e, t) {
	let n = kt(e);
	return t.min && n < t.min.slice(0, 10) ? At(t.min) ?? e : t.max && n > t.max.slice(0, 10) ? At(t.max) ?? e : e;
}
var tn = {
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
}, nn = {
	small: tn.small,
	medium: tn.medium,
	large: tn.large,
	fullscreen: tn.fullscreen
}, rn = a(function({ open: e, onClose: t, title: n, icon: r, closeLabel: i, actions: a, headerActions: o, size: s = "medium", dismissible: c = !0, className: d, classNames: m = {}, children: h, ...g }, y) {
	let b = p(null), x = f(() => I(b, y), [y]), S = p(!1), C = u(), w = s === "fullscreen", T = i ? /* @__PURE__ */ _(N, {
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
		if (!t || (e ? V(t) : B(t), !e)) return;
		let { overflow: n } = document.body.style;
		return document.body.style.overflow = "hidden", () => {
			document.body.style.overflow = n;
		};
	}, [e]), /* @__PURE__ */ _("dialog", {
		...g,
		ref: x,
		className: [
			tn.dialog,
			nn[s],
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
			className: [tn.surface, m.surface].filter(Boolean).join(" "),
			children: [
				(n || i || o) && /* @__PURE__ */ v("div", {
					className: [tn.header, m.header].filter(Boolean).join(" "),
					children: [
						w && T,
						r && /* @__PURE__ */ _("span", {
							className: tn.icon,
							"aria-hidden": "true",
							children: r
						}),
						n && /* @__PURE__ */ _("h2", {
							id: C,
							className: [tn.title, m.title].filter(Boolean).join(" "),
							children: n
						}),
						o,
						!w && T
					]
				}),
				/* @__PURE__ */ _("div", {
					className: [tn.content, m.content].filter(Boolean).join(" "),
					children: h
				}),
				a && /* @__PURE__ */ _("div", {
					className: [tn.actions, m.actions].filter(Boolean).join(" "),
					children: a
				})
			]
		})
	});
});
// src/components/DatePicker/Surface.tsx
function an() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches;
}
function on(e) {
	return e.open ? e.modal ? /* @__PURE__ */ _(rn, {
		open: !0,
		title: e.title,
		onClose: () => e.onClose(!0),
		actions: e.actions,
		size: "small",
		children: /* @__PURE__ */ _("div", {
			className: Y.modalBody,
			children: e.children
		})
	}) : /* @__PURE__ */ _(sn, { ...e }) : null;
}
function sn({ open: e, anchor: t, title: n, onClose: r, actions: i, children: a }) {
	let { ref: o } = S({
		open: e,
		anchor: t,
		onOutside: () => r(!1)
	});
	return /* @__PURE__ */ v("div", {
		ref: o,
		role: "dialog",
		"aria-label": n,
		className: `${y.popover} ${Y.surface}`,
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
var cn = (e) => String(e).padStart(2, "0"), ln = a(function(e, t) {
	let { value: n, onChange: r, minuteStep: i = 1, error: a, label: o = "Horário" } = e, s = Re(), [c, l] = m(null), [u, d] = m(null), f = (e, t) => {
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
							value: c ?? cn(n.hours),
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
							value: u ?? cn(n.minutes),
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
}), un = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
});
function dn(e) {
	return {
		min: e.min,
		max: e.max,
		disabledWeekdays: e.disabledWeekdays,
		disabledDates: e.disabledDates,
		isDateDisabled: e.isDateDisabled
	};
}
function fn(e, t, n, r) {
	return typeof e == "string" && e ? e : t === "invalid" ? n : t === "unavailable" ? r : e;
}
function pn(e) {
	let t = /^(\d{2}):(\d{2})$/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
var mn = a(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: o, withTime: s = !1, minuteStep: c = 1, minTime: u, maxTime: d, required: f, disabled: h, readOnly: y, error: b, supportingText: x, placeholder: S, density: C, className: w, invalidText: T = s ? "Data e hora inválidas" : "Data inválida", unavailableText: E = "Data indisponível", unavailableTimeText: D = "Horário indisponível", openLabel: k = "Abrir calendário", onBlur: A, onKeyDown: j, style: M, min: P, max: F, disabledWeekdays: L, disabledDates: R, isDateDisabled: z, ...B } = e, V = dn(e), ee = Re(r), te = p(null), H = p(null), U = p(null), W = p(a), [ne, re] = m(() => Ht(a)), [G, K] = m(null), [ie, ae] = m(!1), [oe, se] = m(!1), [ce, le] = m(null), [ue, de] = m({
		hours: 0,
		minutes: 0
	}), [fe, q] = m();
	l(() => {
		a !== W.current && (W.current = a, re(Ht(a)), K(null));
	}, [a]);
	let pe = (e) => {
		e !== W.current && (W.current = e, o(e));
	}, me = (t) => !It(t.slice(0, 10), V) && (!s || Gt(t, {
		min: e.min,
		max: e.max,
		minTime: u,
		maxTime: d
	})), he = (e) => {
		pe(e), re(Ht(e)), K(null);
	}, ge = (e) => {
		let t = zt(e.target.value, s);
		if (re(t), Rt(t).length < (s ? 12 : 8)) {
			K(null), pe(null);
			return;
		}
		let n = Vt(t, s);
		n ? me(n) ? (K(null), pe(n)) : (K("unavailable"), pe(null)) : (K("invalid"), pe(null));
	}, _e = (e) => {
		let t = Rt(ne).length;
		t > 0 && t < (s ? 12 : 8) && K("invalid"), A?.(e);
	}, ve = () => {
		h || y || (le(a?.slice(0, 10) ?? null), de(Ut(a) ?? pn(u) ?? {
			hours: 0,
			minutes: 0
		}), q(void 0), se(an()), ae(!0));
	}, ye = (e) => {
		ae(!1), e && te.current?.focus();
	}, be = (e) => {
		s ? (le(e), q(void 0), requestAnimationFrame(() => U.current?.focus())) : (he(e), ye(!0));
	}, xe = () => {
		if (!ce) return;
		let e = Wt(ce, ue.hours, ue.minutes);
		me(e) ? (he(e), ye(!0)) : q(D);
	}, Se = (e) => {
		e.altKey && e.key === "ArrowDown" && (e.preventDefault(), ve());
	};
	return /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ _(Dt, {
			id: ee,
			label: n,
			required: f,
			disabled: h,
			error: fn(b, G, T, E),
			supportingText: x,
			placeholder: S ?? (s ? "dd/mm/aaaa hh:mm" : "dd/mm/aaaa"),
			density: C,
			className: w,
			style: M,
			focused: ie,
			containerRef: (e) => {
				H.current = e;
			},
			trailing: /* @__PURE__ */ _(N, {
				label: k,
				icon: un(s ? "event_upcoming" : "calendar_today"),
				disabled: h || y,
				"aria-haspopup": "dialog",
				"aria-expanded": ie,
				onClick: ve
			}),
			children: (e) => /* @__PURE__ */ _("input", {
				...B,
				...e,
				ref: I(t, te),
				inputMode: "numeric",
				autoComplete: "off",
				value: ne,
				required: f,
				disabled: h,
				readOnly: y,
				onChange: ge,
				onBlur: _e,
				onKeyDown: (e) => {
					j?.(e), e.defaultPrevented || Se(e);
				}
			})
		}),
		i && /* @__PURE__ */ _("input", {
			type: "hidden",
			name: i,
			value: a ?? ""
		}),
		/* @__PURE__ */ v(on, {
			open: ie,
			modal: oe,
			anchor: H,
			title: s ? "Escolher data e hora" : "Escolher data",
			onClose: ye,
			actions: s ? /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _(O, {
				variant: "text",
				onClick: () => ye(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ _(O, {
				variant: "text",
				disabled: !ce,
				onClick: xe,
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ _($t, {
				rules: V,
				label: s ? "Data" : "Calendário",
				selected: ce,
				autoFocus: !0,
				onSelect: be
			}), s && /* @__PURE__ */ _(ln, {
				ref: U,
				value: ue,
				minuteStep: c,
				error: fe,
				onChange: (e) => {
					de(e), q(void 0);
				}
			})]
		})
	] });
}), hn = a(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: o, minDays: s, maxDays: c, withTime: u = !1, minuteStep: d = 1, defaultStartTime: f = "00:00", defaultEndTime: h = "23:59", startTimeLabel: y = "Horário de início", endTimeLabel: b = "Horário do fim", required: x, disabled: S, readOnly: C, error: w, supportingText: T, placeholder: E, density: D, className: k, invalidText: A = "Período inválido", unavailableText: j = "Período indisponível", openLabel: M = "Abrir calendário", onBlur: P, onKeyDown: F, style: L, min: R, max: z, disabledWeekdays: B, disabledDates: V, isDateDisabled: ee, ...te } = e, H = dn(e), U = Re(r), W = p(null), ne = p(null), re = p(null), G = p(a), K = u ? 12 : 8, ie = (e) => e.start ? `${Ht(e.start)}${e.end ? ` – ${Ht(e.end)}` : ""}` : "", [ae, oe] = m(() => ie(a)), [se, ce] = m(null), [le, ue] = m(!1), [de, fe] = m(!1), [q, pe] = m({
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
		(a.start !== G.current.start || a.end !== G.current.end) && (G.current = a, oe(ie(a)), ce(null));
	}, [a.start, a.end]);
	let be = (e) => {
		(e.start !== G.current.start || e.end !== G.current.end) && (G.current = e, o(e));
	}, xe = (e, t) => {
		let n = Kt(e, t) + 1;
		return !(s !== void 0 && n < s || c !== void 0 && n > c);
	}, Se = (t, n) => !u || Gt(t, {
		min: e.min,
		max: e.max
	}) && Gt(n, {
		min: e.min,
		max: e.max
	}), Ce = (e) => {
		let t = Bt(e.target.value, u);
		oe(t);
		let n = Rt(t), r = n.length >= K ? Vt(n.slice(0, K), u) : null, i = n.length === K * 2 ? Vt(n.slice(K, K * 2), u) : null;
		n.length < K ? (ce(null), be({
			start: null,
			end: null
		})) : !r || n.length === K * 2 && !i ? (ce("invalid"), be({
			start: null,
			end: null
		})) : It(r.slice(0, 10), H) || i && It(i.slice(0, 10), H) ? (ce("unavailable"), be({
			start: null,
			end: null
		})) : i && i < r ? (ce("invalid"), be({
			start: null,
			end: null
		})) : i && (!xe(r, i) || !Se(r, i)) ? (ce("unavailable"), be({
			start: null,
			end: null
		})) : (ce(null), be({
			start: r,
			end: i
		}));
	}, we = (e) => {
		let t = Rt(ae).length;
		(t > 0 && t < K || t > K && t < K * 2) && ce("invalid"), P?.(e);
	}, Te = () => {
		S || C || (pe({
			start: a.start?.slice(0, 10) ?? null,
			end: a.end?.slice(0, 10) ?? null
		}), he(Ut(a.start) ?? pn(f) ?? {
			hours: 0,
			minutes: 0
		}), _e(Ut(a.end) ?? pn(h) ?? {
			hours: 23,
			minutes: 59
		}), ye(void 0), fe(an()), ue(!0));
	}, Ee = (e) => {
		ue(!1), e && W.current?.focus();
	}, De = !(!q.start || q.end), Oe = De ? {
		...H,
		isDateDisabled: (e) => {
			if (H.isDateDisabled?.(e)) return !0;
			if (e < q.start) return !1;
			let t = Kt(q.start, e) + 1;
			return c !== void 0 && t > c || s !== void 0 && t < s;
		}
	} : H, ke = (e) => {
		pe(e), be(e), oe(ie(e)), ce(null), Ee(!0);
	};
	return /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ _(Dt, {
			id: U,
			label: n,
			required: x,
			disabled: S,
			error: fn(w, se, A, j),
			supportingText: T,
			placeholder: E ?? (u ? "dd/mm/aaaa hh:mm – dd/mm/aaaa hh:mm" : "dd/mm/aaaa – dd/mm/aaaa"),
			density: D,
			className: k,
			style: L,
			focused: le,
			containerRef: (e) => {
				ne.current = e;
			},
			trailing: /* @__PURE__ */ _(N, {
				label: M,
				icon: un("date_range"),
				disabled: S || C,
				"aria-haspopup": "dialog",
				"aria-expanded": le,
				onClick: Te
			}),
			children: (e) => /* @__PURE__ */ _("input", {
				...te,
				...e,
				ref: I(t, W),
				inputMode: "numeric",
				autoComplete: "off",
				value: ae,
				required: x,
				disabled: S,
				readOnly: C,
				onChange: Ce,
				onBlur: we,
				onKeyDown: (e) => {
					F?.(e), e.defaultPrevented || e.altKey && e.key === "ArrowDown" && (e.preventDefault(), Te());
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
		/* @__PURE__ */ v(on, {
			open: le,
			modal: de,
			anchor: ne,
			title: u ? "Escolher período e horários" : "Escolher período",
			onClose: Ee,
			actions: u ? /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _(O, {
				variant: "text",
				onClick: () => Ee(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ _(O, {
				variant: "text",
				disabled: !q.start || !q.end,
				onClick: () => {
					if (!q.start || !q.end) return;
					let e = Wt(q.start, me.hours, me.minutes), t = Wt(q.end, ge.hours, ge.minutes);
					t < e ? ye(A) : Se(e, t) ? ke({
						start: e,
						end: t
					}) : ye(j);
				},
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ _($t, {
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
					u ? (pe(t), requestAnimationFrame(() => re.current?.focus())) : ke(t);
				}
			}), u && /* @__PURE__ */ v("div", {
				className: Y.timeRange,
				children: [/* @__PURE__ */ _(ln, {
					ref: re,
					label: y,
					value: me,
					minuteStep: d,
					onChange: (e) => {
						he(e), ye(void 0);
					}
				}), /* @__PURE__ */ _(ln, {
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
}), gn = {
	list: "pgm-list-fwIXq9",
	item: "pgm-item-ALTmJF",
	full: "pgm-full--rVVPe",
	label: "pgm-label-PWQ4X3",
	value: "pgm-value-UGI5U8",
	inline: "pgm-inline-ecVGqi"
}, _n = (e) => e == null || e === !1 || e === "", vn = a(function(e, t) {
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
			gn.list,
			i === "inline" ? gn.inline : void 0,
			s
		].filter(Boolean).join(" "),
		children: n.map((e, t) => /* @__PURE__ */ v("div", {
			className: [gn.item, e.fullWidth ? gn.full : void 0].filter(Boolean).join(" "),
			children: [/* @__PURE__ */ _("dt", {
				className: gn.label,
				children: e.label
			}), /* @__PURE__ */ _("dd", {
				className: gn.value,
				children: _n(e.value) ? a : e.value
			})]
		}, e.key ?? t))
	});
}), yn = {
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
}, bn = {
	plain: void 0,
	filled: yn.filled,
	outlined: yn.outlined
}, xn = (e) => e == null || e === !1 || e === "", Sn = a(function(e, t) {
	let { title: n, headingLevel: r = 1, breadcrumb: i, overline: a, supportingText: o, leading: s, status: c, actions: l, items: u, emptyValue: d = "—", variant: f = "plain", sticky: p = !1, className: m, children: h, ...g } = e, y = `h${r}`;
	return /* @__PURE__ */ v("header", {
		...g,
		ref: t,
		className: [
			yn.header,
			bn[f],
			p ? yn.sticky : void 0,
			m
		].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ _("div", {
				className: yn.breadcrumb,
				children: i
			}),
			/* @__PURE__ */ v("div", {
				className: yn.main,
				children: [
					s && /* @__PURE__ */ _("div", {
						className: yn.leading,
						children: s
					}),
					/* @__PURE__ */ v("div", {
						className: yn.titles,
						children: [
							a && /* @__PURE__ */ _("span", {
								className: yn.overline,
								children: a
							}),
							/* @__PURE__ */ v("div", {
								className: yn.titleRow,
								children: [/* @__PURE__ */ _(y, {
									className: yn.title,
									children: n
								}), c && /* @__PURE__ */ _("span", {
									className: yn.status,
									children: c
								})]
							}),
							o && /* @__PURE__ */ _("div", {
								className: yn.supporting,
								children: o
							})
						]
					}),
					l && /* @__PURE__ */ _("div", {
						className: yn.actions,
						children: l
					})
				]
			}),
			u && u.length > 0 && /* @__PURE__ */ _("dl", {
				className: yn.items,
				children: u.map((e, t) => /* @__PURE__ */ v("div", {
					className: yn.item,
					children: [/* @__PURE__ */ _("dt", {
						className: yn.itemLabel,
						children: e.label
					}), /* @__PURE__ */ _("dd", {
						className: [yn.itemValue, e.emphasis ? yn.emphasis : void 0].filter(Boolean).join(" "),
						children: xn(e.value) ? d : e.value
					})]
				}, e.key ?? t))
			}),
			h
		]
	});
}), Cn = {
	emptyState: "pgm-emptyState-OlmHA5",
	title: "pgm-title-xPfUfS",
	description: "pgm-description-oWwH1T",
	action: "pgm-action-dqxw1C",
	icon: "pgm-icon-qVCyhN"
}, wn = a(function(e, t) {
	let { icon: n, title: r, description: i, action: a, className: o, ...s } = e;
	return /* @__PURE__ */ v("div", {
		...s,
		ref: t,
		className: [Cn.emptyState, o].filter(Boolean).join(" "),
		children: [
			n && /* @__PURE__ */ _("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${Cn.icon}`,
				children: n
			}),
			/* @__PURE__ */ _("p", {
				className: Cn.title,
				children: r
			}),
			i && /* @__PURE__ */ _("p", {
				className: Cn.description,
				children: i
			}),
			a && /* @__PURE__ */ _("div", {
				className: Cn.action,
				children: a
			})
		]
	});
}), Tn = {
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
}, En = r(null), Dn = a(function(e, t) {
	let { multiple: n = !0, expanded: r, defaultExpanded: i = [], onExpandedChange: a, className: o, children: s, ...c } = e, [l, u] = m([...i]), d = r ?? l;
	return /* @__PURE__ */ _(En.Provider, {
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
			className: [Tn.accordion, o].filter(Boolean).join(" "),
			children: s
		})
	});
}), On = {
	outlined: Tn.outlined,
	filled: Tn.filled,
	plain: Tn.plain
}, kn = a(function(e, t) {
	let { title: n, value: r, supportingText: i, meta: a, actions: o, leading: s, expanded: l, defaultExpanded: u = !1, onExpandedChange: d, headingLevel: f = 3, variant: p = "outlined", iconPosition: h = "start", disabled: g = !1, keepMounted: y = !1, flush: b = !1, id: x, className: S, children: C, ...w } = e, T = Re(x), E = c(En), D = !!(E && r !== void 0), [O, k] = m(u), A = D ? E.isExpanded(r) : l ?? O, j = `h${f}`, M = () => {
		g || (D ? E.toggle(r) : l === void 0 && k(!A), d?.(!A));
	}, N = /* @__PURE__ */ _("span", {
		className: Tn.chevron,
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
			Tn.section,
			On[p],
			A ? Tn.expanded : void 0,
			g ? Tn.disabled : void 0,
			S
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("div", {
			className: Tn.header,
			children: [
				/* @__PURE__ */ _(j, {
					className: Tn.heading,
					children: /* @__PURE__ */ v("button", {
						type: "button",
						id: `${T}-trigger`,
						className: Tn.trigger,
						"aria-expanded": A,
						"aria-controls": `${T}-panel`,
						disabled: g,
						onClick: M,
						children: [
							h === "start" && N,
							s && /* @__PURE__ */ _("span", {
								className: Tn.leading,
								children: s
							}),
							/* @__PURE__ */ v("span", {
								className: Tn.titles,
								children: [/* @__PURE__ */ _("span", {
									className: Tn.title,
									children: n
								}), i && /* @__PURE__ */ _("span", {
									className: Tn.supporting,
									children: i
								})]
							}),
							h === "end" && !a && !o && N
						]
					})
				}),
				a && /* @__PURE__ */ _("span", {
					className: Tn.meta,
					children: a
				}),
				o && /* @__PURE__ */ _("span", {
					className: Tn.actions,
					children: o
				}),
				h === "end" && (a || o) && /* @__PURE__ */ _("span", {
					className: Tn.endChevron,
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
			className: [Tn.panel, b ? Tn.flush : void 0].filter(Boolean).join(" "),
			children: C
		})]
	});
}), An = {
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
}, jn = {
	small: An.small,
	medium: An.medium,
	large: An.large
}, Mn = {
	"primary-container": An.primaryContainer,
	"secondary-container": An.secondaryContainer,
	"tertiary-container": An.tertiaryContainer,
	primary: An.primary,
	secondary: An.secondary,
	tertiary: An.tertiary,
	surface: An.surface
}, Nn = a(function(e, t) {
	let { icon: n, label: r, extended: i = !1, size: a = "medium", color: o = "primary-container", lowered: s = !1, position: c = "inline", disabled: l = !1, tooltip: u, tooltipPlacement: d = "top", className: f, ...p } = e, m = [
		An.fab,
		jn[a],
		Mn[o],
		i ? An.extended : void 0,
		s ? An.lowered : void 0,
		c === "fixed" ? An.fixed : void 0,
		f
	].filter(Boolean).join(" "), h = /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
		className: An.icon,
		"aria-hidden": "true",
		children: n
	}), /* @__PURE__ */ _("span", {
		className: i ? An.label : An.visuallyHidden,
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
	return u ?? !i ? /* @__PURE__ */ _(w, {
		text: r,
		placement: d,
		describes: !1,
		children: y
	}) : y;
});
// src/components/Progress/clamp.ts
function Pn(e) {
	return Number.isNaN(e) ? 0 : Math.min(100, Math.max(0, e));
}
var Fn = {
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
}, In = 4, Ln = 4, Rn = a(function(e, t) {
	let { value: n, label: r, size: i = 40, className: a, style: o, ...s } = e, c = typeof n == "number", l = c ? Pn(n) : void 0, u = (i - In) / 2, d = 100 / (2 * Math.PI * u), f = In * d, p = Ln * d, m = c ? Math.max(l - f, 0) : 0, h = l + p + f / 2, g = c ? Math.max(100 - l - 2 * p - f, 0) : 0;
	return /* @__PURE__ */ _("div", {
		"aria-label": r,
		...s,
		ref: t,
		role: "progressbar",
		"aria-valuemin": c ? 0 : void 0,
		"aria-valuemax": c ? 100 : void 0,
		"aria-valuenow": l,
		className: [
			Fn.circular,
			c ? Fn.determinate : Fn.indeterminate,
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
					className: Fn.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				}),
				c && l > 0 && l < 100 && g > 0 && /* @__PURE__ */ _("circle", {
					className: Fn.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: `${g} 100`,
					strokeDashoffset: -h
				}),
				c && l > 0 && /* @__PURE__ */ _("circle", {
					className: Fn.arc,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: l === 100 ? "100 0" : `${m} 100`,
					strokeDashoffset: l === 100 ? 0 : -f / 2
				}),
				!c && /* @__PURE__ */ _("circle", {
					className: `${Fn.arc} ${Fn.spinner}`,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				})
			]
		})
	});
}), zn = a(function(e, t) {
	let { value: n, label: r, className: i, style: a, ...o } = e, s = typeof n == "number", c = s ? Pn(n) : void 0;
	return /* @__PURE__ */ _("div", {
		"aria-label": r,
		...o,
		ref: t,
		role: "progressbar",
		"aria-valuemin": s ? 0 : void 0,
		"aria-valuemax": s ? 100 : void 0,
		"aria-valuenow": c,
		className: [
			Fn.linear,
			s ? Fn.determinate : Fn.indeterminate,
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
			c > 0 && /* @__PURE__ */ _("span", { className: Fn.bar }),
			c < 100 && /* @__PURE__ */ _("span", { className: Fn.track }),
			c < 100 && /* @__PURE__ */ _("span", { className: Fn.stop })
		] }) : /* @__PURE__ */ v(g, { children: [
			/* @__PURE__ */ _("span", { className: Fn.track }),
			/* @__PURE__ */ _("span", { className: `${Fn.bar} ${Fn.primaryBar}` }),
			/* @__PURE__ */ _("span", { className: `${Fn.bar} ${Fn.secondaryBar}` })
		] })
	});
});
// src/components/FileUpload/files.ts
function Bn(e) {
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
function Vn(e, t) {
	if (!t) return !0;
	let n = e.name.toLowerCase(), r = (e.type || "").toLowerCase();
	return t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean).some((e) => e.startsWith(".") ? n.endsWith(e) : e.endsWith("/*") ? r.startsWith(e.slice(0, -1)) : r === e);
}
function Hn(e, t) {
	let n = e.toLowerCase(), r = (t || "").toLowerCase();
	return r === "application/pdf" || n.endsWith(".pdf") ? "picture_as_pdf" : r.startsWith("image/") || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/.test(n) ? "image" : /\.(xlsx?|csv|ods)$/.test(n) || r.includes("spreadsheet") || r === "text/csv" ? "table_view" : /\.(docx?|odt|rtf|txt)$/.test(n) || r.includes("word") ? "description" : /\.(zip|rar|7z|tar|gz)$/.test(n) ? "folder_zip" : "draft";
}
function Un(e, t) {
	let { accept: n, maxSize: r, maxFiles: i, current: a = 0 } = t, o = t.typeMessage ?? (() => "Tipo de arquivo não aceito"), s = t.sizeMessage ?? ((e, t) => `Arquivo maior que ${Bn(t)}`), c = t.countMessage ?? ((e, t) => t === 1 ? "Envie só 1 arquivo" : `Envie no máximo ${t} arquivos`), l = [], u = [];
	for (let t of e) Vn(t, n) ? r !== void 0 && t.size > r ? u.push({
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
}, Wn = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), Gn = a(function(e, t) {
	let { name: n, size: r, type: i, meta: a, status: o = "idle", progress: s, error: c, icon: l, href: u, extra: d, disabled: f = !1, onPreview: p, onRemove: m, onRetry: h, labels: g = {}, className: y, ...b } = e, x = l ?? Hn(n, i), S = o === "uploading", C = o === "error", w = g.uploading ?? ((e) => e === void 0 ? "Enviando…" : `Enviando… ${Math.round(e)}%`), T = r === void 0 ? void 0 : Bn(r), E = C ? c ?? "Falha no envio" : S ? w(s) : a ?? T;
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
				children: typeof x == "string" ? Wn(C ? "error" : x) : x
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
					S && /* @__PURE__ */ _(zn, {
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
					C && h && /* @__PURE__ */ _(N, {
						size: "small",
						icon: Wn("refresh"),
						label: (g.retry ?? ((e) => `Enviar ${e} de novo`))(n),
						disabled: f,
						onClick: h
					}),
					p && !S && !C && /* @__PURE__ */ _(N, {
						size: "small",
						icon: Wn("visibility"),
						label: (g.preview ?? ((e) => `Visualizar ${e}`))(n),
						disabled: f,
						onClick: p
					}),
					m && /* @__PURE__ */ _(N, {
						size: "small",
						icon: Wn(S ? "close" : "delete"),
						label: (g.remove ?? ((e) => `Remover ${e}`))(n),
						disabled: f,
						onClick: m
					})
				]
			})
		]
	});
}), Kn = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), qn = a(function(e, t) {
	let { onFilesAdd: n, files: r = [], onRemove: i, onPreview: a, onRetry: o, onReject: s, label: c, accept: l, multiple: u = !0, maxSize: d, maxFiles: h, disabled: g = !1, required: y, name: b, variant: x = "dropzone", dropText: S, browseText: C = "selecione no computador", buttonLabel: w, icon: T = "upload_file", supportingText: E, error: D, messages: k = {}, fileLabels: A, inputProps: j, id: M, className: N, ...P } = e, F = Re(M), L = p(null), R = f(() => I(L, t), [t]), z = p(0), [B, V] = m(!1), [ee, te] = m([]), H = h !== void 0 && r.length >= h, U = g || H, W = typeof D == "string" && D ? D : void 0, ne = !!D, re = (e) => {
		if (U || !e || e.length === 0) return;
		let { accepted: t, rejected: i } = Un(u ? Array.from(e) : Array.from(e).slice(0, 1), {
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
		U || L.current?.click();
	}, K = x === "dropzone" ? {
		onDragEnter: (e) => {
			e.preventDefault(), U || (z.current += 1, V(!0));
		},
		onDragOver: (e) => {
			e.preventDefault(), U || (e.dataTransfer.dropEffect = "copy");
		},
		onDragLeave: () => {
			z.current = Math.max(0, z.current - 1), z.current === 0 && V(!1);
		},
		onDrop: (e) => {
			e.preventDefault(), z.current = 0, V(!1), re(e.dataTransfer.files);
		}
	} : {}, ie = `${F}-helper`, ae = `${F}-label`, oe = W ?? E, se = u ? "Arraste arquivos aqui ou" : "Arraste o arquivo aqui ou";
	return /* @__PURE__ */ v("div", {
		...P,
		role: "group",
		"aria-labelledby": c ? ae : void 0,
		className: [
			X.upload,
			ne ? X.invalid : void 0,
			g ? X.disabled : void 0,
			N
		].filter(Boolean).join(" "),
		children: [
			c && /* @__PURE__ */ v("span", {
				id: ae,
				className: X.label,
				children: [c, y && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					children: " *"
				})]
			}),
			/* @__PURE__ */ _("input", {
				...j,
				ref: R,
				id: F,
				type: "file",
				name: b,
				accept: l,
				multiple: u,
				disabled: U,
				required: y && r.length === 0,
				tabIndex: -1,
				"aria-hidden": "true",
				className: X.input,
				onChange: (e) => {
					re(e.target.files), e.target.value = "";
				}
			}),
			x === "dropzone" ? /* @__PURE__ */ v("div", {
				...K,
				className: [
					X.dropzone,
					B ? X.dragging : void 0,
					U ? X.dropzoneInactive : void 0
				].filter(Boolean).join(" "),
				onClick: (e) => {
					e.target.closest("button") || G();
				},
				children: [
					/* @__PURE__ */ _("span", {
						className: X.dropIcon,
						"aria-hidden": "true",
						children: Kn(T)
					}),
					/* @__PURE__ */ v("span", {
						className: X.dropText,
						children: [
							S ?? se,
							" ",
							/* @__PURE__ */ _("button", {
								type: "button",
								className: X.browse,
								disabled: U,
								"aria-describedby": oe ? ie : void 0,
								onClick: G,
								children: C
							})
						]
					}),
					oe && /* @__PURE__ */ _("span", {
						id: ie,
						className: W ? X.errorText : X.dropHint,
						children: oe
					})
				]
			}) : /* @__PURE__ */ v("div", {
				className: X.buttonRow,
				children: [/* @__PURE__ */ _(O, {
					variant: "outlined",
					icon: Kn("attach_file"),
					disabled: U,
					"aria-describedby": oe ? ie : void 0,
					onClick: G,
					children: w ?? (u ? "Anexar arquivos" : "Anexar arquivo")
				}), oe && /* @__PURE__ */ _("span", {
					id: ie,
					className: W ? X.errorText : X.hint,
					children: oe
				})]
			}),
			/* @__PURE__ */ _("div", {
				role: "alert",
				className: X.rejections,
				children: ee.length > 0 && /* @__PURE__ */ _("ul", {
					className: X.rejectionList,
					children: ee.map((e, t) => /* @__PURE__ */ v("li", { children: [
						/* @__PURE__ */ _("strong", { children: e.file.name }),
						": ",
						e.message
					] }, `${e.file.name}-${t}`))
				})
			}),
			r.length > 0 && /* @__PURE__ */ _("ul", {
				className: X.list,
				children: r.map((e) => /* @__PURE__ */ _("li", { children: /* @__PURE__ */ _(Gn, {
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
}), Jn = {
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
}, Yn = a(function(e, t) {
	let { className: n, children: r, ...i } = e;
	return /* @__PURE__ */ _("div", {
		...i,
		ref: t,
		className: [Jn.container, n].filter(Boolean).join(" "),
		children: /* @__PURE__ */ _("div", {
			className: Jn.grid,
			children: r
		})
	});
}), Xn = a(function(e, t) {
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
			Jn.item,
			i ? Jn.withStart : void 0,
			a
		].filter(Boolean).join(" "),
		children: s
	});
}), Zn = a(function(e, t) {
	let { title: n, description: r, actions: i, variant: a = "card", headingLevel: o = 2, className: s, children: c, id: l, ...d } = e, f = `h${o}`, p = u(), m = n ? `${l ?? p}-title` : void 0;
	return /* @__PURE__ */ v("section", {
		...d,
		id: l,
		ref: t,
		"aria-labelledby": d["aria-labelledby"] ?? m,
		className: [
			Jn.section,
			a === "card" ? Jn.card : void 0,
			s
		].filter(Boolean).join(" "),
		children: [(n || r || i) && /* @__PURE__ */ v("div", {
			className: Jn.header,
			children: [/* @__PURE__ */ v("div", {
				className: Jn.headerText,
				children: [n && /* @__PURE__ */ _(f, {
					id: m,
					className: Jn.title,
					children: n
				}), r && /* @__PURE__ */ _("p", {
					className: Jn.description,
					children: r
				})]
			}), i && /* @__PURE__ */ _("div", {
				className: Jn.actions,
				children: i
			})]
		}), c]
	});
}), Qn = { icon: "pgm-icon-szG-Xx" };
// src/components/Icon/Icon.tsx
function $n(e, t, n, r) {
	let i = [];
	return e !== void 0 && i.push(`"FILL" ${+!!e}`), n === void 0 ? typeof t == "string" && i.push(`"wght" var(--pgm-sys-icon-${t}-weight${e ? "-filled" : ""})`) : i.push(`"wght" ${n}`), r !== void 0 && i.push(`"GRAD" ${r}`), i.length ? i.join(", ") : void 0;
}
var er = a(function(e, t) {
	let { name: n, filled: r, size: i, weight: a, grade: o, label: s, className: c, style: l, ...u } = e, d = i === void 0 ? void 0 : typeof i == "number" ? `${i}px` : `var(--pgm-sys-icon-${i}-size)`, f = { ...l };
	d && (f.fontSize = d);
	let p = $n(r, i, a, o);
	return p && (f.fontVariationSettings = p), /* @__PURE__ */ _("span", {
		translate: "no",
		...u,
		ref: t,
		role: s ? "img" : u.role,
		"aria-label": s ?? u["aria-label"],
		"aria-hidden": s || u["aria-label"] ? void 0 : !0,
		className: [Qn.icon, c].filter(Boolean).join(" "),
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
}, tr = r({}), nr = a(function(e, t) {
	let { dividers: n = !0, density: r, renderLink: i, className: a, children: o, ...s } = e;
	return /* @__PURE__ */ _(tr.Provider, {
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
}), rr = {
	secondary: Z.secondary,
	primary: Z.primary,
	tertiary: Z.tertiary,
	error: Z.error,
	neutral: Z.neutral
}, ir = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), ar = a(function(e, t) {
	let { children: n, supportingText: r, overline: i, leading: a, leadingIcon: o, leadingTone: s = "secondary", meta: l, trailing: u, highlighted: d = !1, selected: f = !1, disabled: p = !1, href: m, target: h, onClick: y, renderLink: b, className: x, ...S } = e, C = c(tr), w = m !== void 0 || y !== void 0, T = /* @__PURE__ */ v(g, { children: [
		a ? /* @__PURE__ */ _("span", {
			className: Z.leading,
			children: a
		}) : o && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: `${Z.leadingIcon} ${rr[s]}`,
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
	return E = m !== void 0 && !p ? (b ?? C.renderLink ?? ir)({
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
function or(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function sr(e) {
	return e.nodeType === Node.TEXT_NODE ? e.textContent ?? "" : e instanceof Element && e.getAttribute("aria-hidden") === "true" ? "" : Array.from(e.childNodes).map(sr).join("");
}
function cr(e, t, n) {
	if (e.length === 0) return null;
	let r = e.indexOf(t), i = r;
	if (n === "ArrowDown" || n === "ArrowRight") i = r < 0 ? 0 : (r + 1) % e.length;
	else if (n === "ArrowUp" || n === "ArrowLeft") i = r < 0 ? e.length - 1 : (r - 1 + e.length) % e.length;
	else if (n === "Home") i = 0;
	else if (n === "End") i = e.length - 1;
	else return null;
	return e[i].focus(), e[i];
}
function lr(e, t, n) {
	let r = e.indexOf(t), i = or(n), a = [...e.slice(r + 1), ...e.slice(0, r + 1)].find((e) => or(sr(e)).trim().startsWith(i));
	return a?.focus(), a ?? null;
}
var ur = {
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
}, dr = r(null), fr = "[role^=\"menuitem\"]:not([aria-disabled=\"true\"])";
function pr(e) {
	return e ? Array.from(e.querySelectorAll(fr)) : [];
}
var mr = a(function(e, t) {
	return e.open ? /* @__PURE__ */ _(hr, {
		...e,
		ref: t
	}) : null;
}), hr = a(function(e, t) {
	let { open: n, onClose: r, anchor: i, placement: a, label: o, renderLink: c, className: l, onKeyDown: u, children: p, ...m } = e, { ref: h } = S({
		open: n,
		anchor: i,
		placement: a,
		onOutside: r
	}), g = f(() => I(h, t), [h, t]), v = s(() => {
		r(), i.current?.focus();
	}, [i, r]);
	d(() => {
		let e = pr(h.current);
		(e.find((e) => e.getAttribute("aria-checked") === "true" && e.getAttribute("role") === "menuitemradio") ?? e[0])?.focus();
	}, [h]);
	let b = (e) => {
		if (u?.(e), e.defaultPrevented) return;
		let t = pr(h.current);
		e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), v()) : e.key === "Tab" ? r() : cr(t, document.activeElement, e.key) ? e.preventDefault() : e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && lr(t, document.activeElement, e.key);
	};
	return /* @__PURE__ */ _(dr.Provider, {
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
				y.popover,
				ur.menu,
				l
			].filter(Boolean).join(" "),
			onKeyDown: b,
			children: p
		})
	});
}), gr = {
	item: "menuitem",
	checkbox: "menuitemcheckbox",
	radio: "menuitemradio"
}, _r = a(function(e, t) {
	let { icon: n, trailingIcon: r, supportingText: i, shortcut: a, type: o = "item", checked: s = !1, destructive: l = !1, closeOnSelect: u, onSelect: d, disabled: f = !1, onClick: p, className: m, children: h, ...g } = e, v = c(dr), y = o !== "item", b = y ? s ? "check" : void 0 : n;
	return /* @__PURE__ */ _("button", {
		...g,
		ref: t,
		type: "button",
		role: gr[o],
		tabIndex: -1,
		"aria-checked": y ? s : void 0,
		"aria-disabled": f || void 0,
		className: [
			ur.item,
			l ? ur.destructive : void 0,
			m
		].filter(Boolean).join(" "),
		onClick: (e) => {
			f ? e.preventDefault() : (p?.(e), e.defaultPrevented || (d?.(), v?.select(u ?? o !== "checkbox")));
		},
		children: vr({
			leading: b,
			selectable: y,
			trailingIcon: r,
			supportingText: i,
			shortcut: a,
			children: h
		})
	});
});
function vr({ leading: e, selectable: t, trailingIcon: n, supportingText: r, shortcut: i, children: a }) {
	return /* @__PURE__ */ v(g, { children: [
		(e || t) && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${ur.icon}`,
			children: e
		}),
		/* @__PURE__ */ v("span", {
			className: ur.text,
			children: [/* @__PURE__ */ _("span", {
				className: ur.label,
				children: a
			}), r && /* @__PURE__ */ _("span", {
				className: ur.supporting,
				children: r
			})]
		}),
		i && /* @__PURE__ */ _("span", {
			className: ur.shortcut,
			children: i
		}),
		n && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${ur.icon}`,
			children: n
		})
	] });
}
var yr = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), br = a(function(e, t) {
	let { href: n, icon: r, trailingIcon: i, supportingText: a, disabled: o = !1, renderLink: s, onClick: l, onKeyDown: u, className: d, children: f, ...p } = e, m = c(dr);
	return (s ?? m?.renderLink ?? yr)({
		...p,
		ref: t,
		href: n,
		role: "menuitem",
		tabIndex: -1,
		"aria-disabled": o || void 0,
		className: [ur.item, d].filter(Boolean).join(" "),
		onClick: (e) => {
			o ? e.preventDefault() : (l?.(e), e.defaultPrevented || m?.select("navigate"));
		},
		onKeyDown: (e) => {
			u?.(e), e.defaultPrevented || e.key !== " " || (e.preventDefault(), e.currentTarget.click());
		},
		children: vr({
			leading: r,
			trailingIcon: i,
			supportingText: a,
			children: f
		})
	});
});
function xr() {
	return /* @__PURE__ */ _("div", {
		role: "separator",
		className: ur.divider
	});
}
function Sr({ label: e, children: t }) {
	let n = u();
	return /* @__PURE__ */ v("div", {
		role: "group",
		"aria-labelledby": n,
		className: ur.group,
		children: [/* @__PURE__ */ _("div", {
			id: n,
			className: ur.groupLabel,
			children: e
		}), t]
	});
}
var Cr = {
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
}, wr = {
	up: "trending_up",
	down: "trending_down",
	neutral: "trending_flat"
}, Tr = {
	positive: Cr.positive,
	negative: Cr.negative,
	neutral: Cr.neutral
};
function Er(e) {
	if (typeof e != "string" && typeof e != "number") return "neutral";
	let t = String(e).trim();
	return /^[-−–]/.test(t) ? "down" : /^\+/.test(t) || typeof e == "number" && e > 0 ? "up" : "neutral";
}
var Dr = a(function(e, t) {
	let { label: n, value: r, delta: i, trend: a, sentiment: o, trendLabels: s = {}, supportingText: c, icon: l, action: u, size: d = "medium", variant: f = "outlined", padding: p = "normal", loading: m = !1, className: h, children: g, ...y } = e, b = a ?? Er(i), x = o ?? (b === "up" ? "positive" : b === "down" ? "negative" : "neutral"), S = {
		up: s.up ?? "Alta",
		down: s.down ?? "Queda",
		neutral: s.neutral ?? "Estável"
	}[b], C = i != null && i !== !1 && i !== "";
	return /* @__PURE__ */ v(Fe, {
		...y,
		ref: t,
		variant: f,
		padding: p,
		"aria-busy": m || void 0,
		className: [
			Cr.metric,
			d === "small" ? Cr.small : void 0,
			h
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ v("div", {
				className: Cr.head,
				children: [
					l && /* @__PURE__ */ _("span", {
						className: Cr.icon,
						"aria-hidden": "true",
						children: typeof l == "string" ? /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							children: l
						}) : l
					}),
					/* @__PURE__ */ _("span", {
						className: Cr.label,
						children: n
					}),
					u && /* @__PURE__ */ _("span", {
						className: Cr.action,
						children: u
					})
				]
			}),
			/* @__PURE__ */ _("span", {
				className: Cr.value,
				children: m ? /* @__PURE__ */ _(it, {
					width: "60%",
					className: Cr.skeleton
				}) : r
			}),
			C && !m && /* @__PURE__ */ v("span", {
				className: [Cr.delta, Tr[x]].join(" "),
				children: [
					/* @__PURE__ */ _("span", {
						className: `material-symbols-rounded ${Cr.trendIcon}`,
						"aria-hidden": "true",
						children: wr[b]
					}),
					/* @__PURE__ */ v("span", {
						className: Cr.visuallyHidden,
						children: [S, ": "]
					}),
					i
				]
			}),
			c && (m ? /* @__PURE__ */ _(it, { width: "80%" }) : /* @__PURE__ */ _("span", {
				className: Cr.supporting,
				children: c
			})),
			g && /* @__PURE__ */ _("div", {
				className: Cr.content,
				children: g
			})
		]
	});
}), Or = {
	rail: "pgm-rail-bvns5-",
	section: "pgm-section-9BctHN",
	sectionLabel: "pgm-sectionLabel-1jsZ5a",
	item: "pgm-item-XEXI9L",
	active: "pgm-active-U3hSUu",
	icon: "pgm-icon--hpb6P",
	label: "pgm-label-zCKyAC"
}, kr = ({ children: e, ...t }) => /* @__PURE__ */ _("a", {
	...t,
	children: e
}), Ar = a(function(e, n) {
	let { label: r, sections: i, onNavigate: a, renderLink: o = kr, className: s, ...c } = e, l = u();
	return /* @__PURE__ */ _("nav", {
		...c,
		ref: n,
		"aria-label": r,
		className: [Or.rail, s].filter(Boolean).join(" "),
		children: i.filter((e) => e.items.length > 0).map((e) => {
			let n = `${l}-${e.key}`;
			return /* @__PURE__ */ v("div", {
				role: "group",
				"aria-labelledby": n,
				className: Or.section,
				children: [/* @__PURE__ */ _("span", {
					id: n,
					className: Or.sectionLabel,
					children: e.label
				}), e.items.map((e) => /* @__PURE__ */ _(t, { children: o({
					href: e.href,
					className: [Or.item, e.active ? Or.active : void 0].filter(Boolean).join(" "),
					"aria-current": e.active ? "page" : void 0,
					onClick: a ? () => a() : void 0,
					children: /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${Or.icon}`,
						children: e.icon
					}), /* @__PURE__ */ _("span", {
						className: Or.label,
						children: e.label
					})] })
				}) }, e.key))]
			}, e.key);
		})
	});
}), jr = a(function({ selected: e, onChange: t, ...n }, r) {
	return /* @__PURE__ */ _(Tt, {
		...n,
		ref: r,
		variant: "filter",
		selected: e,
		onSelectedChange: t
	});
}), Mr = {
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
function Nr(e) {
	return (e?.parentElement?.closest("[data-pgm-theme]"))?.getAttribute("data-pgm-theme") ?? document.documentElement.getAttribute("data-pgm-theme") ?? void 0;
}
var Pr = a(function(e, t) {
	let { header: n, footer: r, orientation: i = "portrait", margin: a = "15mm", preview: o = !0, isolate: s = !0, theme: c, className: l, style: u, children: h, ...g } = e, y = p(null), b = f(() => I(y, t), [t]), [x, S] = m(void 0);
	d(() => {
		c || S(Nr(y.current));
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
			Mr.page,
			i === "landscape" ? Mr.landscape : void 0,
			o ? Mr.preview : void 0,
			s ? Mr.isolate : void 0,
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("style", { children: `@page { size: A4 ${i}; margin: ${a}; }` }), /* @__PURE__ */ v("table", {
			className: Mr.frame,
			role: "presentation",
			children: [
				n && /* @__PURE__ */ _("thead", { children: /* @__PURE__ */ _("tr", { children: /* @__PURE__ */ _("td", {
					className: Mr.header,
					children: n
				}) }) }),
				r && /* @__PURE__ */ _("tfoot", { children: /* @__PURE__ */ _("tr", { children: /* @__PURE__ */ _("td", {
					className: Mr.footer,
					children: r
				}) }) }),
				/* @__PURE__ */ _("tbody", { children: /* @__PURE__ */ _("tr", { children: /* @__PURE__ */ _("td", {
					className: Mr.body,
					children: h
				}) }) })
			]
		})]
	});
}), Fr = a(function(e, t) {
	let { avoidBreak: n = !0, breakBefore: r = !1, className: i, children: a, ...o } = e;
	return /* @__PURE__ */ _("div", {
		...o,
		ref: t,
		className: [
			Mr.section,
			n ? Mr.avoid : void 0,
			r ? Mr.breakBefore : void 0,
			i
		].filter(Boolean).join(" "),
		children: a
	});
}), Ir = a(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ _("div", {
		"aria-hidden": "true",
		...t,
		ref: n,
		className: [Mr.pageBreak, e].filter(Boolean).join(" ")
	});
}), Lr = Mr.printOnly, Rr = Mr.screenOnly, zr = {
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
}, Br = a(function(e, t) {
	let { id: n, label: r, error: i = !1, disabled: a, className: o, style: s, ...c } = e, l = Re(n);
	return /* @__PURE__ */ v("label", {
		htmlFor: l,
		style: s,
		className: [
			zr.root,
			i ? zr.error : void 0,
			a ? zr.disabled : void 0,
			o
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("span", {
			className: zr.control,
			children: /* @__PURE__ */ _("input", {
				...c,
				ref: t,
				id: l,
				type: "radio",
				disabled: a,
				className: zr.input
			})
		}), r && /* @__PURE__ */ _("span", {
			className: zr.label,
			children: r
		})]
	});
}), Vr = a(function(e, t) {
	let { id: n, label: r, name: i, options: a, value: o, defaultValue: s, onChange: c, onValueChange: l, onBlur: u, orientation: d = "vertical", disabled: f, required: p, error: m, supportingText: h, className: g, ...y } = e, b = Re(n), x = typeof m == "string" && m ? m : h, S = x ? `${b}-supporting` : void 0, C = !!m;
	return /* @__PURE__ */ v("fieldset", {
		...y,
		id: b,
		disabled: f,
		"aria-describedby": S,
		"aria-invalid": C || void 0,
		className: [
			zr.group,
			C ? zr.groupError : void 0,
			g
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ v("legend", {
				className: zr.legend,
				children: [r, p && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					children: " *"
				})]
			}),
			/* @__PURE__ */ _("div", {
				className: [zr.options, d === "horizontal" ? zr.horizontal : void 0].filter(Boolean).join(" "),
				children: a.map((e) => /* @__PURE__ */ _(Br, {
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
				className: zr.supporting,
				children: x
			})
		]
	});
}), Hr = /* @__PURE__ */ new Set([
	"date",
	"time",
	"datetime-local",
	"month",
	"week"
]), Ur = a(function(e, t) {
	let { id: n, label: r, supportingText: i, error: a, leadingIcon: o, trailingIcon: c, trailing: l, prefix: u, suffix: f, multiline: h = !1, rows: g = 3, maxRows: v, density: y, className: b, style: x, placeholder: S, maxLength: C, value: w, defaultValue: T, onChange: E, disabled: D, required: O, type: k = "text", renderInput: A, ...j } = e, M = Re(n), N = p(null), [P, F] = m(() => String(w ?? T ?? "").length), L = w === void 0 ? P : String(w).length, R = s(() => {
		let e = N.current;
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
		R(), w === void 0 && N.current && F(N.current.value.length);
	}, [R, w]);
	let z = (e) => {
		F(e.target.value.length), R(), E?.(e);
	}, B = C === void 0 ? void 0 : `${L}/${C}`;
	return /* @__PURE__ */ _(Dt, {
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
		floating: Hr.has(k),
		counter: B,
		density: y,
		className: b,
		style: x,
		children: (e) => {
			let n = {
				...j,
				...e,
				ref: I(t, N),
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
}), Wr = {
	range: "pgm-range-tOmTCM",
	legend: "pgm-legend-k0NhGC",
	fields: "pgm-fields-Em1OYC",
	field: "pgm-field-4gCHCc",
	helper: "pgm-helper-FEiV20",
	invalid: "pgm-invalid-vYyPXz"
}, Gr = "pt-BR";
function Kr(e, t, n) {
	if (e === null || !Number.isFinite(e)) return "";
	let r = t === "integer" ? 0 : t === "currency" ? 2 : n;
	return new Intl.NumberFormat(Gr, {
		minimumFractionDigits: t === "number" ? 0 : r,
		maximumFractionDigits: r
	}).format(e);
}
function qr(e, t, n) {
	if (t === "currency") {
		let t = e.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
		return t ? Kr(Number(t) / 100, "currency", 2) : "";
	}
	if (t === "integer") {
		let t = e.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
		return t ? Kr(Number(t), "integer", 0) : "";
	}
	let [r, ...i] = e.replace(/[^\d,]/g, "").split(","), a = r.replace(/^0+(?=\d)/, "").slice(0, 15), o = a ? new Intl.NumberFormat(Gr).format(Number(a)) : i.length ? "0" : "";
	return !i.length || n === 0 ? o : `${o},${i.join("").slice(0, n)}`;
}
function Jr(e, t) {
	if (!e) return null;
	let n = e.replace(/\./g, "").replace(",", "."), r = Number(n);
	return Number.isFinite(r) ? t === "integer" ? Math.trunc(r) : r : null;
}
var Yr = a(function(e, t) {
	let { id: n, label: r, value: i, onChange: a, format: o = "number", decimals: s = 2, fromLabel: c = `${r} de`, toLabel: u = "até", fromPlaceholder: d, toPlaceholder: f, min: h, max: g, required: y, disabled: b, error: x, supportingText: S, invalidText: C = "O valor inicial é maior que o final", outOfBoundsText: w, density: T, fromInputProps: E, toInputProps: D, onBlur: O, className: k, style: A, ...j } = e, M = Re(n), N = p(i), [P, F] = m(() => Kr(i.from, o, s)), [I, L] = m(() => Kr(i.to, o, s));
	l(() => {
		(i.from !== N.current.from || i.to !== N.current.to) && (N.current = i, F(Kr(i.from, o, s)), L(Kr(i.to, o, s)));
	}, [
		i.from,
		i.to,
		o,
		s
	]);
	let R = (e) => {
		(e.from !== N.current.from || e.to !== N.current.to) && (N.current = e, a(e));
	}, z = (e) => (t) => {
		let n = qr(t.target.value, o, s);
		e === "from" ? F(n) : L(n), R({
			...N.current,
			[e]: Jr(n, o)
		});
	}, B = (e) => (t) => {
		let n = N.current[e], r = Kr(n, o, s);
		e === "from" ? F(r) : L(r), (e === "from" ? E : D)?.onBlur?.(t), O?.(t);
	}, V = i.from !== null && i.to !== null && i.from > i.to, ee = (e) => e !== null && (h !== void 0 && e < h || g !== void 0 && e > g), te = ee(i.from) || ee(i.to), H = w ?? (h !== void 0 && g !== void 0 ? `Use valores entre ${Kr(h, o, s)} e ${Kr(g, o, s)}` : h === void 0 ? `Use valores até ${Kr(g ?? 0, o, s)}` : `Use valores a partir de ${Kr(h, o, s)}`), U = typeof x == "string" && x ? x : V ? C : te ? H : void 0, W = !!x || V || te, ne = U ?? S, re = o === "currency" ? "R$" : void 0, G = (e) => e ?? (o === "currency" ? "0,00" : void 0);
	return /* @__PURE__ */ v("fieldset", {
		...j,
		id: M,
		disabled: b,
		"aria-describedby": ne ? `${M}-helper` : void 0,
		"aria-invalid": W || void 0,
		className: [
			Wr.range,
			W ? Wr.invalid : void 0,
			k
		].filter(Boolean).join(" "),
		style: A,
		children: [
			/* @__PURE__ */ _("legend", {
				className: Wr.legend,
				children: r
			}),
			/* @__PURE__ */ v("div", {
				className: Wr.fields,
				children: [/* @__PURE__ */ _(Ur, {
					...E,
					ref: t,
					id: `${M}-from`,
					label: c,
					inputMode: o === "integer" ? "numeric" : "decimal",
					autoComplete: "off",
					prefix: re,
					placeholder: G(d),
					value: P,
					required: y,
					disabled: b,
					density: T,
					error: W,
					className: Wr.field,
					onChange: z("from"),
					onBlur: B("from")
				}), /* @__PURE__ */ _(Ur, {
					...D,
					id: `${M}-to`,
					label: u,
					inputMode: o === "integer" ? "numeric" : "decimal",
					autoComplete: "off",
					prefix: re,
					placeholder: G(f),
					value: I,
					required: y,
					disabled: b,
					density: T,
					error: W,
					className: Wr.field,
					onChange: z("to"),
					onBlur: B("to")
				})]
			}),
			ne && /* @__PURE__ */ _("div", {
				id: `${M}-helper`,
				className: Wr.helper,
				role: U ? "alert" : void 0,
				children: ne
			})
		]
	});
}), Xr = {
	list: "pgm-list-aHrnLh",
	sorting: "pgm-sorting-m4OhOp",
	item: "pgm-item-FdSxGb",
	lifted: "pgm-lifted-rY38el",
	handle: "pgm-handle-HHLfdl",
	following: "pgm-following-fzYOXN",
	content: "pgm-content-202pwG",
	visuallyHidden: "pgm-visuallyHidden-hjrou1"
}, Zr = {
	grab: (e, t, n) => `${e} levantado. Posição ${t} de ${n}.`,
	move: (e, t, n) => `${e}: posição ${t} de ${n}.`,
	drop: (e, t, n) => `${e} solto na posição ${t} de ${n}.`,
	cancel: (e, t, n) => `Movimento cancelado. ${e} voltou para a posição ${t} de ${n}.`
};
function Qr(e, t, n) {
	let r = e.slice(), [i] = r.splice(t, 1);
	return r.splice(n, 0, i), r;
}
function $r(e, t) {
	let { items: n, getKey: r, getLabel: i, renderItem: a, onReorder: o, disabled: s = !1, label: c, handleLabel: l = (e) => `Mover ${e}`, instructions: u = "Tecle espaço para pegar, use as setas para mover e espaço de novo para soltar. Esc cancela.", announcements: f = {}, className: h, ...y } = e, b = Re(), [x, S] = m(null), [C, w] = m(null), [T, E] = m(null), [D, O] = m(""), k = p(/* @__PURE__ */ new Map()), A = p(/* @__PURE__ */ new Map()), j = p(null), M = p(null), N = p({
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
		...Zr,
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
		let o = Qr(t, n, a);
		R(o), O(F.move(i(o[a]), a + 1, o.length));
	}, te = (e, t) => (r) => {
		if (T === "pointer") return;
		let a = T === "keyboard" && C === e;
		r.key === " " || r.key === "Enter" ? (r.preventDefault(), a ? V(e, "keyboard", !0) : (B(e, "keyboard"), O(F.grab(i(t), n.indexOf(t) + 1, n.length)))) : a && (r.key === "ArrowUp" || r.key === "ArrowDown") ? (r.preventDefault(), ee(r.key === "ArrowUp" ? -1 : 1)) : a && (r.key === "Home" || r.key === "End") ? (r.preventDefault(), ee(r.key === "Home" ? -L : L)) : a && r.key === "Escape" && (r.preventDefault(), r.stopPropagation(), V(e, "keyboard", !1));
	}, H = (e) => {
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
		i !== -1 && a !== i ? R(Qr(n, i, a)) : z();
	}, U = (e) => (t) => {
		if (s || t.button !== 0 || M.current || T === "keyboard") return;
		t.preventDefault();
		let n = k.current.get(e), r = n ? n.getBoundingClientRect().top : t.clientY, i = (e) => {
			e.preventDefault(), H(e.clientY);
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
				Xr.list,
				T === "pointer" ? Xr.sorting : void 0,
				h
			].filter(Boolean).join(" "),
			children: P.map((e, t) => {
				let n = r(e), o = C === n && T !== null;
				return /* @__PURE__ */ v("li", {
					ref: (e) => {
						e ? k.current.set(n, e) : k.current.delete(n);
					},
					className: [
						Xr.item,
						o ? Xr.lifted : void 0,
						o && T === "pointer" ? Xr.following : void 0
					].filter(Boolean).join(" "),
					children: [/* @__PURE__ */ _("button", {
						type: "button",
						ref: (e) => {
							e ? A.current.set(n, e) : A.current.delete(n);
						},
						className: Xr.handle,
						disabled: s,
						"aria-label": l(i(e)),
						"aria-describedby": `${b}-instructions`,
						"aria-pressed": T === "keyboard" ? C === n : void 0,
						onKeyDown: te(n, e),
						onBlur: (e) => T === "keyboard" && C === n && e.relatedTarget && V(n, "keyboard", !1),
						onPointerDown: U(n),
						children: /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							"aria-hidden": "true",
							children: "drag_indicator"
						})
					}), /* @__PURE__ */ _("div", {
						className: Xr.content,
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
			className: Xr.visuallyHidden,
			children: u
		}),
		/* @__PURE__ */ _("span", {
			className: Xr.visuallyHidden,
			role: "status",
			"aria-live": "assertive",
			children: D
		})
	] });
}
var ei = a($r), ti = {
	anchor: "pgm-anchor-CMZ5--",
	surface: "pgm-surface-WoQWso",
	actions: "pgm-actions-HQnnGx",
	title: "pgm-title-isMWIx",
	text: "pgm-text-RXFeJw"
}, ni = 150, ri = a(function(e, t) {
	let { children: r, text: i, title: a, actions: o, persistent: s = !!o, placement: c = "bottom-start", open: u, onOpenChange: d, label: h, surfaceClassName: g, className: y, onMouseEnter: b, onMouseLeave: x, onFocus: S, onBlur: C, onKeyDown: w, ...T } = e, E = Re(), D = p(null), O = p(), [k, A] = m(!1), j = u ?? k, M = f(() => I(D, t), [t]), N = (e) => {
		clearTimeout(O.current), e !== j && (u === void 0 && A(e), d?.(e));
	};
	l(() => () => clearTimeout(O.current), []);
	let P = r.props, F = s ? n(r, {
		"aria-expanded": j,
		"aria-haspopup": "dialog",
		"aria-controls": j ? E : void 0,
		onClick: (e) => {
			P.onClick?.(e), e.defaultPrevented || N(!j);
		}
	}) : n(r, { "aria-describedby": [P["aria-describedby"], j ? E : void 0].filter(Boolean).join(" ") || void 0 }), L = s ? {} : {
		onMouseEnter: (e) => {
			b?.(e), N(!0);
		},
		onMouseLeave: (e) => {
			x?.(e), clearTimeout(O.current), O.current = setTimeout(() => N(!1), ni);
		},
		onFocus: (e) => {
			S?.(e), N(!0);
		}
	};
	return /* @__PURE__ */ v("span", {
		...T,
		...L,
		ref: M,
		className: [ti.anchor, y].filter(Boolean).join(" "),
		onBlur: (e) => {
			C?.(e), !s && !e.currentTarget.contains(e.relatedTarget) && N(!1);
		},
		onKeyDown: (e) => {
			w?.(e), e.key === "Escape" && j && (e.stopPropagation(), N(!1), s && D.current?.querySelector("[aria-haspopup]")?.focus());
		},
		children: [F, j && /* @__PURE__ */ _(ii, {
			id: E,
			anchor: D,
			placement: c,
			persistent: s,
			title: a,
			text: i,
			actions: o,
			label: h,
			className: g,
			onOutside: () => N(!1),
			onEnter: () => clearTimeout(O.current)
		})]
	});
});
function ii({ id: e, anchor: t, placement: n, persistent: r, title: i, text: a, actions: o, label: s, className: c, onOutside: l, onEnter: u }) {
	let { ref: d } = S({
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
			y.popover,
			ti.surface,
			c
		].filter(Boolean).join(" "),
		onMouseEnter: u,
		children: [
			i && /* @__PURE__ */ _("span", {
				id: f,
				className: ti.title,
				children: i
			}),
			/* @__PURE__ */ _("span", {
				className: ti.text,
				children: a
			}),
			o && /* @__PURE__ */ _("span", {
				className: ti.actions,
				children: o
			})
		]
	});
}
var ai = {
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
}, oi = /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: "search"
});
function si(e, t) {
	let { label: n, value: r, onChange: i, onSubmit: a, suggestions: o, onSuggestionSelect: s, placeholder: c, name: u, disabled: d = !1, autoFocus: h, loading: g = !1, loadingText: y = "Buscando…", emptyText: b, suggestionsLabel: x = "Sugestões", supportingText: S, leading: C = oi, trailing: w, clearLabel: T = "Limpar busca", size: E = "medium", fullWidth: D = !1, inputProps: O, id: k, className: A, onBlur: j, ...M } = e, P = Re(k), F = p(null), L = p(null), R = f(() => I(L, t), [t]), [z, B] = m(!1), [V, ee] = m(!1), [te, H] = m(-1), U = o ?? [], W = U.map((e, t) => e.disabled ? -1 : t).filter((e) => e >= 0), ne = !!b && !g && r.trim() !== "" && o !== void 0 && U.length === 0, re = o !== void 0 && (U.length > 0 || g || ne), G = z && !V && !d && re, K = `${P}-list`, ie = `${P}-helper`, ae = (e) => `${P}-option-${e}`;
	l(() => H(-1), [o]);
	let oe = () => {
		ee(!0), H(-1);
	}, se = (e) => {
		e.disabled || (s?.(e), oe());
	}, ce = (e) => {
		if (!W.length) return;
		let t = W.indexOf(te), n = t === -1 ? e === 1 ? 0 : W.length - 1 : (t + e + W.length) % W.length;
		H(W[n]);
	}, le = (e) => {
		if (O?.onKeyDown?.(e), !e.defaultPrevented) {
			if (e.key === "ArrowDown" || e.key === "ArrowUp") {
				if (e.preventDefault(), !G) {
					ee(!1);
					return;
				}
				ce(e.key === "ArrowDown" ? 1 : -1);
			} else if (e.key === "Enter") {
				if (e.nativeEvent.isComposing) return;
				e.preventDefault(), G && te >= 0 && U[te] ? se(U[te]) : (a?.(r), oe());
			} else e.key === "Escape" ? G ? (e.preventDefault(), e.stopPropagation(), oe()) : r && (e.preventDefault(), e.stopPropagation(), i("")) : e.key === "Tab" && oe();
		}
	};
	return /* @__PURE__ */ v("div", {
		...M,
		role: "search",
		className: [
			ai.search,
			E === "small" ? ai.small : void 0,
			D ? ai.fullWidth : void 0,
			d ? ai.disabled : void 0,
			A
		].filter(Boolean).join(" "),
		onBlur: (e) => {
			j?.(e), e.currentTarget.contains(e.relatedTarget) || (B(!1), H(-1));
		},
		children: [
			/* @__PURE__ */ v("div", {
				ref: F,
				className: [ai.bar, G ? ai.open : void 0].filter(Boolean).join(" "),
				onClick: () => L.current?.focus(),
				children: [
					C && /* @__PURE__ */ _("span", {
						className: ai.leading,
						"aria-hidden": "true",
						children: C
					}),
					/* @__PURE__ */ _("input", {
						...O,
						ref: R,
						id: P,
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
						className: [ai.input, O?.className].filter(Boolean).join(" "),
						onChange: (e) => {
							ee(!1), i(e.target.value);
						},
						onFocus: (e) => {
							O?.onFocus?.(e), B(!0), ee(!1);
						},
						onKeyDown: le
					}),
					r && !d && /* @__PURE__ */ _(N, {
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
						className: ai.trailing,
						onClick: (e) => e.stopPropagation(),
						children: w
					})
				]
			}),
			G && /* @__PURE__ */ v(ci, {
				anchor: F,
				onOutside: oe,
				children: [
					g && /* @__PURE__ */ _(zn, {
						className: ai.progress,
						label: y
					}),
					U.length > 0 && /* @__PURE__ */ _("ul", {
						id: K,
						role: "listbox",
						"aria-label": x,
						className: ai.listbox,
						children: U.map((e, t) => /* @__PURE__ */ v("li", {
							id: ae(t),
							role: "option",
							"aria-selected": t === te,
							"aria-disabled": e.disabled || void 0,
							className: [ai.option, t === te ? ai.active : void 0].filter(Boolean).join(" "),
							onMouseDown: (e) => e.preventDefault(),
							onMouseMove: () => !e.disabled && t !== te && H(t),
							onClick: () => se(e),
							children: [
								e.leading && /* @__PURE__ */ _("span", {
									className: ai.optionLeading,
									children: e.leading
								}),
								/* @__PURE__ */ v("span", {
									className: ai.optionText,
									children: [/* @__PURE__ */ _("span", {
										className: ai.optionLabel,
										children: e.label
									}), e.supportingText && /* @__PURE__ */ _("span", {
										className: ai.optionSupporting,
										children: e.supportingText
									})]
								}),
								e.trailing && /* @__PURE__ */ _("span", {
									className: ai.optionTrailing,
									children: e.trailing
								})
							]
						}, e.key))
					}),
					g && U.length === 0 && /* @__PURE__ */ _("div", {
						className: ai.status,
						role: "status",
						children: y
					}),
					ne && /* @__PURE__ */ _("div", {
						className: ai.status,
						role: "status",
						children: b
					})
				]
			}),
			S && /* @__PURE__ */ _("div", {
				id: ie,
				className: ai.helper,
				children: S
			})
		]
	});
}
function ci({ anchor: e, onOutside: t, children: n }) {
	let { ref: r } = S({
		open: !0,
		anchor: e,
		onOutside: t,
		offset: 0,
		matchWidth: "exact"
	});
	return /* @__PURE__ */ _("div", {
		ref: r,
		className: `${y.popover} ${ai.panel}`,
		onMouseDown: (e) => e.preventDefault(),
		children: n
	});
}
var li = a(si), ui = {
	group: "pgm-group-DDiQ4f",
	segment: "pgm-segment-z7WWtt",
	selected: "pgm-selected-iv6Cfo",
	label: "pgm-label-Zmq0-3",
	icon: "pgm-icon-Zq9ocw"
}, di = a(function(e, t) {
	let { options: n, label: r, density: i, disabled: a = !1, className: o, multiple: s, value: c, onChange: l, onKeyDown: u, ...d } = e, m = p(null), h = f(() => I(m, t), [t]), g = e.multiple ? e.value : e.value === null ? [] : [e.value], y = (e) => g.includes(e), b = e.multiple ? void 0 : (n.find((e) => y(e.value) && !e.disabled) ?? n.find((e) => !e.disabled))?.value, x = (t) => {
		if (!(a || t.disabled)) {
			if (e.multiple) {
				let r = y(t.value) ? e.value.filter((e) => e !== t.value) : n.filter((n) => n.value === t.value || e.value.includes(n.value)).map((e) => e.value);
				e.onChange(r);
			} else y(t.value) || e.onChange(t.value);
		}
	}, S = (t) => {
		if (e.multiple) return;
		let r = cr(Array.from(m.current?.querySelectorAll("[role=\"radio\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, t.key);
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
		className: [ui.group, o].filter(Boolean).join(" "),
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
				className: [ui.segment, n ? ui.selected : void 0].filter(Boolean).join(" "),
				onClick: () => x(t),
				children: [i && /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${ui.icon}`,
					children: i
				}), t.label && /* @__PURE__ */ _("span", {
					className: ui.label,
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
function fi(e) {
	return typeof e == "object" && !!e && Array.isArray(e.options);
}
var pi = (e) => typeof e == "object" && e && "label" in e ? String(e.label) : String(e), mi = (e) => typeof e == "object" && e && "value" in e ? String(e.value) : String(e), hi = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), gi = (e) => `Criar "${e}"`;
function _i(e, t) {
	let { label: n, options: r = [], getOptionLabel: i = pi, getOptionValue: a = mi, getOptionDescription: o, isOptionDisabled: s, searchable: c = !1, loadOptions: u, minQueryLength: d = 0, debounce: h = 300, clearable: b = !1, placeholder: x, id: C, name: w, required: T, disabled: E = !1, error: D, supportingText: O, leadingIcon: k, density: A, className: j, noOptionsText: M = "Nenhuma opção encontrada", loadingText: P = "Carregando opções", minQueryText: F, clearLabel: L = "Limpar seleção", creatable: R = !1, onCreateOption: z, formatCreateLabel: B = gi, optionActions: V, optionActionsLabel: ee, optionActionsHint: te = "Seta para a direita abre as ações da opção", onBlur: H, style: U, multiple: W, value: ne, onChange: re, ...G } = e, K = Re(C), ie = `${K}-listbox`, ae = c || !!u || R, oe = ee ?? ((e) => `Ações de ${i(e)}`), se = e.multiple ? e.value : e.value === null ? [] : [e.value], ce = new Set(se.map(a)), le = se.length > 0, ue = p(null), de = p(null), fe = p(null), [q, pe] = m(!1), [me, he] = m(null), [ge, _e] = m(-1), [ve, ye] = m([]), [be, xe] = m(!1), [Se, Ce] = m(!1), [we, Te] = m(null), Ee = p(null), De = p(null), Oe = p(!1), ke = p(0), Ae = p(e);
	Ae.current = e;
	let je = me ?? "", Me = !!u && je.length < d;
	l(() => {
		if (!u || !q) return;
		if (Me) {
			ye([]), xe(!1);
			return;
		}
		let e = ++ke.current;
		xe(!0);
		let t = setTimeout(() => {
			u(je).then((t) => {
				e === ke.current && ye(t);
			}).catch(() => {
				e === ke.current && ye([]);
			}).finally(() => {
				e === ke.current && xe(!1);
			});
		}, je ? h : 0);
		return () => clearTimeout(t);
	}, [
		u,
		q,
		je,
		Me,
		h
	]);
	let Ne = u ? ve : r, { rows: Pe, flat: Fe } = f(() => {
		let e = (c || R) && !u && je ? or(je) : "", t = (t) => !e || or(i(t)).includes(e), n = [], r = [];
		return Ne.forEach((e, i) => {
			if (fi(e)) {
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
		Ne,
		c,
		R,
		u,
		je,
		i
	]), Ie = je.trim(), Le = R && !!z && Ie.length > 0 && !be && !Se && !Fe.some((e) => or(i(e)) === or(Ie)), ze = Le ? Fe.length : -1, Be = Fe.length + +!!Le, Ve = (e) => e === ze || e >= 0 && e < Fe.length && !s?.(Fe[e]), He = () => {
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
	l(() => {
		q && ge >= Be && _e(He());
	}, [Be, q]), l(() => {
		if (!q || ge < 0) return;
		let e = document.getElementById(`${K}-option-${ge}`);
		typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "nearest" });
	}, [
		ge,
		q,
		K
	]);
	let Ge = () => {
		pe(!1), _e(-1), he(null), Te(null);
	}, { ref: Ke } = S({
		open: q,
		anchor: de,
		matchWidth: !0,
		onOutside: (e) => {
			De.current?.contains(e.target) || Ge();
		}
	}), qe = (e) => {
		if (E || q) return;
		pe(!0);
		let t = Fe.findIndex((e) => ce.has(a(e)));
		_e(e === "last" ? Ue() : t >= 0 && Ve(t) ? t : He());
	}, Je = (e) => {
		if (s?.(e)) return;
		let t = Ae.current, n = a(e);
		if (t.multiple) {
			let r = t.value.some((e) => a(e) === n) ? t.value.filter((e) => a(e) !== n) : [...t.value, e];
			t.onChange(r), ae && he(null);
		} else t.onChange(e), Ge();
	}, Ye = () => {
		if (!Le || !z) return;
		let e = z(Ie), t = (e) => {
			Ce(!1), he(null), e != null && Je(e);
		};
		e && typeof e.then == "function" ? (Ce(!0), e.then(t, () => Ce(!1))) : t(e);
	}, Xe = (e) => {
		e === ze ? Ye() : e >= 0 && e < Fe.length && Je(Fe[e]);
	}, Ze = (e) => V && e >= 0 && e < Fe.length ? V(Fe[e]) : [], Qe = (e) => {
		Ze(e).length && (Ee.current = document.getElementById(`${K}-option-${e}-actions`) ?? document.getElementById(`${K}-option-${e}`), Oe.current = !1, _e(e), Te(e));
	}, $e = () => {
		Te(null), Oe.current && Ge(), Oe.current = !1, ue.current?.focus();
	}, et = (t) => {
		e.multiple && (e.onChange(e.value.filter((e) => a(e) !== a(t))), ue.current?.focus());
	}, tt = () => {
		e.multiple ? e.onChange([]) : e.onChange(null), he(null), ue.current?.focus();
	}, nt = (t) => {
		let n = t.key;
		if (n === "ArrowDown" || n === "ArrowUp") t.preventDefault(), q ? _e((e) => We(e < 0 ? n === "ArrowDown" ? -1 : 0 : e, n === "ArrowDown" ? 1 : -1)) : qe(n === "ArrowUp" ? "last" : "first");
		else if ((n === "Home" || n === "End") && q && !ae) t.preventDefault(), _e(n === "Home" ? He() : Ue());
		else if (n === "Enter" || n === " " && !ae) q && ge >= 0 ? (t.preventDefault(), Xe(ge)) : !q && !ae && (t.preventDefault(), qe());
		else if (n === "ArrowRight" && q && ge >= 0 && Ze(ge).length > 0 && (!ae || t.target.selectionStart === t.target.value.length)) t.preventDefault(), Qe(ge);
		else if (n === "Escape") q && (t.preventDefault(), t.stopPropagation(), Ge());
		else if (n === "Tab") q && Ge();
		else if (n === "Backspace" && e.multiple && ae && !je && e.value.length) et(e.value[e.value.length - 1]);
		else if (!ae && n.length === 1 && /\S/.test(n) && !t.ctrlKey && !t.metaKey && !t.altKey) {
			let e = or(n), t = ge < 0 ? -1 : ge;
			for (let n = 1; n <= Fe.length; n += 1) {
				let r = (t + n) % Fe.length;
				if (Ve(r) && or(i(Fe[r])).startsWith(e)) {
					q || pe(!0), _e(r);
					break;
				}
			}
		}
	}, rt = !e.multiple && e.value !== null ? i(e.value) : "", it = e.multiple ? e.maxChips === void 0 ? e.value : e.value.slice(0, e.maxChips) : [], J = e.multiple ? e.value.length - it.length : 0, at = q && ge >= 0 ? `${K}-option-${ge}` : void 0, ot = e.multiple && (it.length > 0 || J > 0) && /* @__PURE__ */ v(g, { children: [it.map((e) => /* @__PURE__ */ _(Tt, {
		variant: "input",
		disabled: E,
		tabIndex: -1,
		onRemove: () => et(e),
		removeLabel: `Remover ${i(e)}`,
		className: Q.chip,
		children: i(e)
	}, a(e))), J > 0 && /* @__PURE__ */ v("span", {
		className: Q.more,
		children: ["+", J]
	})] }), st = (t, n) => {
		let r = ce.has(a(t)), c = !!s?.(t), l = o?.(t), u = V ? V(t) : [];
		return /* @__PURE__ */ v("div", {
			id: `${K}-option-${n}`,
			role: "option",
			"aria-selected": r,
			"aria-disabled": c || void 0,
			"aria-describedby": u.length ? `${K}-actions-hint` : void 0,
			className: [
				Q.option,
				n === ge ? Q.active : void 0,
				r ? Q.selected : void 0
			].filter(Boolean).join(" "),
			onMouseDown: (e) => e.preventDefault(),
			onMouseMove: () => {
				!c && n !== ge && _e(n);
			},
			onClick: () => Je(t),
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
					id: `${K}-option-${n}-actions`,
					"aria-hidden": "true",
					title: oe(t),
					className: [Q.optionActions, we === n ? Q.optionActionsOpen : void 0].filter(Boolean).join(" "),
					onMouseDown: (e) => e.preventDefault(),
					onClick: (e) => {
						e.stopPropagation(), we === n ? $e() : Qe(n);
					},
					children: /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "more_vert"
					})
				})
			]
		}, `${a(t)}-${n}`);
	}, ct = we !== null && we < Fe.length ? Fe[we] : null, lt = be ? P : Me ? F ?? `Digite pelo menos ${d} caracteres` : Fe.length === 0 && !Le ? M : null;
	return /* @__PURE__ */ v(g, { children: [
		/* @__PURE__ */ _(Dt, {
			id: K,
			label: n,
			required: T,
			disabled: E,
			error: D,
			supportingText: O,
			leadingIcon: k,
			placeholder: x,
			floating: le || q || !!je || e.multiple && le,
			focused: q,
			density: A,
			style: U,
			className: [
				j,
				Q.select,
				e.multiple ? Q.multiple : void 0
			].filter(Boolean).join(" "),
			bodyClassName: e.multiple ? Q.body : void 0,
			containerRef: (e) => {
				de.current = e;
			},
			trailing: /* @__PURE__ */ v("span", {
				className: Q.trailing,
				children: [b && le && !E && /* @__PURE__ */ _(N, {
					label: L,
					icon: hi("close"),
					size: "extra-small",
					tabIndex: -1,
					onClick: tt
				}), /* @__PURE__ */ _("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Q.arrow} ${q ? Q.arrowOpen : ""}`,
					onMouseDown: (e) => {
						e.preventDefault(), q ? Ge() : (ue.current?.focus(), qe());
					},
					children: "arrow_drop_down"
				})]
			}),
			children: (n) => ae ? /* @__PURE__ */ v(g, { children: [ot, /* @__PURE__ */ _("input", {
				...G,
				...n,
				ref: I(t, ue),
				role: "combobox",
				"aria-autocomplete": "list",
				"aria-expanded": q,
				"aria-controls": q ? ie : void 0,
				"aria-activedescendant": at,
				autoComplete: "off",
				disabled: E,
				required: T && !le,
				value: me ?? (q ? "" : rt),
				placeholder: le && e.multiple ? "" : n.placeholder,
				className: [n.className, Q.search].join(" "),
				onChange: (e) => {
					he(e.target.value), q || pe(!0), _e(0);
				},
				onClick: () => qe(),
				onKeyDown: nt,
				onBlur: (e) => {
					q || he(null), H?.(e);
				}
			})] }) : /* @__PURE__ */ v(g, { children: [ot, /* @__PURE__ */ _("div", {
				...G,
				id: n.id,
				ref: I(t, ue),
				role: "combobox",
				tabIndex: E ? -1 : 0,
				"aria-labelledby": `${K}-label`,
				"aria-describedby": n["aria-describedby"],
				"aria-invalid": n["aria-invalid"],
				"aria-required": T || void 0,
				"aria-disabled": E || void 0,
				"aria-haspopup": "listbox",
				"aria-expanded": q,
				"aria-controls": q ? ie : void 0,
				"aria-activedescendant": at,
				className: [n.className, Q.trigger].join(" "),
				onClick: () => q ? Ge() : qe(),
				onKeyDown: nt,
				onBlur: H,
				children: rt || (!le && x ? /* @__PURE__ */ _("span", {
					className: Q.placeholder,
					children: x
				}) : null)
			})] })
		}),
		w && (e.multiple ? e.value.map((e) => /* @__PURE__ */ _("input", {
			type: "hidden",
			name: w,
			value: a(e)
		}, a(e))) : /* @__PURE__ */ _("input", {
			type: "hidden",
			name: w,
			value: e.value === null ? "" : a(e.value)
		})),
		q && /* @__PURE__ */ v("div", {
			ref: I(Ke, fe),
			id: ie,
			role: "listbox",
			"aria-labelledby": `${K}-label`,
			"aria-multiselectable": e.multiple || void 0,
			"aria-busy": be || void 0,
			className: `${y.popover} ${Q.listbox}`,
			children: [
				be && /* @__PURE__ */ _(zn, {
					label: P,
					className: Q.progress
				}),
				Pe.map((e) => e.kind === "group" ? /* @__PURE__ */ v("div", {
					role: "group",
					"aria-labelledby": `${K}-group-${e.key}`,
					className: Q.group,
					children: [/* @__PURE__ */ _("div", {
						id: `${K}-group-${e.key}`,
						role: "presentation",
						className: Q.groupLabel,
						children: e.label
					}), e.options.map(({ option: e, index: t }) => st(e, t))]
				}, e.key) : st(e.option, e.index)),
				Le && /* @__PURE__ */ v("div", {
					id: `${K}-option-${ze}`,
					role: "option",
					"aria-selected": !1,
					className: [
						Q.option,
						Q.create,
						ze === ge ? Q.active : void 0
					].filter(Boolean).join(" "),
					onMouseDown: (e) => e.preventDefault(),
					onMouseMove: () => {
						ze !== ge && _e(ze);
					},
					onClick: Ye,
					children: [/* @__PURE__ */ _("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${Q.createIcon}`,
						children: "add"
					}), /* @__PURE__ */ _("span", {
						className: Q.optionText,
						children: /* @__PURE__ */ _("span", {
							className: Q.optionLabel,
							children: B(Ie)
						})
					})]
				}),
				Se && /* @__PURE__ */ _(zn, {
					label: P,
					className: Q.progress
				}),
				lt && /* @__PURE__ */ _("div", {
					role: "status",
					className: Q.status,
					children: lt
				})
			]
		}),
		q && V && /* @__PURE__ */ _("span", {
			id: `${K}-actions-hint`,
			hidden: !0,
			children: te
		}),
		q && ct !== null && /* @__PURE__ */ _(mr, {
			ref: De,
			open: !0,
			anchor: Ee,
			placement: "bottom-end",
			label: oe(ct),
			onClose: $e,
			onKeyDown: (e) => {
				e.key === "ArrowLeft" ? (e.preventDefault(), $e()) : e.key === "Tab" && (Oe.current = !0);
			},
			children: V(ct).map((e) => /* @__PURE__ */ _(_r, {
				icon: e.icon,
				destructive: e.destructive,
				disabled: e.disabled,
				onSelect: () => {
					Oe.current = !0, e.onSelect(ct);
				},
				children: e.label
			}, e.label))
		})
	] });
}
var vi = a(_i), yi = {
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
}, bi = (e) => /* @__PURE__ */ _("span", {
	className: "material-symbols-rounded",
	children: e
}), xi = a(function(e, t) {
	let { open: n, onClose: r, title: i, label: a, modal: o = !0, side: s = "end", width: c, onBack: l, backLabel: d = "Voltar", closeLabel: p = "Fechar", headerActions: m, actions: h, dismissible: g = !0, className: y, style: b, children: x, ...S } = e, C = u(), w = ee(o && n, r, g), T = f(() => I(w.ref, t), [w.ref, t]), E = te("x", s === "end" ? 1 : -1, () => g && r(), 80), D = c ? {
		...b,
		"--pgm-side-sheet-width": c
	} : b, O = [
		yi.sheet,
		o ? yi.modal : yi.standard,
		s === "start" ? yi.start : yi.end,
		y
	].filter(Boolean).join(" "), k = /* @__PURE__ */ v("div", {
		className: yi.surface,
		...o ? E : {},
		children: [
			/* @__PURE__ */ v("div", {
				className: yi.header,
				children: [
					l && /* @__PURE__ */ _(N, {
						icon: bi("arrow_back"),
						label: d,
						onClick: l
					}),
					i && /* @__PURE__ */ _("h2", {
						id: C,
						className: yi.title,
						children: i
					}),
					!i && /* @__PURE__ */ _("span", { className: yi.spacer }),
					m,
					(!o || g) && /* @__PURE__ */ _(N, {
						icon: bi("close"),
						label: p,
						onClick: r
					})
				]
			}),
			/* @__PURE__ */ _("div", {
				className: yi.content,
				children: x
			}),
			h && /* @__PURE__ */ _("div", {
				className: yi.actions,
				children: h
			})
		]
	}), A = {
		"aria-labelledby": i ? C : void 0,
		"aria-label": i ? void 0 : a
	};
	return o ? /* @__PURE__ */ _("dialog", {
		...S,
		...w,
		...A,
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
		...A,
		ref: t,
		style: D,
		className: O,
		children: k
	}) : null;
}), Si = {
	region: "pgm-region-Y66iVb",
	snackbar: "pgm-snackbar-I-JX2X",
	enter: "pgm-enter-6rLKDE",
	message: "pgm-message-Xwrtgt",
	actions: "pgm-actions-Kx-izP",
	action: "pgm-action-juIsxJ",
	close: "pgm-close-A504Kf"
}, Ci = /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: "M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" })
}), wi = a(function(e, t) {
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
		className: [Si.region, c].filter(Boolean).join(" "),
		role: "status",
		"aria-live": "polite",
		children: n && /* @__PURE__ */ v("div", {
			className: Si.snackbar,
			children: [/* @__PURE__ */ _("span", {
				className: Si.message,
				children: n
			}), (a || o) && /* @__PURE__ */ v("span", {
				className: Si.actions,
				children: [a && /* @__PURE__ */ _("button", {
					type: "button",
					className: Si.action,
					onClick: () => {
						a.onClick(), r();
					},
					children: a.label
				}), o && /* @__PURE__ */ _(N, {
					size: "small",
					label: o,
					icon: Ci,
					className: Si.close,
					onClick: r
				})]
			})]
		}, s)
	});
}), Ti = r(null);
function Ei({ duration: e, closeLabel: t, children: n }) {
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
	return /* @__PURE__ */ v(Ti.Provider, {
		value: u,
		children: [n, /* @__PURE__ */ _(wi, {
			message: o ? o.message : null,
			messageKey: o?.id,
			action: o?.action,
			duration: o?.duration ?? e,
			closeLabel: o?.closeLabel ?? t,
			onClose: l
		})]
	});
}
function Di() {
	let e = c(Ti);
	if (!e) throw Error("useSnackbar precisa estar dentro de um SnackbarProvider.");
	return e;
}
var Oi = {
	split: "pgm-split-aKEC3H",
	large: "pgm-large-zWF9b0",
	extraLarge: "pgm-extraLarge-f-lkcs",
	leading: "pgm-leading--USMiv",
	trailing: "pgm-trailing-7XMfoB",
	open: "pgm-open-ZCGmpU",
	arrow: "pgm-arrow-q8aas4"
}, ki = {
	"extra-small": void 0,
	small: void 0,
	medium: void 0,
	large: Oi.large,
	"extra-large": Oi.extraLarge
}, Ai = a(function(e, t) {
	let { children: n, menu: r, icon: i, onClick: a, type: o = "button", variant: s = "filled", tone: c = "default", size: l = "small", density: u, disabled: d = !1, menuDisabled: f = !1, menuLabel: h = "Mais opções", menuPlacement: g = "bottom-end", buttonProps: y, menuButtonProps: b, className: x, ...S } = e, C = p(null), [w, T] = m(!1), E = {
		variant: s,
		tone: c,
		size: l,
		density: u
	};
	return /* @__PURE__ */ v("div", {
		...S,
		ref: t,
		className: [
			Oi.split,
			ki[l],
			x
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ _(O, {
				...y,
				...E,
				type: o,
				icon: i,
				disabled: d,
				onClick: a,
				className: Oi.leading,
				children: n
			}),
			/* @__PURE__ */ _(O, {
				...b,
				...E,
				ref: C,
				"aria-label": h,
				"aria-haspopup": "menu",
				"aria-expanded": w,
				disabled: d || f,
				icon: /* @__PURE__ */ _("span", {
					className: `material-symbols-rounded ${Oi.arrow}`,
					children: "arrow_drop_down"
				}),
				className: [Oi.trailing, w ? Oi.open : void 0].filter(Boolean).join(" "),
				onClick: () => T((e) => !e)
			}),
			/* @__PURE__ */ _(mr, {
				open: w,
				onClose: () => T(!1),
				anchor: C,
				placement: g,
				label: h,
				children: r
			})
		]
	});
}), ji = {
	tag: "pgm-tag-PW9rmB",
	dot: "pgm-dot-3stUL1",
	success: "pgm-success-iYRmcW",
	warning: "pgm-warning-qwxvaw",
	error: "pgm-error-fUOr0Y",
	info: "pgm-info-NJ1r0x",
	secondary: "pgm-secondary-3diook",
	neutral: "pgm-neutral-UKiuwX"
}, Mi = {
	success: ji.success,
	warning: ji.warning,
	error: ji.error,
	info: ji.info,
	secondary: ji.secondary,
	neutral: ji.neutral
}, Ni = a(function(e, t) {
	let { tone: n = "neutral", dot: r = !0, className: i, children: a, ...o } = e;
	return /* @__PURE__ */ v("span", {
		...o,
		ref: t,
		className: [
			ji.tag,
			Mi[n],
			i
		].filter(Boolean).join(" "),
		children: [r && /* @__PURE__ */ _("span", {
			"aria-hidden": "true",
			className: ji.dot
		}), a]
	});
}), Pi = {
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
}, Fi = (e, t) => `Etapa ${e} de ${t}`, Ii = a(function(e, t) {
	let { steps: n, active: r, onStepClick: i, orientation: a = "horizontal", label: o = "Etapas", stateLabels: s = {}, formatProgress: c = Fi, className: l, ...u } = e, d = {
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
			Pi.stepper,
			a === "vertical" ? Pi.vertical : Pi.horizontal,
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("p", {
			className: Pi.progress,
			"aria-hidden": "true",
			children: c(f + 1, n.length)
		}), /* @__PURE__ */ _("ol", {
			className: Pi.list,
			children: n.map((e, t) => {
				let r = e.error ? "error" : t < f ? "complete" : t === f ? "current" : "upcoming", a = !!i && !e.disabled && t !== f && (t < f || e.error), o = r === "complete" ? d.complete : r === "current" ? d.current : r === "error" ? d.error : void 0, s = /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
					className: Pi.marker,
					"aria-hidden": "true",
					children: r === "complete" ? /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "check"
					}) : r === "error" ? /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "priority_high"
					}) : t + 1
				}), /* @__PURE__ */ v("span", {
					className: Pi.text,
					children: [/* @__PURE__ */ v("span", {
						className: Pi.label,
						children: [e.label, o && /* @__PURE__ */ v("span", {
							className: Pi.visuallyHidden,
							children: [
								" (",
								o,
								")"
							]
						})]
					}), (e.supportingText || e.optional) && /* @__PURE__ */ _("span", {
						className: Pi.supporting,
						children: e.supportingText ?? d.optional
					})]
				})] });
				return /* @__PURE__ */ v("li", {
					className: [
						Pi.step,
						Pi[r],
						e.disabled ? Pi.disabled : void 0
					].filter(Boolean).join(" "),
					"aria-current": r === "current" || e.error && t === f ? "step" : void 0,
					children: [a ? /* @__PURE__ */ _("button", {
						type: "button",
						className: Pi.button,
						onClick: () => i?.(t),
						children: s
					}) : /* @__PURE__ */ _("span", {
						className: Pi.button,
						children: s
					}), t < n.length - 1 && /* @__PURE__ */ _("span", {
						className: Pi.connector,
						"aria-hidden": "true"
					})]
				}, e.key ?? t);
			})
		})]
	});
}), Li = {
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
}, Ri = a(function(e, t) {
	let { id: n, label: r, icons: i = !1, labelPlacement: a = "end", disabled: o, className: s, style: c, ...l } = e, u = Re(n);
	return /* @__PURE__ */ v("label", {
		htmlFor: u,
		style: c,
		className: [
			Li.root,
			i ? Li.withIcons : void 0,
			a === "start" ? Li.labelStart : void 0,
			o ? Li.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ v("span", {
			className: Li.track,
			children: [/* @__PURE__ */ _("input", {
				...l,
				ref: t,
				id: u,
				type: "checkbox",
				role: "switch",
				disabled: o,
				className: Li.input
			}), /* @__PURE__ */ _("span", {
				className: Li.handle,
				"aria-hidden": "true",
				children: i && /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("span", {
					className: `material-symbols-rounded ${Li.icon} ${Li.on}`,
					children: "check"
				}), /* @__PURE__ */ _("span", {
					className: `material-symbols-rounded ${Li.icon} ${Li.off}`,
					children: "close"
				})] })
			})]
		}), r && /* @__PURE__ */ _("span", {
			className: Li.label,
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
}, zi = r("body"), Bi = {
	start: $.alignStart,
	center: $.alignCenter,
	end: $.alignEnd
}, Vi = (...e) => e.filter(Boolean).join(" "), Hi = a(function({ caption: e, showCaption: t = !1, toolbar: n, footer: r, afterTable: i, density: a, tableClassName: o, className: s, children: c, ...l }, u) {
	return /* @__PURE__ */ v("div", {
		...l,
		ref: u,
		className: Vi($.container, s),
		"data-pgm-density": a === void 0 ? void 0 : String(a),
		children: [
			n,
			/* @__PURE__ */ _("div", {
				className: $.scroll,
				children: /* @__PURE__ */ v("table", {
					className: Vi($.table, o),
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
}), Ui = a(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ _("div", {
		...t,
		ref: n,
		className: Vi($.toolbar, e)
	});
}), Wi = a(function(e, t) {
	return /* @__PURE__ */ _(zi.Provider, {
		value: "head",
		children: /* @__PURE__ */ _("thead", {
			...e,
			ref: t
		})
	});
}), Gi = a(function(e, t) {
	return /* @__PURE__ */ _(zi.Provider, {
		value: "body",
		children: /* @__PURE__ */ _("tbody", {
			...e,
			ref: t
		})
	});
}), Ki = a(function(e, t) {
	return /* @__PURE__ */ _(zi.Provider, {
		value: "foot",
		children: /* @__PURE__ */ _("tfoot", {
			...e,
			ref: t
		})
	});
}), qi = "a, button, input, select, textarea, label, [role=\"button\"], [role=\"menuitem\"], [role=\"checkbox\"], [contenteditable=\"true\"]", Ji = a(function({ selected: e, total: t, onActivate: n, className: r, onClick: i, onKeyDown: a, tabIndex: o, ...s }, l) {
	let u = c(zi), d = (e, t) => {
		let n = e.closest?.(qi);
		return !!(n && n !== t && t.contains(n));
	};
	return /* @__PURE__ */ _("tr", {
		...s,
		ref: l,
		"aria-selected": u === "body" && e !== void 0 ? e : void 0,
		tabIndex: n ? o ?? 0 : o,
		className: Vi(u === "head" ? $.headRow : $.row, e && $.selected, t && $.total, n && $.clickable, r),
		onClick: (e) => {
			i?.(e), !n || e.defaultPrevented || d(e.target, e.currentTarget) || n(e);
		},
		onKeyDown: (e) => {
			a?.(e), n && !e.defaultPrevented && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), n(e));
		}
	});
}), Yi = a(function({ align: e, numeric: t = !1, header: n, width: r, srOnly: i = !1, className: a, style: o, scope: s, children: l, ...u }, d) {
	let f = c(zi), p = n ?? f === "head", m = p ? "th" : "td", h = e ?? (t ? "end" : "start");
	return /* @__PURE__ */ _(m, {
		...u,
		ref: d,
		scope: p ? s ?? (f === "head" ? "col" : "row") : void 0,
		style: r ? {
			width: r,
			...o
		} : o,
		className: Vi(f === "head" ? $.headerCell : $.cell, Bi[h], t && $.numeric, p && f !== "head" && $.rowHeader, a),
		children: i ? /* @__PURE__ */ _("span", {
			className: $.visuallyHidden,
			children: l
		}) : l
	});
}), Xi = a(function({ checked: e, indeterminate: t = !1, disabled: n, label: r, onChange: i, inputProps: a, className: o, children: s, ...l }, u) {
	let d = c(zi);
	return /* @__PURE__ */ _(d === "head" ? "th" : "td", {
		...l,
		ref: u,
		scope: d === "head" ? "col" : void 0,
		className: Vi(d === "head" ? $.headerCell : $.cell, $.checkboxCell, o),
		children: /* @__PURE__ */ v("span", {
			className: $.checkboxWrap,
			children: [/* @__PURE__ */ _(St, {
				...a,
				"aria-label": r,
				checked: e,
				indeterminate: t,
				disabled: n,
				onChange: (e) => i(e.target.checked, e)
			}), s]
		})
	});
}), Zi = (e) => Array.from({ length: e }, (e, t) => t), Qi = "a, button, input, select, textarea, label, [role=\"button\"], [role=\"menuitem\"], [role=\"checkbox\"]", $i = (e) => e === void 0 ? "Todos os resultados" : `Todos os ${e} resultados`;
function ea({ caption: e, columns: t, rows: n, rowKey: r, loading: a = !1, loadingRows: o = 5, emptyState: s, renderCompactRow: c, toolbar: l, footer: u, density: d, totals: f, totalsLabel: h = "Total", onRowClick: y, rowProps: b, selectedKeys: x = [], onSelectionChange: S, isRowSelectable: C, getRowLabel: w, allResultsSelected: T = !1, onAllResultsSelectedChange: E, totalCount: D, selectionLabels: O = {}, className: k, ...A }, j) {
	let M = p(null), [P, F] = m(!1), I = !!S, L = !a && n.length === 0, R = new Set(x), z = (e) => !C || C(e), B = n.filter(z).map(r), V = (e) => z(e) && (T || R.has(r(e))), ee = T || B.length > 0 && B.every((e) => R.has(e)), te = !ee && B.some((e) => R.has(e)), H = {
		header: O.header ?? "Selecionar todos da página",
		menu: O.menu ?? "Opções de seleção",
		page: O.page ?? "Todos da página",
		none: O.none ?? "Nenhum",
		all: O.all ?? $i
	}, U = (e) => w?.(e) ?? `Selecionar ${String(r(e))}`, W = (e) => S?.(Array.from(new Set(e))), ne = () => {
		T && E?.(!1);
	}, re = (e) => {
		e ? W([...x, ...B]) : (ne(), W(x.filter((e) => !B.includes(e))));
	}, G = (e, t) => {
		let n = r(e);
		T ? (ne(), W(t ? B : B.filter((e) => e !== n))) : W(t ? [...x, n] : x.filter((e) => e !== n));
	}, K = (e) => y ? (t) => y(e, t) : void 0, ie = t.length + +!!I, ae = !!f && !a && n.length > 0, oe = /* @__PURE__ */ v(g, { children: [
		c && /* @__PURE__ */ v("ul", {
			className: $.compactList,
			"aria-label": e,
			children: [
				a && Zi(o).map((e) => /* @__PURE__ */ v("li", {
					className: $.compactItem,
					children: [/* @__PURE__ */ _(it, {}), /* @__PURE__ */ _(it, { width: "50%" })]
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
							let t = e.target.closest(Qi);
							t && e.currentTarget.contains(t) || n(e);
						},
						onKeyDown: (e) => {
							n && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), n(e));
						},
						children: I ? /* @__PURE__ */ v("div", {
							className: $.compactSelectable,
							children: [/* @__PURE__ */ _(St, {
								"aria-label": U(e),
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
		I && /* @__PURE__ */ v(mr, {
			open: P,
			onClose: () => F(!1),
			anchor: M,
			label: H.menu,
			children: [
				E && /* @__PURE__ */ _(_r, {
					type: "radio",
					checked: T,
					onSelect: () => {
						E(!0), W([...x, ...B]);
					},
					children: H.all(D)
				}),
				/* @__PURE__ */ _(_r, {
					type: "radio",
					checked: !T && ee,
					onSelect: () => {
						let e = T ? B : [...x, ...B];
						ne(), W(e);
					},
					children: H.page
				}),
				/* @__PURE__ */ _(_r, {
					type: "radio",
					checked: !T && x.length === 0,
					onSelect: () => {
						ne(), W([]);
					},
					children: H.none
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
			children: typeof s == "string" ? /* @__PURE__ */ _(wn, { title: s }) : s
		})
	] });
	return /* @__PURE__ */ v(Hi, {
		...A,
		ref: j,
		"aria-busy": a,
		caption: e,
		toolbar: l ? /* @__PURE__ */ _(Ui, { children: l }) : void 0,
		footer: u,
		afterTable: oe,
		density: d,
		tableClassName: c ? $.hideOnCompact : void 0,
		className: k,
		children: [
			/* @__PURE__ */ _(Wi, { children: /* @__PURE__ */ v(Ji, { children: [I && /* @__PURE__ */ _(Xi, {
				label: H.header,
				checked: ee,
				indeterminate: te,
				disabled: a || B.length === 0,
				onChange: re,
				children: /* @__PURE__ */ _(N, {
					ref: M,
					size: "extra-small",
					label: H.menu,
					"aria-haspopup": "menu",
					"aria-expanded": P,
					disabled: a,
					icon: /* @__PURE__ */ _("span", {
						className: "material-symbols-rounded",
						children: "arrow_drop_down"
					}),
					onClick: () => F((e) => !e)
				})
			}), t.map((e) => /* @__PURE__ */ _(Yi, {
				align: e.align,
				numeric: e.numeric,
				width: e.width,
				srOnly: e.srOnlyHeader,
				children: e.header
			}, e.key))] }) }),
			/* @__PURE__ */ v(Gi, { children: [a && Zi(o).map((e) => /* @__PURE__ */ _(Ji, { children: Array.from({ length: ie }, (e, t) => /* @__PURE__ */ _(Yi, { children: /* @__PURE__ */ _(it, {}) }, t)) }, `skeleton-${e}`)), !a && n.map((e, n) => {
				let a = V(e);
				return /* @__PURE__ */ i(Ji, {
					...b?.(e),
					key: r(e),
					selected: I ? a : void 0,
					onActivate: K(e)
				}, I && /* @__PURE__ */ _(Xi, {
					label: U(e),
					checked: a,
					disabled: !z(e),
					onChange: (t) => G(e, t)
				}), t.map((t) => /* @__PURE__ */ _(Yi, {
					align: t.align,
					numeric: t.numeric,
					children: t.render(e, n)
				}, t.key)));
			})] }),
			ae && /* @__PURE__ */ _(Ki, { children: /* @__PURE__ */ v(Ji, {
				total: !0,
				children: [I && /* @__PURE__ */ _(Yi, { "aria-hidden": "true" }), t.map((e, t) => /* @__PURE__ */ _(Yi, {
					align: e.align,
					numeric: e.numeric,
					header: t === 0 && f[e.key] === void 0 || void 0,
					children: f[e.key] ?? (t === 0 ? h : null)
				}, e.key))]
			}) })
		]
	});
}
var ta = a(ea), na = (e, t, n) => `${e}–${t} de ${n}`, ra = (e) => /* @__PURE__ */ _("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ _("path", { d: e })
}), ia = {
	first: "M6 18V6h2v12Zm11 0-6-6 6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
	previous: "M14 18 8 12l6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
	next: "M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6Z",
	last: "M6.6 18 5.2 16.6 9.8 12 5.2 7.4 6.6 6l6 6Zm9.4 0V6h2v12Z"
}, aa = a(function({ page: e, perPage: t, total: n, onChange: r, perPageOptions: i, onPerPageChange: a, showFirstLast: o = !0, disabled: s = !1, label: c = "Paginação", previousLabel: l = "Página anterior", nextLabel: u = "Próxima página", firstLabel: d = "Primeira página", lastLabel: f = "Última página", perPageLabel: h = "Itens por página", formatRange: g = na, className: y, ...b }, x) {
	let S = Re(), C = p(null), [w, T] = m(!1), E = !!(i?.length && a), D = E ? Math.min(t, ...i) : t;
	if (n <= 0 || n <= D) return null;
	let k = Math.max(1, Math.ceil(n / t)), A = Math.min(Math.max(1, e), k), j = (A - 1) * t + 1, M = Math.min(A * t, n), P = s || A <= 1, F = s || A >= k, I = (e) => {
		e !== t && a?.(e, Math.floor((j - 1) / e) + 1);
	};
	return /* @__PURE__ */ v("nav", {
		...b,
		ref: x,
		className: [$.pagination, y].filter(Boolean).join(" "),
		"aria-label": c,
		children: [E && /* @__PURE__ */ v("span", {
			className: $.perPage,
			children: [
				/* @__PURE__ */ _("span", {
					id: `${S}-per-page`,
					className: $.paginationRange,
					children: h
				}),
				/* @__PURE__ */ _(O, {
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
					onClick: () => T((e) => !e),
					children: /* @__PURE__ */ _("span", {
						id: `${S}-per-page-value`,
						children: t
					})
				}),
				/* @__PURE__ */ _(mr, {
					open: w,
					onClose: () => T(!1),
					anchor: C,
					placement: "top-start",
					label: h,
					children: i.map((e) => /* @__PURE__ */ _(_r, {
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
					children: g(j, M, n)
				}),
				o && /* @__PURE__ */ _(N, {
					label: d,
					tooltip: !0,
					disabled: P,
					onClick: () => r(1),
					icon: ra(ia.first)
				}),
				/* @__PURE__ */ _(N, {
					label: l,
					tooltip: !0,
					disabled: P,
					onClick: () => r(A - 1),
					icon: ra(ia.previous)
				}),
				/* @__PURE__ */ _(N, {
					label: u,
					tooltip: !0,
					disabled: F,
					onClick: () => r(A + 1),
					icon: ra(ia.next)
				}),
				o && /* @__PURE__ */ _(N, {
					label: f,
					tooltip: !0,
					disabled: F,
					onClick: () => r(k),
					icon: ra(ia.last)
				})
			]
		})]
	});
}), oa = {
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
}, sa = new Intl.NumberFormat("pt-BR"), ca = a(function(e, t) {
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
		let t = cr(Array.from(g.current?.querySelectorAll("[role=\"tab\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, e.key);
		t?.dataset.value && (e.preventDefault(), i(t.dataset.value));
	};
	return /* @__PURE__ */ v("div", {
		...m,
		ref: t,
		className: [
			oa.tabs,
			oa[o],
			f
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("div", {
			ref: g,
			role: "tablist",
			"aria-label": a,
			className: [
				oa.tablist,
				s ? oa.scrollable : oa.fixed,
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
						oa.tab,
						b ? oa.stacked : void 0,
						d.tab
					].filter(Boolean).join(" "),
					onClick: () => {
						!e.disabled && !t && i(e.value);
					},
					children: /* @__PURE__ */ v("span", {
						className: oa.content,
						children: [e.icon && /* @__PURE__ */ _("span", {
							"aria-hidden": "true",
							className: `material-symbols-rounded ${oa.icon}`,
							children: e.icon
						}), /* @__PURE__ */ v("span", {
							className: oa.labelRow,
							children: [/* @__PURE__ */ _("span", {
								className: oa.label,
								children: e.label
							}), typeof e.count == "number" && /* @__PURE__ */ _("span", {
								className: oa.count,
								children: sa.format(e.count)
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
				className: [oa.panel, d.panel].filter(Boolean).join(" "),
				children: e.content
			}, e.value);
		})]
	});
}), la = {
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
}, ua = {
	pending: "schedule",
	running: "progress_activity",
	done: "check_circle",
	error: "error"
}, da = (e, t, n) => {
	let r = [`${e} de ${n} concluídos`];
	return t && r.push(t === 1 ? "1 com erro" : `${t} com erro`), r.join(" · ");
}, fa = a(function(e, t) {
	let { title: n, items: r, total: i, completed: a, failed: o, progress: s, supportingText: c, expanded: l, defaultExpanded: u = !1, onExpandedChange: d, onClose: f, onCancel: p, onRetry: h, actions: g, position: y = "fixed", labels: b = {}, className: x, ...S } = e, C = Re(), [w, T] = m(u), E = l ?? w, D = r ?? [], k = i ?? D.length, A = o ?? D.filter((e) => e.status === "error").length, j = a ?? D.filter((e) => e.status === "done").length, M = k > 0 && j + A >= k, P = s ?? (k ? Math.round((j + A) / k * 100) : void 0), F = {
		pending: b.status?.pending ?? "Na fila",
		running: b.status?.running ?? "Em andamento",
		done: b.status?.done ?? "Concluído",
		error: b.status?.error ?? "Com erro"
	}, I = (b.summary ?? da)(j, A, k), L = M ? A ? "error" : "done" : "running", R = () => {
		l === void 0 && T(!E), d?.(!E);
	};
	return /* @__PURE__ */ v("section", {
		...S,
		ref: t,
		"aria-label": b.region ?? "Progresso da tarefa",
		className: [
			la.task,
			y === "fixed" ? la.fixed : void 0,
			la[L],
			x
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ v("div", {
				className: la.head,
				children: [
					/* @__PURE__ */ _("span", {
						className: la.stateIcon,
						"aria-hidden": "true",
						children: /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							children: L === "done" ? "check_circle" : L === "error" ? "error" : "sync"
						})
					}),
					/* @__PURE__ */ v("div", {
						className: la.titles,
						children: [/* @__PURE__ */ _("span", {
							className: la.title,
							"aria-live": "polite",
							children: n
						}), /* @__PURE__ */ _("span", {
							className: la.summary,
							children: c ?? I
						})]
					}),
					D.length > 0 && /* @__PURE__ */ _(N, {
						size: "small",
						"aria-expanded": E,
						"aria-controls": `${C}-items`,
						label: E ? b.collapse ?? "Ocultar itens" : b.expand ?? "Mostrar itens",
						icon: /* @__PURE__ */ _("span", {
							className: "material-symbols-rounded",
							children: E ? "expand_more" : "expand_less"
						}),
						onClick: R
					}),
					f && M && /* @__PURE__ */ _(N, {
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
			!M && /* @__PURE__ */ _(zn, {
				className: la.progress,
				value: P,
				label: typeof n == "string" ? n : I
			}),
			E && D.length > 0 && /* @__PURE__ */ _("ul", {
				id: `${C}-items`,
				className: la.items,
				children: D.map((e) => /* @__PURE__ */ v("li", {
					className: [la.item, la[`item-${e.status}`]].join(" "),
					children: [
						/* @__PURE__ */ _("span", {
							className: la.itemIcon,
							"aria-hidden": "true",
							children: /* @__PURE__ */ _("span", {
								className: "material-symbols-rounded",
								children: ua[e.status]
							})
						}),
						/* @__PURE__ */ v("span", {
							className: la.itemText,
							children: [/* @__PURE__ */ _("span", {
								className: la.itemLabel,
								children: e.label
							}), /* @__PURE__ */ _("span", {
								className: la.itemStatus,
								children: e.status === "error" && e.error ? e.error : F[e.status]
							})]
						}),
						e.status === "error" && h && /* @__PURE__ */ _(N, {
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
			(g || p && !M) && /* @__PURE__ */ v("div", {
				className: la.actions,
				children: [g, p && !M && /* @__PURE__ */ _(O, {
					variant: "text",
					size: "extra-small",
					onClick: p,
					children: b.cancel ?? "Cancelar"
				})]
			})
		]
	});
}), pa = {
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
}, ma = a(function(e, t) {
	let { label: n, density: r, className: i, children: a, ...o } = e;
	return /* @__PURE__ */ _("ol", {
		"aria-label": n,
		...o,
		ref: t,
		"data-pgm-density": r === void 0 ? void 0 : String(r),
		className: [pa.timeline, i].filter(Boolean).join(" "),
		children: a
	});
}), ha = a(function(e, t) {
	let { label: n, dateTime: r, headingLevel: i = 3, className: a, children: o, ...s } = e, c = `h${i}`;
	return /* @__PURE__ */ v("li", {
		...s,
		ref: t,
		className: [pa.group, a].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _(c, {
			className: pa.groupLabel,
			children: r ? /* @__PURE__ */ _("time", {
				dateTime: r,
				children: n
			}) : n
		}), /* @__PURE__ */ _("ol", {
			className: pa.timeline,
			children: o
		})]
	});
}), ga = {
	neutral: void 0,
	primary: pa.primary,
	success: pa.success,
	warning: pa.warning,
	error: pa.error
}, _a = a(function(e, t) {
	let { title: n, icon: r = "circle", tone: i = "neutral", supportingText: a, time: o, dateTime: s, actions: c, className: l, children: u, ...d } = e;
	return /* @__PURE__ */ v("li", {
		...d,
		ref: t,
		className: [
			pa.item,
			ga[i],
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ _("span", {
			className: pa.dot,
			"aria-hidden": "true",
			children: typeof r == "string" ? /* @__PURE__ */ _("span", {
				className: "material-symbols-rounded",
				children: r
			}) : r
		}), /* @__PURE__ */ v("div", {
			className: pa.body,
			children: [
				/* @__PURE__ */ v("div", {
					className: pa.head,
					children: [/* @__PURE__ */ _("span", {
						className: pa.title,
						children: n
					}), o && /* @__PURE__ */ _("span", {
						className: pa.time,
						children: s ? /* @__PURE__ */ _("time", {
							dateTime: s,
							children: o
						}) : o
					})]
				}),
				a && /* @__PURE__ */ _("div", {
					className: pa.supporting,
					children: a
				}),
				u && /* @__PURE__ */ _("div", {
					className: pa.content,
					children: u
				}),
				c && /* @__PURE__ */ _("div", {
					className: pa.actions,
					children: c
				})
			]
		})]
	});
}), va = {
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
function ya(e, t) {
	let [n, r] = m(!1);
	return l(() => {
		if (!e) return;
		let n = t?.current ?? null, i = n ?? window, a = () => r((n ? n.scrollTop : window.scrollY) > 0);
		return a(), i.addEventListener("scroll", a, { passive: !0 }), () => i.removeEventListener("scroll", a);
	}, [e, t]), n;
}
var ba = {
	small: va.small,
	"center-aligned": va.centerAligned
}, xa = a(function(e, t) {
	let { variant: n = "small", title: r, leading: i, actions: a, sticky: o = !1, scrolled: s, scrollTarget: c, className: l, children: u, ...d } = e, f = ya(s === void 0 && o, c), p = s ?? f;
	return /* @__PURE__ */ v("header", {
		...d,
		ref: t,
		"data-scrolled": p || void 0,
		className: [
			va.bar,
			ba[n],
			o ? va.sticky : void 0,
			l
		].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ _("div", {
				className: va.leading,
				children: i
			}),
			r && /* @__PURE__ */ _("div", {
				className: va.title,
				children: r
			}),
			u && /* @__PURE__ */ _("div", {
				className: va.content,
				children: u
			}),
			a && /* @__PURE__ */ _("div", {
				className: va.actions,
				children: a
			})
		]
	});
});
export { Dn as Accordion, pe as ActionBar, ue as AppShell, fe as AppShellMenuButton, ye as Avatar, Se as Badge, ht as BarChart, _t as BarList, we as BottomSheet, De as Breadcrumb, O as Button, Ge as CATEGORICAL_COLORS, We as CHART_COLOR_FAMILIES, je as Callout, Fe as Card, Le as CardActions, Ie as CardHeader, Ue as Carousel, Be as CarouselItem, at as ChartLegend, St as Checkbox, Tt as Chip, Rn as CircularProgress, mn as DatePicker, hn as DateRangePicker, vn as DescriptionList, Sn as DetailHeader, rn as Dialog, bt as DonutChart, wn as EmptyState, kn as ExpandableSection, Nn as FAB, Gn as FileItem, qn as FileUpload, Yn as FormGrid, Xn as FormGridItem, Zn as FormSection, er as Icon, N as IconButton, Ke as LEGACY_CATEGORICAL_VARIABLES, gt as LineChart, zn as LinearProgress, nr as List, ar as ListItem, mr as Menu, xr as MenuDivider, Sr as MenuGroup, _r as MenuItem, br as MenuLinkItem, Dr as MetricCard, ne as NavigationDrawer, oe as NavigationDrawerDivider, ae as NavigationDrawerGroup, K as NavigationDrawerItem, ie as NavigationDrawerSection, Ar as NavigationRail, aa as Pagination, jr as Pill, Pr as PrintPage, Ir as PrintPageBreak, Fr as PrintSection, Br as Radio, Vr as RadioGroup, Yr as RangeField, ei as ReorderableList, ri as RichTooltip, li as Search, di as SegmentedButton, vi as Select, xi as SideSheet, it as Skeleton, wi as Snackbar, Ei as SnackbarProvider, Ai as SplitButton, Ni as StatusTag, Ii as Stepper, Ri as Switch, ta as Table, Gi as TableBody, Yi as TableCell, Xi as TableCheckboxCell, Hi as TableContainer, Ki as TableFooter, Wi as TableHead, Ji as TableRow, Ui as TableToolbar, ca as Tabs, fa as TaskProgress, Ur as TextField, ma as Timeline, ha as TimelineGroup, _a as TimelineItem, w as Tooltip, xa as TopAppBar, Vn as acceptsFile, xe as badgeText, $e as categoricalColor, tt as categoricalFromLegacy, Xe as chartColor, Ze as chartColors, Qe as chartTheme, Hn as fileIcon, ut as formatCompactNumber, Bn as formatFileSize, _e as initials, et as isCategoricalColor, Lr as printOnlyClassName, Rr as screenOnlyClassName, le as useAppShell, Di as useSnackbar, Un as validateFiles };

//# sourceMappingURL=index.js.map