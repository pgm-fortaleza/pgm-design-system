import { type DialogHTMLAttributes, type ReactNode } from "react";
export interface BottomSheetProps extends Omit<DialogHTMLAttributes<HTMLDialogElement>, "open" | "title" | "children" | "onClose" | "onCancel"> {
    open: boolean;
    onClose(): void;
    title?: ReactNode;
    label?: string;
    dragHandle?: boolean;
    dismissible?: boolean;
    children?: ReactNode;
}
export declare const BottomSheet: import("react").ForwardRefExoticComponent<BottomSheetProps & import("react").RefAttributes<HTMLDialogElement>>;
