import { forwardRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { LinearProgress } from "../Progress";
import { useStableId } from "../internal/useStableId";
import style from "./TaskProgress.module.css";

export type TaskItemStatus = "pending" | "running" | "done" | "error";
export type TaskProgressPosition = "fixed" | "static";

export interface TaskProgressItem {
  key: string | number;
  label: ReactNode;
  status: TaskItemStatus;
  error?: ReactNode;
}

export interface TaskProgressLabels {
  region?: string;
  expand?: string;
  collapse?: string;
  close?: string;
  cancel?: string;
  retry?(label: ReactNode): string;
  summary?(done: number, failed: number, total: number): string;
  status?: Partial<Record<TaskItemStatus, string>>;
}

export interface TaskProgressProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children"> {
  title: ReactNode;
  items?: ReadonlyArray<TaskProgressItem>;
  total?: number;
  completed?: number;
  failed?: number;
  progress?: number;
  supportingText?: ReactNode;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?(expanded: boolean): void;
  onClose?(): void;
  onCancel?(): void;
  onRetry?(item: TaskProgressItem): void;
  actions?: ReactNode;
  position?: TaskProgressPosition;
  labels?: TaskProgressLabels;
}

const ICONS: Record<TaskItemStatus, string> = { pending: "schedule", running: "progress_activity", done: "check_circle", error: "error" };

const defaultSummary = (done: number, failed: number, total: number) => {
  const parts = [`${done} de ${total} concluídos`];
  if (failed) parts.push(failed === 1 ? "1 com erro" : `${failed} com erro`);
  return parts.join(" · ");
};

export const TaskProgress = forwardRef<HTMLElement, TaskProgressProps>(function TaskProgress(props, ref) {
  const {
    title,
    items,
    total: totalProp,
    completed: completedProp,
    failed: failedProp,
    progress: progressProp,
    supportingText,
    expanded: controlled,
    defaultExpanded = false,
    onExpandedChange,
    onClose,
    onCancel,
    onRetry,
    actions,
    position = "fixed",
    labels = {},
    className,
    ...rest
  } = props;
  const id = useStableId();
  const [internal, setInternal] = useState(defaultExpanded);
  const expanded = controlled ?? internal;
  const list = items ?? [];
  const total = totalProp ?? list.length;
  const failed = failedProp ?? list.filter((item) => item.status === "error").length;
  const completed = completedProp ?? list.filter((item) => item.status === "done").length;
  const finished = total > 0 && completed + failed >= total;
  const progress = progressProp ?? (total ? Math.round(((completed + failed) / total) * 100) : undefined);
  const statusText = {
    pending: labels.status?.pending ?? "Na fila",
    running: labels.status?.running ?? "Em andamento",
    done: labels.status?.done ?? "Concluído",
    error: labels.status?.error ?? "Com erro",
  };
  const summary = (labels.summary ?? defaultSummary)(completed, failed, total);
  const state = finished ? (failed ? "error" : "done") : "running";

  const toggle = () => {
    if (controlled === undefined) setInternal(!expanded);
    onExpandedChange?.(!expanded);
  };

  return (
    <section
      {...rest}
      ref={ref}
      aria-label={labels.region ?? "Progresso da tarefa"}
      className={[style.task, position === "fixed" ? style.fixed : undefined, style[state], className].filter(Boolean).join(" ")}
    >
      <div className={style.head}>
        <span className={style.stateIcon} aria-hidden="true">
          <span className="material-symbols-rounded">{state === "done" ? "check_circle" : state === "error" ? "error" : "sync"}</span>
        </span>
        <div className={style.titles}>
          <span className={style.title} aria-live="polite">
            {title}
          </span>
          <span className={style.summary}>{supportingText ?? summary}</span>
        </div>
        {list.length > 0 && (
          <IconButton
            size="small"
            aria-expanded={expanded}
            aria-controls={`${id}-items`}
            label={expanded ? labels.collapse ?? "Ocultar itens" : labels.expand ?? "Mostrar itens"}
            icon={<span className="material-symbols-rounded">{expanded ? "expand_more" : "expand_less"}</span>}
            onClick={toggle}
          />
        )}
        {onClose && finished && (
          <IconButton size="small" label={labels.close ?? "Fechar"} icon={<span className="material-symbols-rounded">close</span>} onClick={onClose} />
        )}
      </div>
      {!finished && <LinearProgress className={style.progress} value={progress} label={typeof title === "string" ? title : summary} />}
      {expanded && list.length > 0 && (
        <ul id={`${id}-items`} className={style.items}>
          {list.map((item) => (
            <li key={item.key} className={[style.item, style[`item-${item.status}`]].join(" ")}>
              <span className={style.itemIcon} aria-hidden="true">
                <span className="material-symbols-rounded">{ICONS[item.status]}</span>
              </span>
              <span className={style.itemText}>
                <span className={style.itemLabel}>{item.label}</span>
                <span className={style.itemStatus}>{item.status === "error" && item.error ? item.error : statusText[item.status]}</span>
              </span>
              {item.status === "error" && onRetry && (
                <IconButton
                  size="small"
                  label={(labels.retry ?? ((label: ReactNode) => `Tentar de novo ${typeof label === "string" ? label : ""}`.trim()))(item.label)}
                  icon={<span className="material-symbols-rounded">refresh</span>}
                  onClick={() => onRetry(item)}
                />
              )}
            </li>
          ))}
        </ul>
      )}
      {(actions || (onCancel && !finished)) && (
        <div className={style.actions}>
          {actions}
          {onCancel && !finished && (
            <Button variant="text" size="extra-small" onClick={onCancel}>
              {labels.cancel ?? "Cancelar"}
            </Button>
          )}
        </div>
      )}
    </section>
  );
});
