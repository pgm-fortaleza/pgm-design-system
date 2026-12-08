import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode, type Ref, type RefObject } from "react";
import { type PopoverPlacement } from "../internal/usePopover";
export type MenuPlacement = PopoverPlacement;
export interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    open: boolean;
    onClose(): void;
    anchor: RefObject<HTMLElement | null>;
    placement?: MenuPlacement;
    label?: string;
    renderLink?(props: MenuLinkRenderProps): ReactNode;
    children: ReactNode;
}
export interface MenuLinkRenderProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    className: string;
    role: "menuitem";
    tabIndex: -1;
    children: ReactNode;
    ref?: Ref<HTMLAnchorElement>;
}
export declare const Menu: import("react").ForwardRefExoticComponent<MenuProps & import("react").RefAttributes<HTMLDivElement>>;
export type MenuItemType = "item" | "checkbox" | "radio";
export interface MenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onSelect" | "role"> {
    icon?: string;
    trailingIcon?: string;
    supportingText?: ReactNode;
    shortcut?: ReactNode;
    type?: MenuItemType;
    checked?: boolean;
    destructive?: boolean;
    closeOnSelect?: boolean;
    onSelect?(): void;
}
export declare const MenuItem: import("react").ForwardRefExoticComponent<MenuItemProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface MenuLinkItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "role"> {
    href: string;
    icon?: string;
    trailingIcon?: string;
    supportingText?: ReactNode;
    disabled?: boolean;
    renderLink?(props: MenuLinkRenderProps): ReactNode;
}
export declare const MenuLinkItem: import("react").ForwardRefExoticComponent<MenuLinkItemProps & import("react").RefAttributes<HTMLAnchorElement>>;
export declare function MenuDivider(): import("react").JSX.Element;
export interface MenuGroupProps {
    label: ReactNode;
    children: ReactNode;
}
export declare function MenuGroup({ label, children }: MenuGroupProps): import("react").JSX.Element;
