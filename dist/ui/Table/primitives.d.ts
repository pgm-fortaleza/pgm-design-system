import { type ChangeEvent, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type ReactNode, type TdHTMLAttributes, type ThHTMLAttributes } from "react";
export type TableAlign = "start" | "center" | "end";
export type TableDensity = 0 | -1 | -2;
export interface TableContainerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    caption: ReactNode;
    showCaption?: boolean;
    toolbar?: ReactNode;
    footer?: ReactNode;
    afterTable?: ReactNode;
    density?: TableDensity;
    tableClassName?: string;
    children: ReactNode;
}
export declare const TableContainer: import("react").ForwardRefExoticComponent<TableContainerProps & import("react").RefAttributes<HTMLDivElement>>;
export interface TableToolbarProps extends HTMLAttributes<HTMLDivElement> {
}
export declare const TableToolbar: import("react").ForwardRefExoticComponent<TableToolbarProps & import("react").RefAttributes<HTMLDivElement>>;
export declare const TableHead: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLTableSectionElement> & import("react").RefAttributes<HTMLTableSectionElement>>;
export declare const TableBody: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLTableSectionElement> & import("react").RefAttributes<HTMLTableSectionElement>>;
export declare const TableFooter: import("react").ForwardRefExoticComponent<HTMLAttributes<HTMLTableSectionElement> & import("react").RefAttributes<HTMLTableSectionElement>>;
export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
    selected?: boolean;
    total?: boolean;
    onActivate?(event: MouseEvent<HTMLTableRowElement> | KeyboardEvent<HTMLTableRowElement>): void;
}
export declare const TableRow: import("react").ForwardRefExoticComponent<TableRowProps & import("react").RefAttributes<HTMLTableRowElement>>;
export interface TableCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, "align">, Pick<ThHTMLAttributes<HTMLTableCellElement>, "scope"> {
    align?: TableAlign;
    numeric?: boolean;
    header?: boolean;
    width?: string;
    srOnly?: boolean;
}
export declare const TableCell: import("react").ForwardRefExoticComponent<TableCellProps & import("react").RefAttributes<HTMLTableCellElement>>;
export interface TableCheckboxCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, "onChange"> {
    checked: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    label: string;
    onChange(checked: boolean, event: ChangeEvent<HTMLInputElement>): void;
    inputProps?: HTMLAttributes<HTMLInputElement> & {
        [key: `data-${string}`]: string | undefined;
    };
    children?: ReactNode;
}
export declare const TableCheckboxCell: import("react").ForwardRefExoticComponent<TableCheckboxCellProps & import("react").RefAttributes<HTMLTableCellElement>>;
