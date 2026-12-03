import { type ButtonHTMLAttributes, type ReactNode } from "react";
export type ChipVariant = "assist" | "filter" | "input" | "suggestion";
export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
    variant?: ChipVariant;
    icon?: string;
    selected?: boolean;
    onSelectedChange?(selected: boolean): void;
    menu?: boolean;
    elevated?: boolean;
    onRemove?(): void;
    removeLabel?: string;
    children: ReactNode;
}
export declare const Chip: import("react").ForwardRefExoticComponent<ChipProps & import("react").RefAttributes<HTMLButtonElement>>;
