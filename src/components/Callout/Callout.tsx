import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { IconButton } from "../IconButton";
import style from "./Callout.module.css";

export type CalloutTone = "neutral" | "info" | "success" | "warning" | "error";

export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: CalloutTone;
  title?: ReactNode;
  icon?: ReactNode | false;
  actions?: ReactNode;
  live?: boolean;
  onClose?(): void;
  closeLabel?: string;
  children?: ReactNode;
}

const ICONS: Record<CalloutTone, string> = {
  neutral: "info",
  info: "info",
  success: "check_circle",
  warning: "warning",
  error: "error",
};

const tones: Record<CalloutTone, string | undefined> = {
  neutral: undefined,
  info: style.info,
  success: style.success,
  warning: style.warning,
  error: style.error,
};

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(props, ref) {
  const { tone = "neutral", title, icon, actions, live = false, onClose, closeLabel = "Fechar aviso", className, children, ...rest } = props;
  const glyph = icon === undefined ? ICONS[tone] : icon;
  const urgent = tone === "error" || tone === "warning";

  return (
    <div
      role={live ? (urgent ? "alert" : "status") : undefined}
      {...rest}
      ref={ref}
      className={[style.callout, tones[tone], className].filter(Boolean).join(" ")}
    >
      {glyph !== false && glyph !== null && (
        <span className={style.icon} aria-hidden="true">
          {typeof glyph === "string" ? <span className="material-symbols-rounded">{glyph}</span> : glyph}
        </span>
      )}
      <div className={style.body}>
        {title && <div className={style.title}>{title}</div>}
        {children && <div className={style.text}>{children}</div>}
        {actions && <div className={style.actions}>{actions}</div>}
      </div>
      {onClose && (
        <IconButton
          className={style.close}
          size="small"
          label={closeLabel}
          icon={<span className="material-symbols-rounded">close</span>}
          onClick={onClose}
        />
      )}
    </div>
  );
});
