import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { Field } from "../internal/Field";
import { mergeRefs } from "../internal/mergeRefs";
import { useStableId } from "../internal/useStableId";
import { Calendar } from "./Calendar";
import {
  daysBetween,
  digits,
  displayToIso,
  isDisabled,
  isoToDisplay,
  maskDate,
  maskRange,
  timeAllowed,
  timeOf,
  withTime as joinTime,
  type DateRules,
} from "./dates";
import { Surface, isCoarsePointer } from "./Surface";
import { TimeInput, type TimeValue } from "./TimeInput";
import style from "./DatePicker.module.css";

interface CommonProps
  extends DateRules,
    Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "min" | "max" | "type" | "children" | "size" | "label"> {
  label: ReactNode;
  id?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean | string;
  supportingText?: ReactNode;
  placeholder?: string;
  density?: 0 | -1 | -2;
  className?: string;
  invalidText?: string;
  unavailableText?: string;
  openLabel?: string;
  onBlur?(event: FocusEvent<HTMLInputElement>): void;
}

export interface DatePickerProps extends CommonProps {
  value: string | null;
  onChange(value: string | null): void;
  withTime?: boolean;
  minuteStep?: number;
  minTime?: string;
  maxTime?: string;
  unavailableTimeText?: string;
}

export interface DateRange {
  start: string | null;
  end: string | null;
}

export interface DateRangePickerProps extends CommonProps {
  value: DateRange;
  onChange(value: DateRange): void;
  minDays?: number;
  maxDays?: number;
  withTime?: boolean;
  minuteStep?: number;
  defaultStartTime?: string;
  defaultEndTime?: string;
  startTimeLabel?: string;
  endTimeLabel?: string;
}

type Problem = "invalid" | "unavailable" | null;

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

function rulesOf(props: DateRules): DateRules {
  return {
    min: props.min,
    max: props.max,
    disabledWeekdays: props.disabledWeekdays,
    disabledDates: props.disabledDates,
    isDateDisabled: props.isDateDisabled,
  };
}

function shownError(error: boolean | string | undefined, problem: Problem, invalidText: string, unavailableText: string) {
  if (typeof error === "string" && error) return error;
  if (problem === "invalid") return invalidText;
  if (problem === "unavailable") return unavailableText;
  return error;
}

function parseTime(text: string | undefined): TimeValue | null {
  const match = /^(\d{2}):(\d{2})$/.exec(text ?? "");
  return match ? { hours: Number(match[1]), minutes: Number(match[2]) } : null;
}

