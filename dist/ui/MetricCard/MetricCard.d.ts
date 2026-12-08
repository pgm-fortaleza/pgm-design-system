import { type HTMLAttributes, type ReactNode } from "react";
import { type CardPadding, type CardVariant } from "../Card";
export type MetricTrend = "up" | "down" | "neutral";
export type MetricSentiment = "positive" | "negative" | "neutral";
export type MetricCardSize = "medium" | "small";
export interface MetricTrendLabels {
    up?: string;
    down?: string;
    neutral?: string;
}
export interface MetricCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onClick"> {
    label: ReactNode;
    value: ReactNode;
    delta?: ReactNode;
    trend?: MetricTrend;
    sentiment?: MetricSentiment;
    trendLabels?: MetricTrendLabels;
    supportingText?: ReactNode;
    icon?: ReactNode;
    action?: ReactNode;
    size?: MetricCardSize;
    variant?: CardVariant;
    padding?: CardPadding;
    loading?: boolean;
    children?: ReactNode;
}
export declare const MetricCard: import("react").ForwardRefExoticComponent<MetricCardProps & import("react").RefAttributes<HTMLDivElement>>;
