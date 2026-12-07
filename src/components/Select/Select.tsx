import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { Chip } from "../Chip";
import { IconButton } from "../IconButton";
import { Field } from "../internal/Field";
import { normalize } from "../internal/focus";
import { mergeRefs } from "../internal/mergeRefs";
import popover from "../internal/popover.module.css";
import { usePopover } from "../internal/usePopover";
import { useStableId } from "../internal/useStableId";
import { Menu, MenuItem } from "../Menu";
import { LinearProgress } from "../Progress";
import style from "./Select.module.css";

type Hold<T> = [T][T extends unknown ? 0 : never];

export interface SelectOptionGroup<T> {
  label: string;
  options: ReadonlyArray<T>;
}

export type SelectItem<T> = T | SelectOptionGroup<T>;

export interface SelectOptionAction<T> {
  label: string;
  icon?: string;
  destructive?: boolean;
  disabled?: boolean;
  onSelect(option: T): void;
}

interface SelectBaseProps<T>
  extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "defaultValue" | "children" | "placeholder" | "onBlur" | "id" | "className" | "style"> {
  label: ReactNode;
  options?: ReadonlyArray<SelectItem<T>>;
  getOptionLabel?(option: T): string;
  getOptionValue?(option: T): string;
  getOptionDescription?(option: T): ReactNode;
  isOptionDisabled?(option: T): boolean;
  searchable?: boolean;
  loadOptions?(query: string): Promise<ReadonlyArray<SelectItem<T>>>;
  minQueryLength?: number;
  debounce?: number;
  clearable?: boolean;
  placeholder?: string;
  id?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  error?: boolean | string;
  supportingText?: ReactNode;
  leadingIcon?: string;
  density?: 0 | -1 | -2;
  className?: string;
  style?: CSSProperties;
  noOptionsText?: string;
  loadingText?: string;
  minQueryText?: string;
  clearLabel?: string;
  creatable?: boolean;
  onCreateOption?(text: string): T | void | Promise<T | void>;
  formatCreateLabel?(text: string): string;
  optionActions?(option: T): ReadonlyArray<SelectOptionAction<T>>;
  optionActionsLabel?(option: T): string;
  optionActionsHint?: string;
  onBlur?(event: FocusEvent<HTMLElement>): void;
}

export interface SingleSelectProps<T> extends SelectBaseProps<T> {
  multiple?: false;
  value: T | null;
  onChange(value: Hold<T> | null): void;
}

export interface MultipleSelectProps<T> extends SelectBaseProps<T> {
  multiple: true;
  value: ReadonlyArray<T>;
  onChange(value: Hold<T>[]): void;
  maxChips?: number;
}

export type SelectProps<T> = SingleSelectProps<T> | MultipleSelectProps<T>;

type Row<T> = { kind: "group"; label: string; key: string; options: Array<{ option: T; index: number }> } | { kind: "option"; option: T; index: number };

function isGroup<T>(item: SelectItem<T>): item is SelectOptionGroup<T> {
  return typeof item === "object" && item !== null && Array.isArray((item as SelectOptionGroup<T>).options);
}

const defaultLabel = (option: unknown) =>
  typeof option === "object" && option !== null && "label" in option ? String((option as { label: unknown }).label) : String(option);
const defaultValue = (option: unknown) =>
  typeof option === "object" && option !== null && "value" in option ? String((option as { value: unknown }).value) : String(option);

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

const defaultCreateLabel = (text: string) => `Criar "${text}"`;


