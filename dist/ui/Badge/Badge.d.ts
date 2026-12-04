import type { HTMLAttributes, ReactNode } from "react";
export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
    count?: number;
    max?: number;
    dot?: boolean;
    showZero?: boolean;
    label?: string;
    children?: ReactNode;
}
export declare function badgeText(count: number, max?: number): string;
export declare function Badge({ count, max, dot, showZero, label, className, children, ...rest }: BadgeProps): import("react").JSX.Element | null;
