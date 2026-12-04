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

describe("Field notch", () => {
  const legend = rules.find((rule) => rule.selector === ".legend");
  const outline = rules.find((rule) => rule.selector === ".outline");

  it("resets the legend so host styles do not widen the notch", () => {
    expect(legend?.body).toMatch(/float:\s*none/);
    expect(legend?.body).toMatch(/width:\s*auto/);
    expect(legend?.body).toMatch(/margin:\s*0/);
  });

  it("measures the notch with the floating label typescale", () => {
    expect(legend?.body).toContain("letter-spacing: var(--pgm-sys-typescale-body-small-tracking)");
    expect(legend?.body).toContain("font-size: var(--pgm-sys-typescale-body-small-size)");
  });

  it("keeps the notch aligned with the label for any outline width", () => {
    expect(outline?.body).toContain("padding: 0 calc(var(--_label-x) - var(--pgm-sys-space-50) - var(--_outline-width))");
  });
});
