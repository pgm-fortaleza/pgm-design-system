import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import style from "./DetailHeader.module.css";

export type DetailHeaderVariant = "plain" | "filled" | "outlined";

export interface DetailHeaderItem {
  key?: string;
  label: ReactNode;
  value: ReactNode;
  emphasis?: boolean;
}

export interface DetailHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children"> {
  title: ReactNode;
  headingLevel?: 1 | 2 | 3;
  breadcrumb?: ReactNode;
  overline?: ReactNode;
  supportingText?: ReactNode;
  leading?: ReactNode;
  status?: ReactNode;
  actions?: ReactNode;
  items?: ReadonlyArray<DetailHeaderItem>;
  emptyValue?: ReactNode;
  variant?: DetailHeaderVariant;
  sticky?: boolean;
  children?: ReactNode;
}

const variants: Record<DetailHeaderVariant, string | undefined> = {
  plain: undefined,
  filled: style.filled,
  outlined: style.outlined,
};

const isEmpty = (value: ReactNode) => value === null || value === undefined || value === false || value === "";

export const DetailHeader = forwardRef<HTMLElement, DetailHeaderProps>(function DetailHeader(props, ref) {
  const {
    title,
    headingLevel = 1,
    breadcrumb,
    overline,
    supportingText,
    leading,
    status,
    actions,
    items,
    emptyValue = "—",
    variant = "plain",
    sticky = false,
    className,
    children,
    ...rest
  } = props;
  const Heading = `h${headingLevel}` as const;

  return (
    <header
      {...rest}
      ref={ref}
      className={[style.header, variants[variant], sticky ? style.sticky : undefined, className].filter(Boolean).join(" ")}
    >
      {breadcrumb && <div className={style.breadcrumb}>{breadcrumb}</div>}
      <div className={style.main}>
        {leading && <div className={style.leading}>{leading}</div>}
        <div className={style.titles}>
          {overline && <span className={style.overline}>{overline}</span>}
          <div className={style.titleRow}>
            <Heading className={style.title}>{title}</Heading>
            {status && <span className={style.status}>{status}</span>}
          </div>
          {supportingText && <div className={style.supporting}>{supportingText}</div>}
        </div>
        {actions && <div className={style.actions}>{actions}</div>}
      </div>
      {items && items.length > 0 && (
        <dl className={style.items}>
          {items.map((item, index) => (
            <div key={item.key ?? index} className={style.item}>
              <dt className={style.itemLabel}>{item.label}</dt>
              <dd className={[style.itemValue, item.emphasis ? style.emphasis : undefined].filter(Boolean).join(" ")}>
                {isEmpty(item.value) ? emptyValue : item.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {children}
    </header>
  );
});
