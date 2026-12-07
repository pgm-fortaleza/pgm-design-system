import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { Timeline, TimelineGroup, TimelineItem, type TimelineProps } from "./Timeline";

type Args = Omit<TimelineProps, "children"> & { agrupada: boolean; comAcoes: boolean };

const meta: Meta<Args> = {
  title: "Componentes/Timeline",
  component: Timeline as unknown as Meta<Args>["component"],
  subcomponents: { TimelineGroup: TimelineGroup as ComponentType<unknown>, TimelineItem: TimelineItem as ComponentType<unknown> },
  parameters: {
    docs: {
      description: {
        component:
          "Linha do tempo em lista ordenada: cada `TimelineItem` tem ícone num círculo com tom (`neutral`, `primary`, `success`, `warning`, `error`), título, hora (`time`, com `dateTime` vira `<time>`), texto de apoio, conteúdo e ações. `TimelineGroup` agrupa por dia com um título (`h3` por padrão), como nos andamentos do Processos.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Nome da lista para leitores de tela" },
    density: { control: "inline-radio", options: [0, -1, -2], description: "Densidade (círculo de 40, 32 ou 24 px)" },
    agrupada: { control: "boolean", description: "Só na história: agrupa por dia (`TimelineGroup`)" },
    comAcoes: { name: "com ações", control: "boolean", description: "Só na história: botão em `actions`" },
  },
  args: { label: "Linha do tempo da CDA", density: 0, agrupada: false, comAcoes: false },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ agrupada, comAcoes, ...args }) => {
    const acao = comAcoes ? <Button variant="text" size="extra-small">Ver boleto</Button> : undefined;
    if (agrupada) {
      return (
        <Timeline {...args}>
          <TimelineGroup label="10/11/2025" dateTime="2025-11-10">
            <TimelineItem icon="request_quote" tone="primary" title="Boleto gerado" time="14:32" supportingText="Parcela 1 · R$ 318,40 · Gerado por Ana Souza" actions={acao} />
            <TimelineItem icon="handshake" tone="success" title="Negociação 2025.000123" time="14:30" supportingText="12 parcelas · Solicitado por Maria Exemplo" />
          </TimelineGroup>
          <TimelineGroup label="02/06/2024" dateTime="2024-06-02">
            <TimelineItem icon="gavel" tone="warning" title="Protesto solicitado" time="09:15" supportingText="Protocolo 0001234567" />
          </TimelineGroup>
          <TimelineGroup label="15/03/2022" dateTime="2022-03-15">
            <TimelineItem icon="swap_horiz" title="Fase atualizada para Em aberto" time="08:00" supportingText="Inscrição em dívida ativa" />
          </TimelineGroup>
        </Timeline>
      );
    }
    return (
      <Timeline {...args}>
        <TimelineItem icon="request_quote" tone="primary" title="Boleto gerado" time="10/11/2025" dateTime="2025-11-10" supportingText="Parcela 1 · R$ 318,40 · Gerado por Ana Souza" actions={acao} />
        <TimelineItem icon="handshake" tone="success" title="Negociação 2025.000123" time="10/11/2025" supportingText="12 parcelas · Solicitado por Maria Exemplo" />
        <TimelineItem icon="gavel" tone="warning" title="Protesto solicitado" time="02/06/2024" supportingText="Protocolo 0001234567" />
        <TimelineItem icon="block" tone="error" title="Boleto cancelado" time="20/05/2024" supportingText="Vencido sem pagamento" />
        <TimelineItem icon="swap_horiz" title="Fase atualizada para Em aberto" time="15/03/2022" supportingText="Inscrição em dívida ativa" />
      </Timeline>
    );
  },
};

export const Andamentos: Story = {
  name: "Andamentos por dia",
  args: { label: "Andamentos do processo", agrupada: true, density: -1 },
  render: () => (
    <Timeline label="Andamentos do processo" density={-1}>
      <TimelineGroup label="Hoje" dateTime="2026-12-07">
        <TimelineItem icon="attach_file" tone="primary" title="Juntada de documento" time="14:20" supportingText="Petição intermediária · Procurador Exemplo" />
        <TimelineItem icon="send" title="Tramitado para Procuradoria Fiscal" time="11:05" />
      </TimelineGroup>
      <TimelineGroup label="05/12/2026" dateTime="2026-12-05">
        <TimelineItem icon="call_split" title="Distribuído" time="09:00" supportingText="2ª Vara de Execuções Fiscais" />
        <TimelineItem icon="inbox" tone="success" title="Recebido" time="08:10" />
      </TimelineGroup>
    </Timeline>
  ),
};
