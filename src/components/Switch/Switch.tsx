import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { useStableId } from "../internal/useStableId";
import style from "./Switch.module.css";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "role"> {
  label?: ReactNode;
  icons?: boolean;
  labelPlacement?: "start" | "end";
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(props, ref) {
  const { id: idProp, label, icons = false, labelPlacement = "end", disabled, className, style: inline, ...rest } = props;
  const id = useStableId(idProp);

  return (
    <label
      htmlFor={id}
      style={inline}
      className={[
        style.root,
        icons ? style.withIcons : undefined,
        labelPlacement === "start" ? style.labelStart : undefined,
        disabled ? style.disabled : undefined,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className={style.track}>
        <input {...rest} ref={ref} id={id} type="checkbox" role="switch" disabled={disabled} className={style.input} />
        <span className={style.handle} aria-hidden="true">
          {icons && (
            <>
              <span className={`material-symbols-rounded ${style.icon} ${style.on}`}>check</span>
              <span className={`material-symbols-rounded ${style.icon} ${style.off}`}>close</span>
            </>
          )}
        </span>
      </span>
      {label && <span className={style.label}>{label}</span>}
    </label>
  );
});
