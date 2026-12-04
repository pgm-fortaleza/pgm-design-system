import { type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
export type NavigationDrawerVariant = "standard" | "modal";
export interface NavigationDrawerLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    className: string;
    children: ReactNode;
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
export declare function NavigationDrawer(props: NavigationDrawerProps): import("react").JSX.Element;
export interface NavigationDrawerItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> {
    href: string;
    icon?: string;
    active?: boolean;
    badge?: ReactNode;
    renderLink?(props: NavigationDrawerLinkProps): ReactNode;
    children: ReactNode;
}
export declare function NavigationDrawerItem(props: NavigationDrawerItemProps): string | number | boolean | Iterable<ReactNode> | import("react").JSX.Element | null | undefined;
export interface NavigationDrawerSectionProps {
    label: ReactNode;
    children: ReactNode;
}
export declare function NavigationDrawerSection({ label, children }: NavigationDrawerSectionProps): import("react").JSX.Element;
export declare function NavigationDrawerDivider(): import("react").JSX.Element;
