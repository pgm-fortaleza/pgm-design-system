export type NumericInput = number | string | null | undefined;
export interface NumberFormatOptions {
    fallback?: string;
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
}
export declare function toNumber(value: NumericInput): number | null;
export declare function formatCurrency(value: NumericInput, options?: NumberFormatOptions): string;
export declare function parseCurrency(value: string | null | undefined): number | null;
export declare function maskCurrency(value: string | null | undefined): string;
export declare function formatNumber(value: NumericInput, options?: NumberFormatOptions): string;
export declare function formatPercent(value: NumericInput, options?: NumberFormatOptions): string;
export declare function formatCompact(value: NumericInput, options?: NumberFormatOptions): string;
