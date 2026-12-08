import { type FocusEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { type DateRules } from "./dates";
interface CommonProps extends DateRules, Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "min" | "max" | "type" | "children" | "size" | "label"> {
    label: ReactNode;
    id?: string;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    error?: boolean | string;
    supportingText?: ReactNode;
    placeholder?: string;
    density?: 0 | -1 | -2;
    className?: string;
    invalidText?: string;
    unavailableText?: string;
    openLabel?: string;
    onBlur?(event: FocusEvent<HTMLInputElement>): void;
}
export interface DatePickerProps extends CommonProps {
    value: string | null;
    onChange(value: string | null): void;
    withTime?: boolean;
    minuteStep?: number;
    minTime?: string;
    maxTime?: string;
    unavailableTimeText?: string;
}
export interface DateRange {
    start: string | null;
    end: string | null;
}
export interface DateRangePickerProps extends CommonProps {
    value: DateRange;
    onChange(value: DateRange): void;
    minDays?: number;
    maxDays?: number;
    withTime?: boolean;
    minuteStep?: number;
    defaultStartTime?: string;
    defaultEndTime?: string;
    startTimeLabel?: string;
    endTimeLabel?: string;
}
export declare const DatePicker: import("react").ForwardRefExoticComponent<DatePickerProps & import("react").RefAttributes<HTMLInputElement>>;
export declare const DateRangePicker: import("react").ForwardRefExoticComponent<DateRangePickerProps & import("react").RefAttributes<HTMLInputElement>>;
export {};
