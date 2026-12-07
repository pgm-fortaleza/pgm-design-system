import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { Button } from "./Button";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

const ICONS = { nenhum: undefined, search: symbol("search"), add: symbol("add"), download: symbol("download") };

const meta: Meta<typeof Button> = {
  title: "Componentes/Button",
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          "Botão MD3 com cinco variantes, cinco tamanhos, dois formatos, densidade e versão Toggle (`selected`). Usa `<button>` nativo, ou `<a>` quando recebe `href`. Botão só com ícone exige `aria-label`. `softDisabled` mantém o botão focável (com `aria-disabled`) e bloqueia o clique, útil para explicar o motivo num `tooltip`. Personalize por variáveis `--pgm-button-*` no seu CSS, sem `!important`: os estilos da lib ficam na camada `@layer pgm.components`.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["filled", "tonal", "outlined", "text", "elevated"] },
    tone: {
      control: "inline-radio",
      options: ["default", "error"],
      description: "Cor da ação. `error` é para ações destrutivas, como excluir ou cancelar uma inscrição.",
    },
    size: { control: "inline-radio", options: ["extra-small", "small", "medium", "large", "extra-large"] },
    density: { control: "inline-radio", options: [0, -1, -2] },
    selected: { control: "select", options: [undefined, false, true] },
    softDisabled: { control: "boolean" },
    tooltip: { control: "text" },
    shape: { control: "inline-radio", options: ["round", "square"] },
    icon: { control: "select", options: Object.keys(ICONS), mapping: ICONS },
    trailingIcon: { control: "select", options: Object.keys(ICONS), mapping: ICONS },
    children: { control: "text" },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
    href: { control: "text" },
  },
  args: {
    children: "Consultar débitos",
    variant: "filled",
    tone: "default",
    size: "small",
    shape: "round",
    disabled: false,
    fullWidth: false,
    onClick: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Playground: Story = {};

export const Variantes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <Button {...args} variant="filled">Filled</Button>
      <Button {...args} variant="tonal">Tonal</Button>
      <Button {...args} variant="outlined">Outlined</Button>
      <Button {...args} variant="text">Text</Button>
      <Button {...args} variant="elevated">Elevated</Button>
    </div>
  ),
};

export const Destrutivo: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "`tone=\"error\"` nas cinco variantes. Na confirmação de exclusão, o botão principal fica `filled` e o cancelar fica `text`.",
      },
    },
  },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Button {...args} tone="error" variant="filled" icon={symbol("delete")}>Excluir</Button>
        <Button {...args} tone="error" variant="tonal">Tonal</Button>
        <Button {...args} tone="error" variant="outlined">Outlined</Button>
        <Button {...args} tone="error" variant="text">Text</Button>
        <Button {...args} tone="error" variant="elevated">Elevated</Button>
      </div>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", maxWidth: 400 }}>
        <Button {...args} variant="text">Cancelar</Button>
        <Button {...args} tone="error" variant="filled">Excluir</Button>
      </div>
    </div>
  ),
};

export const Tamanhos: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      <Button {...args} size="extra-small" icon={symbol("add")}>Extra small</Button>
      <Button {...args} size="small" icon={symbol("add")}>Small</Button>
      <Button {...args} size="medium" icon={symbol("add")}>Medium</Button>
      <Button {...args} size="large" icon={symbol("add")}>Large</Button>
      <Button {...args} size="extra-large" icon={symbol("add")}>Extra large</Button>
    </div>
  ),
};

export const Densidade: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Cada nível tira 2px do padding vertical (small: 40, 36 e 32px de altura). Use a prop `density` num botão ou `data-pgm-density` num contêiner, que vale para todos os componentes dentro dele.",
      },
    },
  },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {([0, -1, -2] as const).map((density) => (
        <div key={density} style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          <code style={{ width: 96 }}>density {density}</code>
          <Button {...args} density={density} size="extra-small">Extra small</Button>
          <Button {...args} density={density} size="small">Small</Button>
          <Button {...args} density={density} size="medium">Medium</Button>
        </div>
      ))}
    </div>
  ),
};

function ToggleGroup(args: React.ComponentProps<typeof Button>) {
  const [selected, setSelected] = useState<string[]>(["Tonal"]);
  const toggle = (name: string) => setSelected((items) => (items.includes(name) ? items.filter((item) => item !== name) : [...items, name]));
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      {(["filled", "tonal", "outlined", "elevated"] as const).map((variant) => {
        const name = variant[0].toUpperCase() + variant.slice(1);
        return (
          <Button {...args} key={variant} variant={variant} selected={selected.includes(name)} icon={symbol("bookmark")} onClick={() => toggle(name)}>
            {name}
          </Button>
        );
      })}
    </div>
  );
}

export const Toggle: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Com `selected` o botão vira um toggle (`aria-pressed`): muda de cor e de forma ao ser selecionado (redondo vira quadrado e quadrado vira redondo). A variante text não tem toggle.",
      },
    },
  },
  render: (args) => <ToggleGroup {...args} />,
};

export const ComIcone: Story = {
  name: "Com ícone",
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      <Button {...args} icon={symbol("search")}>Buscar</Button>
      <Button {...args} variant="outlined" trailingIcon={symbol("open_in_new")}>Abrir em nova aba</Button>
      <Button {...args} variant="tonal" icon={symbol("add")} aria-label="Adicionar" children={undefined} />
      <Button {...args} variant="text" shape="square" icon={symbol("download")} aria-label="Baixar" children={undefined} />
    </div>
  ),
};

export const Desabilitado: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <Button {...args} disabled variant="filled">Filled</Button>
      <Button {...args} disabled variant="tonal">Tonal</Button>
      <Button {...args} disabled variant="outlined">Outlined</Button>
      <Button {...args} disabled variant="text">Text</Button>
      <Button {...args} disabled variant="elevated">Elevated</Button>
    </div>
  ),
};

export const DesabilitadoComMotivo: Story = {
  name: "Desabilitado com motivo",
  args: { softDisabled: true, tooltip: "Selecione ao menos uma inscrição", children: "Gerar boleto" },
};

export const Personalizado: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Variáveis públicas: `--pgm-button-container-color`, `--pgm-button-label-color`, `--pgm-button-outline-color`, `--pgm-button-outline-width`, `--pgm-button-height`, `--pgm-button-padding`, `--pgm-button-gap`, `--pgm-button-icon-size`, `--pgm-button-shape`, `--pgm-button-pressed-shape`, `--pgm-button-shadow`, `--pgm-button-font`, `--pgm-button-font-size` e `--pgm-button-font-weight`.",
      },
    },
  },
  render: (args) => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <Button {...args} style={{ "--pgm-button-container-color": "var(--pgm-sys-color-tertiary)", "--pgm-button-label-color": "var(--pgm-sys-color-on-tertiary)" } as React.CSSProperties}>
        Cor terciária
      </Button>
      <Button {...args} variant="outlined" style={{ "--pgm-button-height": "48px", "--pgm-button-shape": "var(--pgm-sys-shape-corner-small)" } as React.CSSProperties}>
        48px e canto small
      </Button>
    </div>
  ),
};

export const ComoLink: Story = {
  name: "Como link",
  args: { href: "https://example.com", target: "_blank", rel: "noreferrer", trailingIcon: symbol("open_in_new"), children: "Abrir site de exemplo" },
};
