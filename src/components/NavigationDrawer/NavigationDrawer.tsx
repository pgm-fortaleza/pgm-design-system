import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from "react";
import { mergeRefs } from "../internal/mergeRefs";
import { IconButton } from "../IconButton";
import { useModalDialog, useSwipeToClose } from "../internal/useModalDialog";
import style from "./NavigationDrawer.module.css";

export type NavigationDrawerVariant = "standard" | "modal";

export interface NavigationDrawerLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className: string;
  children: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
}

export interface NavigationDrawerProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  label: string;
  variant?: NavigationDrawerVariant;
  open?: boolean;
  onClose?(): void;
  closeLabel?: string;
  headline?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  renderLink?(props: NavigationDrawerLinkProps): ReactNode;
  children: ReactNode;
}

interface DrawerContextValue {
  navigate(): void;
  renderLink?(props: NavigationDrawerLinkProps): ReactNode;
}

const DrawerContext = createContext<DrawerContextValue>({ navigate: () => undefined });

const closeIcon = (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" focusable="false">
    <path d="M3 18v-2h13v2H3Zm16.6-1L14.6 12l5-5L21 8.4 17.4 12l3.6 3.6-1.4 1.4ZM3 13v-2h10v2H3Zm0-5V6h13v2H3Z" />
  </svg>
);

export const NavigationDrawer = forwardRef<HTMLElement, NavigationDrawerProps>(function NavigationDrawer(props, ref) {
  const {
    label,
    variant = "standard",
    open = false,
    onClose = () => undefined,
    closeLabel,
    headline,
    header,
    footer,
    renderLink,
    className,
    children,
    ...rest
  } = props;
  const modal = variant === "modal";
  const dialog = useModalDialog(modal && open, onClose);
  const swipe = useSwipeToClose("x", -1, onClose);
  const setDialogRef = useMemo(() => mergeRefs<HTMLDialogElement>(dialog.ref, ref as Ref<HTMLDialogElement>), [dialog.ref, ref]);

  const surface = (
    <>
      {(closeLabel || header) && modal && (
        <div className={style.header}>
          {closeLabel && <IconButton label={closeLabel} icon={closeIcon} onClick={onClose} />}
          {header}
        </div>
      )}
      {!modal && header && <div className={style.header}>{header}</div>}
      <nav aria-label={label} className={style.nav}>
        {headline && <div className={style.headline}>{headline}</div>}
        <DrawerContext.Provider value={{ navigate: modal ? onClose : () => undefined, renderLink }}>{children}</DrawerContext.Provider>
      </nav>
      {footer && <div className={style.footer}>{footer}</div>}
    </>
  );

  if (!modal) {
    return (
      <div {...rest} ref={ref as Ref<HTMLDivElement>} className={[style.drawer, style.standard, className].filter(Boolean).join(" ")}>
        {surface}
      </div>
    );
  }

  return (
    <dialog
      {...(rest as HTMLAttributes<HTMLDialogElement>)}
      {...dialog}
      ref={setDialogRef}
      onMouseDown={(event) => {
        dialog.onMouseDown(event);
        rest.onMouseDown?.(event as never);
      }}
      onClick={(event) => {
        dialog.onClick(event);
        rest.onClick?.(event as never);
      }}
      aria-label={label}
      className={[style.drawer, style.modal, className].filter(Boolean).join(" ")}
      {...swipe}
    >
      {surface}
    </dialog>
  );
});

export interface NavigationDrawerItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> {
  href: string;
  icon?: string;
  active?: boolean;
  badge?: ReactNode;
  renderLink?(props: NavigationDrawerLinkProps): ReactNode;
  children: ReactNode;
}

const defaultLink = ({ children, ...props }: NavigationDrawerLinkProps) => <a {...props}>{children}</a>;

interface GroupContextValue {
  report(key: string, active: boolean): void;
}

const GroupContext = createContext<GroupContextValue | null>(null);

