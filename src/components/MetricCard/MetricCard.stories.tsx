import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "../IconButton";
import { LinearProgress } from "../Progress";
import { RichTooltip } from "../RichTooltip";
import { MetricCard, type MetricCardProps } from "./MetricCard";

type Args = Omit<MetricCardProps, "action" | "children"> & { comAjuda: boolean; comProgresso: boolean };

const meta: Meta<Args> = {
  title: "Componentes/MetricCard",
  component: MetricCard as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Cartão de indicador: rótulo, valor em destaque (números tabulares), variação com seta e texto de apoio. A direção sai do sinal de `delta` (`+` sobe, `-` desce) ou de `trend`; a cor segue a direção, e `sentiment` inverte quando cair é bom (atrasos, prazo médio). O leitor de tela ouve \"Alta\", \"Queda\" ou \"Estável\" antes da variação. `action` põe um botão no canto (ex.: `RichTooltip` com a explicação) e `children` entra no fim (gráfico, progresso).",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Rótulo" },
    value: { control: "text", description: "Valor formatado" },
    delta: { control: "text", description: "Variação (o sinal define a direção)" },
    trend: { control: "select", options: [undefined, "up", "down", "neutral"], description: "Direção (padrão: pelo sinal de `delta`)" },
    sentiment: { control: "select", options: [undefined, "positive", "negative", "neutral"], description: "Se a variação é boa ou ruim (padrão: subir é bom)" },
    supportingText: { control: "text", description: "Texto de apoio" },
    icon: { control: "text", description: "Ícone do Material Symbols ao lado do rótulo" },
    size: { control: "inline-radio", options: ["medium", "small"], description: "Tamanho do valor (26 ou 22 px)" },
    variant: { control: "inline-radio", options: ["outlined", "filled", "elevated"], description: "Variante do cartão" },
    padding: { control: "inline-radio", options: ["normal", "compact", "none"], description: "Espaçamento interno" },
    loading: { control: "boolean", description: "Mostra marcadores de carregamento" },
    comAjuda: { name: "com ajuda", control: "boolean", description: "Só na história: botão de ajuda com `RichTooltip` (`action`)" },
    comProgresso: { name: "com progresso", control: "boolean", description: "Só na história: barra de progresso no fim (`children`)" },
    trendLabels: { control: "object", description: "Textos lidos antes da variação" },
  },
  args: {
    label: "Acervo da dívida ativa",
    value: "R$ 4,82 bi",
    delta: "+3,2% vs. 2024",
    supportingText: "Soma dos saldos das CDAs ativas",
    icon: "",
    size: "medium",
    variant: "outlined",
    padding: "normal",
    loading: false,
    comAjuda: false,
    comProgresso: false,
  },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 340 }}><Story /></div>],
  render: ({ comAjuda, comProgresso, icon, ...args }) => (
    <MetricCard
      {...args}
      icon={icon || undefined}
      action={
        comAjuda ? (
          <RichTooltip title="Acervo" text="Soma dos saldos devedores das CDAs em aberto, parceladas ou ajuizadas." placement="bottom-end">
            <IconButton size="small" icon={<span className="material-symbols-rounded">info</span>} label="Como o acervo é calculado" />
          </RichTooltip>
        ) : undefined
      }
    >
      {comProgresso ? <LinearProgress value={64} label="64% da meta anual" /> : undefined}
    </MetricCard>
  ),
};

export const Painel: Story = {
  name: "Painel",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
      <MetricCard label="Acervo da dívida ativa" value="R$ 4,82 bi" delta="+3,2% vs. 2024" supportingText="Soma dos saldos das CDAs ativas" />
      <MetricCard label="Arrecadado em 2025" value="R$ 286,4 mi" delta="+11,8% vs. 2024" />
      <MetricCard label="Parcelamentos ativos" value="12.480" supportingText="R$ 312,7 mi em promessas" />
      <MetricCard label="Negociações em atraso" value="1.932" delta="-4,1% no mês" sentiment="positive" supportingText="R$ 41,3 mi" />
    </div>
  ),
};

export const Variacoes: Story = {
  name: "Variações",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
      <MetricCard size="small" label="Sobe e é bom" value="R$ 286,4 mi" delta="+11,8%" />
      <MetricCard size="small" label="Cai e é ruim" value="R$ 41,3 mi" delta="-2,4%" />
      <MetricCard size="small" label="Cai e é bom" value="1.932" delta="-4,1%" sentiment="positive" />
      <MetricCard size="small" label="Sobe e é ruim" value="38 dias" delta="+6 dias" sentiment="negative" />
      <MetricCard size="small" label="Estável" value="12 dias" delta="0 dia" trend="neutral" />
      <MetricCard size="small" label="Carregando" value="" loading supportingText="…" />
    </div>
  ),
};
