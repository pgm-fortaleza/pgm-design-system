export interface DateRules {
  min?: string;
  max?: string;
  disabledWeekdays?: ReadonlyArray<number>;
  disabledDates?: ReadonlyArray<string>;
  isDateDisabled?(date: string): boolean;
}

export interface CalendarDay {
  year: number;
  month: number;
  day: number;
}

const pad = (value: number, size = 2) => String(value).padStart(size, "0");

export function toIso({ year, month, day }: CalendarDay) {
  return `${pad(year, 4)}-${pad(month + 1)}-${pad(day)}`;
}

export function fromIso(iso: string | null | undefined): CalendarDay | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso ?? "");
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, month, day, 12);
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null;
  return { year, month, day };
}

export function shift(day: CalendarDay, days: number): CalendarDay {
  const date = new Date(day.year, day.month, day.day + days, 12);
  return { year: date.getFullYear(), month: date.getMonth(), day: date.getDate() };
}

export function shiftMonth(day: CalendarDay, months: number): CalendarDay {
  const first = new Date(day.year, day.month + months, 1, 12);
  const last = daysInMonth(first.getFullYear(), first.getMonth());
  return { year: first.getFullYear(), month: first.getMonth(), day: Math.min(day.day, last) };
}

export function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0, 12).getDate();
}

export function weekday(day: CalendarDay) {
  return new Date(day.year, day.month, day.day, 12).getDay();
}

export function today(): CalendarDay {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth(), day: now.getDate() };
}

export function isDisabled(iso: string, rules: DateRules) {
  const day = fromIso(iso);
  if (!day) return true;
  if (rules.min && iso < rules.min.slice(0, 10)) return true;
  if (rules.max && iso > rules.max.slice(0, 10)) return true;
  if (rules.disabledWeekdays?.includes(weekday(day))) return true;
  if (rules.disabledDates?.includes(iso)) return true;
  return Boolean(rules.isDateDisabled?.(iso));
}

export function monthGrid(year: number, month: number): Array<Array<CalendarDay | null>> {
  const first = weekday({ year, month, day: 1 });
  const total = daysInMonth(year, month);
  const cells: Array<CalendarDay | null> = Array.from({ length: first }, () => null);
  for (let day = 1; day <= total; day += 1) cells.push({ year, month, day });
  while (cells.length % 7 !== 0) cells.push(null);
  const rows: Array<Array<CalendarDay | null>> = [];
  for (let index = 0; index < cells.length; index += 7) rows.push(cells.slice(index, index + 7));
  return rows;
}

export function digits(text: string) {
  return text.replace(/\D/g, "");
}

export function maskDate(text: string, withTime = false) {
  const raw = digits(text).slice(0, withTime ? 12 : 8);
  let out = raw.slice(0, 2);
  if (raw.length > 2) out += `/${raw.slice(2, 4)}`;
  if (raw.length > 4) out += `/${raw.slice(4, 8)}`;
  if (withTime && raw.length > 8) out += ` ${raw.slice(8, 10)}`;
  if (withTime && raw.length > 10) out += `:${raw.slice(10, 12)}`;
  return out;
}

export function maskRange(text: string, withTime = false) {
  const size = withTime ? 12 : 8;
  const raw = digits(text).slice(0, size * 2);
  const start = maskDate(raw.slice(0, size), withTime);
  return raw.length > size ? `${start} – ${maskDate(raw.slice(size), withTime)}` : start;
}

export function displayToIso(text: string, withTime = false): string | null {
  const raw = digits(text);
  if (raw.length !== (withTime ? 12 : 8)) return null;
  const date = `${raw.slice(4, 8)}-${raw.slice(2, 4)}-${raw.slice(0, 2)}`;
  if (!fromIso(date)) return null;
  if (!withTime) return date;
  const hours = Number(raw.slice(8, 10));
  const minutes = Number(raw.slice(10, 12));
  if (hours > 23 || minutes > 59) return null;
  return `${date}T${raw.slice(8, 10)}:${raw.slice(10, 12)}`;
}

export function isoToDisplay(iso: string | null | undefined) {
  const day = fromIso(iso);
  if (!day || !iso) return "";
  const date = `${pad(day.day)}/${pad(day.month + 1)}/${pad(day.year, 4)}`;
  const time = /T(\d{2}):(\d{2})/.exec(iso);
  return time ? `${date} ${time[1]}:${time[2]}` : date;
}

export function timeOf(iso: string | null | undefined) {
  const match = /T(\d{2}):(\d{2})/.exec(iso ?? "");
  return match ? { hours: Number(match[1]), minutes: Number(match[2]) } : null;
}

export function withTime(date: string, hours: number, minutes: number) {
  return `${date.slice(0, 10)}T${pad(hours)}:${pad(minutes)}`;
}

export function timeAllowed(iso: string, rules: { min?: string; max?: string; minTime?: string; maxTime?: string }) {
  const time = iso.slice(11, 16);
  if (rules.minTime && time < rules.minTime) return false;
  if (rules.maxTime && time > rules.maxTime) return false;
  if (rules.min && rules.min.length > 10 && iso < rules.min) return false;
  if (rules.max && rules.max.length > 10 && iso > rules.max) return false;
  return true;
}

export function daysBetween(start: string, end: string) {
  const a = fromIso(start);
  const b = fromIso(end);
  if (!a || !b) return 0;
  const ms = new Date(b.year, b.month, b.day, 12).getTime() - new Date(a.year, a.month, a.day, 12).getTime();
  return Math.round(ms / 86400000);
}

const monthFormat = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });
const dayFormat = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export function monthLabel(year: number, month: number) {
  const text = monthFormat.format(new Date(year, month, 1, 12));
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function dayLabel(day: CalendarDay) {
  return dayFormat.format(new Date(day.year, day.month, day.day, 12));
}

export const WEEKDAYS = [
  { short: "D", long: "domingo" },
  { short: "S", long: "segunda-feira" },
  { short: "T", long: "terça-feira" },
  { short: "Q", long: "quarta-feira" },
  { short: "Q", long: "quinta-feira" },
  { short: "S", long: "sexta-feira" },
  { short: "S", long: "sábado" },
];
