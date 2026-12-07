import { type HTMLAttributes, type ReactNode } from "react";
import { type IconButtonProps } from "../IconButton";
import { type NavigationDrawerLinkProps } from "../NavigationDrawer";
export interface AppShellContextValue {
    inside: boolean;
    compact: boolean;
    hasNavigation: boolean;
    navigationOpen: boolean;
    openNavigation(): void;
    closeNavigation(): void;
    toggleNavigation(): void;
}
export declare function useAppShell(): AppShellContextValue;
export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
    topBar?: ReactNode;
    navigation?: ReactNode;
    navigationLabel?: string;
    navigationHeadline?: ReactNode;
    navigationHeader?: ReactNode;
    navigationFooter?: ReactNode;
    closeNavigationLabel?: string;
    renderLink?(props: NavigationDrawerLinkProps): ReactNode;
    compactBreakpoint?: number;
    compact?: boolean;
    navigationOpen?: boolean;
    onNavigationOpenChange?(open: boolean): void;
    skipLinkLabel?: string;
    contentClassName?: string;
    children?: ReactNode;
}
export declare const AppShell: import("react").ForwardRefExoticComponent<AppShellProps & import("react").RefAttributes<HTMLDivElement>>;
export interface AppShellMenuButtonProps extends Omit<IconButtonProps, "icon" | "label" | "onClick"> {
    label?: string;
    icon?: ReactNode;
}
export declare const AppShellMenuButton: import("react").ForwardRefExoticComponent<AppShellMenuButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
