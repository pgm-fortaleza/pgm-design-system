import { type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode, type Ref } from "react";
export type NavigationDrawerVariant = "standard" | "modal";
export interface NavigationDrawerLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    className: string;
    children: ReactNode;
    ref?: Ref<HTMLAnchorElement>;
}
export interface NavigationDrawerProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    label: string;
    variant?: NavigationDrawerVariant;
    open?: boolean;
    onClose?(): void;
    closeLabel?: string;
    headline?: ReactNode;
    header?: ReactNode;
    footer?: ReactNode;
    renderLink?(props: NavigationDrawerLinkProps): ReactNode;
    children: ReactNode;
}
export declare const NavigationDrawer: import("react").ForwardRefExoticComponent<NavigationDrawerProps & import("react").RefAttributes<HTMLElement>>;
export interface NavigationDrawerItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> {
    href: string;
    icon?: string;
    active?: boolean;
    badge?: ReactNode;
    renderLink?(props: NavigationDrawerLinkProps): ReactNode;
    children: ReactNode;
}
export declare const NavigationDrawerItem: import("react").ForwardRefExoticComponent<NavigationDrawerItemProps & import("react").RefAttributes<HTMLAnchorElement>>;
export interface NavigationDrawerSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    label: ReactNode;
    children: ReactNode;
}
export declare const NavigationDrawerSection: import("react").ForwardRefExoticComponent<NavigationDrawerSectionProps & import("react").RefAttributes<HTMLDivElement>>;
export interface NavigationDrawerGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    label: ReactNode;
    icon?: string;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?(open: boolean): void;
    children: ReactNode;
}
export declare const NavigationDrawerGroup: import("react").ForwardRefExoticComponent<NavigationDrawerGroupProps & import("react").RefAttributes<HTMLDivElement>>;
export declare function NavigationDrawerDivider(): import("react").JSX.Element;
