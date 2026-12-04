import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Switch } from "./Switch";

const meta: Meta<typeof Switch> = {
  title: "Componentes/Switch",
  component: Switch,
  parameters: {
    docs: {
      description: {
        component:
          "Switch do MD3 sobre `<input type=\"checkbox\" role=\"switch\">`. Use para ligar ou desligar algo com efeito imediato, como notificações ou o visualizador de PDF. Em formulário com botão de salvar, use Checkbox. `icons` mostra check e x no seletor; `labelPlacement=\"start\"` põe o rótulo antes, como em listas de configurações. Variáveis: `--pgm-switch-track-color`, `--pgm-switch-track-outline-color`, `--pgm-switch-handle-color`, `--pgm-switch-selected-track-color` e `--pgm-switch-selected-handle-color`.",
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    checked: { control: "select", options: [undefined, false, true], description: "Sem valor, o componente controla o próprio estado" },
    icons: { control: "boolean", description: "Ícones de marcado e desmarcado no botão" },
    labelPlacement: { control: "inline-radio", options: ["end", "start"] },
    disabled: { control: "boolean" },
    onChange: { control: false },
  },
  args: { label: "Receber avisos por e-mail", icons: false, labelPlacement: "end", disabled: false, onChange: fn() },
};

export default meta;

type Story = StoryObj<typeof Switch>;

export const Playground: Story = {};

export const Estados: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
      <Switch label="Desligado" />
      <Switch label="Ligado" defaultChecked />
      <Switch label="Com ícones" icons />
      <Switch label="Com ícones ligado" icons defaultChecked />
      <Switch label="Desabilitado" disabled />
      <Switch label="Desabilitado ligado" disabled defaultChecked />
    </div>
  ),
};

export const Configuracoes: Story = {
  name: "Lista de configurações",
  render: () => (
    <div style={{ display: "grid", maxWidth: 360 }}>
      {["Mostrar anotações", "Destacar prazos vencendo", "Abrir PDF ao lado"].map((label, index) => (
        <Switch key={label} label={label} labelPlacement="start" defaultChecked={index !== 1} />
      ))}
    </div>
  ),
};
