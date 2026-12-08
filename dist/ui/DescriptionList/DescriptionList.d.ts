import { type HTMLAttributes, type ReactNode } from "react";
export interface DescriptionItem {
    key?: string;
    label: ReactNode;
    value: ReactNode;
    fullWidth?: boolean;
}
export type DescriptionListLayout = "stacked" | "inline";
export interface DescriptionListProps extends Omit<HTMLAttributes<HTMLDListElement>, "children"> {
    items: ReadonlyArray<DescriptionItem>;
    columns?: 1 | 2 | 3 | 4;
    layout?: DescriptionListLayout;
    emptyValue?: ReactNode;
    minColumnWidth?: string;
}
export declare const DescriptionList: import("react").ForwardRefExoticComponent<DescriptionListProps & import("react").RefAttributes<HTMLDListElement>>;
