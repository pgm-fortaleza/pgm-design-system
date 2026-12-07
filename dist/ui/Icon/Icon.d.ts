import { type HTMLAttributes } from "react";
export type IconRole = "display-large" | "display-medium" | "display-small" | "headline-large" | "headline-medium" | "headline-small" | "title-large" | "title-medium" | "title-small" | "body-large" | "body-medium" | "body-small" | "label-large" | "label-medium" | "label-small";
export type IconSize = number | IconRole;
export type IconWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700;
export type IconGrade = -25 | 0 | 200;
export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
    name: string;
    filled?: boolean;
    size?: IconSize;
    weight?: IconWeight;
    grade?: IconGrade;
    label?: string;
}
export declare const Icon: import("react").ForwardRefExoticComponent<IconProps & import("react").RefAttributes<HTMLSpanElement>>;
