import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ElementType,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import style from "./Card.module.css";

export type CardVariant = "outlined" | "filled" | "elevated";
export type CardPadding = "none" | "compact" | "normal";

interface BaseProps {
  variant?: CardVariant;
  padding?: CardPadding;
  selected?: boolean;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
}

type AsStatic = BaseProps & { href?: undefined; onClick?: undefined } & Omit<HTMLAttributes<HTMLDivElement>, keyof BaseProps | "onClick">;
type AsLink = BaseProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps>;
type AsButton = BaseProps & { href?: undefined; onClick(event: MouseEvent<HTMLButtonElement>): void } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps | "onClick">;

export type CardProps = AsStatic | AsLink | AsButton;

const variants: Record<CardVariant, string> = {
  outlined: style.outlined,
  filled: style.filled,
  elevated: style.elevated,
};

const paddings: Record<CardPadding, string | undefined> = {
  none: style.flush,
  compact: style.compact,
  normal: undefined,
};

export const Card = forwardRef<HTMLElement, CardProps>(function Card(props, ref) {
  const { variant = "outlined", padding = "normal", selected, disabled = false, className, children, ...rest } = props;
  const interactive = "href" in rest && rest.href !== undefined ? "link" : "onClick" in rest && rest.onClick ? "button" : null;
  const classes = [
    style.card,
    variants[variant],
    paddings[padding],
    interactive ? style.interactive : undefined,
    selected ? style.selected : undefined,
    disabled ? style.disabled : undefined,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (interactive === "link") {
    const { href, onClick, ...anchor } = rest as AsLink;
    return (
      <a
        {...anchor}
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={classes}
        href={disabled ? undefined : href}
        role={disabled ? "link" : anchor.role}
        aria-disabled={disabled || undefined}
        aria-current={selected ? "true" : anchor["aria-current"]}
        onClick={disabled ? (event) => event.preventDefault() : onClick}
      >
        {children}
      </a>
    );
  }

  if (interactive === "button") {
    const { type = "button", ...button } = rest as AsButton;
    return (
      <button
        {...button}
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        className={classes}
        disabled={disabled}
        aria-pressed={selected === undefined ? button["aria-pressed"] : selected}
      >
        {children}
      </button>
    );
  }

  return (
    <div {...(rest as AsStatic)} ref={ref as React.Ref<HTMLDivElement>} className={classes}>
      {children}
    </div>
  );
});

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  subtitle?: ReactNode;
  icon?: string;
  actions?: ReactNode;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(props, ref) {
  const { title, subtitle, icon, actions, headingLevel = 3, className, ...rest } = props;
  const Heading = `h${headingLevel}` as ElementType;
  return (
    <div {...rest} ref={ref} className={[style.header, className].filter(Boolean).join(" ")}>
      {icon && (
        <span aria-hidden="true" className={`material-symbols-rounded ${style.headerIcon}`}>
          {icon}
        </span>
      )}
      <div className={style.headerText}>
        <Heading className={style.title}>{title}</Heading>
        {subtitle && <p className={style.subtitle}>{subtitle}</p>}
      </div>
      {actions && <div className={style.headerActions}>{actions}</div>}
    </div>
  );
});

export interface CardActionsProps extends HTMLAttributes<HTMLDivElement> {
  align?: "start" | "end" | "space-between";
}

export const CardActions = forwardRef<HTMLDivElement, CardActionsProps>(function CardActions(props, ref) {
  const { align = "end", className, ...rest } = props;
  return <div {...rest} ref={ref} data-align={align} className={[style.actions, className].filter(Boolean).join(" ")} />;
});
