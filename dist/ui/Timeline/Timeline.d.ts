import { type LiHTMLAttributes, type OlHTMLAttributes, type ReactNode } from "react";
export type TimelineTone = "neutral" | "primary" | "success" | "warning" | "error";
export type TimelineDensity = 0 | -1 | -2;
export interface TimelineProps extends OlHTMLAttributes<HTMLOListElement> {
    label?: string;
    density?: TimelineDensity;
    children: ReactNode;
}
export declare const Timeline: import("react").ForwardRefExoticComponent<TimelineProps & import("react").RefAttributes<HTMLOListElement>>;
export interface TimelineGroupProps extends Omit<LiHTMLAttributes<HTMLLIElement>, "title"> {
    label: ReactNode;
    dateTime?: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    children: ReactNode;
}
export declare const TimelineGroup: import("react").ForwardRefExoticComponent<TimelineGroupProps & import("react").RefAttributes<HTMLLIElement>>;
export interface TimelineItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, "title"> {
    title: ReactNode;
    icon?: ReactNode;
    tone?: TimelineTone;
    supportingText?: ReactNode;
    time?: ReactNode;
    dateTime?: string;
    actions?: ReactNode;
    children?: ReactNode;
}
export declare const TimelineItem: import("react").ForwardRefExoticComponent<TimelineItemProps & import("react").RefAttributes<HTMLLIElement>>;
