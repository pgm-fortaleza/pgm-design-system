import {
  forwardRef,
  type ChangeEvent,
  type FieldsetHTMLAttributes,
  type FocusEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { useStableId } from "../internal/useStableId";
import style from "./RadioGroup.module.css";

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: ReactNode;
  error?: boolean;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(props, ref) {
  const { id: idProp, label, error = false, disabled, className, style: inline, ...rest } = props;
  const id = useStableId(idProp);

  return (
    <label
      htmlFor={id}
      style={inline}
      className={[style.root, error ? style.error : undefined, disabled ? style.disabled : undefined, className].filter(Boolean).join(" ")}
    >
      <span className={style.control}>
        <input {...rest} ref={ref} id={id} type="radio" disabled={disabled} className={style.input} />
      </span>
      {label && <span className={style.label}>{label}</span>}
    </label>
  );
});

export interface RadioOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps
  extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "onBlur" | "defaultValue" | "name"> {
  label: ReactNode;
  name: string;
  options: ReadonlyArray<RadioOption>;
  value?: string;
  defaultValue?: string;
  onChange?(event: ChangeEvent<HTMLInputElement>): void;
  onValueChange?(value: string): void;
  onBlur?(event: FocusEvent<HTMLInputElement>): void;
  orientation?: "vertical" | "horizontal";
  required?: boolean;
  error?: boolean | string;
  supportingText?: ReactNode;
}

export const RadioGroup = forwardRef<HTMLInputElement, RadioGroupProps>(function RadioGroup(props, ref) {
  const {
    id: idProp,
    label,
    name,
    options,
    value,
    defaultValue,
    onChange,
    onValueChange,
    onBlur,
    orientation = "vertical",
    disabled,
    required,
    error,
    supportingText,
    className,
    ...rest
  } = props;
  const id = useStableId(idProp);
  const message = typeof error === "string" && error ? error : supportingText;
  const supportingId = message ? `${id}-supporting` : undefined;
  const invalid = Boolean(error);

  return (
    <fieldset
      {...rest}
      id={id}
      disabled={disabled}
      aria-describedby={supportingId}
      aria-invalid={invalid || undefined}
      className={[style.group, invalid ? style.groupError : undefined, className].filter(Boolean).join(" ")}
    >
      <legend className={style.legend}>
        {label}
        {required && <span aria-hidden="true">{" *"}</span>}
      </legend>
      <div className={[style.options, orientation === "horizontal" ? style.horizontal : undefined].filter(Boolean).join(" ")}>
        {options.map((option) => (
          <Radio
            key={option.value}
            ref={ref}
            id={`${id}-${option.value}`}
            name={name}
            value={option.value}
            label={option.label}
            disabled={disabled || option.disabled}
            required={required}
            error={invalid}
            checked={value !== undefined ? value === option.value : undefined}
            defaultChecked={value === undefined && defaultValue !== undefined ? defaultValue === option.value : undefined}
            onChange={(event) => {
              onChange?.(event);
              if (event.target.checked) onValueChange?.(option.value);
            }}
            onBlur={onBlur}
          />
        ))}
      </div>
      {message && (
        <div id={supportingId} className={style.supporting}>
          {message}
        </div>
      )}
    </fieldset>
  );
});
