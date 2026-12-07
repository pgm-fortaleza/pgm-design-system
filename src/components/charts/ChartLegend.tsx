import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import style from "./charts.module.css";

export interface ChartLegendItem {
  key?: string;
  label: ReactNode;
  color: string;
  value?: ReactNode;
  dashed?: boolean;
}

export interface ChartLegendProps extends Omit<HTMLAttributes<HTMLUListElement>, "children"> {
  items: ReadonlyArray<ChartLegendItem>;
}

export const ChartLegend = forwardRef<HTMLUListElement, ChartLegendProps>(function ChartLegend({ items, className, ...rest }, ref) {
  return (
    <ul {...rest} ref={ref} className={[style.legend, className].filter(Boolean).join(" ")}>
      {items.map((item, index) => (
        <li key={item.key ?? index} className={style.legendItem}>
          <span
            aria-hidden="true"
            className={[style.swatch, item.dashed ? style.swatchDashed : undefined].filter(Boolean).join(" ")}
            style={{ background: item.dashed ? undefined : item.color, borderColor: item.color }}
          />
          <span>{item.label}</span>
          {item.value !== undefined && <span className={style.legendValue}>{item.value}</span>}
        </li>
      ))}
    </ul>
  );
});
