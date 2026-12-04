import { forwardRef, type CSSProperties, type HTMLAttributes } from "react";
import style from "./Icon.module.css";

export type IconRole =
  | "display-large"
  | "display-medium"
  | "display-small"
  | "headline-large"
  | "headline-medium"
  | "headline-small"
  | "title-large"
  | "title-medium"
  | "title-small"
  | "body-large"
  | "body-medium"
  | "body-small"
  | "label-large"
  | "label-medium"
  | "label-small";

export type IconSize = number | IconRole;
export type IconWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700;
export type IconGrade = -25 | 0 | 200;

export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  name: string;
  filled?: boolean;
  size?: IconSize;
  weight?: IconWeight;
  grade?: IconGrade;
  label?: string;
}

function variation(filled: boolean | undefined, size: IconSize | undefined, weight: IconWeight | undefined, grade: IconGrade | undefined) {
  const parts: string[] = [];
  if (filled !== undefined) parts.push(`"FILL" ${filled ? 1 : 0}`);
  if (weight !== undefined) parts.push(`"wght" ${weight}`);
  else if (typeof size === "string") parts.push(`"wght" var(--pgm-sys-icon-${size}-weight${filled ? "-filled" : ""})`);
  if (grade !== undefined) parts.push(`"GRAD" ${grade}`);
  return parts.length ? parts.join(", ") : undefined;
}

export const Icon = forwardRef<HTMLSpanElement, IconProps>(function Icon(props, ref) {
  const { name, filled, size, weight, grade, label, className, style: inline, ...rest } = props;
  const fontSize = size === undefined ? undefined : typeof size === "number" ? `${size}px` : `var(--pgm-sys-icon-${size}-size)`;
  const css: CSSProperties = { ...inline };
  if (fontSize) css.fontSize = fontSize;
  const settings = variation(filled, size, weight, grade);
  if (settings) css.fontVariationSettings = settings;

  return (
    <span
      translate="no"
      {...rest}
      ref={ref}
      role={label ? "img" : rest.role}
      aria-label={label ?? rest["aria-label"]}
      aria-hidden={label || rest["aria-label"] ? undefined : true}
      className={[style.icon, className].filter(Boolean).join(" ")}
      style={css}
    >
      {name}
    </span>
  );
});
