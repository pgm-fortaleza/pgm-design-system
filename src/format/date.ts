export type DateInput = Date | string | number | null | undefined;

export interface DateFormatOptions {
  withTime?: boolean;
  timeSeparator?: string;
  fallback?: string;
}

const pad = (value: number) => String(value).padStart(2, "0");

function build(year: number, month: number, day: number, hour = 0, minute = 0) {
  const date = new Date(year, month - 1, day, hour, minute);
  const valid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day &&
    date.getHours() === hour &&
    date.getMinutes() === minute;
  return valid ? date : null;
}

export function parseDate(value: string | null | undefined): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?$/.exec((value ?? "").trim());
  if (!match) return null;
  const [, day, month, year, hour, minute] = match;
  return build(Number(year), Number(month), Number(day), Number(hour ?? 0), Number(minute ?? 0));
}

export function toDate(value: DateInput): Date | null {
  if (value === null || value === undefined || value === "") return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === "number") return toDate(new Date(value));
  const text = value.trim();
  const isoDay = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (isoDay) return build(Number(isoDay[1]), Number(isoDay[2]), Number(isoDay[3]));
  if (/^\d{2}\/\d{2}\/\d{4}/.test(text)) return parseDate(text);
  return toDate(new Date(text));
}

export function formatDate(value: DateInput, options: DateFormatOptions = {}): string {
  const date = toDate(value);
  if (!date) return options.fallback ?? "";
  const day = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
  return options.withTime ? `${day}${options.timeSeparator ?? " "}${formatTime(date)}` : day;
}

export function formatTime(value: DateInput, options: Pick<DateFormatOptions, "fallback"> = {}): string {
  const date = toDate(value);
  if (!date) return options.fallback ?? "";
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function formatMonthYear(value: DateInput, options: Pick<DateFormatOptions, "fallback"> = {}): string {
  const date = toDate(value);
  if (!date) return options.fallback ?? "";
  return new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(date);
}

export function toIsoDate(value: DateInput): string {
  const date = toDate(value);
  if (!date) return "";
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function maskDate(value: string | null | undefined): string {
  const digits = (value ?? "").replace(/\D/g, "").slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean).join("/");
}

export function maskDateTime(value: string | null | undefined): string {
  const digits = (value ?? "").replace(/\D/g, "").slice(0, 12);
  const date = maskDate(digits.slice(0, 8));
  const time = [digits.slice(8, 10), digits.slice(10, 12)].filter(Boolean).join(":");
  return time ? `${date} ${time}` : date;
}
