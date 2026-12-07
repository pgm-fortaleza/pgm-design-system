import { type DialogHTMLAttributes, type ReactNode } from "react";
export type DialogSize = "small" | "medium" | "large" | "fullscreen";
export interface DialogClassNames {
    surface?: string;
    header?: string;
    title?: string;
    content?: string;
    actions?: string;
}
export interface DialogProps extends Omit<DialogHTMLAttributes<HTMLDialogElement>, "open" | "title" | "children" | "onClose" | "onCancel"> {
    open: boolean;
    onClose(): void;
    title?: ReactNode;
    icon?: ReactNode;
    closeLabel?: string;
    actions?: ReactNode;
    headerActions?: ReactNode;
    size?: DialogSize;
    dismissible?: boolean;
    className?: string;
    classNames?: DialogClassNames;
    children?: ReactNode;
}
export declare const Dialog: import("react").ForwardRefExoticComponent<DialogProps & import("react").RefAttributes<HTMLDialogElement>>;
