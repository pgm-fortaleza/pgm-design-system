import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import style from "./DescriptionList.module.css";

export interface DescriptionItem {
  key?: string;
  label: ReactNode;
  value: ReactNode;
  fullWidth?: boolean;
}

export type DescriptionListLayout = "stacked" | "inline";

export interface DescriptionListProps extends Omit<HTMLAttributes<HTMLDListElement>, "children"> {
  items: ReadonlyArray<DescriptionItem>;
  columns?: 1 | 2 | 3 | 4;
  layout?: DescriptionListLayout;
  emptyValue?: ReactNode;
  minColumnWidth?: string;
}

const isEmpty = (value: ReactNode) => value === null || value === undefined || value === false || value === "";

export const DescriptionList = forwardRef<HTMLDListElement, DescriptionListProps>(function DescriptionList(props, ref) {
  const { items, columns = 3, layout = "stacked", emptyValue = "—", minColumnWidth, className, style: inline, ...rest } = props;
  const css = { ...inline, "--_columns": columns, ...(minColumnWidth ? { "--pgm-description-list-min-column-width": minColumnWidth } : {}) } as CSSProperties;

  return (
    <dl
      {...rest}
      ref={ref}
      style={css}
      className={[style.list, layout === "inline" ? style.inline : undefined, className].filter(Boolean).join(" ")}
    >
      {items.map((item, index) => (
        <div
          key={item.key ?? index}
          className={[style.item, item.fullWidth ? style.full : undefined].filter(Boolean).join(" ")}
        >
          <dt className={style.label}>{item.label}</dt>
          <dd className={style.value}>{isEmpty(item.value) ? emptyValue : item.value}</dd>
        </div>
      ))}
    </dl>
  );
});
