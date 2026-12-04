import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { FAB } from "./FAB";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;
const ICONS = { add: symbol("add"), edit: symbol("edit"), upload_file: symbol("upload_file"), event: symbol("event") };

const meta: Meta<typeof FAB> = {
  title: "Componentes/FAB",
  component: FAB,
  parameters: {
    docs: {
      description: {
        component:
          "Botão de ação flutuante do MD3: a ação principal de telas de lista longas no celular (novo requerimento, novo processo, nova citação). `label` é obrigatório: vira o nome acessível e o tooltip quando só o ícone aparece, e o texto quando `extended`. Tamanhos 40, 56 e 96px. `position=\"fixed\"` prende no canto inferior direito, respeitando a área segura do celular. Com `href`, vira link. Variáveis: `--pgm-fab-container-color`, `--pgm-fab-icon-color`, `--pgm-fab-shape`, `--pgm-fab-shadow`, `--pgm-fab-icon-size`, `--pgm-fab-offset` e `--pgm-fab-z-index`.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Nome da ação" },
    icon: { control: "select", options: Object.keys(ICONS), mapping: ICONS },
    extended: { control: "boolean", description: "Mostra o texto ao lado do ícone" },
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
    color: { control: "select", options: ["primary-container", "secondary-container", "tertiary-container", "primary", "secondary", "tertiary", "surface"] },
    lowered: { control: "boolean", description: "Sombra menor (sobre superfícies elevadas)" },
    position: { control: "inline-radio", options: ["inline", "fixed"] },
    disabled: { control: "boolean" },
    tooltip: { control: "select", options: [undefined, true, false], description: "Sem valor: tooltip só quando não é `extended`" },
    tooltipPlacement: { control: "select", options: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end"] },
    href: { control: "text" },
    onClick: { control: false },
  },
  args: {
    label: "Novo requerimento",
    icon: "add" as never,
    extended: true,
    size: "medium",
    color: "primary-container",
    lowered: false,
    position: "inline",
    disabled: false,
    onClick: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof FAB>;

export const Playground: Story = {
  render: (args) => (
    <div style={{ minHeight: 200, display: "grid", placeItems: "center" }}>
      <FAB {...args} />
    </div>
  ),
};

export const Tamanhos: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
      <FAB size="small" icon={symbol("edit")} label="Editar" />
      <FAB size="medium" icon={symbol("edit")} label="Editar" />
      <FAB size="large" icon={symbol("edit")} label="Editar" />
      <FAB size="medium" extended icon={symbol("add")} label="Novo processo" />
      <FAB size="large" extended icon={symbol("add")} label="Novo processo" />
    </div>
  ),
};

export const Cores: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      {(["primary-container", "secondary-container", "tertiary-container", "primary", "secondary", "tertiary", "surface"] as const).map((color) => (
        <FAB key={color} color={color} icon={symbol("add")} label={color} />
      ))}
    </div>
  ),
};

export const NoCelular: Story = {
  name: "No celular, preso no canto",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render: () => (
    <div style={{ minHeight: 560 }}>
      {Array.from({ length: 12 }, (_, index) => (
        <p key={index} className="pgm-body-medium" style={{ margin: "0 0 16px" }}>
          Requerimento 2026.00{index + 1}45 · Maria Fictícia da Silva
        </p>
      ))}
      <FAB position="fixed" extended icon={symbol("add")} label="Novo requerimento" />
    </div>
  ),
};
