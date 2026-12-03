import { type ChangeEvent, type FieldsetHTMLAttributes, type FocusEvent, type InputHTMLAttributes, type ReactNode } from "react";
export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
    label?: ReactNode;
    error?: boolean;
}
export declare const Radio: import("react").ForwardRefExoticComponent<RadioProps & import("react").RefAttributes<HTMLInputElement>>;
export interface RadioOption {
    value: string;
    label: ReactNode;
    disabled?: boolean;
}
export interface RadioGroupProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "onBlur" | "defaultValue" | "name"> {
    label: ReactNode;
    name: string;
    options: ReadonlyArray<RadioOption>;
    value?: string;
    defaultValue?: string;
    onChange?(event: ChangeEvent<HTMLInputElement>): void;
    onValueChange?(value: string): void;
    onBlur?(event: FocusEvent<HTMLInputElement>): void;
    orientation?: "vertical" | "horizontal";
    required?: boolean;
    error?: boolean | string;
    supportingText?: ReactNode;
}
export declare const RadioGroup: import("react").ForwardRefExoticComponent<RadioGroupProps & import("react").RefAttributes<HTMLInputElement>>;
