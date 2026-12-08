import { type HTMLAttributes, type ReactElement, type ReactNode, type Ref } from "react";
type Key = string | number;
export interface ReorderableItemState {
    index: number;
    dragging: boolean;
}
export interface ReorderableAnnouncements {
    grab?(label: string, position: number, total: number): string;
    move?(label: string, position: number, total: number): string;
    drop?(label: string, position: number, total: number): string;
    cancel?(label: string, position: number, total: number): string;
}
export interface ReorderableListProps<T> extends Omit<HTMLAttributes<HTMLUListElement>, "children"> {
    items: ReadonlyArray<T>;
    getKey(item: T): Key;
    getLabel(item: T): string;
    renderItem(item: T, state: ReorderableItemState): ReactNode;
    onReorder(items: T[]): void;
    disabled?: boolean;
    label?: string;
    handleLabel?(label: string): string;
    instructions?: string;
    announcements?: ReorderableAnnouncements;
}
export declare const ReorderableList: <T>(props: ReorderableListProps<T> & {
    ref?: Ref<HTMLUListElement>;
}) => ReactElement | null;
export {};
