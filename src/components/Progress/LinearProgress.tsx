import { forwardRef, type CSSProperties, type HTMLAttributes } from "react";
import { clamp } from "./clamp";
import style from "./Progress.module.css";

export interface LinearProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "role" | "children"> {
  value?: number;
  label?: string;
}

export const LinearProgress = forwardRef<HTMLDivElement, LinearProgressProps>(function LinearProgress(props, ref) {
  const { value, label, className, style: inline, ...rest } = props;
  const determinate = typeof value === "number";
  const current = determinate ? clamp(value) : undefined;

  return (
    <div
      aria-label={label}
      {...rest}
      ref={ref}
      role="progressbar"
      aria-valuemin={determinate ? 0 : undefined}
      aria-valuemax={determinate ? 100 : undefined}
      aria-valuenow={current}
      className={[style.linear, determinate ? style.determinate : style.indeterminate, className].filter(Boolean).join(" ")}
      style={{ ...inline, ...(determinate ? { "--_value": `${current}%`, "--_track-start": current! > 0 ? `calc(${current}% + 4px)` : "0px" } : {}) } as CSSProperties}
    >
      {determinate ? (
        <>
          {current! > 0 && <span className={style.bar} />}
          {current! < 100 && <span className={style.track} />}
          {current! < 100 && <span className={style.stop} />}
        </>
      ) : (
        <>
          <span className={style.track} />
          <span className={`${style.bar} ${style.primaryBar}`} />
          <span className={`${style.bar} ${style.secondaryBar}`} />
        </>
      )}
    </div>
  );
});
