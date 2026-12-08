export type ChartColorFamily = "blue" | "purple" | "pink" | "red" | "orange" | "yellow" | "green" | "teal" | "gray";
export type ChartColorVariant = "solid" | "container" | "on-solid" | "on-container";
export type CategoricalColorNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export declare const CHART_COLOR_FAMILIES: ReadonlyArray<ChartColorFamily>;
export declare const CATEGORICAL_COLORS: ReadonlyArray<CategoricalColorNumber>;
export declare const LEGACY_CATEGORICAL_VARIABLES: ReadonlyArray<string>;
export interface ResolveOptions {
    resolve?: boolean | Element;
}
export interface ChartColorsOptions extends ResolveOptions {
    variant?: ChartColorVariant;
    families?: ReadonlyArray<ChartColorFamily>;
}
export declare function chartColor(family: ChartColorFamily, options?: ChartColorsOptions): string;
export declare function chartColors(count?: number, options?: ChartColorsOptions): string[];
export interface ChartTheme {
    text: string;
    mutedText: string;
    axis: string;
    grid: string;
    surface: string;
    tooltipBackground: string;
    tooltipText: string;
    primary: string;
    font: string;
}
export declare function chartTheme(options?: ResolveOptions): ChartTheme;
export interface CategoricalColor {
    number: CategoricalColorNumber;
    token: string;
    color: string;
    onColor: string;
    container: string;
    onContainer: string;
}
export declare function categoricalColor(number: CategoricalColorNumber, options?: ResolveOptions): CategoricalColor;
export declare function isCategoricalColor(value: unknown): value is CategoricalColorNumber;
export declare function categoricalFromLegacy(value: string | null | undefined): CategoricalColorNumber | null;
