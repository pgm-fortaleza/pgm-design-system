import { useId, type DialogHTMLAttributes, type ReactNode } from "react";
import { useModalDialog, useSwipeToClose } from "../internal/useModalDialog";
import style from "./BottomSheet.module.css";

export interface BottomSheetProps extends Omit<DialogHTMLAttributes<HTMLDialogElement>, "open" | "title" | "children" | "onClose" | "onCancel"> {
  open: boolean;
  onClose(): void;
  title?: ReactNode;
  label?: string;
  dragHandle?: boolean;
  dismissible?: boolean;
  children?: ReactNode;
}

export function BottomSheet({
  open,
  onClose,
  title,
  label,
  dragHandle = true,
  dismissible = true,
  className,
  children,
  ...rest
}: BottomSheetProps) {
  const titleId = useId();
  const dialog = useModalDialog(open, onClose, dismissible);
  const swipe = useSwipeToClose("y", 1, () => dismissible && onClose(), 80);

  return (
    <dialog
      {...rest}
      {...dialog}
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : label}
      className={[style.sheet, className].filter(Boolean).join(" ")}
    >
      <div className={style.surface}>
        {dragHandle && (
          <div className={style.handleArea} {...swipe}>
            <span aria-hidden="true" className={style.handle} />
          </div>
        )}
        {title && (
          <h2 id={titleId} className={style.title}>
            {title}
          </h2>
        )}
        <div className={style.content}>{children}</div>
      </div>
    </dialog>
  );
}
