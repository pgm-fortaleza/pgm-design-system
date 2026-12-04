import { forwardRef, useLayoutEffect, useRef, type InputHTMLAttributes, type ReactNode } from "react";
import { mergeRefs } from "../internal/mergeRefs";
import { useStableId } from "../internal/useStableId";
import style from "./Checkbox.module.css";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: ReactNode;
  indeterminate?: boolean;
  error?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(props, ref) {
  const { id: idProp, label, indeterminate = false, error = false, disabled, className, style: inline, ...rest } = props;
  const id = useStableId(idProp);
  const inner = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label
      htmlFor={id}
      style={inline}
      className={[style.root, error ? style.error : undefined, disabled ? style.disabled : undefined, className].filter(Boolean).join(" ")}
    >
      <span className={style.control}>
        <input
          {...rest}
          ref={mergeRefs(ref, inner)}
          id={id}
          type="checkbox"
          disabled={disabled}
          aria-invalid={error || undefined}
          className={style.input}
        />
        <svg className={style.mark} viewBox="0 0 18 18" aria-hidden="true" focusable="false">
          <path className={style.check} d="M7.1 12.6 3.5 9l1.3-1.3 2.3 2.3 6.1-6.1 1.3 1.3Z" />
          <rect className={style.dash} x="4" y="8" width="10" height="2" />
        </svg>
      </span>
      {label && <span className={style.label}>{label}</span>}
    </label>
  );
});
