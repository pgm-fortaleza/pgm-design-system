import { type HTMLAttributes, type ReactNode } from "react";
export type DetailHeaderVariant = "plain" | "filled" | "outlined";
export interface DetailHeaderItem {
    key?: string;
    label: ReactNode;
    value: ReactNode;
    emphasis?: boolean;
}
export interface DetailHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children"> {
    title: ReactNode;
    headingLevel?: 1 | 2 | 3;
    breadcrumb?: ReactNode;
    overline?: ReactNode;
    supportingText?: ReactNode;
    leading?: ReactNode;
    status?: ReactNode;
    actions?: ReactNode;
    items?: ReadonlyArray<DetailHeaderItem>;
    emptyValue?: ReactNode;
    variant?: DetailHeaderVariant;
    sticky?: boolean;
    children?: ReactNode;
}
export declare const DetailHeader: import("react").ForwardRefExoticComponent<DetailHeaderProps & import("react").RefAttributes<HTMLElement>>;
