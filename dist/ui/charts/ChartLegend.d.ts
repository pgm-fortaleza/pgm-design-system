import { type HTMLAttributes, type ReactNode } from "react";
export interface ChartLegendItem {
    key?: string;
    label: ReactNode;
    color: string;
    value?: ReactNode;
    dashed?: boolean;
}
export interface ChartLegendProps extends Omit<HTMLAttributes<HTMLUListElement>, "children"> {
    items: ReadonlyArray<ChartLegendItem>;
}
export declare const ChartLegend: import("react").ForwardRefExoticComponent<ChartLegendProps & import("react").RefAttributes<HTMLUListElement>>;
