import { type ReactNode } from "react";
import { type DashboardPanelProps } from "./DashboardPanel";
import type { DebtAmountResponse } from "./types";
export interface DebtCollectionLabels {
    title: string;
    info: string;
    total: string;
    states: Readonly<Record<string, string>>;
}
export interface DebtCollectionProps extends Omit<DashboardPanelProps, "title" | "children"> {
    data?: DebtAmountResponse | null;
    loading?: boolean;
    year?: number;
    period?: ReactNode;
    labels?: Partial<DebtCollectionLabels>;
}
export declare const DebtCollection: import("react").ForwardRefExoticComponent<DebtCollectionProps & import("react").RefAttributes<HTMLElement>>;
