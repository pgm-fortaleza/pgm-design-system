import { type HTMLAttributes, type ReactNode } from "react";
export type StatusTagTone = "success" | "warning" | "error" | "info" | "secondary" | "neutral";
export interface StatusTagProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: StatusTagTone;
    dot?: boolean;
    children: ReactNode;
}
export declare const StatusTag: import("react").ForwardRefExoticComponent<StatusTagProps & import("react").RefAttributes<HTMLSpanElement>>;
