import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { type TooltipPlacement } from "../Tooltip";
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
type AsButton = BaseProps & {
    href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps | "children" | "aria-label">;
type AsLink = BaseProps & {
    href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps | "children" | "aria-label">;
export type FABProps = AsButton | AsLink;
export declare const FAB: import("react").ForwardRefExoticComponent<FABProps & import("react").RefAttributes<HTMLButtonElement | HTMLAnchorElement>>;
export {};
