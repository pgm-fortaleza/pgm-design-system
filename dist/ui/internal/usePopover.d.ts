import { type RefObject } from "react";
export type PopoverPlacement = "bottom" | "bottom-start" | "bottom-end" | "top" | "top-start" | "top-end";
export interface UsePopoverOptions {
    open: boolean;
    anchor: RefObject<HTMLElement | null>;
    onOutside?(event: PointerEvent): void;
    placement?: PopoverPlacement;
    offset?: number;
    matchWidth?: boolean | "exact";
}
export declare function usePopover<T extends HTMLElement>(options: UsePopoverOptions): {
    ref: RefObject<T>;
    position: () => void;
};
