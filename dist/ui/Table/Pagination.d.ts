import { type HTMLAttributes } from "react";
export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "children"> {
    page: number;
    perPage: number;
    total: number;
    onChange(page: number): void;
    perPageOptions?: ReadonlyArray<number>;
    onPerPageChange?(perPage: number, page: number): void;
    showFirstLast?: boolean;
    disabled?: boolean;
    label?: string;
    previousLabel?: string;
    nextLabel?: string;
    firstLabel?: string;
    lastLabel?: string;
    perPageLabel?: string;
    formatRange?(first: number, last: number, total: number): string;
}
export declare const Pagination: import("react").ForwardRefExoticComponent<PaginationProps & import("react").RefAttributes<HTMLElement>>;
