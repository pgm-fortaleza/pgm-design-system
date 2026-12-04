import { type ReactNode } from "react";
export interface SegmentedButtonOption {
    value: string;
    label?: ReactNode;
    icon?: string;
    disabled?: boolean;
    ariaLabel?: string;
}
interface Common {
    options: ReadonlyArray<SegmentedButtonOption>;
    label: string;
    density?: 0 | -1 | -2;
    disabled?: boolean;
    className?: string;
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
export declare function SegmentedButton(props: SegmentedButtonProps): import("react").JSX.Element;
export {};
