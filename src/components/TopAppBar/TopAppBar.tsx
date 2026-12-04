import { forwardRef, useEffect, useState, type HTMLAttributes, type ReactNode, type RefObject } from "react";
import style from "./TopAppBar.module.css";

export type TopAppBarVariant = "small" | "center-aligned";

export interface TopAppBarProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  variant?: TopAppBarVariant;
  title?: ReactNode;
  leading?: ReactNode;
  actions?: ReactNode;
  sticky?: boolean;
  scrolled?: boolean;
  scrollTarget?: RefObject<HTMLElement | null>;
  children?: ReactNode;
}

function useScrolled(enabled: boolean, target?: RefObject<HTMLElement | null>) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    const element = target?.current ?? null;
    const source: HTMLElement | Window = element ?? window;
    const read = () => setScrolled((element ? element.scrollTop : window.scrollY) > 0);
    read();
    source.addEventListener("scroll", read, { passive: true });
    return () => source.removeEventListener("scroll", read);
  }, [enabled, target]);

  return scrolled;
}

const variants: Record<TopAppBarVariant, string> = {
  small: style.small,
  "center-aligned": style.centerAligned,
};

export const TopAppBar = forwardRef<HTMLElement, TopAppBarProps>(function TopAppBar(props, ref) {
  const { variant = "small", title, leading, actions, sticky = false, scrolled, scrollTarget, className, children, ...rest } = props;
  const watched = useScrolled(scrolled === undefined && sticky, scrollTarget);
  const elevated = scrolled ?? watched;

  return (
    <header
      {...rest}
      ref={ref}
      data-scrolled={elevated || undefined}
      className={[style.bar, variants[variant], sticky ? style.sticky : undefined, className].filter(Boolean).join(" ")}
    >
      {leading && <div className={style.leading}>{leading}</div>}
      {title && <div className={style.title}>{title}</div>}
      {children && <div className={style.content}>{children}</div>}
      {actions && <div className={style.actions}>{actions}</div>}
    </header>
  );
});
