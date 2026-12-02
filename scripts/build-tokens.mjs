import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import StyleDictionary from "style-dictionary";

const OUT = "dist/tokens";
const BASE = ["tokens/base/*.json"];
const seeds = JSON.parse(readFileSync("tokens/themes/seeds.json"));

export const THEMES = Object.fromEntries(
  Object.entries(seeds).map(([slug, seed]) => [slug, { name: seed.name, status: seed.status, modes: ["light", "dark"] }]),
);

const typography = JSON.parse(readFileSync("tokens/base/typography.json"));
const ROLES = Object.keys(typography.sys.typescale);
const SCALES = [130, 150, 200];

function remScaled(value, factor) {
  return `${Math.round((parseFloat(value) * factor) / 100 * 10000) / 10000}rem`;
}

function typescaleCss() {
  const v = (role, prop) => `--pgm-sys-typescale-${role}-${prop}`;
  const kind = (role) => typography.sys.typescale[role].font.$value.includes("brand") ? "brand" : "plain";
  const weight = (role, key) => typography.sys.typescale[role][key].$value.replace(/[{}]/g, "").replaceAll(".", "-");
  const block = (selector, lines) => `${selector} {\n${lines.map((line) => `  ${line}`).join("\n")}\n}\n`;

  const fonts = ROLES.flatMap((role) => [
    `${v(role, "font")}: var(--pgm-ref-typeface-${kind(role)});`,
    `${v(role, "emphasized-font")}: var(--pgm-ref-typeface-emphasized-${kind(role)});`,
  ]);
  const emphasized = ROLES.flatMap((role) => [
    `${v(role, "font")}: var(--pgm-ref-typeface-emphasized-${kind(role)});`,
    `${v(role, "weight")}: var(--pgm-${weight(role, "emphasized-weight")});`,
  ]);
  const scaled = SCALES.map((factor) => block(
    `[data-pgm-text-scale="${factor}"]`,
    ROLES.flatMap((role) => [
      `${v(role, "size")}: ${remScaled(typography.sys.typescale[role].size.$value, factor)};`,
      `${v(role, "line-height")}: ${remScaled(typography.sys.typescale[role]["line-height"].$value, factor)};`,
      `--pgm-sys-icon-${role}-size: var(${v(role, "line-height")});`,
    ]),
  ));

  const density = [0, -1, -2].map((step) => block(`[data-pgm-density="${step}"]`, [`--pgm-density: ${step};`]));

  return [
    ...density,
    block("[data-pgm-theme],\n[data-pgm-typeface]", fonts),
    block('[data-pgm-typeface="emphasized"]', emphasized),
    ...scaled,
  ].join("\n");
}

function typescaleClasses() {
  return ROLES.map((role) => {
    const v = (prop) => `var(--pgm-sys-typescale-${role}-${prop})`;
    return [
      `.pgm-${role} {`,
      `  font-family: ${v("font")};`,
      `  font-weight: ${v("weight")};`,
      `  font-size: ${v("size")};`,
      `  line-height: ${v("line-height")};`,
      `  letter-spacing: ${v("tracking")};`,
      "}",
      "",
      `.pgm-${role}--emphasized {`,
      `  font-family: ${v("emphasized-font")};`,
      `  font-weight: ${v("emphasized-weight")};`,
      "}",
      "",
    ].join("\n");
  }).join("\n");
}

const fromBase = (token) => token.filePath.includes("tokens/base/");
const fromTheme = (token) => token.filePath.includes("tokens/themes/");

async function build(source, files, filter) {
  const sd = new StyleDictionary({
    source,
    log: { verbosity: "silent" },
    platforms: {
      css: { transformGroup: "css", prefix: "pgm", buildPath: `${OUT}/`, files },
    },
  });
  await sd.buildAllPlatforms();
  const tokens = await sd.getPlatformTokens("css");
  return Object.fromEntries(tokens.allTokens.filter(filter).map((token) => [token.name, token.$value]));
}

function scss(values) {
  return Object.entries(values).map(([name, value]) => `$${name}: ${value};`).join("\n") + "\n";
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/scss`, { recursive: true });
mkdirSync(`${OUT}/js`, { recursive: true });

const base = await build(
  BASE,
  [{ destination: "css/base.css", format: "css/variables", filter: fromBase, options: { outputReferences: true } }],
  fromBase,
);
writeFileSync(`${OUT}/scss/_base.scss`, scss(base));
writeFileSync(`${OUT}/css/base.css`, `${readFileSync(`${OUT}/css/base.css`, "utf8")}\n${typescaleCss()}`);
writeFileSync(`${OUT}/css/typescale.css`, typescaleClasses());

const themes = {};
const themesCss = [];

for (const [slug, theme] of Object.entries(THEMES)) {
  themes[slug] = { name: theme.name, status: theme.status, modes: {} };
  const css = [];

  for (const mode of theme.modes) {
    const dark = mode === "dark";
    const selector = dark
      ? `[data-pgm-theme="${slug}"][data-pgm-mode="dark"]`
      : `[data-pgm-theme="${slug}"]`;
    const destination = `css/.${slug}-${mode}.css`;
    const values = await build(
      [...BASE, `tokens/themes/${slug}/${mode}.json`],
      [{ destination, format: "css/variables", filter: fromTheme, options: { selector } }],
      fromTheme,
    );

    themes[slug].modes[mode] = values;
    writeFileSync(`${OUT}/scss/_${slug}-${mode}.scss`, scss(values));

    const block = readFileSync(`${OUT}/${destination}`, "utf8");
    rmSync(`${OUT}/${destination}`);
    themesCss.push(block);
    css.push(dark
      ? block.replace(selector, `:root[data-pgm-mode="dark"], ${selector}`)
      : block.replace(selector, `:root, ${selector}`));
  }

  writeFileSync(`${OUT}/css/${slug}.css`, css.join("\n"));
}

writeFileSync(`${OUT}/css/themes.css`, themesCss.join("\n"));

const data = { base, themes };
const json = JSON.stringify(data, null, 2);
writeFileSync(`${OUT}/tokens.json`, `${json}\n`);
writeFileSync(`${OUT}/js/index.mjs`, `export const base = ${JSON.stringify(base, null, 2)};\n\nexport const themes = ${JSON.stringify(themes, null, 2)};\n`);
writeFileSync(`${OUT}/js/index.cjs`, `module.exports = ${json};\n`);
writeFileSync(`${OUT}/js/index.d.ts`, `export type PgmThemeName = ${Object.keys(THEMES).map((slug) => `"${slug}"`).join(" | ")};
export type PgmMode = "light" | "dark";
export type PgmThemeStatus = "approved" | "provisional";
export type PgmTextScale = 100 | 130 | 150 | 200;
export type PgmTokenValues = { [cssVariableName: string]: string | number };

export interface PgmTheme {
  name: string;
  status: PgmThemeStatus;
  modes: { light: PgmTokenValues; dark: PgmTokenValues };
}

export declare const base: PgmTokenValues;
export declare const themes: { [name in PgmThemeName]: PgmTheme };
`);

console.log(`${OUT}: base ${Object.keys(base).length} tokens, ${Object.keys(themes).length} themes`);
