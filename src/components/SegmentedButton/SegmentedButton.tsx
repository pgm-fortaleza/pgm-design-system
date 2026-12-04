import { forwardRef, useMemo, useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { mergeRefs } from "../internal/mergeRefs";
import { moveFocus } from "../internal/focus";
import style from "./SegmentedButton.module.css";

export interface SegmentedButtonOption {
  value: string;
  label?: ReactNode;
  icon?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

interface Common extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "children" | "defaultValue"> {
  options: ReadonlyArray<SegmentedButtonOption>;
  label: string;
  density?: 0 | -1 | -2;
  disabled?: boolean;
}

export interface SingleSegmentedButtonProps extends Common {
  multiple?: false;
  value: string | null;
  onChange(value: string): void;
}

export interface MultipleSegmentedButtonProps extends Common {
  multiple: true;
  value: ReadonlyArray<string>;
  onChange(value: string[]): void;
}

export type SegmentedButtonProps = SingleSegmentedButtonProps | MultipleSegmentedButtonProps;

export const SegmentedButton = forwardRef<HTMLDivElement, SegmentedButtonProps>(function SegmentedButton(props, ref) {
  const { options, label, density, disabled = false, className, multiple: _multiple, value: _value, onChange: _onChange, onKeyDown, ...rest } = props;
  const groupRef = useRef<HTMLDivElement>(null);
  const setRef = useMemo(() => mergeRefs(groupRef, ref), [ref]);
  const selectedValues = props.multiple ? props.value : props.value === null ? [] : [props.value];
  const isSelected = (value: string) => selectedValues.includes(value);
  const focusable = props.multiple ? undefined : (options.find((option) => isSelected(option.value) && !option.disabled) ?? options.find((option) => !option.disabled))?.value;

  const choose = (option: SegmentedButtonOption) => {
    if (disabled || option.disabled) return;
    if (props.multiple) {
      const next = isSelected(option.value)
        ? props.value.filter((value) => value !== option.value)
        : options.filter((item) => item.value === option.value || props.value.includes(item.value)).map((item) => item.value);
      props.onChange(next);
    } else if (!isSelected(option.value)) {
      props.onChange(option.value);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (props.multiple) return;
    const buttons = Array.from(groupRef.current?.querySelectorAll<HTMLElement>('[role="radio"]:not([aria-disabled="true"])') ?? []);
    const next = moveFocus(buttons, document.activeElement, event.key);
    if (next) {
      event.preventDefault();
      const option = options.find((item) => item.value === next.dataset.value);
      if (option) choose(option);
    }
  };

  return (
    <div
      {...rest}
      ref={setRef}
      role={props.multiple ? "group" : "radiogroup"}
      aria-label={label}
      aria-disabled={disabled || undefined}
      data-pgm-density={density}
      className={[style.group, className].filter(Boolean).join(" ")}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) handleKeyDown(event);
      }}
    >
      {options.map((option) => {
        const selected = isSelected(option.value);
        const off = disabled || option.disabled;
        const leading = selected ? "check" : option.icon;
        return (
          <button
            key={option.value}
            type="button"
            data-value={option.value}
            role={props.multiple ? undefined : "radio"}
            aria-checked={props.multiple ? undefined : selected}
            aria-pressed={props.multiple ? selected : undefined}
            aria-label={option.ariaLabel}
            aria-disabled={off || undefined}
            tabIndex={props.multiple ? undefined : option.value === focusable ? 0 : -1}
            className={[style.segment, selected ? style.selected : undefined].filter(Boolean).join(" ")}
            onClick={() => choose(option)}
          >
            {leading && (
              <span aria-hidden="true" className={`material-symbols-rounded ${style.icon}`}>
                {leading}
              </span>
            )}
            {option.label && <span className={style.label}>{option.label}</span>}
          </button>
        );
      })}
    </div>
  );
});
