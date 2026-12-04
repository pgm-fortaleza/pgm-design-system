import { forwardRef, type CSSProperties, type HTMLAttributes } from "react";
import style from "./Skeleton.module.css";

export type SkeletonShape = "text" | "rect" | "circle";

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  shape?: SkeletonShape;
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
}

const shapes: Record<SkeletonShape, string> = {
  text: style.text,
  rect: style.rect,
  circle: style.circle,
};

export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(function Skeleton(props, ref) {
  const { shape = "text", width, height, className, style: inline, ...rest } = props;
  return (
    <span
      aria-hidden="true"
      {...rest}
      ref={ref}
      className={[style.skeleton, shapes[shape], className].filter(Boolean).join(" ")}
      style={{ width, height, ...inline }}
    />
  );
});
