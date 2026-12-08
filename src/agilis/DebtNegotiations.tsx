import { forwardRef, type ReactNode } from "react";
import { formatCurrency } from "@pgm/design-system/format";
import { BarChart, BarList, Skeleton, formatCompactNumber } from "@pgm/design-system/ui";
import { DashboardPanel, type DashboardPanelProps } from "./DashboardPanel";
import { MONTH_LABELS, MONTH_SHORT_LABELS, recentYears } from "./labels";
import type { NegotiationPerMonthResponse, Negotiations } from "./types";
import { YearMenu } from "./YearMenu";
import style from "./agilis.module.css";

export interface DebtNegotiationsLabels {
  title: string;
  info: string;
  paid(year: number): string;
  chart(year: number): string;
  year: string;
  started: string;
  active: string;
  overdue: string;
  lost: string;
  series: string;
}

export interface DebtNegotiationsProps extends Omit<DashboardPanelProps, "title" | "children"> {
  negotiations?: Negotiations | null;
  perMonth?: NegotiationPerMonthResponse | null;
  year: number;
  years?: ReadonlyArray<number>;
  onYearChange?(year: number): void;
  loading?: boolean;
  period?: ReactNode;
  labels?: Partial<DebtNegotiationsLabels>;
}

export const DebtNegotiations = forwardRef<HTMLElement, DebtNegotiationsProps>(function DebtNegotiations(props, ref) {
  const { negotiations, perMonth, year, years = recentYears(), onYearChange, loading = false, period, labels = {}, ...rest } = props;
  const text = {
    title: labels.title ?? "Negociação da dívida",
    info: labels.info ?? "Negociações iniciadas no ano corrente e análise de desempenho das negociações ativas.",
    paid: labels.paid ?? ((value: number) => `Total arrecadado em ${value}`),
    chart: labels.chart ?? ((value: number) => `Arrecadação mensal da dívida ativa em ${value}`),
    year: labels.year ?? "Ano da arrecadação",
    started: labels.started ?? "Total de negociações",
    active: labels.active ?? "Parcelamentos ativos (promessas)",
    overdue: labels.overdue ?? "Negociações em atraso (promessas)",
    lost: labels.lost ?? "Negociações perdidas no ano",
    series: labels.series ?? "Arrecadado",
  };
  const monthly = MONTH_SHORT_LABELS.map((_, index) => perMonth?.months.find((item) => item.month === index + 1)?.total_paid ?? null);
  const busyMonths = loading || !perMonth;
  const busyTotals = loading || !negotiations;
  const current = new Date();

  return (
    <DashboardPanel
      {...rest}
      ref={ref}
      title={text.title}
      subtitle={period}
      info={text.info}
      actions={onYearChange ? <YearMenu value={year} years={years} onChange={onYearChange} label={text.year} disabled={loading} /> : undefined}
    >
      <div className={style.total}>
        <span className={style.totalLabel}>{text.paid(year)}</span>
        <span className={[style.totalValue, style.success].join(" ")}>{busyMonths ? <Skeleton width="12ch" /> : formatCurrency(perMonth?.total_paid ?? 0)}</span>
      </div>
      <BarChart
        label={text.chart(year)}
        loading={busyMonths}
        categories={MONTH_SHORT_LABELS}
        highlight={year === current.getFullYear() ? current.getMonth() : undefined}
        series={[{ key: "paid", label: text.series, data: monthly, color: "var(--pgm-sys-color-primary)" }]}
        formatValue={(value) => formatCurrency(value)}
        formatAxis={formatCompactNumber}
        formatCategory={(_, index) => `${MONTH_LABELS[index]} de ${year}`}
        height={220}
      />
      <BarList
        loading={busyTotals}
        items={[
          { key: "started", label: text.started, value: negotiations?.total_start ?? 0, displayValue: formatCurrency(negotiations?.total_start ?? 0) },
          { key: "active", label: text.active, value: negotiations?.total_active ?? 0, color: "var(--pgm-sys-color-success)", displayValue: formatCurrency(negotiations?.total_active ?? 0) },
          { key: "overdue", label: text.overdue, value: negotiations?.total_overdue ?? 0, color: "var(--pgm-sys-color-warning)", displayValue: formatCurrency(negotiations?.total_overdue ?? 0) },
          { key: "lost", label: text.lost, value: negotiations?.total_lost ?? 0, color: "var(--pgm-sys-color-error)", displayValue: formatCurrency(negotiations?.total_lost ?? 0) },
        ]}
      />
    </DashboardPanel>
  );
});
