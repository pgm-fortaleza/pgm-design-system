import { type AnchorHTMLAttributes, type HTMLAttributes, type MouseEvent, type ReactNode, type Ref } from "react";
export interface ListProps extends HTMLAttributes<HTMLUListElement> {
    dividers?: boolean;
    density?: 0 | -1 | -2;
    renderLink?(props: ListLinkProps): ReactNode;
}
export interface ListLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    className: string;
    children: ReactNode;
    ref?: Ref<HTMLAnchorElement>;
}
export declare const List: import("react").ForwardRefExoticComponent<ListProps & import("react").RefAttributes<HTMLUListElement>>;
export type ListItemTone = "secondary" | "primary" | "tertiary" | "error" | "neutral";
export interface ListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, "onClick" | "children"> {
    children: ReactNode;
    supportingText?: ReactNode;
    overline?: ReactNode;
    leading?: ReactNode;
    leadingIcon?: string;
    leadingTone?: ListItemTone;
    meta?: ReactNode;
    trailing?: ReactNode;
    highlighted?: boolean;
    selected?: boolean;
    disabled?: boolean;
    href?: string;
    target?: string;
    onClick?(event: MouseEvent<HTMLElement>): void;
    renderLink?(props: ListLinkProps): ReactNode;
}
export declare const ListItem: import("react").ForwardRefExoticComponent<ListItemProps & import("react").RefAttributes<HTMLLIElement>>;
