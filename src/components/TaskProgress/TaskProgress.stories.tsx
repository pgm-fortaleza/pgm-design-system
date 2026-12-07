import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { TaskProgress, type TaskItemStatus, type TaskProgressItem, type TaskProgressProps } from "./TaskProgress";

const PROCESSOS = Array.from({ length: 12 }, (_, index) => `00012${String(index + 30).padStart(2, "0")}-56.2026.8.06.0001`);

const montar = (feitos: number, falhas: number[]): TaskProgressItem[] =>
  PROCESSOS.map((label, index) => {
    const status: TaskItemStatus = falhas.includes(index) && index < feitos ? "error" : index < feitos ? "done" : index === feitos ? "running" : "pending";
    return { key: label, label, status, error: status === "error" ? "Sem permissão no setor de destino" : undefined };
  });

type Args = Omit<TaskProgressProps, "items" | "title" | "onRetry" | "onCancel" | "onClose" | "actions"> & {
  feitos: number;
  comFalha: boolean;
  cancelavel: boolean;
  onRetry: () => void;
};

const meta: Meta<Args> = {
  title: "Componentes/TaskProgress",
  component: TaskProgress as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Cartão de progresso de uma tarefa em lote (tramitar, assinar, gerar boletos), no canto da tela (`position=\"fixed\"`) ou no fluxo (`static`). Mostra o título (lido quando muda), o resumo \"8 de 12 concluídos · 1 com erro\", a barra e, ao expandir, cada item com seu estado e \"tentar de novo\" nos que falharam. Aceita só contagens (`total`, `completed`, `failed`) quando não há lista. Ao terminar, a barra some e aparece o botão de fechar.",
      },
    },
  },
  argTypes: {
    feitos: { control: { type: "range", min: 0, max: 12 }, description: "Só na história: quantos itens já foram processados" },
    comFalha: { name: "com falha", control: "boolean", description: "Só na história: dois itens com erro" },
    cancelavel: { name: "cancelável", control: "boolean", description: "Só na história: `onCancel`" },
    supportingText: { control: "text", description: "Texto no lugar do resumo" },
    defaultExpanded: { control: "boolean", description: "Começa com os itens à mostra" },
    position: { control: "inline-radio", options: ["fixed", "static"], description: "No canto da tela ou no fluxo" },
    labels: { control: "object", description: "Textos do componente" },
    onRetry: { control: false },
  },
  args: { feitos: 8, comFalha: true, cancelavel: true, defaultExpanded: true, position: "static", onRetry: fn() },
  decorators: [(Story) => <div style={{ minHeight: 420 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ feitos, comFalha, cancelavel, onRetry, ...args }) => (
    <TaskProgress
      {...args}
      key={String(args.defaultExpanded)}
      title={feitos >= 12 ? "12 processos tramitados" : `Tramitando ${Math.min(feitos + 1, 12)} de 12`}
      items={montar(feitos, comFalha ? [2, 5] : [])}
      onRetry={onRetry}
      onCancel={cancelavel ? () => {} : undefined}
      onClose={() => {}}
    />
  ),
};

export const EmAndamento: Story = {
  name: "Em andamento (simulado)",
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [feitos, setFeitos] = useState(0);
    const [aberto, setAberto] = useState(false);
    useEffect(() => {
      if (!aberto || feitos >= 12) return;
      const timer = setTimeout(() => setFeitos((value) => value + 1), 500);
      return () => clearTimeout(timer);
    }, [aberto, feitos]);
    return (
      <>
        <Button onClick={() => { setFeitos(0); setAberto(true); }}>Tramitar 12 processos</Button>
        {aberto && (
          <TaskProgress
            title={feitos >= 12 ? "12 processos tramitados" : `Tramitando ${feitos + 1} de 12`}
            items={montar(feitos, [4])}
            onRetry={() => {}}
            onCancel={() => setAberto(false)}
            onClose={() => setAberto(false)}
          />
        )}
      </>
    );
  },
};
