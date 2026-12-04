import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect } from "react";
import "../dist/tokens/css/base.css";
import "../dist/tokens/css/themes.css";
import "../dist/tokens/css/typescale.css";
import "./preview.css";

const root = document.documentElement;
root.setAttribute("data-pgm-theme", "portal");
root.setAttribute("data-pgm-mode", "light");

const setOptional = (name: string, value: string | undefined, fallback: string) => {
  if (!value || value === fallback) root.removeAttribute(name);
  else root.setAttribute(name, value);
};

const withTheme: Decorator = (Story, context) => {
  const { theme = "portal", mode = "light", typeface = "baseline", scale = "100", density = "0" } = context.globals;

  useEffect(() => {
    root.setAttribute("data-pgm-theme", theme);
    root.setAttribute("data-pgm-mode", mode);
    setOptional("data-pgm-typeface", typeface, "baseline");
    setOptional("data-pgm-text-scale", scale, "100");
    setOptional("data-pgm-density", density, "0");
  }, [theme, mode, typeface, scale, density]);

  return <Story />;
};

const preview: Preview = {
  decorators: [withTheme],
  globalTypes: {
    theme: {
      description: "Tema do produto",
      toolbar: {
        title: "Tema",
        icon: "paintbrush",
        items: [
          { value: "portal", title: "Portal PGM" },
          { value: "admin", title: "Portal Admin" },
          { value: "processos", title: "Ágilis Processos" },
          { value: "divida", title: "Ágilis Dívida" },
        ],
        dynamicTitle: true,
      },
    },
    mode: {
      description: "Modo claro ou escuro",
      toolbar: {
        title: "Modo",
        icon: "mirror",
        items: [
          { value: "light", title: "Claro" },
          { value: "dark", title: "Escuro" },
        ],
        dynamicTitle: true,
      },
    },
    typeface: {
      description: "Estilo tipográfico",
      toolbar: {
        title: "Tipografia",
        icon: "paragraph",
        items: [
          { value: "baseline", title: "Baseline" },
          { value: "emphasized", title: "Emphasized" },
        ],
        dynamicTitle: true,
      },
    },
    scale: {
      description: "Tamanho do texto",
      toolbar: {
        title: "Texto",
        icon: "zoom",
        items: [
          { value: "100", title: "Texto 100%" },
          { value: "130", title: "Texto 130%" },
          { value: "150", title: "Texto 150%" },
          { value: "200", title: "Texto 200%" },
        ],
        dynamicTitle: true,
      },
    },
    density: {
      description: "Densidade dos componentes",
      toolbar: {
        title: "Densidade",
        icon: "component",
        items: [
          { value: "0", title: "Densidade 0" },
          { value: "-1", title: "Densidade -1" },
          { value: "-2", title: "Densidade -2" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "portal", mode: "light", typeface: "baseline", scale: "100", density: "0" },
  parameters: {
    layout: "padded",
    controls: { expanded: true, sort: "requiredFirst" },
    a11y: { test: "todo" },
    options: {
      storySort: {
        order: ["Introdução", "Fundações", ["Cores", "Tipografia", "Ícones", "Forma e espaço", "Estados e movimento"], "Componentes", "Utilitários"],
      },
    },
  },
};

export default preview;
