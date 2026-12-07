import { type HTMLAttributes, type ReactNode } from "react";
export type CalloutTone = "neutral" | "info" | "success" | "warning" | "error";
export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    tone?: CalloutTone;
    title?: ReactNode;
    icon?: ReactNode | false;
    actions?: ReactNode;
    live?: boolean;
    onClose?(): void;
    closeLabel?: string;
    children?: ReactNode;
}
export declare const Callout: import("react").ForwardRefExoticComponent<CalloutProps & import("react").RefAttributes<HTMLDivElement>>;
