import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
export type CardVariant = "outlined" | "filled" | "elevated";
export type CardPadding = "none" | "compact" | "normal";
interface BaseProps {
    variant?: CardVariant;
    padding?: CardPadding;
    selected?: boolean;
    disabled?: boolean;
    className?: string;
    children?: ReactNode;
}
type AsStatic = BaseProps & {
    href?: undefined;
    onClick?: undefined;
} & Omit<HTMLAttributes<HTMLDivElement>, keyof BaseProps | "onClick">;
type AsLink = BaseProps & {
    href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps>;
type AsButton = BaseProps & {
    href?: undefined;
    onClick(event: MouseEvent<HTMLButtonElement>): void;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps | "onClick">;
export type CardProps = AsStatic | AsLink | AsButton;
export declare const Card: import("react").ForwardRefExoticComponent<CardProps & import("react").RefAttributes<HTMLElement>>;
export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    title: ReactNode;
    subtitle?: ReactNode;
    icon?: string;
    actions?: ReactNode;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
}
export declare const CardHeader: import("react").ForwardRefExoticComponent<CardHeaderProps & import("react").RefAttributes<HTMLDivElement>>;
export interface CardActionsProps extends HTMLAttributes<HTMLDivElement> {
    align?: "start" | "end" | "space-between";
}
export declare const CardActions: import("react").ForwardRefExoticComponent<CardActionsProps & import("react").RefAttributes<HTMLDivElement>>;
export {};
