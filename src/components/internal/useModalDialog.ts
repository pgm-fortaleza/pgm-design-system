import { useEffect, useRef, type MouseEvent, type SyntheticEvent, type TouchEvent } from "react";

export const CLOSING_ATTRIBUTE = "data-closing";

function finishClose(dialog: HTMLDialogElement) {
  dialog.removeAttribute(CLOSING_ATTRIBUTE);
  closeModal(dialog);
}

export function isModalOpen(dialog: HTMLDialogElement) {
  return typeof dialog.open === "boolean" ? dialog.open : dialog.hasAttribute("open");
}

export function closeModal(dialog: HTMLDialogElement) {
  if (!isModalOpen(dialog)) return;
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

export function openModal(dialog: HTMLDialogElement) {
  if (isModalOpen(dialog)) return;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

export function useModalDialog(open: boolean, onClose: () => void, dismissible = true) {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedOnBackdrop = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;

    if (open) {
      dialog.removeAttribute(CLOSING_ATTRIBUTE);
      openModal(dialog);
      const { overflow } = document.body.style;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = overflow;
      };
    }

    if (!isModalOpen(dialog)) return undefined;
    dialog.setAttribute(CLOSING_ATTRIBUTE, "");
    const animation = window.getComputedStyle(dialog).animationName;
    if (!animation || animation === "none") {
      finishClose(dialog);
      return undefined;
    }

    const timer = window.setTimeout(() => finishClose(dialog), 1000);
    const done = (event: AnimationEvent) => {
      if (event.target !== dialog || event.pseudoElement) return;
      window.clearTimeout(timer);
      finishClose(dialog);
    };
    dialog.addEventListener("animationend", done);
    return () => {
      window.clearTimeout(timer);
      dialog.removeEventListener("animationend", done);
    };
  }, [open]);

  const dialogProps = {
    ref,
    onCancel: (event: SyntheticEvent<HTMLDialogElement>) => {
      event.preventDefault();
      if (dismissible) onClose();
    },
    onMouseDown: (event: MouseEvent<HTMLDialogElement>) => {
      pressedOnBackdrop.current = event.target === event.currentTarget;
    },
    onClick: (event: MouseEvent<HTMLDialogElement>) => {
      if (dismissible && pressedOnBackdrop.current && event.target === event.currentTarget) onClose();
      pressedOnBackdrop.current = false;
    },
  };

  return dialogProps;
}

export function useSwipeToClose(axis: "x" | "y", direction: -1 | 1, onClose: () => void, threshold = 64) {
  const start = useRef<number | null>(null);

  return {
    onTouchStart: (event: TouchEvent) => {
      const touch = event.touches[0];
      start.current = axis === "x" ? touch.clientX : touch.clientY;
    },
    onTouchMove: (event: TouchEvent) => {
      if (start.current === null) return;
      const touch = event.touches[0];
      const delta = (axis === "x" ? touch.clientX : touch.clientY) - start.current;
      if (delta * direction > threshold) {
        start.current = null;
        onClose();
      }
    },
    onTouchEnd: () => {
      start.current = null;
    },
  };
}
