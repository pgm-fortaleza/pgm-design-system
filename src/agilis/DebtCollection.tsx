import { forwardRef, type ReactNode } from "react";
import { formatCurrency } from "@pgm/design-system/format";
import { BarList, Skeleton } from "@pgm/design-system/ui";
import { DashboardPanel, type DashboardPanelProps } from "./DashboardPanel";
import { DEBT_STATE_LABELS, debtStateLabel, startOfYearText } from "./labels";
import type { DebtAmountResponse } from "./types";
import style from "./agilis.module.css";

export interface DebtCollectionLabels {
  title: string;
  info: string;
  total: string;
  states: Readonly<Record<string, string>>;
}

export interface DebtCollectionProps extends Omit<DashboardPanelProps, "title" | "children"> {
  data?: DebtAmountResponse | null;
  loading?: boolean;
  year?: number;
  period?: ReactNode;
  labels?: Partial<DebtCollectionLabels>;
}

const COLORS: Readonly<Record<string, string>> = {
  total_requirement_requested: "var(--pgm-sys-color-outline)",
  total_requirement_approved: "var(--pgm-sys-color-tertiary)",
  total_inscript: "var(--pgm-sys-color-primary)",
};

const percent = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const DebtCollection = forwardRef<HTMLElement, DebtCollectionProps>(function DebtCollection(props, ref) {
  const { data, loading = false, year = new Date().getFullYear(), period, labels = {}, ...rest } = props;
  const text = {
    title: labels.title ?? "Acervo da dívida ativa",
    info: labels.info ?? "O valor total do acervo é composto pela soma dos saldos devedores de todas as CDAs que estão ativas até a data atual.",
    total: labels.total ?? "Valor total do acervo",
    states: { ...DEBT_STATE_LABELS, ...labels.states },
  };
  const busy = loading || !data;
  const total = data?.total_debts ?? 0;

  return (
    <DashboardPanel {...rest} ref={ref} title={text.title} subtitle={period ?? `${startOfYearText(year)} até hoje`} info={text.info} aria-busy={busy || undefined}>
      <div className={style.total}>
        <span className={style.totalLabel}>{text.total}</span>
        <span className={style.totalValue}>{busy ? <Skeleton width="12ch" /> : formatCurrency(total)}</span>
      </div>
      <BarList
        loading={busy}
        loadingRows={3}
        max={total || undefined}
        items={(data?.debts ?? []).map((debt) => ({
          key: debt.title,
          label: debtStateLabel(debt.title, text.states),
          value: debt.total,
          color: COLORS[debt.title] ?? "var(--pgm-sys-color-primary)",
          supportingText: total ? `${percent.format((debt.total / total) * 100)}% do acervo` : undefined,
          displayValue: formatCurrency(debt.total),
        }))}
      />
    </DashboardPanel>
  );
});
