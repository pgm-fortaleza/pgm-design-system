import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { useEffect, useState } from "react";
import { CircularProgress } from "./CircularProgress";
import { LinearProgress } from "./LinearProgress";

type Args = ComponentProps<typeof CircularProgress> & { kind: "linear" | "circular"; indeterminate: boolean };

const meta: Meta<Args> = {
  title: "Componentes/Progress",
  component: LinearProgress,
  parameters: {
    docs: {
      description: {
        component:
          "Indicadores de progresso do MD3. Com `value` (0 a 100) mostram quanto falta; sem `value` giram até terminar. Sempre informe um nome acessível com `label` ou `aria-labelledby`. Cores em `--pgm-progress-indicator-color` e `--pgm-progress-track-color`.",
      },
    },
  },
  argTypes: {
    kind: { name: "tipo", control: "inline-radio", options: ["linear", "circular"], description: "Só na história: `LinearProgress` ou `CircularProgress`" },
    indeterminate: { name: "indeterminado", control: "boolean", description: "Sem `value`: gira até terminar" },
    value: { control: { type: "range", min: 0, max: 100 }, description: "0 a 100" },
    label: { control: "text", description: "Nome acessível" },
    size: { control: { type: "range", min: 24, max: 96, step: 4 }, description: "Só no circular, em px" },
  },
  args: { kind: "linear", indeterminate: false, label: "Carregando processos", value: 40, size: 48 },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ kind, indeterminate, value, size, ...args }) =>
    kind === "circular" ? (
      <CircularProgress {...args} size={size} value={indeterminate ? undefined : value} />
    ) : (
      <div style={{ maxWidth: 360 }}>
        <LinearProgress {...args} value={indeterminate ? undefined : value} />
      </div>
    ),
};

export const Linear: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 360 }}>
      <LinearProgress label="Sem progresso" value={0} />
      <LinearProgress label="Enviando arquivo" value={35} />
      <LinearProgress label="Quase lá" value={90} />
      <LinearProgress label="Concluído" value={100} />
      <LinearProgress label="Carregando" />
    </div>
  ),
};

export const Circular: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <CircularProgress label="Sem progresso" value={0} />
      <CircularProgress label="Gerando relatório" value={35} />
      <CircularProgress label="Quase lá" value={90} />
      <CircularProgress label="Concluído" value={100} />
      <CircularProgress label="Carregando" />
      <CircularProgress label="Carregando" size={24} />
    </div>
  ),
};

function Upload() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setValue((current) => (current >= 100 ? 0 : current + 5)), 400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 360 }}>
      <span id="upload-label" className="pgm-body-medium">
        planilha-honorarios.xlsx · {value}%
      </span>
      <LinearProgress aria-labelledby="upload-label" value={value} />
    </div>
  );
}

export const EnvioDeArquivo: Story = {
  name: "Envio de arquivo",
  render: () => <Upload />,
};
