import type { Meta, StoryObj } from "@storybook/react-vite";
import { BarList, type BarListProps } from "./BarList";

const ITENS = [
  { key: "total", label: "Total de negociações", value: 412.0 },
  { key: "ativos", label: "Parcelamentos ativos", value: 312.7, color: "var(--pgm-sys-color-success)" },
  { key: "atraso", label: "Em atraso", value: 41.3, color: "var(--pgm-sys-color-warning)" },
  { key: "perdidas", label: "Perdidas no ano", value: 58.0, color: "var(--pgm-sys-color-error)", supportingText: "Canceladas ou rompidas" },
];

type Args = Omit<BarListProps, "items"> & { itens: number };

const meta: Meta<Args> = {
  title: "Componentes/Gráficos/BarList",
  component: BarList as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Lista de barras horizontais: rótulo, barra proporcional ao maior valor (ou a `max`) e valor formatado. É uma lista comum, então o leitor de tela lê rótulo e valor sem tabela extra. No celular, a barra desce para baixo do rótulo.",
      },
    },
  },
  argTypes: {
    itens: { control: { type: "range", min: 1, max: 4 }, description: "Só na história: quantos itens" },
    max: { control: "number", description: "Valor de 100% (padrão: o maior)" },
    loading: { control: "boolean", description: "Carregando" },
    loadingRows: { control: { type: "range", min: 1, max: 8 }, description: "Linhas do carregamento" },
  },
  args: { itens: 4, loading: false, loadingRows: 4 },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ itens, ...args }) => (
    <BarList {...args} items={ITENS.slice(0, itens)} formatValue={(value) => `R$ ${new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1 }).format(value)} mi`} />
  ),
};
