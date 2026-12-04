import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { Tooltip, type TooltipPlacement } from "../Tooltip";
import style from "./FAB.module.css";

export type FABSize = "small" | "medium" | "large";
export type FABColor = "primary-container" | "secondary-container" | "tertiary-container" | "primary" | "secondary" | "tertiary" | "surface";
export type FABPosition = "inline" | "fixed";

interface BaseProps {
  icon: ReactNode;
  label: string;
  extended?: boolean;
  size?: FABSize;
  color?: FABColor;
  lowered?: boolean;
  position?: FABPosition;
  disabled?: boolean;
  tooltip?: boolean;
  tooltipPlacement?: TooltipPlacement;
  className?: string;
}

type AsButton = BaseProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps | "children" | "aria-label">;
type AsLink = BaseProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps | "children" | "aria-label">;

export type FABProps = AsButton | AsLink;

const sizes: Record<FABSize, string> = { small: style.small, medium: style.medium, large: style.large };

const colors: Record<FABColor, string> = {
  "primary-container": style.primaryContainer,
  "secondary-container": style.secondaryContainer,
  "tertiary-container": style.tertiaryContainer,
  primary: style.primary,
  secondary: style.secondary,
  tertiary: style.tertiary,
  surface: style.surface,
};

export const FAB = forwardRef<HTMLButtonElement | HTMLAnchorElement, FABProps>(function FAB(props, ref) {
  const {
    icon,
    label,
    extended = false,
    size = "medium",
    color = "primary-container",
    lowered = false,
    position = "inline",
    disabled = false,
    tooltip,
    tooltipPlacement = "top",
    className,
    ...rest
  } = props;

  const classes = [
    style.fab,
    sizes[size],
    colors[color],
    extended ? style.extended : undefined,
    lowered ? style.lowered : undefined,
    position === "fixed" ? style.fixed : undefined,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className={style.icon} aria-hidden="true">
        {icon}
      </span>
      <span className={extended ? style.label : style.visuallyHidden}>{label}</span>
    </>
  );

  let element: ReactNode;
  if ("href" in rest && rest.href !== undefined) {
    const { href, onClick, ...anchor } = rest as AsLink;
    element = (
      <a
        {...anchor}
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={classes}
        href={disabled ? undefined : href}
        role={disabled ? "link" : anchor.role}
        aria-disabled={disabled || undefined}
        onClick={disabled ? (event: MouseEvent<HTMLAnchorElement>) => event.preventDefault() : onClick}
      >
        {content}
      </a>
    );
  } else {
    const { type = "button", ...button } = rest as AsButton;
    element = (
      <button {...button} ref={ref as React.Ref<HTMLButtonElement>} type={type} className={classes} disabled={disabled}>
        {content}
      </button>
    );
  }

  const showTooltip = tooltip ?? !extended;
  if (!showTooltip) return element;
  return (
    <Tooltip text={label} placement={tooltipPlacement} describes={false}>
      {element as React.ReactElement}
    </Tooltip>
  );
});
