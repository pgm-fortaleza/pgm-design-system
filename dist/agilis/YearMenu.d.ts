export interface YearMenuProps {
    value: number;
    years: ReadonlyArray<number>;
    onChange(year: number): void;
    label: string;
    disabled?: boolean;
}
export declare function YearMenu({ value, years, onChange, label, disabled }: YearMenuProps): import("react").JSX.Element;
