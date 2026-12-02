import { type InputHTMLAttributes, type ReactNode } from "react";
export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "role"> {
    label?: ReactNode;
    icons?: boolean;
    labelPlacement?: "start" | "end";
}
export declare const Switch: import("react").ForwardRefExoticComponent<SwitchProps & import("react").RefAttributes<HTMLInputElement>>;
