import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { IconButton } from "./IconButton";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

const ICONS = { edit: symbol("edit"), delete: symbol("delete"), search: symbol("search"), close: symbol("close") };

const meta: Meta<typeof IconButton> = {
  title: "Componentes/IconButton",
  component: IconButton,
  parameters: {
    docs: {
      description: {
        component:
          "Botão só com ícone. `label` é obrigatório: vira o nome acessível do botão (texto oculto, lido pelo leitor de tela) e, com `tooltip`, a dica mostrada ao passar o mouse ou focar.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["standard", "filled", "tonal", "outlined"] },
    size: { control: "inline-radio", options: ["extra-small", "small", "medium", "large", "extra-large"] },
    width: { control: "inline-radio", options: ["narrow", "default", "wide"] },
    shape: { control: "inline-radio", options: ["round", "square"] },
    density: { control: "inline-radio", options: [0, -1, -2] },
    selected: { control: "select", options: [undefined, false, true] },
    softDisabled: { control: "boolean" },
    icon: { control: "select", options: Object.keys(ICONS), mapping: ICONS },
    tooltip: { control: "select", options: [false, true, "top", "bottom", "bottom-end"] },
    disabled: { control: "boolean" },
  },
  args: {
    icon: ICONS.edit,
    label: "Editar",
    variant: "standard",
    size: "small",
    tooltip: true,
    disabled: false,
    onClick: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof IconButton>;

export const Playground: Story = {};

export const Variantes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, paddingTop: 32 }}>
      <IconButton {...args} variant="standard" />
      <IconButton {...args} variant="filled" />
      <IconButton {...args} variant="tonal" />
      <IconButton {...args} variant="outlined" />
    </div>
  ),
};

export const Tamanhos: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", paddingTop: 32 }}>
      <IconButton {...args} variant="tonal" size="extra-small" />
      <IconButton {...args} variant="tonal" size="small" />
      <IconButton {...args} variant="tonal" size="medium" />
      <IconButton {...args} variant="tonal" size="large" />
      <IconButton {...args} variant="tonal" size="extra-large" />
    </div>
  ),
};

export const Larguras: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 16, paddingTop: 32 }}>
      {(["narrow", "default", "wide"] as const).map((width) => (
        <div key={width} style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <code style={{ width: 72 }}>{width}</code>
          <IconButton {...args} variant="filled" width={width} size="small" />
          <IconButton {...args} variant="filled" width={width} size="medium" />
          <IconButton {...args} variant="filled" width={width} size="large" />
        </div>
      ))}
    </div>
  ),
};

function ToggleRow(args: React.ComponentProps<typeof IconButton>) {
  const [selected, setSelected] = useState(true);
  return (
    <div style={{ display: "flex", gap: 16, paddingTop: 32 }}>
      {(["standard", "filled", "tonal", "outlined"] as const).map((variant) => (
        <IconButton {...args} key={variant} variant={variant} icon={symbol("favorite")} label="Favorito" selected={selected} onClick={() => setSelected(!selected)} />
      ))}
    </div>
  );
}

export const Toggle: Story = {
  render: (args) => <ToggleRow {...args} />,
};

export const Desabilitado: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16 }}>
      <IconButton {...args} disabled variant="standard" />
      <IconButton {...args} disabled variant="filled" />
      <IconButton {...args} disabled variant="tonal" />
      <IconButton {...args} disabled variant="outlined" />
    </div>
  ),
};

export const AcoesDeLinha: Story = {
  name: "Ações de linha",
  render: (args) => (
    <div style={{ display: "flex", gap: 4, paddingTop: 32 }}>
      <IconButton {...args} icon={symbol("arrow_upward")} label="Mover para cima" />
      <IconButton {...args} icon={symbol("arrow_downward")} label="Mover para baixo" />
      <IconButton {...args} icon={symbol("edit")} label="Editar" />
      <IconButton {...args} icon={symbol("delete")} label="Excluir" />
    </div>
  ),
};
