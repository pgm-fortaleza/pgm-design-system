import { type ButtonHTMLAttributes, type ReactNode } from "react";
import type { CategoricalColorNumber } from "../charts";
export type ChipVariant = "assist" | "filter" | "input" | "suggestion";
export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "color"> {
    variant?: ChipVariant;
    icon?: string;
    selected?: boolean;
    onSelectedChange?(selected: boolean): void;
    menu?: boolean;
    elevated?: boolean;
    onRemove?(): void;
    removeLabel?: string;
    color?: CategoricalColorNumber;
    children: ReactNode;
}
export declare const Chip: import("react").ForwardRefExoticComponent<ChipProps & import("react").RefAttributes<HTMLButtonElement>>;
