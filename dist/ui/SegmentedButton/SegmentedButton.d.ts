import { type HTMLAttributes, type ReactNode } from "react";
export interface SegmentedButtonOption {
    value: string;
    label?: ReactNode;
    icon?: string;
    disabled?: boolean;
    ariaLabel?: string;
}
interface Common extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "children" | "defaultValue"> {
    options: ReadonlyArray<SegmentedButtonOption>;
    label: string;
    density?: 0 | -1 | -2;
    disabled?: boolean;
}
export interface SingleSegmentedButtonProps extends Common {
    multiple?: false;
    value: string | null;
    onChange(value: string): void;
}
export interface MultipleSegmentedButtonProps extends Common {
    multiple: true;
    value: ReadonlyArray<string>;
    onChange(value: string[]): void;
}
export type SegmentedButtonProps = SingleSegmentedButtonProps | MultipleSegmentedButtonProps;
export declare const SegmentedButton: import("react").ForwardRefExoticComponent<SegmentedButtonProps & import("react").RefAttributes<HTMLDivElement>>;
export {};
