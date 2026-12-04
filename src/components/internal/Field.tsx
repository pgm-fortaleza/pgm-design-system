import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import style from "./Field.module.css";

export interface FieldControlProps {
  id: string;
  className: string;
  placeholder: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
}

export interface FieldProps {
  id: string;
  label: ReactNode;
  required?: boolean;
  disabled?: boolean;
  error?: boolean | string;
  supportingText?: ReactNode;
  leadingIcon?: string;
  trailingIcon?: string;
  trailing?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  placeholder?: string;
  multiline?: boolean;
  floating?: boolean;
  focused?: boolean;
  counter?: ReactNode;
  density?: 0 | -1 | -2;
  className?: string;
  style?: CSSProperties;
  containerClassName?: string;
  bodyClassName?: string;
  containerRef?: (element: HTMLDivElement | null) => void;
  children(control: FieldControlProps): ReactNode;
}

export function Field(props: FieldProps) {
  const {
    id,
    label,
    required = false,
    disabled = false,
    error = false,
    supportingText,
    leadingIcon,
    trailingIcon,
    trailing,
    prefix,
    suffix,
    placeholder,
    multiline = false,
    floating = false,
    focused = false,
    counter,
    density,
    className,
    style: inline,
    containerClassName,
    bodyClassName,
    containerRef,
    children,
  } = props;
  const container = useRef<HTMLDivElement | null>(null);
  const message = typeof error === "string" && error ? error : supportingText;
  const supportingId = message || counter !== undefined ? `${id}-supporting` : undefined;
  const invalid = Boolean(error);
  const errorIcon = invalid && !trailingIcon && !trailing;

  const focusControl = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (disabled || target.closest("input, textarea, button, a, [role='combobox'], [tabindex]")) return;
    event.preventDefault();
    container.current?.querySelector<HTMLElement>(`.${style.control}`)?.focus();
  };

  return (
    <div
      data-pgm-density={density}
      style={inline}
      className={[
        style.field,
        invalid ? style.error : undefined,
        disabled ? style.disabled : undefined,
        multiline ? style.multiline : undefined,
        floating ? style.floating : undefined,
        focused ? style.focused : undefined,
        leadingIcon ? style.withLeading : undefined,
        trailingIcon || trailing || errorIcon ? style.withTrailing : undefined,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        ref={(element) => {
          container.current = element;
          containerRef?.(element);
        }}
        className={[style.container, containerClassName].filter(Boolean).join(" ")}
        onMouseDown={focusControl}
      >
        {leadingIcon && (
          <span aria-hidden="true" className={`material-symbols-rounded ${style.icon}`}>
            {leadingIcon}
          </span>
        )}
        <div className={[style.body, bodyClassName].filter(Boolean).join(" ")}>
          {prefix && <span className={style.affix}>{prefix}</span>}
          {children({
            id,
            className: style.control,
            placeholder: placeholder || " ",
            "aria-describedby": supportingId,
            "aria-invalid": invalid || undefined,
          })}
          {suffix && <span className={style.affix}>{suffix}</span>}
        </div>
        {trailing}
        {(trailingIcon || errorIcon) && (
          <span aria-hidden="true" className={`material-symbols-rounded ${style.icon} ${errorIcon ? style.errorIcon : ""}`}>
            {trailingIcon ?? "error"}
          </span>
        )}
        <label id={`${id}-label`} htmlFor={id} className={style.label}>
          {label}
          {required && (
            <span aria-hidden="true" className={style.required}>
              {" *"}
            </span>
          )}
        </label>
        <fieldset aria-hidden="true" className={style.outline}>
          <legend className={style.legend}>
            <span>
              {label}
              {required ? " *" : ""}
            </span>
          </legend>
        </fieldset>
      </div>
      {supportingId && (
        <div id={supportingId} className={style.supporting}>
          <span>{message}</span>
          {counter !== undefined && <span className={style.counter}>{counter}</span>}
        </div>
      )}
    </div>
  );
}
