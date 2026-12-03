import { type DateRules } from "./dates";
export interface CalendarProps {
    rules: DateRules;
    selected?: string | null;
    rangeStart?: string | null;
    rangeEnd?: string | null;
    initial?: string | null;
    autoFocus?: boolean;
    label: string;
    onSelect(date: string): void;
}
export declare function Calendar(props: CalendarProps): import("react").JSX.Element;
