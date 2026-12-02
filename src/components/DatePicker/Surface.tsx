import type { KeyboardEvent, ReactNode, RefObject } from "react";
import { Dialog } from "../Dialog";
import popover from "../internal/popover.module.css";
import { usePopover } from "../internal/usePopover";
import style from "./DatePicker.module.css";

export interface SurfaceProps {
  open: boolean;
  modal: boolean;
  anchor: RefObject<HTMLElement | null>;
  title: string;
  onClose(restoreFocus: boolean): void;
  actions?: ReactNode;
  children: ReactNode;
}

export function isCoarsePointer() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
}

export function Surface(props: SurfaceProps) {
  if (!props.open) return null;
  if (props.modal) {
    return (
      <Dialog open title={props.title} onClose={() => props.onClose(true)} actions={props.actions} size="small">
        <div className={style.modalBody}>{props.children}</div>
      </Dialog>
    );
  }
  return <Docked {...props} />;
}

function Docked({ open, anchor, title, onClose, actions, children }: SurfaceProps) {
  const { ref } = usePopover<HTMLDivElement>({ open, anchor, onOutside: () => onClose(false) });

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onClose(true);
    }
  };

  return (
    <div ref={ref} role="dialog" aria-label={title} className={`${popover.popover} ${style.surface}`} onKeyDown={handleKeyDown}>
      {children}
      {actions && <div className={style.actions}>{actions}</div>}
    </div>
  );
}
