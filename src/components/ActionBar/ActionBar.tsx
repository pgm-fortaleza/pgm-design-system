import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { Button } from "../Button";
import { useAppShell } from "../AppShell";
import style from "./ActionBar.module.css";

export type ActionBarPosition = "sticky" | "fixed" | "static";

export interface ActionBarProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: ReactNode;
  supportingText?: ReactNode;
  actions?: ReactNode;
  open?: boolean;
  position?: ActionBarPosition;
  bleed?: boolean;
  label?: string;
  onClear?(): void;
  clearLabel?: string;
}

export const ActionBar = forwardRef<HTMLElement, ActionBarProps>(function ActionBar(
  {
    title,
    supportingText,
    actions,
    open = true,
    position = "sticky",
    bleed,
    label = "Ações da seleção",
    onClear,
    clearLabel = "Desmarcar todos",
    className,
    ...rest
  },
  ref,
) {
  const shell = useAppShell();
  const insideShell = bleed ?? shell.inside;
  if (!open) return null;

  return (
    <section
      {...rest}
      ref={ref}
      aria-label={label}
      className={[
        style.bar,
        style[position],
        insideShell && position === "sticky" ? style.bleed : undefined,
        shell.compact ? style.compact : undefined,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={style.summary}>
        <div className={style.title} aria-live="polite" aria-atomic="true">
          {title}
        </div>
        {(supportingText || onClear) && (
          <div className={style.supporting}>
            {supportingText}
            {onClear && (
              <Button variant="text" size="extra-small" className={style.clear} onClick={onClear}>
                {clearLabel}
              </Button>
            )}
          </div>
        )}
      </div>
      {actions && <div className={style.actions}>{actions}</div>}
    </section>
  );
});
