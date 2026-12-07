import { forwardRef } from "react";
import { formatCurrency } from "@pgm/design-system/format";
import { BarChart, formatCompactNumber } from "@pgm/design-system/ui";
import { DashboardPanel, type DashboardPanelProps } from "./DashboardPanel";
import { DEBT_STATE_LABELS, debtStateLabel, recentYears, startOfYearText } from "./labels";
import type { NegotiationProgress } from "./types";
import { YearMenu } from "./YearMenu";
import style from "./agilis.module.css";

export interface DebtProgressLabels {
  title: string;
  info: string;
  compare(currentYear: number): string;
  year: string;
  chart(currentYear: number, previousYear: number): string;
  states: Readonly<Record<string, string>>;
}

export interface DebtProgressProps extends Omit<DashboardPanelProps, "title" | "children"> {
  data?: ReadonlyArray<NegotiationProgress> | null;
  previousYear: number;
  currentYear?: number;
  years?: ReadonlyArray<number>;
  onPreviousYearChange?(year: number): void;
  loading?: boolean;
  labels?: Partial<DebtProgressLabels>;
}

export const DebtProgress = forwardRef<HTMLElement, DebtProgressProps>(function DebtProgress(props, ref) {
  const {
    data,
    previousYear,
    currentYear = new Date().getFullYear(),
    years = recentYears(7, currentYear - 1),
    onPreviousYearChange,
    loading = false,
    labels = {},
    ...rest
  } = props;
  const text = {
    title: labels.title ?? "Andamento dos créditos",
    info: labels.info ?? "Distribuição do estoque de dívida ativa de acordo com cada fase da CDA.",
    compare: labels.compare ?? ((value: number) => `De ${startOfYearText(value)} até hoje, comparado ao mesmo período de`),
    year: labels.year ?? "Ano de comparação",
    chart: labels.chart ?? ((current: number, previous: number) => `Andamento dos créditos por fase em ${current} e ${previous}`),
    states: { ...DEBT_STATE_LABELS, ...labels.states },
  };
  const list = data ?? [];

  return (
    <DashboardPanel {...rest} ref={ref} title={text.title} info={text.info}>
      <div className={style.compare}>
        <span>{text.compare(currentYear)}</span>
        {onPreviousYearChange ? (
          <YearMenu value={previousYear} years={years} onChange={onPreviousYearChange} label={text.year} disabled={loading} />
        ) : (
          <strong>{previousYear}</strong>
        )}
      </div>
      <BarChart
        label={text.chart(currentYear, previousYear)}
        loading={loading || !data}
        categories={list.map((item) => debtStateLabel(item.status, text.states))}
        series={[
          { key: "previous", label: String(previousYear), data: list.map((item) => item.previous), color: "var(--pgm-sys-color-tertiary-fixed-dim)" },
          { key: "current", label: String(currentYear), data: list.map((item) => item.current), color: "var(--pgm-sys-color-primary)" },
        ]}
        formatValue={(value) => formatCurrency(value)}
        formatAxis={formatCompactNumber}
        height={240}
        showLegend
      />
    </DashboardPanel>
  );
});
