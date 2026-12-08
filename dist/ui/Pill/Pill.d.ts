import { type ChipProps } from "../Chip";
export interface PillProps extends Omit<ChipProps, "variant" | "selected" | "onSelectedChange" | "onRemove" | "removeLabel" | "menu"> {
    selected: boolean;
    onChange(selected: boolean): void;
}
export declare const Pill: import("react").ForwardRefExoticComponent<PillProps & import("react").RefAttributes<HTMLButtonElement>>;
