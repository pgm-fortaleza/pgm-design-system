import { forwardRef, type LiHTMLAttributes, type OlHTMLAttributes, type ReactNode } from "react";
import style from "./Timeline.module.css";

export type TimelineTone = "neutral" | "primary" | "success" | "warning" | "error";
export type TimelineDensity = 0 | -1 | -2;

export interface TimelineProps extends OlHTMLAttributes<HTMLOListElement> {
  label?: string;
  density?: TimelineDensity;
  children: ReactNode;
}

export const Timeline = forwardRef<HTMLOListElement, TimelineProps>(function Timeline(props, ref) {
  const { label, density, className, children, ...rest } = props;
  return (
    <ol
      aria-label={label}
      {...rest}
      ref={ref}
      data-pgm-density={density === undefined ? undefined : String(density)}
      className={[style.timeline, className].filter(Boolean).join(" ")}
    >
      {children}
    </ol>
  );
});

export interface TimelineGroupProps extends Omit<LiHTMLAttributes<HTMLLIElement>, "title"> {
  label: ReactNode;
  dateTime?: string;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  children: ReactNode;
}

export const TimelineGroup = forwardRef<HTMLLIElement, TimelineGroupProps>(function TimelineGroup(props, ref) {
  const { label, dateTime, headingLevel = 3, className, children, ...rest } = props;
  const Heading = `h${headingLevel}` as const;
  return (
    <li {...rest} ref={ref} className={[style.group, className].filter(Boolean).join(" ")}>
      <Heading className={style.groupLabel}>{dateTime ? <time dateTime={dateTime}>{label}</time> : label}</Heading>
      <ol className={style.timeline}>{children}</ol>
    </li>
  );
});

export interface TimelineItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, "title"> {
  title: ReactNode;
  icon?: ReactNode;
  tone?: TimelineTone;
  supportingText?: ReactNode;
  time?: ReactNode;
  dateTime?: string;
  actions?: ReactNode;
  children?: ReactNode;
}

const tones: Record<TimelineTone, string | undefined> = {
  neutral: undefined,
  primary: style.primary,
  success: style.success,
  warning: style.warning,
  error: style.error,
};

export const TimelineItem = forwardRef<HTMLLIElement, TimelineItemProps>(function TimelineItem(props, ref) {
  const { title, icon = "circle", tone = "neutral", supportingText, time, dateTime, actions, className, children, ...rest } = props;
  return (
    <li {...rest} ref={ref} className={[style.item, tones[tone], className].filter(Boolean).join(" ")}>
      <span className={style.dot} aria-hidden="true">
        {typeof icon === "string" ? <span className="material-symbols-rounded">{icon}</span> : icon}
      </span>
      <div className={style.body}>
        <div className={style.head}>
          <span className={style.title}>{title}</span>
          {time && <span className={style.time}>{dateTime ? <time dateTime={dateTime}>{time}</time> : time}</span>}
        </div>
        {supportingText && <div className={style.supporting}>{supportingText}</div>}
        {children && <div className={style.content}>{children}</div>}
        {actions && <div className={style.actions}>{actions}</div>}
      </div>
    </li>
  );
});

