import {
  forwardRef,
  useRef,
  useState,
  type ForwardedRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { Checkbox } from "../Checkbox";
import { EmptyState } from "../EmptyState";
import { IconButton } from "../IconButton";
import { Menu, MenuItem } from "../Menu";
import { Skeleton } from "../Skeleton";
import {
  TableBody,
  TableCell,
  TableCheckboxCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableRow,
  TableToolbar,
  type TableAlign,
  type TableDensity,
} from "./primitives";
import style from "./Table.module.css";

export type { TableAlign, TableDensity };
export type TableKey = string | number;

export interface TableColumn<T> {
  key: string;
  header: ReactNode;
  render(row: T, index: number): ReactNode;
  align?: TableAlign;
  numeric?: boolean;
  width?: string;
  srOnlyHeader?: boolean;
}

export interface TableSelectionLabels {
  header?: string;
  menu?: string;
  page?: string;
  none?: string;
  all?(total: number | undefined): string;
}

export interface TableCompactRowState {
  selected: boolean;
}

type RowProps = HTMLAttributes<HTMLTableRowElement> & { [key: `data-${string}`]: string | undefined };

export interface TableProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  caption: string;
  columns: ReadonlyArray<TableColumn<T>>;
  rows: ReadonlyArray<T>;
  rowKey(row: T): TableKey;
  loading?: boolean;
  loadingRows?: number;
  emptyState?: ReactNode;
  renderCompactRow?(row: T, state: TableCompactRowState): ReactNode;
  toolbar?: ReactNode;
  footer?: ReactNode;
  density?: TableDensity;
  totals?: Partial<Record<string, ReactNode>>;
  totalsLabel?: string;
  onRowClick?(row: T, event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>): void;
  rowProps?(row: T): RowProps;
  selectedKeys?: ReadonlyArray<TableKey>;
  onSelectionChange?(keys: TableKey[]): void;
  isRowSelectable?(row: T): boolean;
  getRowLabel?(row: T): string;
  allResultsSelected?: boolean;
  onAllResultsSelectedChange?(selected: boolean): void;
  totalCount?: number;
  selectionLabels?: TableSelectionLabels;
}

const placeholders = (count: number) => Array.from({ length: count }, (_, index) => index);

const INTERACTIVE = 'a, button, input, select, textarea, label, [role="button"], [role="menuitem"], [role="checkbox"]';

const defaultAll = (total: number | undefined) => (total === undefined ? "Todos os resultados" : `Todos os ${total} resultados`);

