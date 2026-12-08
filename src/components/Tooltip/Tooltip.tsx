import { cloneElement, useId, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactElement, type ReactNode } from "react";
import popover from "../internal/popover.module.css";
import { usePopover } from "../internal/usePopover";
import style from "./Tooltip.module.css";

export type TooltipPlacement = "top" | "top-start" | "top-end" | "bottom" | "bottom-start" | "bottom-end";

export interface TooltipProps {
  children: ReactElement<{ "aria-describedby"?: string }>;
  text: ReactNode;
  placement?: TooltipPlacement;
  describes?: boolean;
  className?: string;
}

export function Tooltip({ children, text, placement = "top", describes = true, className }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const anchor = useRef<HTMLSpanElement>(null);
  const { ref } = usePopover<HTMLSpanElement>({ open, anchor, placement, offset: 4 });
  const describedBy = describes
    ? [children.props["aria-describedby"], id].filter(Boolean).join(" ")
    : children.props["aria-describedby"];

  const classes = [style.tooltip, open ? style.open : undefined, className].filter(Boolean).join(" ");

  const handleBlur = (event: FocusEvent<HTMLSpanElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === "Escape") setOpen(false);
  };

  return (
    <span
      ref={anchor}
      className={classes}
      onBlur={handleBlur}
      onFocus={() => setOpen(true)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {cloneElement(children, { "aria-describedby": describedBy || undefined })}
      <span
        ref={ref}
        className={[popover.popover, style.surface].join(" ")}
        id={id}
        role="tooltip"
        aria-hidden={!describes || !open}
      >
        {text}
      </span>
    </span>
  );
}
