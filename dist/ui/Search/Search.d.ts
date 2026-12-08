import { type HTMLAttributes, type InputHTMLAttributes, type ReactElement, type ReactNode, type Ref } from "react";
export type SearchSize = "medium" | "small";
export interface SearchSuggestion {
    key: string | number;
    label: ReactNode;
    supportingText?: ReactNode;
    leading?: ReactNode;
    trailing?: ReactNode;
    disabled?: boolean;
}
type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "onSubmit" | "size" | "prefix" | "type" | "role"> & {
    [key: `data-${string}`]: string | undefined;
};
export interface SearchProps<T extends SearchSuggestion = SearchSuggestion> extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "onSubmit" | "role"> {
    label: string;
    value: string;
    onChange(value: string): void;
    onSubmit?(value: string): void;
    suggestions?: ReadonlyArray<T>;
    onSuggestionSelect?(suggestion: T): void;
    placeholder?: string;
    name?: string;
    disabled?: boolean;
    autoFocus?: boolean;
    loading?: boolean;
    loadingText?: string;
    emptyText?: ReactNode;
    suggestionsLabel?: string;
    supportingText?: ReactNode;
    leading?: ReactNode;
    trailing?: ReactNode;
    clearLabel?: string;
    size?: SearchSize;
    fullWidth?: boolean;
    inputProps?: InputProps;
}
export declare const Search: <T extends SearchSuggestion = SearchSuggestion>(props: SearchProps<T> & {
    ref?: Ref<HTMLInputElement>;
}) => ReactElement | null;
export {};
