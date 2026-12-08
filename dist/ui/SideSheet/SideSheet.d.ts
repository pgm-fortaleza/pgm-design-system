import { type HTMLAttributes, type ReactNode } from "react";
export type SideSheetSide = "end" | "start";
export interface SideSheetProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children"> {
    open: boolean;
    onClose(): void;
    title?: ReactNode;
    label?: string;
    modal?: boolean;
    side?: SideSheetSide;
    width?: string;
    onBack?(): void;
    backLabel?: string;
    closeLabel?: string;
    headerActions?: ReactNode;
    actions?: ReactNode;
    dismissible?: boolean;
    children?: ReactNode;
}
export declare const SideSheet: import("react").ForwardRefExoticComponent<SideSheetProps & import("react").RefAttributes<HTMLElement>>;
