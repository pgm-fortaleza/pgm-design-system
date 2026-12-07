import { type HTMLAttributes, type ReactNode } from "react";
export type TaskItemStatus = "pending" | "running" | "done" | "error";
export type TaskProgressPosition = "fixed" | "static";
export interface TaskProgressItem {
    key: string | number;
    label: ReactNode;
    status: TaskItemStatus;
    error?: ReactNode;
}
export interface TaskProgressLabels {
    region?: string;
    expand?: string;
    collapse?: string;
    close?: string;
    cancel?: string;
    retry?(label: ReactNode): string;
    summary?(done: number, failed: number, total: number): string;
    status?: Partial<Record<TaskItemStatus, string>>;
}
export interface TaskProgressProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children"> {
    title: ReactNode;
    items?: ReadonlyArray<TaskProgressItem>;
    total?: number;
    completed?: number;
    failed?: number;
    progress?: number;
    supportingText?: ReactNode;
    expanded?: boolean;
    defaultExpanded?: boolean;
    onExpandedChange?(expanded: boolean): void;
    onClose?(): void;
    onCancel?(): void;
    onRetry?(item: TaskProgressItem): void;
    actions?: ReactNode;
    position?: TaskProgressPosition;
    labels?: TaskProgressLabels;
}
export declare const TaskProgress: import("react").ForwardRefExoticComponent<TaskProgressProps & import("react").RefAttributes<HTMLElement>>;
