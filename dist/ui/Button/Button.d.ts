import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { type TooltipPlacement } from "../Tooltip";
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
type LabelProps = {
    children: ReactNode;
    "aria-label"?: string;
} | {
    children?: undefined;
    icon: ReactNode;
    "aria-label": string;
};
type AsButton = BaseProps & {
    href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps | "children">;
type AsLink = BaseProps & {
    href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps | "children">;
export type ButtonProps = (AsButton | AsLink) & LabelProps;
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement | HTMLAnchorElement>>;
export {};
