import { type HTMLAttributes, type ReactNode } from "react";
export interface ChartSeries {
    key: string;
    label: string;
    data: ReadonlyArray<number | null | undefined>;
    color?: string;
    dashed?: boolean;
    area?: boolean;
}
export interface CartesianChartProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    label: string;
    categories: ReadonlyArray<string>;
    series: ReadonlyArray<ChartSeries>;
    height?: number;
    max?: number;
    highlight?: number;
    loading?: boolean;
    emptyText?: ReactNode;
    showLegend?: boolean;
    showTable?: boolean;
    formatValue?(value: number): string;
    formatAxis?(value: number): string;
    formatCategory?(category: string, index: number): string;
}
interface InternalProps extends CartesianChartProps {
    kind: "bar" | "line";
    stacked?: boolean;
}
export declare const CartesianChart: import("react").ForwardRefExoticComponent<InternalProps & import("react").RefAttributes<HTMLElement>>;
export interface BarChartProps extends CartesianChartProps {
    stacked?: boolean;
}
export declare const BarChart: import("react").ForwardRefExoticComponent<BarChartProps & import("react").RefAttributes<HTMLElement>>;
export type LineChartProps = CartesianChartProps;
export declare const LineChart: import("react").ForwardRefExoticComponent<CartesianChartProps & import("react").RefAttributes<HTMLElement>>;
export {};
