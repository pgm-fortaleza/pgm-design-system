import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { Skeleton } from "../Skeleton";
import { formatChartNumber } from "./scale";
import style from "./charts.module.css";

export interface BarListItem {
  key: string;
  label: ReactNode;
  value: number;
  displayValue?: ReactNode;
  color?: string;
  supportingText?: ReactNode;
}

export interface BarListProps extends Omit<HTMLAttributes<HTMLUListElement>, "children"> {
  items: ReadonlyArray<BarListItem>;
  max?: number;
  loading?: boolean;
  loadingRows?: number;
  formatValue?(value: number): string;
}

export const BarList = forwardRef<HTMLUListElement, BarListProps>(function BarList(props, ref) {
  const { items, max: maxProp, loading = false, loadingRows = 4, formatValue = formatChartNumber, className, ...rest } = props;
  const max = maxProp ?? Math.max(0, ...items.map((item) => item.value));

  return (
    <ul {...rest} ref={ref} aria-busy={loading || undefined} className={[style.barList, className].filter(Boolean).join(" ")}>
      {loading
        ? Array.from({ length: loadingRows }, (_, index) => (
            <li key={index} className={style.barRow}>
              <Skeleton width="60%" />
              <Skeleton />
              <Skeleton width="80%" />
            </li>
          ))
        : items.map((item) => {
            const percent = max > 0 ? Math.min(100, (Math.max(0, item.value) / max) * 100) : 0;
            return (
              <li key={item.key} className={style.barRow}>
                <span className={style.barLabel}>
                  {item.label}
                  {item.supportingText && <span className={style.barSupporting}>{item.supportingText}</span>}
                </span>
                <span className={style.barTrack} aria-hidden="true">
                  <span className={style.barFill} style={{ width: `${percent}%`, background: item.color ?? "var(--pgm-sys-color-primary)" }} />
                </span>
                <span className={style.barValue}>{item.displayValue ?? formatValue(item.value)}</span>
              </li>
            );
          })}
    </ul>
  );
});
