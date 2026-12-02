import { Fragment as e, cloneElement as t, forwardRef as n, useEffect as r, useId as i, useRef as a, useState as o } from "react";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
var u = {
	tooltip: "pgm-tooltip-UA7H96",
	open: "pgm-open-cK0c-u",
	surface: "pgm-surface-X2ssZV",
	top: "pgm-top-m2tnnD",
	topStart: "pgm-topStart-q0BZdz",
	topEnd: "pgm-topEnd-ogUJkO",
	bottom: "pgm-bottom-9Twz48",
	bottomStart: "pgm-bottomStart-EiTttZ",
	bottomEnd: "pgm-bottomEnd-bEOrLB"
}, d = {
	top: u.top,
	"top-start": u.topStart,
	"top-end": u.topEnd,
	bottom: u.bottom,
	"bottom-start": u.bottomStart,
	"bottom-end": u.bottomEnd
};
function f({ children: e, text: n, placement: r = "top", describes: a = !0, className: s }) {
	let [f, p] = o(!1), m = i(), h = a ? [e.props["aria-describedby"], m].filter(Boolean).join(" ") : e.props["aria-describedby"], g = [
		u.tooltip,
		d[r],
		f ? u.open : void 0,
		s
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ l("span", {
		className: g,
		onBlur: (e) => {
			e.currentTarget.contains(e.relatedTarget) || p(!1);
		},
		onFocus: () => p(!0),
		onKeyDown: (e) => {
			e.key === "Escape" && p(!1);
		},
		onMouseEnter: () => p(!0),
		onMouseLeave: () => p(!1),
		children: [t(e, { "aria-describedby": h || void 0 }), /* @__PURE__ */ c("span", {
			className: u.surface,
			id: m,
			role: "tooltip",
			"aria-hidden": !a || !f,
			children: n
		})]
	});
}
var p = {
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
}, m = {
	filled: p.filled,
	tonal: p.tonal,
	outlined: p.outlined,
	text: p.text,
	elevated: p.elevated
}, h = {
	"extra-small": p.extraSmall,
	small: p.small,
	medium: p.medium,
	large: p.large,
	"extra-large": p.extraLarge
}, g = n(function(e, t) {
	let { variant: n = "filled", size: r = "small", shape: i = "round", density: a, icon: o, trailingIcon: u, fullWidth: d = !1, disabled: g = !1, softDisabled: _ = !1, selected: v, tooltip: y, tooltipPlacement: b = "top", className: x, children: S, "aria-label": C, ...w } = e, T = S === void 0, E = v !== void 0 && n !== "text", D = g || _, O = [
		p.button,
		m[n],
		h[r],
		i === "square" ? p.square : p.round,
		E ? v ? p.selected : p.unselected : void 0,
		T ? p.iconOnly : void 0,
		d ? p.fullWidth : void 0,
		x
	].filter(Boolean).join(" "), k = /* @__PURE__ */ l(s, { children: [
		o && /* @__PURE__ */ c("span", {
			className: p.icon,
			"aria-hidden": "true",
			children: o
		}),
		T ? /* @__PURE__ */ c("span", {
			className: p.visuallyHidden,
			children: C
		}) : /* @__PURE__ */ c("span", {
			className: p.label,
			children: S
		}),
		u && /* @__PURE__ */ c("span", {
			className: p.icon,
			"aria-hidden": "true",
			children: u
		})
	] }), A = {
		"aria-label": T ? void 0 : C,
		"aria-pressed": E ? v : void 0,
		"data-pgm-density": a === void 0 ? void 0 : String(a),
		className: O
	}, j;
	if ("href" in w && w.href !== void 0) {
		let { href: e, onClick: n, ...r } = w;
		j = /* @__PURE__ */ c("a", {
			...r,
			...A,
			ref: t,
			href: D ? void 0 : e,
			role: D ? "link" : r.role,
			"aria-disabled": D || void 0,
			tabIndex: g ? -1 : r.tabIndex,
			onClick: D ? (e) => e.preventDefault() : n,
			children: k
		});
	} else {
		let { type: e = "button", onClick: n, ...r } = w;
		j = /* @__PURE__ */ c("button", {
			...r,
			...A,
			ref: t,
			type: e,
			disabled: g,
			"aria-disabled": _ || void 0,
			onClick: _ ? (e) => e.preventDefault() : n,
			children: k
		});
	}
	return y == null || y === !1 ? j : /* @__PURE__ */ c(f, {
		text: y,
		placement: b,
		describes: !(T && y === C),
		children: j
	});
}), _ = {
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
}, v = {
	standard: _.standard,
	filled: _.filled,
	tonal: _.tonal,
	outlined: _.outlined
}, y = {
	"extra-small": _.extraSmall,
	small: _.small,
	medium: _.medium,
	large: _.large,
	"extra-large": _.extraLarge
}, b = {
	narrow: _.narrow,
	default: void 0,
	wide: _.wide
}, x = n(function(e, t) {
	let { icon: n, label: r, variant: i = "standard", size: a = "small", width: o = "default", shape: s = "round", density: u, selected: d, softDisabled: p = !1, tooltip: m = !1, type: h = "button", className: g, onClick: x, ...S } = e, C = d !== void 0, w = /* @__PURE__ */ l("button", {
		...S,
		ref: t,
		type: h,
		"aria-pressed": C ? d : void 0,
		"aria-disabled": p || void 0,
		"data-pgm-density": u === void 0 ? void 0 : String(u),
		onClick: p ? (e) => e.preventDefault() : x,
		className: [
			_.iconButton,
			v[i],
			y[a],
			b[o],
			s === "square" ? _.square : _.round,
			C ? d ? _.selected : _.unselected : void 0,
			g
		].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ c("span", {
			className: _.icon,
			"aria-hidden": "true",
			children: n
		}), /* @__PURE__ */ c("span", {
			className: _.visuallyHidden,
			children: r
		})]
	});
	return m ? /* @__PURE__ */ c(f, {
		text: r,
		describes: !1,
		placement: m === !0 ? "top" : m,
		children: w
	}) : w;
}), S = {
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
}, C = {
	small: S.small,
	medium: S.medium,
	large: S.large
};
function w({ open: e, onClose: t, title: n, icon: o, closeLabel: s, actions: u, headerActions: d, size: f = "medium", dismissible: p = !0, className: m, classNames: h = {}, children: g, ..._ }) {
	let v = a(null), y = a(!1), b = i();
	return r(() => {
		let t = v.current;
		if (!t || (e && !t.open && t.showModal(), !e && t.open && t.close(), !e)) return;
		let { overflow: n } = document.body.style;
		return document.body.style.overflow = "hidden", () => {
			document.body.style.overflow = n;
		};
	}, [e]), /* @__PURE__ */ c("dialog", {
		..._,
		ref: v,
		className: [
			S.dialog,
			C[f],
			m
		].filter(Boolean).join(" "),
		"aria-labelledby": n ? b : void 0,
		onCancel: (e) => {
			e.preventDefault(), p && t();
		},
		onMouseDown: (e) => {
			y.current = e.target === e.currentTarget, _.onMouseDown?.(e);
		},
		onClick: (e) => {
			p && y.current && e.target === e.currentTarget && t(), y.current = !1, _.onClick?.(e);
		},
		children: e && /* @__PURE__ */ l("div", {
			className: [S.surface, h.surface].filter(Boolean).join(" "),
			children: [
				(n || s || d) && /* @__PURE__ */ l("div", {
					className: [S.header, h.header].filter(Boolean).join(" "),
					children: [
						o && /* @__PURE__ */ c("span", {
							className: S.icon,
							"aria-hidden": "true",
							children: o
						}),
						n && /* @__PURE__ */ c("h2", {
							id: b,
							className: [S.title, h.title].filter(Boolean).join(" "),
							children: n
						}),
						d,
						s && /* @__PURE__ */ c(x, {
							label: s,
							onClick: t,
							icon: /* @__PURE__ */ c("svg", {
								viewBox: "0 0 24 24",
								width: "24",
								height: "24",
								fill: "currentColor",
								focusable: "false",
								children: /* @__PURE__ */ c("path", { d: "M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" })
							})
						})
					]
				}),
				/* @__PURE__ */ c("div", {
					className: [S.content, h.content].filter(Boolean).join(" "),
					children: g
				}),
				u && /* @__PURE__ */ c("div", {
					className: [S.actions, h.actions].filter(Boolean).join(" "),
					children: u
				})
			]
		})
	});
}
var T = {
	rail: "pgm-rail-bvns5-",
	section: "pgm-section-9BctHN",
	sectionLabel: "pgm-sectionLabel-1jsZ5a",
	item: "pgm-item-XEXI9L",
	active: "pgm-active-U3hSUu",
	icon: "pgm-icon--hpb6P",
	label: "pgm-label-zCKyAC"
}, E = ({ children: e, ...t }) => /* @__PURE__ */ c("a", {
	...t,
	children: e
});
function D({ label: t, sections: n, onNavigate: r, renderLink: a = E, className: o }) {
	let u = i();
	return /* @__PURE__ */ c("nav", {
		"aria-label": t,
		className: [T.rail, o].filter(Boolean).join(" "),
		children: n.filter((e) => e.items.length > 0).map((t) => {
			let n = `${u}-${t.key}`;
			return /* @__PURE__ */ l("div", {
				role: "group",
				"aria-labelledby": n,
				className: T.section,
				children: [/* @__PURE__ */ c("span", {
					id: n,
					className: T.sectionLabel,
					children: t.label
				}), t.items.map((t) => /* @__PURE__ */ c(e, { children: a({
					href: t.href,
					className: [T.item, t.active ? T.active : void 0].filter(Boolean).join(" "),
					"aria-current": t.active ? "page" : void 0,
					onClick: r ? () => r() : void 0,
					children: /* @__PURE__ */ l(s, { children: [/* @__PURE__ */ c("span", {
						"aria-hidden": "true",
						className: `material-symbols-rounded ${T.icon}`,
						children: t.icon
					}), /* @__PURE__ */ c("span", {
						className: T.label,
						children: t.label
					})] })
				}) }, t.key))]
			}, t.key);
		})
	});
}
var O = {
	pill: "pgm-pill-8q-5Aq",
	selected: "pgm-selected-gOqDPh",
	check: "pgm-check-qPvXeu",
	label: "pgm-label-96-kku"
}, k = n(function(e, t) {
	let { selected: n, onChange: r, onClick: i, type: a = "button", className: o, children: s, ...u } = e;
	return /* @__PURE__ */ l("button", {
		...u,
		ref: t,
		type: a,
		"aria-pressed": n,
		className: [
			O.pill,
			n ? O.selected : void 0,
			o
		].filter(Boolean).join(" "),
		onClick: (e) => {
			i?.(e), e.defaultPrevented || r(!n);
		},
		children: [n && /* @__PURE__ */ c("svg", {
			className: O.check,
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			focusable: "false",
			children: /* @__PURE__ */ c("path", { d: "M9.55 18 3.85 12.3l1.43-1.43 4.27 4.28 9.17-9.18 1.43 1.43Z" })
		}), /* @__PURE__ */ c("span", {
			className: O.label,
			children: s
		})]
	});
}), A = {
	skeleton: "pgm-skeleton-CB4uFW",
	pulse: "pgm-pulse-8RWFnB",
	text: "pgm-text--A8IFh",
	rect: "pgm-rect-do1uRo",
	circle: "pgm-circle-DYcl8F"
}, j = {
	text: A.text,
	rect: A.rect,
	circle: A.circle
};
function M({ shape: e = "text", width: t, height: n, className: r }) {
	return /* @__PURE__ */ c("span", {
		"aria-hidden": "true",
		className: [
			A.skeleton,
			j[e],
			r
		].filter(Boolean).join(" "),
		style: {
			width: t,
			height: n
		}
	});
}
var N = {
	region: "pgm-region-Y66iVb",
	snackbar: "pgm-snackbar-I-JX2X",
	enter: "pgm-enter-6rLKDE",
	message: "pgm-message-Xwrtgt"
};
// src/components/Snackbar/Snackbar.tsx
function P({ message: e, onClose: t, duration: n = 4e3 }) {
	return r(() => {
		if (!e) return;
		let r = window.setTimeout(t, n);
		return () => window.clearTimeout(r);
	}, [
		e,
		n,
		t
	]), /* @__PURE__ */ c("div", {
		className: N.region,
		role: "status",
		"aria-live": "polite",
		children: e && /* @__PURE__ */ c("div", {
			className: N.snackbar,
			children: /* @__PURE__ */ c("span", {
				className: N.message,
				children: e
			})
		})
	});
}
var F = {
	tag: "pgm-tag-PW9rmB",
	dot: "pgm-dot-3stUL1",
	success: "pgm-success-iYRmcW",
	warning: "pgm-warning-qwxvaw",
	error: "pgm-error-fUOr0Y",
	info: "pgm-info-NJ1r0x",
	secondary: "pgm-secondary-3diook",
	neutral: "pgm-neutral-UKiuwX"
}, I = {
	success: F.success,
	warning: F.warning,
	error: F.error,
	info: F.info,
	secondary: F.secondary,
	neutral: F.neutral
};
function L({ tone: e = "neutral", dot: t = !0, className: n, children: r, ...i }) {
	return /* @__PURE__ */ l("span", {
		...i,
		className: [
			F.tag,
			I[e],
			n
		].filter(Boolean).join(" "),
		children: [t && /* @__PURE__ */ c("span", {
			"aria-hidden": "true",
			className: F.dot
		}), r]
	});
}
var R = {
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
}, z = {
	start: R.alignStart,
	center: R.alignCenter,
	end: R.alignEnd
}, B = (e) => Array.from({ length: e }, (e, t) => t);
function V({ caption: e, columns: t, rows: n, rowKey: r, loading: i = !1, loadingRows: a = 5, emptyState: o, renderCompactRow: s, className: u }) {
	let d = !i && n.length === 0;
	return /* @__PURE__ */ l("div", {
		className: [R.container, u].filter(Boolean).join(" "),
		"aria-busy": i,
		children: [
			/* @__PURE__ */ l("table", {
				className: [R.table, s ? R.hideOnCompact : void 0].filter(Boolean).join(" "),
				children: [
					/* @__PURE__ */ c("caption", {
						className: R.visuallyHidden,
						children: e
					}),
					/* @__PURE__ */ c("thead", { children: /* @__PURE__ */ c("tr", { children: t.map((e) => /* @__PURE__ */ c("th", {
						scope: "col",
						className: `${R.headerCell} ${z[e.align ?? "start"]}`,
						style: e.width ? { width: e.width } : void 0,
						children: /* @__PURE__ */ c("span", {
							className: e.srOnlyHeader ? R.visuallyHidden : void 0,
							children: e.header
						})
					}, e.key)) }) }),
					/* @__PURE__ */ l("tbody", { children: [i && B(a).map((e) => /* @__PURE__ */ c("tr", {
						className: R.row,
						children: t.map((e) => /* @__PURE__ */ c("td", {
							className: R.cell,
							children: /* @__PURE__ */ c(M, {})
						}, e.key))
					}, `skeleton-${e}`)), !i && n.map((e) => /* @__PURE__ */ c("tr", {
						className: R.row,
						children: t.map((t) => /* @__PURE__ */ c("td", {
							className: `${R.cell} ${z[t.align ?? "start"]}`,
							children: t.render(e)
						}, t.key))
					}, r(e)))] })
				]
			}),
			s && /* @__PURE__ */ l("ul", {
				className: R.compactList,
				"aria-label": e,
				children: [i && B(a).map((e) => /* @__PURE__ */ l("li", {
					className: R.compactItem,
					children: [/* @__PURE__ */ c(M, {}), /* @__PURE__ */ c(M, { width: "50%" })]
				}, `skeleton-${e}`)), !i && n.map((e) => /* @__PURE__ */ c("li", {
					className: R.compactItem,
					children: s(e)
				}, r(e)))]
			}),
			i && /* @__PURE__ */ c("span", {
				className: R.visuallyHidden,
				role: "status",
				children: e
			}),
			d && o && /* @__PURE__ */ c("div", {
				className: R.empty,
				children: o
			})
		]
	});
}
// src/components/Table/Pagination.tsx
var H = (e, t, n) => `${e}–${t} de ${n}`, U = (e) => /* @__PURE__ */ c("svg", {
	viewBox: "0 0 24 24",
	width: "24",
	height: "24",
	fill: "currentColor",
	focusable: "false",
	children: /* @__PURE__ */ c("path", { d: e })
});
function W({ page: e, perPage: t, total: n, onChange: r, disabled: i = !1, label: a = "Paginação", previousLabel: o = "Página anterior", nextLabel: s = "Próxima página", formatRange: u = H }) {
	if (n <= t) return null;
	let d = Math.ceil(n / t), f = (e - 1) * t + 1, p = Math.min(e * t, n);
	return /* @__PURE__ */ l("nav", {
		className: R.pagination,
		"aria-label": a,
		children: [
			/* @__PURE__ */ c("span", {
				className: R.paginationRange,
				"aria-live": "polite",
				children: u(f, p, n)
			}),
			/* @__PURE__ */ c(x, {
				label: o,
				tooltip: !0,
				disabled: i || e <= 1,
				onClick: () => r(e - 1),
				icon: U("M14 18 8 12l6-6 1.4 1.4-4.6 4.6 4.6 4.6Z")
			}),
			/* @__PURE__ */ c(x, {
				label: s,
				tooltip: !0,
				disabled: i || e >= d,
				onClick: () => r(e + 1),
				icon: U("M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6Z")
			})
		]
	});
}
export { g as Button, w as Dialog, x as IconButton, D as NavigationRail, W as Pagination, k as Pill, M as Skeleton, P as Snackbar, L as StatusTag, V as Table, f as Tooltip };

//# sourceMappingURL=index.js.map