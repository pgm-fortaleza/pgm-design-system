import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { MetricCard } from "../MetricCard";
import { RichTooltip, type RichTooltipProps } from "./RichTooltip";

type Args = Omit<RichTooltipProps, "children" | "actions"> & { comAcao: boolean };

const meta: Meta<Args> = {
  title: "Componentes/RichTooltip",
  component: RichTooltip as unknown as Meta<Args>["component"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Dica rica do MD3: título, texto e, se quiser, ações. Sem ações, abre ao passar o mouse ou focar e descreve o elemento (`aria-describedby`). Com ações (ou `persistent`), abre no clique como um diálogo não modal: Tab chega nas ações, Esc fecha e devolve o foco, e o clique fora fecha. Fica na camada do topo, então não é cortada por tabelas ou cartões com `overflow`. Serve para explicar cálculos, como a fórmula do saldo devedor.",
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Título (subhead)" },
    text: { control: "text", description: "Texto de apoio" },
    comAcao: { name: "com ação", control: "boolean", description: "Só na história: mostra o link \"Ver padrão de cálculo\" (`actions`)" },
    persistent: { control: "select", options: [undefined, true, false], description: "Abre no clique e fica aberta (padrão: quando há ações)" },
    placement: { control: "select", options: ["bottom-start", "bottom-end", "top-start", "top-end"], description: "Posição em relação ao elemento" },
    open: { control: "select", options: [undefined, true, false], description: "Controla a abertura por fora" },
    label: { control: "text", description: "Nome do diálogo quando não há título" },
    onOpenChange: { control: false, description: "Avisa quando abre ou fecha" },
    surfaceClassName: { control: false },
  },
  args: {
    title: "Saldo devedor",
    text: "Valor atual + multa punitiva atual + correção monetária + juros + multa moratória + encargos.",
    comAcao: false,
    placement: "bottom-start",
    onOpenChange: fn(),
  },
  decorators: [(Story) => <div style={{ padding: "24px 24px 200px" }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ comAcao, ...args }) => (
    <RichTooltip {...args} actions={comAcao ? <Button variant="text">Ver padrão de cálculo</Button> : undefined}>
      <IconButton icon={<span className="material-symbols-rounded">info</span>} label="Como o saldo é calculado" />
    </RichTooltip>
  ),
};

export const ComAcoes: Story = {
  name: "Com ações",
  args: { comAcao: true },
  render: Playground.render,
};

export const NoIndicador: Story = {
  name: "No indicador",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ width: 320 }}>
      <MetricCard
        label="Acervo da dívida ativa"
        value="R$ 4,82 bi"
        delta="+3,2% vs. 2024"
        supportingText="Soma dos saldos das CDAs ativas"
        action={
          <RichTooltip title="Acervo" text="Soma dos saldos devedores das CDAs em aberto, parceladas ou ajuizadas. Não inclui CDAs extintas." placement="bottom-end">
            <IconButton size="small" icon={<span className="material-symbols-rounded">info</span>} label="Como o acervo é calculado" />
          </RichTooltip>
        }
      />
    </div>
  ),
};
