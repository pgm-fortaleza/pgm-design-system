import layout from "../tokens/base/layout.json" with { type: "json" };
import typography from "../tokens/base/typography.json" with { type: "json" };

const ROLES = Object.keys(typography.sys.typescale);

const WINDOW_ORDER = ["compact", "medium", "expanded", "large", "extra-large"];
export const WINDOWS = WINDOW_ORDER.slice(0, -1).map((name, index) => ({
  name,
  maxWidth: `${parseFloat(layout.sys.window[WINDOW_ORDER[index + 1]]["min-width"].$value) - 0.02}px`,
}));

function typescaleRules(prefix, indent = "") {
  return ROLES.map((role) => {
    const v = (prop) => `var(--pgm-sys-typescale-${role}-${prop})`;
    return [
      `.${prefix}${role} {`,
      `  font-family: ${v("font")};`,
      `  font-weight: ${v("weight")};`,
      `  font-size: ${v("size")};`,
      `  line-height: ${v("line-height")};`,
      `  letter-spacing: ${v("tracking")};`,
      "}",
      "",
      `.${prefix}${role}--emphasized {`,
      `  font-family: ${v("emphasized-font")};`,
      `  font-weight: ${v("emphasized-weight")};`,
      "}",
      "",
    ].map((line) => (line ? `${indent}${line}` : line)).join("\n");
  }).join("\n");
}

export function typescaleClasses() {
  const responsive = [...WINDOWS].reverse().map(({ name, maxWidth }) =>
    `@media (max-width: ${maxWidth}) {\n${typescaleRules(`pgm-${name}\\:`, "  ").trimEnd()}\n}\n`,
  );
  return [typescaleRules("pgm-"), ...responsive].join("\n");
}

export function typescaleMixins() {
  const branches = WINDOWS.map(({ name, maxWidth }, index) =>
    `  ${index === 0 ? "@if" : "} @else if"} $window == ${name} {\n    @media (max-width: ${maxWidth}) {\n      @content;\n    }`,
  ).join("\n");
  return `@mixin pgm-window-down($window) {
${branches}
  } @else {
    @error "pgm-window-down: use ${WINDOWS.map(({ name }) => name).join(", ")}; recebido #{$window}";
  }
}

@mixin pgm-typescale($role, $emphasized: false) {
  $variant: "";
  @if $emphasized {
    $variant: "emphasized-";
  }
  font-family: var(--pgm-sys-typescale-#{$role}-#{$variant}font);
  font-weight: var(--pgm-sys-typescale-#{$role}-#{$variant}weight);
  font-size: var(--pgm-sys-typescale-#{$role}-size);
  line-height: var(--pgm-sys-typescale-#{$role}-line-height);
  letter-spacing: var(--pgm-sys-typescale-#{$role}-tracking);
}
`;
}
