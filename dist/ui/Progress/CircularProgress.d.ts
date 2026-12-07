import { type HTMLAttributes } from "react";
export interface CircularProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "role" | "children"> {
    value?: number;
    label?: string;
    size?: number;
}
export declare const CircularProgress: import("react").ForwardRefExoticComponent<CircularProgressProps & import("react").RefAttributes<HTMLDivElement>>;