export const NavigationDrawerItem = forwardRef<HTMLAnchorElement, NavigationDrawerItemProps>(function NavigationDrawerItem(props, ref) {
  const { href, icon, active = false, badge, renderLink, onClick, className, children, ...rest } = props;
  const drawer = useContext(DrawerContext);
  const group = useContext(GroupContext);
  const key = useId();
  const render = renderLink ?? drawer.renderLink ?? defaultLink;

  useLayoutEffect(() => {
    if (!group) return undefined;
    group.report(key, active);
    return () => group.report(key, false);
  }, [group, key, active]);

  return render({
    ...rest,
    ref,
    href,
    "aria-current": active ? "page" : rest["aria-current"],
    className: [style.item, active ? style.active : undefined, className].filter(Boolean).join(" "),
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);
      if (!event.defaultPrevented) drawer.navigate();
    },
    children: (
      <>
        {icon && (
          <span aria-hidden="true" className={`material-symbols-rounded ${style.icon}`}>
            {icon}
          </span>
        )}
        <span className={style.label}>{children}</span>
        {badge !== undefined && badge !== null && <span className={style.badge}>{badge}</span>}
      </>
    ),
  });
});

export interface NavigationDrawerSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  label: ReactNode;
  children: ReactNode;
}

export const NavigationDrawerSection = forwardRef<HTMLDivElement, NavigationDrawerSectionProps>(function NavigationDrawerSection(props, ref) {
  const { label, className, children, ...rest } = props;
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} {...rest} ref={ref} className={[style.section, className].filter(Boolean).join(" ")}>
      <span id={id} className={style.sectionLabel}>
        {label}
      </span>
      {children}
    </div>
  );
});

export interface NavigationDrawerGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  label: ReactNode;
  icon?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?(open: boolean): void;
  children: ReactNode;
}

export const NavigationDrawerGroup = forwardRef<HTMLDivElement, NavigationDrawerGroupProps>(function NavigationDrawerGroup(props, ref) {
  const { label, icon, open: controlled, defaultOpen = false, onOpenChange, className, children, ...rest } = props;
  const id = useId();
  const actives = useRef(new Set<string>());
  const [hasActive, setHasActive] = useState(false);
  const [internal, setInternal] = useState(defaultOpen);
  const open = controlled ?? internal;

  const change = (next: boolean) => {
    if (controlled === undefined) setInternal(next);
    onOpenChange?.(next);
  };

  const report = useCallback(
    (key: string, active: boolean) => {
      if (active) actives.current.add(key);
      else actives.current.delete(key);
      const next = actives.current.size > 0;
      setHasActive(next);
      if (next && controlled === undefined) setInternal(true);
    },
    [controlled],
  );

  const context = useMemo(() => ({ report }), [report]);

  return (
    <div {...rest} ref={ref} className={[style.group, open ? style.groupOpen : undefined, className].filter(Boolean).join(" ")}>
      <button
        type="button"
        id={`${id}-button`}
        aria-expanded={open}
        aria-controls={`${id}-items`}
        className={[style.item, style.groupHeader, hasActive && !open ? style.active : undefined].filter(Boolean).join(" ")}
        onClick={() => change(!open)}
      >
        {icon && (
          <span aria-hidden="true" className={`material-symbols-rounded ${style.icon}`}>
            {icon}
          </span>
        )}
        <span className={style.label}>{label}</span>
        <span aria-hidden="true" className={`material-symbols-rounded ${style.chevron}`}>
          expand_more
        </span>
      </button>
      <div
        id={`${id}-items`}
        role="group"
        aria-labelledby={`${id}-button`}
        className={[style.groupItems, icon ? style.groupItemsIndented : undefined].filter(Boolean).join(" ")}
      >
        <div className={style.groupInner}>
          <GroupContext.Provider value={context}>{children}</GroupContext.Provider>
        </div>
      </div>
    </div>
  );
});

export function NavigationDrawerDivider() {
  return <hr className={style.divider} />;
}
