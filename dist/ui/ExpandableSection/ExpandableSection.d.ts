import { type HTMLAttributes, type ReactNode } from "react";
export type ExpandableSectionVariant = "outlined" | "filled" | "plain";
export type ExpandableIconPosition = "start" | "end";
export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
    multiple?: boolean;
    expanded?: ReadonlyArray<string>;
    defaultExpanded?: ReadonlyArray<string>;
    onExpandedChange?(expanded: string[]): void;
    children: ReactNode;
}
export declare const Accordion: import("react").ForwardRefExoticComponent<AccordionProps & import("react").RefAttributes<HTMLDivElement>>;
export interface ExpandableSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
    title: ReactNode;
    value?: string;
    supportingText?: ReactNode;
    meta?: ReactNode;
    actions?: ReactNode;
    leading?: ReactNode;
    expanded?: boolean;
    defaultExpanded?: boolean;
    onExpandedChange?(expanded: boolean): void;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    variant?: ExpandableSectionVariant;
    iconPosition?: ExpandableIconPosition;
    disabled?: boolean;
    keepMounted?: boolean;
    flush?: boolean;
    children?: ReactNode;
}
export declare const ExpandableSection: import("react").ForwardRefExoticComponent<ExpandableSectionProps & import("react").RefAttributes<HTMLElement>>;
