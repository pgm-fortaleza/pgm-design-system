import { forwardRef, useRef, useState, type HTMLAttributes } from "react";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { Menu, MenuItem } from "../Menu";
import { useStableId } from "../internal/useStableId";
import style from "./Table.module.css";

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "children"> {
  page: number;
  perPage: number;
  total: number;
  onChange(page: number): void;
  perPageOptions?: ReadonlyArray<number>;
  onPerPageChange?(perPage: number, page: number): void;
  showFirstLast?: boolean;
  disabled?: boolean;
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
  firstLabel?: string;
  lastLabel?: string;
  perPageLabel?: string;
  formatRange?(first: number, last: number, total: number): string;
}

const defaultRange = (first: number, last: number, total: number) => `${first}–${last} de ${total}`;

const icon = (path: string) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" focusable="false">
    <path d={path} />
  </svg>
);

const PATHS = {
  first: "M6 18V6h2v12Zm11 0-6-6 6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
  previous: "M14 18 8 12l6-6 1.4 1.4-4.6 4.6 4.6 4.6Z",
  next: "M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6Z",
  last: "M6.6 18 5.2 16.6 9.8 12 5.2 7.4 6.6 6l6 6Zm9.4 0V6h2v12Z",
};

export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  {
    page,
    perPage,
    total,
    onChange,
    perPageOptions,
    onPerPageChange,
    showFirstLast = true,
    disabled = false,
    label = "Paginação",
    previousLabel = "Página anterior",
    nextLabel = "Próxima página",
    firstLabel = "Primeira página",
    lastLabel = "Última página",
    perPageLabel = "Itens por página",
    formatRange = defaultRange,
    className,
    ...rest
  },
  ref,
) {
  const id = useStableId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const choosable = Boolean(perPageOptions?.length && onPerPageChange);
  const smallest = choosable ? Math.min(perPage, ...perPageOptions!) : perPage;

  if (total <= 0 || total <= smallest) return null;

  const lastPage = Math.max(1, Math.ceil(total / perPage));
  const current = Math.min(Math.max(1, page), lastPage);
  const first = (current - 1) * perPage + 1;
  const last = Math.min(current * perPage, total);
  const atStart = disabled || current <= 1;
  const atEnd = disabled || current >= lastPage;

  const choose = (next: number) => {
    if (next === perPage) return;
    onPerPageChange?.(next, Math.floor((first - 1) / next) + 1);
  };

  return (
    <nav {...rest} ref={ref} className={[style.pagination, className].filter(Boolean).join(" ")} aria-label={label}>
      {choosable && (
        <span className={style.perPage}>
          <span id={`${id}-per-page`} className={style.paginationRange}>
            {perPageLabel}
          </span>
          <Button
            ref={trigger}
            variant="text"
            size="extra-small"
            disabled={disabled}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-labelledby={`${id}-per-page ${id}-per-page-value`}
            trailingIcon={<span className="material-symbols-rounded">arrow_drop_down</span>}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span id={`${id}-per-page-value`}>{perPage}</span>
          </Button>
          <Menu open={menuOpen} onClose={() => setMenuOpen(false)} anchor={trigger} placement="top-start" label={perPageLabel}>
            {perPageOptions!.map((option) => (
              <MenuItem key={option} type="radio" checked={option === perPage} onSelect={() => choose(option)}>
                {String(option)}
              </MenuItem>
            ))}
          </Menu>
        </span>
      )}
      <span className={style.paginationControls}>
        <span className={style.paginationRange} aria-live="polite">
          {formatRange(first, last, total)}
        </span>
        {showFirstLast && (
          <IconButton label={firstLabel} tooltip disabled={atStart} onClick={() => onChange(1)} icon={icon(PATHS.first)} />
        )}
        <IconButton label={previousLabel} tooltip disabled={atStart} onClick={() => onChange(current - 1)} icon={icon(PATHS.previous)} />
        <IconButton label={nextLabel} tooltip disabled={atEnd} onClick={() => onChange(current + 1)} icon={icon(PATHS.next)} />
        {showFirstLast && (
          <IconButton label={lastLabel} tooltip disabled={atEnd} onClick={() => onChange(lastPage)} icon={icon(PATHS.last)} />
        )}
      </span>
    </nav>
  );
});
