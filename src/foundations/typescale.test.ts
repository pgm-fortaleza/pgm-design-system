import { describe, expect, it } from "vitest";
import css from "../../dist/tokens/css/typescale.css?raw";
import typography from "../../tokens/base/typography.json";

const roles = Object.keys(typography.sys.typescale);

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
    expect(css).not.toMatch(/\d+px|#[0-9a-f]{3,6}/i);
  });
});
