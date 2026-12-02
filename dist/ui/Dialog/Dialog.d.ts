import { type DialogHTMLAttributes, type ReactNode } from "react";
export type DialogSize = "small" | "medium" | "large";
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
export declare function Dialog({ open, onClose, title, icon, closeLabel, actions, headerActions, size, dismissible, className, classNames, children, ...rest }: DialogProps): import("react").JSX.Element;
