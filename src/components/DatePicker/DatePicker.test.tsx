import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { DatePicker, DateRangePicker, type DatePickerProps, type DateRange } from "./DatePicker";

function Controlled(props: Partial<DatePickerProps> & { initial?: string | null; spy?(value: string | null): void }) {
  const { initial = null, spy, ...rest } = props;
  const [value, setValue] = useState<string | null>(initial);
  return (
    <DatePicker
      label="Data da audiência"
      {...rest}
      value={value}
      onChange={(next) => {
        setValue(next);
        spy?.(next);
      }}
    />
  );
}

describe("DatePicker", () => {
  it("masks typing and emits ISO dates", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled spy={spy} />);
    const input = screen.getByRole("textbox", { name: "Data da audiência" });
    await user.type(input, "15122026");
    expect(input).toHaveValue("15/12/2026");
    expect(spy).toHaveBeenLastCalledWith("2026-12-15");
  });

  it("flags invalid and unavailable dates typed by hand", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled spy={spy} disabledWeekdays={[0, 6]} />);
    const input = screen.getByRole("textbox", { name: "Data da audiência" });
    await user.type(input, "31022026");
    expect(input).toHaveAccessibleDescription("Data inválida");
    await user.clear(input);
    await user.type(input, "05122026");
    expect(input).toHaveAccessibleDescription("Data indisponível");
    expect(spy).not.toHaveBeenCalledWith("2026-12-05");
  });

  it("marks incomplete dates on blur", async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    const input = screen.getByRole("textbox", { name: "Data da audiência" });
    await user.type(input, "1512");
    await user.tab();
    expect(input).toHaveAccessibleDescription("Data inválida");
  });

  it("picks a day from the calendar and disables forbidden days", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled spy={spy} initial="2026-12-02" min="2026-12-02" disabledWeekdays={[0, 6]} disabledDates={["2026-12-25"]} />);
    await user.click(screen.getByRole("button", { name: "Abrir calendário" }));
    const grid = screen.getByRole("grid");
    expect(within(grid).getByRole("gridcell", { name: /, 1 de dezembro/ })).toHaveAttribute("aria-disabled", "true");
    expect(within(grid).getByRole("gridcell", { name: /, 5 de dezembro/ })).toHaveAttribute("aria-disabled", "true");
    expect(within(grid).getByRole("gridcell", { name: /, 25 de dezembro/ })).toHaveAttribute("aria-disabled", "true");
    await user.click(within(grid).getByRole("gridcell", { name: /, 5 de dezembro/ }));
    expect(screen.getByRole("grid")).toBeInTheDocument();
    await user.click(within(grid).getByRole("gridcell", { name: /, 10 de dezembro/ }));
    expect(spy).toHaveBeenLastCalledWith("2026-12-10");
    expect(screen.queryByRole("grid")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Data da audiência" })).toHaveValue("10/12/2026");
  });

  it("navigates the calendar with the keyboard", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled spy={spy} initial="2026-12-02" />);
    await user.click(screen.getByRole("button", { name: "Abrir calendário" }));
    expect(screen.getByRole("gridcell", { name: /, 2 de dezembro/ })).toHaveFocus();
    await user.keyboard("{ArrowRight}{ArrowDown}");
    expect(screen.getByRole("gridcell", { name: /, 10 de dezembro/ })).toHaveFocus();
    await user.keyboard("{PageDown}");
    expect(screen.getByRole("gridcell", { name: /, 10 de janeiro de 2027/ })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(spy).toHaveBeenLastCalledWith("2027-01-10");
  });

  it("closes the calendar with Escape", async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    await user.click(screen.getByRole("button", { name: "Abrir calendário" }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("grid")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Data da audiência" })).toHaveFocus();
  });

  it("chooses date and time in the same field", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled withTime spy={spy} initial="2026-12-02T09:00" minTime="08:00" maxTime="18:00" />);
    const input = screen.getByRole("textbox", { name: "Data da audiência" });
    expect(input).toHaveValue("02/12/2026 09:00");
    await user.click(screen.getByRole("button", { name: "Abrir calendário" }));
    await user.click(screen.getByRole("gridcell", { name: /, 3 de dezembro/ }));
    const hours = screen.getByRole("textbox", { name: "Hora" });
    await user.clear(hours);
    await user.type(hours, "19");
    await user.click(screen.getByRole("button", { name: "OK" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Horário indisponível");
    await user.clear(hours);
    await user.type(hours, "14");
    await user.type(screen.getByRole("textbox", { name: "Minuto" }), "{ArrowUp}");
    await user.click(screen.getByRole("button", { name: "OK" }));
    expect(spy).toHaveBeenLastCalledWith("2026-12-03T14:01");
    expect(input).toHaveValue("03/12/2026 14:01");
  });

  it("types date and time and respects the time window", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled withTime spy={spy} minTime="08:00" maxTime="18:00" />);
    const input = screen.getByRole("textbox", { name: "Data da audiência" });
    await user.type(input, "021220260700");
    expect(input).toHaveAccessibleDescription("Data indisponível");
    await user.clear(input);
    await user.type(input, "021220260930");
    expect(spy).toHaveBeenLastCalledWith("2026-12-02T09:30");
  });

  it("steps minutes by minuteStep", async () => {
    const user = userEvent.setup();
    render(<Controlled withTime initial="2026-12-02T09:00" minuteStep={15} />);
    await user.click(screen.getByRole("button", { name: "Abrir calendário" }));
    const minutes = screen.getByRole("textbox", { name: "Minuto" });
    await user.type(minutes, "{ArrowUp}{ArrowUp}");
    expect(minutes).toHaveValue("30");
  });

  it("keeps a hidden input for native forms", () => {
    const { container } = render(<Controlled name="data" initial="2026-12-02" />);
    expect(container.querySelector('input[type="hidden"][name="data"]')).toHaveValue("2026-12-02");
  });
});

