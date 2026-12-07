import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { type TooltipPlacement } from "../Tooltip";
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
export declare const IconButton: import("react").ForwardRefExoticComponent<IconButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
