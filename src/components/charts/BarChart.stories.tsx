import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, CardHeader } from "../Card";
import { BarChart, type BarChartProps } from "./CartesianChart";

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
const MESES_LONGOS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const ARRECADACAO_2025 = [18.2, 21.4, 25.1, 22.3, 27.9, 24.6, 29.3, 31.2, 26.4, 28.8, 30.1, null];
const ARRECADACAO_2024 = [16.1, 18.3, 20.2, 21.7, 22.4, 20.9, 24.1, 25.5, 23.2, 24.6, 26.3, 29.4];
const milhoes = (value: number) => `R$ ${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(value)} mi`;

type Args = Omit<BarChartProps, "categories" | "series"> & { meses: number; comparar: boolean; mesAtual: boolean };

const meta: Meta<Args> = {
  title: "Componentes/Gráficos/BarChart",
  component: BarChart as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Gráfico de colunas em SVG, sem dependência, com as cores de `chartColors()` e os tokens de grade e texto (segue o tema e o modo escuro). Séries agrupadas ou empilhadas (`stacked`), destaque de uma categoria (`highlight`, ex.: o mês atual) e dica ao passar o mouse ou com as setas do teclado (Home e End vão às pontas). Para leitor de tela, os dados vão numa tabela oculta com o mesmo nome do gráfico. `formatValue` formata a dica e a tabela; `formatAxis`, o eixo (padrão compacto em pt-BR); `formatCategory`, o nome completo da categoria.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Nome do gráfico (leitor de tela e tabela)" },
    meses: { control: { type: "range", min: 1, max: 12 }, description: "Só na história: quantos meses" },
    comparar: { control: "boolean", description: "Só na história: segunda série (2024)" },
    mesAtual: { name: "mês atual", control: "boolean", description: "Só na história: `highlight` em novembro" },
    stacked: { control: "boolean", description: "Empilha as séries" },
    height: { control: { type: "range", min: 120, max: 400, step: 10 }, description: "Altura em px" },
    showLegend: { control: "boolean", description: "Legenda (padrão: com mais de uma série)" },
    loading: { control: "boolean", description: "Carregando" },
    emptyText: { control: "text", description: "Texto sem dados" },
    max: { control: "number", description: "Topo do eixo (padrão: arredondado do maior valor)" },
  },
  args: { label: "Arrecadação mensal da dívida ativa", meses: 12, comparar: true, mesAtual: true, stacked: false, height: 240, loading: false, emptyText: "Sem dados no período" },
  decorators: [(Story) => <div style={{ maxWidth: 760 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ meses, comparar, mesAtual, ...args }) => (
    <BarChart
      {...args}
      categories={MESES.slice(0, meses)}
      highlight={mesAtual ? 10 : undefined}
      formatValue={milhoes}
      formatAxis={(value) => `${value}`}
      formatCategory={(_, index) => `${MESES_LONGOS[index]} de 2025`}
      series={[
        { key: "2025", label: "2025", data: ARRECADACAO_2025.slice(0, meses) },
        ...(comparar ? [{ key: "2024", label: "2024", data: ARRECADACAO_2024.slice(0, meses), color: "var(--pgm-sys-color-tertiary-fixed-dim)" }] : []),
      ]}
    />
  ),
};

export const NoCartao: Story = {
  name: "No cartão",
  parameters: { controls: { disable: true } },
  render: () => (
    <Card>
      <CardHeader title="Arrecadação anual da dívida ativa" subtitle="Valores mensais de 2025 comparados a 2024 (R$ mi)" />
      <BarChart
        label="Arrecadação mensal de 2025 e 2024"
        categories={MESES}
        highlight={10}
        formatValue={milhoes}
        formatAxis={(value) => `${value}`}
        series={[
          { key: "2025", label: "2025", data: ARRECADACAO_2025 },
          { key: "2024", label: "2024", data: ARRECADACAO_2024, color: "var(--pgm-sys-color-tertiary-fixed-dim)" },
        ]}
      />
    </Card>
  ),
};
