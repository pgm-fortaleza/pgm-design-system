import { type HTMLAttributes, type ReactNode } from "react";
export interface DashboardPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "onClick"> {
    title: ReactNode;
    subtitle?: ReactNode;
    info?: ReactNode;
    infoLabel?: string;
    actions?: ReactNode;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    children?: ReactNode;
}
export declare const DashboardPanel: import("react").ForwardRefExoticComponent<DashboardPanelProps & import("react").RefAttributes<HTMLElement>>;
