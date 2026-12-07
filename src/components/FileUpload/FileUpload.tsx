import {
  forwardRef,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { Button } from "../Button";
import { mergeRefs } from "../internal/mergeRefs";
import { useStableId } from "../internal/useStableId";
import { FileItem, type FileItemLabels, type FileItemStatus } from "./FileItem";
import { validateFiles, type FileRejection } from "./files";
import style from "./FileUpload.module.css";

export type FileUploadVariant = "dropzone" | "button";

export interface FileUploadItem {
  key: string | number;
  name: string;
  size?: number;
  type?: string;
  meta?: ReactNode;
  status?: FileItemStatus;
  progress?: number;
  error?: ReactNode;
  href?: string;
  extra?: ReactNode;
}

export interface FileUploadMessages {
  type?(file: File): string;
  size?(file: File, maxSize: number): string;
  count?(file: File, maxFiles: number): string;
}

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "accept" | "multiple" | "onChange" | "disabled" | "value"> & {
  [key: `data-${string}`]: string | undefined;
};

export interface FileUploadProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "children"> {
  onFilesAdd(files: File[]): void;
  files?: ReadonlyArray<FileUploadItem>;
  onRemove?(item: FileUploadItem): void;
  onPreview?(item: FileUploadItem): void;
  onRetry?(item: FileUploadItem): void;
  onReject?(rejections: FileRejection[]): void;
  label?: ReactNode;
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  maxFiles?: number;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  variant?: FileUploadVariant;
  dropText?: ReactNode;
  browseText?: ReactNode;
  buttonLabel?: ReactNode;
  icon?: string;
  supportingText?: ReactNode;
  error?: boolean | string;
  messages?: FileUploadMessages;
  fileLabels?: FileItemLabels;
  inputProps?: InputProps;
}

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

export const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>(function FileUpload(props, forwardedRef) {
  const {
    onFilesAdd,
    files = [],
    onRemove,
    onPreview,
    onRetry,
    onReject,
    label,
    accept,
    multiple = true,
    maxSize,
    maxFiles,
    disabled = false,
    required,
    name,
    variant = "dropzone",
    dropText,
    browseText = "selecione no computador",
    buttonLabel,
    icon = "upload_file",
    supportingText,
    error,
    messages = {},
    fileLabels,
    inputProps,
    id: idProp,
    className,
    ...rest
  } = props;
  const id = useStableId(idProp);
  const input = useRef<HTMLInputElement>(null);
  const setInputRef = useMemo(() => mergeRefs(input, forwardedRef), [forwardedRef]);
  const depth = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [rejections, setRejections] = useState<FileRejection[]>([]);
  const full = maxFiles !== undefined && files.length >= maxFiles;
  const inactive = disabled || full;
  const errorText = typeof error === "string" && error ? error : undefined;
  const invalid = Boolean(error);

  const receive = (list: FileList | null) => {
    if (inactive || !list || list.length === 0) return;
    const incoming = multiple ? Array.from(list) : Array.from(list).slice(0, 1);
    const { accepted, rejected } = validateFiles(incoming, {
      accept,
      maxSize,
      maxFiles,
      current: files.length,
      typeMessage: messages.type,
      sizeMessage: messages.size,
      countMessage: messages.count,
    });
    setRejections(rejected);
    if (rejected.length) onReject?.(rejected);
    if (accepted.length) onFilesAdd(accepted);
  };

  const browse = () => {
    if (!inactive) input.current?.click();
  };

  const dragHandlers =
    variant === "dropzone"
      ? {
          onDragEnter: (event: DragEvent<HTMLDivElement>) => {
            event.preventDefault();
            if (inactive) return;
            depth.current += 1;
            setDragging(true);
          },
          onDragOver: (event: DragEvent<HTMLDivElement>) => {
            event.preventDefault();
            if (!inactive) event.dataTransfer.dropEffect = "copy";
          },
          onDragLeave: () => {
            depth.current = Math.max(0, depth.current - 1);
            if (depth.current === 0) setDragging(false);
          },
          onDrop: (event: DragEvent<HTMLDivElement>) => {
            event.preventDefault();
            depth.current = 0;
            setDragging(false);
            receive(event.dataTransfer.files);
          },
        }
      : {};

  const helperId = `${id}-helper`;
  const labelId = `${id}-label`;
  const helper = errorText ?? supportingText;
  const dropDefault = multiple ? "Arraste arquivos aqui ou" : "Arraste o arquivo aqui ou";

  return (
    <div
      {...rest}
      role="group"
      aria-labelledby={label ? labelId : undefined}
      className={[style.upload, invalid ? style.invalid : undefined, disabled ? style.disabled : undefined, className].filter(Boolean).join(" ")}
    >
      {label && (
        <span id={labelId} className={style.label}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </span>
      )}
      <input
        {...inputProps}
        ref={setInputRef}
        id={id}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        disabled={inactive}
        required={required && files.length === 0}
        tabIndex={-1}
        aria-hidden="true"
        className={style.input}
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          receive(event.target.files);
          event.target.value = "";
        }}
      />
      {variant === "dropzone" ? (
        <div
          {...dragHandlers}
          className={[style.dropzone, dragging ? style.dragging : undefined, inactive ? style.dropzoneInactive : undefined].filter(Boolean).join(" ")}
          onClick={(event) => {
            if ((event.target as Element).closest("button")) return;
            browse();
          }}
        >
          <span className={style.dropIcon} aria-hidden="true">
            {symbol(icon)}
          </span>
          <span className={style.dropText}>
            {dropText ?? dropDefault}{" "}
            <button
              type="button"
              className={style.browse}
              disabled={inactive}
              aria-describedby={helper ? helperId : undefined}
              onClick={browse}
            >
              {browseText}
            </button>
          </span>
          {helper && (
            <span id={helperId} className={errorText ? style.errorText : style.dropHint}>
              {helper}
            </span>
          )}
        </div>
      ) : (
        <div className={style.buttonRow}>
          <Button variant="outlined" icon={symbol("attach_file")} disabled={inactive} aria-describedby={helper ? helperId : undefined} onClick={browse}>
            {buttonLabel ?? (multiple ? "Anexar arquivos" : "Anexar arquivo")}
          </Button>
          {helper && (
            <span id={helperId} className={errorText ? style.errorText : style.hint}>
              {helper}
            </span>
          )}
        </div>
      )}
      <div role="alert" className={style.rejections}>
        {rejections.length > 0 && (
          <ul className={style.rejectionList}>
            {rejections.map((item, index) => (
              <li key={`${item.file.name}-${index}`}>
                <strong>{item.file.name}</strong>: {item.message}
              </li>
            ))}
          </ul>
        )}
      </div>
      {files.length > 0 && (
        <ul className={style.list}>
          {files.map((item) => (
            <li key={item.key}>
              <FileItem
                name={item.name}
                size={item.size}
                type={item.type}
                meta={item.meta}
                status={item.status}
                progress={item.progress}
                error={item.error}
                href={item.href}
                extra={item.extra}
                disabled={disabled}
                labels={fileLabels}
                onRemove={onRemove ? () => onRemove(item) : undefined}
                onPreview={onPreview ? () => onPreview(item) : undefined}
                onRetry={onRetry ? () => onRetry(item) : undefined}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
