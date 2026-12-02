import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode, type RefObject } from "react";
import { type PopoverPlacement } from "../internal/usePopover";
export type MenuPlacement = PopoverPlacement;
export interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    open: boolean;
    onClose(): void;
    anchor: RefObject<HTMLElement | null>;
    placement?: MenuPlacement;
    label?: string;
    children: ReactNode;
}
export declare function Menu(props: MenuProps): import("react").JSX.Element | null;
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
export declare function MenuDivider(): import("react").JSX.Element;
export interface MenuGroupProps {
    label: ReactNode;
    children: ReactNode;
}
export declare function MenuGroup({ label, children }: MenuGroupProps): import("react").JSX.Element;
