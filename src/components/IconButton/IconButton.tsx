import { forwardRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { Tooltip, type TooltipPlacement } from "../Tooltip";
import style from "./IconButton.module.css";

export type IconButtonVariant = "standard" | "filled" | "tonal" | "outlined";
export type IconButtonSize = "extra-small" | "small" | "medium" | "large" | "extra-large";
export type IconButtonWidth = "narrow" | "default" | "wide";
export type IconButtonShape = "round" | "square";
export type IconButtonDensity = 0 | -1 | -2;

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "aria-label"> {
  icon: ReactNode;
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  width?: IconButtonWidth;
  shape?: IconButtonShape;
  density?: IconButtonDensity;
  selected?: boolean;
  softDisabled?: boolean;
  tooltip?: boolean | TooltipPlacement;
}

const variants: Record<IconButtonVariant, string> = {
  standard: style.standard,
  filled: style.filled,
  tonal: style.tonal,
  outlined: style.outlined,
};

const sizes: Record<IconButtonSize, string> = {
  "extra-small": style.extraSmall,
  small: style.small,
  medium: style.medium,
  large: style.large,
  "extra-large": style.extraLarge,
};

const widths: Record<IconButtonWidth, string | undefined> = {
  narrow: style.narrow,
  default: undefined,
  wide: style.wide,
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(props, ref) {
  const {
    icon,
    label,
    variant = "standard",
    size = "small",
    width = "default",
    shape = "round",
    density,
    selected,
    softDisabled = false,
    tooltip = false,
    type = "button",
    className,
    onClick,
    ...rest
  } = props;

  const toggle = selected !== undefined;

  const button = (
    <button
      {...rest}
      ref={ref}
      type={type}
      aria-pressed={toggle ? selected : undefined}
      aria-disabled={softDisabled || undefined}
      data-pgm-density={density === undefined ? undefined : String(density)}
      onClick={softDisabled ? (event: MouseEvent<HTMLButtonElement>) => event.preventDefault() : onClick}
      className={[
        style.iconButton,
        variants[variant],
        sizes[size],
        widths[width],
        shape === "square" ? style.square : style.round,
        toggle ? (selected ? style.selected : style.unselected) : undefined,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className={style.icon} aria-hidden="true">
        {icon}
      </span>
      <span className={style.visuallyHidden}>{label}</span>
    </button>
  );

  if (!tooltip) return button;

  return (
    <Tooltip text={label} describes={false} placement={tooltip === true ? "top" : tooltip}>
      {button}
    </Tooltip>
  );
});
