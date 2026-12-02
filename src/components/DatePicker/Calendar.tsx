import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { IconButton } from "../IconButton";
import {
  WEEKDAYS,
  dayLabel,
  fromIso,
  isDisabled,
  monthGrid,
  monthLabel,
  shift,
  shiftMonth,
  toIso,
  today,
  weekday,
  type CalendarDay,
  type DateRules,
} from "./dates";
import style from "./DatePicker.module.css";

export interface CalendarProps {
  rules: DateRules;
  selected?: string | null;
  rangeStart?: string | null;
  rangeEnd?: string | null;
  initial?: string | null;
  autoFocus?: boolean;
  label: string;
  onSelect(date: string): void;
}

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

export function Calendar(props: CalendarProps) {
  const { rules, selected, rangeStart, rangeEnd, initial, autoFocus = false, label, onSelect } = props;
  const now = today();
  const nowIso = toIso(now);
  const start = fromIso(initial) ?? fromIso(selected) ?? fromIso(rangeStart) ?? clampToRules(now, rules);
  const [focused, setFocused] = useState<CalendarDay>(start);
  const [view, setView] = useState<"days" | "years">("days");
  const gridRef = useRef<HTMLTableElement>(null);
  const yearsRef = useRef<HTMLDivElement>(null);
  const moved = useRef(autoFocus);

  useEffect(() => {
    if (!moved.current || view !== "days") return;
    gridRef.current?.querySelector<HTMLElement>(`[data-date="${toIso(focused)}"]`)?.focus();
  }, [focused, view]);

  useLayoutEffect(() => {
    if (view !== "years") return;
    const current = yearsRef.current?.querySelector<HTMLElement>(`[data-year="${focused.year}"]`);
    current?.focus();
    if (typeof current?.scrollIntoView === "function") current.scrollIntoView({ block: "center" });
  }, [view, focused.year]);

  const minDay = fromIso(rules.min);
  const maxDay = fromIso(rules.max);
  const firstYear = minDay?.year ?? now.year - 100;
  const lastYear = maxDay?.year ?? now.year + 20;
  const prevDisabled = minDay !== null && (focused.year < minDay.year || (focused.year === minDay.year && focused.month <= minDay.month));
  const nextDisabled = maxDay !== null && (focused.year > maxDay.year || (focused.year === maxDay.year && focused.month >= maxDay.month));

  const move = (next: CalendarDay) => {
    moved.current = true;
    setFocused(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTableElement>) => {
    const steps: Record<string, () => CalendarDay> = {
      ArrowLeft: () => shift(focused, -1),
      ArrowRight: () => shift(focused, 1),
      ArrowUp: () => shift(focused, -7),
      ArrowDown: () => shift(focused, 7),
      Home: () => shift(focused, -weekday(focused)),
      End: () => shift(focused, 6 - weekday(focused)),
      PageUp: () => shiftMonth(focused, event.shiftKey ? -12 : -1),
      PageDown: () => shiftMonth(focused, event.shiftKey ? 12 : 1),
    };
    if (steps[event.key]) {
      event.preventDefault();
      move(steps[event.key]());
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const iso = toIso(focused);
      if (!isDisabled(iso, rules)) onSelect(iso);
    }
  };

  const inRange = (iso: string) => Boolean(rangeStart && rangeEnd && iso > rangeStart && iso < rangeEnd);

  return (
    <div className={style.calendar}>
      <div className={style.header}>
        <button
          type="button"
          className={style.period}
          aria-label={view === "days" ? `${monthLabel(focused.year, focused.month)}, escolher ano` : "Voltar para os dias"}
          onClick={() => setView((current) => (current === "days" ? "years" : "days"))}
        >
          {monthLabel(focused.year, focused.month)}
          <span aria-hidden="true" className={`material-symbols-rounded ${style.periodIcon}`}>
            {view === "days" ? "arrow_drop_down" : "arrow_drop_up"}
          </span>
        </button>
        {view === "days" && (
          <span className={style.nav}>
            <IconButton label="Mês anterior" icon={symbol("chevron_left")} disabled={prevDisabled} onClick={() => move(shiftMonth(focused, -1))} />
            <IconButton label="Próximo mês" icon={symbol("chevron_right")} disabled={nextDisabled} onClick={() => move(shiftMonth(focused, 1))} />
          </span>
        )}
      </div>

      {view === "years" ? (
        <div ref={yearsRef} className={style.years} role="group" aria-label="Anos">
          {Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index).map((year) => (
            <button
              key={year}
              type="button"
              data-year={year}
              aria-pressed={year === focused.year}
              className={[style.year, year === now.year ? style.current : undefined].filter(Boolean).join(" ")}
              onClick={() => {
                moved.current = true;
                setFocused(clampToRules({ ...focused, day: Math.min(focused.day, 28), year }, rules));
                setView("days");
              }}
            >
              {year}
            </button>
          ))}
        </div>
      ) : (
        <table ref={gridRef} role="grid" aria-label={`${label}, ${monthLabel(focused.year, focused.month)}`} className={style.grid} onKeyDown={handleKeyDown}>
          <thead>
            <tr>
              {WEEKDAYS.map((day) => (
                <th key={day.long} scope="col" abbr={day.long} className={style.weekday}>
                  {day.short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {monthGrid(focused.year, focused.month).map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((day, index) => {
                  if (!day) return <td key={index} className={style.empty} />;
                  const iso = toIso(day);
                  const disabled = isDisabled(iso, rules);
                  const chosen = iso === selected || iso === rangeStart || iso === rangeEnd;
                  const isFocused = iso === toIso(focused);
                  return (
                    <td
                      key={iso}
                      role="gridcell"
                      data-date={iso}
                      tabIndex={isFocused ? 0 : -1}
                      aria-selected={chosen}
                      aria-disabled={disabled || undefined}
                      aria-current={iso === nowIso ? "date" : undefined}
                      aria-label={dayLabel(day)}
                      className={[
                        style.day,
                        chosen ? style.selected : undefined,
                        iso === nowIso ? style.today : undefined,
                        inRange(iso) ? style.inRange : undefined,
                        iso === rangeStart && rangeEnd ? style.rangeStart : undefined,
                        iso === rangeEnd && rangeStart ? style.rangeEnd : undefined,
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onClick={() => {
                        move(day);
                        if (!disabled) onSelect(iso);
                      }}
                    >
                      <span className={style.dayLabel}>{day.day}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function clampToRules(day: CalendarDay, rules: DateRules): CalendarDay {
  const iso = toIso(day);
  if (rules.min && iso < rules.min.slice(0, 10)) return fromIso(rules.min) ?? day;
  if (rules.max && iso > rules.max.slice(0, 10)) return fromIso(rules.max) ?? day;
  return day;
}
