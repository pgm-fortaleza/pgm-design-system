import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { moveFocus, typeahead } from "../internal/focus";
import popover from "../internal/popover.module.css";
import { usePopover, type PopoverPlacement } from "../internal/usePopover";
import style from "./Menu.module.css";

export type MenuPlacement = PopoverPlacement;

export interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  open: boolean;
  onClose(): void;
  anchor: RefObject<HTMLElement | null>;
  placement?: MenuPlacement;
  label?: string;
  children: ReactNode;
}

interface MenuContextValue {
  select(close: boolean): void;
}

const MenuContext = createContext<MenuContextValue | null>(null);

const ITEMS = '[role^="menuitem"]:not([aria-disabled="true"])';

function enabledItems(root: HTMLElement | null) {
  return root ? Array.from(root.querySelectorAll<HTMLElement>(ITEMS)) : [];
}

export function Menu(props: MenuProps) {
  if (!props.open) return null;
  return <MenuSurface {...props} />;
}

function MenuSurface(props: MenuProps) {
  const { open, onClose, anchor, placement, label, className, onKeyDown, children, ...rest } = props;
  const { ref } = usePopover<HTMLDivElement>({ open, anchor, placement, onOutside: onClose });

  const closeAndRestore = useCallback(() => {
    onClose();
    anchor.current?.focus();
  }, [anchor, onClose]);

  useLayoutEffect(() => {
    const items = enabledItems(ref.current);
    const checked = items.find((item) => item.getAttribute("aria-checked") === "true" && item.getAttribute("role") === "menuitemradio");
    (checked ?? items[0])?.focus();
  }, [ref]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const items = enabledItems(ref.current);

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeAndRestore();
    } else if (event.key === "Tab") {
      onClose();
    } else if (moveFocus(items, document.activeElement, event.key)) {
      event.preventDefault();
    } else if (event.key.length === 1 && /\S/.test(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
      typeahead(items, document.activeElement, event.key);
    }
  };

  return (
    <MenuContext.Provider value={{ select: (close) => (close ? closeAndRestore() : undefined) }}>
      <div
        {...rest}
        ref={ref}
        role="menu"
        aria-label={label}
        tabIndex={-1}
        className={[popover.popover, style.menu, className].filter(Boolean).join(" ")}
        onKeyDown={handleKeyDown}
      >
        {children}
      </div>
    </MenuContext.Provider>
  );
}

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

const roles: Record<MenuItemType, string> = {
  item: "menuitem",
  checkbox: "menuitemcheckbox",
  radio: "menuitemradio",
};

export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(function MenuItem(props, ref) {
  const {
    icon,
    trailingIcon,
    supportingText,
    shortcut,
    type = "item",
    checked = false,
    destructive = false,
    closeOnSelect,
    onSelect,
    disabled = false,
    onClick,
    className,
    children,
    ...rest
  } = props;
  const menu = useContext(MenuContext);
  const selectable = type !== "item";
  const leading = selectable ? (checked ? "check" : undefined) : icon;

  return (
    <button
      {...rest}
      ref={ref}
      type="button"
      role={roles[type]}
      tabIndex={-1}
      aria-checked={selectable ? checked : undefined}
      aria-disabled={disabled || undefined}
      className={[style.item, destructive ? style.destructive : undefined, className].filter(Boolean).join(" ")}
      onClick={(event) => {
        if (disabled) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
        if (event.defaultPrevented) return;
        onSelect?.();
        menu?.select(closeOnSelect ?? type !== "checkbox");
      }}
    >
      {(leading || selectable) && (
        <span aria-hidden="true" className={`material-symbols-rounded ${style.icon}`}>
          {leading}
        </span>
      )}
      <span className={style.text}>
        <span className={style.label}>{children}</span>
        {supportingText && <span className={style.supporting}>{supportingText}</span>}
      </span>
      {shortcut && <span className={style.shortcut}>{shortcut}</span>}
      {trailingIcon && (
        <span aria-hidden="true" className={`material-symbols-rounded ${style.icon}`}>
          {trailingIcon}
        </span>
      )}
    </button>
  );
});

export function MenuDivider() {
  return <div role="separator" className={style.divider} />;
}

export interface MenuGroupProps {
  label: ReactNode;
  children: ReactNode;
}

export function MenuGroup({ label, children }: MenuGroupProps) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} className={style.group}>
      <div id={id} className={style.groupLabel}>
        {label}
      </div>
      {children}
    </div>
  );
}
