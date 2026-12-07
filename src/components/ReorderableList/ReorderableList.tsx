import {
  forwardRef,
  useLayoutEffect,
  useRef,
  useState,
  type ForwardedRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { useStableId } from "../internal/useStableId";
import style from "./ReorderableList.module.css";

type Key = string | number;

export interface ReorderableItemState {
  index: number;
  dragging: boolean;
}

export interface ReorderableAnnouncements {
  grab?(label: string, position: number, total: number): string;
  move?(label: string, position: number, total: number): string;
  drop?(label: string, position: number, total: number): string;
  cancel?(label: string, position: number, total: number): string;
}

export interface ReorderableListProps<T> extends Omit<HTMLAttributes<HTMLUListElement>, "children"> {
  items: ReadonlyArray<T>;
  getKey(item: T): Key;
  getLabel(item: T): string;
  renderItem(item: T, state: ReorderableItemState): ReactNode;
  onReorder(items: T[]): void;
  disabled?: boolean;
  label?: string;
  handleLabel?(label: string): string;
  instructions?: string;
  announcements?: ReorderableAnnouncements;
}

const DEFAULTS: Required<ReorderableAnnouncements> = {
  grab: (label, position, total) => `${label} levantado. Posição ${position} de ${total}.`,
  move: (label, position, total) => `${label}: posição ${position} de ${total}.`,
  drop: (label, position, total) => `${label} solto na posição ${position} de ${total}.`,
  cancel: (label, position, total) => `Movimento cancelado. ${label} voltou para a posição ${position} de ${total}.`,
};

function move<T>(list: ReadonlyArray<T>, from: number, to: number) {
  const next = list.slice();
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

function ReorderableListInner<T>(props: ReorderableListProps<T>, ref: ForwardedRef<HTMLUListElement>) {
  const {
    items,
    getKey,
    getLabel,
    renderItem,
    onReorder,
    disabled = false,
    label,
    handleLabel = (name: string) => `Mover ${name}`,
    instructions = "Tecle espaço para pegar, use as setas para mover e espaço de novo para soltar. Esc cancela.",
    announcements = {},
    className,
    ...rest
  } = props;
  const id = useStableId();
  const [preview, setPreview] = useState<T[] | null>(null);
  const [active, setActive] = useState<Key | null>(null);
  const [mode, setMode] = useState<"keyboard" | "pointer" | null>(null);
  const [message, setMessage] = useState("");
  const rows = useRef(new Map<Key, HTMLLIElement>());
  const handles = useRef(new Map<Key, HTMLButtonElement>());
  const order = useRef<T[] | null>(null);
  const pointer = useRef<{ key: Key; offset: number; y: number; cleanup(): void } | null>(null);
  const latest = useRef({ items, onReorder, getKey, getLabel });
  latest.current = { items, onReorder, getKey, getLabel };
  const shown = preview ?? items.slice();
  const say = { ...DEFAULTS, ...announcements };
  const sayRef = useRef(say);
  sayRef.current = say;
  const total = shown.length;

  const update = (next: T[] | null) => {
    order.current = next;
    setPreview(next);
  };

  const follow = () => {
    const drag = pointer.current;
    if (!drag) return;
    const row = rows.current.get(drag.key);
    if (!row) return;
    row.style.transform = "";
    const top = row.getBoundingClientRect().top;
    row.style.transform = `translateY(${drag.y - drag.offset - top}px)`;
  };

  useLayoutEffect(() => {
    if (mode === "pointer") follow();
    if (mode === "keyboard" && active !== null) handles.current.get(active)?.focus();
  }, [shown, active, mode]);

  useLayoutEffect(() => () => pointer.current?.cleanup(), []);

  const begin = (key: Key, how: "keyboard" | "pointer") => {
    setActive(key);
    setMode(how);
    update(latest.current.items.slice());
  };

  const end = (key: Key, how: "keyboard" | "pointer", commit: boolean) => {
    const { items: current, onReorder: reorder, getKey: keyOf, getLabel: labelOf } = latest.current;
    const list = order.current ?? current.slice();
    const changed = list.some((entry, index) => keyOf(entry) !== keyOf(current[index]));
    if (commit) {
      const item = list.find((entry) => keyOf(entry) === key);
      if (changed) reorder(list);
      if (item) setMessage(sayRef.current.drop(labelOf(item), list.indexOf(item) + 1, list.length));
    } else {
      const original = current.find((entry) => keyOf(entry) === key);
      if (original) setMessage(sayRef.current.cancel(labelOf(original), current.indexOf(original) + 1, current.length));
    }
    update(null);
    setActive(how === "keyboard" && commit ? key : null);
    setMode(null);
  };

  const shift = (step: number) => {
    const list = order.current;
    if (active === null || !list) return;
    const from = list.findIndex((entry) => getKey(entry) === active);
    const to = Math.min(Math.max(0, from + step), list.length - 1);
    if (to === from) return;
    const next = move(list, from, to);
    update(next);
    setMessage(say.move(getLabel(next[to]), to + 1, next.length));
  };

  const onKeyDown = (key: Key, item: T) => (event: KeyboardEvent<HTMLButtonElement>) => {
    if (mode === "pointer") return;
    const grabbed = mode === "keyboard" && active === key;
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      if (grabbed) end(key, "keyboard", true);
      else {
        begin(key, "keyboard");
        setMessage(say.grab(getLabel(item), items.indexOf(item) + 1, items.length));
      }
    } else if (grabbed && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
      event.preventDefault();
      shift(event.key === "ArrowUp" ? -1 : 1);
    } else if (grabbed && (event.key === "Home" || event.key === "End")) {
      event.preventDefault();
      shift(event.key === "Home" ? -total : total);
    } else if (grabbed && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      end(key, "keyboard", false);
    }
  };

  const reposition = (clientY: number) => {
    const drag = pointer.current;
    const list = order.current;
    if (!drag || !list) return;
    drag.y = clientY;
    const keyOf = latest.current.getKey;
    const from = list.findIndex((entry) => keyOf(entry) === drag.key);
    let to = 0;
    for (const entry of list) {
      const key = keyOf(entry);
      if (key === drag.key) continue;
      const row = rows.current.get(key);
      if (!row) continue;
      const rect = row.getBoundingClientRect();
      if (clientY > rect.top + rect.height / 2) to += 1;
    }
    if (from !== -1 && to !== from) update(move(list, from, to));
    else follow();
  };

  const onPointerDown = (key: Key) => (event: PointerEvent<HTMLButtonElement>) => {
    if (disabled || event.button !== 0 || pointer.current || mode === "keyboard") return;
    event.preventDefault();
    const row = rows.current.get(key);
    const top = row ? row.getBoundingClientRect().top : event.clientY;
    const handleMove = (moveEvent: globalThis.PointerEvent) => {
      moveEvent.preventDefault();
      reposition(moveEvent.clientY);
    };
    const stop = (commit: boolean) => {
      const drag = pointer.current;
      if (!drag) return;
      drag.cleanup();
      pointer.current = null;
      const lifted = rows.current.get(drag.key);
      if (lifted) lifted.style.transform = "";
      end(drag.key, "pointer", commit);
    };
    const handleUp = () => stop(true);
    const handleCancel = () => stop(false);
    const handleKey = (keyEvent: globalThis.KeyboardEvent) => {
      if (keyEvent.key === "Escape") {
        keyEvent.preventDefault();
        stop(false);
      }
    };
    window.addEventListener("pointermove", handleMove, { passive: false });
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleCancel);
    window.addEventListener("blur", handleCancel);
    window.addEventListener("keydown", handleKey, true);
    pointer.current = {
      key,
      offset: event.clientY - top,
      y: event.clientY,
      cleanup: () => {
        window.removeEventListener("pointermove", handleMove);
        window.removeEventListener("pointerup", handleUp);
        window.removeEventListener("pointercancel", handleCancel);
        window.removeEventListener("blur", handleCancel);
        window.removeEventListener("keydown", handleKey, true);
      },
    };
    begin(key, "pointer");
  };

  return (
    <>
      <ul
        {...rest}
        ref={ref}
        aria-label={label}
        className={[style.list, mode === "pointer" ? style.sorting : undefined, className].filter(Boolean).join(" ")}
      >
        {shown.map((item, index) => {
          const key = getKey(item);
          const dragging = active === key && mode !== null;
          return (
            <li
              key={key}
              ref={(node) => {
                if (node) rows.current.set(key, node);
                else rows.current.delete(key);
              }}
              className={[style.item, dragging ? style.lifted : undefined, dragging && mode === "pointer" ? style.following : undefined]
                .filter(Boolean)
                .join(" ")}
            >
              <button
                type="button"
                ref={(node) => {
                  if (node) handles.current.set(key, node);
                  else handles.current.delete(key);
                }}
                className={style.handle}
                disabled={disabled}
                aria-label={handleLabel(getLabel(item))}
                aria-describedby={`${id}-instructions`}
                aria-pressed={mode === "keyboard" ? active === key : undefined}
                onKeyDown={onKeyDown(key, item)}
                onBlur={(event) => mode === "keyboard" && active === key && event.relatedTarget && end(key, "keyboard", false)}
                onPointerDown={onPointerDown(key)}
              >
                <span className="material-symbols-rounded" aria-hidden="true">
                  drag_indicator
                </span>
              </button>
              <div className={style.content}>{renderItem(item, { index, dragging })}</div>
            </li>
          );
        })}
      </ul>
      <span id={`${id}-instructions`} className={style.visuallyHidden}>
        {instructions}
      </span>
      <span className={style.visuallyHidden} role="status" aria-live="assertive">
        {message}
      </span>
    </>
  );
}

export const ReorderableList = forwardRef(ReorderableListInner) as <T>(
  props: ReorderableListProps<T> & { ref?: Ref<HTMLUListElement> },
) => ReactElement | null;
