import { forwardRef, type CSSProperties, type HTMLAttributes } from "react";
import { clamp } from "./clamp";
import style from "./Progress.module.css";

export interface CircularProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "role" | "children"> {
  value?: number;
  label?: string;
  size?: number;
}

const THICKNESS = 4;
const GAP = 4;

export const CircularProgress = forwardRef<HTMLDivElement, CircularProgressProps>(function CircularProgress(props, ref) {
  const { value, label, size = 40, className, style: inline, ...rest } = props;
  const determinate = typeof value === "number";
  const current = determinate ? clamp(value) : undefined;
  const radius = (size - THICKNESS) / 2;
  const unit = 100 / (2 * Math.PI * radius);
  const cap = THICKNESS * unit;
  const gap = GAP * unit;

  const indicator = determinate ? Math.max(current! - cap, 0) : 0;
  const trackStart = current! + gap + cap / 2;
  const track = determinate ? Math.max(100 - current! - 2 * gap - cap, 0) : 0;

  return (
    <div
      aria-label={label}
      {...rest}
      ref={ref}
      role="progressbar"
      aria-valuemin={determinate ? 0 : undefined}
      aria-valuemax={determinate ? 100 : undefined}
      aria-valuenow={current}
      className={[style.circular, determinate ? style.determinate : style.indeterminate, className].filter(Boolean).join(" ")}
      style={{ ...inline, "--_size": `${size}px` } as CSSProperties}
    >
      <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true" focusable="false">
        {determinate && current === 0 && (
          <circle className={style.arcTrack} cx={size / 2} cy={size / 2} r={radius} pathLength={100} />
        )}
        {determinate && current! > 0 && current! < 100 && track > 0 && (
          <circle
            className={style.arcTrack}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            pathLength={100}
            strokeDasharray={`${track} 100`}
            strokeDashoffset={-trackStart}
          />
        )}
        {determinate && current! > 0 && (
          <circle
            className={style.arc}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            pathLength={100}
            strokeDasharray={current === 100 ? "100 0" : `${indicator} 100`}
            strokeDashoffset={current === 100 ? 0 : -cap / 2}
          />
        )}
        {!determinate && (
          <circle className={`${style.arc} ${style.spinner}`} cx={size / 2} cy={size / 2} r={radius} pathLength={100} />
        )}
      </svg>
    </div>
  );
});
