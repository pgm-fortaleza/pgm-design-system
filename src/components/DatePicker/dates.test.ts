import { describe, expect, it } from "vitest";
import { daysBetween, displayToIso, fromIso, isDisabled, isoToDisplay, maskDate, maskRange, monthGrid, timeAllowed } from "./dates";

describe("dates", () => {
  it("masks typed digits", () => {
    expect(maskDate("01122026")).toBe("01/12/2026");
    expect(maskDate("0112")).toBe("01/12");
    expect(maskDate("011220261430", true)).toBe("01/12/2026 14:30");
    expect(maskRange("0112202615122026")).toBe("01/12/2026 – 15/12/2026");
  });

  it("converts between display and ISO", () => {
    expect(displayToIso("01/12/2026")).toBe("2026-12-01");
    expect(displayToIso("31/02/2026")).toBeNull();
    expect(displayToIso("01/12/2026 14:30", true)).toBe("2026-12-01T14:30");
    expect(displayToIso("01/12/2026 24:00", true)).toBeNull();
    expect(isoToDisplay("2026-12-01T09:05")).toBe("01/12/2026 09:05");
    expect(fromIso("2026-13-01")).toBeNull();
  });

  it("applies min, max, weekdays, dates and custom rules", () => {
    const rules = {
      min: "2026-12-01",
      max: "2026-12-31",
      disabledWeekdays: [0, 6],
      disabledDates: ["2026-12-25"],
      isDateDisabled: (date: string) => date === "2026-12-24",
    };
    expect(isDisabled("2026-11-30", rules)).toBe(true);
    expect(isDisabled("2027-01-04", rules)).toBe(true);
    expect(isDisabled("2026-12-05", rules)).toBe(true);
    expect(isDisabled("2026-12-25", rules)).toBe(true);
    expect(isDisabled("2026-12-24", rules)).toBe(true);
    expect(isDisabled("2026-12-02", rules)).toBe(false);
  });

  it("checks time windows and datetime limits", () => {
    expect(timeAllowed("2026-12-01T07:59", { minTime: "08:00", maxTime: "18:00" })).toBe(false);
    expect(timeAllowed("2026-12-01T18:00", { minTime: "08:00", maxTime: "18:00" })).toBe(true);
    expect(timeAllowed("2026-12-01T09:00", { min: "2026-12-01T10:00" })).toBe(false);
    expect(timeAllowed("2026-12-01T09:00", { min: "2026-12-01" })).toBe(true);
  });

  it("builds a month grid starting on Sunday", () => {
    const grid = monthGrid(2026, 11);
    expect(grid[0].slice(0, 2)).toEqual([null, null]);
    expect(grid[0][2]).toEqual({ year: 2026, month: 11, day: 1 });
    expect(grid.flat().filter(Boolean)).toHaveLength(31);
    expect(daysBetween("2026-12-01", "2026-12-31")).toBe(30);
  });
});
