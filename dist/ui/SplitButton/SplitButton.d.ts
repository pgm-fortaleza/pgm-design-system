import { type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { type ButtonDensity, type ButtonSize, type ButtonTone } from "../Button";
import { type MenuPlacement } from "../Menu";
export type SplitButtonVariant = "filled" | "tonal" | "outlined" | "elevated";
type DataProps = {
    [key: `data-${string}`]: string | undefined;
};
export interface SplitButtonProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onClick"> {
    children: ReactNode;
    menu: ReactNode;
    icon?: ReactNode;
    onClick?(event: MouseEvent<HTMLButtonElement>): void;
    type?: "button" | "submit" | "reset";
    variant?: SplitButtonVariant;
    tone?: ButtonTone;
    size?: ButtonSize;
    density?: ButtonDensity;
    disabled?: boolean;
    menuDisabled?: boolean;
    menuLabel?: string;
    menuPlacement?: MenuPlacement;
    buttonProps?: DataProps & {
        id?: string;
        form?: string;
        name?: string;
        value?: string;
    };
    menuButtonProps?: DataProps & {
        id?: string;
    };
}
export declare const SplitButton: import("react").ForwardRefExoticComponent<SplitButtonProps & import("react").RefAttributes<HTMLDivElement>>;
export {};
