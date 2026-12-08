import { describe, expect, it } from "vitest";
import css from "./NavigationDrawer.module.css?raw";

describe("NavigationDrawerGroup styles", () => {
  it("hides closed items from the keyboard and the accessibility tree", () => {
    const closed = css.match(/\.groupItems\s*\{([^}]*)\}/)?.[1] ?? "";
    expect(closed).toMatch(/visibility:\s*hidden/);
    expect(closed).toMatch(/grid-template-rows:\s*0fr/);
    expect(css).toMatch(/\.groupOpen > \.groupItems\s*\{[^}]*visibility:\s*visible/);
  });

  it("turns the animation off for reduced motion", () => {
    const reduced = css.slice(css.indexOf("prefers-reduced-motion"));
    expect(reduced).toMatch(/\.groupItems/);
  });
});
