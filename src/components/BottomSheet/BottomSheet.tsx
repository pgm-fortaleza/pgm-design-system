import { forwardRef, useId, useMemo, type DialogHTMLAttributes, type ReactNode } from "react";
import { mergeRefs } from "../internal/mergeRefs";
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

export const BottomSheet = forwardRef<HTMLDialogElement, BottomSheetProps>(function BottomSheet(
  {
  open,
  onClose,
  title,
  label,
  dragHandle = true,
  dismissible = true,
  className,
  children,
  ...rest
  },
  forwardedRef,
) {
  const titleId = useId();
  const dialog = useModalDialog(open, onClose, dismissible);
  const setRef = useMemo(() => mergeRefs(dialog.ref, forwardedRef), [dialog.ref, forwardedRef]);
  const swipe = useSwipeToClose("y", 1, () => dismissible && onClose(), 80);

  return (
    <dialog
      {...rest}
      {...dialog}
      ref={setRef}
      onMouseDown={(event) => {
        dialog.onMouseDown(event);
        rest.onMouseDown?.(event);
      }}
      onClick={(event) => {
        dialog.onClick(event);
        rest.onClick?.(event);
      }}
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
});
