import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { useState } from "react";
import { Checkbox } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Componentes/Checkbox",
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component:
          "Checkbox do MD3 sobre o `<input type=\"checkbox\">` nativo: funciona com o `register` do react-hook-form, com teclado (Espaço) e com o clique no rótulo. `indeterminate` mostra o traço de seleção parcial. Em formulário com botão de salvar, use Checkbox; para ligar algo na hora, use Switch. Variáveis: `--pgm-checkbox-selected-container-color`, `--pgm-checkbox-selected-icon-color` e `--pgm-checkbox-outline-color`.",
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    checked: { control: "select", options: [undefined, false, true], description: "Sem valor, o componente controla o próprio estado" },
    indeterminate: { control: "boolean", description: "Parte dos itens selecionada (\"selecionar todos\")" },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    onChange: { control: false },
  },
  args: { label: "Processo sigiloso", indeterminate: false, error: false, disabled: false, required: false, onChange: fn() },
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Playground: Story = {};

export const Estados: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      <Checkbox label="Desmarcado" />
      <Checkbox label="Marcado" defaultChecked />
      <Checkbox label="Parcial" indeterminate readOnly />
      <Checkbox label="Com erro" error />
      <Checkbox label="Com erro marcado" error defaultChecked />
      <Checkbox label="Desabilitado" disabled />
      <Checkbox label="Desabilitado marcado" disabled defaultChecked />
    </div>
  ),
};

const DOCUMENTOS = ["Petição inicial", "Procuração", "Certidão de dívida ativa"];

function SelectAll() {
  const [checked, setChecked] = useState<string[]>(["Procuração"]);
  const all = checked.length === DOCUMENTOS.length;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      <Checkbox
        label="Todos os documentos"
        checked={all}
        indeterminate={checked.length > 0 && !all}
        onChange={() => setChecked(all ? [] : DOCUMENTOS)}
      />
      <div style={{ paddingLeft: 32, display: "flex", flexDirection: "column" }}>
        {DOCUMENTOS.map((doc) => (
          <Checkbox
            key={doc}
            label={doc}
            checked={checked.includes(doc)}
            onChange={() => setChecked((current) => (current.includes(doc) ? current.filter((item) => item !== doc) : [...current, doc]))}
          />
        ))}
      </div>
    </div>
  );
}

export const SelecionarTodos: Story = {
  name: "Selecionar todos",
  render: () => <SelectAll />,
};
