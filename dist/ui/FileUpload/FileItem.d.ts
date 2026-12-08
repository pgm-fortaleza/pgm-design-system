import { type HTMLAttributes, type ReactNode } from "react";
export type FileItemStatus = "idle" | "uploading" | "done" | "error";
export interface FileItemLabels {
    preview?(name: string): string;
    remove?(name: string): string;
    retry?(name: string): string;
    uploading?(progress: number | undefined): string;
}
export interface FileItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    name: string;
    size?: number;
    type?: string;
    meta?: ReactNode;
    status?: FileItemStatus;
    progress?: number;
    error?: ReactNode;
    icon?: ReactNode;
    href?: string;
    extra?: ReactNode;
    disabled?: boolean;
    onPreview?(): void;
    onRemove?(): void;
    onRetry?(): void;
    labels?: FileItemLabels;
}
export declare const FileItem: import("react").ForwardRefExoticComponent<FileItemProps & import("react").RefAttributes<HTMLDivElement>>;
