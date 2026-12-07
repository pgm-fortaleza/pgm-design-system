import { afterEach, describe, expect, it } from "vitest";
import {
  CHART_COLOR_FAMILIES,
  categoricalColor,
  categoricalFromLegacy,
  chartColor,
  chartColors,
  chartTheme,
  isCategoricalColor,
} from "./colors";

describe("chartColors", () => {
  afterEach(() => {
    document.documentElement.removeAttribute("style");
  });

  it("returns token variables in the series order and cycles past nine", () => {
    expect(chartColors(3)).toEqual(["var(--pgm-sys-color-chart-blue)", "var(--pgm-sys-color-chart-orange)", "var(--pgm-sys-color-chart-teal)"]);
    expect(chartColors(11)[9]).toBe(chartColors(1)[0]);
    expect(chartColors()).toHaveLength(CHART_COLOR_FAMILIES.length);
    expect(chartColors(2, { variant: "container", families: ["green", "red"] })).toEqual([
      "var(--pgm-sys-color-chart-green-container)",
      "var(--pgm-sys-color-chart-red-container)",
    ]);
    expect(chartColor("gray", { variant: "on-container" })).toBe("var(--pgm-sys-color-chart-on-gray-container)");
  });

  it("resolves the computed values when asked", () => {
    document.documentElement.style.setProperty("--pgm-sys-color-chart-blue", "#3366cc");
    document.documentElement.style.setProperty("--pgm-sys-color-on-surface", "#1d1b20");
    expect(chartColors(1, { resolve: true })).toEqual(["#3366cc"]);
    expect(chartTheme({ resolve: true }).text).toBe("#1d1b20");
    expect(chartColors(2, { resolve: true })[1]).toBe("var(--pgm-sys-color-chart-orange)");
  });

  it("gives axis, grid and tooltip colors", () => {
    expect(chartTheme()).toMatchObject({
      grid: "var(--pgm-sys-color-outline-variant)",
      tooltipBackground: "var(--pgm-sys-color-inverse-surface)",
    });
  });
});

describe("cores categóricas", () => {
  it("returns the four roles of a categorical color", () => {
    expect(categoricalColor(3)).toEqual({
      number: 3,
      token: "categorical-3",
      color: "var(--pgm-sys-color-categorical-3)",
      onColor: "var(--pgm-sys-color-on-categorical-3)",
      container: "var(--pgm-sys-color-categorical-3-container)",
      onContainer: "var(--pgm-sys-color-on-categorical-3-container)",
    });
    expect(isCategoricalColor(9)).toBe(true);
    expect(isCategoricalColor(10)).toBe(false);
  });

  it("translates the colors saved by the Ágilis", () => {
    expect(categoricalFromLegacy("var(--primary5)")).toBe(1);
    expect(categoricalFromLegacy("var(--danger4)")).toBe(6);
    expect(categoricalFromLegacy("--neutral5")).toBe(9);
    expect(categoricalFromLegacy("categorical-4")).toBe(4);
    expect(categoricalFromLegacy("var(--pgm-sys-color-categorical-7)")).toBe(7);
    expect(categoricalFromLegacy("#ff0000")).toBeNull();
    expect(categoricalFromLegacy(null)).toBeNull();
  });
});
