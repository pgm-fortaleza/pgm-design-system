import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@pgm/design-system/ui": fileURLToPath(new URL("./src/components/index.ts", import.meta.url)),
      "@pgm/design-system/format": fileURLToPath(new URL("./src/format/index.ts", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    css: { include: [/typescale\.css/, /Field\.module\.css/, /Button\.module\.css/, /popover\.module\.css/, /DatePicker\.module\.css/, /Menu\.module\.css/, /Select\.module\.css/, /RichTooltip\.module\.css/, /Search\.module\.css/, /NavigationDrawer\.module\.css/], modules: { classNameStrategy: "non-scoped" } },
  },
});
