import { Fragment as e, cloneElement as t, createContext as n, forwardRef as r, useCallback as i, useContext as a, useEffect as o, useId as s, useLayoutEffect as c, useMemo as l, useRef as u, useState as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
var h = {
	avatar: "pgm-avatar-3xMuZs",
	extraSmall: "pgm-extraSmall-3mdSou",
	small: "pgm-small-7vy-3E",
	medium: "pgm-medium-C-r6w5",
	large: "pgm-large-o6L9Bv",
	image: "pgm-image-ieqGpz",
	icon: "pgm-icon-zRtulx"
}, g = {
	"extra-small": h.extraSmall,
	small: h.small,
	medium: h.medium,
	large: h.large
}, _ = /* @__PURE__ */ new Set([
	"da",
	"das",
	"de",
	"di",
	"do",
	"dos",
	"e"
]);
function v(e) {
	let t = e.trim().split(/\s+/).filter((e) => e && !_.has(e.toLowerCase()));
	return t.length === 0 ? "" : ((Array.from(t[0])[0] ?? "") + (t.length > 1 ? Array.from(t[t.length - 1])[0] ?? "" : "")).toLocaleUpperCase("pt-BR");
}
var y = /* @__PURE__ */ p("svg", {
	viewBox: "0 0 24 24",
	width: "1em",
	height: "1em",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ p("path", { d: "M12 12q-1.65 0-2.83-1.18Q8 9.65 8 8t1.17-2.82Q10.35 4 12 4t2.83 1.18Q16 6.35 16 8t-1.17 2.82Q13.65 12 12 12Zm-8 8v-2.8q0-.85.44-1.56.43-.71 1.16-1.09 1.55-.78 3.15-1.16Q10.35 13 12 13t3.25.39q1.6.38 3.15 1.16.73.38 1.16 1.09.44.71.44 1.56V20H4Z" })
}), b = r(function(e, t) {
	let { name: n, src: r, icon: i, size: a = "medium", decorative: o = !1, className: s, ...c } = e, [l, u] = d(null), f = r && l !== r, m = n ? v(n) : "";
	return /* @__PURE__ */ p("span", {
		...c,
		ref: t,
		role: o ? void 0 : "img",
		"aria-label": o ? void 0 : n,
		"aria-hidden": o || void 0,
		className: [
			h.avatar,
			g[a],
			s
		].filter(Boolean).join(" "),
		children: f ? /* @__PURE__ */ p("img", {
			className: h.image,
			src: r,
			alt: "",
			onError: () => u(r)
		}) : m ? /* @__PURE__ */ p("span", {
			"aria-hidden": "true",
			children: m
		}) : /* @__PURE__ */ p("span", {
			"aria-hidden": "true",
			className: h.icon,
			children: i ?? y
		})
	});
}), x = {
	wrapper: "pgm-wrapper-DxhQKO",
	badge: "pgm-badge-RsuMzh",
	small: "pgm-small-s7dJqv",
	large: "pgm-large-GM6ZvE",
	anchored: "pgm-anchored-MJLWE0",
	visuallyHidden: "pgm-visuallyHidden-wEy4em"
};
// src/components/Badge/Badge.tsx
function S(e, t = 999) {
	return e > t ? `${t}+` : String(e);
}
function C({ count: e, max: t = 999, dot: n = !1, showZero: r = !1, label: i, className: a, children: o, ...s }) {
	let c = e !== void 0 && (e > 0 || r), l = c || n && e === void 0, u = !c, d = l ? /* @__PURE__ */ m("span", {
		...s,
		className: [
			x.badge,
			u ? x.small : x.large,
			o ? x.anchored : void 0,
			a
		].filter(Boolean).join(" "),
		"aria-hidden": !i || void 0,
		children: [c && S(e, t), i && /* @__PURE__ */ p("span", {
			className: x.visuallyHidden,
			children: i
		})]
	}) : null;
	return o ? /* @__PURE__ */ m("span", {
		className: x.wrapper,
		children: [o, d]
	}) : d;
}
// src/components/internal/useModalDialog.ts
var w = "data-closing";
function T(e) {
	e.removeAttribute(w), e.open && e.close();
}
function E(e, t, n = !0) {
	let r = u(null), i = u(!1);
	return o(() => {
		let t = r.current;
		if (!t) return;
		if (e) {
			t.removeAttribute(w), t.open || t.showModal();
			let { overflow: e } = document.body.style;
			return document.body.style.overflow = "hidden", () => {
				document.body.style.overflow = e;
			};
		}
		if (!t.open) return;
		t.setAttribute(w, "");
		let n = window.getComputedStyle(t).animationName;
		if (!n || n === "none") {
			T(t);
			return;
		}
		let i = window.setTimeout(() => T(t), 1e3), a = (e) => {
			e.target !== t || e.pseudoElement || (window.clearTimeout(i), T(t));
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
function D(e, t, n, r = 64) {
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
var O = {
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
};
// src/components/BottomSheet/BottomSheet.tsx
function ee({ open: e, onClose: t, title: n, label: r, dragHandle: i = !0, dismissible: a = !0, className: o, children: c, ...l }) {
	let u = s(), d = E(e, t, a), f = D("y", 1, () => a && t(), 80);
	return /* @__PURE__ */ p("dialog", {
		...l,
		...d,
		"aria-labelledby": n ? u : void 0,
		"aria-label": n ? void 0 : r,
		className: [O.sheet, o].filter(Boolean).join(" "),
		children: /* @__PURE__ */ m("div", {
			className: O.surface,
			children: [
				i && /* @__PURE__ */ p("div", {
					className: O.handleArea,
					...f,
					children: /* @__PURE__ */ p("span", {
						"aria-hidden": "true",
						className: O.handle
					})
				}),
				n && /* @__PURE__ */ p("h2", {
					id: u,
					className: O.title,
					children: n
				}),
				/* @__PURE__ */ p("div", {
					className: O.content,
					children: c
				})
			]
		})
	});
}
var k = {
	breadcrumb: "pgm-breadcrumb-TVagKd",
	list: "pgm-list-0leIRP",
	item: "pgm-item-ZczhAj",
	link: "pgm-link-nDu8YG",
	text: "pgm-text-ZWlmP6",
	expand: "pgm-expand-G2JuZu",
	current: "pgm-current-EZHvh2",
	separator: "pgm-separator-qrUX-1"
}, A = (e, t) => /* @__PURE__ */ p("a", { ...t });
function j(e) {
	let { items: t, label: n = "Você está em", maxItems: r, expandLabel: i = "Mostrar o caminho completo", renderLink: a = A, className: s, ...c } = e, [l, f] = d(!1), h = u(null), g = u(!1);
	o(() => {
		l && g.current && (g.current = !1, h.current?.querySelectorAll("li")[1]?.querySelector("a, [tabindex]")?.focus());
	}, [l]);
	let _ = !l && r !== void 0 && r >= 2 && t.length > r ? [
		t[0],
		null,
		...t.slice(t.length - (r - 1))
	] : t;
	return /* @__PURE__ */ p("nav", {
		...c,
		"aria-label": n,
		className: [k.breadcrumb, s].filter(Boolean).join(" "),
		children: /* @__PURE__ */ p("ol", {
			ref: h,
			className: k.list,
			children: _.map((e, t) => {
				let n = t === _.length - 1;
				return /* @__PURE__ */ m("li", {
					className: k.item,
					children: [t > 0 && /* @__PURE__ */ p("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${k.separator}`,
						children: "chevron_right"
					}), e === null ? /* @__PURE__ */ p("button", {
						type: "button",
						className: k.expand,
						"aria-label": i,
						onClick: () => {
							g.current = !0, f(!0);
						},
						children: "…"
					}) : n || !e.href ? /* @__PURE__ */ p("span", {
						className: n ? k.current : k.text,
						"aria-current": n ? "page" : void 0,
						children: e.label
					}) : a(e, {
						href: e.href,
						className: k.link,
						children: e.label
					})]
				}, t);
			})
		})
	});
}
var M = {
	tooltip: "pgm-tooltip-UA7H96",
	open: "pgm-open-cK0c-u",
	surface: "pgm-surface-X2ssZV",
	top: "pgm-top-m2tnnD",
	topStart: "pgm-topStart-q0BZdz",
	topEnd: "pgm-topEnd-ogUJkO",
	bottom: "pgm-bottom-9Twz48",
	bottomStart: "pgm-bottomStart-EiTttZ",
	bottomEnd: "pgm-bottomEnd-bEOrLB"
}, te = {
	top: M.top,
	"top-start": M.topStart,
	"top-end": M.topEnd,
	bottom: M.bottom,
	"bottom-start": M.bottomStart,
	"bottom-end": M.bottomEnd
};
function N({ children: e, text: n, placement: r = "top", describes: i = !0, className: a }) {
	let [o, c] = d(!1), l = s(), u = i ? [e.props["aria-describedby"], l].filter(Boolean).join(" ") : e.props["aria-describedby"], f = [
		M.tooltip,
		te[r],
		o ? M.open : void 0,
		a
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ m("span", {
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
		children: [t(e, { "aria-describedby": u || void 0 }), /* @__PURE__ */ p("span", {
			className: M.surface,
			id: l,
			role: "tooltip",
			"aria-hidden": !i || !o,
			children: n
		})]
	});
}
var P = {
	button: "pgm-button-2ZuB7d",
	text: "pgm-text-IDK7tH",
	outlined: "pgm-outlined-jlrKyV",
	filled: "pgm-filled-inpPbv",
	tonal: "pgm-tonal-Seo7FI",
	elevated: "pgm-elevated-XOzEX6",
	unselected: "pgm-unselected-y-mhM9",
	selected: "pgm-selected-DYNjUp",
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
}, F = {
	filled: P.filled,
	tonal: P.tonal,
	outlined: P.outlined,
	text: P.text,
	elevated: P.elevated
}, ne = {
	"extra-small": P.extraSmall,
	small: P.small,
	medium: P.medium,
	large: P.large,
	"extra-large": P.extraLarge
}, re = r(function(e, t) {
	let { variant: n = "filled", size: r = "small", shape: i = "round", density: a, icon: o, trailingIcon: s, fullWidth: c = !1, disabled: l = !1, softDisabled: u = !1, selected: d, tooltip: h, tooltipPlacement: g = "top", className: _, children: v, "aria-label": y, ...b } = e, x = v === void 0, S = d !== void 0 && n !== "text", C = l || u, w = [
		P.button,
		F[n],
		ne[r],
		i === "square" ? P.square : P.round,
		S ? d ? P.selected : P.unselected : void 0,
		x ? P.iconOnly : void 0,
		c ? P.fullWidth : void 0,
		_
	].filter(Boolean).join(" "), T = /* @__PURE__ */ m(f, { children: [
		o && /* @__PURE__ */ p("span", {
			className: P.icon,
			"aria-hidden": "true",
			children: o
		}),
		x ? /* @__PURE__ */ p("span", {
			className: P.visuallyHidden,
			children: y
		}) : /* @__PURE__ */ p("span", {
			className: P.label,
			children: v
		}),
		s && /* @__PURE__ */ p("span", {
			className: P.icon,
			"aria-hidden": "true",
			children: s
		})
	] }), E = {
		"aria-label": x ? void 0 : y,
		"aria-pressed": S ? d : void 0,
		"data-pgm-density": a === void 0 ? void 0 : String(a),
		className: w
	}, D;
	if ("href" in b && b.href !== void 0) {
		let { href: e, onClick: n, ...r } = b;
		D = /* @__PURE__ */ p("a", {
			...r,
			...E,
			ref: t,
			href: C ? void 0 : e,
			role: C ? "link" : r.role,
			"aria-disabled": C || void 0,
			tabIndex: l ? -1 : r.tabIndex,
			onClick: C ? (e) => e.preventDefault() : n,
			children: T
		});
	} else {
		let { type: e = "button", onClick: n, ...r } = b;
		D = /* @__PURE__ */ p("button", {
			...r,
			...E,
			ref: t,
			type: e,
			disabled: l,
			"aria-disabled": u || void 0,
			onClick: u ? (e) => e.preventDefault() : n,
			children: T
		});
	}
	return h == null || h === !1 ? D : /* @__PURE__ */ p(N, {
		text: h,
		placement: g,
		describes: !(x && h === y),
		children: D
	});
});
// src/components/internal/mergeRefs.ts
function ie(...e) {
	return (t) => {
		for (let n of e) typeof n == "function" ? n(t) : n && (n.current = t);
	};
}
// src/components/internal/useStableId.ts
function ae(e) {
	let t = s().replace(/:/g, "");
	return e ?? `pgm-${t}`;
}
var I = {
	root: "pgm-root-mY3qkL",
	error: "pgm-error-E-bmDc",
	control: "pgm-control-PxoNk8",
	input: "pgm-input-2kt-hM",
	disabled: "pgm-disabled-x7-egG",
	mark: "pgm-mark-MRzLEs",
	check: "pgm-check-4HYWnN",
	dash: "pgm-dash-5Dkdla",
	label: "pgm-label-cwRtIX"
}, L = r(function(e, t) {
	let { id: n, label: r, indeterminate: i = !1, error: a = !1, disabled: o, className: s, ...l } = e, d = ae(n), f = u(null);
	return c(() => {
		f.current && (f.current.indeterminate = i);
	}, [i]), /* @__PURE__ */ m("label", {
		htmlFor: d,
		className: [
			I.root,
			a ? I.error : void 0,
			o ? I.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ m("span", {
			className: I.control,
			children: [/* @__PURE__ */ p("input", {
				...l,
				ref: ie(t, f),
				id: d,
				type: "checkbox",
				disabled: o,
				"aria-invalid": a || void 0,
				className: I.input
			}), /* @__PURE__ */ m("svg", {
				className: I.mark,
				viewBox: "0 0 18 18",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ p("path", {
					className: I.check,
					d: "M7.1 12.6 3.5 9l1.3-1.3 2.3 2.3 6.1-6.1 1.3 1.3Z"
				}), /* @__PURE__ */ p("rect", {
					className: I.dash,
					x: "4",
					y: "8",
					width: "10",
					height: "2"
				})]
			})]
		}), r && /* @__PURE__ */ p("span", {
			className: I.label,
			children: r
		})]
	});
}), R = {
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
}, z = (e, t) => /* @__PURE__ */ p("span", {
	"aria-hidden": "true",
	className: `material-symbols-rounded ${R.icon} ${t}`,
	children: e
}), oe = r(function(e, t) {
	let { variant: n = "assist", icon: r, selected: i = !1, onSelectedChange: a, menu: o = !1, elevated: s = !1, onRemove: c, removeLabel: l, disabled: u = !1, type: d = "button", onClick: f, className: h, children: g, ..._ } = e, v = n === "filter", y = n === "input", b = v && i ? "check" : r, x = [
		R.chip,
		R[n],
		i ? R.selected : void 0,
		s ? R.elevated : void 0,
		b ? R.withLeading : void 0,
		o || y && c ? R.withTrailing : void 0,
		u ? R.disabled : void 0,
		h
	].filter(Boolean).join(" ");
	return y ? /* @__PURE__ */ m("span", {
		className: x,
		children: [
			b && z(b, R.leading),
			/* @__PURE__ */ p("button", {
				..._,
				ref: t,
				type: d,
				disabled: u,
				className: R.action,
				onClick: f,
				onKeyDown: (e) => {
					_.onKeyDown?.(e), c && !e.defaultPrevented && (e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: g
			}),
			c && /* @__PURE__ */ p("button", {
				type: "button",
				disabled: u,
				className: R.remove,
				"aria-label": l ?? (typeof g == "string" ? `Remover ${g}` : "Remover"),
				onClick: c,
				onKeyDown: (e) => {
					(e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: z("close", R.trailing)
			})
		]
	}) : /* @__PURE__ */ m("button", {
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
			b && z(b, R.leading),
			/* @__PURE__ */ p("span", {
				className: R.label,
				children: g
			}),
			o && z("arrow_drop_down", R.trailing)
		]
	});
}), B = {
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
}, se = {
	standard: B.standard,
	filled: B.filled,
	tonal: B.tonal,
	outlined: B.outlined
}, ce = {
	"extra-small": B.extraSmall,
	small: B.small,
	medium: B.medium,
	large: B.large,
	"extra-large": B.extraLarge
}, le = {
	narrow: B.narrow,
	default: void 0,
	wide: B.wide
}, ue = r(function(e, t) {
	let { icon: n, label: r, variant: i = "standard", size: a = "small", width: o = "default", shape: s = "round", density: c, selected: l, softDisabled: u = !1, tooltip: d = !1, type: f = "button", className: h, onClick: g, ..._ } = e, v = l !== void 0, y = /* @__PURE__ */ m("button", {
		..._,
		ref: t,
		type: f,
		"aria-pressed": v ? l : void 0,
		"aria-disabled": u || void 0,
		"data-pgm-density": c === void 0 ? void 0 : String(c),
		onClick: u ? (e) => e.preventDefault() : g,
		className: [
			B.iconButton,
			se[i],
			ce[a],
			le[o],
			s === "square" ? B.square : B.round,
			v ? l ? B.selected : B.unselected : void 0,
			h
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ p("span", {
			className: B.icon,
			"aria-hidden": "true",
			children: n
		}), /* @__PURE__ */ p("span", {
			className: B.visuallyHidden,
			children: r
		})]
	});
	return d ? /* @__PURE__ */ p(N, {
		text: r,
		describes: !1,
		placement: d === !0 ? "top" : d,
		children: y
	}) : y;
}), V = {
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
function de(e) {
	let { id: t, label: n, required: r = !1, disabled: i = !1, error: a = !1, supportingText: o, leadingIcon: s, trailingIcon: c, trailing: l, prefix: d, suffix: f, placeholder: h, multiline: g = !1, floating: _ = !1, focused: v = !1, counter: y, density: b, className: x, containerClassName: S, bodyClassName: C, containerRef: w, children: T } = e, E = u(null), D = typeof a == "string" && a ? a : o, O = D || y !== void 0 ? `${t}-supporting` : void 0, ee = !!a, k = ee && !c && !l;
	return /* @__PURE__ */ m("div", {
		"data-pgm-density": b,
		className: [
			V.field,
			ee ? V.error : void 0,
			i ? V.disabled : void 0,
			g ? V.multiline : void 0,
			_ ? V.floating : void 0,
			v ? V.focused : void 0,
			s ? V.withLeading : void 0,
			c || l || k ? V.withTrailing : void 0,
			x
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ m("div", {
			ref: (e) => {
				E.current = e, w?.(e);
			},
			className: [V.container, S].filter(Boolean).join(" "),
			onMouseDown: (e) => {
				let t = e.target;
				i || t.closest("input, textarea, button, a, [role='combobox'], [tabindex]") || (e.preventDefault(), E.current?.querySelector(`.${V.control}`)?.focus());
			},
			children: [
				s && /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${V.icon}`,
					children: s
				}),
				/* @__PURE__ */ m("div", {
					className: [V.body, C].filter(Boolean).join(" "),
					children: [
						d && /* @__PURE__ */ p("span", {
							className: V.affix,
							children: d
						}),
						T({
							id: t,
							className: V.control,
							placeholder: h || " ",
							"aria-describedby": O,
							"aria-invalid": ee || void 0
						}),
						f && /* @__PURE__ */ p("span", {
							className: V.affix,
							children: f
						})
					]
				}),
				l,
				(c || k) && /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${V.icon} ${k ? V.errorIcon : ""}`,
					children: c ?? "error"
				}),
				/* @__PURE__ */ m("label", {
					id: `${t}-label`,
					htmlFor: t,
					className: V.label,
					children: [n, r && /* @__PURE__ */ p("span", {
						"aria-hidden": "true",
						className: V.required,
						children: " *"
					})]
				}),
				/* @__PURE__ */ p("fieldset", {
					"aria-hidden": "true",
					className: V.outline,
					children: /* @__PURE__ */ p("legend", {
						className: V.legend,
						children: /* @__PURE__ */ m("span", { children: [n, r ? " *" : ""] })
					})
				})
			]
		}), O && /* @__PURE__ */ m("div", {
			id: O,
			className: V.supporting,
			children: [/* @__PURE__ */ p("span", { children: D }), y !== void 0 && /* @__PURE__ */ p("span", {
				className: V.counter,
				children: y
			})]
		})]
	});
}
// src/components/DatePicker/dates.ts
var H = (e, t = 2) => String(e).padStart(t, "0");
function U({ year: e, month: t, day: n }) {
	return `${H(e, 4)}-${H(t + 1)}-${H(n)}`;
}
function W(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})/.exec(e ?? "");
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]) - 1, i = Number(t[3]), a = new Date(n, r, i, 12);
	return a.getFullYear() !== n || a.getMonth() !== r || a.getDate() !== i ? null : {
		year: n,
		month: r,
		day: i
	};
}
function fe(e, t) {
	let n = new Date(e.year, e.month, e.day + t, 12);
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: n.getDate()
	};
}
function pe(e, t) {
	let n = new Date(e.year, e.month + t, 1, 12), r = me(n.getFullYear(), n.getMonth());
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: Math.min(e.day, r)
	};
}
function me(e, t) {
	return new Date(e, t + 1, 0, 12).getDate();
}
function G(e) {
	return new Date(e.year, e.month, e.day, 12).getDay();
}
function he() {
	let e = /* @__PURE__ */ new Date();
	return {
		year: e.getFullYear(),
		month: e.getMonth(),
		day: e.getDate()
	};
}
function ge(e, t) {
	let n = W(e);
	return !n || t.min && e < t.min.slice(0, 10) || t.max && e > t.max.slice(0, 10) || t.disabledWeekdays?.includes(G(n)) || t.disabledDates?.includes(e) ? !0 : !!t.isDateDisabled?.(e);
}
function _e(e, t) {
	let n = G({
		year: e,
		month: t,
		day: 1
	}), r = me(e, t), i = Array.from({ length: n }, () => null);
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
function K(e) {
	return e.replace(/\D/g, "");
}
function ve(e, t = !1) {
	let n = K(e).slice(0, t ? 12 : 8), r = n.slice(0, 2);
	return n.length > 2 && (r += `/${n.slice(2, 4)}`), n.length > 4 && (r += `/${n.slice(4, 8)}`), t && n.length > 8 && (r += ` ${n.slice(8, 10)}`), t && n.length > 10 && (r += `:${n.slice(10, 12)}`), r;
}
function ye(e) {
	let t = K(e).slice(0, 16), n = ve(t.slice(0, 8));
	return t.length > 8 ? `${n} – ${ve(t.slice(8))}` : n;
}
function be(e, t = !1) {
	let n = K(e);
	if (n.length !== (t ? 12 : 8)) return null;
	let r = `${n.slice(4, 8)}-${n.slice(2, 4)}-${n.slice(0, 2)}`;
	if (!W(r)) return null;
	if (!t) return r;
	let i = Number(n.slice(8, 10)), a = Number(n.slice(10, 12));
	return i > 23 || a > 59 ? null : `${r}T${n.slice(8, 10)}:${n.slice(10, 12)}`;
}
function xe(e) {
	let t = W(e);
	if (!t || !e) return "";
	let n = `${H(t.day)}/${H(t.month + 1)}/${H(t.year, 4)}`, r = /T(\d{2}):(\d{2})/.exec(e);
	return r ? `${n} ${r[1]}:${r[2]}` : n;
}
function Se(e) {
	let t = /T(\d{2}):(\d{2})/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
function Ce(e, t, n) {
	return `${e.slice(0, 10)}T${H(t)}:${H(n)}`;
}
function we(e, t) {
	let n = e.slice(11, 16);
	return !(t.minTime && n < t.minTime || t.maxTime && n > t.maxTime || t.min && t.min.length > 10 && e < t.min || t.max && t.max.length > 10 && e > t.max);
}
function Te(e, t) {
	let n = W(e), r = W(t);
	if (!n || !r) return 0;
	let i = new Date(r.year, r.month, r.day, 12).getTime() - new Date(n.year, n.month, n.day, 12).getTime();
	return Math.round(i / 864e5);
}
var Ee = new Intl.DateTimeFormat("pt-BR", {
	month: "long",
	year: "numeric"
}), De = new Intl.DateTimeFormat("pt-BR", {
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric"
});
function Oe(e, t) {
	let n = Ee.format(new Date(e, t, 1, 12));
	return n.charAt(0).toUpperCase() + n.slice(1);
}
function ke(e) {
	return De.format(new Date(e.year, e.month, e.day, 12));
}
var Ae = [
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
], q = {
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
	timeLabel: "pgm-timeLabel-lXIyzP",
	timeFields: "pgm-timeFields-Q2M7S9",
	timePart: "pgm-timePart--fhYZX",
	timeBox: "pgm-timeBox-rXXC3w",
	timeHint: "pgm-timeHint-apXg0w",
	timeSeparator: "pgm-timeSeparator-Alxss-",
	timeError: "pgm-timeError-CH73X8",
	actions: "pgm-actions-l4jpCn",
	periodIcon: "pgm-periodIcon-q4IEpD"
}, je = (e) => /* @__PURE__ */ p("span", {
	className: "material-symbols-rounded",
	children: e
});
function Me(e) {
	let { rules: t, selected: n, rangeStart: r, rangeEnd: i, initial: a, autoFocus: s = !1, label: l, onSelect: f } = e, h = he(), g = U(h), _ = W(a) ?? W(n) ?? W(r) ?? Ne(h, t), [v, y] = d(_), [b, x] = d("days"), S = u(null), C = u(null), w = u(s);
	o(() => {
		w.current && b === "days" && S.current?.querySelector(`[data-date="${U(v)}"]`)?.focus();
	}, [v, b]), c(() => {
		if (b !== "years") return;
		let e = C.current?.querySelector(`[data-year="${v.year}"]`);
		e?.focus(), typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "center" });
	}, [b, v.year]);
	let T = W(t.min), E = W(t.max), D = T?.year ?? h.year - 100, O = E?.year ?? h.year + 20, ee = T !== null && (v.year < T.year || v.year === T.year && v.month <= T.month), k = E !== null && (v.year > E.year || v.year === E.year && v.month >= E.month), A = (e) => {
		w.current = !0, y(e);
	}, j = (e) => {
		let n = {
			ArrowLeft: () => fe(v, -1),
			ArrowRight: () => fe(v, 1),
			ArrowUp: () => fe(v, -7),
			ArrowDown: () => fe(v, 7),
			Home: () => fe(v, -G(v)),
			End: () => fe(v, 6 - G(v)),
			PageUp: () => pe(v, e.shiftKey ? -12 : -1),
			PageDown: () => pe(v, e.shiftKey ? 12 : 1)
		};
		if (n[e.key]) e.preventDefault(), A(n[e.key]());
		else if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			let n = U(v);
			ge(n, t) || f(n);
		}
	}, M = (e) => !!(r && i && e > r && e < i);
	return /* @__PURE__ */ m("div", {
		className: q.calendar,
		children: [/* @__PURE__ */ m("div", {
			className: q.header,
			children: [/* @__PURE__ */ m("button", {
				type: "button",
				className: q.period,
				"aria-label": b === "days" ? `${Oe(v.year, v.month)}, escolher ano` : "Voltar para os dias",
				onClick: () => x((e) => e === "days" ? "years" : "days"),
				children: [Oe(v.year, v.month), /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${q.periodIcon}`,
					children: b === "days" ? "arrow_drop_down" : "arrow_drop_up"
				})]
			}), b === "days" && /* @__PURE__ */ m("span", {
				className: q.nav,
				children: [/* @__PURE__ */ p(ue, {
					label: "Mês anterior",
					icon: je("chevron_left"),
					disabled: ee,
					onClick: () => A(pe(v, -1))
				}), /* @__PURE__ */ p(ue, {
					label: "Próximo mês",
					icon: je("chevron_right"),
					disabled: k,
					onClick: () => A(pe(v, 1))
				})]
			})]
		}), b === "years" ? /* @__PURE__ */ p("div", {
			ref: C,
			className: q.years,
			role: "group",
			"aria-label": "Anos",
			children: Array.from({ length: O - D + 1 }, (e, t) => D + t).map((e) => /* @__PURE__ */ p("button", {
				type: "button",
				"data-year": e,
				"aria-pressed": e === v.year,
				className: [q.year, e === h.year ? q.current : void 0].filter(Boolean).join(" "),
				onClick: () => {
					w.current = !0, y(Ne({
						...v,
						day: Math.min(v.day, 28),
						year: e
					}, t)), x("days");
				},
				children: e
			}, e))
		}) : /* @__PURE__ */ m("table", {
			ref: S,
			role: "grid",
			"aria-label": `${l}, ${Oe(v.year, v.month)}`,
			className: q.grid,
			onKeyDown: j,
			children: [/* @__PURE__ */ p("thead", { children: /* @__PURE__ */ p("tr", { children: Ae.map((e) => /* @__PURE__ */ p("th", {
				scope: "col",
				abbr: e.long,
				className: q.weekday,
				children: e.short
			}, e.long)) }) }), /* @__PURE__ */ p("tbody", { children: _e(v.year, v.month).map((e, a) => /* @__PURE__ */ p("tr", { children: e.map((e, a) => {
				if (!e) return /* @__PURE__ */ p("td", { className: q.empty }, a);
				let o = U(e), s = ge(o, t), c = o === n || o === r || o === i, l = o === U(v);
				return /* @__PURE__ */ p("td", {
					role: "gridcell",
					"data-date": o,
					tabIndex: l ? 0 : -1,
					"aria-selected": c,
					"aria-disabled": s || void 0,
					"aria-current": o === g ? "date" : void 0,
					"aria-label": ke(e),
					className: [
						q.day,
						c ? q.selected : void 0,
						o === g ? q.today : void 0,
						M(o) ? q.inRange : void 0,
						o === r && i ? q.rangeStart : void 0,
						o === i && r ? q.rangeEnd : void 0
					].filter(Boolean).join(" "),
					onClick: () => {
						A(e), s || f(o);
					},
					children: /* @__PURE__ */ p("span", {
						className: q.dayLabel,
						children: e.day
					})
				}, o);
			}) }, a)) })]
		})]
	});
}
function Ne(e, t) {
	let n = U(e);
	return t.min && n < t.min.slice(0, 10) ? W(t.min) ?? e : t.max && n > t.max.slice(0, 10) ? W(t.max) ?? e : e;
}
var Pe = {
	dialog: "pgm-dialog-gyl5pF",
	enter: "pgm-enter-yI27Ma",
	small: "pgm-small-b9WfG0",
	medium: "pgm-medium-YLYCA2",
	large: "pgm-large-G6sAHU",
	surface: "pgm-surface-wj-OBm",
	header: "pgm-header-bdJRpy",
	icon: "pgm-icon-VHyTcF",
	title: "pgm-title-glVA6q",
	content: "pgm-content-eXA1D1",
	actions: "pgm-actions-JRD2KZ"
}, Fe = {
	small: Pe.small,
	medium: Pe.medium,
	large: Pe.large
};
function Ie({ open: e, onClose: t, title: n, icon: r, closeLabel: i, actions: a, headerActions: c, size: l = "medium", dismissible: d = !0, className: f, classNames: h = {}, children: g, ..._ }) {
	let v = u(null), y = u(!1), b = s();
	return o(() => {
		let t = v.current;
		if (!t || (e && !t.open && t.showModal(), !e && t.open && t.close(), !e)) return;
		let { overflow: n } = document.body.style;
		return document.body.style.overflow = "hidden", () => {
			document.body.style.overflow = n;
		};
	}, [e]), /* @__PURE__ */ p("dialog", {
		..._,
		ref: v,
		className: [
			Pe.dialog,
			Fe[l],
			f
		].filter(Boolean).join(" "),
		"aria-labelledby": n ? b : void 0,
		onCancel: (e) => {
			e.preventDefault(), d && t();
		},
		onMouseDown: (e) => {
			y.current = e.target === e.currentTarget, _.onMouseDown?.(e);
		},
		onClick: (e) => {
			d && y.current && e.target === e.currentTarget && t(), y.current = !1, _.onClick?.(e);
		},
		children: e && /* @__PURE__ */ m("div", {
			className: [Pe.surface, h.surface].filter(Boolean).join(" "),
			children: [
				(n || i || c) && /* @__PURE__ */ m("div", {
					className: [Pe.header, h.header].filter(Boolean).join(" "),
					children: [
						r && /* @__PURE__ */ p("span", {
							className: Pe.icon,
							"aria-hidden": "true",
							children: r
						}),
						n && /* @__PURE__ */ p("h2", {
							id: b,
							className: [Pe.title, h.title].filter(Boolean).join(" "),
							children: n
						}),
						c,
						i && /* @__PURE__ */ p(ue, {
							label: i,
							onClick: t,
							icon: /* @__PURE__ */ p("svg", {
								viewBox: "0 0 24 24",
								width: "24",
								height: "24",
								fill: "currentColor",
								focusable: "false",
								children: /* @__PURE__ */ p("path", { d: "M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" })
							})
						})
					]
				}),
				/* @__PURE__ */ p("div", {
					className: [Pe.content, h.content].filter(Boolean).join(" "),
					children: g
				}),
				a && /* @__PURE__ */ p("div", {
					className: [Pe.actions, h.actions].filter(Boolean).join(" "),
					children: a
				})
			]
		})
	});
}
var Le = { popover: "pgm-popover-Ok1tfm" }, Re = 8;
function ze(e) {
	try {
		return e.matches(":popover-open");
	} catch {
		return !1;
	}
}
function Be(e) {
	let { open: t, anchor: n, onOutside: r, placement: a = "bottom-start", offset: s = 4, matchWidth: l = !1 } = e, d = u(null), f = u(r);
	f.current = r;
	let p = i(() => {
		let e = d.current, t = n.current;
		if (!e || !t) return;
		let r = t.getBoundingClientRect();
		l && (e.style.minWidth = `${r.width}px`), e.style.top = "0px", e.style.left = "0px";
		let i = e.offsetWidth, o = e.offsetHeight, [c, u] = a.split("-"), f = r.bottom + s, p = r.top - s - o, m = f + o <= window.innerHeight - Re, h = p >= Re, g = c === "bottom" ? m || !h ? f : p : h || !m ? p : f;
		g = Math.max(Re, Math.min(g, window.innerHeight - o - Re));
		let _ = u === "start" ? r.left : r.right - i;
		_ = Math.max(Re, Math.min(_, window.innerWidth - i - Re)), e.style.top = `${g}px`, e.style.left = `${_}px`;
	}, [
		n,
		a,
		s,
		l
	]);
	return c(() => {
		let e = d.current;
		if (e && t) return typeof e.showPopover == "function" && (e.hasAttribute("popover") || e.setAttribute("popover", "manual"), ze(e) || e.showPopover()), p(), () => {
			typeof e.hidePopover == "function" && ze(e) && e.hidePopover();
		};
	}, [t, p]), o(() => {
		if (!t) return;
		let e = (e) => {
			let t = e.target;
			d.current?.contains(t) || n.current?.contains(t) || f.current();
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
function Ve() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches;
}
function He(e) {
	return e.open ? e.modal ? /* @__PURE__ */ p(Ie, {
		open: !0,
		title: e.title,
		onClose: () => e.onClose(!0),
		actions: e.actions,
		size: "small",
		children: /* @__PURE__ */ p("div", {
			className: q.modalBody,
			children: e.children
		})
	}) : /* @__PURE__ */ p(Ue, { ...e }) : null;
}
function Ue({ open: e, anchor: t, title: n, onClose: r, actions: i, children: a }) {
	let { ref: o } = Be({
		open: e,
		anchor: t,
		onOutside: () => r(!1)
	});
	return /* @__PURE__ */ m("div", {
		ref: o,
		role: "dialog",
		"aria-label": n,
		className: `${Le.popover} ${q.surface}`,
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), r(!0));
		},
		children: [a, i && /* @__PURE__ */ p("div", {
			className: q.actions,
			children: i
		})]
	});
}
// src/components/DatePicker/TimeInput.tsx
var We = (e) => String(e).padStart(2, "0"), Ge = r(function(e, t) {
	let { value: n, onChange: r, minuteStep: i = 1, error: a } = e, o = ae(), [s, c] = d(null), [l, u] = d(null), f = (e, t) => {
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
	}, h = (e) => (t) => {
		(t.key === "ArrowUp" || t.key === "ArrowDown") && (t.preventDefault(), f(e, t.key === "ArrowUp" ? 1 : -1));
	}, g = (e, t) => {
		let a = Number(t.replace(/\D/g, ""));
		t === "" || Number.isNaN(a) || r(e === "hours" ? {
			...n,
			hours: Math.min(a, 23)
		} : {
			...n,
			minutes: Math.min(Math.round(Math.min(a, 59) / i) * i, 60 - i)
		});
	};
	return /* @__PURE__ */ m("div", {
		className: q.time,
		role: "group",
		"aria-labelledby": `${o}-label`,
		"aria-describedby": a ? `${o}-error` : void 0,
		children: [
			/* @__PURE__ */ p("span", {
				id: `${o}-label`,
				className: q.timeLabel,
				children: "Horário"
			}),
			/* @__PURE__ */ m("div", {
				className: q.timeFields,
				children: [
					/* @__PURE__ */ m("label", {
						className: q.timePart,
						children: [/* @__PURE__ */ p("input", {
							ref: t,
							className: q.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Hora",
							value: s ?? We(n.hours),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								c(e.target.value), e.target.value.length === 2 && g("hours", e.target.value);
							},
							onBlur: (e) => {
								g("hours", e.target.value), c(null);
							},
							onKeyDown: h("hours")
						}), /* @__PURE__ */ p("span", {
							className: q.timeHint,
							children: "Hora"
						})]
					}),
					/* @__PURE__ */ p("span", {
						"aria-hidden": "true",
						className: q.timeSeparator,
						children: ":"
					}),
					/* @__PURE__ */ m("label", {
						className: q.timePart,
						children: [/* @__PURE__ */ p("input", {
							className: q.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Minuto",
							value: l ?? We(n.minutes),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								u(e.target.value), e.target.value.length === 2 && g("minutes", e.target.value);
							},
							onBlur: (e) => {
								g("minutes", e.target.value), u(null);
							},
							onKeyDown: h("minutes")
						}), /* @__PURE__ */ p("span", {
							className: q.timeHint,
							children: "Minuto"
						})]
					})
				]
			}),
			a && /* @__PURE__ */ p("span", {
				id: `${o}-error`,
				className: q.timeError,
				role: "alert",
				children: a
			})
		]
	});
}), Ke = (e) => /* @__PURE__ */ p("span", {
	className: "material-symbols-rounded",
	children: e
});
function qe(e) {
	return {
		min: e.min,
		max: e.max,
		disabledWeekdays: e.disabledWeekdays,
		disabledDates: e.disabledDates,
		isDateDisabled: e.isDateDisabled
	};
}
function Je(e, t, n, r) {
	return typeof e == "string" && e ? e : t === "invalid" ? n : t === "unavailable" ? r : e;
}
function Ye(e) {
	let t = /^(\d{2}):(\d{2})$/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
var Xe = r(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: s, withTime: c = !1, minuteStep: l = 1, minTime: h, maxTime: g, required: _, disabled: v, readOnly: y, error: b, supportingText: x, placeholder: S, density: C, className: w, invalidText: T = c ? "Data e hora inválidas" : "Data inválida", unavailableText: E = "Data indisponível", unavailableTimeText: D = "Horário indisponível", openLabel: O = "Abrir calendário", onBlur: ee } = e, k = qe(e), A = ae(r), j = u(null), M = u(null), te = u(null), N = u(a), [P, F] = d(() => xe(a)), [ne, I] = d(null), [L, R] = d(!1), [z, oe] = d(!1), [B, se] = d(null), [ce, le] = d({
		hours: 0,
		minutes: 0
	}), [V, H] = d();
	o(() => {
		a !== N.current && (N.current = a, F(xe(a)), I(null));
	}, [a]);
	let U = (e) => {
		e !== N.current && (N.current = e, s(e));
	}, W = (t) => !ge(t.slice(0, 10), k) && (!c || we(t, {
		min: e.min,
		max: e.max,
		minTime: h,
		maxTime: g
	})), fe = (e) => {
		U(e), F(xe(e)), I(null);
	}, pe = (e) => {
		let t = ve(e.target.value, c);
		if (F(t), K(t).length < (c ? 12 : 8)) {
			I(null), U(null);
			return;
		}
		let n = be(t, c);
		n ? W(n) ? (I(null), U(n)) : (I("unavailable"), U(null)) : (I("invalid"), U(null));
	}, me = (e) => {
		let t = K(P).length;
		t > 0 && t < (c ? 12 : 8) && I("invalid"), ee?.(e);
	}, G = () => {
		v || y || (se(a?.slice(0, 10) ?? null), le(Se(a) ?? Ye(h) ?? {
			hours: 0,
			minutes: 0
		}), H(void 0), oe(Ve()), R(!0));
	}, he = (e) => {
		R(!1), e && j.current?.focus();
	}, _e = (e) => {
		c ? (se(e), H(void 0), requestAnimationFrame(() => te.current?.focus())) : (fe(e), he(!0));
	}, ye = () => {
		if (!B) return;
		let e = Ce(B, ce.hours, ce.minutes);
		W(e) ? (fe(e), he(!0)) : H(D);
	}, Te = (e) => {
		e.altKey && e.key === "ArrowDown" && (e.preventDefault(), G());
	};
	return /* @__PURE__ */ m(f, { children: [
		/* @__PURE__ */ p(de, {
			id: A,
			label: n,
			required: _,
			disabled: v,
			error: Je(b, ne, T, E),
			supportingText: x,
			placeholder: S ?? (c ? "dd/mm/aaaa hh:mm" : "dd/mm/aaaa"),
			density: C,
			className: w,
			focused: L,
			containerRef: (e) => {
				M.current = e;
			},
			trailing: /* @__PURE__ */ p(ue, {
				label: O,
				icon: Ke(c ? "event_upcoming" : "calendar_today"),
				disabled: v || y,
				"aria-haspopup": "dialog",
				"aria-expanded": L,
				onClick: G
			}),
			children: (e) => /* @__PURE__ */ p("input", {
				...e,
				ref: ie(t, j),
				inputMode: "numeric",
				autoComplete: "off",
				value: P,
				required: _,
				disabled: v,
				readOnly: y,
				onChange: pe,
				onBlur: me,
				onKeyDown: Te
			})
		}),
		i && /* @__PURE__ */ p("input", {
			type: "hidden",
			name: i,
			value: a ?? ""
		}),
		/* @__PURE__ */ m(He, {
			open: L,
			modal: z,
			anchor: M,
			title: c ? "Escolher data e hora" : "Escolher data",
			onClose: he,
			actions: c ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p(re, {
				variant: "text",
				onClick: () => he(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ p(re, {
				variant: "text",
				disabled: !B,
				onClick: ye,
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ p(Me, {
				rules: k,
				label: c ? "Data" : "Calendário",
				selected: B,
				autoFocus: !0,
				onSelect: _e
			}), c && /* @__PURE__ */ p(Ge, {
				ref: te,
				value: ce,
				minuteStep: l,
				error: V,
				onChange: (e) => {
					le(e), H(void 0);
				}
			})]
		})
	] });
}), Ze = r(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: s, minDays: c, maxDays: l, required: h, disabled: g, readOnly: _, error: v, supportingText: y, placeholder: b, density: x, className: S, invalidText: C = "Período inválido", unavailableText: w = "Período indisponível", openLabel: T = "Abrir calendário", onBlur: E } = e, D = qe(e), O = ae(r), ee = u(null), k = u(null), A = u(a), j = (e) => e.start ? `${xe(e.start)}${e.end ? ` – ${xe(e.end)}` : ""}` : "", [M, te] = d(() => j(a)), [N, P] = d(null), [F, ne] = d(!1), [re, I] = d(!1), [L, R] = d({
		start: null,
		end: null
	});
	o(() => {
		(a.start !== A.current.start || a.end !== A.current.end) && (A.current = a, te(j(a)), P(null));
	}, [a.start, a.end]);
	let z = (e) => {
		(e.start !== A.current.start || e.end !== A.current.end) && (A.current = e, s(e));
	}, oe = (e, t) => {
		let n = Te(e, t) + 1;
		return !(c !== void 0 && n < c || l !== void 0 && n > l);
	}, B = (e) => {
		let t = ye(e.target.value);
		te(t);
		let n = K(t), r = n.length >= 8 ? be(n.slice(0, 8)) : null, i = n.length === 16 ? be(n.slice(8, 16)) : null;
		n.length < 8 ? (P(null), z({
			start: null,
			end: null
		})) : !r || n.length === 16 && !i ? (P("invalid"), z({
			start: null,
			end: null
		})) : ge(r, D) || i && ge(i, D) ? (P("unavailable"), z({
			start: null,
			end: null
		})) : i && i < r ? (P("invalid"), z({
			start: null,
			end: null
		})) : i && !oe(r, i) ? (P("unavailable"), z({
			start: null,
			end: null
		})) : (P(null), z({
			start: r,
			end: i
		}));
	}, se = (e) => {
		let t = K(M).length;
		(t > 0 && t < 8 || t > 8 && t < 16) && P("invalid"), E?.(e);
	}, ce = () => {
		g || _ || (R(a), I(Ve()), ne(!0));
	}, le = (e) => {
		ne(!1), e && ee.current?.focus();
	}, V = !(!L.start || L.end), H = V ? {
		...D,
		isDateDisabled: (e) => {
			if (D.isDateDisabled?.(e)) return !0;
			if (e < L.start) return !1;
			let t = Te(L.start, e) + 1;
			return l !== void 0 && t > l || c !== void 0 && t < c;
		}
	} : D;
	return /* @__PURE__ */ m(f, { children: [
		/* @__PURE__ */ p(de, {
			id: O,
			label: n,
			required: h,
			disabled: g,
			error: Je(v, N, C, w),
			supportingText: y,
			placeholder: b ?? "dd/mm/aaaa – dd/mm/aaaa",
			density: x,
			className: S,
			focused: F,
			containerRef: (e) => {
				k.current = e;
			},
			trailing: /* @__PURE__ */ p(ue, {
				label: T,
				icon: Ke("date_range"),
				disabled: g || _,
				"aria-haspopup": "dialog",
				"aria-expanded": F,
				onClick: ce
			}),
			children: (e) => /* @__PURE__ */ p("input", {
				...e,
				ref: ie(t, ee),
				inputMode: "numeric",
				autoComplete: "off",
				value: M,
				required: h,
				disabled: g,
				readOnly: _,
				onChange: B,
				onBlur: se,
				onKeyDown: (e) => {
					e.altKey && e.key === "ArrowDown" && (e.preventDefault(), ce());
				}
			})
		}),
		i && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("input", {
			type: "hidden",
			name: `${i}[start]`,
			value: a.start ?? ""
		}), /* @__PURE__ */ p("input", {
			type: "hidden",
			name: `${i}[end]`,
			value: a.end ?? ""
		})] }),
		/* @__PURE__ */ p(He, {
			open: F,
			modal: re,
			anchor: k,
			title: "Escolher período",
			onClose: le,
			children: /* @__PURE__ */ p(Me, {
				rules: H,
				label: V ? "Escolha o fim do período" : "Escolha o início do período",
				rangeStart: L.start,
				rangeEnd: L.end,
				initial: L.end ?? L.start,
				autoFocus: !0,
				onSelect: (e) => {
					if (!L.start || L.end || e < L.start) {
						R({
							start: e,
							end: null
						});
						return;
					}
					let t = {
						start: L.start,
						end: e
					};
					R(t), z(t), te(j(t)), P(null), le(!0);
				}
			})
		})
	] });
}), Qe = {
	emptyState: "pgm-emptyState-OlmHA5",
	title: "pgm-title-xPfUfS",
	description: "pgm-description-oWwH1T",
	action: "pgm-action-dqxw1C",
	icon: "pgm-icon-qVCyhN"
}, $e = r(function(e, t) {
	let { icon: n, title: r, description: i, action: a, className: o, ...s } = e;
	return /* @__PURE__ */ m("div", {
		...s,
		ref: t,
		className: [Qe.emptyState, o].filter(Boolean).join(" "),
		children: [
			n && /* @__PURE__ */ p("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${Qe.icon}`,
				children: n
			}),
			/* @__PURE__ */ p("p", {
				className: Qe.title,
				children: r
			}),
			i && /* @__PURE__ */ p("p", {
				className: Qe.description,
				children: i
			}),
			a && /* @__PURE__ */ p("div", {
				className: Qe.action,
				children: a
			})
		]
	});
});
// src/components/internal/focus.ts
function et(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function tt(e) {
	return e.nodeType === Node.TEXT_NODE ? e.textContent ?? "" : e instanceof Element && e.getAttribute("aria-hidden") === "true" ? "" : Array.from(e.childNodes).map(tt).join("");
}
function nt(e, t, n) {
	if (e.length === 0) return null;
	let r = e.indexOf(t), i = r;
	if (n === "ArrowDown" || n === "ArrowRight") i = r < 0 ? 0 : (r + 1) % e.length;
	else if (n === "ArrowUp" || n === "ArrowLeft") i = r < 0 ? e.length - 1 : (r - 1 + e.length) % e.length;
	else if (n === "Home") i = 0;
	else if (n === "End") i = e.length - 1;
	else return null;
	return e[i].focus(), e[i];
}
function rt(e, t, n) {
	let r = e.indexOf(t), i = et(n), a = [...e.slice(r + 1), ...e.slice(0, r + 1)].find((e) => et(tt(e)).trim().startsWith(i));
	return a?.focus(), a ?? null;
}
var J = {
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
}, it = n(null), at = "[role^=\"menuitem\"]:not([aria-disabled=\"true\"])";
function ot(e) {
	return e ? Array.from(e.querySelectorAll(at)) : [];
}
function st(e) {
	return e.open ? /* @__PURE__ */ p(ct, { ...e }) : null;
}
function ct(e) {
	let { open: t, onClose: n, anchor: r, placement: a, label: o, renderLink: s, className: l, onKeyDown: u, children: d, ...f } = e, { ref: m } = Be({
		open: t,
		anchor: r,
		placement: a,
		onOutside: n
	}), h = i(() => {
		n(), r.current?.focus();
	}, [r, n]);
	c(() => {
		let e = ot(m.current);
		(e.find((e) => e.getAttribute("aria-checked") === "true" && e.getAttribute("role") === "menuitemradio") ?? e[0])?.focus();
	}, [m]);
	let g = (e) => {
		if (u?.(e), e.defaultPrevented) return;
		let t = ot(m.current);
		e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), h()) : e.key === "Tab" ? n() : nt(t, document.activeElement, e.key) ? e.preventDefault() : e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && rt(t, document.activeElement, e.key);
	};
	return /* @__PURE__ */ p(it.Provider, {
		value: {
			select: (e) => e === "navigate" ? n() : e ? h() : void 0,
			renderLink: s
		},
		children: /* @__PURE__ */ p("div", {
			...f,
			ref: m,
			role: "menu",
			"aria-label": o,
			tabIndex: -1,
			className: [
				Le.popover,
				J.menu,
				l
			].filter(Boolean).join(" "),
			onKeyDown: g,
			children: d
		})
	});
}
var lt = {
	item: "menuitem",
	checkbox: "menuitemcheckbox",
	radio: "menuitemradio"
}, ut = r(function(e, t) {
	let { icon: n, trailingIcon: r, supportingText: i, shortcut: o, type: s = "item", checked: c = !1, destructive: l = !1, closeOnSelect: u, onSelect: d, disabled: f = !1, onClick: m, className: h, children: g, ..._ } = e, v = a(it), y = s !== "item", b = y ? c ? "check" : void 0 : n;
	return /* @__PURE__ */ p("button", {
		..._,
		ref: t,
		type: "button",
		role: lt[s],
		tabIndex: -1,
		"aria-checked": y ? c : void 0,
		"aria-disabled": f || void 0,
		className: [
			J.item,
			l ? J.destructive : void 0,
			h
		].filter(Boolean).join(" "),
		onClick: (e) => {
			f ? e.preventDefault() : (m?.(e), e.defaultPrevented || (d?.(), v?.select(u ?? s !== "checkbox")));
		},
		children: dt({
			leading: b,
			selectable: y,
			trailingIcon: r,
			supportingText: i,
			shortcut: o,
			children: g
		})
	});
});
function dt({ leading: e, selectable: t, trailingIcon: n, supportingText: r, shortcut: i, children: a }) {
	return /* @__PURE__ */ m(f, { children: [
		(e || t) && /* @__PURE__ */ p("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${J.icon}`,
			children: e
		}),
		/* @__PURE__ */ m("span", {
			className: J.text,
			children: [/* @__PURE__ */ p("span", {
				className: J.label,
				children: a
			}), r && /* @__PURE__ */ p("span", {
				className: J.supporting,
				children: r
			})]
		}),
		i && /* @__PURE__ */ p("span", {
			className: J.shortcut,
			children: i
		}),
		n && /* @__PURE__ */ p("span", {
			"aria-hidden": "true",
			className: `material-symbols-rounded ${J.icon}`,
			children: n
		})
	] });
}
var ft = ({ children: e, ...t }) => /* @__PURE__ */ p("a", {
	...t,
	children: e
});
function pt(e) {
	let { href: t, icon: n, trailingIcon: r, supportingText: i, disabled: o = !1, renderLink: s, onClick: c, onKeyDown: l, className: u, children: d, ...f } = e, p = a(it);
	return (s ?? p?.renderLink ?? ft)({
		...f,
		href: t,
		role: "menuitem",
		tabIndex: -1,
		"aria-disabled": o || void 0,
		className: [J.item, u].filter(Boolean).join(" "),
		onClick: (e) => {
			o ? e.preventDefault() : (c?.(e), e.defaultPrevented || p?.select("navigate"));
		},
		onKeyDown: (e) => {
			l?.(e), e.defaultPrevented || e.key !== " " || (e.preventDefault(), e.currentTarget.click());
		},
		children: dt({
			leading: n,
			trailingIcon: r,
			supportingText: i,
			children: d
		})
	});
}
function mt() {
	return /* @__PURE__ */ p("div", {
		role: "separator",
		className: J.divider
	});
}
function ht({ label: e, children: t }) {
	let n = s();
	return /* @__PURE__ */ m("div", {
		role: "group",
		"aria-labelledby": n,
		className: J.group,
		children: [/* @__PURE__ */ p("div", {
			id: n,
			className: J.groupLabel,
			children: e
		}), t]
	});
}
var Y = {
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
}, gt = n({ navigate: () => void 0 }), _t = /* @__PURE__ */ p("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ p("path", { d: "M3 18v-2h13v2H3Zm16.6-1L14.6 12l5-5L21 8.4 17.4 12l3.6 3.6-1.4 1.4ZM3 13v-2h10v2H3Zm0-5V6h13v2H3Z" })
});
function vt(e) {
	let { label: t, variant: n = "standard", open: r = !1, onClose: i = () => void 0, closeLabel: a, headline: o, header: s, footer: c, renderLink: l, className: u, children: d, ...h } = e, g = n === "modal", _ = E(g && r, i), v = D("x", -1, i), y = /* @__PURE__ */ m(f, { children: [
		(a || s) && g && /* @__PURE__ */ m("div", {
			className: Y.header,
			children: [a && /* @__PURE__ */ p(ue, {
				label: a,
				icon: _t,
				onClick: i
			}), s]
		}),
		!g && s && /* @__PURE__ */ p("div", {
			className: Y.header,
			children: s
		}),
		/* @__PURE__ */ m("nav", {
			"aria-label": t,
			className: Y.nav,
			children: [o && /* @__PURE__ */ p("div", {
				className: Y.headline,
				children: o
			}), /* @__PURE__ */ p(gt.Provider, {
				value: {
					navigate: g ? i : () => void 0,
					renderLink: l
				},
				children: d
			})]
		}),
		c && /* @__PURE__ */ p("div", {
			className: Y.footer,
			children: c
		})
	] });
	return g ? /* @__PURE__ */ p("dialog", {
		...h,
		..._,
		"aria-label": t,
		className: [
			Y.drawer,
			Y.modal,
			u
		].filter(Boolean).join(" "),
		...v,
		children: y
	}) : /* @__PURE__ */ p("div", {
		...h,
		className: [
			Y.drawer,
			Y.standard,
			u
		].filter(Boolean).join(" "),
		children: y
	});
}
var yt = ({ children: e, ...t }) => /* @__PURE__ */ p("a", {
	...t,
	children: e
});
function bt(e) {
	let { href: t, icon: n, active: r = !1, badge: i, renderLink: o, onClick: s, className: c, children: l, ...u } = e, d = a(gt);
	return (o ?? d.renderLink ?? yt)({
		...u,
		href: t,
		"aria-current": r ? "page" : u["aria-current"],
		className: [
			Y.item,
			r ? Y.active : void 0,
			c
		].filter(Boolean).join(" "),
		onClick: (e) => {
			s?.(e), e.defaultPrevented || d.navigate();
		},
		children: /* @__PURE__ */ m(f, { children: [
			n && /* @__PURE__ */ p("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${Y.icon}`,
				children: n
			}),
			/* @__PURE__ */ p("span", {
				className: Y.label,
				children: l
			}),
			i != null && /* @__PURE__ */ p("span", {
				className: Y.badge,
				children: i
			})
		] })
	});
}
function xt({ label: e, children: t }) {
	let n = s();
	return /* @__PURE__ */ m("div", {
		role: "group",
		"aria-labelledby": n,
		className: Y.section,
		children: [/* @__PURE__ */ p("span", {
			id: n,
			className: Y.sectionLabel,
			children: e
		}), t]
	});
}
function St() {
	return /* @__PURE__ */ p("hr", { className: Y.divider });
}
var Ct = {
	rail: "pgm-rail-bvns5-",
	section: "pgm-section-9BctHN",
	sectionLabel: "pgm-sectionLabel-1jsZ5a",
	item: "pgm-item-XEXI9L",
	active: "pgm-active-U3hSUu",
	icon: "pgm-icon--hpb6P",
	label: "pgm-label-zCKyAC"
}, wt = ({ children: e, ...t }) => /* @__PURE__ */ p("a", {
	...t,
	children: e
});
function Tt({ label: t, sections: n, onNavigate: r, renderLink: i = wt, className: a }) {
	let o = s();
	return /* @__PURE__ */ p("nav", {
		"aria-label": t,
		className: [Ct.rail, a].filter(Boolean).join(" "),
		children: n.filter((e) => e.items.length > 0).map((t) => {
			let n = `${o}-${t.key}`;
			return /* @__PURE__ */ m("div", {
				role: "group",
				"aria-labelledby": n,
				className: Ct.section,
				children: [/* @__PURE__ */ p("span", {
					id: n,
					className: Ct.sectionLabel,
					children: t.label
				}), t.items.map((t) => /* @__PURE__ */ p(e, { children: i({
					href: t.href,
					className: [Ct.item, t.active ? Ct.active : void 0].filter(Boolean).join(" "),
					"aria-current": t.active ? "page" : void 0,
					onClick: r ? () => r() : void 0,
					children: /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${Ct.icon}`,
						children: t.icon
					}), /* @__PURE__ */ p("span", {
						className: Ct.label,
						children: t.label
					})] })
				}) }, t.key))]
			}, t.key);
		})
	});
}
// src/components/Pill/Pill.tsx
var Et = r(function({ selected: e, onChange: t, ...n }, r) {
	return /* @__PURE__ */ p(oe, {
		...n,
		ref: r,
		variant: "filter",
		selected: e,
		onSelectedChange: t
	});
});
// src/components/Progress/clamp.ts
function Dt(e) {
	return Number.isNaN(e) ? 0 : Math.min(100, Math.max(0, e));
}
var X = {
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
}, Ot = 4, kt = 4, At = r(function(e, t) {
	let { value: n, label: r, size: i = 40, className: a, style: o, ...s } = e, c = typeof n == "number", l = c ? Dt(n) : void 0, u = (i - Ot) / 2, d = 100 / (2 * Math.PI * u), f = Ot * d, h = kt * d, g = c ? Math.max(l - f, 0) : 0, _ = l + h + f / 2, v = c ? Math.max(100 - l - 2 * h - f, 0) : 0;
	return /* @__PURE__ */ p("div", {
		"aria-label": r,
		...s,
		ref: t,
		role: "progressbar",
		"aria-valuemin": c ? 0 : void 0,
		"aria-valuemax": c ? 100 : void 0,
		"aria-valuenow": l,
		className: [
			X.circular,
			c ? X.determinate : X.indeterminate,
			a
		].filter(Boolean).join(" "),
		style: {
			...o,
			"--_size": `${i}px`
		},
		children: /* @__PURE__ */ m("svg", {
			viewBox: `0 0 ${i} ${i}`,
			"aria-hidden": "true",
			focusable: "false",
			children: [
				c && l === 0 && /* @__PURE__ */ p("circle", {
					className: X.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				}),
				c && l > 0 && l < 100 && v > 0 && /* @__PURE__ */ p("circle", {
					className: X.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: `${v} 100`,
					strokeDashoffset: -_
				}),
				c && l > 0 && /* @__PURE__ */ p("circle", {
					className: X.arc,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: l === 100 ? "100 0" : `${g} 100`,
					strokeDashoffset: l === 100 ? 0 : -f / 2
				}),
				!c && /* @__PURE__ */ p("circle", {
					className: `${X.arc} ${X.spinner}`,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				})
			]
		})
	});
}), jt = r(function(e, t) {
	let { value: n, label: r, className: i, style: a, ...o } = e, s = typeof n == "number", c = s ? Dt(n) : void 0;
	return /* @__PURE__ */ p("div", {
		"aria-label": r,
		...o,
		ref: t,
		role: "progressbar",
		"aria-valuemin": s ? 0 : void 0,
		"aria-valuemax": s ? 100 : void 0,
		"aria-valuenow": c,
		className: [
			X.linear,
			s ? X.determinate : X.indeterminate,
			i
		].filter(Boolean).join(" "),
		style: {
			...a,
			...s ? {
				"--_value": `${c}%`,
				"--_track-start": c > 0 ? `calc(${c}% + 4px)` : "0px"
			} : {}
		},
		children: s ? /* @__PURE__ */ m(f, { children: [
			c > 0 && /* @__PURE__ */ p("span", { className: X.bar }),
			c < 100 && /* @__PURE__ */ p("span", { className: X.track }),
			c < 100 && /* @__PURE__ */ p("span", { className: X.stop })
		] }) : /* @__PURE__ */ m(f, { children: [
			/* @__PURE__ */ p("span", { className: X.track }),
			/* @__PURE__ */ p("span", { className: `${X.bar} ${X.primaryBar}` }),
			/* @__PURE__ */ p("span", { className: `${X.bar} ${X.secondaryBar}` })
		] })
	});
}), Mt = {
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
}, Nt = r(function(e, t) {
	let { id: n, label: r, error: i = !1, disabled: a, className: o, ...s } = e, c = ae(n);
	return /* @__PURE__ */ m("label", {
		htmlFor: c,
		className: [
			Mt.root,
			i ? Mt.error : void 0,
			a ? Mt.disabled : void 0,
			o
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ p("span", {
			className: Mt.control,
			children: /* @__PURE__ */ p("input", {
				...s,
				ref: t,
				id: c,
				type: "radio",
				disabled: a,
				className: Mt.input
			})
		}), r && /* @__PURE__ */ p("span", {
			className: Mt.label,
			children: r
		})]
	});
}), Pt = r(function(e, t) {
	let { id: n, label: r, name: i, options: a, value: o, defaultValue: s, onChange: c, onValueChange: l, onBlur: u, orientation: d = "vertical", disabled: f, required: h, error: g, supportingText: _, className: v, ...y } = e, b = ae(n), x = typeof g == "string" && g ? g : _, S = x ? `${b}-supporting` : void 0, C = !!g;
	return /* @__PURE__ */ m("fieldset", {
		...y,
		id: b,
		disabled: f,
		"aria-describedby": S,
		"aria-invalid": C || void 0,
		className: [
			Mt.group,
			C ? Mt.groupError : void 0,
			v
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ m("legend", {
				className: Mt.legend,
				children: [r, h && /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					children: " *"
				})]
			}),
			/* @__PURE__ */ p("div", {
				className: [Mt.options, d === "horizontal" ? Mt.horizontal : void 0].filter(Boolean).join(" "),
				children: a.map((e) => /* @__PURE__ */ p(Nt, {
					ref: t,
					id: `${b}-${e.value}`,
					name: i,
					value: e.value,
					label: e.label,
					disabled: f || e.disabled,
					required: h,
					error: C,
					checked: o === void 0 ? void 0 : o === e.value,
					defaultChecked: o === void 0 && s !== void 0 ? s === e.value : void 0,
					onChange: (t) => {
						c?.(t), t.target.checked && l?.(e.value);
					},
					onBlur: u
				}, e.value))
			}),
			x && /* @__PURE__ */ p("div", {
				id: S,
				className: Mt.supporting,
				children: x
			})
		]
	});
}), Ft = {
	group: "pgm-group-DDiQ4f",
	segment: "pgm-segment-z7WWtt",
	selected: "pgm-selected-iv6Cfo",
	label: "pgm-label-Zmq0-3",
	icon: "pgm-icon-Zq9ocw"
};
// src/components/SegmentedButton/SegmentedButton.tsx
function It(e) {
	let { options: t, label: n, density: r, disabled: i = !1, className: a } = e, o = u(null), s = e.multiple ? e.value : e.value === null ? [] : [e.value], c = (e) => s.includes(e), l = e.multiple ? void 0 : (t.find((e) => c(e.value) && !e.disabled) ?? t.find((e) => !e.disabled))?.value, d = (n) => {
		if (!(i || n.disabled)) {
			if (e.multiple) {
				let r = c(n.value) ? e.value.filter((e) => e !== n.value) : t.filter((t) => t.value === n.value || e.value.includes(t.value)).map((e) => e.value);
				e.onChange(r);
			} else c(n.value) || e.onChange(n.value);
		}
	};
	return /* @__PURE__ */ p("div", {
		ref: o,
		role: e.multiple ? "group" : "radiogroup",
		"aria-label": n,
		"aria-disabled": i || void 0,
		"data-pgm-density": r,
		className: [Ft.group, a].filter(Boolean).join(" "),
		onKeyDown: (n) => {
			if (e.multiple) return;
			let r = nt(Array.from(o.current?.querySelectorAll("[role=\"radio\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, n.key);
			if (r) {
				n.preventDefault();
				let e = t.find((e) => e.value === r.dataset.value);
				e && d(e);
			}
		},
		children: t.map((t) => {
			let n = c(t.value), r = i || t.disabled, a = n ? "check" : t.icon;
			return /* @__PURE__ */ m("button", {
				type: "button",
				"data-value": t.value,
				role: e.multiple ? void 0 : "radio",
				"aria-checked": e.multiple ? void 0 : n,
				"aria-pressed": e.multiple ? n : void 0,
				"aria-label": t.ariaLabel,
				"aria-disabled": r || void 0,
				tabIndex: e.multiple ? void 0 : t.value === l ? 0 : -1,
				className: [Ft.segment, n ? Ft.selected : void 0].filter(Boolean).join(" "),
				onClick: () => d(t),
				children: [a && /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Ft.icon}`,
					children: a
				}), t.label && /* @__PURE__ */ p("span", {
					className: Ft.label,
					children: t.label
				})]
			}, t.value);
		})
	});
}
var Z = {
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
	box: "pgm-box-mjp-7i",
	boxOn: "pgm-boxOn-ji-Tqn",
	group: "pgm-group-6wjfZY",
	groupLabel: "pgm-groupLabel-aQEyus",
	status: "pgm-status-O0PLSg",
	arrow: "pgm-arrow-w35wW4",
	arrowOpen: "pgm-arrowOpen-n7ObOP"
};
// src/components/Select/Select.tsx
function Lt(e) {
	return typeof e == "object" && !!e && Array.isArray(e.options);
}
var Rt = (e) => typeof e == "object" && e && "label" in e ? String(e.label) : String(e), zt = (e) => typeof e == "object" && e && "value" in e ? String(e.value) : String(e), Bt = (e) => /* @__PURE__ */ p("span", {
	className: "material-symbols-rounded",
	children: e
});
function Vt(e, t) {
	let { label: n, options: r = [], getOptionLabel: i = Rt, getOptionValue: a = zt, getOptionDescription: s, isOptionDisabled: c, searchable: h = !1, loadOptions: g, minQueryLength: _ = 0, debounce: v = 300, clearable: y = !1, placeholder: b, id: x, name: S, required: C, disabled: w = !1, error: T, supportingText: E, leadingIcon: D, density: O, className: ee, noOptionsText: k = "Nenhuma opção encontrada", loadingText: A = "Carregando opções", minQueryText: j, clearLabel: M = "Limpar seleção", onBlur: te } = e, N = ae(x), P = `${N}-listbox`, F = h || !!g, ne = e.multiple ? e.value : e.value === null ? [] : [e.value], re = new Set(ne.map(a)), I = ne.length > 0, L = u(null), R = u(null), z = u(null), [B, se] = d(!1), [ce, le] = d(null), [V, H] = d(-1), [U, W] = d([]), [fe, pe] = d(!1), me = u(0), G = ce ?? "", he = !!g && G.length < _;
	o(() => {
		if (!g || !B) return;
		if (he) {
			W([]), pe(!1);
			return;
		}
		let e = ++me.current;
		pe(!0);
		let t = setTimeout(() => {
			g(G).then((t) => {
				e === me.current && W(t);
			}).catch(() => {
				e === me.current && W([]);
			}).finally(() => {
				e === me.current && pe(!1);
			});
		}, G ? v : 0);
		return () => clearTimeout(t);
	}, [
		g,
		B,
		G,
		he,
		v
	]);
	let ge = g ? U : r, { rows: _e, flat: K } = l(() => {
		let e = h && !g && G ? et(G) : "", t = (t) => !e || et(i(t)).includes(e), n = [], r = [];
		return ge.forEach((e, i) => {
			if (Lt(e)) {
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
		ge,
		h,
		g,
		G,
		i
	]), ve = (e) => e >= 0 && e < K.length && !c?.(K[e]), ye = () => K.findIndex((e, t) => ve(t)), be = () => {
		for (let e = K.length - 1; e >= 0; --e) if (ve(e)) return e;
		return -1;
	}, xe = (e, t) => {
		for (let n = 1; n <= K.length; n += 1) {
			let r = (e + t * n + K.length) % K.length;
			if (ve(r)) return r;
		}
		return -1;
	};
	o(() => {
		B && V >= K.length && H(ye());
	}, [K.length, B]), o(() => {
		if (!B || V < 0) return;
		let e = document.getElementById(`${N}-option-${V}`);
		typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "nearest" });
	}, [
		V,
		B,
		N
	]);
	let Se = () => {
		se(!1), H(-1), le(null);
	}, { ref: Ce } = Be({
		open: B,
		anchor: R,
		matchWidth: !0,
		onOutside: Se
	}), we = (e) => {
		if (w || B) return;
		se(!0);
		let t = K.findIndex((e) => re.has(a(e)));
		H(e === "last" ? be() : t >= 0 && ve(t) ? t : ye());
	}, Te = (t) => {
		if (c?.(t)) return;
		let n = a(t);
		if (e.multiple) {
			let r = re.has(n) ? e.value.filter((e) => a(e) !== n) : [...e.value, t];
			e.onChange(r), F && le(null);
		} else e.onChange(t), Se();
	}, Ee = (t) => {
		e.multiple && (e.onChange(e.value.filter((e) => a(e) !== a(t))), L.current?.focus());
	}, De = () => {
		e.multiple ? e.onChange([]) : e.onChange(null), le(null), L.current?.focus();
	}, Oe = (t) => {
		let n = t.key;
		if (n === "ArrowDown" || n === "ArrowUp") t.preventDefault(), B ? H((e) => xe(e < 0 ? n === "ArrowDown" ? -1 : 0 : e, n === "ArrowDown" ? 1 : -1)) : we(n === "ArrowUp" ? "last" : "first");
		else if ((n === "Home" || n === "End") && B && !F) t.preventDefault(), H(n === "Home" ? ye() : be());
		else if (n === "Enter" || n === " " && !F) B && V >= 0 ? (t.preventDefault(), Te(K[V])) : !B && !F && (t.preventDefault(), we());
		else if (n === "Escape") B && (t.preventDefault(), t.stopPropagation(), Se());
		else if (n === "Tab") B && Se();
		else if (n === "Backspace" && e.multiple && F && !G && e.value.length) Ee(e.value[e.value.length - 1]);
		else if (!F && n.length === 1 && /\S/.test(n) && !t.ctrlKey && !t.metaKey && !t.altKey) {
			let e = et(n), t = V < 0 ? -1 : V;
			for (let n = 1; n <= K.length; n += 1) {
				let r = (t + n) % K.length;
				if (ve(r) && et(i(K[r])).startsWith(e)) {
					B || se(!0), H(r);
					break;
				}
			}
		}
	}, ke = !e.multiple && e.value !== null ? i(e.value) : "", Ae = e.multiple ? e.maxChips === void 0 ? e.value : e.value.slice(0, e.maxChips) : [], q = e.multiple ? e.value.length - Ae.length : 0, je = B && V >= 0 ? `${N}-option-${V}` : void 0, Me = e.multiple && (Ae.length > 0 || q > 0) && /* @__PURE__ */ m(f, { children: [Ae.map((e) => /* @__PURE__ */ p(oe, {
		variant: "input",
		disabled: w,
		tabIndex: -1,
		onRemove: () => Ee(e),
		removeLabel: `Remover ${i(e)}`,
		className: Z.chip,
		children: i(e)
	}, a(e))), q > 0 && /* @__PURE__ */ m("span", {
		className: Z.more,
		children: ["+", q]
	})] }), Ne = (t, n) => {
		let r = re.has(a(t)), o = !!c?.(t), l = s?.(t);
		return /* @__PURE__ */ m("div", {
			id: `${N}-option-${n}`,
			role: "option",
			"aria-selected": r,
			"aria-disabled": o || void 0,
			className: [
				Z.option,
				n === V ? Z.active : void 0,
				r ? Z.selected : void 0
			].filter(Boolean).join(" "),
			onMouseDown: (e) => e.preventDefault(),
			onMouseMove: () => {
				!o && n !== V && H(n);
			},
			onClick: () => Te(t),
			children: [e.multiple && /* @__PURE__ */ p("span", {
				"aria-hidden": "true",
				className: [Z.box, r ? Z.boxOn : void 0].filter(Boolean).join(" ")
			}), /* @__PURE__ */ m("span", {
				className: Z.optionText,
				children: [/* @__PURE__ */ p("span", {
					className: Z.optionLabel,
					children: i(t)
				}), l && /* @__PURE__ */ p("span", {
					className: Z.optionDescription,
					children: l
				})]
			})]
		}, `${a(t)}-${n}`);
	}, Pe = fe ? A : he ? j ?? `Digite pelo menos ${_} caracteres` : K.length === 0 ? k : null;
	return /* @__PURE__ */ m(f, { children: [
		/* @__PURE__ */ p(de, {
			id: N,
			label: n,
			required: C,
			disabled: w,
			error: T,
			supportingText: E,
			leadingIcon: D,
			placeholder: b,
			floating: I || B || !!G || e.multiple && I,
			focused: B,
			density: O,
			className: [
				ee,
				Z.select,
				e.multiple ? Z.multiple : void 0
			].filter(Boolean).join(" "),
			bodyClassName: e.multiple ? Z.body : void 0,
			containerRef: (e) => {
				R.current = e;
			},
			trailing: /* @__PURE__ */ m("span", {
				className: Z.trailing,
				children: [y && I && !w && /* @__PURE__ */ p(ue, {
					label: M,
					icon: Bt("close"),
					size: "extra-small",
					tabIndex: -1,
					onClick: De
				}), /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${Z.arrow} ${B ? Z.arrowOpen : ""}`,
					onMouseDown: (e) => {
						e.preventDefault(), B ? Se() : (L.current?.focus(), we());
					},
					children: "arrow_drop_down"
				})]
			}),
			children: (n) => F ? /* @__PURE__ */ m(f, { children: [Me, /* @__PURE__ */ p("input", {
				...n,
				ref: ie(t, L),
				role: "combobox",
				"aria-autocomplete": "list",
				"aria-expanded": B,
				"aria-controls": B ? P : void 0,
				"aria-activedescendant": je,
				autoComplete: "off",
				disabled: w,
				required: C && !I,
				value: ce ?? (B ? "" : ke),
				placeholder: I && e.multiple ? "" : n.placeholder,
				className: [n.className, Z.search].join(" "),
				onChange: (e) => {
					le(e.target.value), B || se(!0), H(0);
				},
				onClick: () => we(),
				onKeyDown: Oe,
				onBlur: (e) => {
					B || le(null), te?.(e);
				}
			})] }) : /* @__PURE__ */ m(f, { children: [Me, /* @__PURE__ */ p("div", {
				id: n.id,
				ref: ie(t, L),
				role: "combobox",
				tabIndex: w ? -1 : 0,
				"aria-labelledby": `${N}-label`,
				"aria-describedby": n["aria-describedby"],
				"aria-invalid": n["aria-invalid"],
				"aria-required": C || void 0,
				"aria-disabled": w || void 0,
				"aria-haspopup": "listbox",
				"aria-expanded": B,
				"aria-controls": B ? P : void 0,
				"aria-activedescendant": je,
				className: [n.className, Z.trigger].join(" "),
				onClick: () => B ? Se() : we(),
				onKeyDown: Oe,
				onBlur: te,
				children: ke || (!I && b ? /* @__PURE__ */ p("span", {
					className: Z.placeholder,
					children: b
				}) : null)
			})] })
		}),
		S && (e.multiple ? e.value.map((e) => /* @__PURE__ */ p("input", {
			type: "hidden",
			name: S,
			value: a(e)
		}, a(e))) : /* @__PURE__ */ p("input", {
			type: "hidden",
			name: S,
			value: e.value === null ? "" : a(e.value)
		})),
		B && /* @__PURE__ */ m("div", {
			ref: ie(Ce, z),
			id: P,
			role: "listbox",
			"aria-labelledby": `${N}-label`,
			"aria-multiselectable": e.multiple || void 0,
			"aria-busy": fe || void 0,
			className: `${Le.popover} ${Z.listbox}`,
			children: [
				fe && /* @__PURE__ */ p(jt, {
					label: A,
					className: Z.progress
				}),
				_e.map((e) => e.kind === "group" ? /* @__PURE__ */ m("div", {
					role: "group",
					"aria-labelledby": `${N}-group-${e.key}`,
					className: Z.group,
					children: [/* @__PURE__ */ p("div", {
						id: `${N}-group-${e.key}`,
						role: "presentation",
						className: Z.groupLabel,
						children: e.label
					}), e.options.map(({ option: e, index: t }) => Ne(e, t))]
				}, e.key) : Ne(e.option, e.index)),
				Pe && /* @__PURE__ */ p("div", {
					role: "status",
					className: Z.status,
					children: Pe
				})
			]
		})
	] });
}
var Ht = r(Vt), Ut = {
	skeleton: "pgm-skeleton-CB4uFW",
	pulse: "pgm-pulse-8RWFnB",
	text: "pgm-text--A8IFh",
	rect: "pgm-rect-do1uRo",
	circle: "pgm-circle-DYcl8F"
}, Wt = {
	text: Ut.text,
	rect: Ut.rect,
	circle: Ut.circle
};
function Gt({ shape: e = "text", width: t, height: n, className: r }) {
	return /* @__PURE__ */ p("span", {
		"aria-hidden": "true",
		className: [
			Ut.skeleton,
			Wt[e],
			r
		].filter(Boolean).join(" "),
		style: {
			width: t,
			height: n
		}
	});
}
var Kt = {
	region: "pgm-region-Y66iVb",
	snackbar: "pgm-snackbar-I-JX2X",
	enter: "pgm-enter-6rLKDE",
	message: "pgm-message-Xwrtgt",
	actions: "pgm-actions-Kx-izP",
	action: "pgm-action-juIsxJ",
	close: "pgm-close-A504Kf"
}, qt = /* @__PURE__ */ p("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ p("path", { d: "M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" })
});
function Jt({ message: e, onClose: t, duration: n, action: r, closeLabel: i, messageKey: a }) {
	let s = n ?? (r ? 8e3 : 4e3);
	return o(() => {
		if (!e || s === Infinity) return;
		let n = window.setTimeout(t, s);
		return () => window.clearTimeout(n);
	}, [
		e,
		a,
		s,
		t
	]), /* @__PURE__ */ p("div", {
		className: Kt.region,
		role: "status",
		"aria-live": "polite",
		children: e && /* @__PURE__ */ m("div", {
			className: Kt.snackbar,
			children: [/* @__PURE__ */ p("span", {
				className: Kt.message,
				children: e
			}), (r || i) && /* @__PURE__ */ m("span", {
				className: Kt.actions,
				children: [r && /* @__PURE__ */ p("button", {
					type: "button",
					className: Kt.action,
					onClick: () => {
						r.onClick(), t();
					},
					children: r.label
				}), i && /* @__PURE__ */ p(ue, {
					size: "small",
					label: i,
					icon: qt,
					className: Kt.close,
					onClick: t
				})]
			})]
		}, a)
	});
}
var Yt = n(null);
function Xt({ duration: e, closeLabel: t, children: n }) {
	let [r, a] = d([]), o = u(0), s = r[0], c = i((e) => {
		let t = typeof e == "string" ? { message: e } : e;
		o.current += 1;
		let n = o.current;
		a((e) => [...e, {
			...t,
			id: n
		}]);
	}, []), f = i(() => a((e) => e.slice(1)), []), h = l(() => ({
		show: c,
		dismiss: f
	}), [c, f]);
	return /* @__PURE__ */ m(Yt.Provider, {
		value: h,
		children: [n, /* @__PURE__ */ p(Jt, {
			message: s ? s.message : null,
			messageKey: s?.id,
			action: s?.action,
			duration: s?.duration ?? e,
			closeLabel: s?.closeLabel ?? t,
			onClose: f
		})]
	});
}
function Zt() {
	let e = a(Yt);
	if (!e) throw Error("useSnackbar precisa estar dentro de um SnackbarProvider.");
	return e;
}
var Qt = {
	tag: "pgm-tag-PW9rmB",
	dot: "pgm-dot-3stUL1",
	success: "pgm-success-iYRmcW",
	warning: "pgm-warning-qwxvaw",
	error: "pgm-error-fUOr0Y",
	info: "pgm-info-NJ1r0x",
	secondary: "pgm-secondary-3diook",
	neutral: "pgm-neutral-UKiuwX"
}, $t = {
	success: Qt.success,
	warning: Qt.warning,
	error: Qt.error,
	info: Qt.info,
	secondary: Qt.secondary,
	neutral: Qt.neutral
};
function en({ tone: e = "neutral", dot: t = !0, className: n, children: r, ...i }) {
	return /* @__PURE__ */ m("span", {
		...i,
		className: [
			Qt.tag,
			$t[e],
			n
		].filter(Boolean).join(" "),
		children: [t && /* @__PURE__ */ p("span", {
			"aria-hidden": "true",
			className: Qt.dot
		}), r]
	});
}
var tn = {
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
}, nn = r(function(e, t) {
	let { id: n, label: r, icons: i = !1, labelPlacement: a = "end", disabled: o, className: s, ...c } = e, l = ae(n);
	return /* @__PURE__ */ m("label", {
		htmlFor: l,
		className: [
			tn.root,
			i ? tn.withIcons : void 0,
			a === "start" ? tn.labelStart : void 0,
			o ? tn.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ m("span", {
			className: tn.track,
			children: [/* @__PURE__ */ p("input", {
				...c,
				ref: t,
				id: l,
				type: "checkbox",
				role: "switch",
				disabled: o,
				className: tn.input
			}), /* @__PURE__ */ p("span", {
				className: tn.handle,
				"aria-hidden": "true",
				children: i && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("span", {
					className: `material-symbols-rounded ${tn.icon} ${tn.on}`,
					children: "check"
				}), /* @__PURE__ */ p("span", {
					className: `material-symbols-rounded ${tn.icon} ${tn.off}`,
					children: "close"
				})] })
			})]
		}), r && /* @__PURE__ */ p("span", {
			className: tn.label,
			children: r
		})]
	});
}), Q = {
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
	paginationRange: "pgm-paginationRange-11i1Wn"
}, rn = {
	start: Q.alignStart,
	center: Q.alignCenter,
	end: Q.alignEnd
}, an = (e) => Array.from({ length: e }, (e, t) => t);
function on({ caption: e, columns: t, rows: n, rowKey: r, loading: i = !1, loadingRows: a = 5, emptyState: o, renderCompactRow: s, className: c }) {
	let l = !i && n.length === 0;
	return /* @__PURE__ */ m("div", {
		className: [Q.container, c].filter(Boolean).join(" "),
		"aria-busy": i,
		children: [
			/* @__PURE__ */ m("table", {
				className: [Q.table, s ? Q.hideOnCompact : void 0].filter(Boolean).join(" "),
				children: [
					/* @__PURE__ */ p("caption", {
						className: Q.visuallyHidden,
						children: e
					}),
					/* @__PURE__ */ p("thead", { children: /* @__PURE__ */ p("tr", { children: t.map((e) => /* @__PURE__ */ p("th", {
						scope: "col",
						className: `${Q.headerCell} ${rn[e.align ?? "start"]}`,
						style: e.width ? { width: e.width } : void 0,
						children: /* @__PURE__ */ p("span", {
							className: e.srOnlyHeader ? Q.visuallyHidden : void 0,
							children: e.header
						})
					}, e.key)) }) }),
					/* @__PURE__ */ m("tbody", { children: [i && an(a).map((e) => /* @__PURE__ */ p("tr", {
						className: Q.row,
						children: t.map((e) => /* @__PURE__ */ p("td", {
							className: Q.cell,
							children: /* @__PURE__ */ p(Gt, {})
						}, e.key))
					}, `skeleton-${e}`)), !i && n.map((e) => /* @__PURE__ */ p("tr", {
						className: Q.row,
						children: t.map((t) => /* @__PURE__ */ p("td", {
							className: `${Q.cell} ${rn[t.align ?? "start"]}`,
							children: t.render(e)
						}, t.key))
					}, r(e)))] })
				]
			}),
			s && /* @__PURE__ */ m("ul", {
				className: Q.compactList,
				"aria-label": e,
				children: [i && an(a).map((e) => /* @__PURE__ */ m("li", {
					className: Q.compactItem,
					children: [/* @__PURE__ */ p(Gt, {}), /* @__PURE__ */ p(Gt, { width: "50%" })]
				}, `skeleton-${e}`)), !i && n.map((e) => /* @__PURE__ */ p("li", {
					className: Q.compactItem,
					children: s(e)
				}, r(e)))]
			}),
			i && /* @__PURE__ */ p("span", {
				className: Q.visuallyHidden,
				role: "status",
				children: e
			}),
			l && o && /* @__PURE__ */ p("div", {
				className: Q.empty,
				children: typeof o == "string" ? /* @__PURE__ */ p($e, { title: o }) : o
			})
		]
	});
}
// src/components/Table/Pagination.tsx
var sn = (e, t, n) => `${e}–${t} de ${n}`, cn = (e) => /* @__PURE__ */ p("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ p("path", { d: e })
});
function ln({ page: e, perPage: t, total: n, onChange: r, disabled: i = !1, label: a = "Paginação", previousLabel: o = "Página anterior", nextLabel: s = "Próxima página", formatRange: c = sn }) {
	if (n <= t) return null;
	let l = Math.ceil(n / t), u = (e - 1) * t + 1, d = Math.min(e * t, n);
	return /* @__PURE__ */ m("nav", {
		className: Q.pagination,
		"aria-label": a,
		children: [
			/* @__PURE__ */ p("span", {
				className: Q.paginationRange,
				"aria-live": "polite",
				children: c(u, d, n)
			}),
			/* @__PURE__ */ p(ue, {
				label: o,
				tooltip: !0,
				disabled: i || e <= 1,
				onClick: () => r(e - 1),
				icon: cn("M14 18 8 12l6-6 1.4 1.4-4.6 4.6 4.6 4.6Z")
			}),
			/* @__PURE__ */ p(ue, {
				label: s,
				tooltip: !0,
				disabled: i || e >= l,
				onClick: () => r(e + 1),
				icon: cn("M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6Z")
			})
		]
	});
}
var $ = {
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
}, un = new Intl.NumberFormat("pt-BR");
function dn(e) {
	let { items: t, value: n, onChange: r, label: i, variant: a = "primary", scrollable: c = !1, keepMounted: l = !1, classNames: d = {}, className: f, ...h } = e, g = s().replace(/:/g, ""), _ = u(null), v = t.some((e) => e.content !== void 0), y = a === "primary" && t.some((e) => e.icon);
	o(() => {
		if (!c) return;
		let e = _.current?.querySelector("[aria-selected=\"true\"]");
		typeof e?.scrollIntoView == "function" && e.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		});
	}, [n, c]);
	let b = (e) => {
		if (![
			"ArrowLeft",
			"ArrowRight",
			"Home",
			"End"
		].includes(e.key)) return;
		let t = nt(Array.from(_.current?.querySelectorAll("[role=\"tab\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, e.key);
		t?.dataset.value && (e.preventDefault(), r(t.dataset.value));
	};
	return /* @__PURE__ */ m("div", {
		...h,
		className: [
			$.tabs,
			$[a],
			f
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ p("div", {
			ref: _,
			role: "tablist",
			"aria-label": i,
			className: [
				$.tablist,
				c ? $.scrollable : $.fixed,
				d.tablist
			].filter(Boolean).join(" "),
			onKeyDown: b,
			children: t.map((e) => {
				let t = e.value === n;
				return /* @__PURE__ */ p("button", {
					type: "button",
					role: "tab",
					id: `${g}-tab-${e.value}`,
					"data-value": e.value,
					"aria-selected": t,
					"aria-controls": e.content === void 0 ? void 0 : `${g}-panel-${e.value}`,
					"aria-disabled": e.disabled || void 0,
					tabIndex: t ? 0 : -1,
					className: [
						$.tab,
						y ? $.stacked : void 0,
						d.tab
					].filter(Boolean).join(" "),
					onClick: () => {
						!e.disabled && !t && r(e.value);
					},
					children: /* @__PURE__ */ m("span", {
						className: $.content,
						children: [e.icon && /* @__PURE__ */ p("span", {
							"aria-hidden": "true",
							className: `material-symbols-rounded ${$.icon}`,
							children: e.icon
						}), /* @__PURE__ */ m("span", {
							className: $.labelRow,
							children: [/* @__PURE__ */ p("span", {
								className: $.label,
								children: e.label
							}), typeof e.count == "number" && /* @__PURE__ */ p("span", {
								className: $.count,
								children: un.format(e.count)
							})]
						})]
					})
				}, e.value);
			})
		}), v && t.map((e) => {
			if (e.content === void 0) return null;
			let t = e.value === n;
			return !t && !l ? null : /* @__PURE__ */ p("div", {
				role: "tabpanel",
				id: `${g}-panel-${e.value}`,
				"aria-labelledby": `${g}-tab-${e.value}`,
				tabIndex: 0,
				hidden: !t,
				className: [$.panel, d.panel].filter(Boolean).join(" "),
				children: e.content
			}, e.value);
		})]
	});
}
// src/components/TextField/TextField.tsx
var fn = /* @__PURE__ */ new Set([
	"date",
	"time",
	"datetime-local",
	"month",
	"week"
]), pn = r(function(e, t) {
	let { id: n, label: r, supportingText: a, error: o, leadingIcon: s, trailingIcon: l, trailing: f, prefix: m, suffix: h, multiline: g = !1, rows: _ = 3, maxRows: v, density: y, className: b, placeholder: x, maxLength: S, value: C, defaultValue: w, onChange: T, disabled: E, required: D, type: O = "text", renderInput: ee, ...k } = e, A = ae(n), j = u(null), [M, te] = d(() => String(C ?? w ?? "").length), N = C === void 0 ? M : String(C).length, P = i(() => {
		let e = j.current;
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
		P(), C === void 0 && j.current && te(j.current.value.length);
	}, [P, C]);
	let F = (e) => {
		te(e.target.value.length), P(), T?.(e);
	}, ne = S === void 0 ? void 0 : `${N}/${S}`;
	return /* @__PURE__ */ p(de, {
		id: A,
		label: r,
		required: D,
		disabled: E,
		error: o,
		supportingText: a,
		leadingIcon: s,
		trailingIcon: l,
		trailing: f,
		prefix: m,
		suffix: h,
		placeholder: x,
		multiline: g,
		floating: fn.has(O),
		counter: ne,
		density: y,
		className: b,
		children: (e) => {
			let n = {
				...k,
				...e,
				ref: ie(t, j),
				value: C,
				defaultValue: w,
				maxLength: S,
				disabled: E,
				required: D,
				onChange: F
			};
			return g ? /* @__PURE__ */ p("textarea", {
				...n,
				rows: _
			}) : ee ? ee({
				...n,
				type: O
			}) : /* @__PURE__ */ p("input", {
				...n,
				type: O
			});
		}
	});
}), mn = {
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
function hn(e, t) {
	let [n, r] = d(!1);
	return o(() => {
		if (!e) return;
		let n = t?.current ?? null, i = n ?? window, a = () => r((n ? n.scrollTop : window.scrollY) > 0);
		return a(), i.addEventListener("scroll", a, { passive: !0 }), () => i.removeEventListener("scroll", a);
	}, [e, t]), n;
}
var gn = {
	small: mn.small,
	"center-aligned": mn.centerAligned
}, _n = r(function(e, t) {
	let { variant: n = "small", title: r, leading: i, actions: a, sticky: o = !1, scrolled: s, scrollTarget: c, className: l, children: u, ...d } = e, f = hn(s === void 0 && o, c), h = s ?? f;
	return /* @__PURE__ */ m("header", {
		...d,
		ref: t,
		"data-scrolled": h || void 0,
		className: [
			mn.bar,
			gn[n],
			o ? mn.sticky : void 0,
			l
		].filter(Boolean).join(" "),
		children: [
			i && /* @__PURE__ */ p("div", {
				className: mn.leading,
				children: i
			}),
			r && /* @__PURE__ */ p("div", {
				className: mn.title,
				children: r
			}),
			u && /* @__PURE__ */ p("div", {
				className: mn.content,
				children: u
			}),
			a && /* @__PURE__ */ p("div", {
				className: mn.actions,
				children: a
			})
		]
	});
});
export { b as Avatar, C as Badge, ee as BottomSheet, j as Breadcrumb, re as Button, L as Checkbox, oe as Chip, At as CircularProgress, Xe as DatePicker, Ze as DateRangePicker, Ie as Dialog, $e as EmptyState, ue as IconButton, jt as LinearProgress, st as Menu, mt as MenuDivider, ht as MenuGroup, ut as MenuItem, pt as MenuLinkItem, vt as NavigationDrawer, St as NavigationDrawerDivider, bt as NavigationDrawerItem, xt as NavigationDrawerSection, Tt as NavigationRail, ln as Pagination, Et as Pill, Nt as Radio, Pt as RadioGroup, It as SegmentedButton, Ht as Select, Gt as Skeleton, Jt as Snackbar, Xt as SnackbarProvider, en as StatusTag, nn as Switch, on as Table, dn as Tabs, pn as TextField, N as Tooltip, _n as TopAppBar, S as badgeText, v as initials, Zt as useSnackbar };

//# sourceMappingURL=index.js.map