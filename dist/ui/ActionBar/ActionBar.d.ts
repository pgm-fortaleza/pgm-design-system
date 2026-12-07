import { type HTMLAttributes, type ReactNode } from "react";
export type ActionBarPosition = "sticky" | "fixed" | "static";
export interface ActionBarProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
    title: ReactNode;
    supportingText?: ReactNode;
    actions?: ReactNode;
    open?: boolean;
    position?: ActionBarPosition;
    bleed?: boolean;
    label?: string;
    onClear?(): void;
    clearLabel?: string;
}
export declare const ActionBar: import("react").ForwardRefExoticComponent<ActionBarProps & import("react").RefAttributes<HTMLElement>>;
