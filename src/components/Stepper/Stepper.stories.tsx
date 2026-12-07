import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { Button } from "../Button";
import { Stepper, type StepperProps, type StepperStep } from "./Stepper";

const NEGOCIACAO: StepperStep[] = [
  { label: "Simular negociação" },
  { label: "Documentos", supportingText: "Termo e identificação" },
  { label: "Boletos" },
];

const REFIS: StepperStep[] = [
  { label: "Contribuinte" },
  { label: "Débitos" },
  { label: "Condições" },
  { label: "Confirmação" },
];

type Args = Omit<StepperProps, "steps" | "onStepClick"> & { etapas: "negociacao" | "refis"; navegavel: boolean; comErro: boolean };

const meta: Meta<Args> = {
  title: "Componentes/Stepper",
  component: Stepper as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Etapas de um fluxo (negociação, REFIS, novo processo). A etapa atual tem `aria-current=\"step\"`; as concluídas mostram o visto e as com erro, o ponto de exclamação. Com `onStepClick`, dá para voltar às concluídas e ir às que têm erro. No celular, o horizontal mostra só o nome da etapa atual e o texto \"Etapa 2 de 3\".",
      },
    },
  },
  argTypes: {
    etapas: { control: "inline-radio", options: ["negociacao", "refis"], description: "Só na história: negociação (3) ou REFIS (4)" },
    active: { control: { type: "range", min: 0, max: 3 }, description: "Índice da etapa atual" },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"], description: "Orientação" },
    navegavel: { name: "navegável", control: "boolean", description: "Só na história: `onStepClick`" },
    comErro: { name: "com erro", control: "boolean", description: "Só na história: a última etapa com `error`" },
    label: { control: "text", description: "Nome da navegação" },
    stateLabels: { control: "object", description: "Textos lidos por leitor de tela" },
  },
  args: { etapas: "negociacao", active: 1, orientation: "horizontal", navegavel: true, comErro: false, label: "Etapas" },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: function Render({ etapas, navegavel, comErro, active, ...args }) {
    const base = etapas === "refis" ? REFIS : NEGOCIACAO;
    const steps = comErro ? base.map((step, index) => (index === base.length - 1 ? { ...step, error: true } : step)) : base;
    const [current, setCurrent] = useState(active);
    useEffect(() => setCurrent(active), [active]);
    const shown = Math.min(current, steps.length - 1);
    return (
      <div style={{ display: "grid", gap: 24, maxWidth: 720 }}>
        <Stepper {...args} steps={steps} active={shown} onStepClick={navegavel ? setCurrent : undefined} />
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <Button variant="text" disabled={shown === 0} onClick={() => setCurrent(shown - 1)}>Voltar</Button>
          <Button disabled={shown === steps.length - 1} onClick={() => setCurrent(shown + 1)}>Próxima etapa</Button>
        </div>
      </div>
    );
  },
};

export const Vertical: Story = {
  args: { orientation: "vertical", etapas: "refis", active: 2 },
  render: Playground.render,
};
