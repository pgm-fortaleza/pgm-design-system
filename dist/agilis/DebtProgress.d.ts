import { type DashboardPanelProps } from "./DashboardPanel";
import type { NegotiationProgress } from "./types";
export interface DebtProgressLabels {
    title: string;
    info: string;
    compare(currentYear: number): string;
    year: string;
    chart(currentYear: number, previousYear: number): string;
    states: Readonly<Record<string, string>>;
}
export interface DebtProgressProps extends Omit<DashboardPanelProps, "title" | "children"> {
    data?: ReadonlyArray<NegotiationProgress> | null;
    previousYear: number;
    currentYear?: number;
    years?: ReadonlyArray<number>;
    onPreviousYearChange?(year: number): void;
    loading?: boolean;
    labels?: Partial<DebtProgressLabels>;
}
export declare const DebtProgress: import("react").ForwardRefExoticComponent<DebtProgressProps & import("react").RefAttributes<HTMLElement>>;
