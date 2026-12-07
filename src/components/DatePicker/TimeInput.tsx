import { forwardRef, useState, type KeyboardEvent } from "react";
import { useStableId } from "../internal/useStableId";
import style from "./DatePicker.module.css";

export interface TimeValue {
  hours: number;
  minutes: number;
}

export interface TimeInputProps {
  value: TimeValue;
  onChange(value: TimeValue): void;
  minuteStep?: number;
  error?: string;
  label?: string;
}

const pad = (value: number) => String(value).padStart(2, "0");

export const TimeInput = forwardRef<HTMLInputElement, TimeInputProps>(function TimeInput(props, ref) {
  const { value, onChange, minuteStep = 1, error, label = "Horário" } = props;
  const id = useStableId();
  const [hoursText, setHoursText] = useState<string | null>(null);
  const [minutesText, setMinutesText] = useState<string | null>(null);

  const step = (part: "hours" | "minutes", direction: 1 | -1) => {
    if (part === "hours") onChange({ ...value, hours: (value.hours + direction + 24) % 24 });
    else {
      const next = Math.floor(value.minutes / minuteStep) * minuteStep + direction * minuteStep;
      onChange({ ...value, minutes: (next + 60) % 60 });
    }
  };

  const keys = (part: "hours" | "minutes") => (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      step(part, event.key === "ArrowUp" ? 1 : -1);
    }
  };

  const commit = (part: "hours" | "minutes", text: string) => {
    const number = Number(text.replace(/\D/g, ""));
    if (text === "" || Number.isNaN(number)) return;
    if (part === "hours") onChange({ ...value, hours: Math.min(number, 23) });
    else onChange({ ...value, minutes: Math.min(Math.round(Math.min(number, 59) / minuteStep) * minuteStep, 60 - minuteStep) });
  };

  return (
    <div className={style.time} role="group" aria-labelledby={`${id}-label`} aria-describedby={error ? `${id}-error` : undefined}>
      <span id={`${id}-label`} className={style.timeLabel}>
        {label}
      </span>
      <div className={style.timeFields}>
        <label className={style.timePart}>
          <input
            ref={ref}
            className={style.timeBox}
            inputMode="numeric"
            maxLength={2}
            aria-label="Hora"
            value={hoursText ?? pad(value.hours)}
            onFocus={(event) => event.currentTarget.select()}
            onChange={(event) => {
              setHoursText(event.target.value);
              if (event.target.value.length === 2) commit("hours", event.target.value);
            }}
            onBlur={(event) => {
              commit("hours", event.target.value);
              setHoursText(null);
            }}
            onKeyDown={keys("hours")}
          />
          <span className={style.timeHint}>Hora</span>
        </label>
        <span aria-hidden="true" className={style.timeSeparator}>
          :
        </span>
        <label className={style.timePart}>
          <input
            className={style.timeBox}
            inputMode="numeric"
            maxLength={2}
            aria-label="Minuto"
            value={minutesText ?? pad(value.minutes)}
            onFocus={(event) => event.currentTarget.select()}
            onChange={(event) => {
              setMinutesText(event.target.value);
              if (event.target.value.length === 2) commit("minutes", event.target.value);
            }}
            onBlur={(event) => {
              commit("minutes", event.target.value);
              setMinutesText(null);
            }}
            onKeyDown={keys("minutes")}
          />
          <span className={style.timeHint}>Minuto</span>
        </label>
      </div>
      {error && (
        <span id={`${id}-error`} className={style.timeError} role="alert">
          {error}
        </span>
      )}
    </div>
  );
});
