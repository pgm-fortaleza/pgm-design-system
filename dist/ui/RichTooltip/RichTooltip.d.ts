import { type HTMLAttributes, type MouseEvent, type ReactElement, type ReactNode } from "react";
import { type PopoverPlacement } from "../internal/usePopover";
export type RichTooltipPlacement = PopoverPlacement;
type TriggerProps = {
    "aria-describedby"?: string;
    "aria-expanded"?: boolean;
    "aria-haspopup"?: "dialog";
    "aria-controls"?: string;
    onClick?(event: MouseEvent<HTMLElement>): void;
};
export interface RichTooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, "title" | "children"> {
    children: ReactElement<TriggerProps>;
    text: ReactNode;
    title?: ReactNode;
    actions?: ReactNode;
    persistent?: boolean;
    placement?: RichTooltipPlacement;
    open?: boolean;
    onOpenChange?(open: boolean): void;
    label?: string;
    surfaceClassName?: string;
}
export declare const RichTooltip: import("react").ForwardRefExoticComponent<RichTooltipProps & import("react").RefAttributes<HTMLSpanElement>>;
export {};
