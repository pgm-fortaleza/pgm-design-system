import {
  createContext,
  forwardRef,
  useContext,
  type AnchorHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from "react";
import style from "./List.module.css";

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  dividers?: boolean;
  density?: 0 | -1 | -2;
  renderLink?(props: ListLinkProps): ReactNode;
}

export interface ListLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className: string;
  children: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
}

const ListContext = createContext<{ renderLink?(props: ListLinkProps): ReactNode }>({});

export const List = forwardRef<HTMLUListElement, ListProps>(function List(props, ref) {
  const { dividers = true, density, renderLink, className, children, ...rest } = props;
  return (
    <ListContext.Provider value={{ renderLink }}>
      <ul
        role="list"
        {...rest}
        ref={ref}
        data-pgm-density={density === undefined ? undefined : String(density)}
        className={[style.list, dividers ? style.dividers : undefined, className].filter(Boolean).join(" ")}
      >
        {children}
      </ul>
    </ListContext.Provider>
  );
});

export type ListItemTone = "secondary" | "primary" | "tertiary" | "error" | "neutral";

export interface ListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, "onClick" | "children"> {
  children: ReactNode;
  supportingText?: ReactNode;
  overline?: ReactNode;
  leading?: ReactNode;
  leadingIcon?: string;
  leadingTone?: ListItemTone;
  meta?: ReactNode;
  trailing?: ReactNode;
  highlighted?: boolean;
  selected?: boolean;
  disabled?: boolean;
  href?: string;
  target?: string;
  onClick?(event: MouseEvent<HTMLElement>): void;
  renderLink?(props: ListLinkProps): ReactNode;
}

const tones: Record<ListItemTone, string> = {
  secondary: style.secondary,
  primary: style.primary,
  tertiary: style.tertiary,
  error: style.error,
  neutral: style.neutral,
};

const defaultLink = ({ children, ...props }: ListLinkProps) => <a {...props}>{children}</a>;

export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(function ListItem(props, ref) {
  const {
    children,
    supportingText,
    overline,
    leading,
    leadingIcon,
    leadingTone = "secondary",
    meta,
    trailing,
    highlighted = false,
    selected = false,
    disabled = false,
    href,
    target,
    onClick,
    renderLink,
    className,
    ...rest
  } = props;
  const list = useContext(ListContext);
  const interactive = href !== undefined || onClick !== undefined;

  const body = (
    <>
      {leading ? (
        <span className={style.leading}>{leading}</span>
      ) : (
        leadingIcon && (
          <span aria-hidden="true" className={`${style.leadingIcon} ${tones[leadingTone]}`}>
            <span className={`material-symbols-rounded ${style.symbol}`}>{leadingIcon}</span>
          </span>
        )
      )}
      <span className={style.text}>
        {overline && <span className={style.overline}>{overline}</span>}
        <span className={style.headline}>{children}</span>
        {supportingText && <span className={style.supporting}>{supportingText}</span>}
      </span>
      {meta && <span className={style.meta}>{meta}</span>}
    </>
  );

  let main: ReactNode;
  if (href !== undefined && !disabled) {
    const render = renderLink ?? list.renderLink ?? defaultLink;
    main = render({
      href,
      target,
      className: style.action,
      "aria-current": selected ? "true" : undefined,
      onClick,
      children: body,
    });
  } else if (onClick !== undefined && href === undefined) {
    main = (
      <button type="button" className={style.action} disabled={disabled} aria-pressed={selected || undefined} onClick={onClick}>
        {body}
      </button>
    );
  } else {
    main = <span className={style.content}>{body}</span>;
  }

  return (
    <li
      {...rest}
      ref={ref}
      aria-disabled={disabled || rest["aria-disabled"] || undefined}
      className={[
        style.item,
        interactive ? style.interactive : undefined,
        highlighted ? style.highlighted : undefined,
        selected ? style.selected : undefined,
        disabled ? style.disabled : undefined,
        supportingText || overline ? style.multiline : undefined,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {main}
      {trailing && <span className={style.trailing}>{trailing}</span>}
    </li>
  );
});
