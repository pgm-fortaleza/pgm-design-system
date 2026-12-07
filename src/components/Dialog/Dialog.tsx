import { forwardRef, useEffect, useId, useMemo, useRef, type DialogHTMLAttributes, type ReactNode } from "react";
import { mergeRefs } from "../internal/mergeRefs";
import { closeModal, openModal } from "../internal/useModalDialog";
import { IconButton } from "../IconButton";
import style from "./Dialog.module.css";

export type DialogSize = "small" | "medium" | "large" | "fullscreen";

export interface DialogClassNames {
  surface?: string;
  header?: string;
  title?: string;
  content?: string;
  actions?: string;
}

export interface DialogProps extends Omit<DialogHTMLAttributes<HTMLDialogElement>, "open" | "title" | "children" | "onClose" | "onCancel"> {
  open: boolean;
  onClose(): void;
  title?: ReactNode;
  icon?: ReactNode;
  closeLabel?: string;
  actions?: ReactNode;
  headerActions?: ReactNode;
  size?: DialogSize;
  dismissible?: boolean;
  className?: string;
  classNames?: DialogClassNames;
  children?: ReactNode;
}

const sizes: Record<DialogSize, string> = {
  small: style.small,
  medium: style.medium,
  large: style.large,
  fullscreen: style.fullscreen,
};

export const Dialog = forwardRef<HTMLDialogElement, DialogProps>(function Dialog(
  {
  open,
  onClose,
  title,
  icon,
  closeLabel,
  actions,
  headerActions,
  size = "medium",
  dismissible = true,
  className,
  classNames = {},
  children,
  ...rest
  },
  forwardedRef,
) {
  const ref = useRef<HTMLDialogElement>(null);
  const setRef = useMemo(() => mergeRefs(ref, forwardedRef), [forwardedRef]);
  const pressedOnBackdrop = useRef(false);
  const titleId = useId();
  const fullscreen = size === "fullscreen";
  const closeButton = closeLabel ? (
    <IconButton
      label={closeLabel}
      onClick={onClose}
      icon={
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" focusable="false">
          <path d="M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" />
        </svg>
      }
    />
  ) : null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    if (open) openModal(dialog);
    else closeModal(dialog);
    if (!open) return undefined;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <dialog
      {...rest}
      ref={setRef}
      className={[style.dialog, sizes[size], className].filter(Boolean).join(" ")}
      aria-labelledby={title ? titleId : undefined}
      onCancel={(event) => {
        event.preventDefault();
        if (dismissible) onClose();
      }}
      onMouseDown={(event) => {
        pressedOnBackdrop.current = event.target === event.currentTarget;
        rest.onMouseDown?.(event);
      }}
      onClick={(event) => {
        if (dismissible && pressedOnBackdrop.current && event.target === event.currentTarget) onClose();
        pressedOnBackdrop.current = false;
        rest.onClick?.(event);
      }}
    >
      {open && (
        <div className={[style.surface, classNames.surface].filter(Boolean).join(" ")}>
          {(title || closeLabel || headerActions) && (
            <div className={[style.header, classNames.header].filter(Boolean).join(" ")}>
              {fullscreen && closeButton}
              {icon && (
                <span className={style.icon} aria-hidden="true">
                  {icon}
                </span>
              )}
              {title && (
                <h2 id={titleId} className={[style.title, classNames.title].filter(Boolean).join(" ")}>
                  {title}
                </h2>
              )}
              {headerActions}
              {!fullscreen && closeButton}
            </div>
          )}
          <div className={[style.content, classNames.content].filter(Boolean).join(" ")}>{children}</div>
          {actions && <div className={[style.actions, classNames.actions].filter(Boolean).join(" ")}>{actions}</div>}
        </div>
      )}
    </dialog>
  );
});
