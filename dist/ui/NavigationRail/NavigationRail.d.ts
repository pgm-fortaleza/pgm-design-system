import { type HTMLAttributes, type MouseEventHandler, type ReactNode } from "react";
export interface NavigationRailItem {
    key: string;
    label: string;
    icon: string;
    href: string;
    active?: boolean;
}
export interface NavigationRailSection {
    key: string;
    label: string;
    items: ReadonlyArray<NavigationRailItem>;
}
export interface NavigationRailLinkProps {
    href: string;
    className: string;
    "aria-current"?: "page";
    onClick?: MouseEventHandler<HTMLAnchorElement>;
    children: ReactNode;
}
export interface NavigationRailProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    label: string;
    sections: ReadonlyArray<NavigationRailSection>;
    onNavigate?(): void;
    renderLink?(props: NavigationRailLinkProps): ReactNode;
}
export declare const NavigationRail: import("react").ForwardRefExoticComponent<NavigationRailProps & import("react").RefAttributes<HTMLElement>>;