function SelectInner<T>(props: SelectProps<T>, ref: Ref<HTMLElement>) {
  const {
    label,
    options = [],
    getOptionLabel = defaultLabel,
    getOptionValue = defaultValue,
    getOptionDescription,
    isOptionDisabled,
    searchable = false,
    loadOptions,
    minQueryLength = 0,
    debounce = 300,
    clearable = false,
    placeholder,
    id: idProp,
    name,
    required,
    disabled = false,
    error,
    supportingText,
    leadingIcon,
    density,
    className,
    noOptionsText = "Nenhuma opção encontrada",
    loadingText = "Carregando opções",
    minQueryText,
    clearLabel = "Limpar seleção",
    creatable = false,
    onCreateOption,
    formatCreateLabel = defaultCreateLabel,
    optionActions,
    optionActionsLabel,
    optionActionsHint = "Seta para a direita abre as ações da opção",
    onBlur,
    style: inline,
    multiple: _multiple,
    value: _value,
    onChange: _onChange,
    ...rest
  } = props as SelectProps<T> & { multiple?: boolean };
  const id = useStableId(idProp);
  const listboxId = `${id}-listbox`;
  const typingSearch = searchable || Boolean(loadOptions) || creatable;
  const actionsLabel = optionActionsLabel ?? ((option: T) => `Ações de ${getOptionLabel(option)}`);
  const selectedList: ReadonlyArray<T> = props.multiple ? props.value : props.value === null ? [] : [props.value];
  const selectedKeys = new Set(selectedList.map(getOptionValue));
  const hasValue = selectedList.length > 0;

  const control = useRef<HTMLElement | null>(null);
  const container = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState<string | null>(null);
  const [active, setActive] = useState(-1);
  const [remote, setRemote] = useState<ReadonlyArray<SelectItem<T>>>([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [actionsFor, setActionsFor] = useState<number | null>(null);
  const actionsAnchor = useRef<HTMLElement | null>(null);
  const actionsMenu = useRef<HTMLDivElement | null>(null);
  const acted = useRef(false);
  const request = useRef(0);
  const latest = useRef(props);
  latest.current = props;

  const text = query ?? "";
  const tooShort = Boolean(loadOptions) && text.length < minQueryLength;

  useEffect(() => {
    if (!loadOptions || !open) return;
    if (tooShort) {
      setRemote([]);
      setLoading(false);
      return;
    }
    const current = ++request.current;
    setLoading(true);
    const timer = setTimeout(() => {
      loadOptions(text)
        .then((items) => {
          if (current === request.current) setRemote(items);
        })
        .catch(() => {
          if (current === request.current) setRemote([]);
        })
        .finally(() => {
          if (current === request.current) setLoading(false);
        });
    }, text ? debounce : 0);
    return () => clearTimeout(timer);
  }, [loadOptions, open, text, tooShort, debounce]);

  const source = loadOptions ? remote : options;

  const { rows, flat } = useMemo(() => {
    const wanted = (searchable || creatable) && !loadOptions && text ? normalize(text) : "";
    const matches = (option: T) => !wanted || normalize(getOptionLabel(option)).includes(wanted);
    const list: T[] = [];
    const out: Array<Row<T>> = [];
    source.forEach((item, groupIndex) => {
      if (isGroup(item)) {
        const entries = item.options.filter(matches).map((option) => ({ option, index: list.push(option) - 1 }));
        if (entries.length) out.push({ kind: "group", label: item.label, key: `${groupIndex}-${item.label}`, options: entries });
      } else if (matches(item)) {
        out.push({ kind: "option", option: item, index: list.push(item) - 1 });
      }
    });
    return { rows: out, flat: list };
  }, [source, searchable, creatable, loadOptions, text, getOptionLabel]);

  const trimmed = text.trim();
  const canCreate =
    creatable &&
    Boolean(onCreateOption) &&
    trimmed.length > 0 &&
    !loading &&
    !creating &&
    !flat.some((option) => normalize(getOptionLabel(option)) === normalize(trimmed));
  const createIndex = canCreate ? flat.length : -1;
  const count = flat.length + (canCreate ? 1 : 0);

  const enabled = (index: number) =>
    index === createIndex || (index >= 0 && index < flat.length && !isOptionDisabled?.(flat[index]));
  const firstEnabled = () => {
    for (let index = 0; index < count; index += 1) if (enabled(index)) return index;
    return -1;
  };
  const lastEnabled = () => {
    for (let index = count - 1; index >= 0; index -= 1) if (enabled(index)) return index;
    return -1;
  };
  const nextEnabled = (from: number, direction: 1 | -1) => {
    for (let step = 1; step <= count; step += 1) {
      const index = (from + direction * step + count) % count;
      if (enabled(index)) return index;
    }
    return -1;
  };

  useEffect(() => {
    if (!open) return;
    if (active >= count) setActive(firstEnabled());
  }, [count, open]);

  useEffect(() => {
    if (!open || active < 0) return;
    const element = document.getElementById(`${id}-option-${active}`);
    if (typeof element?.scrollIntoView === "function") element.scrollIntoView({ block: "nearest" });
  }, [active, open, id]);

  const close = () => {
    setOpen(false);
    setActive(-1);
    setQuery(null);
    setActionsFor(null);
  };

  const { ref: popoverRef } = usePopover<HTMLDivElement>({
    open,
    anchor: container,
    matchWidth: true,
    onOutside: (event) => {
      if (actionsMenu.current?.contains(event.target as Node)) return;
      close();
    },
  });

  const openList = (target?: "first" | "last") => {
    if (disabled || open) return;
    setOpen(true);
    const selectedIndex = flat.findIndex((option) => selectedKeys.has(getOptionValue(option)));
    setActive(target === "last" ? lastEnabled() : selectedIndex >= 0 && enabled(selectedIndex) ? selectedIndex : firstEnabled());
  };

  const choose = (option: T) => {
    if (isOptionDisabled?.(option)) return;
    const current = latest.current;
    const key = getOptionValue(option);
    if (current.multiple) {
      const has = current.value.some((item) => getOptionValue(item) === key);
      const next = has ? current.value.filter((item) => getOptionValue(item) !== key) : [...current.value, option];
      current.onChange(next as Hold<T>[]);
      if (typingSearch) setQuery(null);
    } else {
      current.onChange(option as Hold<T>);
      close();
    }
  };

  const create = () => {
    if (!canCreate || !onCreateOption) return;
    const result = onCreateOption(trimmed);
    const finish = (created: T | void) => {
      setCreating(false);
      setQuery(null);
      if (created !== undefined && created !== null) choose(created as T);
    };
    if (result && typeof (result as Promise<T | void>).then === "function") {
      setCreating(true);
      (result as Promise<T | void>).then(finish, () => setCreating(false));
    } else {
      finish(result as T | void);
    }
  };

  const pick = (index: number) => {
    if (index === createIndex) create();
    else if (index >= 0 && index < flat.length) choose(flat[index]);
  };

  const actionsOf = (index: number) => (optionActions && index >= 0 && index < flat.length ? optionActions(flat[index]) : []);

  const openActions = (index: number) => {
    if (!actionsOf(index).length) return;
    actionsAnchor.current = document.getElementById(`${id}-option-${index}-actions`) ?? document.getElementById(`${id}-option-${index}`);
    acted.current = false;
    setActive(index);
    setActionsFor(index);
  };

  const closeActions = () => {
    setActionsFor(null);
    if (acted.current) close();
    acted.current = false;
    control.current?.focus();
  };

  const remove = (option: T) => {
    if (!props.multiple) return;
    props.onChange(props.value.filter((item) => getOptionValue(item) !== getOptionValue(option)));
    control.current?.focus();
  };

  const clear = () => {
    if (props.multiple) props.onChange([]);
    else props.onChange(null);
    setQuery(null);
    control.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const key = event.key;
    if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      if (!open) openList(key === "ArrowUp" ? "last" : "first");
      else setActive((current) => nextEnabled(current < 0 ? (key === "ArrowDown" ? -1 : 0) : current, key === "ArrowDown" ? 1 : -1));
    } else if ((key === "Home" || key === "End") && open && !typingSearch) {
      event.preventDefault();
      setActive(key === "Home" ? firstEnabled() : lastEnabled());
    } else if (key === "Enter" || (key === " " && !typingSearch)) {
      if (open && active >= 0) {
        event.preventDefault();
        pick(active);
      } else if (!open && !typingSearch) {
        event.preventDefault();
        openList();
      }
    } else if (
      key === "ArrowRight" &&
      open &&
      active >= 0 &&
      actionsOf(active).length > 0 &&
      (!typingSearch || (event.target as HTMLInputElement).selectionStart === (event.target as HTMLInputElement).value.length)
    ) {
      event.preventDefault();
      openActions(active);
    } else if (key === "Escape") {
      if (open) {
        event.preventDefault();
        event.stopPropagation();
        close();
      }
    } else if (key === "Tab") {
      if (open) close();
    } else if (key === "Backspace" && props.multiple && typingSearch && !text && props.value.length) {
      remove(props.value[props.value.length - 1]);
    } else if (!typingSearch && key.length === 1 && /\S/.test(key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const wanted = normalize(key);
      const start = active < 0 ? -1 : active;
      for (let step = 1; step <= flat.length; step += 1) {
        const index = (start + step) % flat.length;
        if (enabled(index) && normalize(getOptionLabel(flat[index])).startsWith(wanted)) {
          if (!open) setOpen(true);
          setActive(index);
          break;
        }
      }
    }
  };

  const singleLabel = !props.multiple && props.value !== null ? getOptionLabel(props.value) : "";
  const shownChips = props.multiple ? (props.maxChips !== undefined ? props.value.slice(0, props.maxChips) : props.value) : [];
  const hiddenCount = props.multiple ? props.value.length - shownChips.length : 0;
  const activeId = open && active >= 0 ? `${id}-option-${active}` : undefined;

  const chips = props.multiple && (shownChips.length > 0 || hiddenCount > 0) && (
    <>
      {shownChips.map((option) => (
        <Chip
          key={getOptionValue(option)}
          variant="input"
          disabled={disabled}
          tabIndex={-1}
          onRemove={() => remove(option)}
          removeLabel={`Remover ${getOptionLabel(option)}`}
          className={style.chip}
        >
          {getOptionLabel(option)}
        </Chip>
      ))}
      {hiddenCount > 0 && <span className={style.more}>+{hiddenCount}</span>}
    </>
  );

  const renderOption = (option: T, index: number) => {
    const selected = selectedKeys.has(getOptionValue(option));
    const off = Boolean(isOptionDisabled?.(option));
    const description = getOptionDescription?.(option);
    const actions = optionActions ? optionActions(option) : [];
    return (
      <div
        key={`${getOptionValue(option)}-${index}`}
        id={`${id}-option-${index}`}
        role="option"
        aria-selected={selected}
        aria-disabled={off || undefined}
        aria-describedby={actions.length ? `${id}-actions-hint` : undefined}
        className={[style.option, index === active ? style.active : undefined, selected ? style.selected : undefined].filter(Boolean).join(" ")}
        onMouseDown={(event) => event.preventDefault()}
        onMouseMove={() => {
          if (!off && index !== active) setActive(index);
        }}
        onClick={() => choose(option)}
      >
        {props.multiple && <span aria-hidden="true" className={[style.box, selected ? style.boxOn : undefined].filter(Boolean).join(" ")} />}
        <span className={style.optionText}>
          <span className={style.optionLabel}>{getOptionLabel(option)}</span>
          {description && <span className={style.optionDescription}>{description}</span>}
        </span>
        {actions.length > 0 && (
          <span
            id={`${id}-option-${index}-actions`}
            aria-hidden="true"
            title={actionsLabel(option)}
            className={[style.optionActions, actionsFor === index ? style.optionActionsOpen : undefined].filter(Boolean).join(" ")}
            onMouseDown={(event) => event.preventDefault()}
            onClick={(event) => {
              event.stopPropagation();
              if (actionsFor === index) closeActions();
              else openActions(index);
            }}
          >
            <span className="material-symbols-rounded">more_vert</span>
          </span>
        )}
      </div>
    );
  };

  const actionOption = actionsFor !== null && actionsFor < flat.length ? flat[actionsFor] : null;

  const status = loading
    ? loadingText
    : tooShort
      ? (minQueryText ?? `Digite pelo menos ${minQueryLength} caracteres`)
      : flat.length === 0 && !canCreate
        ? noOptionsText
        : null;

  return (
    <>
      <Field
        id={id}
        label={label}
        required={required}
        disabled={disabled}
        error={error}
        supportingText={supportingText}
        leadingIcon={leadingIcon}
        placeholder={placeholder}
        floating={hasValue || open || Boolean(text) || (props.multiple && hasValue)}
        focused={open}
        density={density}
        style={inline}
        className={[className, style.select, props.multiple ? style.multiple : undefined].filter(Boolean).join(" ")}
        bodyClassName={props.multiple ? style.body : undefined}
        containerRef={(element) => {
          container.current = element;
        }}
        trailing={
          <span className={style.trailing}>
            {clearable && hasValue && !disabled && (
              <IconButton label={clearLabel} icon={symbol("close")} size="extra-small" tabIndex={-1} onClick={clear} />
            )}
            <span
              aria-hidden="true"
              className={`material-symbols-rounded ${style.arrow} ${open ? style.arrowOpen : ""}`}
              onMouseDown={(event) => {
                event.preventDefault();
                if (open) close();
                else {
                  control.current?.focus();
                  openList();
                }
              }}
            >
              arrow_drop_down
            </span>
          </span>
        }
      >
        {(fieldControl) =>
          typingSearch ? (
            <>
              {chips}
              <input
                {...(rest as HTMLAttributes<HTMLInputElement>)}
                {...fieldControl}
                ref={mergeRefs(ref as Ref<HTMLInputElement>, control as Ref<HTMLInputElement>)}
                role="combobox"
                aria-autocomplete="list"
                aria-expanded={open}
                aria-controls={open ? listboxId : undefined}
                aria-activedescendant={activeId}
                autoComplete="off"
                disabled={disabled}
                required={required && !hasValue}
                value={query ?? (open ? "" : singleLabel)}
                placeholder={hasValue && props.multiple ? "" : fieldControl.placeholder}
                className={[fieldControl.className, style.search].join(" ")}
                onChange={(event) => {
                  setQuery(event.target.value);
                  if (!open) setOpen(true);
                  setActive(0);
                }}
                onClick={() => openList()}
                onKeyDown={handleKeyDown}
                onBlur={(event) => {
                  if (!open) setQuery(null);
                  onBlur?.(event);
                }}
              />
            </>
          ) : (
            <>
              {chips}
              <div
                {...(rest as HTMLAttributes<HTMLDivElement>)}
                id={fieldControl.id}
                ref={mergeRefs(ref as Ref<HTMLDivElement>, control as Ref<HTMLDivElement>)}
                role="combobox"
                tabIndex={disabled ? -1 : 0}
                aria-labelledby={`${id}-label`}
                aria-describedby={fieldControl["aria-describedby"]}
                aria-invalid={fieldControl["aria-invalid"]}
                aria-required={required || undefined}
                aria-disabled={disabled || undefined}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={open ? listboxId : undefined}
                aria-activedescendant={activeId}
                className={[fieldControl.className, style.trigger].join(" ")}
                onClick={() => (open ? close() : openList())}
                onKeyDown={handleKeyDown}
                onBlur={onBlur}
              >
                {singleLabel || (!hasValue && placeholder ? <span className={style.placeholder}>{placeholder}</span> : null)}
              </div>
            </>
          )
        }
      </Field>
      {name && (props.multiple ? props.value.map((option) => <input key={getOptionValue(option)} type="hidden" name={name} value={getOptionValue(option)} />) : <input type="hidden" name={name} value={props.value === null ? "" : getOptionValue(props.value)} />)}
      {open && (
        <div
          ref={mergeRefs(popoverRef, listRef)}
          id={listboxId}
          role="listbox"
          aria-labelledby={`${id}-label`}
          aria-multiselectable={props.multiple || undefined}
          aria-busy={loading || undefined}
          className={`${popover.popover} ${style.listbox}`}
        >
          {loading && <LinearProgress label={loadingText} className={style.progress} />}
          {rows.map((row) =>
            row.kind === "group" ? (
              <div key={row.key} role="group" aria-labelledby={`${id}-group-${row.key}`} className={style.group}>
                <div id={`${id}-group-${row.key}`} role="presentation" className={style.groupLabel}>
                  {row.label}
                </div>
                {row.options.map(({ option, index }) => renderOption(option, index))}
              </div>
            ) : (
              renderOption(row.option, row.index)
            ),
          )}
          {canCreate && (
            <div
              id={`${id}-option-${createIndex}`}
              role="option"
              aria-selected={false}
              className={[style.option, style.create, createIndex === active ? style.active : undefined].filter(Boolean).join(" ")}
              onMouseDown={(event) => event.preventDefault()}
              onMouseMove={() => {
                if (createIndex !== active) setActive(createIndex);
              }}
              onClick={create}
            >
              <span aria-hidden="true" className={`material-symbols-rounded ${style.createIcon}`}>
                add
              </span>
              <span className={style.optionText}>
                <span className={style.optionLabel}>{formatCreateLabel(trimmed)}</span>
              </span>
            </div>
          )}
          {creating && <LinearProgress label={loadingText} className={style.progress} />}
          {status && (
            <div role="status" className={style.status}>
              {status}
            </div>
          )}
        </div>
      )}
      {open && optionActions && (
        <span id={`${id}-actions-hint`} hidden>
          {optionActionsHint}
        </span>
      )}
      {open && actionOption !== null && (
        <Menu
          ref={actionsMenu}
          open
          anchor={actionsAnchor}
          placement="bottom-end"
          label={actionsLabel(actionOption)}
          onClose={closeActions}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              closeActions();
            } else if (event.key === "Tab") {
              acted.current = true;
            }
          }}
        >
          {optionActions!(actionOption).map((action) => (
            <MenuItem
              key={action.label}
              icon={action.icon}
              destructive={action.destructive}
              disabled={action.disabled}
              onSelect={() => {
                acted.current = true;
                action.onSelect(actionOption);
              }}
            >
              {action.label}
            </MenuItem>
          ))}
        </Menu>
      )}
    </>
  );
}

export const Select = forwardRef(SelectInner) as {
  <T>(props: MultipleSelectProps<T> & { ref?: Ref<HTMLElement> }): ReactElement;
  <T>(props: SingleSelectProps<T> & { ref?: Ref<HTMLElement> }): ReactElement;
};
