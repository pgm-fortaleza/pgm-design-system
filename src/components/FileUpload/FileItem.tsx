import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { IconButton } from "../IconButton";
import { LinearProgress } from "../Progress";
import { fileIcon, formatFileSize } from "./files";
import style from "./FileUpload.module.css";

export type FileItemStatus = "idle" | "uploading" | "done" | "error";

export interface FileItemLabels {
  preview?(name: string): string;
  remove?(name: string): string;
  retry?(name: string): string;
  uploading?(progress: number | undefined): string;
}

export interface FileItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  name: string;
  size?: number;
  type?: string;
  meta?: ReactNode;
  status?: FileItemStatus;
  progress?: number;
  error?: ReactNode;
  icon?: ReactNode;
  href?: string;
  extra?: ReactNode;
  disabled?: boolean;
  onPreview?(): void;
  onRemove?(): void;
  onRetry?(): void;
  labels?: FileItemLabels;
}

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

export const FileItem = forwardRef<HTMLDivElement, FileItemProps>(function FileItem(props, ref) {
  const {
    name,
    size,
    type,
    meta,
    status = "idle",
    progress,
    error,
    icon,
    href,
    extra,
    disabled = false,
    onPreview,
    onRemove,
    onRetry,
    labels = {},
    className,
    ...rest
  } = props;
  const glyph = icon ?? fileIcon(name, type);
  const uploading = status === "uploading";
  const failed = status === "error";
  const uploadingText = labels.uploading ?? ((value: number | undefined) => (value === undefined ? "Enviando…" : `Enviando… ${Math.round(value)}%`));
  const sizeText = size === undefined ? undefined : formatFileSize(size);
  const detail = failed
    ? error ?? "Falha no envio"
    : uploading
      ? uploadingText(progress)
      : meta ?? sizeText;

  return (
    <div
      {...rest}
      ref={ref}
      aria-busy={uploading || undefined}
      className={[style.file, failed ? style.fileError : undefined, className].filter(Boolean).join(" ")}
    >
      <span className={[style.fileIcon, glyph === "picture_as_pdf" ? style.pdf : undefined].filter(Boolean).join(" ")} aria-hidden="true">
        {typeof glyph === "string" ? symbol(failed ? "error" : glyph) : glyph}
      </span>
      <div className={style.fileText}>
        {href && !uploading ? (
          <a className={style.fileName} href={href} target="_blank" rel="noreferrer">
            {name}
          </a>
        ) : (
          <span className={style.fileName}>{name}</span>
        )}
        {detail && <span className={style.fileMeta}>{detail}</span>}
        {uploading && <LinearProgress className={style.fileProgress} value={progress} label={`${name}: ${uploadingText(progress)}`} />}
      </div>
      {extra && <div className={style.fileExtra}>{extra}</div>}
      <div className={style.fileActions}>
        {failed && onRetry && (
          <IconButton size="small" icon={symbol("refresh")} label={(labels.retry ?? ((n: string) => `Enviar ${n} de novo`))(name)} disabled={disabled} onClick={onRetry} />
        )}
        {onPreview && !uploading && !failed && (
          <IconButton size="small" icon={symbol("visibility")} label={(labels.preview ?? ((n: string) => `Visualizar ${n}`))(name)} disabled={disabled} onClick={onPreview} />
        )}
        {onRemove && (
          <IconButton size="small" icon={symbol(uploading ? "close" : "delete")} label={(labels.remove ?? ((n: string) => `Remover ${n}`))(name)} disabled={disabled} onClick={onRemove} />
        )}
      </div>
    </div>
  );
});
