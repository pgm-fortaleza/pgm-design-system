export interface TimeValue {
    hours: number;
    minutes: number;
}
export interface TimeInputProps {
    value: TimeValue;
    onChange(value: TimeValue): void;
    minuteStep?: number;
    error?: string;
    label?: string;
}
export declare const TimeInput: import("react").ForwardRefExoticComponent<TimeInputProps & import("react").RefAttributes<HTMLInputElement>>;
