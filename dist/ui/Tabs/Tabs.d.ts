import { type HTMLAttributes, type ReactNode } from "react";
export type TabsVariant = "primary" | "secondary";
export interface TabItem {
    value: string;
    label: ReactNode;
    icon?: string;
    count?: number;
    disabled?: boolean;
    content?: ReactNode;
}
export interface TabsClassNames {
    tablist?: string;
    tab?: string;
    panel?: string;
}
export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
    items: ReadonlyArray<TabItem>;
    value: string;
    onChange(value: string): void;
    label?: string;
    variant?: TabsVariant;
    scrollable?: boolean;
    keepMounted?: boolean;
    classNames?: TabsClassNames;
}
export declare const Tabs: import("react").ForwardRefExoticComponent<TabsProps & import("react").RefAttributes<HTMLDivElement>>;
