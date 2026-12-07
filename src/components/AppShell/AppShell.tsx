import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { IconButton, type IconButtonProps } from "../IconButton";
import { useMediaQuery } from "../internal/useMediaQuery";
import { NavigationDrawer, type NavigationDrawerLinkProps } from "../NavigationDrawer";
import style from "./AppShell.module.css";

export interface AppShellContextValue {
  inside: boolean;
  compact: boolean;
  hasNavigation: boolean;
  navigationOpen: boolean;
  openNavigation(): void;
  closeNavigation(): void;
  toggleNavigation(): void;
}

const AppShellContext = createContext<AppShellContextValue>({
  inside: false,
  compact: false,
  hasNavigation: false,
  navigationOpen: false,
  openNavigation: () => undefined,
  closeNavigation: () => undefined,
  toggleNavigation: () => undefined,
});

export function useAppShell(): AppShellContextValue {
  return useContext(AppShellContext);
}

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  topBar?: ReactNode;
  navigation?: ReactNode;
  navigationLabel?: string;
  navigationHeadline?: ReactNode;
  navigationHeader?: ReactNode;
  navigationFooter?: ReactNode;
  closeNavigationLabel?: string;
  renderLink?(props: NavigationDrawerLinkProps): ReactNode;
  compactBreakpoint?: number;
  compact?: boolean;
  navigationOpen?: boolean;
  onNavigationOpenChange?(open: boolean): void;
  skipLinkLabel?: string;
  contentClassName?: string;
  children?: ReactNode;
}

export const AppShell = forwardRef<HTMLDivElement, AppShellProps>(function AppShell(props, ref) {
  const {
    topBar,
    navigation,
    navigationLabel = "Navegação principal",
    navigationHeadline,
    navigationHeader,
    navigationFooter,
    closeNavigationLabel = "Fechar menu",
    renderLink,
    compactBreakpoint = 840,
    compact: compactProp,
    navigationOpen: openProp,
    onNavigationOpenChange,
    skipLinkLabel = "Pular para o conteúdo",
    contentClassName,
    className,
    children,
    ...rest
  } = props;
  const narrow = useMediaQuery(`(max-width: ${compactBreakpoint - 0.02}px)`);
  const compact = compactProp ?? narrow;
  const [openState, setOpenState] = useState(false);
  const navigationOpen = compact && (openProp ?? openState);
  const hasNavigation = navigation !== undefined && navigation !== null;
  const mainId = `${useId()}-main`;

  const setOpen = useCallback(
    (open: boolean) => {
      if (openProp === undefined) setOpenState(open);
      onNavigationOpenChange?.(open);
    },
    [openProp, onNavigationOpenChange],
  );

  const context = useMemo<AppShellContextValue>(
    () => ({
      inside: true,
      compact,
      hasNavigation,
      navigationOpen,
      openNavigation: () => setOpen(true),
      closeNavigation: () => setOpen(false),
      toggleNavigation: () => setOpen(!navigationOpen),
    }),
    [compact, hasNavigation, navigationOpen, setOpen],
  );

  return (
    <AppShellContext.Provider value={context}>
      <div
        {...rest}
        ref={ref}
        className={[style.shell, compact ? style.compact : undefined, hasNavigation ? style.withNavigation : undefined, className]
          .filter(Boolean)
          .join(" ")}
      >
        <a className={style.skip} href={`#${mainId}`}>
          {skipLinkLabel}
        </a>
        {topBar && <div className={style.topBar}>{topBar}</div>}
        {hasNavigation &&
          (compact ? (
            <NavigationDrawer
              variant="modal"
              label={navigationLabel}
              open={navigationOpen}
              onClose={() => setOpen(false)}
              closeLabel={closeNavigationLabel}
              headline={navigationHeadline}
              header={navigationHeader}
              footer={navigationFooter}
              renderLink={renderLink}
              className={style.drawer}
            >
              {navigation}
            </NavigationDrawer>
          ) : (
            <div className={style.navigation}>
              <NavigationDrawer
                label={navigationLabel}
                headline={navigationHeadline}
                header={navigationHeader}
                footer={navigationFooter}
                renderLink={renderLink}
                className={style.drawer}
              >
                {navigation}
              </NavigationDrawer>
            </div>
          ))}
        <main id={mainId} tabIndex={-1} className={[style.content, contentClassName].filter(Boolean).join(" ")}>
          {children}
        </main>
      </div>
    </AppShellContext.Provider>
  );
});

const menuIcon = (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" focusable="false">
    <path d="M3 18v-2h18v2H3Zm0-5v-2h18v2H3Zm0-5V6h18v2H3Z" />
  </svg>
);

export interface AppShellMenuButtonProps extends Omit<IconButtonProps, "icon" | "label" | "onClick"> {
  label?: string;
  icon?: ReactNode;
}

export const AppShellMenuButton = forwardRef<HTMLButtonElement, AppShellMenuButtonProps>(function AppShellMenuButton(props, ref) {
  const { label = "Abrir menu", icon = menuIcon, ...rest } = props;
  const shell = useAppShell();
  if (!shell.compact || !shell.hasNavigation) return null;
  return (
    <IconButton
      {...rest}
      ref={ref}
      label={label}
      icon={icon}
      aria-haspopup="dialog"
      aria-expanded={shell.navigationOpen}
      onClick={shell.toggleNavigation}
    />
  );
});
