import { describe, expect, it } from "vitest";
import popover from "./popover.module.css?raw";
import datePicker from "../DatePicker/DatePicker.module.css?raw";
import menu from "../Menu/Menu.module.css?raw";
import richTooltip from "../RichTooltip/RichTooltip.module.css?raw";
import search from "../Search/Search.module.css?raw";
import select from "../Select/Select.module.css?raw";

describe("popover base", () => {
  it("has zero specificity so the component surface always wins", () => {
    expect(popover).toMatch(/:where\(\.popover\)\s*\{/);
    expect(popover).not.toMatch(/(^|\s)\.popover\s*\{/);
  });

  it.each([
    ["DatePicker", datePicker, ".surface"],
    ["Menu", menu, ".menu"],
    ["RichTooltip", richTooltip, ".surface"],
    ["Search", search, ".panel"],
    ["Select", select, ".listbox"],
  ])("lets the %s surface set its own background and padding", (_name, css, selector) => {
    const rule = css.match(new RegExp(`\\${selector}\\s*\\{([^}]*)\\}`))?.[1] ?? "";
    expect(rule).toMatch(/background:/);
    expect(rule).toMatch(/padding:/);
  });
});
