import { type HTMLAttributes, type ReactNode, type RefObject } from "react";
export type TopAppBarVariant = "small" | "center-aligned";
export interface TopAppBarProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
    variant?: TopAppBarVariant;
    title?: ReactNode;
    leading?: ReactNode;
    actions?: ReactNode;
    sticky?: boolean;
    scrolled?: boolean;
    scrollTarget?: RefObject<HTMLElement | null>;
    children?: ReactNode;
}
export declare const TopAppBar: import("react").ForwardRefExoticComponent<TopAppBarProps & import("react").RefAttributes<HTMLElement>>;
