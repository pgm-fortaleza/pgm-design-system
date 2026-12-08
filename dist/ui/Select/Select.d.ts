import { type CSSProperties, type FocusEvent, type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from "react";
type Hold<T> = [T][T extends unknown ? 0 : never];
export interface SelectOptionGroup<T> {
    label: string;
    options: ReadonlyArray<T>;
}
export type SelectItem<T> = T | SelectOptionGroup<T>;
export interface SelectOptionAction<T> {
    label: string;
    icon?: string;
    destructive?: boolean;
    disabled?: boolean;
    onSelect(option: T): void;
}
interface SelectBaseProps<T> extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "defaultValue" | "children" | "placeholder" | "onBlur" | "id" | "className" | "style"> {
    label: ReactNode;
    options?: ReadonlyArray<SelectItem<T>>;
    getOptionLabel?(option: T): string;
    getOptionValue?(option: T): string;
    getOptionDescription?(option: T): ReactNode;
    isOptionDisabled?(option: T): boolean;
    searchable?: boolean;
    loadOptions?(query: string): Promise<ReadonlyArray<SelectItem<T>>>;
    minQueryLength?: number;
    debounce?: number;
    clearable?: boolean;
    placeholder?: string;
    id?: string;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    error?: boolean | string;
    supportingText?: ReactNode;
    leadingIcon?: string;
    density?: 0 | -1 | -2;
    className?: string;
    style?: CSSProperties;
    noOptionsText?: string;
    loadingText?: string;
    minQueryText?: string;
    clearLabel?: string;
    creatable?: boolean;
    onCreateOption?(text: string): T | void | Promise<T | void>;
    formatCreateLabel?(text: string): string;
    optionActions?(option: T): ReadonlyArray<SelectOptionAction<T>>;
    optionActionsLabel?(option: T): string;
    optionActionsHint?: string;
    onBlur?(event: FocusEvent<HTMLElement>): void;
}
export interface SingleSelectProps<T> extends SelectBaseProps<T> {
    multiple?: false;
    value: T | null;
    onChange(value: Hold<T> | null): void;
}
export interface MultipleSelectProps<T> extends SelectBaseProps<T> {
    multiple: true;
    value: ReadonlyArray<T>;
    onChange(value: Hold<T>[]): void;
    maxChips?: number;
}
export type SelectProps<T> = SingleSelectProps<T> | MultipleSelectProps<T>;
export declare const Select: {
    <T>(props: MultipleSelectProps<T> & {
        ref?: Ref<HTMLElement>;
    }): ReactElement;
    <T>(props: SingleSelectProps<T> & {
        ref?: Ref<HTMLElement>;
    }): ReactElement;
};
export {};
