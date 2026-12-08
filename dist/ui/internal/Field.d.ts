import { type CSSProperties, type ReactNode } from "react";
export interface FieldControlProps {
    id: string;
    className: string;
    placeholder: string;
    "aria-describedby"?: string;
    "aria-invalid"?: true;
}
export interface FieldProps {
    id: string;
    label: ReactNode;
    required?: boolean;
    disabled?: boolean;
    error?: boolean | string;
    supportingText?: ReactNode;
    leadingIcon?: string;
    trailingIcon?: string;
    trailing?: ReactNode;
    prefix?: ReactNode;
    suffix?: ReactNode;
    placeholder?: string;
    multiline?: boolean;
    floating?: boolean;
    focused?: boolean;
    counter?: ReactNode;
    density?: 0 | -1 | -2;
    className?: string;
    style?: CSSProperties;
    containerClassName?: string;
    bodyClassName?: string;
    containerRef?: (element: HTMLDivElement | null) => void;
    children(control: FieldControlProps): ReactNode;
}
export declare function Field(props: FieldProps): import("react").JSX.Element;
