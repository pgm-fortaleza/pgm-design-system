import { type DashboardPanelProps } from "./DashboardPanel";
import type { Prescriptions } from "./types";
export interface DebtPrescriptionsLabels {
    title: string;
    info: string;
    upcoming(year: number): string;
    prescribed: string;
    toPrescribe: string;
    chart(year: number): string;
}
export interface DebtPrescriptionsProps extends Omit<DashboardPanelProps, "title" | "children"> {
    data?: Prescriptions | null;
    loading?: boolean;
    today?: Date;
    labels?: Partial<DebtPrescriptionsLabels>;
}
export declare const DebtPrescriptions: import("react").ForwardRefExoticComponent<DebtPrescriptionsProps & import("react").RefAttributes<HTMLElement>>;
