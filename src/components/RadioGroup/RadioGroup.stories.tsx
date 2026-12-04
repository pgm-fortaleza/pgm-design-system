import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { useState } from "react";
import { RadioGroup } from "./RadioGroup";

const meta: Meta<typeof RadioGroup> = {
  title: "Componentes/RadioGroup",
  component: RadioGroup,
  parameters: {
    docs: {
      description: {
        component:
          "Grupo de rádio do MD3 em `<fieldset>` com legenda. Usa os rádios nativos: as setas trocam a opção e o `register` do react-hook-form funciona direto. `onValueChange` devolve o valor escolhido; `orientation=\"horizontal\"` põe as opções lado a lado. Para montar um layout próprio, use `Radio` sozinho. Variáveis: `--pgm-radio-selected-color` e `--pgm-radio-outline-color`.",
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    options: { control: "object", description: "`value`, `label` e `disabled` de cada opção" },
    orientation: { control: "inline-radio", options: ["vertical", "horizontal"] },
    supportingText: { control: "text" },
    error: { control: "text", description: "Texto de erro (ou `true` para só marcar)" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    defaultValue: { control: "text" },
    value: { control: false },
    name: { control: "text" },
    onChange: { control: false },
    onValueChange: { control: false },
    onBlur: { control: false },
  },
  args: {
    label: "Tipo de parte",
    name: "tipo",
    defaultValue: "pf",
    orientation: "vertical",
    required: false,
    disabled: false,
    onValueChange: fn(),
    options: [
      { value: "pf", label: "Pessoa física" },
      { value: "pj", label: "Pessoa jurídica" },
      { value: "orgao", label: "Órgão público", disabled: true },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof RadioGroup>;

export const Playground: Story = {};

export const Horizontal: Story = {
  args: { orientation: "horizontal", supportingText: "Como consta no cadastro" },
};

export const ComErro: Story = {
  name: "Com erro",
  args: { defaultValue: undefined, required: true, error: "Escolha o tipo de parte" },
};

function Controlled() {
  const [value, setValue] = useState("automatica");
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <RadioGroup
        label="Distribuição"
        name="distribuicao"
        value={value}
        onValueChange={setValue}
        options={[
          { value: "automatica", label: "Automática, pela carga de trabalho" },
          { value: "manual", label: "Manual, escolhendo o procurador" },
        ]}
      />
      <span className="pgm-body-small">Valor: {value}</span>
    </div>
  );
}

export const Controlado: Story = {
  render: () => <Controlled />,
};
