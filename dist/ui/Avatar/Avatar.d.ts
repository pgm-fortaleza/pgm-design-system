import { type HTMLAttributes, type ReactNode } from "react";
export type AvatarSize = "extra-small" | "small" | "medium" | "large";
export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
    name?: string;
    src?: string;
    icon?: ReactNode;
    size?: AvatarSize;
    decorative?: boolean;
}
export declare function initials(name: string): string;
export declare const Avatar: import("react").ForwardRefExoticComponent<AvatarProps & import("react").RefAttributes<HTMLSpanElement>>;
