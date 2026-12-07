import { forwardRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { Skeleton } from "../Skeleton";
import { ChartLegend } from "./ChartLegend";
import { chartColors } from "./colors";
import { formatChartNumber } from "./scale";
import style from "./charts.module.css";

export interface DonutSegment {
  key: string;
  label: string;
  value: number;
  color?: string;
}

export interface DonutChartProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  label: string;
  segments: ReadonlyArray<DonutSegment>;
  centerValue?: ReactNode;
  centerLabel?: ReactNode;
  size?: number;
  thickness?: number;
  loading?: boolean;
  emptyText?: ReactNode;
  showLegend?: boolean;
  showPercent?: boolean;
  formatValue?(value: number): string;
  formatPercent?(percent: number): string;
}

const percentFormat = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
const defaultPercent = (percent: number) => `${percentFormat.format(percent)}%`;

export const DonutChart = forwardRef<HTMLElement, DonutChartProps>(function DonutChart(props, ref) {
  const {
    label,
    segments,
    centerValue,
    centerLabel,
    size = 180,
    thickness = 22,
    loading = false,
    emptyText = "Sem dados no período",
    showLegend = true,
    showPercent = true,
    formatValue = formatChartNumber,
    formatPercent = defaultPercent,
    className,
    ...rest
  } = props;
  const [active, setActive] = useState<number | null>(null);
  const palette = chartColors(segments.length);
  const items = segments.map((segment, index) => ({ ...segment, value: Math.max(0, segment.value || 0), color: segment.color ?? palette[index] }));
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const gap = items.filter((item) => item.value > 0).length > 1 ? 2 : 0;
  let offset = 0;
  const percent = (amount: number) => (total ? (amount / total) * 100 : 0);

  return (
    <figure {...rest} ref={ref} className={[style.chart, style.donutFigure, className].filter(Boolean).join(" ")}>
      {loading ? (
        <Skeleton shape="circle" width={size} height={size} />
      ) : total === 0 ? (
        <div className={style.empty} style={{ height: size }}>
          {emptyText}
        </div>
      ) : (
        <div className={style.donut} style={{ width: size, height: size }} role="img" aria-label={label}>
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
            {items.map((item, index) => {
              const length = (item.value / total) * circumference;
              const dash = Math.max(0, length - gap);
              const circle = (
                <circle
                  key={item.key}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={item.color}
                  strokeWidth={active === index ? thickness + 4 : thickness}
                  strokeDasharray={`${dash} ${circumference - dash}`}
                  strokeDashoffset={-offset}
                  transform={`rotate(-90 ${size / 2} ${size / 2})`}
                  className={active !== null && active !== index ? style.dimmed : undefined}
                  onMouseEnter={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                />
              );
              offset += length;
              return circle;
            })}
          </svg>
          <div className={style.donutCenter} aria-hidden="true">
            {active !== null ? (
              <>
                <span className={style.donutValue}>{formatValue(items[active].value)}</span>
                <span className={style.donutLabel}>{items[active].label}</span>
              </>
            ) : (
              <>
                {centerValue !== undefined && <span className={style.donutValue}>{centerValue}</span>}
                {centerLabel !== undefined && <span className={style.donutLabel}>{centerLabel}</span>}
              </>
            )}
          </div>
        </div>
      )}
      {showLegend && !loading && total > 0 && (
        <ChartLegend
          items={items.map((item) => ({ key: item.key, label: item.label, color: item.color, value: showPercent ? formatPercent(percent(item.value)) : undefined }))}
        />
      )}
      {!loading && total > 0 && (
        <table className={style.visuallyHidden}>
          <caption>{label}</caption>
          <tbody>
            {items.map((item) => (
              <tr key={item.key}>
                <th scope="row">{item.label}</th>
                <td>{formatValue(item.value)}</td>
                <td>{formatPercent(percent(item.value))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </figure>
  );
});
