import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import style from "./StatusTag.module.css";

export type StatusTagTone = "success" | "warning" | "error" | "info" | "secondary" | "neutral";

export interface StatusTagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: StatusTagTone;
  dot?: boolean;
  children: ReactNode;
}

const tones: Record<StatusTagTone, string> = {
  success: style.success,
  warning: style.warning,
  error: style.error,
  info: style.info,
  secondary: style.secondary,
  neutral: style.neutral,
};

export const StatusTag = forwardRef<HTMLSpanElement, StatusTagProps>(function StatusTag(props, ref) {
  const { tone = "neutral", dot = true, className, children, ...rest } = props;
  return (
    <span {...rest} ref={ref} className={[style.tag, tones[tone], className].filter(Boolean).join(" ")}>
      {dot && <span aria-hidden="true" className={style.dot} />}
      {children}
    </span>
  );
});
