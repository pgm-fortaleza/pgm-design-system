import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ForwardedRef,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefObject,
} from "react";
import { IconButton } from "../IconButton";
import { LinearProgress } from "../Progress";
import { mergeRefs } from "../internal/mergeRefs";
import popover from "../internal/popover.module.css";
import { usePopover } from "../internal/usePopover";
import { useStableId } from "../internal/useStableId";
import style from "./Search.module.css";

export type SearchSize = "medium" | "small";

export interface SearchSuggestion {
  key: string | number;
  label: ReactNode;
  supportingText?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  disabled?: boolean;
}

type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange" | "onSubmit" | "size" | "prefix" | "type" | "role"
> & { [key: `data-${string}`]: string | undefined };

export interface SearchProps<T extends SearchSuggestion = SearchSuggestion>
  extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "onSubmit" | "role"> {
  label: string;
  value: string;
  onChange(value: string): void;
  onSubmit?(value: string): void;
  suggestions?: ReadonlyArray<T>;
  onSuggestionSelect?(suggestion: T): void;
  placeholder?: string;
  name?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  loading?: boolean;
  loadingText?: string;
  emptyText?: ReactNode;
  suggestionsLabel?: string;
  supportingText?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  clearLabel?: string;
  size?: SearchSize;
  fullWidth?: boolean;
  inputProps?: InputProps;
}

const searchIcon = <span className="material-symbols-rounded">search</span>;

