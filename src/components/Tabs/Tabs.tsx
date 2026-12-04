import { forwardRef, useEffect, useId, useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { moveFocus } from "../internal/focus";
import style from "./Tabs.module.css";

export type TabsVariant = "primary" | "secondary";

export interface TabItem {
  value: string;
  label: ReactNode;
  icon?: string;
  count?: number;
  disabled?: boolean;
  content?: ReactNode;
}

export interface TabsClassNames {
  tablist?: string;
  tab?: string;
  panel?: string;
}

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: ReadonlyArray<TabItem>;
  value: string;
  onChange(value: string): void;
  label?: string;
  variant?: TabsVariant;
  scrollable?: boolean;
  keepMounted?: boolean;
  classNames?: TabsClassNames;
}

const count = new Intl.NumberFormat("pt-BR");

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(props, ref) {
  const {
    items,
    value,
    onChange,
    label,
    variant = "primary",
    scrollable = false,
    keepMounted = false,
    classNames = {},
    className,
    ...rest
  } = props;
  const id = useId().replace(/:/g, "");
  const listRef = useRef<HTMLDivElement>(null);
  const hasPanels = items.some((item) => item.content !== undefined);
  const withIcon = variant === "primary" && items.some((item) => item.icon);

  useEffect(() => {
    if (!scrollable) return;
    const selected = listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (typeof selected?.scrollIntoView === "function") selected.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [value, scrollable]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const tabs = Array.from(listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]:not([aria-disabled="true"])') ?? []);
    const next = moveFocus(tabs, document.activeElement, event.key);
    if (next?.dataset.value) {
      event.preventDefault();
      onChange(next.dataset.value);
    }
  };

  return (
    <div {...rest} ref={ref} className={[style.tabs, style[variant], className].filter(Boolean).join(" ")}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        className={[style.tablist, scrollable ? style.scrollable : style.fixed, classNames.tablist].filter(Boolean).join(" ")}
        onKeyDown={handleKeyDown}
      >
        {items.map((item) => {
          const selected = item.value === value;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              id={`${id}-tab-${item.value}`}
              data-value={item.value}
              aria-selected={selected}
              aria-controls={item.content !== undefined ? `${id}-panel-${item.value}` : undefined}
              aria-disabled={item.disabled || undefined}
              tabIndex={selected ? 0 : -1}
              className={[style.tab, withIcon ? style.stacked : undefined, classNames.tab].filter(Boolean).join(" ")}
              onClick={() => {
                if (!item.disabled && !selected) onChange(item.value);
              }}
            >
              <span className={style.content}>
                {item.icon && (
                  <span aria-hidden="true" className={`material-symbols-rounded ${style.icon}`}>
                    {item.icon}
                  </span>
                )}
                <span className={style.labelRow}>
                  <span className={style.label}>{item.label}</span>
                  {typeof item.count === "number" && <span className={style.count}>{count.format(item.count)}</span>}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {hasPanels &&
        items.map((item) => {
          if (item.content === undefined) return null;
          const selected = item.value === value;
          if (!selected && !keepMounted) return null;
          return (
            <div
              key={item.value}
              role="tabpanel"
              id={`${id}-panel-${item.value}`}
              aria-labelledby={`${id}-tab-${item.value}`}
              tabIndex={0}
              hidden={!selected}
              className={[style.panel, classNames.panel].filter(Boolean).join(" ")}
            >
              {item.content}
            </div>
          );
        })}
    </div>
  );
});
