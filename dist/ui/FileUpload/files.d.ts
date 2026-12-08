export type FileRejectionReason = "type" | "size" | "count";
export interface FileRejection {
    file: File;
    reason: FileRejectionReason;
    message: string;
}
export declare function formatFileSize(bytes: number): string;
export declare function acceptsFile(file: File, accept: string | undefined): boolean;
export declare function fileIcon(name: string, type?: string): "image" | "picture_as_pdf" | "table_view" | "description" | "folder_zip" | "draft";
export interface ValidateOptions {
    accept?: string;
    maxSize?: number;
    maxFiles?: number;
    current?: number;
    typeMessage?(file: File): string;
    sizeMessage?(file: File, maxSize: number): string;
    countMessage?(file: File, maxFiles: number): string;
}
export declare function validateFiles(files: ReadonlyArray<File>, options: ValidateOptions): {
    accepted: File[];
    rejected: FileRejection[];
};
