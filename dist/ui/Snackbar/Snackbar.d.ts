import { type HTMLAttributes, type ReactNode } from "react";
export interface SnackbarAction {
    label: string;
    onClick(): void;
}
export interface SnackbarProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "role"> {
    message: string | null;
    onClose(): void;
    duration?: number;
    action?: SnackbarAction;
    closeLabel?: string;
    messageKey?: string | number;
}
export declare const Snackbar: import("react").ForwardRefExoticComponent<SnackbarProps & import("react").RefAttributes<HTMLDivElement>>;
export interface SnackbarOptions {
    message: string;
    action?: SnackbarAction;
    duration?: number;
    closeLabel?: string;
}
export interface SnackbarContextValue {
    show(options: SnackbarOptions | string): void;
    dismiss(): void;
}
export interface SnackbarProviderProps {
    duration?: number;
    closeLabel?: string;
    children: ReactNode;
}
export declare function SnackbarProvider({ duration, closeLabel, children }: SnackbarProviderProps): import("react").JSX.Element;
export declare function useSnackbar(): SnackbarContextValue;
