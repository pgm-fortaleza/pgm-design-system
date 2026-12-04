import { forwardRef, useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import style from "./Breadcrumb.module.css";

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
}

export interface BreadcrumbLinkProps {
  href: string;
  className: string;
  children: ReactNode;
}

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  items: ReadonlyArray<BreadcrumbItem>;
  label?: string;
  maxItems?: number;
  expandLabel?: string;
  renderLink?(item: BreadcrumbItem, props: BreadcrumbLinkProps): ReactNode;
}

const defaultLink = (_item: BreadcrumbItem, props: BreadcrumbLinkProps) => <a {...props} />;

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(function Breadcrumb(props, ref) {
  const {
    items,
    label = "Você está em",
    maxItems,
    expandLabel = "Mostrar o caminho completo",
    renderLink = defaultLink,
    className,
    ...rest
  } = props;
  const [expanded, setExpanded] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const focusRevealed = useRef(false);

  useEffect(() => {
    if (!expanded || !focusRevealed.current) return;
    focusRevealed.current = false;
    listRef.current?.querySelectorAll<HTMLElement>("li")[1]?.querySelector<HTMLElement>("a, [tabindex]")?.focus();
  }, [expanded]);

  const collapse = !expanded && maxItems !== undefined && maxItems >= 2 && items.length > maxItems;
  const visible = collapse ? [items[0], null, ...items.slice(items.length - (maxItems - 1))] : items;

  return (
    <nav {...rest} ref={ref} aria-label={label} className={[style.breadcrumb, className].filter(Boolean).join(" ")}>
      <ol ref={listRef} className={style.list}>
        {visible.map((item, index) => {
          const last = index === visible.length - 1;
          return (
            <li key={index} className={style.item}>
              {index > 0 && (
                <span aria-hidden="true" className={`material-symbols-rounded ${style.separator}`}>
                  chevron_right
                </span>
              )}
              {item === null ? (
                <button
                  type="button"
                  className={style.expand}
                  aria-label={expandLabel}
                  onClick={() => {
                    focusRevealed.current = true;
                    setExpanded(true);
                  }}
                >
                  …
                </button>
              ) : last || !item.href ? (
                <span className={last ? style.current : style.text} aria-current={last ? "page" : undefined}>
                  {item.label}
                </span>
              ) : (
                renderLink(item, { href: item.href, className: style.link, children: item.label })
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});
