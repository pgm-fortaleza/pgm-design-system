import { type ReactNode } from "react";
import { type DashboardPanelProps } from "./DashboardPanel";
import type { NegotiationPerMonthResponse, Negotiations } from "./types";
export interface DebtNegotiationsLabels {
    title: string;
    info: string;
    paid(year: number): string;
    chart(year: number): string;
    year: string;
    started: string;
    active: string;
    overdue: string;
    lost: string;
    series: string;
}
export interface DebtNegotiationsProps extends Omit<DashboardPanelProps, "title" | "children"> {
    negotiations?: Negotiations | null;
    perMonth?: NegotiationPerMonthResponse | null;
    year: number;
    years?: ReadonlyArray<number>;
    onYearChange?(year: number): void;
    loading?: boolean;
    period?: ReactNode;
    labels?: Partial<DebtNegotiationsLabels>;
}
export declare const DebtNegotiations: import("react").ForwardRefExoticComponent<DebtNegotiationsProps & import("react").RefAttributes<HTMLElement>>;
