import { forwardRef, useId, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";
import style from "./FormGrid.module.css";

export type FormGridSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface FormGridProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export const FormGrid = forwardRef<HTMLDivElement, FormGridProps>(function FormGrid(props, ref) {
  const { className, children, ...rest } = props;
  return (
    <div {...rest} ref={ref} className={[style.container, className].filter(Boolean).join(" ")}>
      <div className={style.grid}>{children}</div>
    </div>
  );
});

export interface FormGridItemProps extends HTMLAttributes<HTMLDivElement> {
  span?: FormGridSpan;
  spanMedium?: FormGridSpan;
  start?: FormGridSpan;
  children?: ReactNode;
}

export const FormGridItem = forwardRef<HTMLDivElement, FormGridItemProps>(function FormGridItem(props, ref) {
  const { span = 12, spanMedium, start, className, style: inline, children, ...rest } = props;
  const css = {
    ...inline,
    "--_span": span,
    "--_span-medium": spanMedium ?? (span <= 6 ? 6 : 12),
    ...(start ? { "--_start": start } : {}),
  } as CSSProperties;
  return (
    <div {...rest} ref={ref} style={css} className={[style.item, start ? style.withStart : undefined, className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
});

export type FormSectionVariant = "card" | "plain";

export interface FormSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  variant?: FormSectionVariant;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  children?: ReactNode;
}

export const FormSection = forwardRef<HTMLElement, FormSectionProps>(function FormSection(props, ref) {
  const { title, description, actions, variant = "card", headingLevel = 2, className, children, id, ...rest } = props;
  const Heading = `h${headingLevel}` as ElementType;
  const generated = useId();
  const headingId = title ? `${id ?? generated}-title` : undefined;
  return (
    <section
      {...rest}
      id={id}
      ref={ref}
      aria-labelledby={rest["aria-labelledby"] ?? headingId}
      className={[style.section, variant === "card" ? style.card : undefined, className].filter(Boolean).join(" ")}
    >
      {(title || description || actions) && (
        <div className={style.header}>
          <div className={style.headerText}>
            {title && (
              <Heading id={headingId} className={style.title}>
                {title}
              </Heading>
            )}
            {description && <p className={style.description}>{description}</p>}
          </div>
          {actions && <div className={style.actions}>{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
});
