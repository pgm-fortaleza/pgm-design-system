import type { Meta, StoryObj } from "@storybook/react-vite";
import { DonutChart, type DonutChartProps } from "./DonutChart";

const FASES = [
  { key: "aberto", label: "Em aberto", value: 1832, color: "var(--pgm-sys-color-warning)" },
  { key: "negociacao", label: "Em negociação", value: 1061, color: "var(--pgm-sys-color-info)" },
  { key: "protestada", label: "Protestada", value: 819, color: "var(--pgm-sys-color-secondary)" },
  { key: "ajuizada", label: "Ajuizada", value: 675, color: "var(--pgm-sys-color-tertiary)" },
  { key: "atraso", label: "Em atraso", value: 434, color: "var(--pgm-sys-color-error)" },
];

type Args = Omit<DonutChartProps, "segments"> & { fases: number; coresDoTema: boolean };

const meta: Meta<Args> = {
  title: "Componentes/Gráficos/DonutChart",
  component: DonutChart as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Gráfico de rosca em SVG para distribuições (ex.: acervo por fase). Texto no centro (`centerValue`, `centerLabel`), que mostra o segmento sob o mouse; legenda com percentuais; tabela oculta com valor e percentual. Sem `color`, usa `chartColors()`.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Nome do gráfico" },
    fases: { control: { type: "range", min: 1, max: 5 }, description: "Só na história: quantos segmentos" },
    coresDoTema: { name: "cores semânticas", control: "boolean", description: "Só na história: cores de aviso, info, erro etc. em vez de `chartColors()`" },
    centerValue: { control: "text", description: "Valor no centro" },
    centerLabel: { control: "text", description: "Texto abaixo do valor" },
    size: { control: { type: "range", min: 120, max: 280, step: 10 }, description: "Diâmetro em px" },
    thickness: { control: { type: "range", min: 8, max: 40 }, description: "Espessura do anel" },
    showLegend: { control: "boolean", description: "Legenda" },
    showPercent: { control: "boolean", description: "Percentual na legenda" },
    loading: { control: "boolean", description: "Carregando" },
  },
  args: { label: "Andamento dos créditos por fase", fases: 5, coresDoTema: true, centerValue: "R$ 4,82 bi", centerLabel: "acervo", size: 180, thickness: 22, showLegend: true, showPercent: true, loading: false },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ fases, coresDoTema, ...args }) => (
    <DonutChart
      {...args}
      formatValue={(value) => `R$ ${new Intl.NumberFormat("pt-BR").format(value)} mi`}
      segments={FASES.slice(0, fases).map((fase) => (coresDoTema ? fase : { ...fase, color: undefined }))}
    />
  ),
};
