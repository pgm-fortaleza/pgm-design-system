import { forwardRef } from "react";
import { formatCurrency } from "@pgm/design-system/format";
import { LineChart, Skeleton, formatCompactNumber } from "@pgm/design-system/ui";
import { DashboardPanel, type DashboardPanelProps } from "./DashboardPanel";
import { MONTH_LABELS, MONTH_SHORT_LABELS } from "./labels";
import type { Prescriptions } from "./types";
import style from "./agilis.module.css";

export interface DebtPrescriptionsLabels {
  title: string;
  info: string;
  upcoming(year: number): string;
  prescribed: string;
  toPrescribe: string;
  chart(year: number): string;
}

export interface DebtPrescriptionsProps extends Omit<DashboardPanelProps, "title" | "children"> {
  data?: Prescriptions | null;
  loading?: boolean;
  today?: Date;
  labels?: Partial<DebtPrescriptionsLabels>;
}

export const DebtPrescriptions = forwardRef<HTMLElement, DebtPrescriptionsProps>(function DebtPrescriptions(props, ref) {
  const { data, loading = false, today = new Date(), labels = {}, ...rest } = props;
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const text = {
    title: labels.title ?? "Prescrições",
    info:
      labels.info ??
      "Créditos extintos por ultrapassar o tempo de pagamento. O valor a prescrever de cada mês é atualizado no primeiro dia do mês; no mês corrente, o valor prescrito é atualizado diariamente.",
    upcoming: labels.upcoming ?? ((value: number) => `A prescrever até o fim de ${value}`),
    prescribed: labels.prescribed ?? "Prescrito",
    toPrescribe: labels.toPrescribe ?? "A prescrever",
    chart: labels.chart ?? ((value: number) => `Prescrições por mês em ${value}`),
  };
  const busy = loading || !data;
  const find = (index: number) => data?.months.find((item) => item.month_number === index + 1);

  return (
    <DashboardPanel {...rest} ref={ref} title={text.title} info={text.info} aria-busy={busy || undefined}>
      <div className={style.total}>
        <span className={style.totalLabel}>{text.upcoming(year)}</span>
        <span className={[style.totalValue, style.danger].join(" ")}>{busy ? <Skeleton width="12ch" /> : formatCurrency(data?.total_next_prescriptions ?? 0)}</span>
      </div>
      <LineChart
        label={text.chart(year)}
        loading={busy}
        categories={MONTH_SHORT_LABELS}
        highlight={month - 1}
        height={200}
        formatValue={(value) => formatCurrency(value)}
        formatAxis={formatCompactNumber}
        formatCategory={(_, index) => `${MONTH_LABELS[index]} de ${year}`}
        series={[
          {
            key: "prescribed",
            label: text.prescribed,
            color: "var(--pgm-sys-color-error)",
            area: true,
            data: MONTH_SHORT_LABELS.map((_, index) => (index + 1 <= month ? find(index)?.total_prescription ?? null : null)),
          },
          {
            key: "next",
            label: text.toPrescribe,
            color: "var(--pgm-sys-color-outline)",
            dashed: true,
            data: MONTH_SHORT_LABELS.map((_, index) => find(index)?.total_next_prescriptions ?? null),
          },
        ]}
      />
    </DashboardPanel>
  );
});
