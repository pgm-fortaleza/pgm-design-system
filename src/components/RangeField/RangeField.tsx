import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FieldsetHTMLAttributes,
  type FocusEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { TextField } from "../TextField";
import { useStableId } from "../internal/useStableId";
import style from "./RangeField.module.css";

export type RangeFieldFormat = "currency" | "number" | "integer";

export interface NumberRange {
  from: number | null;
  to: number | null;
}

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "size" | "prefix">;

export interface RangeFieldProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue" | "onBlur"> {
  label: string;
  value: NumberRange;
  onChange(value: NumberRange): void;
  format?: RangeFieldFormat;
  decimals?: number;
  fromLabel?: string;
  toLabel?: string;
  fromPlaceholder?: string;
  toPlaceholder?: string;
  min?: number;
  max?: number;
  required?: boolean;
  error?: boolean | string;
  supportingText?: ReactNode;
  invalidText?: string;
  outOfBoundsText?: string;
  density?: 0 | -1 | -2;
  fromInputProps?: InputProps & { [key: `data-${string}`]: string | undefined };
  toInputProps?: InputProps & { [key: `data-${string}`]: string | undefined };
  onBlur?(event: FocusEvent<HTMLInputElement>): void;
}

const LOCALE = "pt-BR";

function display(value: number | null, format: RangeFieldFormat, decimals: number) {
  if (value === null || !Number.isFinite(value)) return "";
  const fraction = format === "integer" ? 0 : format === "currency" ? 2 : decimals;
  return new Intl.NumberFormat(LOCALE, {
    minimumFractionDigits: format === "number" ? 0 : fraction,
    maximumFractionDigits: fraction,
  }).format(value);
}

function sanitize(text: string, format: RangeFieldFormat, decimals: number) {
  if (format === "currency") {
    const digits = text.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
    return digits ? display(Number(digits) / 100, "currency", 2) : "";
  }
  if (format === "integer") {
    const digits = text.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15);
    return digits ? display(Number(digits), "integer", 0) : "";
  }
  const cleaned = text.replace(/[^\d,]/g, "");
  const [whole, ...rest] = cleaned.split(",");
  const integer = whole.replace(/^0+(?=\d)/, "").slice(0, 15);
  const grouped = integer ? new Intl.NumberFormat(LOCALE).format(Number(integer)) : rest.length ? "0" : "";
  if (!rest.length || decimals === 0) return grouped;
  return `${grouped},${rest.join("").slice(0, decimals)}`;
}

function parse(text: string, format: RangeFieldFormat) {
  if (!text) return null;
  const normalized = text.replace(/\./g, "").replace(",", ".");
  const number = Number(normalized);
  if (!Number.isFinite(number)) return null;
  return format === "integer" ? Math.trunc(number) : number;
}

export const RangeField = forwardRef<HTMLInputElement, RangeFieldProps>(function RangeField(props, ref) {
  const {
    id: idProp,
    label,
    value,
    onChange,
    format = "number",
    decimals = 2,
    fromLabel = `${label} de`,
    toLabel = "até",
    fromPlaceholder,
    toPlaceholder,
    min,
    max,
    required,
    disabled,
    error,
    supportingText,
    invalidText = "O valor inicial é maior que o final",
    outOfBoundsText,
    density,
    fromInputProps,
    toInputProps,
    onBlur,
    className,
    style: inline,
    ...rest
  } = props;
  const id = useStableId(idProp);
  const last = useRef(value);
  const [fromText, setFromText] = useState(() => display(value.from, format, decimals));
  const [toText, setToText] = useState(() => display(value.to, format, decimals));

  useEffect(() => {
    if (value.from === last.current.from && value.to === last.current.to) return;
    last.current = value;
    setFromText(display(value.from, format, decimals));
    setToText(display(value.to, format, decimals));
  }, [value.from, value.to, format, decimals]);

  const emit = (next: NumberRange) => {
    if (next.from === last.current.from && next.to === last.current.to) return;
    last.current = next;
    onChange(next);
  };

  const change = (side: "from" | "to") => (event: ChangeEvent<HTMLInputElement>) => {
    const text = sanitize(event.target.value, format, decimals);
    if (side === "from") setFromText(text);
    else setToText(text);
    emit({ ...last.current, [side]: parse(text, format) });
  };

  const blur = (side: "from" | "to") => (event: FocusEvent<HTMLInputElement>) => {
    const current = last.current[side];
    const text = display(current, format, decimals);
    if (side === "from") setFromText(text);
    else setToText(text);
    (side === "from" ? fromInputProps : toInputProps)?.onBlur?.(event);
    onBlur?.(event);
  };

  const inverted = value.from !== null && value.to !== null && value.from > value.to;
  const outside = (number: number | null) =>
    number !== null && ((min !== undefined && number < min) || (max !== undefined && number > max));
  const outOfBounds = outside(value.from) || outside(value.to);
  const boundsText =
    outOfBoundsText ??
    (min !== undefined && max !== undefined
      ? `Use valores entre ${display(min, format, decimals)} e ${display(max, format, decimals)}`
      : min !== undefined
        ? `Use valores a partir de ${display(min, format, decimals)}`
        : `Use valores até ${display(max ?? 0, format, decimals)}`);
  const message = typeof error === "string" && error ? error : inverted ? invalidText : outOfBounds ? boundsText : undefined;
  const invalid = Boolean(error) || inverted || outOfBounds;
  const helper = message ?? supportingText;
  const prefix = format === "currency" ? "R$" : undefined;
  const placeholderFor = (given: string | undefined) => given ?? (format === "currency" ? "0,00" : undefined);

  return (
    <fieldset
      {...rest}
      id={id}
      disabled={disabled}
      aria-describedby={helper ? `${id}-helper` : undefined}
      aria-invalid={invalid || undefined}
      className={[style.range, invalid ? style.invalid : undefined, className].filter(Boolean).join(" ")}
      style={inline}
    >
      <legend className={style.legend}>{label}</legend>
      <div className={style.fields}>
        <TextField
          {...fromInputProps}
          ref={ref}
          id={`${id}-from`}
          label={fromLabel}
          inputMode={format === "integer" ? "numeric" : "decimal"}
          autoComplete="off"
          prefix={prefix}
          placeholder={placeholderFor(fromPlaceholder)}
          value={fromText}
          required={required}
          disabled={disabled}
          density={density}
          error={invalid}
          className={style.field}
          onChange={change("from")}
          onBlur={blur("from")}
        />
        <TextField
          {...toInputProps}
          id={`${id}-to`}
          label={toLabel}
          inputMode={format === "integer" ? "numeric" : "decimal"}
          autoComplete="off"
          prefix={prefix}
          placeholder={placeholderFor(toPlaceholder)}
          value={toText}
          required={required}
          disabled={disabled}
          density={density}
          error={invalid}
          className={style.field}
          onChange={change("to")}
          onBlur={blur("to")}
        />
      </div>
      {helper && (
        <div id={`${id}-helper`} className={style.helper} role={message ? "alert" : undefined}>
          {helper}
        </div>
      )}
    </fieldset>
  );
});
