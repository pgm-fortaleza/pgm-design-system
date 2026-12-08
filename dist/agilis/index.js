import { forwardRef as e, useRef as t, useState as n } from "react";
import { BarChart as r, BarList as i, Card as a, CardHeader as o, Chip as s, IconButton as c, LineChart as l, Menu as u, MenuItem as d, RichTooltip as f, Skeleton as p, formatCompactNumber as m } from "@pgm/design-system/ui";
import { Fragment as h, jsx as g, jsxs as _ } from "react/jsx-runtime";
import { formatCurrency as v } from "@pgm/design-system/format";
var y = {
	panel: "pgm-agilis-panel-hnwNzv",
	headerActions: "pgm-agilis-headerActions-alnoTT",
	body: "pgm-agilis-body-eqdRJS",
	total: "pgm-agilis-total-C9mo--",
	totalLabel: "pgm-agilis-totalLabel-V3DAEr",
	totalValue: "pgm-agilis-totalValue-XXB5Aa",
	success: "pgm-agilis-success-qAE0R9",
	danger: "pgm-agilis-danger-mzNv22",
	compare: "pgm-agilis-compare-U3oJ0m",
	grid: "pgm-agilis-grid-J7AQsv"
}, b = e(function(e, t) {
	let { title: n, subtitle: r, info: i, infoLabel: s, actions: l, headingLevel: u = 3, className: d, children: p, ...m } = e, h = i ? /* @__PURE__ */ g(f, {
		title: typeof n == "string" ? n : void 0,
		text: i,
		placement: "bottom-end",
		children: /* @__PURE__ */ g(c, {
			size: "small",
			icon: /* @__PURE__ */ g("span", {
				className: "material-symbols-rounded",
				children: "info"
			}),
			label: s ?? (typeof n == "string" ? `Sobre ${n.toLowerCase()}` : "Mais informações")
		})
	}) : null;
	return /* @__PURE__ */ _(a, {
		...m,
		ref: t,
		className: [y.panel, d].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ g(o, {
			title: n,
			subtitle: r,
			headingLevel: u,
			actions: h || l ? /* @__PURE__ */ _("span", {
				className: y.headerActions,
				children: [l, h]
			}) : void 0
		}), /* @__PURE__ */ g("div", {
			className: y.body,
			children: p
		})]
	});
}), x = {
	total_requirement_requested: "Requerimento solicitado",
	total_requirement_approved: "Requerimento aprovado",
	total_inscript: "Inscrito em dívida",
	sent_protest: "Protestado",
	legal_action: "Ajuizado",
	canceled: "Cancelado",
	prescribed: "Prescrito",
	settled: "Quitado",
	redeemed: "Remido"
}, S = [
	"Jan",
	"Fev",
	"Mar",
	"Abr",
	"Mai",
	"Jun",
	"Jul",
	"Ago",
	"Set",
	"Out",
	"Nov",
	"Dez"
], C = [
	"janeiro",
	"fevereiro",
	"março",
	"abril",
	"maio",
	"junho",
	"julho",
	"agosto",
	"setembro",
	"outubro",
	"novembro",
	"dezembro"
];
function w(e, t = x) {
	return t[e] ?? x[e] ?? e;
}
function T(e = 7, t = (/* @__PURE__ */ new Date()).getFullYear()) {
	return Array.from({ length: e }, (e, n) => t - n);
}
function E(e) {
	return `01/01/${e}`;
}
// src/agilis/DebtCollection.tsx
var D = {
	total_requirement_requested: "var(--pgm-sys-color-outline)",
	total_requirement_approved: "var(--pgm-sys-color-tertiary)",
	total_inscript: "var(--pgm-sys-color-primary)"
}, O = new Intl.NumberFormat("pt-BR", {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
}), k = e(function(e, t) {
	let { data: n, loading: r = !1, year: a = (/* @__PURE__ */ new Date()).getFullYear(), period: o, labels: s = {}, ...c } = e, l = {
		title: s.title ?? "Acervo da dívida ativa",
		info: s.info ?? "O valor total do acervo é composto pela soma dos saldos devedores de todas as CDAs que estão ativas até a data atual.",
		total: s.total ?? "Valor total do acervo",
		states: {
			...x,
			...s.states
		}
	}, u = r || !n, d = n?.total_debts ?? 0;
	return /* @__PURE__ */ _(b, {
		...c,
		ref: t,
		title: l.title,
		subtitle: o ?? `${E(a)} até hoje`,
		info: l.info,
		"aria-busy": u || void 0,
		children: [/* @__PURE__ */ _("div", {
			className: y.total,
			children: [/* @__PURE__ */ g("span", {
				className: y.totalLabel,
				children: l.total
			}), /* @__PURE__ */ g("span", {
				className: y.totalValue,
				children: u ? /* @__PURE__ */ g(p, { width: "12ch" }) : v(d)
			})]
		}), /* @__PURE__ */ g(i, {
			loading: u,
			loadingRows: 3,
			max: d || void 0,
			items: (n?.debts ?? []).map((e) => ({
				key: e.title,
				label: w(e.title, l.states),
				value: e.total,
				color: D[e.title] ?? "var(--pgm-sys-color-primary)",
				supportingText: d ? `${O.format(e.total / d * 100)}% do acervo` : void 0,
				displayValue: v(e.total)
			}))
		})]
	});
}), A = e(function({ className: e, ...t }, n) {
	return /* @__PURE__ */ g("div", {
		...t,
		ref: n,
		className: [y.grid, e].filter(Boolean).join(" ")
	});
});
// src/agilis/YearMenu.tsx
function j({ value: e, years: r, onChange: i, label: a, disabled: o }) {
	let c = t(null), [l, f] = n(!1);
	return /* @__PURE__ */ _(h, { children: [/* @__PURE__ */ g(s, {
		ref: c,
		variant: "filter",
		menu: !0,
		selected: l,
		disabled: o,
		"aria-label": `${a}: ${e}`,
		"aria-expanded": l,
		onClick: () => f((e) => !e),
		children: String(e)
	}), /* @__PURE__ */ g(u, {
		open: l,
		onClose: () => f(!1),
		anchor: c,
		label: a,
		children: r.map((t) => /* @__PURE__ */ g(d, {
			type: "radio",
			checked: t === e,
			onSelect: () => i(t),
			children: String(t)
		}, t))
	})] });
}
// src/agilis/DebtNegotiations.tsx
var M = e(function(e, t) {
	let { negotiations: n, perMonth: a, year: o, years: s = T(), onYearChange: c, loading: l = !1, period: u, labels: d = {}, ...f } = e, h = {
		title: d.title ?? "Negociação da dívida",
		info: d.info ?? "Negociações iniciadas no ano corrente e análise de desempenho das negociações ativas.",
		paid: d.paid ?? ((e) => `Total arrecadado em ${e}`),
		chart: d.chart ?? ((e) => `Arrecadação mensal da dívida ativa em ${e}`),
		year: d.year ?? "Ano da arrecadação",
		started: d.started ?? "Total de negociações",
		active: d.active ?? "Parcelamentos ativos (promessas)",
		overdue: d.overdue ?? "Negociações em atraso (promessas)",
		lost: d.lost ?? "Negociações perdidas no ano",
		series: d.series ?? "Arrecadado"
	}, x = S.map((e, t) => a?.months.find((e) => e.month === t + 1)?.total_paid ?? null), w = l || !a, E = l || !n, D = /* @__PURE__ */ new Date();
	return /* @__PURE__ */ _(b, {
		...f,
		ref: t,
		title: h.title,
		subtitle: u,
		info: h.info,
		actions: c ? /* @__PURE__ */ g(j, {
			value: o,
			years: s,
			onChange: c,
			label: h.year,
			disabled: l
		}) : void 0,
		children: [
			/* @__PURE__ */ _("div", {
				className: y.total,
				children: [/* @__PURE__ */ g("span", {
					className: y.totalLabel,
					children: h.paid(o)
				}), /* @__PURE__ */ g("span", {
					className: [y.totalValue, y.success].join(" "),
					children: w ? /* @__PURE__ */ g(p, { width: "12ch" }) : v(a?.total_paid ?? 0)
				})]
			}),
			/* @__PURE__ */ g(r, {
				label: h.chart(o),
				loading: w,
				categories: S,
				highlight: o === D.getFullYear() ? D.getMonth() : void 0,
				series: [{
					key: "paid",
					label: h.series,
					data: x,
					color: "var(--pgm-sys-color-primary)"
				}],
				formatValue: (e) => v(e),
				formatAxis: m,
				formatCategory: (e, t) => `${C[t]} de ${o}`,
				height: 220
			}),
			/* @__PURE__ */ g(i, {
				loading: E,
				items: [
					{
						key: "started",
						label: h.started,
						value: n?.total_start ?? 0,
						displayValue: v(n?.total_start ?? 0)
					},
					{
						key: "active",
						label: h.active,
						value: n?.total_active ?? 0,
						color: "var(--pgm-sys-color-success)",
						displayValue: v(n?.total_active ?? 0)
					},
					{
						key: "overdue",
						label: h.overdue,
						value: n?.total_overdue ?? 0,
						color: "var(--pgm-sys-color-warning)",
						displayValue: v(n?.total_overdue ?? 0)
					},
					{
						key: "lost",
						label: h.lost,
						value: n?.total_lost ?? 0,
						color: "var(--pgm-sys-color-error)",
						displayValue: v(n?.total_lost ?? 0)
					}
				]
			})
		]
	});
}), N = e(function(e, t) {
	let { data: n, loading: r = !1, today: i = /* @__PURE__ */ new Date(), labels: a = {}, ...o } = e, s = i.getFullYear(), c = i.getMonth() + 1, u = {
		title: a.title ?? "Prescrições",
		info: a.info ?? "Créditos extintos por ultrapassar o tempo de pagamento. O valor a prescrever de cada mês é atualizado no primeiro dia do mês; no mês corrente, o valor prescrito é atualizado diariamente.",
		upcoming: a.upcoming ?? ((e) => `A prescrever até o fim de ${e}`),
		prescribed: a.prescribed ?? "Prescrito",
		toPrescribe: a.toPrescribe ?? "A prescrever",
		chart: a.chart ?? ((e) => `Prescrições por mês em ${e}`)
	}, d = r || !n, f = (e) => n?.months.find((t) => t.month_number === e + 1);
	return /* @__PURE__ */ _(b, {
		...o,
		ref: t,
		title: u.title,
		info: u.info,
		"aria-busy": d || void 0,
		children: [/* @__PURE__ */ _("div", {
			className: y.total,
			children: [/* @__PURE__ */ g("span", {
				className: y.totalLabel,
				children: u.upcoming(s)
			}), /* @__PURE__ */ g("span", {
				className: [y.totalValue, y.danger].join(" "),
				children: d ? /* @__PURE__ */ g(p, { width: "12ch" }) : v(n?.total_next_prescriptions ?? 0)
			})]
		}), /* @__PURE__ */ g(l, {
			label: u.chart(s),
			loading: d,
			categories: S,
			highlight: c - 1,
			height: 200,
			formatValue: (e) => v(e),
			formatAxis: m,
			formatCategory: (e, t) => `${C[t]} de ${s}`,
			series: [{
				key: "prescribed",
				label: u.prescribed,
				color: "var(--pgm-sys-color-error)",
				area: !0,
				data: S.map((e, t) => t + 1 <= c ? f(t)?.total_prescription ?? null : null)
			}, {
				key: "next",
				label: u.toPrescribe,
				color: "var(--pgm-sys-color-outline)",
				dashed: !0,
				data: S.map((e, t) => f(t)?.total_next_prescriptions ?? null)
			}]
		})]
	});
}), P = e(function(e, t) {
	let { data: n, previousYear: i, currentYear: a = (/* @__PURE__ */ new Date()).getFullYear(), years: o = T(7, a - 1), onPreviousYearChange: s, loading: c = !1, labels: l = {}, ...u } = e, d = {
		title: l.title ?? "Andamento dos créditos",
		info: l.info ?? "Distribuição do estoque de dívida ativa de acordo com cada fase da CDA.",
		compare: l.compare ?? ((e) => `De ${E(e)} até hoje, comparado ao mesmo período de`),
		year: l.year ?? "Ano de comparação",
		chart: l.chart ?? ((e, t) => `Andamento dos créditos por fase em ${e} e ${t}`),
		states: {
			...x,
			...l.states
		}
	}, f = n ?? [];
	return /* @__PURE__ */ _(b, {
		...u,
		ref: t,
		title: d.title,
		info: d.info,
		children: [/* @__PURE__ */ _("div", {
			className: y.compare,
			children: [/* @__PURE__ */ g("span", { children: d.compare(a) }), s ? /* @__PURE__ */ g(j, {
				value: i,
				years: o,
				onChange: s,
				label: d.year,
				disabled: c
			}) : /* @__PURE__ */ g("strong", { children: i })]
		}), /* @__PURE__ */ g(r, {
			label: d.chart(a, i),
			loading: c || !n,
			categories: f.map((e) => w(e.status, d.states)),
			series: [{
				key: "previous",
				label: String(i),
				data: f.map((e) => e.previous),
				color: "var(--pgm-sys-color-tertiary-fixed-dim)"
			}, {
				key: "current",
				label: String(a),
				data: f.map((e) => e.current),
				color: "var(--pgm-sys-color-primary)"
			}],
			formatValue: (e) => v(e),
			formatAxis: m,
			height: 240,
			showLegend: !0
		})]
	});
});
export { x as DEBT_STATE_LABELS, b as DashboardPanel, k as DebtCollection, A as DebtDashboardGrid, M as DebtNegotiations, N as DebtPrescriptions, P as DebtProgress, C as MONTH_LABELS, S as MONTH_SHORT_LABELS, j as YearMenu, w as debtStateLabel, T as recentYears };

//# sourceMappingURL=index.js.map