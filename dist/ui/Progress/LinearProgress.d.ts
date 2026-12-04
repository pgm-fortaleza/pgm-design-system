import { type HTMLAttributes } from "react";
export interface LinearProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "role" | "children"> {
    value?: number;
    label?: string;
}
export declare const LinearProgress: import("react").ForwardRefExoticComponent<LinearProgressProps & import("react").RefAttributes<HTMLDivElement>>;