export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(function DatePicker(props, ref) {
  const {
    label,
    id: idProp,
    name,
    value,
    onChange,
    withTime = false,
    minuteStep = 1,
    minTime,
    maxTime,
    required,
    disabled,
    readOnly,
    error,
    supportingText,
    placeholder,
    density,
    className,
    invalidText = withTime ? "Data e hora inválidas" : "Data inválida",
    unavailableText = "Data indisponível",
    unavailableTimeText = "Horário indisponível",
    openLabel = "Abrir calendário",
    onBlur,
    onKeyDown,
    style: inline,
    min: _min,
    max: _max,
    disabledWeekdays: _disabledWeekdays,
    disabledDates: _disabledDates,
    isDateDisabled: _isDateDisabled,
    ...rest
  } = props;
  const rules = rulesOf(props);
  const id = useStableId(idProp);
  const input = useRef<HTMLInputElement>(null);
  const container = useRef<HTMLDivElement | null>(null);
  const hours = useRef<HTMLInputElement>(null);
  const last = useRef(value);
  const [text, setText] = useState(() => isoToDisplay(value));
  const [problem, setProblem] = useState<Problem>(null);
  const [open, setOpen] = useState(false);
  const [modal, setModal] = useState(false);
  const [draftDate, setDraftDate] = useState<string | null>(null);
  const [draftTime, setDraftTime] = useState<TimeValue>({ hours: 0, minutes: 0 });
  const [timeError, setTimeError] = useState<string | undefined>();

  useEffect(() => {
    if (value === last.current) return;
    last.current = value;
    setText(isoToDisplay(value));
    setProblem(null);
  }, [value]);

  const emit = (next: string | null) => {
    if (next === last.current) return;
    last.current = next;
    onChange(next);
  };

  const allowed = (iso: string) =>
    !isDisabled(iso.slice(0, 10), rules) && (!withTime || timeAllowed(iso, { min: props.min, max: props.max, minTime, maxTime }));

  const accept = (iso: string) => {
    emit(iso);
    setText(isoToDisplay(iso));
    setProblem(null);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const masked = maskDate(event.target.value, withTime);
    setText(masked);
    const count = digits(masked).length;
    if (count < (withTime ? 12 : 8)) {
      setProblem(null);
      emit(null);
      return;
    }
    const iso = displayToIso(masked, withTime);
    if (!iso) {
      setProblem("invalid");
      emit(null);
    } else if (!allowed(iso)) {
      setProblem("unavailable");
      emit(null);
    } else {
      setProblem(null);
      emit(iso);
    }
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    const count = digits(text).length;
    if (count > 0 && count < (withTime ? 12 : 8)) setProblem("invalid");
    onBlur?.(event);
  };

  const openPicker = () => {
    if (disabled || readOnly) return;
    setDraftDate(value?.slice(0, 10) ?? null);
    setDraftTime(timeOf(value) ?? parseTime(minTime) ?? { hours: 0, minutes: 0 });
    setTimeError(undefined);
    setModal(isCoarsePointer());
    setOpen(true);
  };

  const close = (restore: boolean) => {
    setOpen(false);
    if (restore) input.current?.focus();
  };

  const selectDay = (iso: string) => {
    if (!withTime) {
      accept(iso);
      close(true);
      return;
    }
    setDraftDate(iso);
    setTimeError(undefined);
    requestAnimationFrame(() => hours.current?.focus());
  };

  const confirm = () => {
    if (!draftDate) return;
    const iso = joinTime(draftDate, draftTime.hours, draftTime.minutes);
    if (!allowed(iso)) {
      setTimeError(unavailableTimeText);
      return;
    }
    accept(iso);
    close(true);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.altKey && event.key === "ArrowDown") {
      event.preventDefault();
      openPicker();
    }
  };

  return (
    <>
      <Field
        id={id}
        label={label}
        required={required}
        disabled={disabled}
        error={shownError(error, problem, invalidText, unavailableText)}
        supportingText={supportingText}
        placeholder={placeholder ?? (withTime ? "dd/mm/aaaa hh:mm" : "dd/mm/aaaa")}
        density={density}
        className={className}
        style={inline}
        focused={open}
        containerRef={(element) => {
          container.current = element;
        }}
        trailing={
          <IconButton
            label={openLabel}
            icon={symbol(withTime ? "event_upcoming" : "calendar_today")}
            disabled={disabled || readOnly}
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={openPicker}
          />
        }
      >
        {(control) => (
          <input
            {...rest}
            {...control}
            ref={mergeRefs(ref, input)}
            inputMode="numeric"
            autoComplete="off"
            value={text}
            required={required}
            disabled={disabled}
            readOnly={readOnly}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyDown={(event) => {
              onKeyDown?.(event);
              if (!event.defaultPrevented) handleKeyDown(event);
            }}
          />
        )}
      </Field>
      {name && <input type="hidden" name={name} value={value ?? ""} />}
      <Surface
        open={open}
        modal={modal}
        anchor={container}
        title={withTime ? "Escolher data e hora" : "Escolher data"}
        onClose={close}
        actions={
          withTime ? (
            <>
              <Button variant="text" onClick={() => close(true)}>
                Cancelar
              </Button>
              <Button variant="text" disabled={!draftDate} onClick={confirm}>
                OK
              </Button>
            </>
          ) : undefined
        }
      >
        <Calendar rules={rules} label={withTime ? "Data" : "Calendário"} selected={draftDate} autoFocus onSelect={selectDay} />
        {withTime && (
          <TimeInput
            ref={hours}
            value={draftTime}
            minuteStep={minuteStep}
            error={timeError}
            onChange={(next) => {
              setDraftTime(next);
              setTimeError(undefined);
            }}
          />
        )}
      </Surface>
    </>
  );
});

