import { type HTMLAttributes, type ReactNode } from "react";
export type PrintPageOrientation = "portrait" | "landscape";
export interface PrintPageProps extends HTMLAttributes<HTMLDivElement> {
    header?: ReactNode;
    footer?: ReactNode;
    orientation?: PrintPageOrientation;
    margin?: string;
    preview?: boolean;
    isolate?: boolean;
    theme?: string;
    children?: ReactNode;
}
export declare const PrintPage: import("react").ForwardRefExoticComponent<PrintPageProps & import("react").RefAttributes<HTMLDivElement>>;
export interface PrintSectionProps extends HTMLAttributes<HTMLDivElement> {
    avoidBreak?: boolean;
    breakBefore?: boolean;
    children?: ReactNode;
}
export declare const PrintSection: import("react").ForwardRefExoticComponent<PrintSectionProps & import("react").RefAttributes<HTMLDivElement>>;
export declare const PrintPageBreak: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & import("react").RefAttributes<HTMLDivElement>>;
export declare const printOnlyClassName: string;
export declare const screenOnlyClassName: string;
