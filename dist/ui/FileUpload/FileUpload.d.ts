import { type HTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { type FileItemLabels, type FileItemStatus } from "./FileItem";
import { type FileRejection } from "./files";
export type FileUploadVariant = "dropzone" | "button";
export interface FileUploadItem {
    key: string | number;
    name: string;
    size?: number;
    type?: string;
    meta?: ReactNode;
    status?: FileItemStatus;
    progress?: number;
    error?: ReactNode;
    href?: string;
    extra?: ReactNode;
}
export interface FileUploadMessages {
    type?(file: File): string;
    size?(file: File, maxSize: number): string;
    count?(file: File, maxFiles: number): string;
}
type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "accept" | "multiple" | "onChange" | "disabled" | "value"> & {
    [key: `data-${string}`]: string | undefined;
};
export interface FileUploadProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "children"> {
    onFilesAdd(files: File[]): void;
    files?: ReadonlyArray<FileUploadItem>;
    onRemove?(item: FileUploadItem): void;
    onPreview?(item: FileUploadItem): void;
    onRetry?(item: FileUploadItem): void;
    onReject?(rejections: FileRejection[]): void;
    label?: ReactNode;
    accept?: string;
    multiple?: boolean;
    maxSize?: number;
    maxFiles?: number;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    variant?: FileUploadVariant;
    dropText?: ReactNode;
    browseText?: ReactNode;
    buttonLabel?: ReactNode;
    icon?: string;
    supportingText?: ReactNode;
    error?: boolean | string;
    messages?: FileUploadMessages;
    fileLabels?: FileItemLabels;
    inputProps?: InputProps;
}
export declare const FileUpload: import("react").ForwardRefExoticComponent<FileUploadProps & import("react").RefAttributes<HTMLInputElement>>;
export {};
