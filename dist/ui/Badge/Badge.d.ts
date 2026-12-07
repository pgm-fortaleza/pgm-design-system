import { type HTMLAttributes, type ReactNode } from "react";
export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
    count?: number;
    max?: number;
    dot?: boolean;
    showZero?: boolean;
    label?: string;
    children?: ReactNode;
}
export declare function badgeText(count: number, max?: number): string;
export declare const Badge: import("react").ForwardRefExoticComponent<BadgeProps & import("react").RefAttributes<HTMLSpanElement>>;
