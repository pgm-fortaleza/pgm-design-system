import { type HTMLAttributes, type ReactNode } from "react";
export type StepperOrientation = "horizontal" | "vertical";
export type StepState = "complete" | "current" | "upcoming" | "error";
export interface StepperStep {
    key?: string;
    label: ReactNode;
    supportingText?: ReactNode;
    optional?: boolean;
    error?: boolean;
    disabled?: boolean;
}
export interface StepperStateLabels {
    complete?: string;
    current?: string;
    error?: string;
    optional?: string;
}
export interface StepperProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    steps: ReadonlyArray<StepperStep>;
    active: number;
    onStepClick?(index: number): void;
    orientation?: StepperOrientation;
    label?: string;
    stateLabels?: StepperStateLabels;
    formatProgress?(current: number, total: number): string;
}
export declare const Stepper: import("react").ForwardRefExoticComponent<StepperProps & import("react").RefAttributes<HTMLElement>>;
