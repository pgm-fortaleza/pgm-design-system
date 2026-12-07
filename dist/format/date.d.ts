export type DateInput = Date | string | number | null | undefined;
export interface DateFormatOptions {
    withTime?: boolean;
    timeSeparator?: string;
    fallback?: string;
}
export declare function parseDate(value: string | null | undefined): Date | null;
export declare function toDate(value: DateInput): Date | null;
export declare function formatDate(value: DateInput, options?: DateFormatOptions): string;
export declare function formatTime(value: DateInput, options?: Pick<DateFormatOptions, "fallback">): string;
export declare function formatMonthYear(value: DateInput, options?: Pick<DateFormatOptions, "fallback">): string;
export declare function toIsoDate(value: DateInput): string;
export declare function maskDate(value: string | null | undefined): string;
export declare function maskDateTime(value: string | null | undefined): string;
