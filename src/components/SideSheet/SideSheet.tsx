import { forwardRef, useId, useMemo, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { IconButton } from "../IconButton";
import { mergeRefs } from "../internal/mergeRefs";
import { useModalDialog, useSwipeToClose } from "../internal/useModalDialog";
import style from "./SideSheet.module.css";

export type SideSheetSide = "end" | "start";

export interface SideSheetProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children"> {
  open: boolean;
  onClose(): void;
  title?: ReactNode;
  label?: string;
  modal?: boolean;
  side?: SideSheetSide;
  width?: string;
  onBack?(): void;
  backLabel?: string;
  closeLabel?: string;
  headerActions?: ReactNode;
  actions?: ReactNode;
  dismissible?: boolean;
  children?: ReactNode;
}

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

export const SideSheet = forwardRef<HTMLElement, SideSheetProps>(function SideSheet(props, forwardedRef) {
  const {
    open,
    onClose,
    title,
    label,
    modal = true,
    side = "end",
    width,
    onBack,
    backLabel = "Voltar",
    closeLabel = "Fechar",
    headerActions,
    actions,
    dismissible = true,
    className,
    style: inline,
    children,
    ...rest
  } = props;
  const titleId = useId();
  const dialog = useModalDialog(modal && open, onClose, dismissible);
  const setRef = useMemo(() => mergeRefs<HTMLElement>(dialog.ref as Ref<HTMLElement>, forwardedRef), [dialog.ref, forwardedRef]);
  const swipe = useSwipeToClose("x", side === "end" ? 1 : -1, () => dismissible && onClose(), 80);
  const css = width ? { ...inline, "--pgm-side-sheet-width": width } : inline;
  const classes = [style.sheet, modal ? style.modal : style.standard, side === "start" ? style.start : style.end, className].filter(Boolean).join(" ");

  const content = (
    <div className={style.surface} {...(modal ? swipe : {})}>
      <div className={style.header}>
        {onBack && <IconButton icon={symbol("arrow_back")} label={backLabel} onClick={onBack} />}
        {title && (
          <h2 id={titleId} className={style.title}>
            {title}
          </h2>
        )}
        {!title && <span className={style.spacer} />}
        {headerActions}
        {(modal ? dismissible : true) && <IconButton icon={symbol("close")} label={closeLabel} onClick={onClose} />}
      </div>
      <div className={style.content}>{children}</div>
      {actions && <div className={style.actions}>{actions}</div>}
    </div>
  );

  const labelling = { "aria-labelledby": title ? titleId : undefined, "aria-label": title ? undefined : label };

  if (!modal) {
    if (!open) return null;
    return (
      <aside {...rest} {...labelling} ref={forwardedRef} style={css} className={classes}>
        {content}
      </aside>
    );
  }

  return (
    <dialog
      {...(rest as HTMLAttributes<HTMLDialogElement>)}
      {...dialog}
      {...labelling}
      ref={setRef as Ref<HTMLDialogElement>}
      style={css}
      onMouseDown={(event) => {
        dialog.onMouseDown(event);
        rest.onMouseDown?.(event);
      }}
      onClick={(event) => {
        dialog.onClick(event);
        rest.onClick?.(event);
      }}
      className={classes}
    >
      {content}
    </dialog>
  );
});
