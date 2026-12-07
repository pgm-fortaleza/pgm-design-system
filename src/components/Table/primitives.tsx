import {
  createContext,
  forwardRef,
  useContext,
  type ChangeEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from "react";
import { Checkbox } from "../Checkbox";
import style from "./Table.module.css";

export type TableAlign = "start" | "center" | "end";
export type TableDensity = 0 | -1 | -2;
type Section = "head" | "body" | "foot";

const SectionContext = createContext<Section>("body");

const aligns: Record<TableAlign, string> = {
  start: style.alignStart,
  center: style.alignCenter,
  end: style.alignEnd,
};

const join = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(" ");

export interface TableContainerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  caption: ReactNode;
  showCaption?: boolean;
  toolbar?: ReactNode;
  footer?: ReactNode;
  afterTable?: ReactNode;
  density?: TableDensity;
  tableClassName?: string;
  children: ReactNode;
}

export const TableContainer = forwardRef<HTMLDivElement, TableContainerProps>(function TableContainer(
  { caption, showCaption = false, toolbar, footer, afterTable, density, tableClassName, className, children, ...rest },
  ref,
) {
  return (
    <div
      {...rest}
      ref={ref}
      className={join(style.container, className)}
      data-pgm-density={density === undefined ? undefined : String(density)}
    >
      {toolbar}
      <div className={style.scroll}>
        <table className={join(style.table, tableClassName)}>
          <caption className={showCaption ? style.caption : style.visuallyHidden}>{caption}</caption>
          {children}
        </table>
      </div>
      {afterTable}
      {footer && <div className={style.footer}>{footer}</div>}
    </div>
  );
});

export interface TableToolbarProps extends HTMLAttributes<HTMLDivElement> {}

export const TableToolbar = forwardRef<HTMLDivElement, TableToolbarProps>(function TableToolbar({ className, ...rest }, ref) {
  return <div {...rest} ref={ref} className={join(style.toolbar, className)} />;
});

export const TableHead = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(function TableHead(props, ref) {
  return (
    <SectionContext.Provider value="head">
      <thead {...props} ref={ref} />
    </SectionContext.Provider>
  );
});

export const TableBody = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(function TableBody(props, ref) {
  return (
    <SectionContext.Provider value="body">
      <tbody {...props} ref={ref} />
    </SectionContext.Provider>
  );
});

export const TableFooter = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(function TableFooter(props, ref) {
  return (
    <SectionContext.Provider value="foot">
      <tfoot {...props} ref={ref} />
    </SectionContext.Provider>
  );
});

const INTERACTIVE = 'a, button, input, select, textarea, label, [role="button"], [role="menuitem"], [role="checkbox"], [contenteditable="true"]';

export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  selected?: boolean;
  total?: boolean;
  onActivate?(event: MouseEvent<HTMLTableRowElement> | KeyboardEvent<HTMLTableRowElement>): void;
}

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(function TableRow(
  { selected, total, onActivate, className, onClick, onKeyDown, tabIndex, ...rest },
  ref,
) {
  const section = useContext(SectionContext);
  const fromInside = (target: EventTarget, row: HTMLElement) => {
    const element = (target as Element).closest?.(INTERACTIVE);
    return Boolean(element && element !== row && row.contains(element));
  };

  return (
    <tr
      {...rest}
      ref={ref}
      aria-selected={section === "body" && selected !== undefined ? selected : undefined}
      tabIndex={onActivate ? (tabIndex ?? 0) : tabIndex}
      className={join(
        section === "head" ? style.headRow : style.row,
        selected && style.selected,
        total && style.total,
        onActivate && style.clickable,
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (!onActivate || event.defaultPrevented || fromInside(event.target, event.currentTarget)) return;
        onActivate(event);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!onActivate || event.defaultPrevented || event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onActivate(event);
        }
      }}
    />
  );
});

export interface TableCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, "align">, Pick<ThHTMLAttributes<HTMLTableCellElement>, "scope"> {
  align?: TableAlign;
  numeric?: boolean;
  header?: boolean;
  width?: string;
  srOnly?: boolean;
}

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { align, numeric = false, header, width, srOnly = false, className, style: inline, scope, children, ...rest },
  ref,
) {
  const section = useContext(SectionContext);
  const isHeader = header ?? section === "head";
  const Tag = isHeader ? "th" : "td";
  const resolved = align ?? (numeric ? "end" : "start");
  return (
    <Tag
      {...rest}
      ref={ref}
      scope={isHeader ? (scope ?? (section === "head" ? "col" : "row")) : undefined}
      style={width ? { width, ...inline } : inline}
      className={join(
        section === "head" ? style.headerCell : style.cell,
        aligns[resolved],
        numeric && style.numeric,
        isHeader && section !== "head" && style.rowHeader,
        className,
      )}
    >
      {srOnly ? <span className={style.visuallyHidden}>{children}</span> : children}
    </Tag>
  );
});

export interface TableCheckboxCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, "onChange"> {
  checked: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  label: string;
  onChange(checked: boolean, event: ChangeEvent<HTMLInputElement>): void;
  inputProps?: HTMLAttributes<HTMLInputElement> & { [key: `data-${string}`]: string | undefined };
  children?: ReactNode;
}

export const TableCheckboxCell = forwardRef<HTMLTableCellElement, TableCheckboxCellProps>(function TableCheckboxCell(
  { checked, indeterminate = false, disabled, label, onChange, inputProps, className, children, ...rest },
  ref,
) {
  const section = useContext(SectionContext);
  const Tag = section === "head" ? "th" : "td";
  return (
    <Tag
      {...rest}
      ref={ref}
      scope={section === "head" ? "col" : undefined}
      className={join(section === "head" ? style.headerCell : style.cell, style.checkboxCell, className)}
    >
      <span className={style.checkboxWrap}>
        <Checkbox
          {...inputProps}
          aria-label={label}
          checked={checked}
          indeterminate={indeterminate}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked, event)}
        />
        {children}
      </span>
    </Tag>
  );
});
