import { Fragment as e, cloneElement as t, createContext as n, createElement as r, forwardRef as i, useCallback as a, useContext as o, useEffect as s, useId as c, useLayoutEffect as l, useMemo as u, useRef as d, useState as f, useSyncExternalStore as p } from "react";
import { Fragment as m, jsx as h, jsxs as g } from "react/jsx-runtime";
var _ = {
	tooltip: "pgm-tooltip-UA7H96",
	open: "pgm-open-cK0c-u",
	surface: "pgm-surface-X2ssZV",
	top: "pgm-top-m2tnnD",
	topStart: "pgm-topStart-q0BZdz",
	topEnd: "pgm-topEnd-ogUJkO",
	bottom: "pgm-bottom-9Twz48",
	bottomStart: "pgm-bottomStart-EiTttZ",
	bottomEnd: "pgm-bottomEnd-bEOrLB"
}, v = {
	top: _.top,
	"top-start": _.topStart,
	"top-end": _.topEnd,
	bottom: _.bottom,
	"bottom-start": _.bottomStart,
	"bottom-end": _.bottomEnd
};
function y({ children: e, text: n, placement: r = "top", describes: i = !0, className: a }) {
	let [o, s] = f(!1), l = c(), u = i ? [e.props["aria-describedby"], l].filter(Boolean).join(" ") : e.props["aria-describedby"], d = [
		_.tooltip,
		v[r],
		o ? _.open : void 0,
		a
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ g("span", {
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
		children: [t(e, { "aria-describedby": u || void 0 }), /* @__PURE__ */ h("span", {
			className: _.surface,
			id: l,
			role: "tooltip",
			"aria-hidden": !i || !o,
			children: n
		})]
	});
}
var b = {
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
}, x = {
	filled: b.filled,
	tonal: b.tonal,
	outlined: b.outlined,
	text: b.text,
	elevated: b.elevated
}, S = {
	"extra-small": b.extraSmall,
	small: b.small,
	medium: b.medium,
	large: b.large,
	"extra-large": b.extraLarge
}, C = i(function(e, t) {
	let { variant: n = "filled", tone: r = "default", size: i = "small", shape: a = "round", density: o, icon: s, trailingIcon: c, fullWidth: l = !1, disabled: u = !1, softDisabled: d = !1, selected: f, tooltip: p, tooltipPlacement: _ = "top", className: v, children: C, "aria-label": w, ...T } = e, E = C === void 0, D = f !== void 0 && n !== "text", O = u || d, k = [
		b.button,
		x[n],
		r === "error" ? b.error : void 0,
		S[i],
		a === "square" ? b.square : b.round,
		D ? f ? b.selected : b.unselected : void 0,
		E ? b.iconOnly : void 0,
		l ? b.fullWidth : void 0,
		v
	].filter(Boolean).join(" "), ee = /* @__PURE__ */ g(m, { children: [
		s && /* @__PURE__ */ h("span", {
			className: b.icon,
			"aria-hidden": "true",
			children: s
		}),
		E ? /* @__PURE__ */ h("span", {
			className: b.visuallyHidden,
			children: w
		}) : /* @__PURE__ */ h("span", {
			className: b.label,
			children: C
		}),
		c && /* @__PURE__ */ h("span", {
			className: b.icon,
			"aria-hidden": "true",
			children: c
		})
	] }), A = {
		"aria-label": E ? void 0 : w,
		"aria-pressed": D ? f : void 0,
		"data-pgm-density": o === void 0 ? void 0 : String(o),
		className: k
	}, j;
	if ("href" in T && T.href !== void 0) {
		let { href: e, onClick: n, ...r } = T;
		j = /* @__PURE__ */ h("a", {
			...r,
			...A,
			ref: t,
			href: O ? void 0 : e,
			role: O ? "link" : r.role,
			"aria-disabled": O || void 0,
			tabIndex: u ? -1 : r.tabIndex,
			onClick: O ? (e) => e.preventDefault() : n,
			children: ee
		});
	} else {
		let { type: e = "button", onClick: n, ...r } = T;
		j = /* @__PURE__ */ h("button", {
			...r,
			...A,
			ref: t,
			type: e,
			disabled: u,
			"aria-disabled": d || void 0,
			onClick: d ? (e) => e.preventDefault() : n,
			children: ee
		});
	}
	return p == null || p === !1 ? j : /* @__PURE__ */ h(y, {
		text: p,
		placement: _,
		describes: !(E && p === w),
		children: j
	});
}), w = {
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
}, T = {
	standard: w.standard,
	filled: w.filled,
	tonal: w.tonal,
	outlined: w.outlined
}, E = {
	"extra-small": w.extraSmall,
	small: w.small,
	medium: w.medium,
	large: w.large,
	"extra-large": w.extraLarge
}, D = {
	narrow: w.narrow,
	default: void 0,
	wide: w.wide
}, O = i(function(e, t) {
	let { icon: n, label: r, variant: i = "standard", size: a = "small", width: o = "default", shape: s = "round", density: c, selected: l, softDisabled: u = !1, tooltip: d = !1, type: f = "button", className: p, onClick: m, ..._ } = e, v = l !== void 0, b = /* @__PURE__ */ g("button", {
		..._,
		ref: t,
		type: f,
		"aria-pressed": v ? l : void 0,
		"aria-disabled": u || void 0,
		"data-pgm-density": c === void 0 ? void 0 : String(c),
		onClick: u ? (e) => e.preventDefault() : m,
		className: [
			w.iconButton,
			T[i],
			E[a],
			D[o],
			s === "square" ? w.square : w.round,
			v ? l ? w.selected : w.unselected : void 0,
			p
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ h("span", {
			className: w.icon,
			"aria-hidden": "true",
			children: n
		}), /* @__PURE__ */ h("span", {
			className: w.visuallyHidden,
			children: r
		})]
	});
	return d ? /* @__PURE__ */ h(y, {
		text: r,
		describes: !1,
		placement: d === !0 ? "top" : d,
		children: b
	}) : b;
});
// src/components/internal/useMediaQuery.ts
function k(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function") return;
	let t = window.matchMedia(e);
	return t && typeof t.matches == "boolean" ? t : void 0;
}
function ee(e, t = !1) {
	let n = a((t) => {
		let n = k(e);
		return n ? typeof n.addEventListener == "function" ? (n.addEventListener("change", t), () => n.removeEventListener("change", t)) : typeof n.addListener == "function" ? (n.addListener(t), () => n.removeListener(t)) : () => void 0 : () => void 0;
	}, [e]);
	return p(n, () => k(e)?.matches ?? t, () => t);
}
// src/components/internal/mergeRefs.ts
function A(...e) {
	return (t) => {
		for (let n of e) typeof n == "function" ? n(t) : n && (n.current = t);
	};
}
// src/components/internal/useModalDialog.ts
var j = "data-closing";
function M(e) {
	e.removeAttribute(j), e.open && e.close();
}
function N(e, t, n = !0) {
	let r = d(null), i = d(!1);
	return s(() => {
		let t = r.current;
		if (!t) return;
		if (e) {
			t.removeAttribute(j), t.open || t.showModal();
			let { overflow: e } = document.body.style;
			return document.body.style.overflow = "hidden", () => {
				document.body.style.overflow = e;
			};
		}
		if (!t.open) return;
		t.setAttribute(j, "");
		let n = window.getComputedStyle(t).animationName;
		if (!n || n === "none") {
			M(t);
			return;
		}
		let i = window.setTimeout(() => M(t), 1e3), a = (e) => {
			e.target !== t || e.pseudoElement || (window.clearTimeout(i), M(t));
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
	let i = d(null);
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
var P = {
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
}, ne = n({ navigate: () => void 0 }), re = /* @__PURE__ */ h("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ h("path", { d: "M3 18v-2h13v2H3Zm16.6-1L14.6 12l5-5L21 8.4 17.4 12l3.6 3.6-1.4 1.4ZM3 13v-2h10v2H3Zm0-5V6h13v2H3Z" })
}), ie = i(function(e, t) {
	let { label: n, variant: r = "standard", open: i = !1, onClose: a = () => void 0, closeLabel: o, headline: s, header: c, footer: l, renderLink: d, className: f, children: p, ..._ } = e, v = r === "modal", y = N(v && i, a), b = te("x", -1, a), x = u(() => A(y.ref, t), [y.ref, t]), S = /* @__PURE__ */ g(m, { children: [
		(o || c) && v && /* @__PURE__ */ g("div", {
			className: P.header,
			children: [o && /* @__PURE__ */ h(O, {
				label: o,
				icon: re,
				onClick: a
			}), c]
		}),
		!v && c && /* @__PURE__ */ h("div", {
			className: P.header,
			children: c
		}),
		/* @__PURE__ */ g("nav", {
			"aria-label": n,
			className: P.nav,
			children: [s && /* @__PURE__ */ h("div", {
				className: P.headline,
				children: s
			}), /* @__PURE__ */ h(ne.Provider, {
				value: {
					navigate: v ? a : () => void 0,
					renderLink: d
				},
				children: p
			})]
		}),
		l && /* @__PURE__ */ h("div", {
			className: P.footer,
			children: l
		})
	] });
	return v ? /* @__PURE__ */ h("dialog", {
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
			P.drawer,
			P.modal,
			f
		].filter(Boolean).join(" "),
		...b,
		children: S
	}) : /* @__PURE__ */ h("div", {
		..._,
		ref: t,
		className: [
			P.drawer,
			P.standard,
			f
		].filter(Boolean).join(" "),
		children: S
	});
}), ae = ({ children: e, ...t }) => /* @__PURE__ */ h("a", {
	...t,
	children: e
}), oe = i(function(e, t) {
	let { href: n, icon: r, active: i = !1, badge: a, renderLink: s, onClick: c, className: l, children: u, ...d } = e, f = o(ne);
	return (s ?? f.renderLink ?? ae)({
		...d,
		ref: t,
		href: n,
		"aria-current": i ? "page" : d["aria-current"],
		className: [
			P.item,
			i ? P.active : void 0,
			l
		].filter(Boolean).join(" "),
		onClick: (e) => {
			c?.(e), e.defaultPrevented || f.navigate();
		},
		children: /* @__PURE__ */ g(m, { children: [
			r && /* @__PURE__ */ h("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${P.icon}`,
				children: r
			}),
			/* @__PURE__ */ h("span", {
				className: P.label,
				children: u
			}),
			a != null && /* @__PURE__ */ h("span", {
				className: P.badge,
				children: a
			})
		] })
	});
}), se = i(function(e, t) {
	let { label: n, className: r, children: i, ...a } = e, o = c();
	return /* @__PURE__ */ g("div", {
		role: "group",
		"aria-labelledby": o,
		...a,
		ref: t,
		className: [P.section, r].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ h("span", {
			id: o,
			className: P.sectionLabel,
			children: n
		}), i]
	});
});
function ce() {
	return /* @__PURE__ */ h("hr", { className: P.divider });
}
var F = {
	shell: "pgm-shell--xp0OC",
	withNavigation: "pgm-withNavigation-zxLKZ9",
	compact: "pgm-compact-YAhTby",
	topBar: "pgm-topBar-iW4BxL",
	navigation: "pgm-navigation-Il8mb5",
	drawer: "pgm-drawer-g7ZcYW",
	content: "pgm-content-6ttS-C",
	skip: "pgm-skip-CEahqQ"
}, le = n({
	inside: !1,
	compact: !1,
	hasNavigation: !1,
	navigationOpen: !1,
	openNavigation: () => void 0,
	closeNavigation: () => void 0,
	toggleNavigation: () => void 0
});
function I() {
	return o(le);
}
var ue = i(function(e, t) {
	let { topBar: n, navigation: r, navigationLabel: i = "Navegação principal", navigationHeadline: o, navigationHeader: s, navigationFooter: l, closeNavigationLabel: d = "Fechar menu", renderLink: p, compactBreakpoint: m = 840, compact: _, navigationOpen: v, onNavigationOpenChange: y, skipLinkLabel: b = "Pular para o conteúdo", contentClassName: x, className: S, children: C, ...w } = e, T = ee(`(max-width: ${m - .02}px)`), E = _ ?? T, [D, O] = f(!1), k = E && (v ?? D), A = r != null, j = `${c()}-main`, M = a((e) => {
		v === void 0 && O(e), y?.(e);
	}, [v, y]), N = u(() => ({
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
	return /* @__PURE__ */ h(le.Provider, {
		value: N,
		children: /* @__PURE__ */ g("div", {
			...w,
			ref: t,
			className: [
				F.shell,
				E ? F.compact : void 0,
				A ? F.withNavigation : void 0,
				S
			].filter(Boolean).join(" "),
			children: [
				/* @__PURE__ */ h("a", {
					className: F.skip,
					href: `#${j}`,
					children: b
				}),
				n && /* @__PURE__ */ h("div", {
					className: F.topBar,
					children: n
				}),
				A && (E ? /* @__PURE__ */ h(ie, {
					variant: "modal",
					label: i,
					open: k,
					onClose: () => M(!1),
					closeLabel: d,
					headline: o,
					header: s,
					footer: l,
					renderLink: p,
					className: F.drawer,
					children: r
				}) : /* @__PURE__ */ h("div", {
					className: F.navigation,
					children: /* @__PURE__ */ h(ie, {
						label: i,
						headline: o,
						header: s,
						footer: l,
						renderLink: p,
						className: F.drawer,
						children: r
					})
				})),
				/* @__PURE__ */ h("main", {
					id: j,
					tabIndex: -1,
					className: [F.content, x].filter(Boolean).join(" "),
					children: C
				})
			]
		})
	});
}), L = /* @__PURE__ */ h("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ h("path", { d: "M3 18v-2h18v2H3Zm0-5v-2h18v2H3Zm0-5V6h18v2H3Z" })
}), R = i(function(e, t) {
	let { label: n = "Abrir menu", icon: r = L, ...i } = e, a = I();
	return !a.compact || !a.hasNavigation ? null : /* @__PURE__ */ h(O, {
		...i,
		ref: t,
		label: n,
		icon: r,
		"aria-haspopup": "dialog",
		"aria-expanded": a.navigationOpen,
		onClick: a.toggleNavigation
	});
}), z = {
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
}, de = i(function({ title: e, supportingText: t, actions: n, open: r = !0, position: i = "sticky", bleed: a, label: o = "Ações da seleção", onClear: s, clearLabel: c = "Desmarcar todos", className: l, ...u }, d) {
	let f = I(), p = a ?? f.inside;
	return r ? /* @__PURE__ */ g("section", {
		...u,
		ref: d,
		"aria-label": o,
		className: [
			z.bar,
			z[i],
			p && i === "sticky" ? z.bleed : void 0,
			f.compact ? z.compact : void 0,
			l
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ g("div", {
			className: z.summary,
			children: [/* @__PURE__ */ h("div", {
				className: z.title,
				"aria-live": "polite",
				"aria-atomic": "true",
				children: e
			}), (t || s) && /* @__PURE__ */ g("div", {
				className: z.supporting,
				children: [t, s && /* @__PURE__ */ h(C, {
					variant: "text",
					size: "extra-small",
					className: z.clear,
					onClick: s,
					children: c
				})]
			})]
		}), n && /* @__PURE__ */ h("div", {
			className: z.actions,
			children: n
		})]
	}) : null;
}), fe = {
	avatar: "pgm-avatar-3xMuZs",
	extraSmall: "pgm-extraSmall-3mdSou",
	small: "pgm-small-7vy-3E",
	medium: "pgm-medium-C-r6w5",
	large: "pgm-large-o6L9Bv",
	image: "pgm-image-ieqGpz",
	icon: "pgm-icon-zRtulx"
}, pe = {
	"extra-small": fe.extraSmall,
	small: fe.small,
	medium: fe.medium,
	large: fe.large
}, me = /* @__PURE__ */ new Set([
	"da",
	"das",
	"de",
	"di",
	"do",
	"dos",
	"e"
]);
function B(e) {
	let t = e.trim().split(/\s+/).filter((e) => e && !me.has(e.toLowerCase()));
	return t.length === 0 ? "" : ((Array.from(t[0])[0] ?? "") + (t.length > 1 ? Array.from(t[t.length - 1])[0] ?? "" : "")).toLocaleUpperCase("pt-BR");
}
var he = /* @__PURE__ */ h("svg", {
	viewBox: "0 0 24 24",
	width: "1em",
	height: "1em",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ h("path", { d: "M12 12q-1.65 0-2.83-1.18Q8 9.65 8 8t1.17-2.82Q10.35 4 12 4t2.83 1.18Q16 6.35 16 8t-1.17 2.82Q13.65 12 12 12Zm-8 8v-2.8q0-.85.44-1.56.43-.71 1.16-1.09 1.55-.78 3.15-1.16Q10.35 13 12 13t3.25.39q1.6.38 3.15 1.16.73.38 1.16 1.09.44.71.44 1.56V20H4Z" })
}), ge = i(function(e, t) {
	let { name: n, src: r, icon: i, size: a = "medium", decorative: o = !1, className: s, ...c } = e, [l, u] = f(null), d = r && l !== r, p = n ? B(n) : "";
	return /* @__PURE__ */ h("span", {
		...c,
		ref: t,
		role: o ? void 0 : "img",
		"aria-label": o ? void 0 : n,
		"aria-hidden": o || void 0,
		className: [
			fe.avatar,
			pe[a],
			s
		].filter(Boolean).join(" "),
		children: d ? /* @__PURE__ */ h("img", {
			className: fe.image,
			src: r,
			alt: "",
			onError: () => u(r)
		}) : p ? /* @__PURE__ */ h("span", {
			"aria-hidden": "true",
			children: p
		}) : /* @__PURE__ */ h("span", {
			"aria-hidden": "true",
			className: fe.icon,
			children: i ?? he
		})
	});
}), V = {
	wrapper: "pgm-wrapper-DxhQKO",
	badge: "pgm-badge-RsuMzh",
	small: "pgm-small-s7dJqv",
	large: "pgm-large-GM6ZvE",
	anchored: "pgm-anchored-MJLWE0",
	visuallyHidden: "pgm-visuallyHidden-wEy4em"
};
// src/components/Badge/Badge.tsx
function _e(e, t = 999) {
	return e > t ? `${t}+` : String(e);
}
var H = i(function(e, t) {
	let { count: n, max: r = 999, dot: i = !1, showZero: a = !1, label: o, className: s, children: c, ...l } = e, u = n !== void 0 && (n > 0 || a), d = u || i && n === void 0, f = !u, p = d ? /* @__PURE__ */ g("span", {
		...l,
		ref: t,
		className: [
			V.badge,
			f ? V.small : V.large,
			c ? V.anchored : void 0,
			s
		].filter(Boolean).join(" "),
		"aria-hidden": !o || void 0,
		children: [u && _e(n, r), o && /* @__PURE__ */ h("span", {
			className: V.visuallyHidden,
			children: o
		})]
	}) : null;
	return c ? /* @__PURE__ */ g("span", {
		className: V.wrapper,
		children: [c, p]
	}) : p;
}), U = {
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
}, W = i(function({ open: e, onClose: t, title: n, label: r, dragHandle: i = !0, dismissible: a = !0, className: o, children: s, ...l }, d) {
	let f = c(), p = N(e, t, a), m = u(() => A(p.ref, d), [p.ref, d]), _ = te("y", 1, () => a && t(), 80);
	return /* @__PURE__ */ h("dialog", {
		...l,
		...p,
		ref: m,
		onMouseDown: (e) => {
			p.onMouseDown(e), l.onMouseDown?.(e);
		},
		onClick: (e) => {
			p.onClick(e), l.onClick?.(e);
		},
		"aria-labelledby": n ? f : void 0,
		"aria-label": n ? void 0 : r,
		className: [U.sheet, o].filter(Boolean).join(" "),
		children: /* @__PURE__ */ g("div", {
			className: U.surface,
			children: [
				i && /* @__PURE__ */ h("div", {
					className: U.handleArea,
					..._,
					children: /* @__PURE__ */ h("span", {
						"aria-hidden": "true",
						className: U.handle
					})
				}),
				n && /* @__PURE__ */ h("h2", {
					id: f,
					className: U.title,
					children: n
				}),
				/* @__PURE__ */ h("div", {
					className: U.content,
					children: s
				})
			]
		})
	});
}), G = {
	breadcrumb: "pgm-breadcrumb-TVagKd",
	list: "pgm-list-0leIRP",
	item: "pgm-item-ZczhAj",
	link: "pgm-link-nDu8YG",
	text: "pgm-text-ZWlmP6",
	expand: "pgm-expand-G2JuZu",
	current: "pgm-current-EZHvh2",
	separator: "pgm-separator-qrUX-1"
}, ve = (e, t) => /* @__PURE__ */ h("a", { ...t }), ye = i(function(e, t) {
	let { items: n, label: r = "Você está em", maxItems: i, expandLabel: a = "Mostrar o caminho completo", renderLink: o = ve, className: c, ...l } = e, [u, p] = f(!1), m = d(null), _ = d(!1);
	s(() => {
		u && _.current && (_.current = !1, m.current?.querySelectorAll("li")[1]?.querySelector("a, [tabindex]")?.focus());
	}, [u]);
	let v = !u && i !== void 0 && i >= 2 && n.length > i ? [
		n[0],
		null,
		...n.slice(n.length - (i - 1))
	] : n;
	return /* @__PURE__ */ h("nav", {
		...l,
		ref: t,
		"aria-label": r,
		className: [G.breadcrumb, c].filter(Boolean).join(" "),
		children: /* @__PURE__ */ h("ol", {
			ref: m,
			className: G.list,
			children: v.map((e, t) => {
				let n = t === v.length - 1;
				return /* @__PURE__ */ g("li", {
					className: G.item,
					children: [t > 0 && /* @__PURE__ */ h("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${G.separator}`,
						children: "chevron_right"
					}), e === null ? /* @__PURE__ */ h("button", {
						type: "button",
						className: G.expand,
						"aria-label": a,
						onClick: () => {
							_.current = !0, p(!0);
						},
						children: "…"
					}) : n || !e.href ? /* @__PURE__ */ h("span", {
						className: n ? G.current : G.text,
						"aria-current": n ? "page" : void 0,
						children: e.label
					}) : o(e, {
						href: e.href,
						className: G.link,
						children: e.label
					})]
				}, t);
			})
		})
	});
}), K = {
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
}, be = {
	outlined: K.outlined,
	filled: K.filled,
	elevated: K.elevated
}, xe = {
	none: K.flush,
	compact: K.compact,
	normal: void 0
}, Se = i(function(e, t) {
	let { variant: n = "outlined", padding: r = "normal", selected: i, disabled: a = !1, className: o, children: s, ...c } = e, l = "href" in c && c.href !== void 0 ? "link" : "onClick" in c && c.onClick ? "button" : null, u = [
		K.card,
		be[n],
		xe[r],
		l ? K.interactive : void 0,
		i ? K.selected : void 0,
		a ? K.disabled : void 0,
		o
	].filter(Boolean).join(" ");
	if (l === "link") {
		let { href: e, onClick: n, ...r } = c;
		return /* @__PURE__ */ h("a", {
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
		return /* @__PURE__ */ h("button", {
			...n,
			ref: t,
			type: e,
			className: u,
			disabled: a,
			"aria-pressed": i === void 0 ? n["aria-pressed"] : i,
			children: s
		});
	}
	return /* @__PURE__ */ h("div", {
		...c,
		ref: t,
		className: u,
		children: s
	});
}), Ce = i(function(e, t) {
	let { title: n, subtitle: r, icon: i, actions: a, headingLevel: o = 3, className: s, ...c } = e, l = `h${o}`;
	return /* @__PURE__ */ g("div", {
		...c,
		ref: t,
		className: [K.header, s].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ h("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${K.headerIcon}`,
				children: i
			}),
			/* @__PURE__ */ g("div", {
				className: K.headerText,
				children: [/* @__PURE__ */ h(l, {
					className: K.title,
					children: n
				}), r && /* @__PURE__ */ h("p", {
					className: K.subtitle,
					children: r
				})]
			}),
			a && /* @__PURE__ */ h("div", {
				className: K.headerActions,
				children: a
			})
		]
	});
}), we = i(function(e, t) {
	let { align: n = "end", className: r, ...i } = e;
	return /* @__PURE__ */ h("div", {
		...i,
		ref: t,
		"data-align": n,
		className: [K.actions, r].filter(Boolean).join(" ")
	});
});
// src/components/internal/useStableId.ts
function Te(e) {
	let t = c().replace(/:/g, "");
	return e ?? `pgm-${t}`;
}
var Ee = {
	root: "pgm-root-mY3qkL",
	error: "pgm-error-E-bmDc",
	control: "pgm-control-PxoNk8",
	input: "pgm-input-2kt-hM",
	disabled: "pgm-disabled-x7-egG",
	mark: "pgm-mark-MRzLEs",
	check: "pgm-check-4HYWnN",
	dash: "pgm-dash-5Dkdla",
	label: "pgm-label-cwRtIX"
}, De = i(function(e, t) {
	let { id: n, label: r, indeterminate: i = !1, error: a = !1, disabled: o, className: s, style: c, ...u } = e, f = Te(n), p = d(null);
	return l(() => {
		p.current && (p.current.indeterminate = i);
	}, [i]), /* @__PURE__ */ g("label", {
		htmlFor: f,
		style: c,
		className: [
			Ee.root,
			a ? Ee.error : void 0,
			o ? Ee.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ g("span", {
			className: Ee.control,
			children: [/* @__PURE__ */ h("input", {
				...u,
				ref: A(t, p),
				id: f,
				type: "checkbox",
				disabled: o,
				"aria-invalid": a || void 0,
				className: Ee.input
			}), /* @__PURE__ */ g("svg", {
				className: Ee.mark,
				viewBox: "0 0 18 18",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ h("path", {
					className: Ee.check,
					d: "M7.1 12.6 3.5 9l1.3-1.3 2.3 2.3 6.1-6.1 1.3 1.3Z"
				}), /* @__PURE__ */ h("rect", {
					className: Ee.dash,
					x: "4",
					y: "8",
					width: "10",
					height: "2"
				})]
			})]
		}), r && /* @__PURE__ */ h("span", {
			className: Ee.label,
			children: r
		})]
	});
}), q = {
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
}, Oe = (e, t) => /* @__PURE__ */ h("span", {
	"aria-hidden": "true",
	className: `material-symbols-rounded ${q.icon} ${t}`,
	children: e
}), ke = i(function(e, t) {
	let { variant: n = "assist", icon: r, selected: i = !1, onSelectedChange: a, menu: o = !1, elevated: s = !1, onRemove: c, removeLabel: l, disabled: u = !1, type: d = "button", onClick: f, className: p, children: m, ..._ } = e, v = n === "filter", y = n === "input", b = v && i ? "check" : r, x = [
		q.chip,
		q[n],
		i ? q.selected : void 0,
		s ? q.elevated : void 0,
		b ? q.withLeading : void 0,
		o || y && c ? q.withTrailing : void 0,
		u ? q.disabled : void 0,
		p
	].filter(Boolean).join(" ");
	return y ? /* @__PURE__ */ g("span", {
		className: x,
		children: [
			b && Oe(b, q.leading),
			/* @__PURE__ */ h("button", {
				..._,
				ref: t,
				type: d,
				disabled: u,
				className: q.action,
				onClick: f,
				onKeyDown: (e) => {
					_.onKeyDown?.(e), c && !e.defaultPrevented && (e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: m
			}),
			c && /* @__PURE__ */ h("button", {
				type: "button",
				disabled: u,
				className: q.remove,
				"aria-label": l ?? (typeof m == "string" ? `Remover ${m}` : "Remover"),
				onClick: c,
				onKeyDown: (e) => {
					(e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: Oe("close", q.trailing)
			})
		]
	}) : /* @__PURE__ */ g("button", {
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
			b && Oe(b, q.leading),
			/* @__PURE__ */ h("span", {
				className: q.label,
				children: m
			}),
			o && Oe("arrow_drop_down", q.trailing)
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
function Ae(e) {
	let { id: t, label: n, required: r = !1, disabled: i = !1, error: a = !1, supportingText: o, leadingIcon: s, trailingIcon: c, trailing: l, prefix: u, suffix: f, placeholder: p, multiline: m = !1, floating: _ = !1, focused: v = !1, counter: y, density: b, className: x, style: S, containerClassName: C, bodyClassName: w, containerRef: T, children: E } = e, D = d(null), O = typeof a == "string" && a ? a : o, k = O || y !== void 0 ? `${t}-supporting` : void 0, ee = !!a, A = ee && !c && !l;
	return /* @__PURE__ */ g("div", {
		"data-pgm-density": b,
		style: S,
		className: [
			J.field,
			ee ? J.error : void 0,
			i ? J.disabled : void 0,
			m ? J.multiline : void 0,
			_ ? J.floating : void 0,
			v ? J.focused : void 0,
			s ? J.withLeading : void 0,
			c || l || A ? J.withTrailing : void 0,
			x
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ g("div", {
			ref: (e) => {
				D.current = e, T?.(e);
			},
			className: [J.container, C].filter(Boolean).join(" "),
			onMouseDown: (e) => {
				let t = e.target;
				i || t.closest("input, textarea, button, a, [role='combobox'], [tabindex]") || (e.preventDefault(), D.current?.querySelector(`.${J.control}`)?.focus());
			},
			children: [
				s && /* @__PURE__ */ h("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${J.icon}`,
					children: s
				}),
				/* @__PURE__ */ g("div", {
					className: [J.body, w].filter(Boolean).join(" "),
					children: [
						u && /* @__PURE__ */ h("span", {
							className: J.affix,
							children: u
						}),
						E({
							id: t,
							className: J.control,
							placeholder: p || " ",
							"aria-describedby": k,
							"aria-invalid": ee || void 0
						}),
						f && /* @__PURE__ */ h("span", {
							className: J.affix,
							children: f
						})
					]
				}),
				l,
				(c || A) && /* @__PURE__ */ h("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${J.icon} ${A ? J.errorIcon : ""}`,
					children: c ?? "error"
				}),
				/* @__PURE__ */ g("label", {
					id: `${t}-label`,
					htmlFor: t,
					className: J.label,
					children: [n, r && /* @__PURE__ */ h("span", {
						"aria-hidden": "true",
						className: J.required,
						children: " *"
					})]
				}),
				/* @__PURE__ */ h("fieldset", {
					"aria-hidden": "true",
					className: J.outline,
					children: /* @__PURE__ */ h("legend", {
						className: J.legend,
						children: /* @__PURE__ */ g("span", { children: [n, r ? " *" : ""] })
					})
				})
			]
		}), k && /* @__PURE__ */ g("div", {
			id: k,
			className: J.supporting,
			children: [/* @__PURE__ */ h("span", { children: O }), y !== void 0 && /* @__PURE__ */ h("span", {
				className: J.counter,
				children: y
			})]
		})]
	});
}
// src/components/DatePicker/dates.ts
var je = (e, t = 2) => String(e).padStart(t, "0");
function Me({ year: e, month: t, day: n }) {
	return `${je(e, 4)}-${je(t + 1)}-${je(n)}`;
}
function Ne(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})/.exec(e ?? "");
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]) - 1, i = Number(t[3]), a = new Date(n, r, i, 12);
	return a.getFullYear() !== n || a.getMonth() !== r || a.getDate() !== i ? null : {
		year: n,
		month: r,
		day: i
	};
}
function Pe(e, t) {
	let n = new Date(e.year, e.month, e.day + t, 12);
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: n.getDate()
	};
}
function Fe(e, t) {
	let n = new Date(e.year, e.month + t, 1, 12), r = Ie(n.getFullYear(), n.getMonth());
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: Math.min(e.day, r)
	};
}
function Ie(e, t) {
	return new Date(e, t + 1, 0, 12).getDate();
}
function Le(e) {
	return new Date(e.year, e.month, e.day, 12).getDay();
}
function Re() {
	let e = /* @__PURE__ */ new Date();
	return {
		year: e.getFullYear(),
		month: e.getMonth(),
		day: e.getDate()
	};
}
function ze(e, t) {
	let n = Ne(e);
	return !n || t.min && e < t.min.slice(0, 10) || t.max && e > t.max.slice(0, 10) || t.disabledWeekdays?.includes(Le(n)) || t.disabledDates?.includes(e) ? !0 : !!t.isDateDisabled?.(e);
}
function Be(e, t) {
	let n = Le({
		year: e,
		month: t,
		day: 1
	}), r = Ie(e, t), i = Array.from({ length: n }, () => null);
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
function Ve(e) {
	return e.replace(/\D/g, "");
}
function He(e, t = !1) {
	let n = Ve(e).slice(0, t ? 12 : 8), r = n.slice(0, 2);
	return n.length > 2 && (r += `/${n.slice(2, 4)}`), n.length > 4 && (r += `/${n.slice(4, 8)}`), t && n.length > 8 && (r += ` ${n.slice(8, 10)}`), t && n.length > 10 && (r += `:${n.slice(10, 12)}`), r;
}
function Ue(e, t = !1) {
	let n = t ? 12 : 8, r = Ve(e).slice(0, n * 2), i = He(r.slice(0, n), t);
	return r.length > n ? `${i} – ${He(r.slice(n), t)}` : i;
}
function We(e, t = !1) {
	let n = Ve(e);
	if (n.length !== (t ? 12 : 8)) return null;
	let r = `${n.slice(4, 8)}-${n.slice(2, 4)}-${n.slice(0, 2)}`;
	if (!Ne(r)) return null;
	if (!t) return r;
	let i = Number(n.slice(8, 10)), a = Number(n.slice(10, 12));
	return i > 23 || a > 59 ? null : `${r}T${n.slice(8, 10)}:${n.slice(10, 12)}`;
}
function Ge(e) {
	let t = Ne(e);
	if (!t || !e) return "";
	let n = `${je(t.day)}/${je(t.month + 1)}/${je(t.year, 4)}`, r = /T(\d{2}):(\d{2})/.exec(e);
	return r ? `${n} ${r[1]}:${r[2]}` : n;
}
function Ke(e) {
	let t = /T(\d{2}):(\d{2})/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
function qe(e, t, n) {
	return `${e.slice(0, 10)}T${je(t)}:${je(n)}`;
}
function Je(e, t) {
	let n = e.slice(11, 16);
	return !(t.minTime && n < t.minTime || t.maxTime && n > t.maxTime || t.min && t.min.length > 10 && e < t.min || t.max && t.max.length > 10 && e > t.max);
}
function Ye(e, t) {
	let n = Ne(e), r = Ne(t);
	if (!n || !r) return 0;
	let i = new Date(r.year, r.month, r.day, 12).getTime() - new Date(n.year, n.month, n.day, 12).getTime();
	return Math.round(i / 864e5);
}
var Xe = new Intl.DateTimeFormat("pt-BR", {
	month: "long",
	year: "numeric"
}), Ze = new Intl.DateTimeFormat("pt-BR", {
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric"
});
function Qe(e, t) {
	let n = Xe.format(new Date(e, t, 1, 12));
	return n.charAt(0).toUpperCase() + n.slice(1);
}
function $e(e) {
	return Ze.format(new Date(e.year, e.month, e.day, 12));
}
var et = [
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
}, tt = (e) => /* @__PURE__ */ h("span", {
	className: "material-symbols-rounded",
	children: e
});
function nt(e) {
	let { rules: t, selected: n, rangeStart: r, rangeEnd: i, initial: a, autoFocus: o = !1, label: c, onSelect: u } = e, p = Re(), m = Me(p), _ = Ne(a) ?? Ne(n) ?? Ne(r) ?? rt(p, t), [v, y] = f(_), [b, x] = f("days"), S = d(null), C = d(null), w = d(o);
	s(() => {
		w.current && b === "days" && S.current?.querySelector(`[data-date="${Me(v)}"]`)?.focus();
	}, [v, b]), l(() => {
		if (b !== "years") return;
		let e = C.current?.querySelector(`[data-year="${v.year}"]`);
		e?.focus(), typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "center" });
	}, [b, v.year]);
	let T = Ne(t.min), E = Ne(t.max), D = T?.year ?? p.year - 100, k = E?.year ?? p.year + 20, ee = T !== null && (v.year < T.year || v.year === T.year && v.month <= T.month), A = E !== null && (v.year > E.year || v.year === E.year && v.month >= E.month), j = (e) => {
		w.current = !0, y(e);
	}, M = (e) => {
		let n = {
			ArrowLeft: () => Pe(v, -1),
			ArrowRight: () => Pe(v, 1),
			ArrowUp: () => Pe(v, -7),
			ArrowDown: () => Pe(v, 7),
			Home: () => Pe(v, -Le(v)),
			End: () => Pe(v, 6 - Le(v)),
			PageUp: () => Fe(v, e.shiftKey ? -12 : -1),
			PageDown: () => Fe(v, e.shiftKey ? 12 : 1)
		};
		if (n[e.key]) e.preventDefault(), j(n[e.key]());
		else if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			let n = Me(v);
			ze(n, t) || u(n);
		}
	}, N = (e) => !!(r && i && e > r && e < i);
	return /* @__PURE__ */ g("div", {
		className: Y.calendar,
		children: [/* @__PURE__ */ g("div", {
			className: Y.header,
			children: [/* @__PURE__ */ g("button", {
				type: "button",
				className: Y.period,
				"aria-label": b === "days" ? `${Qe(v.year, v.month)}, escolher ano` : "Voltar para os dias",
				onClick: () => x((e) => e === "days" ? "years" : "days"),
				children: [Qe(v.year, v.month), /* @__PURE__ */ h("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Y.periodIcon}`,
					children: b === "days" ? "arrow_drop_down" : "arrow_drop_up"
				})]
			}), b === "days" && /* @__PURE__ */ g("span", {
				className: Y.nav,
				children: [/* @__PURE__ */ h(O, {
					label: "Mês anterior",
					icon: tt("chevron_left"),
					disabled: ee,
					onClick: () => j(Fe(v, -1))
				}), /* @__PURE__ */ h(O, {
					label: "Próximo mês",
					icon: tt("chevron_right"),
					disabled: A,
					onClick: () => j(Fe(v, 1))
				})]
			})]
		}), b === "years" ? /* @__PURE__ */ h("div", {
			ref: C,
			className: Y.years,
			role: "group",
			"aria-label": "Anos",
			children: Array.from({ length: k - D + 1 }, (e, t) => D + t).map((e) => /* @__PURE__ */ h("button", {
				type: "button",
				"data-year": e,
				"aria-pressed": e === v.year,
				className: [Y.year, e === p.year ? Y.current : void 0].filter(Boolean).join(" "),
				onClick: () => {
					w.current = !0, y(rt({
						...v,
						day: Math.min(v.day, 28),
						year: e
					}, t)), x("days");
				},
				children: e
			}, e))
		}) : /* @__PURE__ */ g("table", {
			ref: S,
			role: "grid",
			"aria-label": `${c}, ${Qe(v.year, v.month)}`,
			className: Y.grid,
			onKeyDown: M,
			children: [/* @__PURE__ */ h("thead", { children: /* @__PURE__ */ h("tr", { children: et.map((e) => /* @__PURE__ */ h("th", {
				scope: "col",
				abbr: e.long,
				className: Y.weekday,
				children: e.short
			}, e.long)) }) }), /* @__PURE__ */ h("tbody", { children: Be(v.year, v.month).map((e, a) => /* @__PURE__ */ h("tr", { children: e.map((e, a) => {
				if (!e) return /* @__PURE__ */ h("td", { className: Y.empty }, a);
				let o = Me(e), s = ze(o, t), c = o === n || o === r || o === i, l = o === Me(v);
				return /* @__PURE__ */ h("td", {
					role: "gridcell",
					"data-date": o,
					tabIndex: l ? 0 : -1,
					"aria-selected": c,
					"aria-disabled": s || void 0,
					"aria-current": o === m ? "date" : void 0,
					"aria-label": $e(e),
					className: [
						Y.day,
						c ? Y.selected : void 0,
						o === m ? Y.today : void 0,
						N(o) ? Y.inRange : void 0,
						o === r && i ? Y.rangeStart : void 0,
						o === i && r ? Y.rangeEnd : void 0
					].filter(Boolean).join(" "),
					onClick: () => {
						j(e), s || u(o);
					},
					children: /* @__PURE__ */ h("span", {
						className: Y.dayLabel,
						children: e.day
					})
				}, o);
			}) }, a)) })]
		})]
	});
}
function rt(e, t) {
	let n = Me(e);
	return t.min && n < t.min.slice(0, 10) ? Ne(t.min) ?? e : t.max && n > t.max.slice(0, 10) ? Ne(t.max) ?? e : e;
}
var it = {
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
}, at = {
	small: it.small,
	medium: it.medium,
	large: it.large,
	fullscreen: it.fullscreen
}, ot = i(function({ open: e, onClose: t, title: n, icon: r, closeLabel: i, actions: a, headerActions: o, size: l = "medium", dismissible: f = !0, className: p, classNames: m = {}, children: _, ...v }, y) {
	let b = d(null), x = u(() => A(b, y), [y]), S = d(!1), C = c(), w = l === "fullscreen", T = i ? /* @__PURE__ */ h(O, {
		label: i,
		onClick: t,
		icon: /* @__PURE__ */ h("svg", {
			viewBox: "0 0 24 24",
			width: "24",
			height: "24",
			fill: "currentColor",
			focusable: "false",
			children: /* @__PURE__ */ h("path", { d: "M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" })
		})
	}) : null;
	return s(() => {
		let t = b.current;
		if (!t || (e && !t.open && t.showModal(), !e && t.open && t.close(), !e)) return;
		let { overflow: n } = document.body.style;
		return document.body.style.overflow = "hidden", () => {
			document.body.style.overflow = n;
		};
	}, [e]), /* @__PURE__ */ h("dialog", {
		...v,
		ref: x,
		className: [
			it.dialog,
			at[l],
			p
		].filter(Boolean).join(" "),
		"aria-labelledby": n ? C : void 0,
		onCancel: (e) => {
			e.preventDefault(), f && t();
		},
		onMouseDown: (e) => {
			S.current = e.target === e.currentTarget, v.onMouseDown?.(e);
		},
		onClick: (e) => {
			f && S.current && e.target === e.currentTarget && t(), S.current = !1, v.onClick?.(e);
		},
		children: e && /* @__PURE__ */ g("div", {
			className: [it.surface, m.surface].filter(Boolean).join(" "),
			children: [
				(n || i || o) && /* @__PURE__ */ g("div", {
					className: [it.header, m.header].filter(Boolean).join(" "),
					children: [
						w && T,
						r && /* @__PURE__ */ h("span", {
							className: it.icon,
							"aria-hidden": "true",
							children: r
						}),
						n && /* @__PURE__ */ h("h2", {
							id: C,
							className: [it.title, m.title].filter(Boolean).join(" "),
							children: n
						}),
						o,
						!w && T
					]
				}),
				/* @__PURE__ */ h("div", {
					className: [it.content, m.content].filter(Boolean).join(" "),
					children: _
				}),
				a && /* @__PURE__ */ h("div", {
					className: [it.actions, m.actions].filter(Boolean).join(" "),
					children: a
				})
			]
		})
	});
}), st = { popover: "pgm-popover-Ok1tfm" }, ct = 8;
function lt(e) {
	try {
		return e.matches(":popover-open");
	} catch {
		return !1;
	}
}
function ut(e) {
	let { open: t, anchor: n, onOutside: r, placement: i = "bottom-start", offset: o = 4, matchWidth: c = !1 } = e, u = d(null), f = d(r);
	f.current = r;
	let p = a(() => {
		let e = u.current, t = n.current;
		if (!e || !t) return;
		let r = t.getBoundingClientRect();
		c && (e.style.minWidth = `${r.width}px`), c === "exact" && (e.style.width = `${r.width}px`), e.style.top = "0px", e.style.left = "0px";
		let a = e.offsetWidth, s = e.offsetHeight, [l, d] = i.split("-"), f = r.bottom + o, p = r.top - o - s, m = f + s <= window.innerHeight - ct, h = p >= ct, g = l === "bottom" ? m || !h ? f : p : h || !m ? p : f;
		g = Math.max(ct, Math.min(g, window.innerHeight - s - ct));
		let _ = d === "start" ? r.left : r.right - a;
		_ = Math.max(ct, Math.min(_, window.innerWidth - a - ct)), e.style.top = `${g}px`, e.style.left = `${_}px`;
	}, [
		n,
		i,
		o,
		c
	]);
	return l(() => {
		let e = u.current;
		if (e && t) return typeof e.showPopover == "function" && (e.hasAttribute("popover") || e.setAttribute("popover", "manual"), lt(e) || e.showPopover()), p(), () => {
			typeof e.hidePopover == "function" && lt(e) && e.hidePopover();
		};
	}, [t, p]), s(() => {
		if (!t) return;
		let e = (e) => {
			let t = e.target;
			u.current?.contains(t) || n.current?.contains(t) || f.current(e);
		}, r = typeof ResizeObserver == "function" ? new ResizeObserver(() => p()) : null;
		return u.current && r?.observe(u.current), document.addEventListener("pointerdown", e, !0), window.addEventListener("resize", p), window.addEventListener("scroll", p, !0), () => {
			r?.disconnect(), document.removeEventListener("pointerdown", e, !0), window.removeEventListener("resize", p), window.removeEventListener("scroll", p, !0);
		};
	}, [
		t,
		n,
		p
	]), {
		ref: u,
		position: p
	};
}
// src/components/DatePicker/Surface.tsx
function dt() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches;
}
function ft(e) {
	return e.open ? e.modal ? /* @__PURE__ */ h(ot, {
		open: !0,
		title: e.title,
		onClose: () => e.onClose(!0),
		actions: e.actions,
		size: "small",
		children: /* @__PURE__ */ h("div", {
			className: Y.modalBody,
			children: e.children
		})
	}) : /* @__PURE__ */ h(pt, { ...e }) : null;
}
function pt({ open: e, anchor: t, title: n, onClose: r, actions: i, children: a }) {
	let { ref: o } = ut({
		open: e,
		anchor: t,
		onOutside: () => r(!1)
	});
	return /* @__PURE__ */ g("div", {
		ref: o,
		role: "dialog",
		"aria-label": n,
		className: `${st.popover} ${Y.surface}`,
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), r(!0));
		},
		children: [a, i && /* @__PURE__ */ h("div", {
			className: Y.actions,
			children: i
		})]
	});
}
// src/components/DatePicker/TimeInput.tsx
var mt = (e) => String(e).padStart(2, "0"), ht = i(function(e, t) {
	let { value: n, onChange: r, minuteStep: i = 1, error: a, label: o = "Horário" } = e, s = Te(), [c, l] = f(null), [u, d] = f(null), p = (e, t) => {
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
	}, m = (e) => (t) => {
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
	return /* @__PURE__ */ g("div", {
		className: Y.time,
		role: "group",
		"aria-labelledby": `${s}-label`,
		"aria-describedby": a ? `${s}-error` : void 0,
		children: [
			/* @__PURE__ */ h("span", {
				id: `${s}-label`,
				className: Y.timeLabel,
				children: o
			}),
			/* @__PURE__ */ g("div", {
				className: Y.timeFields,
				children: [
					/* @__PURE__ */ g("label", {
						className: Y.timePart,
						children: [/* @__PURE__ */ h("input", {
							ref: t,
							className: Y.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Hora",
							value: c ?? mt(n.hours),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								l(e.target.value), e.target.value.length === 2 && _("hours", e.target.value);
							},
							onBlur: (e) => {
								_("hours", e.target.value), l(null);
							},
							onKeyDown: m("hours")
						}), /* @__PURE__ */ h("span", {
							className: Y.timeHint,
							children: "Hora"
						})]
					}),
					/* @__PURE__ */ h("span", {
						"aria-hidden": "true",
						className: Y.timeSeparator,
						children: ":"
					}),
					/* @__PURE__ */ g("label", {
						className: Y.timePart,
						children: [/* @__PURE__ */ h("input", {
							className: Y.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Minuto",
							value: u ?? mt(n.minutes),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								d(e.target.value), e.target.value.length === 2 && _("minutes", e.target.value);
							},
							onBlur: (e) => {
								_("minutes", e.target.value), d(null);
							},
							onKeyDown: m("minutes")
						}), /* @__PURE__ */ h("span", {
							className: Y.timeHint,
							children: "Minuto"
						})]
					})
				]
			}),
			a && /* @__PURE__ */ h("span", {
				id: `${s}-error`,
				className: Y.timeError,
				role: "alert",
				children: a
			})
		]
	});
}), gt = (e) => /* @__PURE__ */ h("span", {
	className: "material-symbols-rounded",
	children: e
});
function _t(e) {
	return {
		min: e.min,
		max: e.max,
		disabledWeekdays: e.disabledWeekdays,
		disabledDates: e.disabledDates,
		isDateDisabled: e.isDateDisabled
	};
}
function vt(e, t, n, r) {
	return typeof e == "string" && e ? e : t === "invalid" ? n : t === "unavailable" ? r : e;
}
function yt(e) {
	let t = /^(\d{2}):(\d{2})$/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
var bt = i(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: o, withTime: c = !1, minuteStep: l = 1, minTime: u, maxTime: p, required: _, disabled: v, readOnly: y, error: b, supportingText: x, placeholder: S, density: w, className: T, invalidText: E = c ? "Data e hora inválidas" : "Data inválida", unavailableText: D = "Data indisponível", unavailableTimeText: k = "Horário indisponível", openLabel: ee = "Abrir calendário", onBlur: j, onKeyDown: M, style: N, min: te, max: P, disabledWeekdays: ne, disabledDates: re, isDateDisabled: ie, ...ae } = e, oe = _t(e), se = Te(r), ce = d(null), F = d(null), le = d(null), I = d(a), [ue, L] = f(() => Ge(a)), [R, z] = f(null), [de, fe] = f(!1), [pe, me] = f(!1), [B, he] = f(null), [ge, V] = f({
		hours: 0,
		minutes: 0
	}), [_e, H] = f();
	s(() => {
		a !== I.current && (I.current = a, L(Ge(a)), z(null));
	}, [a]);
	let U = (e) => {
		e !== I.current && (I.current = e, o(e));
	}, W = (t) => !ze(t.slice(0, 10), oe) && (!c || Je(t, {
		min: e.min,
		max: e.max,
		minTime: u,
		maxTime: p
	})), G = (e) => {
		U(e), L(Ge(e)), z(null);
	}, ve = (e) => {
		let t = He(e.target.value, c);
		if (L(t), Ve(t).length < (c ? 12 : 8)) {
			z(null), U(null);
			return;
		}
		let n = We(t, c);
		n ? W(n) ? (z(null), U(n)) : (z("unavailable"), U(null)) : (z("invalid"), U(null));
	}, ye = (e) => {
		let t = Ve(ue).length;
		t > 0 && t < (c ? 12 : 8) && z("invalid"), j?.(e);
	}, K = () => {
		v || y || (he(a?.slice(0, 10) ?? null), V(Ke(a) ?? yt(u) ?? {
			hours: 0,
			minutes: 0
		}), H(void 0), me(dt()), fe(!0));
	}, be = (e) => {
		fe(!1), e && ce.current?.focus();
	}, xe = (e) => {
		c ? (he(e), H(void 0), requestAnimationFrame(() => le.current?.focus())) : (G(e), be(!0));
	}, Se = () => {
		if (!B) return;
		let e = qe(B, ge.hours, ge.minutes);
		W(e) ? (G(e), be(!0)) : H(k);
	}, Ce = (e) => {
		e.altKey && e.key === "ArrowDown" && (e.preventDefault(), K());
	};
	return /* @__PURE__ */ g(m, { children: [
		/* @__PURE__ */ h(Ae, {
			id: se,
			label: n,
			required: _,
			disabled: v,
			error: vt(b, R, E, D),
			supportingText: x,
			placeholder: S ?? (c ? "dd/mm/aaaa hh:mm" : "dd/mm/aaaa"),
			density: w,
			className: T,
			style: N,
			focused: de,
			containerRef: (e) => {
				F.current = e;
			},
			trailing: /* @__PURE__ */ h(O, {
				label: ee,
				icon: gt(c ? "event_upcoming" : "calendar_today"),
				disabled: v || y,
				"aria-haspopup": "dialog",
				"aria-expanded": de,
				onClick: K
			}),
			children: (e) => /* @__PURE__ */ h("input", {
				...ae,
				...e,
				ref: A(t, ce),
				inputMode: "numeric",
				autoComplete: "off",
				value: ue,
				required: _,
				disabled: v,
				readOnly: y,
				onChange: ve,
				onBlur: ye,
				onKeyDown: (e) => {
					M?.(e), e.defaultPrevented || Ce(e);
				}
			})
		}),
		i && /* @__PURE__ */ h("input", {
			type: "hidden",
			name: i,
			value: a ?? ""
		}),
		/* @__PURE__ */ g(ft, {
			open: de,
			modal: pe,
			anchor: F,
			title: c ? "Escolher data e hora" : "Escolher data",
			onClose: be,
			actions: c ? /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(C, {
				variant: "text",
				onClick: () => be(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ h(C, {
				variant: "text",
				disabled: !B,
				onClick: Se,
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ h(nt, {
				rules: oe,
				label: c ? "Data" : "Calendário",
				selected: B,
				autoFocus: !0,
				onSelect: xe
			}), c && /* @__PURE__ */ h(ht, {
				ref: le,
				value: ge,
				minuteStep: l,
				error: _e,
				onChange: (e) => {
					V(e), H(void 0);
				}
			})]
		})
	] });
}), xt = i(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: o, minDays: c, maxDays: l, withTime: u = !1, minuteStep: p = 1, defaultStartTime: _ = "00:00", defaultEndTime: v = "23:59", startTimeLabel: y = "Horário de início", endTimeLabel: b = "Horário do fim", required: x, disabled: S, readOnly: w, error: T, supportingText: E, placeholder: D, density: k, className: ee, invalidText: j = "Período inválido", unavailableText: M = "Período indisponível", openLabel: N = "Abrir calendário", onBlur: te, onKeyDown: P, style: ne, min: re, max: ie, disabledWeekdays: ae, disabledDates: oe, isDateDisabled: se, ...ce } = e, F = _t(e), le = Te(r), I = d(null), ue = d(null), L = d(null), R = d(a), z = u ? 12 : 8, de = (e) => e.start ? `${Ge(e.start)}${e.end ? ` – ${Ge(e.end)}` : ""}` : "", [fe, pe] = f(() => de(a)), [me, B] = f(null), [he, ge] = f(!1), [V, _e] = f(!1), [H, U] = f({
		start: null,
		end: null
	}), [W, G] = f({
		hours: 0,
		minutes: 0
	}), [ve, ye] = f({
		hours: 23,
		minutes: 59
	}), [K, be] = f();
	s(() => {
		(a.start !== R.current.start || a.end !== R.current.end) && (R.current = a, pe(de(a)), B(null));
	}, [a.start, a.end]);
	let xe = (e) => {
		(e.start !== R.current.start || e.end !== R.current.end) && (R.current = e, o(e));
	}, Se = (e, t) => {
		let n = Ye(e, t) + 1;
		return !(c !== void 0 && n < c || l !== void 0 && n > l);
	}, Ce = (t, n) => !u || Je(t, {
		min: e.min,
		max: e.max
	}) && Je(n, {
		min: e.min,
		max: e.max
	}), we = (e) => {
		let t = Ue(e.target.value, u);
		pe(t);
		let n = Ve(t), r = n.length >= z ? We(n.slice(0, z), u) : null, i = n.length === z * 2 ? We(n.slice(z, z * 2), u) : null;
		n.length < z ? (B(null), xe({
			start: null,
			end: null
		})) : !r || n.length === z * 2 && !i ? (B("invalid"), xe({
			start: null,
			end: null
		})) : ze(r.slice(0, 10), F) || i && ze(i.slice(0, 10), F) ? (B("unavailable"), xe({
			start: null,
			end: null
		})) : i && i < r ? (B("invalid"), xe({
			start: null,
			end: null
		})) : i && (!Se(r, i) || !Ce(r, i)) ? (B("unavailable"), xe({
			start: null,
			end: null
		})) : (B(null), xe({
			start: r,
			end: i
		}));
	}, Ee = (e) => {
		let t = Ve(fe).length;
		(t > 0 && t < z || t > z && t < z * 2) && B("invalid"), te?.(e);
	}, De = () => {
		S || w || (U({
			start: a.start?.slice(0, 10) ?? null,
			end: a.end?.slice(0, 10) ?? null
		}), G(Ke(a.start) ?? yt(_) ?? {
			hours: 0,
			minutes: 0
		}), ye(Ke(a.end) ?? yt(v) ?? {
			hours: 23,
			minutes: 59
		}), be(void 0), _e(dt()), ge(!0));
	}, q = (e) => {
		ge(!1), e && I.current?.focus();
	}, Oe = !(!H.start || H.end), ke = Oe ? {
		...F,
		isDateDisabled: (e) => {
			if (F.isDateDisabled?.(e)) return !0;
			if (e < H.start) return !1;
			let t = Ye(H.start, e) + 1;
			return l !== void 0 && t > l || c !== void 0 && t < c;
		}
	} : F, J = (e) => {
		U(e), xe(e), pe(de(e)), B(null), q(!0);
	};
	return /* @__PURE__ */ g(m, { children: [
		/* @__PURE__ */ h(Ae, {
			id: le,
			label: n,
			required: x,
			disabled: S,
			error: vt(T, me, j, M),
			supportingText: E,
			placeholder: D ?? (u ? "dd/mm/aaaa hh:mm – dd/mm/aaaa hh:mm" : "dd/mm/aaaa – dd/mm/aaaa"),
			density: k,
			className: ee,
			style: ne,
			focused: he,
			containerRef: (e) => {
				ue.current = e;
			},
			trailing: /* @__PURE__ */ h(O, {
				label: N,
				icon: gt("date_range"),
				disabled: S || w,
				"aria-haspopup": "dialog",
				"aria-expanded": he,
				onClick: De
			}),
			children: (e) => /* @__PURE__ */ h("input", {
				...ce,
				...e,
				ref: A(t, I),
				inputMode: "numeric",
				autoComplete: "off",
				value: fe,
				required: x,
				disabled: S,
				readOnly: w,
				onChange: we,
				onBlur: Ee,
				onKeyDown: (e) => {
					P?.(e), e.defaultPrevented || e.altKey && e.key === "ArrowDown" && (e.preventDefault(), De());
				}
			})
		}),
		i && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("input", {
			type: "hidden",
			name: `${i}[start]`,
			value: a.start ?? ""
		}), /* @__PURE__ */ h("input", {
			type: "hidden",
			name: `${i}[end]`,
			value: a.end ?? ""
		})] }),
		/* @__PURE__ */ g(ft, {
			open: he,
			modal: V,
			anchor: ue,
			title: u ? "Escolher período e horários" : "Escolher período",
			onClose: q,
			actions: u ? /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(C, {
				variant: "text",
				onClick: () => q(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ h(C, {
				variant: "text",
				disabled: !H.start || !H.end,
				onClick: () => {
					if (!H.start || !H.end) return;
					let e = qe(H.start, W.hours, W.minutes), t = qe(H.end, ve.hours, ve.minutes);
					t < e ? be(j) : Ce(e, t) ? J({
						start: e,
						end: t
					}) : be(M);
				},
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ h(nt, {
				rules: ke,
				label: Oe ? "Escolha o fim do período" : "Escolha o início do período",
				rangeStart: H.start,
				rangeEnd: H.end,
				initial: H.end ?? H.start,
				autoFocus: !0,
				onSelect: (e) => {
					if (be(void 0), !H.start || H.end || e < H.start) {
						U({
							start: e,
							end: null
						});
						return;
					}
					let t = {
						start: H.start,
						end: e
					};
					u ? (U(t), requestAnimationFrame(() => L.current?.focus())) : J(t);
				}
			}), u && /* @__PURE__ */ g("div", {
				className: Y.timeRange,
				children: [/* @__PURE__ */ h(ht, {
					ref: L,
					label: y,
					value: W,
					minuteStep: p,
					onChange: (e) => {
						G(e), be(void 0);
					}
				}), /* @__PURE__ */ h(ht, {
					label: b,
					value: ve,
					minuteStep: p,
					error: K,
					onChange: (e) => {
						ye(e), be(void 0);
					}
				})]
			})]
		})
	] });
}), St = {
	list: "pgm-list-fwIXq9",
	item: "pgm-item-ALTmJF",
	full: "pgm-full--rVVPe",
	label: "pgm-label-PWQ4X3",
	value: "pgm-value-UGI5U8",
	inline: "pgm-inline-ecVGqi"
}, Ct = (e) => e == null || e === !1 || e === "", wt = i(function(e, t) {
	let { items: n, columns: r = 3, layout: i = "stacked", emptyValue: a = "—", minColumnWidth: o, className: s, style: c, ...l } = e, u = {
		...c,
		"--_columns": r,
		...o ? { "--pgm-description-list-min-column-width": o } : {}
	};
	return /* @__PURE__ */ h("dl", {
		...l,
		ref: t,
		style: u,
		className: [
			St.list,
			i === "inline" ? St.inline : void 0,
			s
		].filter(Boolean).join(" "),
		children: n.map((e, t) => /* @__PURE__ */ g("div", {
			className: [St.item, e.fullWidth ? St.full : void 0].filter(Boolean).join(" "),
			children: [/* @__PURE__ */ h("dt", {
				className: St.label,
				children: e.label
			}), /* @__PURE__ */ h("dd", {
				className: St.value,
				children: Ct(e.value) ? a : e.value
			})]
		}, e.key ?? t))
	});
}), Tt = {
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
}, Et = {
	plain: void 0,
	filled: Tt.filled,
	outlined: Tt.outlined
}, Dt = (e) => e == null || e === !1 || e === "", Ot = i(function(e, t) {
	let { title: n, headingLevel: r = 1, breadcrumb: i, overline: a, supportingText: o, leading: s, status: c, actions: l, items: u, emptyValue: d = "—", variant: f = "plain", sticky: p = !1, className: m, children: _, ...v } = e, y = `h${r}`;
	return /* @__PURE__ */ g("header", {
		...v,
		ref: t,
		className: [
			Tt.header,
			Et[f],
			p ? Tt.sticky : void 0,
			m
		].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ h("div", {
				className: Tt.breadcrumb,
				children: i
			}),
			/* @__PURE__ */ g("div", {
				className: Tt.main,
				children: [
					s && /* @__PURE__ */ h("div", {
						className: Tt.leading,
						children: s
					}),
					/* @__PURE__ */ g("div", {
						className: Tt.titles,
						children: [
							a && /* @__PURE__ */ h("span", {
								className: Tt.overline,
								children: a
							}),
							/* @__PURE__ */ g("div", {
								className: Tt.titleRow,
								children: [/* @__PURE__ */ h(y, {
									className: Tt.title,
									children: n
								}), c && /* @__PURE__ */ h("span", {
									className: Tt.status,
									children: c
								})]
							}),
							o && /* @__PURE__ */ h("div", {
								className: Tt.supporting,
								children: o
							})
						]
					}),
					l && /* @__PURE__ */ h("div", {
						className: Tt.actions,
						children: l
					})
				]
			}),
			u && u.length > 0 && /* @__PURE__ */ h("dl", {
				className: Tt.items,
				children: u.map((e, t) => /* @__PURE__ */ g("div", {
					className: Tt.item,
					children: [/* @__PURE__ */ h("dt", {
						className: Tt.itemLabel,
						children: e.label
					}), /* @__PURE__ */ h("dd", {
						className: [Tt.itemValue, e.emphasis ? Tt.emphasis : void 0].filter(Boolean).join(" "),
						children: Dt(e.value) ? d : e.value
					})]
				}, e.key ?? t))
			}),
			_
		]
	});
}), kt = {
	emptyState: "pgm-emptyState-OlmHA5",
	title: "pgm-title-xPfUfS",
	description: "pgm-description-oWwH1T",
	action: "pgm-action-dqxw1C",
	icon: "pgm-icon-qVCyhN"
}, At = i(function(e, t) {
	let { icon: n, title: r, description: i, action: a, className: o, ...s } = e;
	return /* @__PURE__ */ g("div", {
		...s,
		ref: t,
		className: [kt.emptyState, o].filter(Boolean).join(" "),
		children: [
			n && /* @__PURE__ */ h("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${kt.icon}`,
				children: n
			}),
			/* @__PURE__ */ h("p", {
				className: kt.title,
				children: r
			}),
			i && /* @__PURE__ */ h("p", {
				className: kt.description,
				children: i
			}),
			a && /* @__PURE__ */ h("div", {
				className: kt.action,
				children: a
			})
		]
	});
}), jt = {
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
}, Mt = {
	small: jt.small,
	medium: jt.medium,
	large: jt.large
}, Nt = {
	"primary-container": jt.primaryContainer,
	"secondary-container": jt.secondaryContainer,
	"tertiary-container": jt.tertiaryContainer,
	primary: jt.primary,
	secondary: jt.secondary,
	tertiary: jt.tertiary,
	surface: jt.surface
}, Pt = i(function(e, t) {
	let { icon: n, label: r, extended: i = !1, size: a = "medium", color: o = "primary-container", lowered: s = !1, position: c = "inline", disabled: l = !1, tooltip: u, tooltipPlacement: d = "top", className: f, ...p } = e, _ = [
		jt.fab,
		Mt[a],
		Nt[o],
		i ? jt.extended : void 0,
		s ? jt.lowered : void 0,
		c === "fixed" ? jt.fixed : void 0,
		f
	].filter(Boolean).join(" "), v = /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("span", {
		className: jt.icon,
		"aria-hidden": "true",
		children: n
	}), /* @__PURE__ */ h("span", {
		className: i ? jt.label : jt.visuallyHidden,
		children: r
	})] }), b;
	if ("href" in p && p.href !== void 0) {
		let { href: e, onClick: n, ...r } = p;
		b = /* @__PURE__ */ h("a", {
			...r,
			ref: t,
			className: _,
			href: l ? void 0 : e,
			role: l ? "link" : r.role,
			"aria-disabled": l || void 0,
			onClick: l ? (e) => e.preventDefault() : n,
			children: v
		});
	} else {
		let { type: e = "button", ...n } = p;
		b = /* @__PURE__ */ h("button", {
			...n,
			ref: t,
			type: e,
			className: _,
			disabled: l,
			children: v
		});
	}
	return u ?? !i ? /* @__PURE__ */ h(y, {
		text: r,
		placement: d,
		describes: !1,
		children: b
	}) : b;
}), Ft = {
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
}, It = i(function(e, t) {
	let { className: n, children: r, ...i } = e;
	return /* @__PURE__ */ h("div", {
		...i,
		ref: t,
		className: [Ft.container, n].filter(Boolean).join(" "),
		children: /* @__PURE__ */ h("div", {
			className: Ft.grid,
			children: r
		})
	});
}), Lt = i(function(e, t) {
	let { span: n = 12, spanMedium: r, start: i, className: a, style: o, children: s, ...c } = e, l = {
		...o,
		"--_span": n,
		"--_span-medium": r ?? (n <= 6 ? 6 : 12),
		...i ? { "--_start": i } : {}
	};
	return /* @__PURE__ */ h("div", {
		...c,
		ref: t,
		style: l,
		className: [
			Ft.item,
			i ? Ft.withStart : void 0,
			a
		].filter(Boolean).join(" "),
		children: s
	});
}), Rt = i(function(e, t) {
	let { title: n, description: r, actions: i, variant: a = "card", headingLevel: o = 2, className: s, children: l, id: u, ...d } = e, f = `h${o}`, p = c(), m = n ? `${u ?? p}-title` : void 0;
	return /* @__PURE__ */ g("section", {
		...d,
		id: u,
		ref: t,
		"aria-labelledby": d["aria-labelledby"] ?? m,
		className: [
			Ft.section,
			a === "card" ? Ft.card : void 0,
			s
		].filter(Boolean).join(" "),
		children: [(n || r || i) && /* @__PURE__ */ g("div", {
			className: Ft.header,
			children: [/* @__PURE__ */ g("div", {
				className: Ft.headerText,
				children: [n && /* @__PURE__ */ h(f, {
					id: m,
					className: Ft.title,
					children: n
				}), r && /* @__PURE__ */ h("p", {
					className: Ft.description,
					children: r
				})]
			}), i && /* @__PURE__ */ h("div", {
				className: Ft.actions,
				children: i
			})]
		}), l]
	});
}), zt = { icon: "pgm-icon-szG-Xx" };
// src/components/Icon/Icon.tsx
function Bt(e, t, n, r) {
	let i = [];
	return e !== void 0 && i.push(`"FILL" ${+!!e}`), n === void 0 ? typeof t == "string" && i.push(`"wght" var(--pgm-sys-icon-${t}-weight${e ? "-filled" : ""})`) : i.push(`"wght" ${n}`), r !== void 0 && i.push(`"GRAD" ${r}`), i.length ? i.join(", ") : void 0;
}
var Vt = i(function(e, t) {
	let { name: n, filled: r, size: i, weight: a, grade: o, label: s, className: c, style: l, ...u } = e, d = i === void 0 ? void 0 : typeof i == "number" ? `${i}px` : `var(--pgm-sys-icon-${i}-size)`, f = { ...l };
	d && (f.fontSize = d);
	let p = Bt(r, i, a, o);
	return p && (f.fontVariationSettings = p), /* @__PURE__ */ h("span", {
		translate: "no",
		...u,
		ref: t,
		role: s ? "img" : u.role,
		"aria-label": s ?? u["aria-label"],
		"aria-hidden": s || u["aria-label"] ? void 0 : !0,
		className: [zt.icon, c].filter(Boolean).join(" "),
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
}, Ht = n({}), Ut = i(function(e, t) {
	let { dividers: n = !0, density: r, renderLink: i, className: a, children: o, ...s } = e;
	return /* @__PURE__ */ h(Ht.Provider, {
		value: { renderLink: i },
		children: /* @__PURE__ */ h("ul", {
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
}), Wt = {
	secondary: X.secondary,
	primary: X.primary,
	tertiary: X.tertiary,
	error: X.error,
	neutral: X.neutral
}, Gt = ({ children: e, ...t }) => /* @__PURE__ */ h("a", {
	...t,
	children: e
}), Kt = i(function(e, t) {
	let { children: n, supportingText: r, overline: i, leading: a, leadingIcon: s, leadingTone: c = "secondary", meta: l, trailing: u, highlighted: d = !1, selected: f = !1, disabled: p = !1, href: _, target: v, onClick: y, renderLink: b, className: x, ...S } = e, C = o(Ht), w = _ !== void 0 || y !== void 0, T = /* @__PURE__ */ g(m, { children: [
		a ? /* @__PURE__ */ h("span", {
			className: X.leading,
			children: a
		}) : s && /* @__PURE__ */ h("span", {
			"aria-hidden": "true",
			className: `${X.leadingIcon} ${Wt[c]}`,
			children: /* @__PURE__ */ h("span", {
				className: `material-symbols-rounded ${X.symbol}`,
				children: s
			})
		}),
		/* @__PURE__ */ g("span", {
			className: X.text,
			children: [
				i && /* @__PURE__ */ h("span", {
					className: X.overline,
					children: i
				}),
				/* @__PURE__ */ h("span", {
					className: X.headline,
					children: n
				}),
				r && /* @__PURE__ */ h("span", {
					className: X.supporting,
					children: r
				})
			]
		}),
		l && /* @__PURE__ */ h("span", {
			className: X.meta,
			children: l
		})
	] }), E;
	return E = _ !== void 0 && !p ? (b ?? C.renderLink ?? Gt)({
		href: _,
		target: v,
		className: X.action,
		"aria-current": f ? "true" : void 0,
		onClick: y,
		children: T
	}) : y !== void 0 && _ === void 0 ? /* @__PURE__ */ h("button", {
		type: "button",
		className: X.action,
		disabled: p,
		"aria-pressed": f || void 0,
		onClick: y,
		children: T
	}) : /* @__PURE__ */ h("span", {
		className: X.content,
		children: T
	}), /* @__PURE__ */ g("li", {
		...S,
		ref: t,
		"aria-disabled": p || S["aria-disabled"] || void 0,
		className: [
			X.item,
			w ? X.interactive : void 0,
			d ? X.highlighted : void 0,
			f ? X.selected : void 0,
			p ? X.disabled : void 0,
			r || i ? X.multiline : void 0,
			x
		].filter(Boolean).join(" "),
		children: [E, u && /* @__PURE__ */ h("span", {
			className: X.trailing,
			children: u
		})]
	});
});
// src/components/internal/focus.ts
function qt(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function Jt(e) {
	return e.nodeType === Node.TEXT_NODE ? e.textContent ?? "" : e instanceof Element && e.getAttribute("aria-hidden") === "true" ? "" : Array.from(e.childNodes).map(Jt).join("");
}
function Yt(e, t, n) {
	if (e.length === 0) return null;
	let r = e.indexOf(t), i = r;
	if (n === "ArrowDown" || n === "ArrowRight") i = r < 0 ? 0 : (r + 1) % e.length;
	else if (n === "ArrowUp" || n === "ArrowLeft") i = r < 0 ? e.length - 1 : (r - 1 + e.length) % e.length;
	else if (n === "Home") i = 0;
	else if (n === "End") i = e.length - 1;
	else return null;
	return e[i].focus(), e[i];
}
function Xt(e, t, n) {
	let r = e.indexOf(t), i = qt(n), a = [...e.slice(r + 1), ...e.slice(0, r + 1)].find((e) => qt(Jt(e)).trim().startsWith(i));
	return a?.focus(), a ?? null;
}
var Zt = {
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
}, Qt = n(null), $t = "[role^=\"menuitem\"]:not([aria-disabled=\"true\"])";
function en(e) {
	return e ? Array.from(e.querySelectorAll($t)) : [];
}
var tn = i(function(e, t) {
	return e.open ? /* @__PURE__ */ h(nn, {
		...e,
		ref: t
	}) : null;
}), nn = i(function(e, t) {
	let { open: n, onClose: r, anchor: i, placement: o, label: s, renderLink: c, className: d, onKeyDown: f, children: p, ...m } = e, { ref: g } = ut({
		open: n,
		anchor: i,
		placement: o,
		onOutside: r
	}), _ = u(() => A(g, t), [g, t]), v = a(() => {
		r(), i.current?.focus();
	}, [i, r]);
	l(() => {
		let e = en(g.current);
		(e.find((e) => e.getAttribute("aria-checked") === "true" && e.getAttribute("role") === "menuitemradio") ?? e[0])?.focus();
	}, [g]);
	let y = (e) => {
		if (f?.(e), e.defaultPrevented) return;
		let t = en(g.current);
		e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), v()) : e.key === "Tab" ? r() : Yt(t, document.activeElement, e.key) ? e.preventDefault() : e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && Xt(t, document.activeElement, e.key);
	};
	return /* @__PURE__ */ h(Qt.Provider, {
		value: {
			select: (e) => e === "navigate" ? r() : e ? v() : void 0,
			renderLink: c
		},
		children: /* @__PURE__ */ h("div", {
			...m,
			ref: _,
			role: "menu",
			"aria-label": s,
			tabIndex: -1,
			className: [
				st.popover,
				Zt.menu,
				d
			].filter(Boolean).join(" "),
			onKeyDown: y,
			children: p
		})
	});
}), rn = {
	item: "menuitem",
	checkbox: "menuitemcheckbox",
	radio: "menuitemradio"
}, an = i(function(e, t) {
	let { icon: n, trailingIcon: r, supportingText: i, shortcut: a, type: s = "item", checked: c = !1, destructive: l = !1, closeOnSelect: u, onSelect: d, disabled: f = !1, onClick: p, className: m, children: g, ..._ } = e, v = o(Qt), y = s !== "item", b = y ? c ? "check" : void 0 : n;
	return /* @__PURE__ */ h("button", {
		..._,
		ref: t,
		type: "button",
		role: rn[s],
		tabIndex: -1,
		"aria-checked": y ? c : void 0,
		"aria-disabled": f || void 0,
		className: [
			Zt.item,
			l ? Zt.destructive : void 0,
			m
		].filter(Boolean).join(" "),
		onClick: (e) => {
			f ? e.preventDefault() : (p?.(e), e.defaultPrevented || (d?.(), v?.select(u ?? s !== "checkbox")));
		},
		children: on({
			leading: b,
			selectable: y,
			trailingIcon: r,
			supportingText: i,
			shortcut: a,
			children: g
		})
	});
});
function on({ leading: e, selectable: t, trailingIcon: n, supportingText: r, shortcut: i, children: a }) {
	return /* @__PURE__ */ g(m, { children: [
		(e || t) && /* @__PURE__ */ h("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${Zt.icon}`,
			children: e
		}),
		/* @__PURE__ */ g("span", {
			className: Zt.text,
			children: [/* @__PURE__ */ h("span", {
				className: Zt.label,
				children: a
			}), r && /* @__PURE__ */ h("span", {
				className: Zt.supporting,
				children: r
			})]
		}),
		i && /* @__PURE__ */ h("span", {
			className: Zt.shortcut,
			children: i
		}),
		n && /* @__PURE__ */ h("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${Zt.icon}`,
			children: n
		})
	] });
}
var sn = ({ children: e, ...t }) => /* @__PURE__ */ h("a", {
	...t,
	children: e
}), cn = i(function(e, t) {
	let { href: n, icon: r, trailingIcon: i, supportingText: a, disabled: s = !1, renderLink: c, onClick: l, onKeyDown: u, className: d, children: f, ...p } = e, m = o(Qt);
	return (c ?? m?.renderLink ?? sn)({
		...p,
		ref: t,
		href: n,
		role: "menuitem",
		tabIndex: -1,
		"aria-disabled": s || void 0,
		className: [Zt.item, d].filter(Boolean).join(" "),
		onClick: (e) => {
			s ? e.preventDefault() : (l?.(e), e.defaultPrevented || m?.select("navigate"));
		},
		onKeyDown: (e) => {
			u?.(e), e.defaultPrevented || e.key !== " " || (e.preventDefault(), e.currentTarget.click());
		},
		children: on({
			leading: r,
			trailingIcon: i,
			supportingText: a,
			children: f
		})
	});
});
function ln() {
	return /* @__PURE__ */ h("div", {
		role: "separator",
		className: Zt.divider
	});
}
function un({ label: e, children: t }) {
	let n = c();
	return /* @__PURE__ */ g("div", {
		role: "group",
		"aria-labelledby": n,
		className: Zt.group,
		children: [/* @__PURE__ */ h("div", {
			id: n,
			className: Zt.groupLabel,
			children: e
		}), t]
	});
}
var dn = {
	skeleton: "pgm-skeleton-CB4uFW",
	pulse: "pgm-pulse-8RWFnB",
	text: "pgm-text--A8IFh",
	rect: "pgm-rect-do1uRo",
	circle: "pgm-circle-DYcl8F"
}, fn = {
	text: dn.text,
	rect: dn.rect,
	circle: dn.circle
}, pn = i(function(e, t) {
	let { shape: n = "text", width: r, height: i, className: a, style: o, ...s } = e;
	return /* @__PURE__ */ h("span", {
		"aria-hidden": "true",
		...s,
		ref: t,
		className: [
			dn.skeleton,
			fn[n],
			a
		].filter(Boolean).join(" "),
		style: {
			width: r,
			height: i,
			...o
		}
	});
}), mn = {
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
}, hn = {
	up: "trending_up",
	down: "trending_down",
	neutral: "trending_flat"
}, gn = {
	positive: mn.positive,
	negative: mn.negative,
	neutral: mn.neutral
};
function _n(e) {
	if (typeof e != "string" && typeof e != "number") return "neutral";
	let t = String(e).trim();
	return /^[-−–]/.test(t) ? "down" : /^\+/.test(t) || typeof e == "number" && e > 0 ? "up" : "neutral";
}
var vn = i(function(e, t) {
	let { label: n, value: r, delta: i, trend: a, sentiment: o, trendLabels: s = {}, supportingText: c, icon: l, action: u, size: d = "medium", variant: f = "outlined", padding: p = "normal", loading: m = !1, className: _, children: v, ...y } = e, b = a ?? _n(i), x = o ?? (b === "up" ? "positive" : b === "down" ? "negative" : "neutral"), S = {
		up: s.up ?? "Alta",
		down: s.down ?? "Queda",
		neutral: s.neutral ?? "Estável"
	}[b], C = i != null && i !== !1 && i !== "";
	return /* @__PURE__ */ g(Se, {
		...y,
		ref: t,
		variant: f,
		padding: p,
		"aria-busy": m || void 0,
		className: [
			mn.metric,
			d === "small" ? mn.small : void 0,
			_
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ g("div", {
				className: mn.head,
				children: [
					l && /* @__PURE__ */ h("span", {
						className: mn.icon,
						"aria-hidden": "true",
						children: typeof l == "string" ? /* @__PURE__ */ h("span", {
							className: "material-symbols-rounded",
							children: l
						}) : l
					}),
					/* @__PURE__ */ h("span", {
						className: mn.label,
						children: n
					}),
					u && /* @__PURE__ */ h("span", {
						className: mn.action,
						children: u
					})
				]
			}),
			/* @__PURE__ */ h("span", {
				className: mn.value,
				children: m ? /* @__PURE__ */ h(pn, {
					width: "60%",
					className: mn.skeleton
				}) : r
			}),
			C && !m && /* @__PURE__ */ g("span", {
				className: [mn.delta, gn[x]].join(" "),
				children: [
					/* @__PURE__ */ h("span", {
						className: `material-symbols-rounded ${mn.trendIcon}`,
						"aria-hidden": "true",
						children: hn[b]
					}),
					/* @__PURE__ */ g("span", {
						className: mn.visuallyHidden,
						children: [S, ": "]
					}),
					i
				]
			}),
			c && (m ? /* @__PURE__ */ h(pn, { width: "80%" }) : /* @__PURE__ */ h("span", {
				className: mn.supporting,
				children: c
			})),
			v && /* @__PURE__ */ h("div", {
				className: mn.content,
				children: v
			})
		]
	});
}), yn = {
	rail: "pgm-rail-bvns5-",
	section: "pgm-section-9BctHN",
	sectionLabel: "pgm-sectionLabel-1jsZ5a",
	item: "pgm-item-XEXI9L",
	active: "pgm-active-U3hSUu",
	icon: "pgm-icon--hpb6P",
	label: "pgm-label-zCKyAC"
}, bn = ({ children: e, ...t }) => /* @__PURE__ */ h("a", {
	...t,
	children: e
}), xn = i(function(t, n) {
	let { label: r, sections: i, onNavigate: a, renderLink: o = bn, className: s, ...l } = t, u = c();
	return /* @__PURE__ */ h("nav", {
		...l,
		ref: n,
		"aria-label": r,
		className: [yn.rail, s].filter(Boolean).join(" "),
		children: i.filter((e) => e.items.length > 0).map((t) => {
			let n = `${u}-${t.key}`;
			return /* @__PURE__ */ g("div", {
				role: "group",
				"aria-labelledby": n,
				className: yn.section,
				children: [/* @__PURE__ */ h("span", {
					id: n,
					className: yn.sectionLabel,
					children: t.label
				}), t.items.map((t) => /* @__PURE__ */ h(e, { children: o({
					href: t.href,
					className: [yn.item, t.active ? yn.active : void 0].filter(Boolean).join(" "),
					"aria-current": t.active ? "page" : void 0,
					onClick: a ? () => a() : void 0,
					children: /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${yn.icon}`,
						children: t.icon
					}), /* @__PURE__ */ h("span", {
						className: yn.label,
						children: t.label
					})] })
				}) }, t.key))]
			}, t.key);
		})
	});
}), Sn = i(function({ selected: e, onChange: t, ...n }, r) {
	return /* @__PURE__ */ h(ke, {
		...n,
		ref: r,
		variant: "filter",
		selected: e,
		onSelectedChange: t
	});
});
// src/components/Progress/clamp.ts
function Cn(e) {
	return Number.isNaN(e) ? 0 : Math.min(100, Math.max(0, e));
}
var wn = {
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
}, Tn = 4, En = 4, Dn = i(function(e, t) {
	let { value: n, label: r, size: i = 40, className: a, style: o, ...s } = e, c = typeof n == "number", l = c ? Cn(n) : void 0, u = (i - Tn) / 2, d = 100 / (2 * Math.PI * u), f = Tn * d, p = En * d, m = c ? Math.max(l - f, 0) : 0, _ = l + p + f / 2, v = c ? Math.max(100 - l - 2 * p - f, 0) : 0;
	return /* @__PURE__ */ h("div", {
		"aria-label": r,
		...s,
		ref: t,
		role: "progressbar",
		"aria-valuemin": c ? 0 : void 0,
		"aria-valuemax": c ? 100 : void 0,
		"aria-valuenow": l,
		className: [
			wn.circular,
			c ? wn.determinate : wn.indeterminate,
			a
		].filter(Boolean).join(" "),
		style: {
			...o,
			"--_size": `${i}px`
		},
		children: /* @__PURE__ */ g("svg", {
			viewBox: `0 0 ${i} ${i}`,
			"aria-hidden": "true",
			focusable: "false",
			children: [
				c && l === 0 && /* @__PURE__ */ h("circle", {
					className: wn.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				}),
				c && l > 0 && l < 100 && v > 0 && /* @__PURE__ */ h("circle", {
					className: wn.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: `${v} 100`,
					strokeDashoffset: -_
				}),
				c && l > 0 && /* @__PURE__ */ h("circle", {
					className: wn.arc,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: l === 100 ? "100 0" : `${m} 100`,
					strokeDashoffset: l === 100 ? 0 : -f / 2
				}),
				!c && /* @__PURE__ */ h("circle", {
					className: `${wn.arc} ${wn.spinner}`,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				})
			]
		})
	});
}), On = i(function(e, t) {
	let { value: n, label: r, className: i, style: a, ...o } = e, s = typeof n == "number", c = s ? Cn(n) : void 0;
	return /* @__PURE__ */ h("div", {
		"aria-label": r,
		...o,
		ref: t,
		role: "progressbar",
		"aria-valuemin": s ? 0 : void 0,
		"aria-valuemax": s ? 100 : void 0,
		"aria-valuenow": c,
		className: [
			wn.linear,
			s ? wn.determinate : wn.indeterminate,
			i
		].filter(Boolean).join(" "),
		style: {
			...a,
			...s ? {
				"--_value": `${c}%`,
				"--_track-start": c > 0 ? `calc(${c}% + 4px)` : "0px"
			} : {}
		},
		children: s ? /* @__PURE__ */ g(m, { children: [
			c > 0 && /* @__PURE__ */ h("span", { className: wn.bar }),
			c < 100 && /* @__PURE__ */ h("span", { className: wn.track }),
			c < 100 && /* @__PURE__ */ h("span", { className: wn.stop })
		] }) : /* @__PURE__ */ g(m, { children: [
			/* @__PURE__ */ h("span", { className: wn.track }),
			/* @__PURE__ */ h("span", { className: `${wn.bar} ${wn.primaryBar}` }),
			/* @__PURE__ */ h("span", { className: `${wn.bar} ${wn.secondaryBar}` })
		] })
	});
}), kn = {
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
}, An = i(function(e, t) {
	let { id: n, label: r, error: i = !1, disabled: a, className: o, style: s, ...c } = e, l = Te(n);
	return /* @__PURE__ */ g("label", {
		htmlFor: l,
		style: s,
		className: [
			kn.root,
			i ? kn.error : void 0,
			a ? kn.disabled : void 0,
			o
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ h("span", {
			className: kn.control,
			children: /* @__PURE__ */ h("input", {
				...c,
				ref: t,
				id: l,
				type: "radio",
				disabled: a,
				className: kn.input
			})
		}), r && /* @__PURE__ */ h("span", {
			className: kn.label,
			children: r
		})]
	});
}), jn = i(function(e, t) {
	let { id: n, label: r, name: i, options: a, value: o, defaultValue: s, onChange: c, onValueChange: l, onBlur: u, orientation: d = "vertical", disabled: f, required: p, error: m, supportingText: _, className: v, ...y } = e, b = Te(n), x = typeof m == "string" && m ? m : _, S = x ? `${b}-supporting` : void 0, C = !!m;
	return /* @__PURE__ */ g("fieldset", {
		...y,
		id: b,
		disabled: f,
		"aria-describedby": S,
		"aria-invalid": C || void 0,
		className: [
			kn.group,
			C ? kn.groupError : void 0,
			v
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ g("legend", {
				className: kn.legend,
				children: [r, p && /* @__PURE__ */ h("span", {
					"aria-hidden": "true",
					children: " *"
				})]
			}),
			/* @__PURE__ */ h("div", {
				className: [kn.options, d === "horizontal" ? kn.horizontal : void 0].filter(Boolean).join(" "),
				children: a.map((e) => /* @__PURE__ */ h(An, {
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
			x && /* @__PURE__ */ h("div", {
				id: S,
				className: kn.supporting,
				children: x
			})
		]
	});
}), Mn = /* @__PURE__ */ new Set([
	"date",
	"time",
	"datetime-local",
	"month",
	"week"
]), Nn = i(function(e, t) {
	let { id: n, label: r, supportingText: i, error: o, leadingIcon: s, trailingIcon: c, trailing: u, prefix: p, suffix: m, multiline: g = !1, rows: _ = 3, maxRows: v, density: y, className: b, style: x, placeholder: S, maxLength: C, value: w, defaultValue: T, onChange: E, disabled: D, required: O, type: k = "text", renderInput: ee, ...j } = e, M = Te(n), N = d(null), [te, P] = f(() => String(w ?? T ?? "").length), ne = w === void 0 ? te : String(w).length, re = a(() => {
		let e = N.current;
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
	l(() => {
		re(), w === void 0 && N.current && P(N.current.value.length);
	}, [re, w]);
	let ie = (e) => {
		P(e.target.value.length), re(), E?.(e);
	}, ae = C === void 0 ? void 0 : `${ne}/${C}`;
	return /* @__PURE__ */ h(Ae, {
		id: M,
		label: r,
		required: O,
		disabled: D,
		error: o,
		supportingText: i,
		leadingIcon: s,
		trailingIcon: c,
		trailing: u,
		prefix: p,
		suffix: m,
		placeholder: S,
		multiline: g,
		floating: Mn.has(k),
		counter: ae,
		density: y,
		className: b,
		style: x,
		children: (e) => {
			let n = {
				...j,
				...e,
				ref: A(t, N),
				value: w,
				defaultValue: T,
				maxLength: C,
				disabled: D,
				required: O,
				onChange: ie
			};
			return g ? /* @__PURE__ */ h("textarea", {
				...n,
				rows: _
			}) : ee ? ee({
				...n,
				type: k
			}) : /* @__PURE__ */ h("input", {
				...n,
				type: k
			});
		}
	});
}), Pn = {
	range: "pgm-range-tOmTCM",
	legend: "pgm-legend-k0NhGC",
	fields: "pgm-fields-Em1OYC",
	field: "pgm-field-4gCHCc",
	helper: "pgm-helper-FEiV20",
	invalid: "pgm-invalid-vYyPXz"
}, Fn = "pt-BR";
function In(e, t, n) {
	if (e === null || !Number.isFinite(e)) return "";
	let r = t === "integer" ? 0 : t === "currency" ? 2 : n;
	return new Intl.NumberFormat(Fn, {
		minimumFractionDigits: t === "number" ? 0 : r,
		maximumFractionDigits: r
	}).format(e);
}
function Ln(e, t, n) {
	if (t === "currency") {
		let t = e.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
		return t ? In(Number(t) / 100, "currency", 2) : "";
	}
	if (t === "integer") {
		let t = e.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
		return t ? In(Number(t), "integer", 0) : "";
	}
	let [r, ...i] = e.replace(/[^\d,]/g, "").split(","), a = r.replace(/^0+(?=\d)/, "").slice(0, 15), o = a ? new Intl.NumberFormat(Fn).format(Number(a)) : i.length ? "0" : "";
	return !i.length || n === 0 ? o : `${o},${i.join("").slice(0, n)}`;
}
function Rn(e, t) {
	if (!e) return null;
	let n = e.replace(/\./g, "").replace(",", "."), r = Number(n);
	return Number.isFinite(r) ? t === "integer" ? Math.trunc(r) : r : null;
}
var zn = i(function(e, t) {
	let { id: n, label: r, value: i, onChange: a, format: o = "number", decimals: c = 2, fromLabel: l = `${r} de`, toLabel: u = "até", fromPlaceholder: p, toPlaceholder: m, min: _, max: v, required: y, disabled: b, error: x, supportingText: S, invalidText: C = "O valor inicial é maior que o final", outOfBoundsText: w, density: T, fromInputProps: E, toInputProps: D, onBlur: O, className: k, style: ee, ...A } = e, j = Te(n), M = d(i), [N, te] = f(() => In(i.from, o, c)), [P, ne] = f(() => In(i.to, o, c));
	s(() => {
		(i.from !== M.current.from || i.to !== M.current.to) && (M.current = i, te(In(i.from, o, c)), ne(In(i.to, o, c)));
	}, [
		i.from,
		i.to,
		o,
		c
	]);
	let re = (e) => {
		(e.from !== M.current.from || e.to !== M.current.to) && (M.current = e, a(e));
	}, ie = (e) => (t) => {
		let n = Ln(t.target.value, o, c);
		e === "from" ? te(n) : ne(n), re({
			...M.current,
			[e]: Rn(n, o)
		});
	}, ae = (e) => (t) => {
		let n = M.current[e], r = In(n, o, c);
		e === "from" ? te(r) : ne(r), (e === "from" ? E : D)?.onBlur?.(t), O?.(t);
	}, oe = i.from !== null && i.to !== null && i.from > i.to, se = (e) => e !== null && (_ !== void 0 && e < _ || v !== void 0 && e > v), ce = se(i.from) || se(i.to), F = w ?? (_ !== void 0 && v !== void 0 ? `Use valores entre ${In(_, o, c)} e ${In(v, o, c)}` : _ === void 0 ? `Use valores até ${In(v ?? 0, o, c)}` : `Use valores a partir de ${In(_, o, c)}`), le = typeof x == "string" && x ? x : oe ? C : ce ? F : void 0, I = !!x || oe || ce, ue = le ?? S, L = o === "currency" ? "R$" : void 0, R = (e) => e ?? (o === "currency" ? "0,00" : void 0);
	return /* @__PURE__ */ g("fieldset", {
		...A,
		id: j,
		disabled: b,
		"aria-describedby": ue ? `${j}-helper` : void 0,
		"aria-invalid": I || void 0,
		className: [
			Pn.range,
			I ? Pn.invalid : void 0,
			k
		].filter(Boolean).join(" "),
		style: ee,
		children: [
			/* @__PURE__ */ h("legend", {
				className: Pn.legend,
				children: r
			}),
			/* @__PURE__ */ g("div", {
				className: Pn.fields,
				children: [/* @__PURE__ */ h(Nn, {
					...E,
					ref: t,
					id: `${j}-from`,
					label: l,
					inputMode: o === "integer" ? "numeric" : "decimal",
					autoComplete: "off",
					prefix: L,
					placeholder: R(p),
					value: N,
					required: y,
					disabled: b,
					density: T,
					error: I,
					className: Pn.field,
					onChange: ie("from"),
					onBlur: ae("from")
				}), /* @__PURE__ */ h(Nn, {
					...D,
					id: `${j}-to`,
					label: u,
					inputMode: o === "integer" ? "numeric" : "decimal",
					autoComplete: "off",
					prefix: L,
					placeholder: R(m),
					value: P,
					required: y,
					disabled: b,
					density: T,
					error: I,
					className: Pn.field,
					onChange: ie("to"),
					onBlur: ae("to")
				})]
			}),
			ue && /* @__PURE__ */ h("div", {
				id: `${j}-helper`,
				className: Pn.helper,
				role: le ? "alert" : void 0,
				children: ue
			})
		]
	});
}), Bn = {
	anchor: "pgm-anchor-CMZ5--",
	surface: "pgm-surface-WoQWso",
	actions: "pgm-actions-HQnnGx",
	title: "pgm-title-isMWIx",
	text: "pgm-text-RXFeJw"
}, Vn = 150, Hn = i(function(e, n) {
	let { children: r, text: i, title: a, actions: o, persistent: c = !!o, placement: l = "bottom-start", open: p, onOpenChange: m, label: _, surfaceClassName: v, className: y, onMouseEnter: b, onMouseLeave: x, onFocus: S, onBlur: C, onKeyDown: w, ...T } = e, E = Te(), D = d(null), O = d(), [k, ee] = f(!1), j = p ?? k, M = u(() => A(D, n), [n]), N = (e) => {
		clearTimeout(O.current), e !== j && (p === void 0 && ee(e), m?.(e));
	};
	s(() => () => clearTimeout(O.current), []);
	let te = r.props, P = c ? t(r, {
		"aria-expanded": j,
		"aria-haspopup": "dialog",
		"aria-controls": j ? E : void 0,
		onClick: (e) => {
			te.onClick?.(e), e.defaultPrevented || N(!j);
		}
	}) : t(r, { "aria-describedby": [te["aria-describedby"], j ? E : void 0].filter(Boolean).join(" ") || void 0 }), ne = c ? {} : {
		onMouseEnter: (e) => {
			b?.(e), N(!0);
		},
		onMouseLeave: (e) => {
			x?.(e), clearTimeout(O.current), O.current = setTimeout(() => N(!1), Vn);
		},
		onFocus: (e) => {
			S?.(e), N(!0);
		}
	};
	return /* @__PURE__ */ g("span", {
		...T,
		...ne,
		ref: M,
		className: [Bn.anchor, y].filter(Boolean).join(" "),
		onBlur: (e) => {
			C?.(e), !c && !e.currentTarget.contains(e.relatedTarget) && N(!1);
		},
		onKeyDown: (e) => {
			w?.(e), e.key === "Escape" && j && (e.stopPropagation(), N(!1), c && D.current?.querySelector("[aria-haspopup]")?.focus());
		},
		children: [P, j && /* @__PURE__ */ h(Un, {
			id: E,
			anchor: D,
			placement: l,
			persistent: c,
			title: a,
			text: i,
			actions: o,
			label: _,
			className: v,
			onOutside: () => N(!1),
			onEnter: () => clearTimeout(O.current)
		})]
	});
});
function Un({ id: e, anchor: t, placement: n, persistent: r, title: i, text: a, actions: o, label: s, className: c, onOutside: l, onEnter: u }) {
	let { ref: d } = ut({
		open: !0,
		anchor: t,
		placement: n,
		onOutside: l,
		offset: 4
	}), f = `${e}-title`;
	return /* @__PURE__ */ g("div", {
		ref: d,
		id: e,
		role: r ? "dialog" : "tooltip",
		"aria-labelledby": r && i ? f : void 0,
		"aria-label": r && !i ? s : void 0,
		className: [
			st.popover,
			Bn.surface,
			c
		].filter(Boolean).join(" "),
		onMouseEnter: u,
		children: [
			i && /* @__PURE__ */ h("span", {
				id: f,
				className: Bn.title,
				children: i
			}),
			/* @__PURE__ */ h("span", {
				className: Bn.text,
				children: a
			}),
			o && /* @__PURE__ */ h("span", {
				className: Bn.actions,
				children: o
			})
		]
	});
}
var Z = {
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
}, Wn = /* @__PURE__ */ h("span", {
	className: "material-symbols-rounded",
	children: "search"
});
function Gn(e, t) {
	let { label: n, value: r, onChange: i, onSubmit: a, suggestions: o, onSuggestionSelect: c, placeholder: l, name: p, disabled: m = !1, autoFocus: _, loading: v = !1, loadingText: y = "Buscando…", emptyText: b, suggestionsLabel: x = "Sugestões", supportingText: S, leading: C = Wn, trailing: w, clearLabel: T = "Limpar busca", size: E = "medium", fullWidth: D = !1, inputProps: k, id: ee, className: j, onBlur: M, ...N } = e, te = Te(ee), P = d(null), ne = d(null), re = u(() => A(ne, t), [t]), [ie, ae] = f(!1), [oe, se] = f(!1), [ce, F] = f(-1), le = o ?? [], I = le.map((e, t) => e.disabled ? -1 : t).filter((e) => e >= 0), ue = !!b && !v && r.trim() !== "" && o !== void 0 && le.length === 0, L = o !== void 0 && (le.length > 0 || v || ue), R = ie && !oe && !m && L, z = `${te}-list`, de = `${te}-helper`, fe = (e) => `${te}-option-${e}`;
	s(() => F(-1), [o]);
	let pe = () => {
		se(!0), F(-1);
	}, me = (e) => {
		e.disabled || (c?.(e), pe());
	}, B = (e) => {
		if (!I.length) return;
		let t = I.indexOf(ce), n = t === -1 ? e === 1 ? 0 : I.length - 1 : (t + e + I.length) % I.length;
		F(I[n]);
	}, he = (e) => {
		if (k?.onKeyDown?.(e), !e.defaultPrevented) {
			if (e.key === "ArrowDown" || e.key === "ArrowUp") {
				if (e.preventDefault(), !R) {
					se(!1);
					return;
				}
				B(e.key === "ArrowDown" ? 1 : -1);
			} else if (e.key === "Enter") {
				if (e.nativeEvent.isComposing) return;
				e.preventDefault(), R && ce >= 0 && le[ce] ? me(le[ce]) : (a?.(r), pe());
			} else e.key === "Escape" ? R ? (e.preventDefault(), e.stopPropagation(), pe()) : r && (e.preventDefault(), e.stopPropagation(), i("")) : e.key === "Tab" && pe();
		}
	};
	return /* @__PURE__ */ g("div", {
		...N,
		role: "search",
		className: [
			Z.search,
			E === "small" ? Z.small : void 0,
			D ? Z.fullWidth : void 0,
			m ? Z.disabled : void 0,
			j
		].filter(Boolean).join(" "),
		onBlur: (e) => {
			M?.(e), e.currentTarget.contains(e.relatedTarget) || (ae(!1), F(-1));
		},
		children: [
			/* @__PURE__ */ g("div", {
				ref: P,
				className: [Z.bar, R ? Z.open : void 0].filter(Boolean).join(" "),
				onClick: () => ne.current?.focus(),
				children: [
					C && /* @__PURE__ */ h("span", {
						className: Z.leading,
						"aria-hidden": "true",
						children: C
					}),
					/* @__PURE__ */ h("input", {
						...k,
						ref: re,
						id: te,
						type: "search",
						role: "combobox",
						name: p,
						value: r,
						placeholder: l,
						disabled: m,
						autoFocus: _,
						autoComplete: "off",
						enterKeyHint: "search",
						"aria-label": n,
						"aria-autocomplete": o === void 0 ? void 0 : "list",
						"aria-expanded": o === void 0 ? void 0 : R,
						"aria-controls": R ? z : void 0,
						"aria-activedescendant": R && ce >= 0 ? fe(ce) : void 0,
						"aria-describedby": [k?.["aria-describedby"], S ? de : void 0].filter(Boolean).join(" ") || void 0,
						className: [Z.input, k?.className].filter(Boolean).join(" "),
						onChange: (e) => {
							se(!1), i(e.target.value);
						},
						onFocus: (e) => {
							k?.onFocus?.(e), ae(!0), se(!1);
						},
						onKeyDown: he
					}),
					r && !m && /* @__PURE__ */ h(O, {
						size: "small",
						label: T,
						icon: /* @__PURE__ */ h("span", {
							className: "material-symbols-rounded",
							children: "close"
						}),
						onClick: (e) => {
							e.stopPropagation(), i(""), se(!1), ne.current?.focus();
						}
					}),
					w && /* @__PURE__ */ h("span", {
						className: Z.trailing,
						onClick: (e) => e.stopPropagation(),
						children: w
					})
				]
			}),
			R && /* @__PURE__ */ g(Kn, {
				anchor: P,
				onOutside: pe,
				children: [
					v && /* @__PURE__ */ h(On, {
						className: Z.progress,
						label: y
					}),
					le.length > 0 && /* @__PURE__ */ h("ul", {
						id: z,
						role: "listbox",
						"aria-label": x,
						className: Z.listbox,
						children: le.map((e, t) => /* @__PURE__ */ g("li", {
							id: fe(t),
							role: "option",
							"aria-selected": t === ce,
							"aria-disabled": e.disabled || void 0,
							className: [Z.option, t === ce ? Z.active : void 0].filter(Boolean).join(" "),
							onMouseDown: (e) => e.preventDefault(),
							onMouseMove: () => !e.disabled && t !== ce && F(t),
							onClick: () => me(e),
							children: [
								e.leading && /* @__PURE__ */ h("span", {
									className: Z.optionLeading,
									children: e.leading
								}),
								/* @__PURE__ */ g("span", {
									className: Z.optionText,
									children: [/* @__PURE__ */ h("span", {
										className: Z.optionLabel,
										children: e.label
									}), e.supportingText && /* @__PURE__ */ h("span", {
										className: Z.optionSupporting,
										children: e.supportingText
									})]
								}),
								e.trailing && /* @__PURE__ */ h("span", {
									className: Z.optionTrailing,
									children: e.trailing
								})
							]
						}, e.key))
					}),
					v && le.length === 0 && /* @__PURE__ */ h("div", {
						className: Z.status,
						role: "status",
						children: y
					}),
					ue && /* @__PURE__ */ h("div", {
						className: Z.status,
						role: "status",
						children: b
					})
				]
			}),
			S && /* @__PURE__ */ h("div", {
				id: de,
				className: Z.helper,
				children: S
			})
		]
	});
}
function Kn({ anchor: e, onOutside: t, children: n }) {
	let { ref: r } = ut({
		open: !0,
		anchor: e,
		onOutside: t,
		offset: 0,
		matchWidth: "exact"
	});
	return /* @__PURE__ */ h("div", {
		ref: r,
		className: `${st.popover} ${Z.panel}`,
		onMouseDown: (e) => e.preventDefault(),
		children: n
	});
}
var qn = i(Gn), Jn = {
	group: "pgm-group-DDiQ4f",
	segment: "pgm-segment-z7WWtt",
	selected: "pgm-selected-iv6Cfo",
	label: "pgm-label-Zmq0-3",
	icon: "pgm-icon-Zq9ocw"
}, Yn = i(function(e, t) {
	let { options: n, label: r, density: i, disabled: a = !1, className: o, multiple: s, value: c, onChange: l, onKeyDown: f, ...p } = e, m = d(null), _ = u(() => A(m, t), [t]), v = e.multiple ? e.value : e.value === null ? [] : [e.value], y = (e) => v.includes(e), b = e.multiple ? void 0 : (n.find((e) => y(e.value) && !e.disabled) ?? n.find((e) => !e.disabled))?.value, x = (t) => {
		if (!(a || t.disabled)) {
			if (e.multiple) {
				let r = y(t.value) ? e.value.filter((e) => e !== t.value) : n.filter((n) => n.value === t.value || e.value.includes(n.value)).map((e) => e.value);
				e.onChange(r);
			} else y(t.value) || e.onChange(t.value);
		}
	}, S = (t) => {
		if (e.multiple) return;
		let r = Yt(Array.from(m.current?.querySelectorAll("[role=\"radio\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, t.key);
		if (r) {
			t.preventDefault();
			let e = n.find((e) => e.value === r.dataset.value);
			e && x(e);
		}
	};
	return /* @__PURE__ */ h("div", {
		...p,
		ref: _,
		role: e.multiple ? "group" : "radiogroup",
		"aria-label": r,
		"aria-disabled": a || void 0,
		"data-pgm-density": i,
		className: [Jn.group, o].filter(Boolean).join(" "),
		onKeyDown: (e) => {
			f?.(e), e.defaultPrevented || S(e);
		},
		children: n.map((t) => {
			let n = y(t.value), r = a || t.disabled, i = n ? "check" : t.icon;
			return /* @__PURE__ */ g("button", {
				type: "button",
				"data-value": t.value,
				role: e.multiple ? void 0 : "radio",
				"aria-checked": e.multiple ? void 0 : n,
				"aria-pressed": e.multiple ? n : void 0,
				"aria-label": t.ariaLabel,
				"aria-disabled": r || void 0,
				tabIndex: e.multiple ? void 0 : t.value === b ? 0 : -1,
				className: [Jn.segment, n ? Jn.selected : void 0].filter(Boolean).join(" "),
				onClick: () => x(t),
				children: [i && /* @__PURE__ */ h("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Jn.icon}`,
					children: i
				}), t.label && /* @__PURE__ */ h("span", {
					className: Jn.label,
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
function Xn(e) {
	return typeof e == "object" && !!e && Array.isArray(e.options);
}
var Zn = (e) => typeof e == "object" && e && "label" in e ? String(e.label) : String(e), Qn = (e) => typeof e == "object" && e && "value" in e ? String(e.value) : String(e), $n = (e) => /* @__PURE__ */ h("span", {
	className: "material-symbols-rounded",
	children: e
}), er = (e) => `Criar "${e}"`;
function tr(e, t) {
	let { label: n, options: r = [], getOptionLabel: i = Zn, getOptionValue: a = Qn, getOptionDescription: o, isOptionDisabled: c, searchable: l = !1, loadOptions: p, minQueryLength: _ = 0, debounce: v = 300, clearable: y = !1, placeholder: b, id: x, name: S, required: C, disabled: w = !1, error: T, supportingText: E, leadingIcon: D, density: k, className: ee, noOptionsText: j = "Nenhuma opção encontrada", loadingText: M = "Carregando opções", minQueryText: N, clearLabel: te = "Limpar seleção", creatable: P = !1, onCreateOption: ne, formatCreateLabel: re = er, optionActions: ie, optionActionsLabel: ae, optionActionsHint: oe = "Seta para a direita abre as ações da opção", onBlur: se, style: ce, multiple: F, value: le, onChange: I, ...ue } = e, L = Te(x), R = `${L}-listbox`, z = l || !!p || P, de = ae ?? ((e) => `Ações de ${i(e)}`), fe = e.multiple ? e.value : e.value === null ? [] : [e.value], pe = new Set(fe.map(a)), me = fe.length > 0, B = d(null), he = d(null), ge = d(null), [V, _e] = f(!1), [H, U] = f(null), [W, G] = f(-1), [ve, ye] = f([]), [K, be] = f(!1), [xe, Se] = f(!1), [Ce, we] = f(null), Ee = d(null), De = d(null), q = d(!1), Oe = d(0), J = d(e);
	J.current = e;
	let je = H ?? "", Me = !!p && je.length < _;
	s(() => {
		if (!p || !V) return;
		if (Me) {
			ye([]), be(!1);
			return;
		}
		let e = ++Oe.current;
		be(!0);
		let t = setTimeout(() => {
			p(je).then((t) => {
				e === Oe.current && ye(t);
			}).catch(() => {
				e === Oe.current && ye([]);
			}).finally(() => {
				e === Oe.current && be(!1);
			});
		}, je ? v : 0);
		return () => clearTimeout(t);
	}, [
		p,
		V,
		je,
		Me,
		v
	]);
	let Ne = p ? ve : r, { rows: Pe, flat: Fe } = u(() => {
		let e = (l || P) && !p && je ? qt(je) : "", t = (t) => !e || qt(i(t)).includes(e), n = [], r = [];
		return Ne.forEach((e, i) => {
			if (Xn(e)) {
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
		l,
		P,
		p,
		je,
		i
	]), Ie = je.trim(), Le = P && !!ne && Ie.length > 0 && !K && !xe && !Fe.some((e) => qt(i(e)) === qt(Ie)), Re = Le ? Fe.length : -1, ze = Fe.length + +!!Le, Be = (e) => e === Re || e >= 0 && e < Fe.length && !c?.(Fe[e]), Ve = () => {
		for (let e = 0; e < ze; e += 1) if (Be(e)) return e;
		return -1;
	}, He = () => {
		for (let e = ze - 1; e >= 0; --e) if (Be(e)) return e;
		return -1;
	}, Ue = (e, t) => {
		for (let n = 1; n <= ze; n += 1) {
			let r = (e + t * n + ze) % ze;
			if (Be(r)) return r;
		}
		return -1;
	};
	s(() => {
		V && W >= ze && G(Ve());
	}, [ze, V]), s(() => {
		if (!V || W < 0) return;
		let e = document.getElementById(`${L}-option-${W}`);
		typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "nearest" });
	}, [
		W,
		V,
		L
	]);
	let We = () => {
		_e(!1), G(-1), U(null), we(null);
	}, { ref: Ge } = ut({
		open: V,
		anchor: he,
		matchWidth: !0,
		onOutside: (e) => {
			De.current?.contains(e.target) || We();
		}
	}), Ke = (e) => {
		if (w || V) return;
		_e(!0);
		let t = Fe.findIndex((e) => pe.has(a(e)));
		G(e === "last" ? He() : t >= 0 && Be(t) ? t : Ve());
	}, qe = (e) => {
		if (c?.(e)) return;
		let t = J.current, n = a(e);
		if (t.multiple) {
			let r = t.value.some((e) => a(e) === n) ? t.value.filter((e) => a(e) !== n) : [...t.value, e];
			t.onChange(r), z && U(null);
		} else t.onChange(e), We();
	}, Je = () => {
		if (!Le || !ne) return;
		let e = ne(Ie), t = (e) => {
			Se(!1), U(null), e != null && qe(e);
		};
		e && typeof e.then == "function" ? (Se(!0), e.then(t, () => Se(!1))) : t(e);
	}, Ye = (e) => {
		e === Re ? Je() : e >= 0 && e < Fe.length && qe(Fe[e]);
	}, Xe = (e) => ie && e >= 0 && e < Fe.length ? ie(Fe[e]) : [], Ze = (e) => {
		Xe(e).length && (Ee.current = document.getElementById(`${L}-option-${e}-actions`) ?? document.getElementById(`${L}-option-${e}`), q.current = !1, G(e), we(e));
	}, Qe = () => {
		we(null), q.current && We(), q.current = !1, B.current?.focus();
	}, $e = (t) => {
		e.multiple && (e.onChange(e.value.filter((e) => a(e) !== a(t))), B.current?.focus());
	}, et = () => {
		e.multiple ? e.onChange([]) : e.onChange(null), U(null), B.current?.focus();
	}, Y = (t) => {
		let n = t.key;
		if (n === "ArrowDown" || n === "ArrowUp") t.preventDefault(), V ? G((e) => Ue(e < 0 ? n === "ArrowDown" ? -1 : 0 : e, n === "ArrowDown" ? 1 : -1)) : Ke(n === "ArrowUp" ? "last" : "first");
		else if ((n === "Home" || n === "End") && V && !z) t.preventDefault(), G(n === "Home" ? Ve() : He());
		else if (n === "Enter" || n === " " && !z) V && W >= 0 ? (t.preventDefault(), Ye(W)) : !V && !z && (t.preventDefault(), Ke());
		else if (n === "ArrowRight" && V && W >= 0 && Xe(W).length > 0 && (!z || t.target.selectionStart === t.target.value.length)) t.preventDefault(), Ze(W);
		else if (n === "Escape") V && (t.preventDefault(), t.stopPropagation(), We());
		else if (n === "Tab") V && We();
		else if (n === "Backspace" && e.multiple && z && !je && e.value.length) $e(e.value[e.value.length - 1]);
		else if (!z && n.length === 1 && /\S/.test(n) && !t.ctrlKey && !t.metaKey && !t.altKey) {
			let e = qt(n), t = W < 0 ? -1 : W;
			for (let n = 1; n <= Fe.length; n += 1) {
				let r = (t + n) % Fe.length;
				if (Be(r) && qt(i(Fe[r])).startsWith(e)) {
					V || _e(!0), G(r);
					break;
				}
			}
		}
	}, tt = !e.multiple && e.value !== null ? i(e.value) : "", nt = e.multiple ? e.maxChips === void 0 ? e.value : e.value.slice(0, e.maxChips) : [], rt = e.multiple ? e.value.length - nt.length : 0, it = V && W >= 0 ? `${L}-option-${W}` : void 0, at = e.multiple && (nt.length > 0 || rt > 0) && /* @__PURE__ */ g(m, { children: [nt.map((e) => /* @__PURE__ */ h(ke, {
		variant: "input",
		disabled: w,
		tabIndex: -1,
		onRemove: () => $e(e),
		removeLabel: `Remover ${i(e)}`,
		className: Q.chip,
		children: i(e)
	}, a(e))), rt > 0 && /* @__PURE__ */ g("span", {
		className: Q.more,
		children: ["+", rt]
	})] }), ot = (t, n) => {
		let r = pe.has(a(t)), s = !!c?.(t), l = o?.(t), u = ie ? ie(t) : [];
		return /* @__PURE__ */ g("div", {
			id: `${L}-option-${n}`,
			role: "option",
			"aria-selected": r,
			"aria-disabled": s || void 0,
			"aria-describedby": u.length ? `${L}-actions-hint` : void 0,
			className: [
				Q.option,
				n === W ? Q.active : void 0,
				r ? Q.selected : void 0
			].filter(Boolean).join(" "),
			onMouseDown: (e) => e.preventDefault(),
			onMouseMove: () => {
				!s && n !== W && G(n);
			},
			onClick: () => qe(t),
			children: [
				e.multiple && /* @__PURE__ */ h("span", {
					"aria-hidden": "true",
					className: [Q.box, r ? Q.boxOn : void 0].filter(Boolean).join(" ")
				}),
				/* @__PURE__ */ g("span", {
					className: Q.optionText,
					children: [/* @__PURE__ */ h("span", {
						className: Q.optionLabel,
						children: i(t)
					}), l && /* @__PURE__ */ h("span", {
						className: Q.optionDescription,
						children: l
					})]
				}),
				u.length > 0 && /* @__PURE__ */ h("span", {
					id: `${L}-option-${n}-actions`,
					"aria-hidden": "true",
					title: de(t),
					className: [Q.optionActions, Ce === n ? Q.optionActionsOpen : void 0].filter(Boolean).join(" "),
					onMouseDown: (e) => e.preventDefault(),
					onClick: (e) => {
						e.stopPropagation(), Ce === n ? Qe() : Ze(n);
					},
					children: /* @__PURE__ */ h("span", {
						className: "material-symbols-rounded",
						children: "more_vert"
					})
				})
			]
		}, `${a(t)}-${n}`);
	}, ct = Ce !== null && Ce < Fe.length ? Fe[Ce] : null, lt = K ? M : Me ? N ?? `Digite pelo menos ${_} caracteres` : Fe.length === 0 && !Le ? j : null;
	return /* @__PURE__ */ g(m, { children: [
		/* @__PURE__ */ h(Ae, {
			id: L,
			label: n,
			required: C,
			disabled: w,
			error: T,
			supportingText: E,
			leadingIcon: D,
			placeholder: b,
			floating: me || V || !!je || e.multiple && me,
			focused: V,
			density: k,
			style: ce,
			className: [
				ee,
				Q.select,
				e.multiple ? Q.multiple : void 0
			].filter(Boolean).join(" "),
			bodyClassName: e.multiple ? Q.body : void 0,
			containerRef: (e) => {
				he.current = e;
			},
			trailing: /* @__PURE__ */ g("span", {
				className: Q.trailing,
				children: [y && me && !w && /* @__PURE__ */ h(O, {
					label: te,
					icon: $n("close"),
					size: "extra-small",
					tabIndex: -1,
					onClick: et
				}), /* @__PURE__ */ h("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Q.arrow} ${V ? Q.arrowOpen : ""}`,
					onMouseDown: (e) => {
						e.preventDefault(), V ? We() : (B.current?.focus(), Ke());
					},
					children: "arrow_drop_down"
				})]
			}),
			children: (n) => z ? /* @__PURE__ */ g(m, { children: [at, /* @__PURE__ */ h("input", {
				...ue,
				...n,
				ref: A(t, B),
				role: "combobox",
				"aria-autocomplete": "list",
				"aria-expanded": V,
				"aria-controls": V ? R : void 0,
				"aria-activedescendant": it,
				autoComplete: "off",
				disabled: w,
				required: C && !me,
				value: H ?? (V ? "" : tt),
				placeholder: me && e.multiple ? "" : n.placeholder,
				className: [n.className, Q.search].join(" "),
				onChange: (e) => {
					U(e.target.value), V || _e(!0), G(0);
				},
				onClick: () => Ke(),
				onKeyDown: Y,
				onBlur: (e) => {
					V || U(null), se?.(e);
				}
			})] }) : /* @__PURE__ */ g(m, { children: [at, /* @__PURE__ */ h("div", {
				...ue,
				id: n.id,
				ref: A(t, B),
				role: "combobox",
				tabIndex: w ? -1 : 0,
				"aria-labelledby": `${L}-label`,
				"aria-describedby": n["aria-describedby"],
				"aria-invalid": n["aria-invalid"],
				"aria-required": C || void 0,
				"aria-disabled": w || void 0,
				"aria-haspopup": "listbox",
				"aria-expanded": V,
				"aria-controls": V ? R : void 0,
				"aria-activedescendant": it,
				className: [n.className, Q.trigger].join(" "),
				onClick: () => V ? We() : Ke(),
				onKeyDown: Y,
				onBlur: se,
				children: tt || (!me && b ? /* @__PURE__ */ h("span", {
					className: Q.placeholder,
					children: b
				}) : null)
			})] })
		}),
		S && (e.multiple ? e.value.map((e) => /* @__PURE__ */ h("input", {
			type: "hidden",
			name: S,
			value: a(e)
		}, a(e))) : /* @__PURE__ */ h("input", {
			type: "hidden",
			name: S,
			value: e.value === null ? "" : a(e.value)
		})),
		V && /* @__PURE__ */ g("div", {
			ref: A(Ge, ge),
			id: R,
			role: "listbox",
			"aria-labelledby": `${L}-label`,
			"aria-multiselectable": e.multiple || void 0,
			"aria-busy": K || void 0,
			className: `${st.popover} ${Q.listbox}`,
			children: [
				K && /* @__PURE__ */ h(On, {
					label: M,
					className: Q.progress
				}),
				Pe.map((e) => e.kind === "group" ? /* @__PURE__ */ g("div", {
					role: "group",
					"aria-labelledby": `${L}-group-${e.key}`,
					className: Q.group,
					children: [/* @__PURE__ */ h("div", {
						id: `${L}-group-${e.key}`,
						role: "presentation",
						className: Q.groupLabel,
						children: e.label
					}), e.options.map(({ option: e, index: t }) => ot(e, t))]
				}, e.key) : ot(e.option, e.index)),
				Le && /* @__PURE__ */ g("div", {
					id: `${L}-option-${Re}`,
					role: "option",
					"aria-selected": !1,
					className: [
						Q.option,
						Q.create,
						Re === W ? Q.active : void 0
					].filter(Boolean).join(" "),
					onMouseDown: (e) => e.preventDefault(),
					onMouseMove: () => {
						Re !== W && G(Re);
					},
					onClick: Je,
					children: [/* @__PURE__ */ h("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${Q.createIcon}`,
						children: "add"
					}), /* @__PURE__ */ h("span", {
						className: Q.optionText,
						children: /* @__PURE__ */ h("span", {
							className: Q.optionLabel,
							children: re(Ie)
						})
					})]
				}),
				xe && /* @__PURE__ */ h(On, {
					label: M,
					className: Q.progress
				}),
				lt && /* @__PURE__ */ h("div", {
					role: "status",
					className: Q.status,
					children: lt
				})
			]
		}),
		V && ie && /* @__PURE__ */ h("span", {
			id: `${L}-actions-hint`,
			hidden: !0,
			children: oe
		}),
		V && ct !== null && /* @__PURE__ */ h(tn, {
			ref: De,
			open: !0,
			anchor: Ee,
			placement: "bottom-end",
			label: de(ct),
			onClose: Qe,
			onKeyDown: (e) => {
				e.key === "ArrowLeft" ? (e.preventDefault(), Qe()) : e.key === "Tab" && (q.current = !0);
			},
			children: ie(ct).map((e) => /* @__PURE__ */ h(an, {
				icon: e.icon,
				destructive: e.destructive,
				disabled: e.disabled,
				onSelect: () => {
					q.current = !0, e.onSelect(ct);
				},
				children: e.label
			}, e.label))
		})
	] });
}
var nr = i(tr), rr = {
	region: "pgm-region-Y66iVb",
	snackbar: "pgm-snackbar-I-JX2X",
	enter: "pgm-enter-6rLKDE",
	message: "pgm-message-Xwrtgt",
	actions: "pgm-actions-Kx-izP",
	action: "pgm-action-juIsxJ",
	close: "pgm-close-A504Kf"
}, ir = /* @__PURE__ */ h("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ h("path", { d: "M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" })
}), ar = i(function(e, t) {
	let { message: n, onClose: r, duration: i, action: a, closeLabel: o, messageKey: c, className: l, ...u } = e, d = i ?? (a ? 8e3 : 4e3);
	return s(() => {
		if (!n || d === Infinity) return;
		let e = window.setTimeout(r, d);
		return () => window.clearTimeout(e);
	}, [
		n,
		c,
		d,
		r
	]), /* @__PURE__ */ h("div", {
		...u,
		ref: t,
		className: [rr.region, l].filter(Boolean).join(" "),
		role: "status",
		"aria-live": "polite",
		children: n && /* @__PURE__ */ g("div", {
			className: rr.snackbar,
			children: [/* @__PURE__ */ h("span", {
				className: rr.message,
				children: n
			}), (a || o) && /* @__PURE__ */ g("span", {
				className: rr.actions,
				children: [a && /* @__PURE__ */ h("button", {
					type: "button",
					className: rr.action,
					onClick: () => {
						a.onClick(), r();
					},
					children: a.label
				}), o && /* @__PURE__ */ h(O, {
					size: "small",
					label: o,
					icon: ir,
					className: rr.close,
					onClick: r
				})]
			})]
		}, c)
	});
}), or = n(null);
function sr({ duration: e, closeLabel: t, children: n }) {
	let [r, i] = f([]), o = d(0), s = r[0], c = a((e) => {
		let t = typeof e == "string" ? { message: e } : e;
		o.current += 1;
		let n = o.current;
		i((e) => [...e, {
			...t,
			id: n
		}]);
	}, []), l = a(() => i((e) => e.slice(1)), []), p = u(() => ({
		show: c,
		dismiss: l
	}), [c, l]);
	return /* @__PURE__ */ g(or.Provider, {
		value: p,
		children: [n, /* @__PURE__ */ h(ar, {
			message: s ? s.message : null,
			messageKey: s?.id,
			action: s?.action,
			duration: s?.duration ?? e,
			closeLabel: s?.closeLabel ?? t,
			onClose: l
		})]
	});
}
function cr() {
	let e = o(or);
	if (!e) throw Error("useSnackbar precisa estar dentro de um SnackbarProvider.");
	return e;
}
var lr = {
	split: "pgm-split-aKEC3H",
	large: "pgm-large-zWF9b0",
	extraLarge: "pgm-extraLarge-f-lkcs",
	leading: "pgm-leading--USMiv",
	trailing: "pgm-trailing-7XMfoB",
	open: "pgm-open-ZCGmpU",
	arrow: "pgm-arrow-q8aas4"
}, ur = {
	"extra-small": void 0,
	small: void 0,
	medium: void 0,
	large: lr.large,
	"extra-large": lr.extraLarge
}, dr = i(function(e, t) {
	let { children: n, menu: r, icon: i, onClick: a, type: o = "button", variant: s = "filled", tone: c = "default", size: l = "small", density: u, disabled: p = !1, menuDisabled: m = !1, menuLabel: _ = "Mais opções", menuPlacement: v = "bottom-end", buttonProps: y, menuButtonProps: b, className: x, ...S } = e, w = d(null), [T, E] = f(!1), D = {
		variant: s,
		tone: c,
		size: l,
		density: u
	};
	return /* @__PURE__ */ g("div", {
		...S,
		ref: t,
		className: [
			lr.split,
			ur[l],
			x
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ h(C, {
				...y,
				...D,
				type: o,
				icon: i,
				disabled: p,
				onClick: a,
				className: lr.leading,
				children: n
			}),
			/* @__PURE__ */ h(C, {
				...b,
				...D,
				ref: w,
				"aria-label": _,
				"aria-haspopup": "menu",
				"aria-expanded": T,
				disabled: p || m,
				icon: /* @__PURE__ */ h("span", {
					className: `material-symbols-rounded ${lr.arrow}`,
					children: "arrow_drop_down"
				}),
				className: [lr.trailing, T ? lr.open : void 0].filter(Boolean).join(" "),
				onClick: () => E((e) => !e)
			}),
			/* @__PURE__ */ h(tn, {
				open: T,
				onClose: () => E(!1),
				anchor: w,
				placement: v,
				label: _,
				children: r
			})
		]
	});
}), fr = {
	tag: "pgm-tag-PW9rmB",
	dot: "pgm-dot-3stUL1",
	success: "pgm-success-iYRmcW",
	warning: "pgm-warning-qwxvaw",
	error: "pgm-error-fUOr0Y",
	info: "pgm-info-NJ1r0x",
	secondary: "pgm-secondary-3diook",
	neutral: "pgm-neutral-UKiuwX"
}, pr = {
	success: fr.success,
	warning: fr.warning,
	error: fr.error,
	info: fr.info,
	secondary: fr.secondary,
	neutral: fr.neutral
}, mr = i(function(e, t) {
	let { tone: n = "neutral", dot: r = !0, className: i, children: a, ...o } = e;
	return /* @__PURE__ */ g("span", {
		...o,
		ref: t,
		className: [
			fr.tag,
			pr[n],
			i
		].filter(Boolean).join(" "),
		children: [r && /* @__PURE__ */ h("span", {
			"aria-hidden": "true",
			className: fr.dot
		}), a]
	});
}), hr = {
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
}, gr = i(function(e, t) {
	let { id: n, label: r, icons: i = !1, labelPlacement: a = "end", disabled: o, className: s, style: c, ...l } = e, u = Te(n);
	return /* @__PURE__ */ g("label", {
		htmlFor: u,
		style: c,
		className: [
			hr.root,
			i ? hr.withIcons : void 0,
			a === "start" ? hr.labelStart : void 0,
			o ? hr.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ g("span", {
			className: hr.track,
			children: [/* @__PURE__ */ h("input", {
				...l,
				ref: t,
				id: u,
				type: "checkbox",
				role: "switch",
				disabled: o,
				className: hr.input
			}), /* @__PURE__ */ h("span", {
				className: hr.handle,
				"aria-hidden": "true",
				children: i && /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h("span", {
					className: `material-symbols-rounded ${hr.icon} ${hr.on}`,
					children: "check"
				}), /* @__PURE__ */ h("span", {
					className: `material-symbols-rounded ${hr.icon} ${hr.off}`,
					children: "close"
				})] })
			})]
		}), r && /* @__PURE__ */ h("span", {
			className: hr.label,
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
}, _r = n("body"), vr = {
	start: $.alignStart,
	center: $.alignCenter,
	end: $.alignEnd
}, yr = (...e) => e.filter(Boolean).join(" "), br = i(function({ caption: e, showCaption: t = !1, toolbar: n, footer: r, afterTable: i, density: a, tableClassName: o, className: s, children: c, ...l }, u) {
	return /* @__PURE__ */ g("div", {
		...l,
		ref: u,
		className: yr($.container, s),
		"data-pgm-density": a === void 0 ? void 0 : String(a),
		children: [
			n,
			/* @__PURE__ */ h("div", {
				className: $.scroll,
				children: /* @__PURE__ */ g("table", {
					className: yr($.table, o),
					children: [/* @__PURE__ */ h("caption", {
						className: t ? $.caption : $.visuallyHidden,
						children: e
					}), c]
				})
			}),
			i,
			r && /* @__PURE__ */ h("div", {
				className: $.footer,
				children: r
			})
		]
	});
}), xr = i(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ h("div", {
		...t,
		ref: n,
		className: yr($.toolbar, e)
	});
}), Sr = i(function(e, t) {
	return /* @__PURE__ */ h(_r.Provider, {
		value: "head",
		children: /* @__PURE__ */ h("thead", {
			...e,
			ref: t
		})
	});
}), Cr = i(function(e, t) {
	return /* @__PURE__ */ h(_r.Provider, {
		value: "body",
		children: /* @__PURE__ */ h("tbody", {
			...e,
			ref: t
		})
	});
}), wr = i(function(e, t) {
	return /* @__PURE__ */ h(_r.Provider, {
		value: "foot",
		children: /* @__PURE__ */ h("tfoot", {
			...e,
			ref: t
		})
	});
}), Tr = "a, button, input, select, textarea, label, [role=\"button\"], [role=\"menuitem\"], [role=\"checkbox\"], [contenteditable=\"true\"]", Er = i(function({ selected: e, total: t, onActivate: n, className: r, onClick: i, onKeyDown: a, tabIndex: s, ...c }, l) {
	let u = o(_r), d = (e, t) => {
		let n = e.closest?.(Tr);
		return !!(n && n !== t && t.contains(n));
	};
	return /* @__PURE__ */ h("tr", {
		...c,
		ref: l,
		"aria-selected": u === "body" && e !== void 0 ? e : void 0,
		tabIndex: n ? s ?? 0 : s,
		className: yr(u === "head" ? $.headRow : $.row, e && $.selected, t && $.total, n && $.clickable, r),
		onClick: (e) => {
			i?.(e), !n || e.defaultPrevented || d(e.target, e.currentTarget) || n(e);
		},
		onKeyDown: (e) => {
			a?.(e), n && !e.defaultPrevented && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), n(e));
		}
	});
}), Dr = i(function({ align: e, numeric: t = !1, header: n, width: r, srOnly: i = !1, className: a, style: s, scope: c, children: l, ...u }, d) {
	let f = o(_r), p = n ?? f === "head", m = p ? "th" : "td", g = e ?? (t ? "end" : "start");
	return /* @__PURE__ */ h(m, {
		...u,
		ref: d,
		scope: p ? c ?? (f === "head" ? "col" : "row") : void 0,
		style: r ? {
			width: r,
			...s
		} : s,
		className: yr(f === "head" ? $.headerCell : $.cell, vr[g], t && $.numeric, p && f !== "head" && $.rowHeader, a),
		children: i ? /* @__PURE__ */ h("span", {
			className: $.visuallyHidden,
			children: l
		}) : l
	});
}), Or = i(function({ checked: e, indeterminate: t = !1, disabled: n, label: r, onChange: i, inputProps: a, className: s, children: c, ...l }, u) {
	let d = o(_r);
	return /* @__PURE__ */ h(d === "head" ? "th" : "td", {
		...l,
		ref: u,
		scope: d === "head" ? "col" : void 0,
		className: yr(d === "head" ? $.headerCell : $.cell, $.checkboxCell, s),
		children: /* @__PURE__ */ g("span", {
			className: $.checkboxWrap,
			children: [/* @__PURE__ */ h(De, {
				...a,
				"aria-label": r,
				checked: e,
				indeterminate: t,
				disabled: n,
				onChange: (e) => i(e.target.checked, e)
			}), c]
		})
	});
}), kr = (e) => Array.from({ length: e }, (e, t) => t), Ar = "a, button, input, select, textarea, label, [role=\"button\"], [role=\"menuitem\"], [role=\"checkbox\"]", jr = (e) => e === void 0 ? "Todos os resultados" : `Todos os ${e} resultados`;
function Mr({ caption: e, columns: t, rows: n, rowKey: i, loading: a = !1, loadingRows: o = 5, emptyState: s, renderCompactRow: c, toolbar: l, footer: u, density: p, totals: _, totalsLabel: v = "Total", onRowClick: y, rowProps: b, selectedKeys: x = [], onSelectionChange: S, isRowSelectable: C, getRowLabel: w, allResultsSelected: T = !1, onAllResultsSelectedChange: E, totalCount: D, selectionLabels: k = {}, className: ee, ...A }, j) {
	let M = d(null), [N, te] = f(!1), P = !!S, ne = !a && n.length === 0, re = new Set(x), ie = (e) => !C || C(e), ae = n.filter(ie).map(i), oe = (e) => ie(e) && (T || re.has(i(e))), se = T || ae.length > 0 && ae.every((e) => re.has(e)), ce = !se && ae.some((e) => re.has(e)), F = {
		header: k.header ?? "Selecionar todos da página",
		menu: k.menu ?? "Opções de seleção",
		page: k.page ?? "Todos da página",
		none: k.none ?? "Nenhum",
		all: k.all ?? jr
	}, le = (e) => w?.(e) ?? `Selecionar ${String(i(e))}`, I = (e) => S?.(Array.from(new Set(e))), ue = () => {
		T && E?.(!1);
	}, L = (e) => {
		e ? I([...x, ...ae]) : (ue(), I(x.filter((e) => !ae.includes(e))));
	}, R = (e, t) => {
		let n = i(e);
		T ? (ue(), I(t ? ae : ae.filter((e) => e !== n))) : I(t ? [...x, n] : x.filter((e) => e !== n));
	}, z = (e) => y ? (t) => y(e, t) : void 0, de = t.length + +!!P, fe = !!_ && !a && n.length > 0, pe = /* @__PURE__ */ g(m, { children: [
		c && /* @__PURE__ */ g("ul", {
			className: $.compactList,
			"aria-label": e,
			children: [
				a && kr(o).map((e) => /* @__PURE__ */ g("li", {
					className: $.compactItem,
					children: [/* @__PURE__ */ h(pn, {}), /* @__PURE__ */ h(pn, { width: "50%" })]
				}, `skeleton-${e}`)),
				!a && n.map((e) => {
					let t = oe(e), n = z(e), r = c(e, { selected: t });
					return /* @__PURE__ */ h("li", {
						className: [
							$.compactItem,
							t && P ? $.selected : void 0,
							n ? $.clickable : void 0
						].filter(Boolean).join(" "),
						tabIndex: n ? 0 : void 0,
						onClick: (e) => {
							if (!n) return;
							let t = e.target.closest(Ar);
							t && e.currentTarget.contains(t) || n(e);
						},
						onKeyDown: (e) => {
							n && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), n(e));
						},
						children: P ? /* @__PURE__ */ g("div", {
							className: $.compactSelectable,
							children: [/* @__PURE__ */ h(De, {
								"aria-label": le(e),
								checked: t,
								disabled: !ie(e),
								onChange: (t) => R(e, t.target.checked)
							}), /* @__PURE__ */ h("div", {
								className: $.compactContent,
								children: r
							})]
						}) : r
					}, i(e));
				}),
				fe && /* @__PURE__ */ h("li", {
					className: [$.compactItem, $.compactTotal].join(" "),
					children: t.filter((e) => _[e.key] !== void 0).map((e) => /* @__PURE__ */ g("span", {
						className: $.compactTotalRow,
						children: [/* @__PURE__ */ h("span", { children: typeof e.header == "string" ? e.header : v }), /* @__PURE__ */ h("strong", {
							className: $.numeric,
							children: _[e.key]
						})]
					}, e.key))
				})
			]
		}),
		P && /* @__PURE__ */ g(tn, {
			open: N,
			onClose: () => te(!1),
			anchor: M,
			label: F.menu,
			children: [
				E && /* @__PURE__ */ h(an, {
					type: "radio",
					checked: T,
					onSelect: () => {
						E(!0), I([...x, ...ae]);
					},
					children: F.all(D)
				}),
				/* @__PURE__ */ h(an, {
					type: "radio",
					checked: !T && se,
					onSelect: () => {
						let e = T ? ae : [...x, ...ae];
						ue(), I(e);
					},
					children: F.page
				}),
				/* @__PURE__ */ h(an, {
					type: "radio",
					checked: !T && x.length === 0,
					onSelect: () => {
						ue(), I([]);
					},
					children: F.none
				})
			]
		}),
		a && /* @__PURE__ */ h("span", {
			className: $.visuallyHidden,
			role: "status",
			children: e
		}),
		ne && s && /* @__PURE__ */ h("div", {
			className: $.empty,
			children: typeof s == "string" ? /* @__PURE__ */ h(At, { title: s }) : s
		})
	] });
	return /* @__PURE__ */ g(br, {
		...A,
		ref: j,
		"aria-busy": a,
		caption: e,
		toolbar: l ? /* @__PURE__ */ h(xr, { children: l }) : void 0,
		footer: u,
		afterTable: pe,
		density: p,
		tableClassName: c ? $.hideOnCompact : void 0,
		className: ee,
		children: [
			/* @__PURE__ */ h(Sr, { children: /* @__PURE__ */ g(Er, { children: [P && /* @__PURE__ */ h(Or, {
				label: F.header,
				checked: se,
				indeterminate: ce,
				disabled: a || ae.length === 0,
				onChange: L,
				children: /* @__PURE__ */ h(O, {
					ref: M,
					size: "extra-small",
					label: F.menu,
					"aria-haspopup": "menu",
					"aria-expanded": N,
					disabled: a,
					icon: /* @__PURE__ */ h("span", {
						className: "material-symbols-rounded",
						children: "arrow_drop_down"
					}),
					onClick: () => te((e) => !e)
				})
			}), t.map((e) => /* @__PURE__ */ h(Dr, {
				align: e.align,
				numeric: e.numeric,
				width: e.width,
				srOnly: e.srOnlyHeader,
				children: e.header
			}, e.key))] }) }),
			/* @__PURE__ */ g(Cr, { children: [a && kr(o).map((e) => /* @__PURE__ */ h(Er, { children: Array.from({ length: de }, (e, t) => /* @__PURE__ */ h(Dr, { children: /* @__PURE__ */ h(pn, {}) }, t)) }, `skeleton-${e}`)), !a && n.map((e, n) => {
				let a = oe(e);
				return /* @__PURE__ */ r(Er, {
					...b?.(e),
					key: i(e),
					selected: P ? a : void 0,
					onActivate: z(e)
				}, P && /* @__PURE__ */ h(Or, {
					label: le(e),
					checked: a,
					disabled: !ie(e),
					onChange: (t) => R(e, t)
				}), t.map((t) => /* @__PURE__ */ h(Dr, {
					align: t.align,
					numeric: t.numeric,
					children: t.render(e, n)
				}, t.key)));
			})] }),
			fe && /* @__PURE__ */ h(wr, { children: /* @__PURE__ */ g(Er, {
				total: !0,
				children: [P && /* @__PURE__ */ h(Dr, { "aria-hidden": "true" }), t.map((e, t) => /* @__PURE__ */ h(Dr, {
					align: e.align,
					numeric: e.numeric,
					header: t === 0 && _[e.key] === void 0 || void 0,
					children: _[e.key] ?? (t === 0 ? v : null)
				}, e.key))]
			}) })
		]
	});
}
var Nr = i(Mr), Pr = (e, t, n) => `${e}–${t} de ${n}`, Fr = (e) => /* @__PURE__ */ h("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ h("path", { d: e })
}), Ir = {
	first: "M6 18V6h2v12Zm11 0-6-6 6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
	previous: "M14 18 8 12l6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
	next: "M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6Z",
	last: "M6.6 18 5.2 16.6 9.8 12 5.2 7.4 6.6 6l6 6Zm9.4 0V6h2v12Z"
}, Lr = i(function({ page: e, perPage: t, total: n, onChange: r, perPageOptions: i, onPerPageChange: a, showFirstLast: o = !0, disabled: s = !1, label: c = "Paginação", previousLabel: l = "Página anterior", nextLabel: u = "Próxima página", firstLabel: p = "Primeira página", lastLabel: m = "Última página", perPageLabel: _ = "Itens por página", formatRange: v = Pr, className: y, ...b }, x) {
	let S = Te(), w = d(null), [T, E] = f(!1), D = !!(i?.length && a), k = D ? Math.min(t, ...i) : t;
	if (n <= 0 || n <= k) return null;
	let ee = Math.max(1, Math.ceil(n / t)), A = Math.min(Math.max(1, e), ee), j = (A - 1) * t + 1, M = Math.min(A * t, n), N = s || A <= 1, te = s || A >= ee, P = (e) => {
		e !== t && a?.(e, Math.floor((j - 1) / e) + 1);
	};
	return /* @__PURE__ */ g("nav", {
		...b,
		ref: x,
		className: [$.pagination, y].filter(Boolean).join(" "),
		"aria-label": c,
		children: [D && /* @__PURE__ */ g("span", {
			className: $.perPage,
			children: [
				/* @__PURE__ */ h("span", {
					id: `${S}-per-page`,
					className: $.paginationRange,
					children: _
				}),
				/* @__PURE__ */ h(C, {
					ref: w,
					variant: "text",
					size: "extra-small",
					disabled: s,
					"aria-haspopup": "menu",
					"aria-expanded": T,
					"aria-labelledby": `${S}-per-page ${S}-per-page-value`,
					trailingIcon: /* @__PURE__ */ h("span", {
						className: "material-symbols-rounded",
						children: "arrow_drop_down"
					}),
					onClick: () => E((e) => !e),
					children: /* @__PURE__ */ h("span", {
						id: `${S}-per-page-value`,
						children: t
					})
				}),
				/* @__PURE__ */ h(tn, {
					open: T,
					onClose: () => E(!1),
					anchor: w,
					placement: "top-start",
					label: _,
					children: i.map((e) => /* @__PURE__ */ h(an, {
						type: "radio",
						checked: e === t,
						onSelect: () => P(e),
						children: String(e)
					}, e))
				})
			]
		}), /* @__PURE__ */ g("span", {
			className: $.paginationControls,
			children: [
				/* @__PURE__ */ h("span", {
					className: $.paginationRange,
					"aria-live": "polite",
					children: v(j, M, n)
				}),
				o && /* @__PURE__ */ h(O, {
					label: p,
					tooltip: !0,
					disabled: N,
					onClick: () => r(1),
					icon: Fr(Ir.first)
				}),
				/* @__PURE__ */ h(O, {
					label: l,
					tooltip: !0,
					disabled: N,
					onClick: () => r(A - 1),
					icon: Fr(Ir.previous)
				}),
				/* @__PURE__ */ h(O, {
					label: u,
					tooltip: !0,
					disabled: te,
					onClick: () => r(A + 1),
					icon: Fr(Ir.next)
				}),
				o && /* @__PURE__ */ h(O, {
					label: m,
					tooltip: !0,
					disabled: te,
					onClick: () => r(ee),
					icon: Fr(Ir.last)
				})
			]
		})]
	});
}), Rr = {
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
}, zr = new Intl.NumberFormat("pt-BR"), Br = i(function(e, t) {
	let { items: n, value: r, onChange: i, label: a, variant: o = "primary", scrollable: l = !1, keepMounted: u = !1, classNames: f = {}, className: p, ...m } = e, _ = c().replace(/:/g, ""), v = d(null), y = n.some((e) => e.content !== void 0), b = o === "primary" && n.some((e) => e.icon);
	s(() => {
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
		let t = Yt(Array.from(v.current?.querySelectorAll("[role=\"tab\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, e.key);
		t?.dataset.value && (e.preventDefault(), i(t.dataset.value));
	};
	return /* @__PURE__ */ g("div", {
		...m,
		ref: t,
		className: [
			Rr.tabs,
			Rr[o],
			p
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ h("div", {
			ref: v,
			role: "tablist",
			"aria-label": a,
			className: [
				Rr.tablist,
				l ? Rr.scrollable : Rr.fixed,
				f.tablist
			].filter(Boolean).join(" "),
			onKeyDown: x,
			children: n.map((e) => {
				let t = e.value === r;
				return /* @__PURE__ */ h("button", {
					type: "button",
					role: "tab",
					id: `${_}-tab-${e.value}`,
					"data-value": e.value,
					"aria-selected": t,
					"aria-controls": e.content === void 0 ? void 0 : `${_}-panel-${e.value}`,
					"aria-disabled": e.disabled || void 0,
					tabIndex: t ? 0 : -1,
					className: [
						Rr.tab,
						b ? Rr.stacked : void 0,
						f.tab
					].filter(Boolean).join(" "),
					onClick: () => {
						!e.disabled && !t && i(e.value);
					},
					children: /* @__PURE__ */ g("span", {
						className: Rr.content,
						children: [e.icon && /* @__PURE__ */ h("span", {
							"aria-hidden": "true",
							className: `material-symbols-rounded ${Rr.icon}`,
							children: e.icon
						}), /* @__PURE__ */ g("span", {
							className: Rr.labelRow,
							children: [/* @__PURE__ */ h("span", {
								className: Rr.label,
								children: e.label
							}), typeof e.count == "number" && /* @__PURE__ */ h("span", {
								className: Rr.count,
								children: zr.format(e.count)
							})]
						})]
					})
				}, e.value);
			})
		}), y && n.map((e) => {
			if (e.content === void 0) return null;
			let t = e.value === r;
			return !t && !u ? null : /* @__PURE__ */ h("div", {
				role: "tabpanel",
				id: `${_}-panel-${e.value}`,
				"aria-labelledby": `${_}-tab-${e.value}`,
				tabIndex: 0,
				hidden: !t,
				className: [Rr.panel, f.panel].filter(Boolean).join(" "),
				children: e.content
			}, e.value);
		})]
	});
}), Vr = {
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
function Hr(e, t) {
	let [n, r] = f(!1);
	return s(() => {
		if (!e) return;
		let n = t?.current ?? null, i = n ?? window, a = () => r((n ? n.scrollTop : window.scrollY) > 0);
		return a(), i.addEventListener("scroll", a, { passive: !0 }), () => i.removeEventListener("scroll", a);
	}, [e, t]), n;
}
var Ur = {
	small: Vr.small,
	"center-aligned": Vr.centerAligned
}, Wr = i(function(e, t) {
	let { variant: n = "small", title: r, leading: i, actions: a, sticky: o = !1, scrolled: s, scrollTarget: c, className: l, children: u, ...d } = e, f = Hr(s === void 0 && o, c), p = s ?? f;
	return /* @__PURE__ */ g("header", {
		...d,
		ref: t,
		"data-scrolled": p || void 0,
		className: [
			Vr.bar,
			Ur[n],
			o ? Vr.sticky : void 0,
			l
		].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ h("div", {
				className: Vr.leading,
				children: i
			}),
			r && /* @__PURE__ */ h("div", {
				className: Vr.title,
				children: r
			}),
			u && /* @__PURE__ */ h("div", {
				className: Vr.content,
				children: u
			}),
			a && /* @__PURE__ */ h("div", {
				className: Vr.actions,
				children: a
			})
		]
	});
});
export { de as ActionBar, ue as AppShell, R as AppShellMenuButton, ge as Avatar, H as Badge, W as BottomSheet, ye as Breadcrumb, C as Button, Se as Card, we as CardActions, Ce as CardHeader, De as Checkbox, ke as Chip, Dn as CircularProgress, bt as DatePicker, xt as DateRangePicker, wt as DescriptionList, Ot as DetailHeader, ot as Dialog, At as EmptyState, Pt as FAB, It as FormGrid, Lt as FormGridItem, Rt as FormSection, Vt as Icon, O as IconButton, On as LinearProgress, Ut as List, Kt as ListItem, tn as Menu, ln as MenuDivider, un as MenuGroup, an as MenuItem, cn as MenuLinkItem, vn as MetricCard, ie as NavigationDrawer, ce as NavigationDrawerDivider, oe as NavigationDrawerItem, se as NavigationDrawerSection, xn as NavigationRail, Lr as Pagination, Sn as Pill, An as Radio, jn as RadioGroup, zn as RangeField, Hn as RichTooltip, qn as Search, Yn as SegmentedButton, nr as Select, pn as Skeleton, ar as Snackbar, sr as SnackbarProvider, dr as SplitButton, mr as StatusTag, gr as Switch, Nr as Table, Cr as TableBody, Dr as TableCell, Or as TableCheckboxCell, br as TableContainer, wr as TableFooter, Sr as TableHead, Er as TableRow, xr as TableToolbar, Br as Tabs, Nn as TextField, y as Tooltip, Wr as TopAppBar, _e as badgeText, B as initials, I as useAppShell, cr as useSnackbar };

//# sourceMappingURL=index.js.map