export const DateRangePicker = forwardRef<HTMLInputElement, DateRangePickerProps>(function DateRangePicker(props, ref) {
  const {
    label,
    id: idProp,
    name,
    value,
    onChange,
    minDays,
    maxDays,
    withTime = false,
    minuteStep = 1,
    defaultStartTime = "00:00",
    defaultEndTime = "23:59",
    startTimeLabel = "Horário de início",
    endTimeLabel = "Horário do fim",
    required,
    disabled,
    readOnly,
    error,
    supportingText,
    placeholder,
    density,
    className,
    invalidText = "Período inválido",
    unavailableText = "Período indisponível",
    openLabel = "Abrir calendário",
    onBlur,
    onKeyDown,
    style: inline,
    min: _min,
    max: _max,
    disabledWeekdays: _disabledWeekdays,
    disabledDates: _disabledDates,
    isDateDisabled: _isDateDisabled,
    ...rest
  } = props;
  const rules = rulesOf(props);
  const id = useStableId(idProp);
  const input = useRef<HTMLInputElement>(null);
  const container = useRef<HTMLDivElement | null>(null);
  const startHours = useRef<HTMLInputElement>(null);
  const last = useRef(value);
  const size = withTime ? 12 : 8;
  const display = (range: DateRange) =>
    range.start ? `${isoToDisplay(range.start)}${range.end ? ` – ${isoToDisplay(range.end)}` : ""}` : "";
  const [text, setText] = useState(() => display(value));
  const [problem, setProblem] = useState<Problem>(null);
  const [open, setOpen] = useState(false);
  const [modal, setModal] = useState(false);
  const [draft, setDraft] = useState<DateRange>({ start: null, end: null });
  const [startTime, setStartTime] = useState<TimeValue>({ hours: 0, minutes: 0 });
  const [endTime, setEndTime] = useState<TimeValue>({ hours: 23, minutes: 59 });
  const [timeError, setTimeError] = useState<string | undefined>();

  useEffect(() => {
    if (value.start === last.current.start && value.end === last.current.end) return;
    last.current = value;
    setText(display(value));
    setProblem(null);
  }, [value.start, value.end]);

  const emit = (next: DateRange) => {
    if (next.start === last.current.start && next.end === last.current.end) return;
    last.current = next;
    onChange(next);
  };

  const rangeOk = (start: string, end: string) => {
    const length = daysBetween(start, end) + 1;
    if (minDays !== undefined && length < minDays) return false;
    if (maxDays !== undefined && length > maxDays) return false;
    return true;
  };

  const timesOk = (start: string, end: string) =>
    !withTime || (timeAllowed(start, { min: props.min, max: props.max }) && timeAllowed(end, { min: props.min, max: props.max }));

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const masked = maskRange(event.target.value, withTime);
    setText(masked);
    const raw = digits(masked);
    const start = raw.length >= size ? displayToIso(raw.slice(0, size), withTime) : null;
    const end = raw.length === size * 2 ? displayToIso(raw.slice(size, size * 2), withTime) : null;

    if (raw.length < size) {
      setProblem(null);
      emit({ start: null, end: null });
      return;
    }
    if (!start || (raw.length === size * 2 && !end)) {
      setProblem("invalid");
      emit({ start: null, end: null });
      return;
    }
    if (isDisabled(start.slice(0, 10), rules) || (end && isDisabled(end.slice(0, 10), rules))) {
      setProblem("unavailable");
      emit({ start: null, end: null });
      return;
    }
    if (end && end < start) {
      setProblem("invalid");
      emit({ start: null, end: null });
      return;
    }
    if (end && (!rangeOk(start, end) || !timesOk(start, end))) {
      setProblem("unavailable");
      emit({ start: null, end: null });
      return;
    }
    setProblem(null);
    emit({ start, end });
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    const count = digits(text).length;
    if ((count > 0 && count < size) || (count > size && count < size * 2)) setProblem("invalid");
    onBlur?.(event);
  };

  const openPicker = () => {
    if (disabled || readOnly) return;
    setDraft({ start: value.start?.slice(0, 10) ?? null, end: value.end?.slice(0, 10) ?? null });
    setStartTime(timeOf(value.start) ?? parseTime(defaultStartTime) ?? { hours: 0, minutes: 0 });
    setEndTime(timeOf(value.end) ?? parseTime(defaultEndTime) ?? { hours: 23, minutes: 59 });
    setTimeError(undefined);
    setModal(isCoarsePointer());
    setOpen(true);
  };

  const close = (restore: boolean) => {
    setOpen(false);
    if (restore) input.current?.focus();
  };

  const choosingEnd = Boolean(draft.start && !draft.end);
  const calendarRules: DateRules = choosingEnd
    ? {
        ...rules,
        isDateDisabled: (iso) => {
          if (rules.isDateDisabled?.(iso)) return true;
          if (iso < draft.start!) return false;
          const length = daysBetween(draft.start!, iso) + 1;
          if (maxDays !== undefined && length > maxDays) return true;
          if (minDays !== undefined && length < minDays) return true;
          return false;
        },
      }
    : rules;

  const accept = (next: DateRange) => {
    setDraft(next);
    emit(next);
    setText(display(next));
    setProblem(null);
    close(true);
  };

  const selectDay = (iso: string) => {
    setTimeError(undefined);
    if (!draft.start || draft.end || iso < draft.start) {
      setDraft({ start: iso, end: null });
      return;
    }
    const next = { start: draft.start, end: iso };
    if (!withTime) {
      accept(next);
      return;
    }
    setDraft(next);
    requestAnimationFrame(() => startHours.current?.focus());
  };

  const confirm = () => {
    if (!draft.start || !draft.end) return;
    const start = joinTime(draft.start, startTime.hours, startTime.minutes);
    const end = joinTime(draft.end, endTime.hours, endTime.minutes);
    if (end < start) {
      setTimeError(invalidText);
      return;
    }
    if (!timesOk(start, end)) {
      setTimeError(unavailableText);
      return;
    }
    accept({ start, end });
  };

  return (
    <>
      <Field
        id={id}
        label={label}
        required={required}
        disabled={disabled}
        error={shownError(error, problem, invalidText, unavailableText)}
        supportingText={supportingText}
        placeholder={placeholder ?? (withTime ? "dd/mm/aaaa hh:mm – dd/mm/aaaa hh:mm" : "dd/mm/aaaa – dd/mm/aaaa")}
        density={density}
        className={className}
        style={inline}
        focused={open}
        containerRef={(element) => {
          container.current = element;
        }}
        trailing={
          <IconButton
            label={openLabel}
            icon={symbol("date_range")}
            disabled={disabled || readOnly}
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={openPicker}
          />
        }
      >
        {(control) => (
          <input
            {...rest}
            {...control}
            ref={mergeRefs(ref, input)}
            inputMode="numeric"
            autoComplete="off"
            value={text}
            required={required}
            disabled={disabled}
            readOnly={readOnly}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyDown={(event) => {
              onKeyDown?.(event);
              if (event.defaultPrevented) return;
              if (event.altKey && event.key === "ArrowDown") {
                event.preventDefault();
                openPicker();
              }
            }}
          />
        )}
      </Field>
      {name && (
        <>
          <input type="hidden" name={`${name}[start]`} value={value.start ?? ""} />
          <input type="hidden" name={`${name}[end]`} value={value.end ?? ""} />
        </>
      )}
      <Surface
        open={open}
        modal={modal}
        anchor={container}
        title={withTime ? "Escolher período e horários" : "Escolher período"}
        onClose={close}
        actions={
          withTime ? (
            <>
              <Button variant="text" onClick={() => close(true)}>
                Cancelar
              </Button>
              <Button variant="text" disabled={!draft.start || !draft.end} onClick={confirm}>
                OK
              </Button>
            </>
          ) : undefined
        }
      >
        <Calendar
          rules={calendarRules}
          label={choosingEnd ? "Escolha o fim do período" : "Escolha o início do período"}
          rangeStart={draft.start}
          rangeEnd={draft.end}
          initial={draft.end ?? draft.start}
          autoFocus
          onSelect={selectDay}
        />
        {withTime && (
          <div className={style.timeRange}>
            <TimeInput
              ref={startHours}
              label={startTimeLabel}
              value={startTime}
              minuteStep={minuteStep}
              onChange={(next) => {
                setStartTime(next);
                setTimeError(undefined);
              }}
            />
            <TimeInput
              label={endTimeLabel}
              value={endTime}
              minuteStep={minuteStep}
              error={timeError}
              onChange={(next) => {
                setEndTime(next);
                setTimeError(undefined);
              }}
            />
          </div>
        )}
      </Surface>
    </>
  );
});
