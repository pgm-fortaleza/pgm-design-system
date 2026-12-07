import { type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from "react";
export type TableAlign = "start" | "center" | "end";
export interface TableColumn<T> {
    key: string;
    header: ReactNode;
    render(row: T): ReactNode;
    align?: TableAlign;
    width?: string;
    srOnlyHeader?: boolean;
}
export interface TableProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    caption: string;
    columns: ReadonlyArray<TableColumn<T>>;
    rows: ReadonlyArray<T>;
    rowKey(row: T): string | number;
    loading?: boolean;
    loadingRows?: number;
    emptyState?: ReactNode;
    renderCompactRow?(row: T): ReactNode;
}
export declare const Table: <T>(props: TableProps<T> & {
    ref?: Ref<HTMLDivElement>;
}) => ReactElement | null;
