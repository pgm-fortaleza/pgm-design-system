import {
  cloneElement,
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from "react";
import { mergeRefs } from "../internal/mergeRefs";
import popover from "../internal/popover.module.css";
import { usePopover, type PopoverPlacement } from "../internal/usePopover";
import { useStableId } from "../internal/useStableId";
import style from "./RichTooltip.module.css";

export type RichTooltipPlacement = PopoverPlacement;

type TriggerProps = {
  "aria-describedby"?: string;
  "aria-expanded"?: boolean;
  "aria-haspopup"?: "dialog";
  "aria-controls"?: string;
  onClick?(event: MouseEvent<HTMLElement>): void;
};

export interface RichTooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, "title" | "children"> {
  children: ReactElement<TriggerProps>;
  text: ReactNode;
  title?: ReactNode;
  actions?: ReactNode;
  persistent?: boolean;
  placement?: RichTooltipPlacement;
  open?: boolean;
  onOpenChange?(open: boolean): void;
  label?: string;
  surfaceClassName?: string;
}

const CLOSE_DELAY = 150;

export const RichTooltip = forwardRef<HTMLSpanElement, RichTooltipProps>(function RichTooltip(props, forwardedRef) {
  const {
    children,
    text,
    title,
    actions,
    persistent = Boolean(actions),
    placement = "bottom-start",
    open: controlled,
    onOpenChange,
    label,
    surfaceClassName,
    className,
    onMouseEnter,
    onMouseLeave,
    onFocus,
    onBlur,
    onKeyDown,
    ...rest
  } = props;
  const id = useStableId();
  const anchor = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const [internal, setInternal] = useState(false);
  const open = controlled ?? internal;
  const setRef = useMemo(() => mergeRefs(anchor, forwardedRef), [forwardedRef]);

  const change = (next: boolean) => {
    clearTimeout(timer.current);
    if (next === open) return;
    if (controlled === undefined) setInternal(next);
    onOpenChange?.(next);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  const trigger = children.props;
  const element = persistent
    ? cloneElement(children, {
        "aria-expanded": open,
        "aria-haspopup": "dialog",
        "aria-controls": open ? id : undefined,
        onClick: (event: MouseEvent<HTMLElement>) => {
          trigger.onClick?.(event);
          if (!event.defaultPrevented) change(!open);
        },
      })
    : cloneElement(children, {
        "aria-describedby": [trigger["aria-describedby"], open ? id : undefined].filter(Boolean).join(" ") || undefined,
      });

  const hover = persistent
    ? {}
    : {
        onMouseEnter: (event: MouseEvent<HTMLSpanElement>) => {
          onMouseEnter?.(event);
          change(true);
        },
        onMouseLeave: (event: MouseEvent<HTMLSpanElement>) => {
          onMouseLeave?.(event);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => change(false), CLOSE_DELAY);
        },
        onFocus: (event: FocusEvent<HTMLSpanElement>) => {
          onFocus?.(event);
          change(true);
        },
      };

  return (
    <span
      {...rest}
      {...hover}
      ref={setRef}
      className={[style.anchor, className].filter(Boolean).join(" ")}
      onBlur={(event) => {
        onBlur?.(event);
        if (!persistent && !event.currentTarget.contains(event.relatedTarget as Node | null)) change(false);
      }}
      onKeyDown={(event: KeyboardEvent<HTMLSpanElement>) => {
        onKeyDown?.(event);
        if (event.key !== "Escape" || !open) return;
        event.stopPropagation();
        change(false);
        if (persistent) anchor.current?.querySelector<HTMLElement>("[aria-haspopup]")?.focus();
      }}
    >
      {element}
      {open && (
        <Surface
          id={id}
          anchor={anchor}
          placement={placement}
          persistent={persistent}
          title={title}
          text={text}
          actions={actions}
          label={label}
          className={surfaceClassName}
          onOutside={() => change(false)}
          onEnter={() => clearTimeout(timer.current)}
        />
      )}
    </span>
  );
});

interface SurfaceProps {
  id: string;
  anchor: RefObject<HTMLSpanElement>;
  placement: RichTooltipPlacement;
  persistent: boolean;
  title?: ReactNode;
  text: ReactNode;
  actions?: ReactNode;
  label?: string;
  className?: string;
  onOutside(): void;
  onEnter(): void;
}

function Surface({ id, anchor, placement, persistent, title, text, actions, label, className, onOutside, onEnter }: SurfaceProps) {
  const { ref } = usePopover<HTMLDivElement>({ open: true, anchor, placement, onOutside, offset: 4 });
  const titleId = `${id}-title`;
  return (
    <div
      ref={ref}
      id={id}
      role={persistent ? "dialog" : "tooltip"}
      aria-labelledby={persistent && title ? titleId : undefined}
      aria-label={persistent && !title ? label : undefined}
      className={[popover.popover, style.surface, className].filter(Boolean).join(" ")}
      onMouseEnter={onEnter}
    >
      {title && (
        <span id={titleId} className={style.title}>
          {title}
        </span>
      )}
      <span className={style.text}>{text}</span>
      {actions && <span className={style.actions}>{actions}</span>}
    </div>
  );
}
