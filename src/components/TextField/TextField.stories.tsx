import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { useState } from "react";
import { IconButton } from "../IconButton";
import { TextField } from "./TextField";

const meta: Meta<typeof TextField> = {
  title: "Componentes/TextField",
  component: TextField,
  decorators: [(Story) => <div style={{ maxWidth: 400 }}>{Story()}</div>],
  parameters: {
    docs: {
      description: {
        component:
          "Campo de texto outlined do MD3: rótulo que sobe ao focar ou preencher, ícones, prefixo e sufixo, texto de apoio, erro e contador (`maxLength`). `multiline` vira área de texto que cresce até `maxRows`. Funciona com o `register` do react-hook-form. Para máscara, `renderInput` recebe as props do `<input>` e devolve o componente da máscara (`react-input-mask`, `react-number-format`). Variáveis: `--pgm-text-field-outline-color`, `--pgm-text-field-label-color`, `--pgm-text-field-input-text-color`, `--pgm-text-field-container-color` e `--pgm-text-field-shape`.",
      },
    },
    layout: "padded",
  },
  argTypes: {
    label: { control: "text" },
    type: { control: "select", options: ["text", "email", "password", "number", "tel", "url", "search", "date", "time"] },
    placeholder: { control: "text" },
    supportingText: { control: "text" },
    error: { control: "text", description: "Texto de erro (ou `true` para só marcar)" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
    leadingIcon: { control: "select", options: [undefined, "search", "person", "mail", "phone", "gavel"], description: "Nome do símbolo" },
    trailingIcon: { control: "select", options: [undefined, "visibility", "calendar_today", "info"], description: "Nome do símbolo" },
    prefix: { control: "text", description: "Texto antes do valor (`R$`)" },
    suffix: { control: "text", description: "Texto depois do valor (`%`, `dias`)" },
    maxLength: { control: { type: "number", min: 1 }, description: "Mostra o contador" },
    multiline: { control: "boolean", description: "Vira `textarea` e cresce com o texto" },
    rows: { control: { type: "number", min: 1, max: 10 }, description: "Linhas iniciais (multiline)" },
    maxRows: { control: { type: "number", min: 1, max: 20 }, description: "Limite de crescimento (multiline)" },
    density: { control: "inline-radio", options: [0, -1, -2] },
    trailing: { control: false },
    renderInput: { control: false },
    onChange: { control: false },
  },
  args: {
    label: "Nome da parte",
    type: "text",
    supportingText: "Como está no documento",
    required: false,
    disabled: false,
    readOnly: false,
    multiline: false,
    density: 0,
    onChange: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof TextField>;

export const Playground: Story = {};

export const Estados: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <TextField label="Vazio" />
      <TextField label="Preenchido" defaultValue="Maria Fictícia da Silva" />
      <TextField label="Obrigatório" required supportingText="Campo obrigatório" />
      <TextField label="Com erro" defaultValue="maria@" error="Informe um e-mail válido" />
      <TextField label="Desabilitado" defaultValue="0001234-56.2025.8.06.0001" disabled />
    </div>
  ),
};

export const IconesEAfixos: Story = {
  name: "Ícones, prefixo e sufixo",
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <TextField label="Buscar processo" leadingIcon="search" placeholder="Número, parte ou assunto" />
      <TextField label="Valor da causa" prefix="R$" defaultValue="12.500,00" inputMode="decimal" />
      <TextField label="Prazo" suffix="dias úteis" type="number" defaultValue="15" />
      <TextField label="E-mail" type="email" trailingIcon="mail" />
    </div>
  ),
};

function Password() {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      label="Senha"
      type={visible ? "text" : "password"}
      autoComplete="current-password"
      trailing={
        <IconButton
          label={visible ? "Ocultar senha" : "Mostrar senha"}
          icon={<span className="material-symbols-rounded">{visible ? "visibility_off" : "visibility"}</span>}
          onClick={() => setVisible((value) => !value)}
        />
      }
    />
  );
}

export const AcaoNoCampo: Story = {
  name: "Ação no campo",
  render: () => <Password />,
};

export const Contador: Story = {
  args: { label: "Assunto", maxLength: 80, supportingText: "Resumo curto do pedido" },
};

export const AreaDeTexto: Story = {
  name: "Área de texto",
  args: { label: "Despacho", multiline: true, rows: 3, maxRows: 8, maxLength: 2000, supportingText: "Cresce até 8 linhas" },
};

export const Densidade: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <TextField label="Densidade 0" density={0} />
      <TextField label="Densidade -1" density={-1} />
      <TextField label="Densidade -2" density={-2} />
    </div>
  ),
};

function Cpf() {
  const [value, setValue] = useState("");
  const mask = (raw: string) =>
    raw
      .replace(/\D/g, "")
      .slice(0, 11)
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  return (
    <TextField
      label="CPF"
      inputMode="numeric"
      value={value}
      supportingText="Exemplo de máscara com renderInput"
      renderInput={(props) => <input {...props} onChange={(event) => setValue(mask(event.target.value))} />}
    />
  );
}

export const ComMascara: Story = {
  name: "Com máscara",
  render: () => <Cpf />,
};

const hostReset = `
@layer host-reset {
  .host-reset legend { float: left; width: 100%; max-width: 100%; padding: 0; margin-bottom: .5rem; font-size: 1.5rem; line-height: inherit; letter-spacing: 1px; white-space: normal; }
  .host-reset fieldset { min-width: 0; padding: 0; margin: 0; border: 0; }
}
`;

export const ComResetDoBootstrap: Story = {
  name: "Com reset do Bootstrap",
  parameters: {
    docs: {
      description: {
        story:
          "Mesmos campos com as regras de `legend` e `fieldset` do reboot do Bootstrap numa camada abaixo de `pgm.components`, como a aplicação deve carregar CSS legado (`@layer reboot, pgm.components;`). O recorte da borda continua do tamanho do rótulo, com 4px de folga de cada lado, com borda de 1px ou 2px (foco).",
      },
    },
  },
  render: () => (
    <div className="host-reset" style={{ display: "grid", gap: 24, maxWidth: 360 }}>
      <style>{hostReset}</style>
      <TextField label="Nome completo" defaultValue="Maria da Silva" />
      <TextField label="CPF ou CNPJ" autoFocus />
      <TextField label="Inscrição" error="Informe a inscrição" defaultValue="123" />
    </div>
  ),
};
