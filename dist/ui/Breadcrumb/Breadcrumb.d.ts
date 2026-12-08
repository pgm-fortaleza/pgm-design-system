import { type HTMLAttributes, type ReactNode } from "react";
export interface BreadcrumbItem {
    label: ReactNode;
    href?: string;
}
export interface BreadcrumbLinkProps {
    href: string;
    className: string;
    children: ReactNode;
}
export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
    items: ReadonlyArray<BreadcrumbItem>;
    label?: string;
    maxItems?: number;
    expandLabel?: string;
    renderLink?(item: BreadcrumbItem, props: BreadcrumbLinkProps): ReactNode;
}
export declare const Breadcrumb: import("react").ForwardRefExoticComponent<BreadcrumbProps & import("react").RefAttributes<HTMLElement>>;
