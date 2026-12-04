import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { Hct, TonalPalette, argbFromHex, hexFromArgb } from "@material/material-color-utilities";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const figma = read("../tokens/figma/color.json").themes;
const chart = read("../tokens/figma/chart.json");
const seeds = read("../tokens/themes/seeds.json");

const color = (value) => ({ $type: "color", $value: value.toUpperCase() });
const alias = (path) => ({ $type: "color", $value: `{sys.color.${path}}` });

function tone(hex, value) {
  const hct = Hct.fromInt(argbFromHex(hex));
  return hexFromArgb(TonalPalette.fromHueAndChroma(hct.hue, hct.chroma).tone(value));
}

const STATUS = { info: "blue", success: "green", warning: "yellow" };

const TEAL_HUE = 190;
const TEAL_CHROMA = 36;
const TONES = {
  light: { "": 40, "on-": 100, container: 90, "on-container": 30 },
  dark: { "": 80, "on-": 20, container: 30, "on-container": 90 },
};

function teal(mode) {
  const palette = TonalPalette.fromHueAndChroma(TEAL_HUE, TEAL_CHROMA);
  const t = TONES[mode];
  return {
    teal: hexFromArgb(palette.tone(t[""])),
    "on-teal": hexFromArgb(palette.tone(t["on-"])),
    "teal-container": hexFromArgb(palette.tone(t.container)),
    "on-teal-container": hexFromArgb(palette.tone(t["on-container"])),
  };
}

export const CATEGORICAL = ["blue", "teal", "green", "yellow", "orange", "red", "pink", "purple", "gray"];

for (const [slug, modes] of Object.entries(figma)) {
  for (const [mode, roles] of Object.entries(modes)) {
    const light = modes.light;
    const dark = modes.dark;
    const tokens = {};

    for (const [role, value] of Object.entries(roles)) {
      tokens[role] = color(value);
    }

    for (const group of ["primary", "secondary", "tertiary"]) {
      tokens[`${group}-fixed`] = color(light[`${group}-container`]);
      tokens[`${group}-fixed-dim`] = color(dark[group]);
      tokens[`on-${group}-fixed`] = color(tone(light[group], 10));
      tokens[`on-${group}-fixed-variant`] = color(light[`on-${group}-container`]);
    }

    for (const [name, value] of Object.entries({ ...chart[mode], ...teal(mode) })) {
      tokens[`chart-${name}`] = color(value);
    }

    CATEGORICAL.forEach((hue, index) => {
      const n = index + 1;
      tokens[`categorical-${n}`] = alias(`chart-${hue}`);
      tokens[`on-categorical-${n}`] = alias(`chart-on-${hue}`);
      tokens[`categorical-${n}-container`] = alias(`chart-${hue}-container`);
      tokens[`on-categorical-${n}-container`] = alias(`chart-on-${hue}-container`);
    });

    for (const [status, hue] of Object.entries(STATUS)) {
      tokens[status] = alias(`chart-${hue}`);
      tokens[`on-${status}`] = alias(`chart-on-${hue}`);
      tokens[`${status}-container`] = alias(`chart-${hue}-container`);
      tokens[`on-${status}-container`] = alias(`chart-on-${hue}-container`);
    }

    tokens["brand-product"] = color(seeds[slug].seed);

    mkdirSync(new URL(`../tokens/themes/${slug}/`, import.meta.url), { recursive: true });
    const file = new URL(`../tokens/themes/${slug}/${mode}.json`, import.meta.url);
    const typeface = mode === "light" && seeds[slug].typeface
      ? { ref: { typeface: Object.fromEntries(Object.entries(seeds[slug].typeface).map(([name, value]) => [name, { $type: "fontFamily", $value: value }])) } }
      : {};
    writeFileSync(file, `${JSON.stringify({ ...typeface, sys: { color: tokens } }, null, 2)}\n`);
    console.log(`tokens/themes/${slug}/${mode}.json`);
  }
}
