import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { Tooltip, type TooltipPlacement } from "../Tooltip";
import style from "./Button.module.css";

export type ButtonVariant = "filled" | "tonal" | "outlined" | "text" | "elevated";
export type ButtonSize = "extra-small" | "small" | "medium" | "large" | "extra-large";
export type ButtonShape = "round" | "square";
export type ButtonDensity = 0 | -1 | -2;
export type ButtonTone = "default" | "error";

interface BaseProps {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
  shape?: ButtonShape;
  density?: ButtonDensity;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  softDisabled?: boolean;
  selected?: boolean;
  tooltip?: ReactNode;
  tooltipPlacement?: TooltipPlacement;
  className?: string;
}

type LabelProps =
  | { children: ReactNode; "aria-label"?: string }
  | { children?: undefined; icon: ReactNode; "aria-label": string };

type AsButton = BaseProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps | "children">;
type AsLink = BaseProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps | "children">;

export type ButtonProps = (AsButton | AsLink) & LabelProps;

const variants: Record<ButtonVariant, string> = {
  filled: style.filled,
  tonal: style.tonal,
  outlined: style.outlined,
  text: style.text,
  elevated: style.elevated,
};

const sizes: Record<ButtonSize, string> = {
  "extra-small": style.extraSmall,
  small: style.small,
  medium: style.medium,
  large: style.large,
  "extra-large": style.extraLarge,
};

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(function Button(props, ref) {
  const {
    variant = "filled",
    tone = "default",
    size = "small",
    shape = "round",
    density,
    icon,
    trailingIcon,
    fullWidth = false,
    disabled = false,
    softDisabled = false,
    selected,
    tooltip,
    tooltipPlacement = "top",
    className,
    children,
    "aria-label": ariaLabel,
    ...rest
  } = props;

  const iconOnly = children === undefined;
  const toggle = selected !== undefined && variant !== "text";
  const inactive = disabled || softDisabled;

  const classes = [
    style.button,
    variants[variant],
    tone === "error" ? style.error : undefined,
    sizes[size],
    shape === "square" ? style.square : style.round,
    toggle ? (selected ? style.selected : style.unselected) : undefined,
    iconOnly ? style.iconOnly : undefined,
    fullWidth ? style.fullWidth : undefined,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon && (
        <span className={style.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {iconOnly ? <span className={style.visuallyHidden}>{ariaLabel}</span> : <span className={style.label}>{children}</span>}
      {trailingIcon && (
        <span className={style.icon} aria-hidden="true">
          {trailingIcon}
        </span>
      )}
    </>
  );

  const common = {
    "aria-label": iconOnly ? undefined : ariaLabel,
    "aria-pressed": toggle ? selected : undefined,
    "data-pgm-density": density === undefined ? undefined : String(density),
    className: classes,
  };

  let element: ReactNode;

  if ("href" in rest && rest.href !== undefined) {
    const { href, onClick, ...anchor } = rest as AsLink;
    element = (
      <a
        {...anchor}
        {...common}
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={inactive ? undefined : href}
        role={inactive ? "link" : anchor.role}
        aria-disabled={inactive || undefined}
        tabIndex={disabled ? -1 : anchor.tabIndex}
        onClick={inactive ? (event: MouseEvent<HTMLAnchorElement>) => event.preventDefault() : onClick}
      >
        {content}
      </a>
    );
  } else {
    const { type = "button", onClick, ...button } = rest as AsButton;
    element = (
      <button
        {...button}
        {...common}
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        disabled={disabled}
        aria-disabled={softDisabled || undefined}
        onClick={softDisabled ? (event: MouseEvent<HTMLButtonElement>) => event.preventDefault() : onClick}
      >
        {content}
      </button>
    );
  }

  if (tooltip === undefined || tooltip === null || tooltip === false) return element;

  return (
    <Tooltip text={tooltip} placement={tooltipPlacement} describes={!(iconOnly && tooltip === ariaLabel)}>
      {element as React.ReactElement}
    </Tooltip>
  );
});
