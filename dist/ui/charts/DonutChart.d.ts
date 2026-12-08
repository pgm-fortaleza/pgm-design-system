import { type HTMLAttributes, type ReactNode } from "react";
export interface DonutSegment {
    key: string;
    label: string;
    value: number;
    color?: string;
}
export interface DonutChartProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    label: string;
    segments: ReadonlyArray<DonutSegment>;
    centerValue?: ReactNode;
    centerLabel?: ReactNode;
    size?: number;
    thickness?: number;
    loading?: boolean;
    emptyText?: ReactNode;
    showLegend?: boolean;
    showPercent?: boolean;
    formatValue?(value: number): string;
    formatPercent?(percent: number): string;
}
export declare const DonutChart: import("react").ForwardRefExoticComponent<DonutChartProps & import("react").RefAttributes<HTMLElement>>;
