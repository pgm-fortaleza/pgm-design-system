import { describe, expect, it } from "vitest";
import { contrast, themes, type PgmMode, type PgmThemeName } from "../tokens";

const NUMBERS = Array.from({ length: 9 }, (_, index) => index + 1);
const cases = (Object.keys(themes) as PgmThemeName[]).flatMap((theme) =>
  (["light", "dark"] as PgmMode[]).map((mode) => [theme, mode] as const),
);

describe("cores categóricas", () => {
  it.each(cases)("%s %s tem as nove cores com contraste", (theme, mode) => {
    const values = themes[theme].modes[mode];
    const color = (role: string) => String(values[`pgm-sys-color-${role}`]);

    for (const n of NUMBERS) {
      const role = `categorical-${n}`;
      expect(color(role)).toMatch(/^#[0-9a-f]{6}$/i);
      expect(contrast(color(`on-${role}`), color(role))).toBeGreaterThanOrEqual(4.5);
      expect(contrast(color(`on-${role}-container`), color(`${role}-container`))).toBeGreaterThanOrEqual(4.5);
      expect(contrast(color(role), color("surface"))).toBeGreaterThanOrEqual(3);
    }
  });

  it("são iguais em todos os temas", () => {
    const portal = themes.portal.modes.light;
    for (const theme of Object.keys(themes) as PgmThemeName[]) {
      for (const n of NUMBERS) {
        expect(themes[theme].modes.light[`pgm-sys-color-categorical-${n}`]).toBe(portal[`pgm-sys-color-categorical-${n}`]);
      }
    }
  });

  it("são nove cores distintas", () => {
    const values = NUMBERS.map((n) => themes.divida.modes.light[`pgm-sys-color-categorical-${n}`]);
    expect(new Set(values).size).toBe(9);
  });
});
