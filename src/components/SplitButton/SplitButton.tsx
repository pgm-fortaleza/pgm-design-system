import { forwardRef, useRef, useState, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { Button, type ButtonDensity, type ButtonSize, type ButtonTone } from "../Button";
import { Menu, type MenuPlacement } from "../Menu";
import style from "./SplitButton.module.css";

export type SplitButtonVariant = "filled" | "tonal" | "outlined" | "elevated";

type DataProps = { [key: `data-${string}`]: string | undefined };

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
  buttonProps?: DataProps & { id?: string; form?: string; name?: string; value?: string };
  menuButtonProps?: DataProps & { id?: string };
}

const sizes: Record<ButtonSize, string | undefined> = {
  "extra-small": undefined,
  small: undefined,
  medium: undefined,
  large: style.large,
  "extra-large": style.extraLarge,
};

export const SplitButton = forwardRef<HTMLDivElement, SplitButtonProps>(function SplitButton(props, ref) {
  const {
    children,
    menu,
    icon,
    onClick,
    type = "button",
    variant = "filled",
    tone = "default",
    size = "small",
    density,
    disabled = false,
    menuDisabled = false,
    menuLabel = "Mais opções",
    menuPlacement = "bottom-end",
    buttonProps,
    menuButtonProps,
    className,
    ...rest
  } = props;
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const shared = { variant, tone, size, density };

  return (
    <div {...rest} ref={ref} className={[style.split, sizes[size], className].filter(Boolean).join(" ")}>
      <Button {...buttonProps} {...shared} type={type} icon={icon} disabled={disabled} onClick={onClick} className={style.leading}>
        {children}
      </Button>
      <Button
        {...menuButtonProps}
        {...shared}
        ref={trigger}
        aria-label={menuLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={disabled || menuDisabled}
        icon={<span className={`material-symbols-rounded ${style.arrow}`}>arrow_drop_down</span>}
        className={[style.trailing, open ? style.open : undefined].filter(Boolean).join(" ")}
        onClick={() => setOpen((value) => !value)}
      />
      <Menu open={open} onClose={() => setOpen(false)} anchor={trigger} placement={menuPlacement} label={menuLabel}>
        {menu}
      </Menu>
    </div>
  );
});
