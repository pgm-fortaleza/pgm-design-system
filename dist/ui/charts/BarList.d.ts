import { type HTMLAttributes, type ReactNode } from "react";
export interface BarListItem {
    key: string;
    label: ReactNode;
    value: number;
    displayValue?: ReactNode;
    color?: string;
    supportingText?: ReactNode;
}
export interface BarListProps extends Omit<HTMLAttributes<HTMLUListElement>, "children"> {
    items: ReadonlyArray<BarListItem>;
    max?: number;
    loading?: boolean;
    loadingRows?: number;
    formatValue?(value: number): string;
}
export declare const BarList: import("react").ForwardRefExoticComponent<BarListProps & import("react").RefAttributes<HTMLUListElement>>;