function TableInner<T>(
  {
    caption,
    columns,
    rows,
    rowKey,
    loading = false,
    loadingRows = 5,
    emptyState,
    renderCompactRow,
    toolbar,
    footer,
    density,
    totals,
    totalsLabel = "Total",
    onRowClick,
    rowProps,
    selectedKeys = [],
    onSelectionChange,
    isRowSelectable,
    getRowLabel,
    allResultsSelected = false,
    onAllResultsSelectedChange,
    totalCount,
    selectionLabels = {},
    className,
    ...rest
  }: TableProps<T>,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const menuAnchor = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const selectable = Boolean(onSelectionChange);
  const empty = !loading && rows.length === 0;
  const selected = new Set(selectedKeys);
  const canSelect = (row: T) => !isRowSelectable || isRowSelectable(row);
  const pageKeys = rows.filter(canSelect).map(rowKey);
  const isSelected = (row: T) => canSelect(row) && (allResultsSelected || selected.has(rowKey(row)));
  const pageChecked = allResultsSelected || (pageKeys.length > 0 && pageKeys.every((key) => selected.has(key)));
  const pageSome = !pageChecked && pageKeys.some((key) => selected.has(key));
  const labels = {
    header: selectionLabels.header ?? "Selecionar todos da página",
    menu: selectionLabels.menu ?? "Opções de seleção",
    page: selectionLabels.page ?? "Todos da página",
    none: selectionLabels.none ?? "Nenhum",
    all: selectionLabels.all ?? defaultAll,
  };
  const rowLabel = (row: T) => getRowLabel?.(row) ?? `Selecionar ${String(rowKey(row))}`;

  const emit = (keys: TableKey[]) => onSelectionChange?.(Array.from(new Set(keys)));
  const leaveAll = () => {
    if (allResultsSelected) onAllResultsSelectedChange?.(false);
  };

  const togglePage = (checked: boolean) => {
    if (checked) emit([...selectedKeys, ...pageKeys]);
    else {
      leaveAll();
      emit(selectedKeys.filter((key) => !pageKeys.includes(key)));
    }
  };

  const toggleRow = (row: T, checked: boolean) => {
    const key = rowKey(row);
    if (allResultsSelected) {
      leaveAll();
      emit(checked ? pageKeys : pageKeys.filter((item) => item !== key));
      return;
    }
    emit(checked ? [...selectedKeys, key] : selectedKeys.filter((item) => item !== key));
  };

  const activate = (row: T) =>
    onRowClick
      ? (event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) => onRowClick(row, event)
      : undefined;

  const colSpan = columns.length + (selectable ? 1 : 0);
  const hasTotals = Boolean(totals) && !loading && rows.length > 0;

  const after = (
    <>
      {renderCompactRow && (
        <ul className={style.compactList} aria-label={caption}>
          {loading &&
            placeholders(loadingRows).map((index) => (
              <li key={`skeleton-${index}`} className={style.compactItem}>
                <Skeleton />
                <Skeleton width="50%" />
              </li>
            ))}
          {!loading &&
            rows.map((row) => {
              const on = isSelected(row);
              const handler = activate(row);
              const content = renderCompactRow(row, { selected: on });
              return (
                <li
                  key={rowKey(row)}
                  className={[style.compactItem, on && selectable ? style.selected : undefined, handler ? style.clickable : undefined]
                    .filter(Boolean)
                    .join(" ")}
                  tabIndex={handler ? 0 : undefined}
                  onClick={(event) => {
                    if (!handler) return;
                    const inside = (event.target as Element).closest(INTERACTIVE);
                    if (inside && event.currentTarget.contains(inside)) return;
                    handler(event);
                  }}
                  onKeyDown={(event) => {
                    if (handler && event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                      event.preventDefault();
                      handler(event);
                    }
                  }}
                >
                  {selectable ? (
                    <div className={style.compactSelectable}>
                      <Checkbox
                        aria-label={rowLabel(row)}
                        checked={on}
                        disabled={!canSelect(row)}
                        onChange={(event) => toggleRow(row, event.target.checked)}
                      />
                      <div className={style.compactContent}>{content}</div>
                    </div>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          {hasTotals && (
            <li className={[style.compactItem, style.compactTotal].join(" ")}>
              {columns
                .filter((column) => totals![column.key] !== undefined)
                .map((column) => (
                  <span key={column.key} className={style.compactTotalRow}>
                    <span>{typeof column.header === "string" ? column.header : totalsLabel}</span>
                    <strong className={style.numeric}>{totals![column.key]}</strong>
                  </span>
                ))}
            </li>
          )}
        </ul>
      )}
      {selectable && (
        <Menu open={menuOpen} onClose={() => setMenuOpen(false)} anchor={menuAnchor} label={labels.menu}>
          {onAllResultsSelectedChange && (
            <MenuItem
              type="radio"
              checked={allResultsSelected}
              onSelect={() => {
                onAllResultsSelectedChange(true);
                emit([...selectedKeys, ...pageKeys]);
              }}
            >
              {labels.all(totalCount)}
            </MenuItem>
          )}
          <MenuItem
            type="radio"
            checked={!allResultsSelected && pageChecked}
            onSelect={() => {
              const keys = allResultsSelected ? pageKeys : [...selectedKeys, ...pageKeys];
              leaveAll();
              emit(keys);
            }}
          >
            {labels.page}
          </MenuItem>
          <MenuItem
            type="radio"
            checked={!allResultsSelected && selectedKeys.length === 0}
            onSelect={() => {
              leaveAll();
              emit([]);
            }}
          >
            {labels.none}
          </MenuItem>
        </Menu>
      )}
      {loading && (
        <span className={style.visuallyHidden} role="status">
          {caption}
        </span>
      )}
      {empty && emptyState && (
        <div className={style.empty}>{typeof emptyState === "string" ? <EmptyState title={emptyState} /> : emptyState}</div>
      )}
    </>
  );

  return (
    <TableContainer
      {...rest}
      ref={ref}
      aria-busy={loading}
      caption={caption}
      toolbar={toolbar ? <TableToolbar>{toolbar}</TableToolbar> : undefined}
      footer={footer}
      afterTable={after}
      density={density}
      tableClassName={renderCompactRow ? style.hideOnCompact : undefined}
      className={className}
    >
      <TableHead>
        <TableRow>
          {selectable && (
            <TableCheckboxCell
              label={labels.header}
              checked={pageChecked}
              indeterminate={pageSome}
              disabled={loading || pageKeys.length === 0}
              onChange={togglePage}
            >
              <IconButton
                ref={menuAnchor}
                size="extra-small"
                label={labels.menu}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                disabled={loading}
                icon={<span className="material-symbols-rounded">arrow_drop_down</span>}
                onClick={() => setMenuOpen((open) => !open)}
              />
            </TableCheckboxCell>
          )}
          {columns.map((column) => (
            <TableCell key={column.key} align={column.align} numeric={column.numeric} width={column.width} srOnly={column.srOnlyHeader}>
              {column.header}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading &&
          placeholders(loadingRows).map((index) => (
            <TableRow key={`skeleton-${index}`}>
              {Array.from({ length: colSpan }, (_, cell) => (
                <TableCell key={cell}>
                  <Skeleton />
                </TableCell>
              ))}
            </TableRow>
          ))}
        {!loading &&
          rows.map((row, index) => {
            const on = isSelected(row);
            return (
              <TableRow {...rowProps?.(row)} key={rowKey(row)} selected={selectable ? on : undefined} onActivate={activate(row)}>
                {selectable && (
                  <TableCheckboxCell
                    label={rowLabel(row)}
                    checked={on}
                    disabled={!canSelect(row)}
                    onChange={(checked) => toggleRow(row, checked)}
                  />
                )}
                {columns.map((column) => (
                  <TableCell key={column.key} align={column.align} numeric={column.numeric}>
                    {column.render(row, index)}
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
      </TableBody>
      {hasTotals && (
        <TableFooter>
          <TableRow total>
            {selectable && <TableCell aria-hidden="true" />}
            {columns.map((column, index) => (
              <TableCell key={column.key} align={column.align} numeric={column.numeric} header={index === 0 && totals![column.key] === undefined ? true : undefined}>
                {totals![column.key] ?? (index === 0 ? totalsLabel : null)}
              </TableCell>
            ))}
          </TableRow>
        </TableFooter>
      )}
    </TableContainer>
  );
}

export const Table = forwardRef(TableInner) as <T>(props: TableProps<T> & { ref?: Ref<HTMLDivElement> }) => ReactElement | null;
