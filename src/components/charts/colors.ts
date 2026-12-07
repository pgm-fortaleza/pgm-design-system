export type ChartColorFamily = "blue" | "purple" | "pink" | "red" | "orange" | "yellow" | "green" | "teal" | "gray";
export type ChartColorVariant = "solid" | "container" | "on-solid" | "on-container";
export type CategoricalColorNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export const CHART_COLOR_FAMILIES: ReadonlyArray<ChartColorFamily> = ["blue", "orange", "teal", "pink", "green", "purple", "yellow", "red", "gray"];

export const CATEGORICAL_COLORS: ReadonlyArray<CategoricalColorNumber> = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const LEGACY_CATEGORICAL_VARIABLES: ReadonlyArray<string> = [
  "primary5",
  "extra2",
  "success5",
  "warning5",
  "extra4",
  "danger4",
  "extra6",
  "extra8",
  "neutral5",
];

export interface ResolveOptions {
  resolve?: boolean | Element;
}

const variable = (name: string) => `--pgm-sys-color-${name}`;

function read(name: string, resolve: boolean | Element | undefined) {
  if (!resolve || typeof window === "undefined" || typeof getComputedStyle !== "function") return `var(${name})`;
  const element = resolve === true ? document.documentElement : resolve;
  const value = getComputedStyle(element).getPropertyValue(name).trim();
  return value || `var(${name})`;
}

function familyRole(family: ChartColorFamily, variant: ChartColorVariant) {
  if (variant === "solid") return `chart-${family}`;
  if (variant === "container") return `chart-${family}-container`;
  if (variant === "on-solid") return `chart-on-${family}`;
  return `chart-on-${family}-container`;
}

export interface ChartColorsOptions extends ResolveOptions {
  variant?: ChartColorVariant;
  families?: ReadonlyArray<ChartColorFamily>;
}

export function chartColor(family: ChartColorFamily, options: ChartColorsOptions = {}) {
  return read(variable(familyRole(family, options.variant ?? "solid")), options.resolve);
}

export function chartColors(count: number = CHART_COLOR_FAMILIES.length, options: ChartColorsOptions = {}) {
  const families = options.families?.length ? options.families : CHART_COLOR_FAMILIES;
  return Array.from({ length: Math.max(0, count) }, (_, index) => chartColor(families[index % families.length], options));
}

export interface ChartTheme {
  text: string;
  mutedText: string;
  axis: string;
  grid: string;
  surface: string;
  tooltipBackground: string;
  tooltipText: string;
  primary: string;
  font: string;
}

export function chartTheme(options: ResolveOptions = {}): ChartTheme {
  const { resolve } = options;
  const font = resolve && typeof window !== "undefined" ? read("--pgm-sys-typescale-body-small-font", resolve) : "var(--pgm-sys-typescale-body-small-font)";
  return {
    text: read(variable("on-surface"), resolve),
    mutedText: read(variable("on-surface-variant"), resolve),
    axis: read(variable("outline"), resolve),
    grid: read(variable("outline-variant"), resolve),
    surface: read(variable("surface-container-lowest"), resolve),
    tooltipBackground: read(variable("inverse-surface"), resolve),
    tooltipText: read(variable("inverse-on-surface"), resolve),
    primary: read(variable("primary"), resolve),
    font,
  };
}

export interface CategoricalColor {
  number: CategoricalColorNumber;
  token: string;
  color: string;
  onColor: string;
  container: string;
  onContainer: string;
}

export function categoricalColor(number: CategoricalColorNumber, options: ResolveOptions = {}): CategoricalColor {
  const role = `categorical-${number}`;
  return {
    number,
    token: role,
    color: read(variable(role), options.resolve),
    onColor: read(variable(`on-${role}`), options.resolve),
    container: read(variable(`${role}-container`), options.resolve),
    onContainer: read(variable(`on-${role}-container`), options.resolve),
  };
}

export function isCategoricalColor(value: unknown): value is CategoricalColorNumber {
  return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 9;
}

export function categoricalFromLegacy(value: string | null | undefined): CategoricalColorNumber | null {
  if (!value) return null;
  const text = value.trim();
  const modern = text.match(/categorical-([1-9])\b/);
  if (modern) return Number(modern[1]) as CategoricalColorNumber;
  const name = text.replace(/^var\(\s*--/, "").replace(/\s*\)$/, "").replace(/^--/, "");
  const index = LEGACY_CATEGORICAL_VARIABLES.indexOf(name);
  return index === -1 ? null : ((index + 1) as CategoricalColorNumber);
}
