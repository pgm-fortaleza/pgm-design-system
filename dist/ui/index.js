import { Fragment as e, cloneElement as t, createContext as n, forwardRef as r, useCallback as i, useContext as a, useEffect as o, useId as s, useLayoutEffect as c, useMemo as l, useRef as u, useState as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
var h = {
	breadcrumb: "pgm-breadcrumb-TVagKd",
	list: "pgm-list-0leIRP",
	item: "pgm-item-ZczhAj",
	link: "pgm-link-nDu8YG",
	text: "pgm-text-ZWlmP6",
	expand: "pgm-expand-G2JuZu",
	current: "pgm-current-EZHvh2",
	separator: "pgm-separator-qrUX-1"
}, g = (e, t) => /* @__PURE__ */ p("a", { ...t });
function _(e) {
	let { items: t, label: n = "Você está em", maxItems: r, expandLabel: i = "Mostrar o caminho completo", renderLink: a = g, className: s, ...c } = e, [l, f] = d(!1), _ = u(null), v = u(!1);
	o(() => {
		l && v.current && (v.current = !1, _.current?.querySelectorAll("li")[1]?.querySelector("a, [tabindex]")?.focus());
	}, [l]);
	let y = !l && r !== void 0 && r >= 2 && t.length > r ? [
		t[0],
		null,
		...t.slice(t.length - (r - 1))
	] : t;
	return /* @__PURE__ */ p("nav", {
		...c,
		"aria-label": n,
		className: [h.breadcrumb, s].filter(Boolean).join(" "),
		children: /* @__PURE__ */ p("ol", {
			ref: _,
			className: h.list,
			children: y.map((e, t) => {
				let n = t === y.length - 1;
				return /* @__PURE__ */ m("li", {
					className: h.item,
					children: [t > 0 && /* @__PURE__ */ p("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${h.separator}`,
						children: "chevron_right"
					}), e === null ? /* @__PURE__ */ p("button", {
						type: "button",
						className: h.expand,
						"aria-label": i,
						onClick: () => {
							v.current = !0, f(!0);
						},
						children: "…"
					}) : n || !e.href ? /* @__PURE__ */ p("span", {
						className: n ? h.current : h.text,
						"aria-current": n ? "page" : void 0,
						children: e.label
					}) : a(e, {
						href: e.href,
						className: h.link,
						children: e.label
					})]
				}, t);
			})
		})
	});
}
var v = {
	tooltip: "pgm-tooltip-UA7H96",
	open: "pgm-open-cK0c-u",
	surface: "pgm-surface-X2ssZV",
	top: "pgm-top-m2tnnD",
	topStart: "pgm-topStart-q0BZdz",
	topEnd: "pgm-topEnd-ogUJkO",
	bottom: "pgm-bottom-9Twz48",
	bottomStart: "pgm-bottomStart-EiTttZ",
	bottomEnd: "pgm-bottomEnd-bEOrLB"
}, y = {
	top: v.top,
	"top-start": v.topStart,
	"top-end": v.topEnd,
	bottom: v.bottom,
	"bottom-start": v.bottomStart,
	"bottom-end": v.bottomEnd
};
function b({ children: e, text: n, placement: r = "top", describes: i = !0, className: a }) {
	let [o, c] = d(!1), l = s(), u = i ? [e.props["aria-describedby"], l].filter(Boolean).join(" ") : e.props["aria-describedby"], f = [
		v.tooltip,
		y[r],
		o ? v.open : void 0,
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
			className: v.surface,
			id: l,
			role: "tooltip",
			"aria-hidden": !i || !o,
			children: n
		})]
	});
}
var x = {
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
}, S = {
	filled: x.filled,
	tonal: x.tonal,
	outlined: x.outlined,
	text: x.text,
	elevated: x.elevated
}, C = {
	"extra-small": x.extraSmall,
	small: x.small,
	medium: x.medium,
	large: x.large,
	"extra-large": x.extraLarge
}, w = r(function(e, t) {
	let { variant: n = "filled", size: r = "small", shape: i = "round", density: a, icon: o, trailingIcon: s, fullWidth: c = !1, disabled: l = !1, softDisabled: u = !1, selected: d, tooltip: h, tooltipPlacement: g = "top", className: _, children: v, "aria-label": y, ...w } = e, T = v === void 0, E = d !== void 0 && n !== "text", D = l || u, ee = [
		x.button,
		S[n],
		C[r],
		i === "square" ? x.square : x.round,
		E ? d ? x.selected : x.unselected : void 0,
		T ? x.iconOnly : void 0,
		c ? x.fullWidth : void 0,
		_
	].filter(Boolean).join(" "), O = /* @__PURE__ */ m(f, { children: [
		o && /* @__PURE__ */ p("span", {
			className: x.icon,
			"aria-hidden": "true",
			children: o
		}),
		T ? /* @__PURE__ */ p("span", {
			className: x.visuallyHidden,
			children: y
		}) : /* @__PURE__ */ p("span", {
			className: x.label,
			children: v
		}),
		s && /* @__PURE__ */ p("span", {
			className: x.icon,
			"aria-hidden": "true",
			children: s
		})
	] }), k = {
		"aria-label": T ? void 0 : y,
		"aria-pressed": E ? d : void 0,
		"data-pgm-density": a === void 0 ? void 0 : String(a),
		className: ee
	}, A;
	if ("href" in w && w.href !== void 0) {
		let { href: e, onClick: n, ...r } = w;
		A = /* @__PURE__ */ p("a", {
			...r,
			...k,
			ref: t,
			href: D ? void 0 : e,
			role: D ? "link" : r.role,
			"aria-disabled": D || void 0,
			tabIndex: l ? -1 : r.tabIndex,
			onClick: D ? (e) => e.preventDefault() : n,
			children: O
		});
	} else {
		let { type: e = "button", onClick: n, ...r } = w;
		A = /* @__PURE__ */ p("button", {
			...r,
			...k,
			ref: t,
			type: e,
			disabled: l,
			"aria-disabled": u || void 0,
			onClick: u ? (e) => e.preventDefault() : n,
			children: O
		});
	}
	return h == null || h === !1 ? A : /* @__PURE__ */ p(b, {
		text: h,
		placement: g,
		describes: !(T && h === y),
		children: A
	});
});
// src/components/internal/mergeRefs.ts
function T(...e) {
	return (t) => {
		for (let n of e) typeof n == "function" ? n(t) : n && (n.current = t);
	};
}
// src/components/internal/useStableId.ts
function E(e) {
	let t = s().replace(/:/g, "");
	return e ?? `pgm-${t}`;
}
var D = {
	root: "pgm-root-mY3qkL",
	error: "pgm-error-E-bmDc",
	control: "pgm-control-PxoNk8",
	input: "pgm-input-2kt-hM",
	disabled: "pgm-disabled-x7-egG",
	mark: "pgm-mark-MRzLEs",
	check: "pgm-check-4HYWnN",
	dash: "pgm-dash-5Dkdla",
	label: "pgm-label-cwRtIX"
}, ee = r(function(e, t) {
	let { id: n, label: r, indeterminate: i = !1, error: a = !1, disabled: o, className: s, ...l } = e, d = E(n), f = u(null);
	return c(() => {
		f.current && (f.current.indeterminate = i);
	}, [i]), /* @__PURE__ */ m("label", {
		htmlFor: d,
		className: [
			D.root,
			a ? D.error : void 0,
			o ? D.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ m("span", {
			className: D.control,
			children: [/* @__PURE__ */ p("input", {
				...l,
				ref: T(t, f),
				id: d,
				type: "checkbox",
				disabled: o,
				"aria-invalid": a || void 0,
				className: D.input
			}), /* @__PURE__ */ m("svg", {
				className: D.mark,
				viewBox: "0 0 18 18",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ p("path", {
					className: D.check,
					d: "M7.1 12.6 3.5 9l1.3-1.3 2.3 2.3 6.1-6.1 1.3 1.3Z"
				}), /* @__PURE__ */ p("rect", {
					className: D.dash,
					x: "4",
					y: "8",
					width: "10",
					height: "2"
				})]
			})]
		}), r && /* @__PURE__ */ p("span", {
			className: D.label,
			children: r
		})]
	});
}), O = {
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
}, k = (e, t) => /* @__PURE__ */ p("span", {
	"aria-hidden": "true",
	className: `material-symbols-rounded ${O.icon} ${t}`,
	children: e
}), A = r(function(e, t) {
	let { variant: n = "assist", icon: r, selected: i = !1, onSelectedChange: a, menu: o = !1, elevated: s = !1, onRemove: c, removeLabel: l, disabled: u = !1, type: d = "button", onClick: f, className: h, children: g, ..._ } = e, v = n === "filter", y = n === "input", b = v && i ? "check" : r, x = [
		O.chip,
		O[n],
		i ? O.selected : void 0,
		s ? O.elevated : void 0,
		b ? O.withLeading : void 0,
		o || y && c ? O.withTrailing : void 0,
		u ? O.disabled : void 0,
		h
	].filter(Boolean).join(" ");
	return y ? /* @__PURE__ */ m("span", {
		className: x,
		children: [
			b && k(b, O.leading),
			/* @__PURE__ */ p("button", {
				..._,
				ref: t,
				type: d,
				disabled: u,
				className: O.action,
				onClick: f,
				onKeyDown: (e) => {
					_.onKeyDown?.(e), c && !e.defaultPrevented && (e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: g
			}),
			c && /* @__PURE__ */ p("button", {
				type: "button",
				disabled: u,
				className: O.remove,
				"aria-label": l ?? (typeof g == "string" ? `Remover ${g}` : "Remover"),
				onClick: c,
				onKeyDown: (e) => {
					(e.key === "Backspace" || e.key === "Delete") && c();
				},
				children: k("close", O.trailing)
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
			b && k(b, O.leading),
			/* @__PURE__ */ p("span", {
				className: O.label,
				children: g
			}),
			o && k("arrow_drop_down", O.trailing)
		]
	});
}), j = {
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
}, M = {
	standard: j.standard,
	filled: j.filled,
	tonal: j.tonal,
	outlined: j.outlined
}, te = {
	"extra-small": j.extraSmall,
	small: j.small,
	medium: j.medium,
	large: j.large,
	"extra-large": j.extraLarge
}, ne = {
	narrow: j.narrow,
	default: void 0,
	wide: j.wide
}, N = r(function(e, t) {
	let { icon: n, label: r, variant: i = "standard", size: a = "small", width: o = "default", shape: s = "round", density: c, selected: l, softDisabled: u = !1, tooltip: d = !1, type: f = "button", className: h, onClick: g, ..._ } = e, v = l !== void 0, y = /* @__PURE__ */ m("button", {
		..._,
		ref: t,
		type: f,
		"aria-pressed": v ? l : void 0,
		"aria-disabled": u || void 0,
		"data-pgm-density": c === void 0 ? void 0 : String(c),
		onClick: u ? (e) => e.preventDefault() : g,
		className: [
			j.iconButton,
			M[i],
			te[a],
			ne[o],
			s === "square" ? j.square : j.round,
			v ? l ? j.selected : j.unselected : void 0,
			h
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ p("span", {
			className: j.icon,
			"aria-hidden": "true",
			children: n
		}), /* @__PURE__ */ p("span", {
			className: j.visuallyHidden,
			children: r
		})]
	});
	return d ? /* @__PURE__ */ p(b, {
		text: r,
		describes: !1,
		placement: d === !0 ? "top" : d,
		children: y
	}) : y;
}), P = {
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
function re(e) {
	let { id: t, label: n, required: r = !1, disabled: i = !1, error: a = !1, supportingText: o, leadingIcon: s, trailingIcon: c, trailing: l, prefix: d, suffix: f, placeholder: h, multiline: g = !1, floating: _ = !1, focused: v = !1, counter: y, density: b, className: x, containerClassName: S, bodyClassName: C, containerRef: w, children: T } = e, E = u(null), D = typeof a == "string" && a ? a : o, ee = D || y !== void 0 ? `${t}-supporting` : void 0, O = !!a, k = O && !c && !l;
	return /* @__PURE__ */ m("div", {
		"data-pgm-density": b,
		className: [
			P.field,
			O ? P.error : void 0,
			i ? P.disabled : void 0,
			g ? P.multiline : void 0,
			_ ? P.floating : void 0,
			v ? P.focused : void 0,
			s ? P.withLeading : void 0,
			c || l || k ? P.withTrailing : void 0,
			x
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ m("div", {
			ref: (e) => {
				E.current = e, w?.(e);
			},
			className: [P.container, S].filter(Boolean).join(" "),
			onMouseDown: (e) => {
				let t = e.target;
				i || t.closest("input, textarea, button, a, [role='combobox'], [tabindex]") || (e.preventDefault(), E.current?.querySelector(`.${P.control}`)?.focus());
			},
			children: [
				s && /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${P.icon}`,
					children: s
				}),
				/* @__PURE__ */ m("div", {
					className: [P.body, C].filter(Boolean).join(" "),
					children: [
						d && /* @__PURE__ */ p("span", {
							className: P.affix,
							children: d
						}),
						T({
							id: t,
							className: P.control,
							placeholder: h || " ",
							"aria-describedby": ee,
							"aria-invalid": O || void 0
						}),
						f && /* @__PURE__ */ p("span", {
							className: P.affix,
							children: f
						})
					]
				}),
				l,
				(c || k) && /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${P.icon} ${k ? P.errorIcon : ""}`,
					children: c ?? "error"
				}),
				/* @__PURE__ */ m("label", {
					id: `${t}-label`,
					htmlFor: t,
					className: P.label,
					children: [n, r && /* @__PURE__ */ p("span", {
						"aria-hidden": "true",
						className: P.required,
						children: " *"
					})]
				}),
				/* @__PURE__ */ p("fieldset", {
					"aria-hidden": "true",
					className: P.outline,
					children: /* @__PURE__ */ p("legend", {
						className: P.legend,
						children: /* @__PURE__ */ m("span", { children: [n, r ? " *" : ""] })
					})
				})
			]
		}), ee && /* @__PURE__ */ m("div", {
			id: ee,
			className: P.supporting,
			children: [/* @__PURE__ */ p("span", { children: D }), y !== void 0 && /* @__PURE__ */ p("span", {
				className: P.counter,
				children: y
			})]
		})]
	});
}
// src/components/DatePicker/dates.ts
var F = (e, t = 2) => String(e).padStart(t, "0");
function I({ year: e, month: t, day: n }) {
	return `${F(e, 4)}-${F(t + 1)}-${F(n)}`;
}
function L(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})/.exec(e ?? "");
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]) - 1, i = Number(t[3]), a = new Date(n, r, i, 12);
	return a.getFullYear() !== n || a.getMonth() !== r || a.getDate() !== i ? null : {
		year: n,
		month: r,
		day: i
	};
}
function R(e, t) {
	let n = new Date(e.year, e.month, e.day + t, 12);
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: n.getDate()
	};
}
function ie(e, t) {
	let n = new Date(e.year, e.month + t, 1, 12), r = z(n.getFullYear(), n.getMonth());
	return {
		year: n.getFullYear(),
		month: n.getMonth(),
		day: Math.min(e.day, r)
	};
}
function z(e, t) {
	return new Date(e, t + 1, 0, 12).getDate();
}
function B(e) {
	return new Date(e.year, e.month, e.day, 12).getDay();
}
function ae() {
	let e = /* @__PURE__ */ new Date();
	return {
		year: e.getFullYear(),
		month: e.getMonth(),
		day: e.getDate()
	};
}
function oe(e, t) {
	let n = L(e);
	return !n || t.min && e < t.min.slice(0, 10) || t.max && e > t.max.slice(0, 10) || t.disabledWeekdays?.includes(B(n)) || t.disabledDates?.includes(e) ? !0 : !!t.isDateDisabled?.(e);
}
function se(e, t) {
	let n = B({
		year: e,
		month: t,
		day: 1
	}), r = z(e, t), i = Array.from({ length: n }, () => null);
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
function V(e) {
	return e.replace(/\D/g, "");
}
function ce(e, t = !1) {
	let n = V(e).slice(0, t ? 12 : 8), r = n.slice(0, 2);
	return n.length > 2 && (r += `/${n.slice(2, 4)}`), n.length > 4 && (r += `/${n.slice(4, 8)}`), t && n.length > 8 && (r += ` ${n.slice(8, 10)}`), t && n.length > 10 && (r += `:${n.slice(10, 12)}`), r;
}
function le(e) {
	let t = V(e).slice(0, 16), n = ce(t.slice(0, 8));
	return t.length > 8 ? `${n} – ${ce(t.slice(8))}` : n;
}
function ue(e, t = !1) {
	let n = V(e);
	if (n.length !== (t ? 12 : 8)) return null;
	let r = `${n.slice(4, 8)}-${n.slice(2, 4)}-${n.slice(0, 2)}`;
	if (!L(r)) return null;
	if (!t) return r;
	let i = Number(n.slice(8, 10)), a = Number(n.slice(10, 12));
	return i > 23 || a > 59 ? null : `${r}T${n.slice(8, 10)}:${n.slice(10, 12)}`;
}
function H(e) {
	let t = L(e);
	if (!t || !e) return "";
	let n = `${F(t.day)}/${F(t.month + 1)}/${F(t.year, 4)}`, r = /T(\d{2}):(\d{2})/.exec(e);
	return r ? `${n} ${r[1]}:${r[2]}` : n;
}
function de(e) {
	let t = /T(\d{2}):(\d{2})/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
function fe(e, t, n) {
	return `${e.slice(0, 10)}T${F(t)}:${F(n)}`;
}
function pe(e, t) {
	let n = e.slice(11, 16);
	return !(t.minTime && n < t.minTime || t.maxTime && n > t.maxTime || t.min && t.min.length > 10 && e < t.min || t.max && t.max.length > 10 && e > t.max);
}
function me(e, t) {
	let n = L(e), r = L(t);
	if (!n || !r) return 0;
	let i = new Date(r.year, r.month, r.day, 12).getTime() - new Date(n.year, n.month, n.day, 12).getTime();
	return Math.round(i / 864e5);
}
var he = new Intl.DateTimeFormat("pt-BR", {
	month: "long",
	year: "numeric"
}), ge = new Intl.DateTimeFormat("pt-BR", {
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric"
});
function U(e, t) {
	let n = he.format(new Date(e, t, 1, 12));
	return n.charAt(0).toUpperCase() + n.slice(1);
}
function _e(e) {
	return ge.format(new Date(e.year, e.month, e.day, 12));
}
var ve = [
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
], W = {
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
}, G = (e) => /* @__PURE__ */ p("span", {
	className: "material-symbols-rounded",
	children: e
});
function ye(e) {
	let { rules: t, selected: n, rangeStart: r, rangeEnd: i, initial: a, autoFocus: s = !1, label: l, onSelect: f } = e, h = ae(), g = I(h), _ = L(a) ?? L(n) ?? L(r) ?? be(h, t), [v, y] = d(_), [b, x] = d("days"), S = u(null), C = u(null), w = u(s);
	o(() => {
		w.current && b === "days" && S.current?.querySelector(`[data-date="${I(v)}"]`)?.focus();
	}, [v, b]), c(() => {
		if (b !== "years") return;
		let e = C.current?.querySelector(`[data-year="${v.year}"]`);
		e?.focus(), typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "center" });
	}, [b, v.year]);
	let T = L(t.min), E = L(t.max), D = T?.year ?? h.year - 100, ee = E?.year ?? h.year + 20, O = T !== null && (v.year < T.year || v.year === T.year && v.month <= T.month), k = E !== null && (v.year > E.year || v.year === E.year && v.month >= E.month), A = (e) => {
		w.current = !0, y(e);
	}, j = (e) => {
		let n = {
			ArrowLeft: () => R(v, -1),
			ArrowRight: () => R(v, 1),
			ArrowUp: () => R(v, -7),
			ArrowDown: () => R(v, 7),
			Home: () => R(v, -B(v)),
			End: () => R(v, 6 - B(v)),
			PageUp: () => ie(v, e.shiftKey ? -12 : -1),
			PageDown: () => ie(v, e.shiftKey ? 12 : 1)
		};
		if (n[e.key]) e.preventDefault(), A(n[e.key]());
		else if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			let n = I(v);
			oe(n, t) || f(n);
		}
	}, M = (e) => !!(r && i && e > r && e < i);
	return /* @__PURE__ */ m("div", {
		className: W.calendar,
		children: [/* @__PURE__ */ m("div", {
			className: W.header,
			children: [/* @__PURE__ */ m("button", {
				type: "button",
				className: W.period,
				"aria-label": b === "days" ? `${U(v.year, v.month)}, escolher ano` : "Voltar para os dias",
				onClick: () => x((e) => e === "days" ? "years" : "days"),
				children: [U(v.year, v.month), /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${W.periodIcon}`,
					children: b === "days" ? "arrow_drop_down" : "arrow_drop_up"
				})]
			}), b === "days" && /* @__PURE__ */ m("span", {
				className: W.nav,
				children: [/* @__PURE__ */ p(N, {
					label: "Mês anterior",
					icon: G("chevron_left"),
					disabled: O,
					onClick: () => A(ie(v, -1))
				}), /* @__PURE__ */ p(N, {
					label: "Próximo mês",
					icon: G("chevron_right"),
					disabled: k,
					onClick: () => A(ie(v, 1))
				})]
			})]
		}), b === "years" ? /* @__PURE__ */ p("div", {
			ref: C,
			className: W.years,
			role: "group",
			"aria-label": "Anos",
			children: Array.from({ length: ee - D + 1 }, (e, t) => D + t).map((e) => /* @__PURE__ */ p("button", {
				type: "button",
				"data-year": e,
				"aria-pressed": e === v.year,
				className: [W.year, e === h.year ? W.current : void 0].filter(Boolean).join(" "),
				onClick: () => {
					w.current = !0, y(be({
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
			"aria-label": `${l}, ${U(v.year, v.month)}`,
			className: W.grid,
			onKeyDown: j,
			children: [/* @__PURE__ */ p("thead", { children: /* @__PURE__ */ p("tr", { children: ve.map((e) => /* @__PURE__ */ p("th", {
				scope: "col",
				abbr: e.long,
				className: W.weekday,
				children: e.short
			}, e.long)) }) }), /* @__PURE__ */ p("tbody", { children: se(v.year, v.month).map((e, a) => /* @__PURE__ */ p("tr", { children: e.map((e, a) => {
				if (!e) return /* @__PURE__ */ p("td", { className: W.empty }, a);
				let o = I(e), s = oe(o, t), c = o === n || o === r || o === i, l = o === I(v);
				return /* @__PURE__ */ p("td", {
					role: "gridcell",
					"data-date": o,
					tabIndex: l ? 0 : -1,
					"aria-selected": c,
					"aria-disabled": s || void 0,
					"aria-current": o === g ? "date" : void 0,
					"aria-label": _e(e),
					className: [
						W.day,
						c ? W.selected : void 0,
						o === g ? W.today : void 0,
						M(o) ? W.inRange : void 0,
						o === r && i ? W.rangeStart : void 0,
						o === i && r ? W.rangeEnd : void 0
					].filter(Boolean).join(" "),
					onClick: () => {
						A(e), s || f(o);
					},
					children: /* @__PURE__ */ p("span", {
						className: W.dayLabel,
						children: e.day
					})
				}, o);
			}) }, a)) })]
		})]
	});
}
function be(e, t) {
	let n = I(e);
	return t.min && n < t.min.slice(0, 10) ? L(t.min) ?? e : t.max && n > t.max.slice(0, 10) ? L(t.max) ?? e : e;
}
var K = {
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
}, xe = {
	small: K.small,
	medium: K.medium,
	large: K.large
};
function Se({ open: e, onClose: t, title: n, icon: r, closeLabel: i, actions: a, headerActions: c, size: l = "medium", dismissible: d = !0, className: f, classNames: h = {}, children: g, ..._ }) {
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
			K.dialog,
			xe[l],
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
			className: [K.surface, h.surface].filter(Boolean).join(" "),
			children: [
				(n || i || c) && /* @__PURE__ */ m("div", {
					className: [K.header, h.header].filter(Boolean).join(" "),
					children: [
						r && /* @__PURE__ */ p("span", {
							className: K.icon,
							"aria-hidden": "true",
							children: r
						}),
						n && /* @__PURE__ */ p("h2", {
							id: b,
							className: [K.title, h.title].filter(Boolean).join(" "),
							children: n
						}),
						c,
						i && /* @__PURE__ */ p(N, {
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
					className: [K.content, h.content].filter(Boolean).join(" "),
					children: g
				}),
				a && /* @__PURE__ */ p("div", {
					className: [K.actions, h.actions].filter(Boolean).join(" "),
					children: a
				})
			]
		})
	});
}
var Ce = { popover: "pgm-popover-Ok1tfm" }, we = 8;
function Te(e) {
	try {
		return e.matches(":popover-open");
	} catch {
		return !1;
	}
}
function Ee(e) {
	let { open: t, anchor: n, onOutside: r, placement: a = "bottom-start", offset: s = 4, matchWidth: l = !1 } = e, d = u(null), f = u(r);
	f.current = r;
	let p = i(() => {
		let e = d.current, t = n.current;
		if (!e || !t) return;
		let r = t.getBoundingClientRect();
		l && (e.style.minWidth = `${r.width}px`), e.style.top = "0px", e.style.left = "0px";
		let i = e.offsetWidth, o = e.offsetHeight, [c, u] = a.split("-"), f = r.bottom + s, p = r.top - s - o, m = f + o <= window.innerHeight - we, h = p >= we, g = c === "bottom" ? m || !h ? f : p : h || !m ? p : f;
		g = Math.max(we, Math.min(g, window.innerHeight - o - we));
		let _ = u === "start" ? r.left : r.right - i;
		_ = Math.max(we, Math.min(_, window.innerWidth - i - we)), e.style.top = `${g}px`, e.style.left = `${_}px`;
	}, [
		n,
		a,
		s,
		l
	]);
	return c(() => {
		let e = d.current;
		if (e && t) return typeof e.showPopover == "function" && (e.hasAttribute("popover") || e.setAttribute("popover", "manual"), Te(e) || e.showPopover()), p(), () => {
			typeof e.hidePopover == "function" && Te(e) && e.hidePopover();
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
function De() {
	return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(pointer: coarse)").matches;
}
function Oe(e) {
	return e.open ? e.modal ? /* @__PURE__ */ p(Se, {
		open: !0,
		title: e.title,
		onClose: () => e.onClose(!0),
		actions: e.actions,
		size: "small",
		children: /* @__PURE__ */ p("div", {
			className: W.modalBody,
			children: e.children
		})
	}) : /* @__PURE__ */ p(ke, { ...e }) : null;
}
function ke({ open: e, anchor: t, title: n, onClose: r, actions: i, children: a }) {
	let { ref: o } = Ee({
		open: e,
		anchor: t,
		onOutside: () => r(!1)
	});
	return /* @__PURE__ */ m("div", {
		ref: o,
		role: "dialog",
		"aria-label": n,
		className: `${Ce.popover} ${W.surface}`,
		onKeyDown: (e) => {
			e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), r(!0));
		},
		children: [a, i && /* @__PURE__ */ p("div", {
			className: W.actions,
			children: i
		})]
	});
}
// src/components/DatePicker/TimeInput.tsx
var Ae = (e) => String(e).padStart(2, "0"), je = r(function(e, t) {
	let { value: n, onChange: r, minuteStep: i = 1, error: a } = e, o = E(), [s, c] = d(null), [l, u] = d(null), f = (e, t) => {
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
		className: W.time,
		role: "group",
		"aria-labelledby": `${o}-label`,
		"aria-describedby": a ? `${o}-error` : void 0,
		children: [
			/* @__PURE__ */ p("span", {
				id: `${o}-label`,
				className: W.timeLabel,
				children: "Horário"
			}),
			/* @__PURE__ */ m("div", {
				className: W.timeFields,
				children: [
					/* @__PURE__ */ m("label", {
						className: W.timePart,
						children: [/* @__PURE__ */ p("input", {
							ref: t,
							className: W.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Hora",
							value: s ?? Ae(n.hours),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								c(e.target.value), e.target.value.length === 2 && g("hours", e.target.value);
							},
							onBlur: (e) => {
								g("hours", e.target.value), c(null);
							},
							onKeyDown: h("hours")
						}), /* @__PURE__ */ p("span", {
							className: W.timeHint,
							children: "Hora"
						})]
					}),
					/* @__PURE__ */ p("span", {
						"aria-hidden": "true",
						className: W.timeSeparator,
						children: ":"
					}),
					/* @__PURE__ */ m("label", {
						className: W.timePart,
						children: [/* @__PURE__ */ p("input", {
							className: W.timeBox,
							inputMode: "numeric",
							maxLength: 2,
							"aria-label": "Minuto",
							value: l ?? Ae(n.minutes),
							onFocus: (e) => e.currentTarget.select(),
							onChange: (e) => {
								u(e.target.value), e.target.value.length === 2 && g("minutes", e.target.value);
							},
							onBlur: (e) => {
								g("minutes", e.target.value), u(null);
							},
							onKeyDown: h("minutes")
						}), /* @__PURE__ */ p("span", {
							className: W.timeHint,
							children: "Minuto"
						})]
					})
				]
			}),
			a && /* @__PURE__ */ p("span", {
				id: `${o}-error`,
				className: W.timeError,
				role: "alert",
				children: a
			})
		]
	});
}), Me = (e) => /* @__PURE__ */ p("span", {
	className: "material-symbols-rounded",
	children: e
});
function Ne(e) {
	return {
		min: e.min,
		max: e.max,
		disabledWeekdays: e.disabledWeekdays,
		disabledDates: e.disabledDates,
		isDateDisabled: e.isDateDisabled
	};
}
function Pe(e, t, n, r) {
	return typeof e == "string" && e ? e : t === "invalid" ? n : t === "unavailable" ? r : e;
}
function Fe(e) {
	let t = /^(\d{2}):(\d{2})$/.exec(e ?? "");
	return t ? {
		hours: Number(t[1]),
		minutes: Number(t[2])
	} : null;
}
var Ie = r(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: s, withTime: c = !1, minuteStep: l = 1, minTime: h, maxTime: g, required: _, disabled: v, readOnly: y, error: b, supportingText: x, placeholder: S, density: C, className: D, invalidText: ee = c ? "Data e hora inválidas" : "Data inválida", unavailableText: O = "Data indisponível", unavailableTimeText: k = "Horário indisponível", openLabel: A = "Abrir calendário", onBlur: j } = e, M = Ne(e), te = E(r), ne = u(null), P = u(null), F = u(null), I = u(a), [L, R] = d(() => H(a)), [ie, z] = d(null), [B, ae] = d(!1), [se, le] = d(!1), [me, he] = d(null), [ge, U] = d({
		hours: 0,
		minutes: 0
	}), [_e, ve] = d();
	o(() => {
		a !== I.current && (I.current = a, R(H(a)), z(null));
	}, [a]);
	let W = (e) => {
		e !== I.current && (I.current = e, s(e));
	}, G = (t) => !oe(t.slice(0, 10), M) && (!c || pe(t, {
		min: e.min,
		max: e.max,
		minTime: h,
		maxTime: g
	})), be = (e) => {
		W(e), R(H(e)), z(null);
	}, K = (e) => {
		let t = ce(e.target.value, c);
		if (R(t), V(t).length < (c ? 12 : 8)) {
			z(null), W(null);
			return;
		}
		let n = ue(t, c);
		n ? G(n) ? (z(null), W(n)) : (z("unavailable"), W(null)) : (z("invalid"), W(null));
	}, xe = (e) => {
		let t = V(L).length;
		t > 0 && t < (c ? 12 : 8) && z("invalid"), j?.(e);
	}, Se = () => {
		v || y || (he(a?.slice(0, 10) ?? null), U(de(a) ?? Fe(h) ?? {
			hours: 0,
			minutes: 0
		}), ve(void 0), le(De()), ae(!0));
	}, Ce = (e) => {
		ae(!1), e && ne.current?.focus();
	}, we = (e) => {
		c ? (he(e), ve(void 0), requestAnimationFrame(() => F.current?.focus())) : (be(e), Ce(!0));
	}, Te = () => {
		if (!me) return;
		let e = fe(me, ge.hours, ge.minutes);
		G(e) ? (be(e), Ce(!0)) : ve(k);
	}, Ee = (e) => {
		e.altKey && e.key === "ArrowDown" && (e.preventDefault(), Se());
	};
	return /* @__PURE__ */ m(f, { children: [
		/* @__PURE__ */ p(re, {
			id: te,
			label: n,
			required: _,
			disabled: v,
			error: Pe(b, ie, ee, O),
			supportingText: x,
			placeholder: S ?? (c ? "dd/mm/aaaa hh:mm" : "dd/mm/aaaa"),
			density: C,
			className: D,
			focused: B,
			containerRef: (e) => {
				P.current = e;
			},
			trailing: /* @__PURE__ */ p(N, {
				label: A,
				icon: Me(c ? "event_upcoming" : "calendar_today"),
				disabled: v || y,
				"aria-haspopup": "dialog",
				"aria-expanded": B,
				onClick: Se
			}),
			children: (e) => /* @__PURE__ */ p("input", {
				...e,
				ref: T(t, ne),
				inputMode: "numeric",
				autoComplete: "off",
				value: L,
				required: _,
				disabled: v,
				readOnly: y,
				onChange: K,
				onBlur: xe,
				onKeyDown: Ee
			})
		}),
		i && /* @__PURE__ */ p("input", {
			type: "hidden",
			name: i,
			value: a ?? ""
		}),
		/* @__PURE__ */ m(Oe, {
			open: B,
			modal: se,
			anchor: P,
			title: c ? "Escolher data e hora" : "Escolher data",
			onClose: Ce,
			actions: c ? /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p(w, {
				variant: "text",
				onClick: () => Ce(!0),
				children: "Cancelar"
			}), /* @__PURE__ */ p(w, {
				variant: "text",
				disabled: !me,
				onClick: Te,
				children: "OK"
			})] }) : void 0,
			children: [/* @__PURE__ */ p(ye, {
				rules: M,
				label: c ? "Data" : "Calendário",
				selected: me,
				autoFocus: !0,
				onSelect: we
			}), c && /* @__PURE__ */ p(je, {
				ref: F,
				value: ge,
				minuteStep: l,
				error: _e,
				onChange: (e) => {
					U(e), ve(void 0);
				}
			})]
		})
	] });
}), Le = r(function(e, t) {
	let { label: n, id: r, name: i, value: a, onChange: s, minDays: c, maxDays: l, required: h, disabled: g, readOnly: _, error: v, supportingText: y, placeholder: b, density: x, className: S, invalidText: C = "Período inválido", unavailableText: w = "Período indisponível", openLabel: D = "Abrir calendário", onBlur: ee } = e, O = Ne(e), k = E(r), A = u(null), j = u(null), M = u(a), te = (e) => e.start ? `${H(e.start)}${e.end ? ` – ${H(e.end)}` : ""}` : "", [ne, P] = d(() => te(a)), [F, I] = d(null), [L, R] = d(!1), [ie, z] = d(!1), [B, ae] = d({
		start: null,
		end: null
	});
	o(() => {
		(a.start !== M.current.start || a.end !== M.current.end) && (M.current = a, P(te(a)), I(null));
	}, [a.start, a.end]);
	let se = (e) => {
		(e.start !== M.current.start || e.end !== M.current.end) && (M.current = e, s(e));
	}, ce = (e, t) => {
		let n = me(e, t) + 1;
		return !(c !== void 0 && n < c || l !== void 0 && n > l);
	}, de = (e) => {
		let t = le(e.target.value);
		P(t);
		let n = V(t), r = n.length >= 8 ? ue(n.slice(0, 8)) : null, i = n.length === 16 ? ue(n.slice(8, 16)) : null;
		n.length < 8 ? (I(null), se({
			start: null,
			end: null
		})) : !r || n.length === 16 && !i ? (I("invalid"), se({
			start: null,
			end: null
		})) : oe(r, O) || i && oe(i, O) ? (I("unavailable"), se({
			start: null,
			end: null
		})) : i && i < r ? (I("invalid"), se({
			start: null,
			end: null
		})) : i && !ce(r, i) ? (I("unavailable"), se({
			start: null,
			end: null
		})) : (I(null), se({
			start: r,
			end: i
		}));
	}, fe = (e) => {
		let t = V(ne).length;
		(t > 0 && t < 8 || t > 8 && t < 16) && I("invalid"), ee?.(e);
	}, pe = () => {
		g || _ || (ae(a), z(De()), R(!0));
	}, he = (e) => {
		R(!1), e && A.current?.focus();
	}, ge = !(!B.start || B.end), U = ge ? {
		...O,
		isDateDisabled: (e) => {
			if (O.isDateDisabled?.(e)) return !0;
			if (e < B.start) return !1;
			let t = me(B.start, e) + 1;
			return l !== void 0 && t > l || c !== void 0 && t < c;
		}
	} : O;
	return /* @__PURE__ */ m(f, { children: [
		/* @__PURE__ */ p(re, {
			id: k,
			label: n,
			required: h,
			disabled: g,
			error: Pe(v, F, C, w),
			supportingText: y,
			placeholder: b ?? "dd/mm/aaaa – dd/mm/aaaa",
			density: x,
			className: S,
			focused: L,
			containerRef: (e) => {
				j.current = e;
			},
			trailing: /* @__PURE__ */ p(N, {
				label: D,
				icon: Me("date_range"),
				disabled: g || _,
				"aria-haspopup": "dialog",
				"aria-expanded": L,
				onClick: pe
			}),
			children: (e) => /* @__PURE__ */ p("input", {
				...e,
				ref: T(t, A),
				inputMode: "numeric",
				autoComplete: "off",
				value: ne,
				required: h,
				disabled: g,
				readOnly: _,
				onChange: de,
				onBlur: fe,
				onKeyDown: (e) => {
					e.altKey && e.key === "ArrowDown" && (e.preventDefault(), pe());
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
		/* @__PURE__ */ p(Oe, {
			open: L,
			modal: ie,
			anchor: j,
			title: "Escolher período",
			onClose: he,
			children: /* @__PURE__ */ p(ye, {
				rules: U,
				label: ge ? "Escolha o fim do período" : "Escolha o início do período",
				rangeStart: B.start,
				rangeEnd: B.end,
				initial: B.end ?? B.start,
				autoFocus: !0,
				onSelect: (e) => {
					if (!B.start || B.end || e < B.start) {
						ae({
							start: e,
							end: null
						});
						return;
					}
					let t = {
						start: B.start,
						end: e
					};
					ae(t), se(t), P(te(t)), I(null), he(!0);
				}
			})
		})
	] });
}), Re = {
	emptyState: "pgm-emptyState-OlmHA5",
	title: "pgm-title-xPfUfS",
	description: "pgm-description-oWwH1T",
	action: "pgm-action-dqxw1C",
	icon: "pgm-icon-qVCyhN"
}, ze = r(function(e, t) {
	let { icon: n, title: r, description: i, action: a, className: o, ...s } = e;
	return /* @__PURE__ */ m("div", {
		...s,
		ref: t,
		className: [Re.emptyState, o].filter(Boolean).join(" "),
		children: [
			n && /* @__PURE__ */ p("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${Re.icon}`,
				children: n
			}),
			/* @__PURE__ */ p("p", {
				className: Re.title,
				children: r
			}),
			i && /* @__PURE__ */ p("p", {
				className: Re.description,
				children: i
			}),
			a && /* @__PURE__ */ p("div", {
				className: Re.action,
				children: a
			})
		]
	});
});
// src/components/internal/focus.ts
function Be(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function Ve(e) {
	return e.nodeType === Node.TEXT_NODE ? e.textContent ?? "" : e instanceof Element && e.getAttribute("aria-hidden") === "true" ? "" : Array.from(e.childNodes).map(Ve).join("");
}
function He(e, t, n) {
	if (e.length === 0) return null;
	let r = e.indexOf(t), i = r;
	if (n === "ArrowDown" || n === "ArrowRight") i = r < 0 ? 0 : (r + 1) % e.length;
	else if (n === "ArrowUp" || n === "ArrowLeft") i = r < 0 ? e.length - 1 : (r - 1 + e.length) % e.length;
	else if (n === "Home") i = 0;
	else if (n === "End") i = e.length - 1;
	else return null;
	return e[i].focus(), e[i];
}
function Ue(e, t, n) {
	let r = e.indexOf(t), i = Be(n), a = [...e.slice(r + 1), ...e.slice(0, r + 1)].find((e) => Be(Ve(e)).trim().startsWith(i));
	return a?.focus(), a ?? null;
}
var q = {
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
}, We = n(null), Ge = "[role^=\"menuitem\"]:not([aria-disabled=\"true\"])";
function Ke(e) {
	return e ? Array.from(e.querySelectorAll(Ge)) : [];
}
function qe(e) {
	return e.open ? /* @__PURE__ */ p(Je, { ...e }) : null;
}
function Je(e) {
	let { open: t, onClose: n, anchor: r, placement: a, label: o, className: s, onKeyDown: l, children: u, ...d } = e, { ref: f } = Ee({
		open: t,
		anchor: r,
		placement: a,
		onOutside: n
	}), m = i(() => {
		n(), r.current?.focus();
	}, [r, n]);
	c(() => {
		let e = Ke(f.current);
		(e.find((e) => e.getAttribute("aria-checked") === "true" && e.getAttribute("role") === "menuitemradio") ?? e[0])?.focus();
	}, [f]);
	let h = (e) => {
		if (l?.(e), e.defaultPrevented) return;
		let t = Ke(f.current);
		e.key === "Escape" ? (e.preventDefault(), e.stopPropagation(), m()) : e.key === "Tab" ? n() : He(t, document.activeElement, e.key) ? e.preventDefault() : e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && Ue(t, document.activeElement, e.key);
	};
	return /* @__PURE__ */ p(We.Provider, {
		value: { select: (e) => e ? m() : void 0 },
		children: /* @__PURE__ */ p("div", {
			...d,
			ref: f,
			role: "menu",
			"aria-label": o,
			tabIndex: -1,
			className: [
				Ce.popover,
				q.menu,
				s
			].filter(Boolean).join(" "),
			onKeyDown: h,
			children: u
		})
	});
}
var Ye = {
	item: "menuitem",
	checkbox: "menuitemcheckbox",
	radio: "menuitemradio"
}, Xe = r(function(e, t) {
	let { icon: n, trailingIcon: r, supportingText: i, shortcut: o, type: s = "item", checked: c = !1, destructive: l = !1, closeOnSelect: u, onSelect: d, disabled: f = !1, onClick: h, className: g, children: _, ...v } = e, y = a(We), b = s !== "item", x = b ? c ? "check" : void 0 : n;
	return /* @__PURE__ */ m("button", {
		...v,
		ref: t,
		type: "button",
		role: Ye[s],
		tabIndex: -1,
		"aria-checked": b ? c : void 0,
		"aria-disabled": f || void 0,
		className: [
			q.item,
			l ? q.destructive : void 0,
			g
		].filter(Boolean).join(" "),
		onClick: (e) => {
			f ? e.preventDefault() : (h?.(e), e.defaultPrevented || (d?.(), y?.select(u ?? s !== "checkbox")));
		},
		children: [
			(x || b) && /* @__PURE__ */ p("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${q.icon}`,
				children: x
			}),
			/* @__PURE__ */ m("span", {
				className: q.text,
				children: [/* @__PURE__ */ p("span", {
					className: q.label,
					children: _
				}), i && /* @__PURE__ */ p("span", {
					className: q.supporting,
					children: i
				})]
			}),
			o && /* @__PURE__ */ p("span", {
				className: q.shortcut,
				children: o
			}),
			r && /* @__PURE__ */ p("span", {
				"aria-hidden": "true",
				className: `material-symbols-rounded ${q.icon}`,
				children: r
			})
		]
	});
});
function Ze() {
	return /* @__PURE__ */ p("div", {
		role: "separator",
		className: q.divider
	});
}
function Qe({ label: e, children: t }) {
	let n = s();
	return /* @__PURE__ */ m("div", {
		role: "group",
		"aria-labelledby": n,
		className: q.group,
		children: [/* @__PURE__ */ p("div", {
			id: n,
			className: q.groupLabel,
			children: e
		}), t]
	});
}
var $e = {
	rail: "pgm-rail-bvns5-",
	section: "pgm-section-9BctHN",
	sectionLabel: "pgm-sectionLabel-1jsZ5a",
	item: "pgm-item-XEXI9L",
	active: "pgm-active-U3hSUu",
	icon: "pgm-icon--hpb6P",
	label: "pgm-label-zCKyAC"
}, et = ({ children: e, ...t }) => /* @__PURE__ */ p("a", {
	...t,
	children: e
});
function tt({ label: t, sections: n, onNavigate: r, renderLink: i = et, className: a }) {
	let o = s();
	return /* @__PURE__ */ p("nav", {
		"aria-label": t,
		className: [$e.rail, a].filter(Boolean).join(" "),
		children: n.filter((e) => e.items.length > 0).map((t) => {
			let n = `${o}-${t.key}`;
			return /* @__PURE__ */ m("div", {
				role: "group",
				"aria-labelledby": n,
				className: $e.section,
				children: [/* @__PURE__ */ p("span", {
					id: n,
					className: $e.sectionLabel,
					children: t.label
				}), t.items.map((t) => /* @__PURE__ */ p(e, { children: i({
					href: t.href,
					className: [$e.item, t.active ? $e.active : void 0].filter(Boolean).join(" "),
					"aria-current": t.active ? "page" : void 0,
					onClick: r ? () => r() : void 0,
					children: /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${$e.icon}`,
						children: t.icon
					}), /* @__PURE__ */ p("span", {
						className: $e.label,
						children: t.label
					})] })
				}) }, t.key))]
			}, t.key);
		})
	});
}
// src/components/Pill/Pill.tsx
var nt = r(function({ selected: e, onChange: t, ...n }, r) {
	return /* @__PURE__ */ p(A, {
		...n,
		ref: r,
		variant: "filter",
		selected: e,
		onSelectedChange: t
	});
});
// src/components/Progress/clamp.ts
function rt(e) {
	return Number.isNaN(e) ? 0 : Math.min(100, Math.max(0, e));
}
var J = {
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
}, it = 4, at = 4, ot = r(function(e, t) {
	let { value: n, label: r, size: i = 40, className: a, style: o, ...s } = e, c = typeof n == "number", l = c ? rt(n) : void 0, u = (i - it) / 2, d = 100 / (2 * Math.PI * u), f = it * d, h = at * d, g = c ? Math.max(l - f, 0) : 0, _ = l + h + f / 2, v = c ? Math.max(100 - l - 2 * h - f, 0) : 0;
	return /* @__PURE__ */ p("div", {
		"aria-label": r,
		...s,
		ref: t,
		role: "progressbar",
		"aria-valuemin": c ? 0 : void 0,
		"aria-valuemax": c ? 100 : void 0,
		"aria-valuenow": l,
		className: [
			J.circular,
			c ? J.determinate : J.indeterminate,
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
					className: J.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				}),
				c && l > 0 && l < 100 && v > 0 && /* @__PURE__ */ p("circle", {
					className: J.arcTrack,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: `${v} 100`,
					strokeDashoffset: -_
				}),
				c && l > 0 && /* @__PURE__ */ p("circle", {
					className: J.arc,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100,
					strokeDasharray: l === 100 ? "100 0" : `${g} 100`,
					strokeDashoffset: l === 100 ? 0 : -f / 2
				}),
				!c && /* @__PURE__ */ p("circle", {
					className: `${J.arc} ${J.spinner}`,
					cx: i / 2,
					cy: i / 2,
					r: u,
					pathLength: 100
				})
			]
		})
	});
}), st = r(function(e, t) {
	let { value: n, label: r, className: i, style: a, ...o } = e, s = typeof n == "number", c = s ? rt(n) : void 0;
	return /* @__PURE__ */ p("div", {
		"aria-label": r,
		...o,
		ref: t,
		role: "progressbar",
		"aria-valuemin": s ? 0 : void 0,
		"aria-valuemax": s ? 100 : void 0,
		"aria-valuenow": c,
		className: [
			J.linear,
			s ? J.determinate : J.indeterminate,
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
			c > 0 && /* @__PURE__ */ p("span", { className: J.bar }),
			c < 100 && /* @__PURE__ */ p("span", { className: J.track }),
			c < 100 && /* @__PURE__ */ p("span", { className: J.stop })
		] }) : /* @__PURE__ */ m(f, { children: [
			/* @__PURE__ */ p("span", { className: J.track }),
			/* @__PURE__ */ p("span", { className: `${J.bar} ${J.primaryBar}` }),
			/* @__PURE__ */ p("span", { className: `${J.bar} ${J.secondaryBar}` })
		] })
	});
}), Y = {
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
}, ct = r(function(e, t) {
	let { id: n, label: r, error: i = !1, disabled: a, className: o, ...s } = e, c = E(n);
	return /* @__PURE__ */ m("label", {
		htmlFor: c,
		className: [
			Y.root,
			i ? Y.error : void 0,
			a ? Y.disabled : void 0,
			o
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ p("span", {
			className: Y.control,
			children: /* @__PURE__ */ p("input", {
				...s,
				ref: t,
				id: c,
				type: "radio",
				disabled: a,
				className: Y.input
			})
		}), r && /* @__PURE__ */ p("span", {
			className: Y.label,
			children: r
		})]
	});
}), lt = r(function(e, t) {
	let { id: n, label: r, name: i, options: a, value: o, defaultValue: s, onChange: c, onValueChange: l, onBlur: u, orientation: d = "vertical", disabled: f, required: h, error: g, supportingText: _, className: v, ...y } = e, b = E(n), x = typeof g == "string" && g ? g : _, S = x ? `${b}-supporting` : void 0, C = !!g;
	return /* @__PURE__ */ m("fieldset", {
		...y,
		id: b,
		disabled: f,
		"aria-describedby": S,
		"aria-invalid": C || void 0,
		className: [
			Y.group,
			C ? Y.groupError : void 0,
			v
		].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ m("legend", {
				className: Y.legend,
				children: [r, h && /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					children: " *"
				})]
			}),
			/* @__PURE__ */ p("div", {
				className: [Y.options, d === "horizontal" ? Y.horizontal : void 0].filter(Boolean).join(" "),
				children: a.map((e) => /* @__PURE__ */ p(ct, {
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
				className: Y.supporting,
				children: x
			})
		]
	});
}), ut = {
	group: "pgm-group-DDiQ4f",
	segment: "pgm-segment-z7WWtt",
	selected: "pgm-selected-iv6Cfo",
	label: "pgm-label-Zmq0-3",
	icon: "pgm-icon-Zq9ocw"
};
// src/components/SegmentedButton/SegmentedButton.tsx
function dt(e) {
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
		className: [ut.group, a].filter(Boolean).join(" "),
		onKeyDown: (n) => {
			if (e.multiple) return;
			let r = He(Array.from(o.current?.querySelectorAll("[role=\"radio\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, n.key);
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
				className: [ut.segment, n ? ut.selected : void 0].filter(Boolean).join(" "),
				onClick: () => d(t),
				children: [a && /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${ut.icon}`,
					children: a
				}), t.label && /* @__PURE__ */ p("span", {
					className: ut.label,
					children: t.label
				})]
			}, t.value);
		})
	});
}
var X = {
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
function ft(e) {
	return typeof e == "object" && !!e && Array.isArray(e.options);
}
var pt = (e) => typeof e == "object" && e && "label" in e ? String(e.label) : String(e), mt = (e) => typeof e == "object" && e && "value" in e ? String(e.value) : String(e), ht = (e) => /* @__PURE__ */ p("span", {
	className: "material-symbols-rounded",
	children: e
});
function gt(e, t) {
	let { label: n, options: r = [], getOptionLabel: i = pt, getOptionValue: a = mt, getOptionDescription: s, isOptionDisabled: c, searchable: h = !1, loadOptions: g, minQueryLength: _ = 0, debounce: v = 300, clearable: y = !1, placeholder: b, id: x, name: S, required: C, disabled: w = !1, error: D, supportingText: ee, leadingIcon: O, density: k, className: j, noOptionsText: M = "Nenhuma opção encontrada", loadingText: te = "Carregando opções", minQueryText: ne, clearLabel: P = "Limpar seleção", onBlur: F } = e, I = E(x), L = `${I}-listbox`, R = h || !!g, ie = e.multiple ? e.value : e.value === null ? [] : [e.value], z = new Set(ie.map(a)), B = ie.length > 0, ae = u(null), oe = u(null), se = u(null), [V, ce] = d(!1), [le, ue] = d(null), [H, de] = d(-1), [fe, pe] = d([]), [me, he] = d(!1), ge = u(0), U = le ?? "", _e = !!g && U.length < _;
	o(() => {
		if (!g || !V) return;
		if (_e) {
			pe([]), he(!1);
			return;
		}
		let e = ++ge.current;
		he(!0);
		let t = setTimeout(() => {
			g(U).then((t) => {
				e === ge.current && pe(t);
			}).catch(() => {
				e === ge.current && pe([]);
			}).finally(() => {
				e === ge.current && he(!1);
			});
		}, U ? v : 0);
		return () => clearTimeout(t);
	}, [
		g,
		V,
		U,
		_e,
		v
	]);
	let ve = g ? fe : r, { rows: W, flat: G } = l(() => {
		let e = h && !g && U ? Be(U) : "", t = (t) => !e || Be(i(t)).includes(e), n = [], r = [];
		return ve.forEach((e, i) => {
			if (ft(e)) {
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
		ve,
		h,
		g,
		U,
		i
	]), ye = (e) => e >= 0 && e < G.length && !c?.(G[e]), be = () => G.findIndex((e, t) => ye(t)), K = () => {
		for (let e = G.length - 1; e >= 0; --e) if (ye(e)) return e;
		return -1;
	}, xe = (e, t) => {
		for (let n = 1; n <= G.length; n += 1) {
			let r = (e + t * n + G.length) % G.length;
			if (ye(r)) return r;
		}
		return -1;
	};
	o(() => {
		V && H >= G.length && de(be());
	}, [G.length, V]), o(() => {
		if (!V || H < 0) return;
		let e = document.getElementById(`${I}-option-${H}`);
		typeof e?.scrollIntoView == "function" && e.scrollIntoView({ block: "nearest" });
	}, [
		H,
		V,
		I
	]);
	let Se = () => {
		ce(!1), de(-1), ue(null);
	}, { ref: we } = Ee({
		open: V,
		anchor: oe,
		matchWidth: !0,
		onOutside: Se
	}), Te = (e) => {
		if (w || V) return;
		ce(!0);
		let t = G.findIndex((e) => z.has(a(e)));
		de(e === "last" ? K() : t >= 0 && ye(t) ? t : be());
	}, De = (t) => {
		if (c?.(t)) return;
		let n = a(t);
		if (e.multiple) {
			let r = z.has(n) ? e.value.filter((e) => a(e) !== n) : [...e.value, t];
			e.onChange(r), R && ue(null);
		} else e.onChange(t), Se();
	}, Oe = (t) => {
		e.multiple && (e.onChange(e.value.filter((e) => a(e) !== a(t))), ae.current?.focus());
	}, ke = () => {
		e.multiple ? e.onChange([]) : e.onChange(null), ue(null), ae.current?.focus();
	}, Ae = (t) => {
		let n = t.key;
		if (n === "ArrowDown" || n === "ArrowUp") t.preventDefault(), V ? de((e) => xe(e < 0 ? n === "ArrowDown" ? -1 : 0 : e, n === "ArrowDown" ? 1 : -1)) : Te(n === "ArrowUp" ? "last" : "first");
		else if ((n === "Home" || n === "End") && V && !R) t.preventDefault(), de(n === "Home" ? be() : K());
		else if (n === "Enter" || n === " " && !R) V && H >= 0 ? (t.preventDefault(), De(G[H])) : !V && !R && (t.preventDefault(), Te());
		else if (n === "Escape") V && (t.preventDefault(), t.stopPropagation(), Se());
		else if (n === "Tab") V && Se();
		else if (n === "Backspace" && e.multiple && R && !U && e.value.length) Oe(e.value[e.value.length - 1]);
		else if (!R && n.length === 1 && /\S/.test(n) && !t.ctrlKey && !t.metaKey && !t.altKey) {
			let e = Be(n), t = H < 0 ? -1 : H;
			for (let n = 1; n <= G.length; n += 1) {
				let r = (t + n) % G.length;
				if (ye(r) && Be(i(G[r])).startsWith(e)) {
					V || ce(!0), de(r);
					break;
				}
			}
		}
	}, je = !e.multiple && e.value !== null ? i(e.value) : "", Me = e.multiple ? e.maxChips === void 0 ? e.value : e.value.slice(0, e.maxChips) : [], Ne = e.multiple ? e.value.length - Me.length : 0, Pe = V && H >= 0 ? `${I}-option-${H}` : void 0, Fe = e.multiple && (Me.length > 0 || Ne > 0) && /* @__PURE__ */ m(f, { children: [Me.map((e) => /* @__PURE__ */ p(A, {
		variant: "input",
		disabled: w,
		tabIndex: -1,
		onRemove: () => Oe(e),
		removeLabel: `Remover ${i(e)}`,
		className: X.chip,
		children: i(e)
	}, a(e))), Ne > 0 && /* @__PURE__ */ m("span", {
		className: X.more,
		children: ["+", Ne]
	})] }), Ie = (t, n) => {
		let r = z.has(a(t)), o = !!c?.(t), l = s?.(t);
		return /* @__PURE__ */ m("div", {
			id: `${I}-option-${n}`,
			role: "option",
			"aria-selected": r,
			"aria-disabled": o || void 0,
			className: [
				X.option,
				n === H ? X.active : void 0,
				r ? X.selected : void 0
			].filter(Boolean).join(" "),
			onMouseDown: (e) => e.preventDefault(),
			onMouseMove: () => {
				!o && n !== H && de(n);
			},
			onClick: () => De(t),
			children: [e.multiple && /* @__PURE__ */ p("span", {
				"aria-hidden": "true",
				className: [X.box, r ? X.boxOn : void 0].filter(Boolean).join(" ")
			}), /* @__PURE__ */ m("span", {
				className: X.optionText,
				children: [/* @__PURE__ */ p("span", {
					className: X.optionLabel,
					children: i(t)
				}), l && /* @__PURE__ */ p("span", {
					className: X.optionDescription,
					children: l
				})]
			})]
		}, `${a(t)}-${n}`);
	}, Le = me ? te : _e ? ne ?? `Digite pelo menos ${_} caracteres` : G.length === 0 ? M : null;
	return /* @__PURE__ */ m(f, { children: [
		/* @__PURE__ */ p(re, {
			id: I,
			label: n,
			required: C,
			disabled: w,
			error: D,
			supportingText: ee,
			leadingIcon: O,
			placeholder: b,
			floating: B || V || !!U || e.multiple && B,
			focused: V,
			density: k,
			className: [
				j,
				X.select,
				e.multiple ? X.multiple : void 0
			].filter(Boolean).join(" "),
			bodyClassName: e.multiple ? X.body : void 0,
			containerRef: (e) => {
				oe.current = e;
			},
			trailing: /* @__PURE__ */ m("span", {
				className: X.trailing,
				children: [y && B && !w && /* @__PURE__ */ p(N, {
					label: P,
					icon: ht("close"),
					size: "extra-small",
					tabIndex: -1,
					onClick: ke
				}), /* @__PURE__ */ p("span", {
					"aria-hidden": "true",
					className: `material-symbols-rounded ${X.arrow} ${V ? X.arrowOpen : ""}`,
					onMouseDown: (e) => {
						e.preventDefault(), V ? Se() : (ae.current?.focus(), Te());
					},
					children: "arrow_drop_down"
				})]
			}),
			children: (n) => R ? /* @__PURE__ */ m(f, { children: [Fe, /* @__PURE__ */ p("input", {
				...n,
				ref: T(t, ae),
				role: "combobox",
				"aria-autocomplete": "list",
				"aria-expanded": V,
				"aria-controls": V ? L : void 0,
				"aria-activedescendant": Pe,
				autoComplete: "off",
				disabled: w,
				required: C && !B,
				value: le ?? (V ? "" : je),
				placeholder: B && e.multiple ? "" : n.placeholder,
				className: [n.className, X.search].join(" "),
				onChange: (e) => {
					ue(e.target.value), V || ce(!0), de(0);
				},
				onClick: () => Te(),
				onKeyDown: Ae,
				onBlur: (e) => {
					V || ue(null), F?.(e);
				}
			})] }) : /* @__PURE__ */ m(f, { children: [Fe, /* @__PURE__ */ p("div", {
				id: n.id,
				ref: T(t, ae),
				role: "combobox",
				tabIndex: w ? -1 : 0,
				"aria-labelledby": `${I}-label`,
				"aria-describedby": n["aria-describedby"],
				"aria-invalid": n["aria-invalid"],
				"aria-required": C || void 0,
				"aria-disabled": w || void 0,
				"aria-haspopup": "listbox",
				"aria-expanded": V,
				"aria-controls": V ? L : void 0,
				"aria-activedescendant": Pe,
				className: [n.className, X.trigger].join(" "),
				onClick: () => V ? Se() : Te(),
				onKeyDown: Ae,
				onBlur: F,
				children: je || (!B && b ? /* @__PURE__ */ p("span", {
					className: X.placeholder,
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
		V && /* @__PURE__ */ m("div", {
			ref: T(we, se),
			id: L,
			role: "listbox",
			"aria-labelledby": `${I}-label`,
			"aria-multiselectable": e.multiple || void 0,
			"aria-busy": me || void 0,
			className: `${Ce.popover} ${X.listbox}`,
			children: [
				me && /* @__PURE__ */ p(st, {
					label: te,
					className: X.progress
				}),
				W.map((e) => e.kind === "group" ? /* @__PURE__ */ m("div", {
					role: "group",
					"aria-labelledby": `${I}-group-${e.key}`,
					className: X.group,
					children: [/* @__PURE__ */ p("div", {
						id: `${I}-group-${e.key}`,
						role: "presentation",
						className: X.groupLabel,
						children: e.label
					}), e.options.map(({ option: e, index: t }) => Ie(e, t))]
				}, e.key) : Ie(e.option, e.index)),
				Le && /* @__PURE__ */ p("div", {
					role: "status",
					className: X.status,
					children: Le
				})
			]
		})
	] });
}
var _t = r(gt), vt = {
	skeleton: "pgm-skeleton-CB4uFW",
	pulse: "pgm-pulse-8RWFnB",
	text: "pgm-text--A8IFh",
	rect: "pgm-rect-do1uRo",
	circle: "pgm-circle-DYcl8F"
}, yt = {
	text: vt.text,
	rect: vt.rect,
	circle: vt.circle
};
function bt({ shape: e = "text", width: t, height: n, className: r }) {
	return /* @__PURE__ */ p("span", {
		"aria-hidden": "true",
		className: [
			vt.skeleton,
			yt[e],
			r
		].filter(Boolean).join(" "),
		style: {
			width: t,
			height: n
		}
	});
}
var xt = {
	region: "pgm-region-Y66iVb",
	snackbar: "pgm-snackbar-I-JX2X",
	enter: "pgm-enter-6rLKDE",
	message: "pgm-message-Xwrtgt"
};
// src/components/Snackbar/Snackbar.tsx
function St({ message: e, onClose: t, duration: n = 4e3 }) {
	return o(() => {
		if (!e) return;
		let r = window.setTimeout(t, n);
		return () => window.clearTimeout(r);
	}, [
		e,
		n,
		t
	]), /* @__PURE__ */ p("div", {
		className: xt.region,
		role: "status",
		"aria-live": "polite",
		children: e && /* @__PURE__ */ p("div", {
			className: xt.snackbar,
			children: /* @__PURE__ */ p("span", {
				className: xt.message,
				children: e
			})
		})
	});
}
var Ct = {
	tag: "pgm-tag-PW9rmB",
	dot: "pgm-dot-3stUL1",
	success: "pgm-success-iYRmcW",
	warning: "pgm-warning-qwxvaw",
	error: "pgm-error-fUOr0Y",
	info: "pgm-info-NJ1r0x",
	secondary: "pgm-secondary-3diook",
	neutral: "pgm-neutral-UKiuwX"
}, wt = {
	success: Ct.success,
	warning: Ct.warning,
	error: Ct.error,
	info: Ct.info,
	secondary: Ct.secondary,
	neutral: Ct.neutral
};
function Tt({ tone: e = "neutral", dot: t = !0, className: n, children: r, ...i }) {
	return /* @__PURE__ */ m("span", {
		...i,
		className: [
			Ct.tag,
			wt[e],
			n
		].filter(Boolean).join(" "),
		children: [t && /* @__PURE__ */ p("span", {
			"aria-hidden": "true",
			className: Ct.dot
		}), r]
	});
}
var Z = {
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
}, Et = r(function(e, t) {
	let { id: n, label: r, icons: i = !1, labelPlacement: a = "end", disabled: o, className: s, ...c } = e, l = E(n);
	return /* @__PURE__ */ m("label", {
		htmlFor: l,
		className: [
			Z.root,
			i ? Z.withIcons : void 0,
			a === "start" ? Z.labelStart : void 0,
			o ? Z.disabled : void 0,
			s
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ m("span", {
			className: Z.track,
			children: [/* @__PURE__ */ p("input", {
				...c,
				ref: t,
				id: l,
				type: "checkbox",
				role: "switch",
				disabled: o,
				className: Z.input
			}), /* @__PURE__ */ p("span", {
				className: Z.handle,
				"aria-hidden": "true",
				children: i && /* @__PURE__ */ m(f, { children: [/* @__PURE__ */ p("span", {
					className: `material-symbols-rounded ${Z.icon} ${Z.on}`,
					children: "check"
				}), /* @__PURE__ */ p("span", {
					className: `material-symbols-rounded ${Z.icon} ${Z.off}`,
					children: "close"
				})] })
			})]
		}), r && /* @__PURE__ */ p("span", {
			className: Z.label,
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
}, Dt = {
	start: Q.alignStart,
	center: Q.alignCenter,
	end: Q.alignEnd
}, Ot = (e) => Array.from({ length: e }, (e, t) => t);
function kt({ caption: e, columns: t, rows: n, rowKey: r, loading: i = !1, loadingRows: a = 5, emptyState: o, renderCompactRow: s, className: c }) {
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
						className: `${Q.headerCell} ${Dt[e.align ?? "start"]}`,
						style: e.width ? { width: e.width } : void 0,
						children: /* @__PURE__ */ p("span", {
							className: e.srOnlyHeader ? Q.visuallyHidden : void 0,
							children: e.header
						})
					}, e.key)) }) }),
					/* @__PURE__ */ m("tbody", { children: [i && Ot(a).map((e) => /* @__PURE__ */ p("tr", {
						className: Q.row,
						children: t.map((e) => /* @__PURE__ */ p("td", {
							className: Q.cell,
							children: /* @__PURE__ */ p(bt, {})
						}, e.key))
					}, `skeleton-${e}`)), !i && n.map((e) => /* @__PURE__ */ p("tr", {
						className: Q.row,
						children: t.map((t) => /* @__PURE__ */ p("td", {
							className: `${Q.cell} ${Dt[t.align ?? "start"]}`,
							children: t.render(e)
						}, t.key))
					}, r(e)))] })
				]
			}),
			s && /* @__PURE__ */ m("ul", {
				className: Q.compactList,
				"aria-label": e,
				children: [i && Ot(a).map((e) => /* @__PURE__ */ m("li", {
					className: Q.compactItem,
					children: [/* @__PURE__ */ p(bt, {}), /* @__PURE__ */ p(bt, { width: "50%" })]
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
				children: typeof o == "string" ? /* @__PURE__ */ p(ze, { title: o }) : o
			})
		]
	});
}
// src/components/Table/Pagination.tsx
var At = (e, t, n) => `${e}–${t} de ${n}`, jt = (e) => /* @__PURE__ */ p("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ p("path", { d: e })
});
function Mt({ page: e, perPage: t, total: n, onChange: r, disabled: i = !1, label: a = "Paginação", previousLabel: o = "Página anterior", nextLabel: s = "Próxima página", formatRange: c = At }) {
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
			/* @__PURE__ */ p(N, {
				label: o,
				tooltip: !0,
				disabled: i || e <= 1,
				onClick: () => r(e - 1),
				icon: jt("M14 18 8 12l6-6 1.4 1.4-4.6 4.6 4.6 4.6Z")
			}),
			/* @__PURE__ */ p(N, {
				label: s,
				tooltip: !0,
				disabled: i || e >= l,
				onClick: () => r(e + 1),
				icon: jt("M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6Z")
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
}, Nt = new Intl.NumberFormat("pt-BR");
function Pt(e) {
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
		let t = He(Array.from(_.current?.querySelectorAll("[role=\"tab\"]:not([aria-disabled=\"true\"])") ?? []), document.activeElement, e.key);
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
								children: Nt.format(e.count)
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
var Ft = /* @__PURE__ */ new Set([
	"date",
	"time",
	"datetime-local",
	"month",
	"week"
]), It = r(function(e, t) {
	let { id: n, label: r, supportingText: a, error: o, leadingIcon: s, trailingIcon: l, trailing: f, prefix: m, suffix: h, multiline: g = !1, rows: _ = 3, maxRows: v, density: y, className: b, placeholder: x, maxLength: S, value: C, defaultValue: w, onChange: D, disabled: ee, required: O, type: k = "text", renderInput: A, ...j } = e, M = E(n), te = u(null), [ne, N] = d(() => String(C ?? w ?? "").length), P = C === void 0 ? ne : String(C).length, F = i(() => {
		let e = te.current;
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
		F(), C === void 0 && te.current && N(te.current.value.length);
	}, [F, C]);
	let I = (e) => {
		N(e.target.value.length), F(), D?.(e);
	}, L = S === void 0 ? void 0 : `${P}/${S}`;
	return /* @__PURE__ */ p(re, {
		id: M,
		label: r,
		required: O,
		disabled: ee,
		error: o,
		supportingText: a,
		leadingIcon: s,
		trailingIcon: l,
		trailing: f,
		prefix: m,
		suffix: h,
		placeholder: x,
		multiline: g,
		floating: Ft.has(k),
		counter: L,
		density: y,
		className: b,
		children: (e) => {
			let n = {
				...j,
				...e,
				ref: T(t, te),
				value: C,
				defaultValue: w,
				maxLength: S,
				disabled: ee,
				required: O,
				onChange: I
			};
			return g ? /* @__PURE__ */ p("textarea", {
				...n,
				rows: _
			}) : A ? A({
				...n,
				type: k
			}) : /* @__PURE__ */ p("input", {
				...n,
				type: k
			});
		}
	});
});
export { _ as Breadcrumb, w as Button, ee as Checkbox, A as Chip, ot as CircularProgress, Ie as DatePicker, Le as DateRangePicker, Se as Dialog, ze as EmptyState, N as IconButton, st as LinearProgress, qe as Menu, Ze as MenuDivider, Qe as MenuGroup, Xe as MenuItem, tt as NavigationRail, Mt as Pagination, nt as Pill, ct as Radio, lt as RadioGroup, dt as SegmentedButton, _t as Select, bt as Skeleton, St as Snackbar, Tt as StatusTag, Et as Switch, kt as Table, Pt as Tabs, It as TextField, b as Tooltip };

//# sourceMappingURL=index.js.map