import type { Meta, StoryObj } from "@storybook/react-vite";
import { LineChart, type LineChartProps } from "./CartesianChart";

const PRESCRITO = [3.1, 2.8, 2.6, 3.4, 2.2, 1.9, 2.4, 2.1, 1.6, 1.4, 1.2, null];
const IRIA = [3.4, 3.0, 2.9, 3.6, 2.6, 2.4, 2.7, 2.5, 2.2, 2.0, 1.8, 1.7];

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
const MESES_LONGOS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const milhoes = (value: number) => `R$ ${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(value)} mi`;

type Args = Omit<LineChartProps, "categories" | "series"> & { area: boolean; tracejada: boolean };

const meta: Meta<Args> = {
  title: "Componentes/Gráficos/LineChart",
  component: LineChart as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Gráfico de linha em SVG, com a mesma API do `BarChart`: séries com área (`area`) ou tracejadas (`dashed`), valores ausentes (`null`) pulados, dica pelo mouse e pelas setas e tabela oculta para leitor de tela.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Nome do gráfico" },
    area: { control: "boolean", description: "Só na história: área sob \"Prescrito\"" },
    tracejada: { control: "boolean", description: "Só na história: \"Iria prescrever\" tracejada" },
    height: { control: { type: "range", min: 120, max: 400, step: 10 }, description: "Altura em px" },
    highlight: { control: { type: "range", min: 0, max: 11 }, description: "Categoria em destaque" },
    loading: { control: "boolean", description: "Carregando" },
    showLegend: { control: "boolean", description: "Legenda" },
  },
  args: { label: "Prescrições de 2025", area: true, tracejada: true, height: 200, highlight: 10, loading: false },
  decorators: [(Story) => <div style={{ maxWidth: 760 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ area, tracejada, ...args }) => (
    <LineChart
      {...args}
      categories={MESES}
      formatValue={milhoes}
      formatCategory={(_, index) => `${MESES_LONGOS[index]} de 2025`}
      series={[
        { key: "prescrito", label: "Prescrito", data: PRESCRITO, color: "var(--pgm-sys-color-error)", area },
        { key: "iria", label: "Iria prescrever", data: IRIA, color: "var(--pgm-sys-color-outline)", dashed: tracejada },
      ]}
    />
  ),
};
