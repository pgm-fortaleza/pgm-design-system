import {
  forwardRef,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { Field, type FieldControlProps } from "../internal/Field";
import { mergeRefs } from "../internal/mergeRefs";
import { useStableId } from "../internal/useStableId";

type NativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix" | "onChange" | "children">;

export type TextFieldControlProps = Omit<NativeProps, keyof FieldControlProps> &
  FieldControlProps & {
    ref: Ref<HTMLInputElement>;
    onChange(event: ChangeEvent<HTMLInputElement>): void;
  };

export interface TextFieldProps extends NativeProps {
  label: ReactNode;
  supportingText?: ReactNode;
  error?: boolean | string;
  leadingIcon?: string;
  trailingIcon?: string;
  trailing?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  multiline?: boolean;
  rows?: number;
  maxRows?: number;
  density?: 0 | -1 | -2;
  onChange?(event: ChangeEvent<HTMLInputElement & HTMLTextAreaElement>): void;
  renderInput?(props: TextFieldControlProps): ReactNode;
}

const ALWAYS_FLOATING = new Set(["date", "time", "datetime-local", "month", "week"]);

export const TextField = forwardRef<HTMLInputElement | HTMLTextAreaElement, TextFieldProps>(function TextField(props, ref) {
  const {
    id: idProp,
    label,
    supportingText,
    error,
    leadingIcon,
    trailingIcon,
    trailing,
    prefix,
    suffix,
    multiline = false,
    rows = 3,
    maxRows,
    density,
    className,
    style: inline,
    placeholder,
    maxLength,
    value,
    defaultValue,
    onChange,
    disabled,
    required,
    type = "text",
    renderInput,
    ...rest
  } = props;
  const id = useStableId(idProp);
  const inner = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const [typed, setTyped] = useState(() => String(value ?? defaultValue ?? "").length);
  const length = value !== undefined ? String(value).length : typed;

  const resize = useCallback(() => {
    const element = inner.current;
    if (!multiline || !element) return;
    const lineHeight = parseFloat(getComputedStyle(element).lineHeight) || 24;
    element.style.height = "auto";
    const limit = maxRows ? maxRows * lineHeight : Infinity;
    const next = Math.min(Math.max(element.scrollHeight, rows * lineHeight), limit);
    element.style.height = `${next}px`;
    element.style.overflowY = element.scrollHeight > limit ? "auto" : "hidden";
  }, [multiline, maxRows, rows]);

  useLayoutEffect(() => {
    resize();
    if (value === undefined && inner.current) setTyped(inner.current.value.length);
  }, [resize, value]);

  const handleChange = (event: ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => {
    setTyped(event.target.value.length);
    resize();
    onChange?.(event);
  };

  const counter = maxLength !== undefined ? `${length}/${maxLength}` : undefined;

  return (
    <Field
      id={id}
      label={label}
      required={required}
      disabled={disabled}
      error={error}
      supportingText={supportingText}
      leadingIcon={leadingIcon}
      trailingIcon={trailingIcon}
      trailing={trailing}
      prefix={prefix}
      suffix={suffix}
      placeholder={placeholder}
      multiline={multiline}
      floating={ALWAYS_FLOATING.has(type)}
      counter={counter}
      density={density}
      className={className}
      style={inline}
    >
      {(control) => {
        const shared = {
          ...rest,
          ...control,
          ref: mergeRefs<HTMLInputElement & HTMLTextAreaElement>(ref as Ref<HTMLInputElement & HTMLTextAreaElement>, inner),
          value,
          defaultValue,
          maxLength,
          disabled,
          required,
          onChange: handleChange,
        };
        if (multiline) return <textarea {...(shared as InputHTMLAttributes<HTMLTextAreaElement> & { ref: Ref<HTMLTextAreaElement> })} rows={rows} />;
        if (renderInput) return renderInput({ ...shared, type } as TextFieldControlProps);
        return <input {...shared} type={type} />;
      }}
    </Field>
  );
});