function SearchInner<T extends SearchSuggestion>(props: SearchProps<T>, forwardedRef: ForwardedRef<HTMLInputElement>) {
  const {
    label,
    value,
    onChange,
    onSubmit,
    suggestions,
    onSuggestionSelect,
    placeholder,
    name,
    disabled = false,
    autoFocus,
    loading = false,
    loadingText = "Buscando…",
    emptyText,
    suggestionsLabel = "Sugestões",
    supportingText,
    leading = searchIcon,
    trailing,
    clearLabel = "Limpar busca",
    size = "medium",
    fullWidth = false,
    inputProps,
    id: idProp,
    className,
    onBlur,
    ...rest
  } = props;
  const id = useStableId(idProp);
  const bar = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const setInputRef = useMemo(() => mergeRefs(input, forwardedRef), [forwardedRef]);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [active, setActive] = useState(-1);
  const list = suggestions ?? [];
  const enabled = list.map((item, index) => (item.disabled ? -1 : index)).filter((index) => index >= 0);
  const showEmpty = Boolean(emptyText) && !loading && value.trim() !== "" && suggestions !== undefined && list.length === 0;
  const hasPanel = suggestions !== undefined && (list.length > 0 || loading || showEmpty);
  const open = focused && !dismissed && !disabled && hasPanel;
  const listId = `${id}-list`;
  const helperId = `${id}-helper`;
  const optionId = (index: number) => `${id}-option-${index}`;

  useEffect(() => setActive(-1), [suggestions]);

  const close = () => {
    setDismissed(true);
    setActive(-1);
  };

  const choose = (item: T) => {
    if (item.disabled) return;
    onSuggestionSelect?.(item);
    close();
  };

  const move = (step: 1 | -1) => {
    if (!enabled.length) return;
    const position = enabled.indexOf(active);
    const next = position === -1 ? (step === 1 ? 0 : enabled.length - 1) : (position + step + enabled.length) % enabled.length;
    setActive(enabled[next]);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    inputProps?.onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setDismissed(false);
        return;
      }
      move(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter") {
      if (event.nativeEvent.isComposing) return;
      event.preventDefault();
      if (open && active >= 0 && list[active]) choose(list[active]);
      else {
        onSubmit?.(value);
        close();
      }
    } else if (event.key === "Escape") {
      if (open) {
        event.preventDefault();
        event.stopPropagation();
        close();
      } else if (value) {
        event.preventDefault();
        event.stopPropagation();
        onChange("");
      }
    } else if (event.key === "Tab") {
      close();
    }
  };

  return (
    <div
      {...rest}
      role="search"
      className={[
        style.search,
        size === "small" ? style.small : undefined,
        fullWidth ? style.fullWidth : undefined,
        disabled ? style.disabled : undefined,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onBlur={(event) => {
        onBlur?.(event);
        if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
        setFocused(false);
        setActive(-1);
      }}
    >
      <div ref={bar} className={[style.bar, open ? style.open : undefined].filter(Boolean).join(" ")} onClick={() => input.current?.focus()}>
        {leading && (
          <span className={style.leading} aria-hidden="true">
            {leading}
          </span>
        )}
        <input
          {...inputProps}
          ref={setInputRef}
          id={id}
          type="search"
          role="combobox"
          name={name}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          autoComplete="off"
          enterKeyHint="search"
          aria-label={label}
          aria-autocomplete={suggestions !== undefined ? "list" : undefined}
          aria-expanded={suggestions !== undefined ? open : undefined}
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
          aria-describedby={[inputProps?.["aria-describedby"], supportingText ? helperId : undefined].filter(Boolean).join(" ") || undefined}
          className={[style.input, inputProps?.className].filter(Boolean).join(" ")}
          onChange={(event) => {
            setDismissed(false);
            onChange(event.target.value);
          }}
          onFocus={(event) => {
            inputProps?.onFocus?.(event);
            setFocused(true);
            setDismissed(false);
          }}
          onKeyDown={handleKeyDown}
        />
        {value && !disabled && (
          <IconButton
            size="small"
            label={clearLabel}
            icon={<span className="material-symbols-rounded">close</span>}
            onClick={(event) => {
              event.stopPropagation();
              onChange("");
              setDismissed(false);
              input.current?.focus();
            }}
          />
        )}
        {trailing && (
          <span className={style.trailing} onClick={(event) => event.stopPropagation()}>
            {trailing}
          </span>
        )}
      </div>
      {open && (
        <Panel anchor={bar} onOutside={close}>
          {loading && <LinearProgress className={style.progress} label={loadingText} />}
          {list.length > 0 && (
            <ul id={listId} role="listbox" aria-label={suggestionsLabel} className={style.listbox}>
              {list.map((item, index) => (
                <li
                  key={item.key}
                  id={optionId(index)}
                  role="option"
                  aria-selected={index === active}
                  aria-disabled={item.disabled || undefined}
                  className={[style.option, index === active ? style.active : undefined].filter(Boolean).join(" ")}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseMove={() => !item.disabled && index !== active && setActive(index)}
                  onClick={() => choose(item)}
                >
                  {item.leading && <span className={style.optionLeading}>{item.leading}</span>}
                  <span className={style.optionText}>
                    <span className={style.optionLabel}>{item.label}</span>
                    {item.supportingText && <span className={style.optionSupporting}>{item.supportingText}</span>}
                  </span>
                  {item.trailing && <span className={style.optionTrailing}>{item.trailing}</span>}
                </li>
              ))}
            </ul>
          )}
          {loading && list.length === 0 && (
            <div className={style.status} role="status">
              {loadingText}
            </div>
          )}
          {showEmpty && (
            <div className={style.status} role="status">
              {emptyText}
            </div>
          )}
        </Panel>
      )}
      {supportingText && (
        <div id={helperId} className={style.helper}>
          {supportingText}
        </div>
      )}
    </div>
  );
}

function Panel({ anchor, onOutside, children }: { anchor: RefObject<HTMLDivElement>; onOutside(): void; children: ReactNode }) {
  const { ref } = usePopover<HTMLDivElement>({ open: true, anchor, onOutside, offset: 0, matchWidth: "exact" });
  return (
    <div ref={ref} className={`${popover.popover} ${style.panel}`} onMouseDown={(event) => event.preventDefault()}>
      {children}
    </div>
  );
}

export const Search = forwardRef(SearchInner) as <T extends SearchSuggestion = SearchSuggestion>(
  props: SearchProps<T> & { ref?: Ref<HTMLInputElement> },
) => ReactElement | null;
