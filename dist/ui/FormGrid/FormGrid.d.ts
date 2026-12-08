import { type HTMLAttributes, type ReactNode } from "react";
export type FormGridSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export interface FormGridProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}
export declare const FormGrid: import("react").ForwardRefExoticComponent<FormGridProps & import("react").RefAttributes<HTMLDivElement>>;
export interface FormGridItemProps extends HTMLAttributes<HTMLDivElement> {
    span?: FormGridSpan;
    spanMedium?: FormGridSpan;
    start?: FormGridSpan;
    children?: ReactNode;
}
export declare const FormGridItem: import("react").ForwardRefExoticComponent<FormGridItemProps & import("react").RefAttributes<HTMLDivElement>>;
export type FormSectionVariant = "card" | "plain";
export interface FormSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
    title?: ReactNode;
    description?: ReactNode;
    actions?: ReactNode;
    variant?: FormSectionVariant;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    children?: ReactNode;
}
export declare const FormSection: import("react").ForwardRefExoticComponent<FormSectionProps & import("react").RefAttributes<HTMLElement>>;
