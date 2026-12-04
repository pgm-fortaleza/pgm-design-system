import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
  type RefObject,
} from "react";
import { mergeRefs } from "../internal/mergeRefs";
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

interface MenuContextValue {
  select(close: boolean | "navigate"): void;
  renderLink?(props: MenuLinkRenderProps): ReactNode;
}

const MenuContext = createContext<MenuContextValue | null>(null);

const ITEMS = '[role^="menuitem"]:not([aria-disabled="true"])';

function enabledItems(root: HTMLElement | null) {
  return root ? Array.from(root.querySelectorAll<HTMLElement>(ITEMS)) : [];
}

export const Menu = forwardRef<HTMLDivElement, MenuProps>(function Menu(props, ref) {
  if (!props.open) return null;
  return <MenuSurface {...props} ref={ref} />;
});

const MenuSurface = forwardRef<HTMLDivElement, MenuProps>(function MenuSurface(props, forwardedRef) {
  const { open, onClose, anchor, placement, label, renderLink, className, onKeyDown, children, ...rest } = props;
  const { ref } = usePopover<HTMLDivElement>({ open, anchor, placement, onOutside: onClose });
  const setRef = useMemo(() => mergeRefs(ref, forwardedRef), [ref, forwardedRef]);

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
    <MenuContext.Provider value={{ select: (close) => (close === "navigate" ? onClose() : close ? closeAndRestore() : undefined), renderLink }}>
      <div
        {...rest}
        ref={setRef}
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
});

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
      {itemContent({ leading, selectable, trailingIcon, supportingText, shortcut, children })}
    </button>
  );
});

interface ItemContentProps {
  leading?: string;
  selectable?: boolean;
  trailingIcon?: string;
  supportingText?: ReactNode;
  shortcut?: ReactNode;
  children?: ReactNode;
}

function itemContent({ leading, selectable, trailingIcon, supportingText, shortcut, children }: ItemContentProps) {
  return (
    <>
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
    </>
  );
}

export interface MenuLinkItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "role"> {
  href: string;
  icon?: string;
  trailingIcon?: string;
  supportingText?: ReactNode;
  disabled?: boolean;
  renderLink?(props: MenuLinkRenderProps): ReactNode;
}

const defaultLink = ({ children, ...props }: MenuLinkRenderProps) => <a {...props}>{children}</a>;

export const MenuLinkItem = forwardRef<HTMLAnchorElement, MenuLinkItemProps>(function MenuLinkItem(props, ref) {
  const { href, icon, trailingIcon, supportingText, disabled = false, renderLink, onClick, onKeyDown, className, children, ...rest } = props;
  const menu = useContext(MenuContext);
  const render = renderLink ?? menu?.renderLink ?? defaultLink;

  return render({
    ...rest,
    ref,
    href,
    role: "menuitem",
    tabIndex: -1,
    "aria-disabled": disabled || undefined,
    className: [style.item, className].filter(Boolean).join(" "),
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      if (disabled) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
      if (!event.defaultPrevented) menu?.select("navigate");
    },
    onKeyDown: (event) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || event.key !== " ") return;
      event.preventDefault();
      event.currentTarget.click();
    },
    children: itemContent({ leading: icon, trailingIcon, supportingText, children }),
  });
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
