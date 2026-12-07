import { type FieldsetHTMLAttributes, type FocusEvent, type InputHTMLAttributes, type ReactNode } from "react";
export type RangeFieldFormat = "currency" | "number" | "integer";
export interface NumberRange {
    from: number | null;
    to: number | null;
}
type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "size" | "prefix">;
export interface RangeFieldProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue" | "onBlur"> {
    label: string;
    value: NumberRange;
    onChange(value: NumberRange): void;
    format?: RangeFieldFormat;
    decimals?: number;
    fromLabel?: string;
    toLabel?: string;
    fromPlaceholder?: string;
    toPlaceholder?: string;
    min?: number;
    max?: number;
    required?: boolean;
    error?: boolean | string;
    supportingText?: ReactNode;
    invalidText?: string;
    outOfBoundsText?: string;
    density?: 0 | -1 | -2;
    fromInputProps?: InputProps & {
        [key: `data-${string}`]: string | undefined;
    };
    toInputProps?: InputProps & {
        [key: `data-${string}`]: string | undefined;
    };
    onBlur?(event: FocusEvent<HTMLInputElement>): void;
}
export declare const RangeField: import("react").ForwardRefExoticComponent<RangeFieldProps & import("react").RefAttributes<HTMLInputElement>>;
export {};
