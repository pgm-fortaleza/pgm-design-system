import { describe, expect, it } from "vitest";
import css from "../../dist/tokens/css/typescale.css?raw";
import layout from "../../tokens/base/layout.json";
import typography from "../../tokens/base/typography.json";
import { typescaleMixins } from "../../scripts/typescale.mjs";

const mixins = typescaleMixins();
const roles = Object.keys(typography.sys.typescale);
const windows = ["compact", "medium", "expanded", "large"] as const;
const next = { compact: "medium", medium: "expanded", expanded: "large", large: "extra-large" } as const;
const maxWidth = (name: (typeof windows)[number]) => `${parseFloat(layout.sys.window[next[name]]["min-width"].$value) - 0.02}px`;

const blocks = () => {
  const found: { [query: string]: string } = {};
  const pattern = /@media \(max-width: ([\d.]+px)\) \{([\s\S]*?)\n\}/g;
  for (const match of css.matchAll(pattern)) found[match[1]] = match[2];
  return found;
};

describe("typescale.css", () => {
  it("has one class and one emphasized modifier per role", () => {
    expect(roles).toHaveLength(15);
    for (const role of roles) {
      expect(css).toContain(`.pgm-${role} {`);
      expect(css).toContain(`.pgm-${role}--emphasized {`);
    }
  });

  it("reads every value from the typescale tokens", () => {
    for (const role of roles) {
      for (const prop of ["font", "weight", "size", "line-height", "tracking", "emphasized-font", "emphasized-weight"]) {
        expect(css).toContain(`var(--pgm-sys-typescale-${role}-${prop})`);
      }
    }
    expect(css.replace(/@media \(max-width: [\d.]+px\)/g, "")).not.toMatch(/\d+px|#[0-9a-f]{3,6}/i);
  });

  it("has every role for each window, below the window's upper edge from the layout tokens", () => {
    const found = blocks();
    expect(Object.keys(found)).toEqual(["1599.98px", "1199.98px", "839.98px", "599.98px"]);
    for (const name of windows) {
      const block = found[maxWidth(name)];
      for (const role of roles) {
        expect(block).toContain(`.pgm-${name}\\:${role} {`);
        expect(block).toContain(`.pgm-${name}\\:${role}--emphasized {`);
      }
      expect(block).not.toMatch(new RegExp(`\\.pgm-(?!${name}\\\\:)`));
    }
  });

  it("puts the fixed classes first and the smaller windows last, so the smallest matching window wins", () => {
    const positions = [css.indexOf(".pgm-title-medium {"), ...[...windows].reverse().map((name) => css.indexOf(`.pgm-${name}\\:title-medium {`))];
    expect(positions.every((position, index) => position >= 0 && (index === 0 || position > positions[index - 1]))).toBe(true);
    expect(css.indexOf(".pgm-expanded\\:title-medium {")).toBeLessThan(css.indexOf(".pgm-expanded\\:title-medium--emphasized {"));
  });
});

describe("_mixins.scss", () => {
  it("has pgm-window-down with the same edges as the classes", () => {
    expect(mixins).toContain("@mixin pgm-window-down($window)");
    for (const name of windows) {
      expect(mixins).toMatch(new RegExp(`\\$window == ${name} \\{\\s*@media \\(max-width: ${maxWidth(name).replace(".", "\\.")}\\)`));
    }
    expect(mixins).toContain("@error");
  });

  it("has pgm-typescale reading the role tokens, with the emphasized option", () => {
    expect(mixins).toContain("@mixin pgm-typescale($role, $emphasized: false)");
    for (const prop of ["#{$variant}font", "#{$variant}weight", "size", "line-height", "tracking"]) {
      expect(mixins).toContain(`var(--pgm-sys-typescale-#{$role}-${prop})`);
    }
    expect(mixins).toMatch(/@if \$emphasized \{\s*\$variant: "emphasized-";/);
  });
});
