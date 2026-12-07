export type FileRejectionReason = "type" | "size" | "count";

export interface FileRejection {
  file: File;
  reason: FileRejectionReason;
  message: string;
}

export function formatFileSize(bytes: number) {
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  const digits = value >= 100 || unit === 0 ? 0 : 1;
  return `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: digits }).format(value)} ${units[unit]}`;
}

export function acceptsFile(file: File, accept: string | undefined) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = (file.type || "").toLowerCase();
  return accept
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith(".")) return name.endsWith(rule);
      if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1));
      return type === rule;
    });
}

export function fileIcon(name: string, type?: string) {
  const lower = name.toLowerCase();
  const mime = (type || "").toLowerCase();
  if (mime === "application/pdf" || lower.endsWith(".pdf")) return "picture_as_pdf";
  if (mime.startsWith("image/") || /\.(png|jpe?g|gif|webp|svg|bmp|tiff?)$/.test(lower)) return "image";
  if (/\.(xlsx?|csv|ods)$/.test(lower) || mime.includes("spreadsheet") || mime === "text/csv") return "table_view";
  if (/\.(docx?|odt|rtf|txt)$/.test(lower) || mime.includes("word")) return "description";
  if (/\.(zip|rar|7z|tar|gz)$/.test(lower)) return "folder_zip";
  return "draft";
}

export interface ValidateOptions {
  accept?: string;
  maxSize?: number;
  maxFiles?: number;
  current?: number;
  typeMessage?(file: File): string;
  sizeMessage?(file: File, maxSize: number): string;
  countMessage?(file: File, maxFiles: number): string;
}

export function validateFiles(files: ReadonlyArray<File>, options: ValidateOptions) {
  const { accept, maxSize, maxFiles, current = 0 } = options;
  const typeMessage = options.typeMessage ?? (() => "Tipo de arquivo não aceito");
  const sizeMessage = options.sizeMessage ?? ((_: File, max: number) => `Arquivo maior que ${formatFileSize(max)}`);
  const countMessage = options.countMessage ?? ((_: File, max: number) => (max === 1 ? "Envie só 1 arquivo" : `Envie no máximo ${max} arquivos`));
  const accepted: File[] = [];
  const rejected: FileRejection[] = [];
  for (const file of files) {
    if (!acceptsFile(file, accept)) rejected.push({ file, reason: "type", message: typeMessage(file) });
    else if (maxSize !== undefined && file.size > maxSize) rejected.push({ file, reason: "size", message: sizeMessage(file, maxSize) });
    else if (maxFiles !== undefined && current + accepted.length >= maxFiles) rejected.push({ file, reason: "count", message: countMessage(file, maxFiles) });
    else accepted.push(file);
  }
  return { accepted, rejected };
}
