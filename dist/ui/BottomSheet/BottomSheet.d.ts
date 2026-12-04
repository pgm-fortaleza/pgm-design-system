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
export declare function BottomSheet({ open, onClose, title, label, dragHandle, dismissible, className, children, ...rest }: BottomSheetProps): import("react").JSX.Element;
