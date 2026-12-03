import { describe, expect, it } from "vitest";
import css from "./Field.module.css?raw";

const rules = Array.from(css.matchAll(/([^{}]+)\{([^{}]*)\}/g), ([, selector, body]) => ({
  selector: selector.trim(),
  body,
}));

describe("Field outline states", () => {
  it("keeps the focus outline while the pointer hovers the field", () => {
    const hoverOutline = rules.filter(
      (rule) => rule.selector.includes(":hover") && rule.body.includes("--_outline:") && !rule.selector.startsWith(".disabled"),
    );

    expect(hoverOutline.length).toBeGreaterThan(0);
    for (const rule of hoverOutline) {
      expect(rule.selector).toContain(":not(.focused, :has(.control:focus))");
    }
  });
});
