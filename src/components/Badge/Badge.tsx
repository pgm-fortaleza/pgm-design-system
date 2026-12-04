import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import style from "./Badge.module.css";

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  count?: number;
  max?: number;
  dot?: boolean;
  showZero?: boolean;
  label?: string;
  children?: ReactNode;
}

export function badgeText(count: number, max = 999) {
  return count > max ? `${max}+` : String(count);
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(props, ref) {
  const { count, max = 999, dot = false, showZero = false, label, className, children, ...rest } = props;
  const hasCount = count !== undefined && (count > 0 || showZero);
  const visible = hasCount || (dot && count === undefined);
  const small = !hasCount;

  const badge = visible ? (
    <span
      {...rest}
      ref={ref}
      className={[style.badge, small ? style.small : style.large, children ? style.anchored : undefined, className].filter(Boolean).join(" ")}
      aria-hidden={label ? undefined : true}
    >
      {hasCount && badgeText(count, max)}
      {label && <span className={style.visuallyHidden}>{label}</span>}
    </span>
  ) : null;

  if (!children) return badge;

  return (
    <span className={style.wrapper}>
      {children}
      {badge}
    </span>
  );
});
