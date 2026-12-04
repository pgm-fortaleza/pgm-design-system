import { type ReactNode } from "react";
export interface SnackbarAction {
    label: string;
    onClick(): void;
}
export interface SnackbarProps {
    message: string | null;
    onClose(): void;
    duration?: number;
    action?: SnackbarAction;
    closeLabel?: string;
    messageKey?: string | number;
}
export declare function Snackbar({ message, onClose, duration, action, closeLabel, messageKey }: SnackbarProps): import("react").JSX.Element;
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
