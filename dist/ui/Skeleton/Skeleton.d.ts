import { type CSSProperties, type HTMLAttributes } from "react";
export type SkeletonShape = "text" | "rect" | "circle";
export interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
    shape?: SkeletonShape;
    width?: CSSProperties["width"];
    height?: CSSProperties["height"];
}
export declare const Skeleton: import("react").ForwardRefExoticComponent<SkeletonProps & import("react").RefAttributes<HTMLSpanElement>>;
