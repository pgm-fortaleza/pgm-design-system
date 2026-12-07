import { type HTMLAttributes, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode, type Ref } from "react";
import { type TableAlign, type TableDensity } from "./primitives";
export type { TableAlign, TableDensity };
export type TableKey = string | number;
export interface TableColumn<T> {
    key: string;
    header: ReactNode;
    render(row: T, index: number): ReactNode;
    align?: TableAlign;
    numeric?: boolean;
    width?: string;
    srOnlyHeader?: boolean;
}
export interface TableSelectionLabels {
    header?: string;
    menu?: string;
    page?: string;
    none?: string;
    all?(total: number | undefined): string;
}
export interface TableCompactRowState {
    selected: boolean;
}
type RowProps = HTMLAttributes<HTMLTableRowElement> & {
    [key: `data-${string}`]: string | undefined;
};
export interface TableProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    caption: string;
    columns: ReadonlyArray<TableColumn<T>>;
    rows: ReadonlyArray<T>;
    rowKey(row: T): TableKey;
    loading?: boolean;
    loadingRows?: number;
    emptyState?: ReactNode;
    renderCompactRow?(row: T, state: TableCompactRowState): ReactNode;
    toolbar?: ReactNode;
    footer?: ReactNode;
    density?: TableDensity;
    totals?: Partial<Record<string, ReactNode>>;
    totalsLabel?: string;
    onRowClick?(row: T, event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>): void;
    rowProps?(row: T): RowProps;
    selectedKeys?: ReadonlyArray<TableKey>;
    onSelectionChange?(keys: TableKey[]): void;
    isRowSelectable?(row: T): boolean;
    getRowLabel?(row: T): string;
    allResultsSelected?: boolean;
    onAllResultsSelectedChange?(selected: boolean): void;
    totalCount?: number;
    selectionLabels?: TableSelectionLabels;
}
export declare const Table: <T>(props: TableProps<T> & {
    ref?: Ref<HTMLDivElement>;
}) => ReactElement | null;
