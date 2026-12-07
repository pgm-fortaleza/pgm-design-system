import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: "@storybook/react-vite",
  core: { disableTelemetry: true },
  viteFinal: async (config) => {
    config.resolve ??= {};
    config.resolve.alias = {
      ...(config.resolve.alias as Record<string, string> | undefined),
      "@pgm/design-system/ui": fileURLToPath(new URL("../src/components/index.ts", import.meta.url)),
      "@pgm/design-system/format": fileURLToPath(new URL("../src/format/index.ts", import.meta.url)),
    };
    return config;
  },
};

export default config;
