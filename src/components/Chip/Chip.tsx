import { forwardRef, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import type { CategoricalColorNumber } from "../charts";
import style from "./Chip.module.css";

export type ChipVariant = "assist" | "filter" | "input" | "suggestion";

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "color"> {
  variant?: ChipVariant;
  icon?: string;
  selected?: boolean;
  onSelectedChange?(selected: boolean): void;
  menu?: boolean;
  elevated?: boolean;
  onRemove?(): void;
  removeLabel?: string;
  color?: CategoricalColorNumber;
  children: ReactNode;
}

const symbol = (name: string, className: string) => (
  <span aria-hidden="true" className={`material-symbols-rounded ${style.icon} ${className}`}>
    {name}
  </span>
);

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(props, ref) {
  const {
    variant = "assist",
    icon,
    selected = false,
    onSelectedChange,
    menu = false,
    elevated = false,
    onRemove,
    removeLabel,
    color,
    disabled = false,
    type = "button",
    onClick,
    className,
    style: inline,
    children,
    ...rest
  } = props;
  const filter = variant === "filter";
  const input = variant === "input";
  const leading = filter && selected ? "check" : icon;
  const dot = color !== undefined && !leading;
  const css = (color === undefined
    ? inline
    : {
        ...inline,
        "--_cat": `var(--pgm-sys-color-categorical-${color})`,
        "--_cat-container": `var(--pgm-sys-color-categorical-${color}-container)`,
        "--_on-cat-container": `var(--pgm-sys-color-on-categorical-${color}-container)`,
      }) as CSSProperties | undefined;
  const marker = dot ? <span aria-hidden="true" className={style.dot} /> : null;
  const classes = [
    style.chip,
    style[variant],
    selected ? style.selected : undefined,
    elevated ? style.elevated : undefined,
    leading || dot ? style.withLeading : undefined,
    color !== undefined ? style.categorical : undefined,
    menu || (input && onRemove) ? style.withTrailing : undefined,
    disabled ? style.disabled : undefined,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (input) {
    return (
      <span className={classes} style={css}>
        {leading && symbol(leading, style.leading)}
        {marker}
        <button
          {...rest}
          ref={ref}
          type={type}
          disabled={disabled}
          className={style.action}
          onClick={onClick}
          onKeyDown={(event) => {
            rest.onKeyDown?.(event);
            if (onRemove && !event.defaultPrevented && (event.key === "Backspace" || event.key === "Delete")) onRemove();
          }}
        >
          {children}
        </button>
        {onRemove && (
          <button
            type="button"
            disabled={disabled}
            className={style.remove}
            aria-label={removeLabel ?? (typeof children === "string" ? `Remover ${children}` : "Remover")}
            onClick={onRemove}
            onKeyDown={(event) => {
              if (event.key === "Backspace" || event.key === "Delete") onRemove();
            }}
          >
            {symbol("close", style.trailing)}
          </button>
        )}
      </span>
    );
  }

  return (
    <button
      {...rest}
      ref={ref}
      type={type}
      disabled={disabled}
      aria-pressed={filter && !menu ? selected : undefined}
      aria-haspopup={menu ? "menu" : rest["aria-haspopup"]}
      className={classes}
      style={css}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && filter && !menu) onSelectedChange?.(!selected);
      }}
    >
      {leading && symbol(leading, style.leading)}
      {marker}
      <span className={style.label}>{children}</span>
      {menu && symbol("arrow_drop_down", style.trailing)}
    </button>
  );
});
