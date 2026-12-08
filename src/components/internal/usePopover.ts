import { useCallback, useEffect, useLayoutEffect, useRef, type RefObject } from "react";

export type PopoverPlacement = "bottom" | "bottom-start" | "bottom-end" | "top" | "top-start" | "top-end";

export interface UsePopoverOptions {
  open: boolean;
  anchor: RefObject<HTMLElement | null>;
  onOutside?(event: PointerEvent): void;
  placement?: PopoverPlacement;
  offset?: number;
  matchWidth?: boolean | "exact";
}

const MARGIN = 8;

function isShown(element: HTMLElement) {
  try {
    return element.matches(":popover-open");
  } catch {
    return false;
  }
}

export function usePopover<T extends HTMLElement>(options: UsePopoverOptions) {
  const { open, anchor, onOutside, placement = "bottom-start", offset = 4, matchWidth = false } = options;
  const ref = useRef<T>(null);
  const outside = useRef(onOutside);
  outside.current = onOutside;

  const position = useCallback(() => {
    const element = ref.current;
    const target = anchor.current;
    if (!element || !target) return;

    const rect = target.getBoundingClientRect();
    if (matchWidth) element.style.minWidth = `${rect.width}px`;
    if (matchWidth === "exact") element.style.width = `${rect.width}px`;
    element.style.top = "0px";
    element.style.left = "0px";

    const width = element.offsetWidth;
    const height = element.offsetHeight;
    const [side, align] = placement.split("-");
    const below = rect.bottom + offset;
    const above = rect.top - offset - height;
    const fitsBelow = below + height <= window.innerHeight - MARGIN;
    const fitsAbove = above >= MARGIN;

    let top = side === "bottom" ? (fitsBelow || !fitsAbove ? below : above) : (fitsAbove || !fitsBelow ? above : below);
    top = Math.max(MARGIN, Math.min(top, window.innerHeight - height - MARGIN));

    let left = align === "start" ? rect.left : align === "end" ? rect.right - width : rect.left + (rect.width - width) / 2;
    left = Math.max(MARGIN, Math.min(left, window.innerWidth - width - MARGIN));

    element.style.top = `${top}px`;
    element.style.left = `${left}px`;
  }, [anchor, placement, offset, matchWidth]);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || !open) return;
    if (typeof element.showPopover === "function") {
      if (!element.hasAttribute("popover")) element.setAttribute("popover", "manual");
      if (!isShown(element)) element.showPopover();
    }
    position();

    return () => {
      if (typeof element.hidePopover === "function" && isShown(element)) element.hidePopover();
    };
  }, [open, position]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (ref.current?.contains(target) || anchor.current?.contains(target)) return;
      outside.current?.(event);
    };

    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(() => position()) : null;
    if (ref.current) observer?.observe(ref.current);

    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);

    return () => {
      observer?.disconnect();
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [open, anchor, position]);

  return { ref, position };
}
