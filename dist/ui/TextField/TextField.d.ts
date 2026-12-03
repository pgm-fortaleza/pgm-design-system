import { type ChangeEvent, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { type FieldControlProps } from "../internal/Field";
type NativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix" | "onChange" | "children">;
export type TextFieldControlProps = Omit<NativeProps, keyof FieldControlProps> & FieldControlProps & {
    ref: Ref<HTMLInputElement>;
    onChange(event: ChangeEvent<HTMLInputElement>): void;
};
export interface TextFieldProps extends NativeProps {
    label: ReactNode;
    supportingText?: ReactNode;
    error?: boolean | string;
    leadingIcon?: string;
    trailingIcon?: string;
    trailing?: ReactNode;
    prefix?: ReactNode;
    suffix?: ReactNode;
    multiline?: boolean;
    rows?: number;
    maxRows?: number;
    density?: 0 | -1 | -2;
    onChange?(event: ChangeEvent<HTMLInputElement & HTMLTextAreaElement>): void;
    renderInput?(props: TextFieldControlProps): ReactNode;
}
export declare const TextField: import("react").ForwardRefExoticComponent<TextFieldProps & import("react").RefAttributes<HTMLInputElement & HTMLTextAreaElement>>;
export {};