function Range(props: { maxDays?: number; spy?(value: DateRange): void; disabledWeekdays?: number[]; withTime?: boolean }) {
  const [value, setValue] = useState<DateRange>({ start: null, end: null });
  return (
    <DateRangePicker
      label="Período"
      min="2026-12-01"
      maxDays={props.maxDays}
      disabledWeekdays={props.disabledWeekdays}
      withTime={props.withTime}
      value={value}
      onChange={(next) => {
        setValue(next);
        props.spy?.(next);
      }}
    />
  );
}

describe("DateRangePicker", () => {
  it("types a range", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Range spy={spy} />);
    const input = screen.getByRole("textbox", { name: "Período" });
    await user.type(input, "0112202615122026");
    expect(input).toHaveValue("01/12/2026 – 15/12/2026");
    expect(spy).toHaveBeenLastCalledWith({ start: "2026-12-01", end: "2026-12-15" });
  });

  it("rejects ranges longer than maxDays and reversed ranges", async () => {
    const user = userEvent.setup();
    render(<Range maxDays={7} />);
    const input = screen.getByRole("textbox", { name: "Período" });
    await user.type(input, "0112202615122026");
    expect(input).toHaveAccessibleDescription("Período indisponível");
    await user.clear(input);
    await user.type(input, "1512202601122026");
    expect(input).toHaveAccessibleDescription("Período inválido");
  });

  it("picks start and end in the calendar, limiting the end by maxDays", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Range maxDays={5} spy={spy} />);
    await user.click(screen.getByRole("button", { name: "Abrir calendário" }));
    await user.click(screen.getByRole("gridcell", { name: /, 2 de dezembro/ }));
    expect(screen.getByRole("gridcell", { name: /, 10 de dezembro/ })).toHaveAttribute("aria-disabled", "true");
    await user.click(screen.getByRole("gridcell", { name: /, 4 de dezembro/ }));
    expect(spy).toHaveBeenLastCalledWith({ start: "2026-12-02", end: "2026-12-04" });
    expect(screen.getByRole("textbox", { name: "Período" })).toHaveValue("02/12/2026 – 04/12/2026");
  });

  it("types a range with time", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Range spy={spy} withTime />);
    const input = screen.getByRole("textbox", { name: "Período" });
    await user.type(input, "011220260800051220261830");
    expect(input).toHaveValue("01/12/2026 08:00 – 05/12/2026 18:30");
    expect(spy).toHaveBeenLastCalledWith({ start: "2026-12-01T08:00", end: "2026-12-05T18:30" });
  });

  it("rejects an end time before the start time on the same day", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Range spy={spy} withTime />);
    const input = screen.getByRole("textbox", { name: "Período" });
    await user.type(input, "021220261400021220260900");
    expect(input).toHaveAccessibleDescription("Período inválido");
    expect(spy).not.toHaveBeenCalledWith(expect.objectContaining({ end: "2026-12-02T09:00" }));
  });

  it("picks days and times in the panel and confirms with OK", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Range spy={spy} withTime />);
    await user.click(screen.getByRole("button", { name: "Abrir calendário" }));
    await user.click(screen.getByRole("gridcell", { name: /, 2 de dezembro/ }));
    await user.click(screen.getByRole("gridcell", { name: /, 4 de dezembro/ }));
    expect(spy).not.toHaveBeenCalled();
    const start = screen.getByRole("group", { name: "Horário de início" });
    const hours = within(start).getByRole("textbox", { name: "Hora" });
    await user.clear(hours);
    await user.type(hours, "09");
    await user.click(screen.getByRole("button", { name: "OK" }));
    expect(spy).toHaveBeenLastCalledWith({ start: "2026-12-02T09:00", end: "2026-12-04T23:59" });
    expect(screen.getByRole("textbox", { name: "Período" })).toHaveValue("02/12/2026 09:00 – 04/12/2026 23:59");
  });
});
