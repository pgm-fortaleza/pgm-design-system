import { createContext, forwardRef, useContext, useState, type HTMLAttributes, type ReactNode } from "react";
import { useStableId } from "../internal/useStableId";
import style from "./ExpandableSection.module.css";

export type ExpandableSectionVariant = "outlined" | "filled" | "plain";
export type ExpandableIconPosition = "start" | "end";

interface AccordionContextValue {
  isExpanded(value: string): boolean;
  toggle(value: string): void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  multiple?: boolean;
  expanded?: ReadonlyArray<string>;
  defaultExpanded?: ReadonlyArray<string>;
  onExpandedChange?(expanded: string[]): void;
  children: ReactNode;
}

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(props, ref) {
  const { multiple = true, expanded: controlled, defaultExpanded = [], onExpandedChange, className, children, ...rest } = props;
  const [internal, setInternal] = useState<string[]>([...defaultExpanded]);
  const expanded = controlled ?? internal;

  const toggle = (value: string) => {
    const open = expanded.includes(value);
    const next = open ? expanded.filter((item) => item !== value) : multiple ? [...expanded, value] : [value];
    if (controlled === undefined) setInternal(next);
    onExpandedChange?.(next);
  };

  return (
    <AccordionContext.Provider value={{ isExpanded: (value) => expanded.includes(value), toggle }}>
      <div {...rest} ref={ref} className={[style.accordion, className].filter(Boolean).join(" ")}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
});

export interface ExpandableSectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: ReactNode;
  value?: string;
  supportingText?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  leading?: ReactNode;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?(expanded: boolean): void;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  variant?: ExpandableSectionVariant;
  iconPosition?: ExpandableIconPosition;
  disabled?: boolean;
  keepMounted?: boolean;
  flush?: boolean;
  children?: ReactNode;
}

const variants: Record<ExpandableSectionVariant, string | undefined> = {
  outlined: style.outlined,
  filled: style.filled,
  plain: style.plain,
};

export const ExpandableSection = forwardRef<HTMLElement, ExpandableSectionProps>(function ExpandableSection(props, ref) {
  const {
    title,
    value,
    supportingText,
    meta,
    actions,
    leading,
    expanded: controlled,
    defaultExpanded = false,
    onExpandedChange,
    headingLevel = 3,
    variant = "outlined",
    iconPosition = "start",
    disabled = false,
    keepMounted = false,
    flush = false,
    id: idProp,
    className,
    children,
    ...rest
  } = props;
  const id = useStableId(idProp);
  const accordion = useContext(AccordionContext);
  const grouped = Boolean(accordion && value !== undefined);
  const [internal, setInternal] = useState(defaultExpanded);
  const expanded = grouped ? accordion!.isExpanded(value!) : (controlled ?? internal);
  const Heading = `h${headingLevel}` as const;

  const toggle = () => {
    if (disabled) return;
    if (grouped) accordion!.toggle(value!);
    else if (controlled === undefined) setInternal(!expanded);
    onExpandedChange?.(!expanded);
  };

  const chevron = (
    <span className={style.chevron} aria-hidden="true">
      <span className="material-symbols-rounded">expand_more</span>
    </span>
  );

  return (
    <section
      {...rest}
      ref={ref}
      id={id}
      className={[style.section, variants[variant], expanded ? style.expanded : undefined, disabled ? style.disabled : undefined, className]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={style.header}>
        <Heading className={style.heading}>
          <button
            type="button"
            id={`${id}-trigger`}
            className={style.trigger}
            aria-expanded={expanded}
            aria-controls={`${id}-panel`}
            disabled={disabled}
            onClick={toggle}
          >
            {iconPosition === "start" && chevron}
            {leading && <span className={style.leading}>{leading}</span>}
            <span className={style.titles}>
              <span className={style.title}>{title}</span>
              {supportingText && <span className={style.supporting}>{supportingText}</span>}
            </span>
            {iconPosition === "end" && !meta && !actions && chevron}
          </button>
        </Heading>
        {meta && <span className={style.meta}>{meta}</span>}
        {actions && <span className={style.actions}>{actions}</span>}
        {iconPosition === "end" && (meta || actions) && (
          <span className={style.endChevron} onClick={toggle} aria-hidden="true">
            {chevron}
          </span>
        )}
      </div>
      {(expanded || keepMounted) && (
        <div
          id={`${id}-panel`}
          role="region"
          aria-labelledby={`${id}-trigger`}
          hidden={!expanded}
          className={[style.panel, flush ? style.flush : undefined].filter(Boolean).join(" ")}
        >
          {children}
        </div>
      )}
    </section>
  );
});
