export interface DateRules {
    min?: string;
    max?: string;
    disabledWeekdays?: ReadonlyArray<number>;
    disabledDates?: ReadonlyArray<string>;
    isDateDisabled?(date: string): boolean;
}
export interface CalendarDay {
    year: number;
    month: number;
    day: number;
}
export declare function toIso({ year, month, day }: CalendarDay): string;
export declare function fromIso(iso: string | null | undefined): CalendarDay | null;
export declare function shift(day: CalendarDay, days: number): CalendarDay;
export declare function shiftMonth(day: CalendarDay, months: number): CalendarDay;
export declare function daysInMonth(year: number, month: number): number;
export declare function weekday(day: CalendarDay): number;
export declare function today(): CalendarDay;
export declare function isDisabled(iso: string, rules: DateRules): boolean;
export declare function monthGrid(year: number, month: number): Array<Array<CalendarDay | null>>;
export declare function digits(text: string): string;
export declare function maskDate(text: string, withTime?: boolean): string;
export declare function maskRange(text: string, withTime?: boolean): string;
export declare function displayToIso(text: string, withTime?: boolean): string | null;
export declare function isoToDisplay(iso: string | null | undefined): string;
export declare function timeOf(iso: string | null | undefined): {
    hours: number;
    minutes: number;
} | null;
export declare function withTime(date: string, hours: number, minutes: number): string;
export declare function timeAllowed(iso: string, rules: {
    min?: string;
    max?: string;
    minTime?: string;
    maxTime?: string;
}): boolean;
export declare function daysBetween(start: string, end: string): number;
export declare function monthLabel(year: number, month: number): string;
export declare function dayLabel(day: CalendarDay): string;
export declare const WEEKDAYS: {
    short: string;
    long: string;
}[];
