import { forwardRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { Skeleton } from "../Skeleton";
import { ChartLegend } from "./ChartLegend";
import { chartColors } from "./colors";
import { formatChartNumber, formatCompactNumber, niceScale } from "./scale";
import { useWidth } from "./useWidth";
import style from "./charts.module.css";

export interface ChartSeries {
  key: string;
  label: string;
  data: ReadonlyArray<number | null | undefined>;
  color?: string;
  dashed?: boolean;
  area?: boolean;
}

export interface CartesianChartProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  label: string;
  categories: ReadonlyArray<string>;
  series: ReadonlyArray<ChartSeries>;
  height?: number;
  max?: number;
  highlight?: number;
  loading?: boolean;
  emptyText?: ReactNode;
  showLegend?: boolean;
  showTable?: boolean;
  formatValue?(value: number): string;
  formatAxis?(value: number): string;
  formatCategory?(category: string, index: number): string;
}

interface InternalProps extends CartesianChartProps {
  kind: "bar" | "line";
  stacked?: boolean;
}

const PAD = { top: 12, right: 8, bottom: 28 };

export const CartesianChart = forwardRef<HTMLElement, InternalProps>(function CartesianChart(props, ref) {
  const {
    kind,
    stacked = false,
    label,
    categories,
    series,
    height = 240,
    max: maxProp,
    highlight,
    loading = false,
    emptyText = "Sem dados no período",
    showLegend = series.length > 1,
    showTable = true,
    formatValue = formatChartNumber,
    formatAxis = formatCompactNumber,
    formatCategory = (category: string) => category,
    className,
    ...rest
  } = props;
  const [box, width] = useWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const palette = chartColors(series.length);
  const colors = series.map((item, index) => item.color ?? palette[index]);
  const value = (item: ChartSeries, index: number) => {
    const raw = item.data[index];
    return typeof raw === "number" && Number.isFinite(raw) ? raw : null;
  };
  const totals = categories.map((_, index) => series.reduce((sum, item) => sum + Math.max(0, value(item, index) ?? 0), 0));
  const peak = stacked ? Math.max(0, ...totals) : Math.max(0, ...series.flatMap((item) => categories.map((_, index) => value(item, index) ?? 0)));
  const empty = categories.length === 0 || series.every((item) => categories.every((_, index) => value(item, index) === null));
  const scale = maxProp ? { top: maxProp, ticks: [0, 0.25, 0.5, 0.75, 1].map((part) => part * maxProp) } : niceScale(peak);
  const top = scale.top;
  const axis = scale.ticks;
  const left = Math.max(32, Math.max(...axis.map((tick) => formatAxis(tick).length)) * 7 + 12);
  const plotWidth = Math.max(10, width - left - PAD.right);
  const plotHeight = Math.max(10, height - PAD.top - PAD.bottom);
  const group = plotWidth / Math.max(1, categories.length);
  const y = (amount: number) => PAD.top + plotHeight - (plotHeight * Math.max(0, amount)) / top;
  const center = (index: number) => left + group * index + group / 2;
  const barWidth = stacked ? Math.min(28, group - 8) : Math.max(2, Math.min(18, (group - 8) / Math.max(1, series.length) - 2));

  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!categories.length) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      setActive((current) => (current === null ? (step === 1 ? 0 : categories.length - 1) : Math.min(categories.length - 1, Math.max(0, current + step))));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActive(event.key === "Home" ? 0 : categories.length - 1);
    } else if (event.key === "Escape") {
      setActive(null);
    }
  };

  const charWidth = 6.4;
  const longest = Math.max(1, ...categories.map((category) => category.length));
  const fits = Math.floor((group - 6) / charWidth);
  const shortLabels = longest <= 4;
  const every = shortLabels && fits < longest ? Math.ceil((longest * charWidth + 6) / group) : 1;
  const shown = (category: string, index: number) => {
    if (every > 1 && index !== highlight && (index % every !== 0 || (highlight !== undefined && Math.abs(index - highlight) < every))) return null;
    if (shortLabels || category.length <= fits) return category;
    return `${category.slice(0, Math.max(3, fits - 1))}…`;
  };

  const tooltipRight = active !== null && center(active) + group / 2 + 200 > width;
  const tooltipLeft = active === null ? 0 : tooltipRight ? center(active) - group / 2 - 8 : center(active) + group / 2 + 8;

  return (
    <figure {...rest} ref={ref} className={[style.chart, className].filter(Boolean).join(" ")}>
      {loading ? (
        <Skeleton shape="rect" height={height} />
      ) : empty ? (
        <div className={style.empty} style={{ height }}>
          {emptyText}
        </div>
      ) : (
        <div
          ref={box}
          className={style.plot}
          role="img"
          aria-label={label}
          tabIndex={0}
          onKeyDown={move}
          onBlur={() => setActive(null)}
          onMouseLeave={() => setActive(null)}
        >
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className={style.svg}>
            {axis.map((tick, index) => (
              <g key={tick}>
                <line
                  x1={left}
                  x2={width - PAD.right}
                  y1={y(tick)}
                  y2={y(tick)}
                  className={index === 0 ? style.baseline : style.gridLine}
                />
                <text x={left - 8} y={y(tick) + 4} textAnchor="end" className={style.axisLabel}>
                  {formatAxis(tick)}
                </text>
              </g>
            ))}
            {categories.map((category, index) => (
              <g key={`${category}-${index}`}>
                {active === index && <rect x={left + group * index} y={PAD.top} width={group} height={plotHeight} className={style.cursor} />}
                <text
                  x={center(index)}
                  y={height - 8}
                  textAnchor="middle"
                  className={[style.categoryLabel, highlight === index ? style.highlight : undefined].filter(Boolean).join(" ")}
                >
                  {shown(category, index)}
                </text>
              </g>
            ))}
            {kind === "bar" &&
              categories.map((_, index) => {
                let base = 0;
                const start = center(index) - (stacked ? barWidth / 2 : (series.length * (barWidth + 2) - 2) / 2);
                return (
                  <g key={index}>
                    {series.map((item, position) => {
                      const amount = value(item, index);
                      if (amount === null || amount <= 0) return null;
                      const x = stacked ? start : start + position * (barWidth + 2);
                      const yTop = y(base + amount);
                      const barHeight = y(base) - yTop;
                      if (stacked) base += amount;
                      const radius = Math.min(barWidth / 2, 6, barHeight);
                      return (
                        <path
                          key={item.key}
                          d={`M${x},${yTop + barHeight} V${yTop + radius} Q${x},${yTop} ${x + radius},${yTop} H${x + barWidth - radius} Q${x + barWidth},${yTop} ${x + barWidth},${yTop + radius} V${yTop + barHeight} Z`}
                          fill={colors[position]}
                          className={active !== null && active !== index ? style.dimmed : undefined}
                        />
                      );
                    })}
                  </g>
                );
              })}
            {kind === "line" &&
              series.map((item, position) => {
                const points = categories
                  .map((_, index) => ({ index, amount: value(item, index) }))
                  .filter((point): point is { index: number; amount: number } => point.amount !== null);
                if (!points.length) return null;
                const path = points.map((point, step) => `${step ? "L" : "M"}${center(point.index)},${y(point.amount)}`).join(" ");
                return (
                  <g key={item.key}>
                    {item.area && (
                      <path
                        d={`${path} L${center(points[points.length - 1].index)},${y(0)} L${center(points[0].index)},${y(0)} Z`}
                        fill={colors[position]}
                        className={style.area}
                      />
                    )}
                    <path d={path} fill="none" stroke={colors[position]} strokeDasharray={item.dashed ? "6 5" : undefined} className={style.line} />
                    {points.map((point) => (
                      <circle
                        key={point.index}
                        cx={center(point.index)}
                        cy={y(point.amount)}
                        r={active === point.index ? 5 : 3}
                        fill={colors[position]}
                        className={style.point}
                      />
                    ))}
                  </g>
                );
              })}
            {categories.map((_, index) => (
              <rect
                key={index}
                x={left + group * index}
                y={PAD.top}
                width={group}
                height={plotHeight}
                fill="transparent"
                onMouseEnter={() => setActive(index)}
              />
            ))}
          </svg>
          {active !== null && (
            <div className={[style.tooltip, tooltipRight ? style.tooltipLeftSide : undefined].filter(Boolean).join(" ")} style={{ left: Math.max(0, tooltipLeft) }} aria-hidden="true">
              <span className={style.tooltipTitle}>{formatCategory(categories[active], active)}</span>
              {series.map((item, position) => {
                const amount = value(item, active);
                return (
                  <span key={item.key} className={style.tooltipRow}>
                    <span className={style.swatch} style={{ background: colors[position], borderColor: colors[position] }} />
                    <span className={style.tooltipLabel}>{item.label}</span>
                    <span className={style.tooltipValue}>{amount === null ? "—" : formatValue(amount)}</span>
                  </span>
                );
              })}
            </div>
          )}
        </div>
      )}
      {showLegend && !loading && !empty && (
        <ChartLegend items={series.map((item, position) => ({ key: item.key, label: item.label, color: colors[position], dashed: item.dashed }))} />
      )}
      {showTable && !loading && !empty && (
        <table className={style.visuallyHidden}>
          <caption>{label}</caption>
          <thead>
            <tr>
              <th scope="col">{" "}</th>
              {series.map((item) => (
                <th key={item.key} scope="col">
                  {item.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categories.map((category, index) => (
              <tr key={`${category}-${index}`}>
                <th scope="row">{formatCategory(category, index)}</th>
                {series.map((item) => {
                  const amount = value(item, index);
                  return <td key={item.key}>{amount === null ? "—" : formatValue(amount)}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </figure>
  );
});

export interface BarChartProps extends CartesianChartProps {
  stacked?: boolean;
}

export const BarChart = forwardRef<HTMLElement, BarChartProps>(function BarChart(props, ref) {
  return <CartesianChart {...props} ref={ref} kind="bar" />;
});

export type LineChartProps = CartesianChartProps;

export const LineChart = forwardRef<HTMLElement, LineChartProps>(function LineChart(props, ref) {
  return <CartesianChart {...props} ref={ref} kind="line" />;
});
