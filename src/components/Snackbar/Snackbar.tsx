import { createContext, forwardRef, useCallback, useContext, useEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { IconButton } from "../IconButton";
import style from "./Snackbar.module.css";

export interface SnackbarAction {
  label: string;
  onClick(): void;
}

export interface SnackbarProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "role"> {
  message: string | null;
  onClose(): void;
  duration?: number;
  action?: SnackbarAction;
  closeLabel?: string;
  messageKey?: string | number;
}

const closeIcon = (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" focusable="false">
    <path d="M6.4 19 5 17.6 10.6 12 5 6.4 6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4Z" />
  </svg>
);

export const Snackbar = forwardRef<HTMLDivElement, SnackbarProps>(function Snackbar(props, ref) {
  const { message, onClose, duration, action, closeLabel, messageKey, className, ...rest } = props;
  const timeout = duration ?? (action ? 8000 : 4000);

  useEffect(() => {
    if (!message || timeout === Infinity) return undefined;
    const timer = window.setTimeout(onClose, timeout);
    return () => window.clearTimeout(timer);
  }, [message, messageKey, timeout, onClose]);

  return (
    <div {...rest} ref={ref} className={[style.region, className].filter(Boolean).join(" ")} role="status" aria-live="polite">
      {message && (
        <div key={messageKey} className={style.snackbar}>
          <span className={style.message}>{message}</span>
          {(action || closeLabel) && (
            <span className={style.actions}>
              {action && (
                <button
                  type="button"
                  className={style.action}
                  onClick={() => {
                    action.onClick();
                    onClose();
                  }}
                >
                  {action.label}
                </button>
              )}
              {closeLabel && <IconButton size="small" label={closeLabel} icon={closeIcon} className={style.close} onClick={onClose} />}
            </span>
          )}
        </div>
      )}
    </div>
  );
});

export interface SnackbarOptions {
  message: string;
  action?: SnackbarAction;
  duration?: number;
  closeLabel?: string;
}

interface QueuedSnackbar extends SnackbarOptions {
  id: number;
}

export interface SnackbarContextValue {
  show(options: SnackbarOptions | string): void;
  dismiss(): void;
}

const SnackbarContext = createContext<SnackbarContextValue | null>(null);

export interface SnackbarProviderProps {
  duration?: number;
  closeLabel?: string;
  children: ReactNode;
}

export function SnackbarProvider({ duration, closeLabel, children }: SnackbarProviderProps) {
  const [queue, setQueue] = useState<QueuedSnackbar[]>([]);
  const nextId = useRef(0);
  const current = queue[0];

  const show = useCallback((options: SnackbarOptions | string) => {
    const item = typeof options === "string" ? { message: options } : options;
    nextId.current += 1;
    const id = nextId.current;
    setQueue((items) => [...items, { ...item, id }]);
  }, []);

  const dismiss = useCallback(() => setQueue((items) => items.slice(1)), []);
  const value = useMemo(() => ({ show, dismiss }), [show, dismiss]);

  return (
    <SnackbarContext.Provider value={value}>
      {children}
      <Snackbar
        message={current ? current.message : null}
        messageKey={current?.id}
        action={current?.action}
        duration={current?.duration ?? duration}
        closeLabel={current?.closeLabel ?? closeLabel}
        onClose={dismiss}
      />
    </SnackbarContext.Provider>
  );
}

export function useSnackbar(): SnackbarContextValue {
  const context = useContext(SnackbarContext);
  if (!context) throw new Error("useSnackbar precisa estar dentro de um SnackbarProvider.");
  return context;
}
