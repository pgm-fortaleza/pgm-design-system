import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { Card, CardHeader } from "../Card";
import { StatusTag } from "../StatusTag";
import { DescriptionList } from "./DescriptionList";

type Args = ComponentProps<typeof DescriptionList> & { itemCount: number; withEmpty: boolean };

const ITEMS = [
  { label: "Responsável", value: "Maria Exemplo da Silva" },
  { label: "Tipo de receita", value: "IPTU" },
  { label: "Exercício", value: "2023" },
  { label: "Saldo devedor", value: "R$ 1.840,22" },
  { label: "Fase", value: <StatusTag tone="warning">Em aberto</StatusTag> },
  { label: "Inscrição", value: "24.01.003.512.07" },
  { label: "Vencimento", value: "10/12/2026" },
  { label: "Observação", value: "Débito com parcelamento cancelado em 2025 por falta de pagamento.", fullWidth: true },
];

const meta: Meta<Args> = {
  title: "Componentes/DescriptionList",
  component: DescriptionList,
  parameters: {
    docs: {
      description: {
        component:
          "Pares rótulo-valor em grade (`<dl>`): dados da CDA, do contribuinte, do processo e do prazo. Substitui o `TableData` e os rótulos em negrito soltos. `columns` é o máximo de colunas: quando cada coluna ficaria mais estreita que `minColumnWidth` (180px), a grade reduz sozinha até uma coluna no celular. `fullWidth` num item ocupa a linha inteira. `layout=\"inline\"` põe rótulo e valor lado a lado (linha expandida, painéis estreitos). Valor vazio vira `emptyValue` (\"—\"); zero continua zero. Variáveis: `--pgm-description-list-min-column-width`, `--pgm-description-list-column-gap`, `--pgm-description-list-row-gap`, `--pgm-description-list-label-width`, `--pgm-description-list-label-color` e `--pgm-description-list-value-color`.",
      },
    },
  },
  argTypes: {
    columns: { control: "inline-radio", options: [1, 2, 3, 4], description: "Máximo de colunas" },
    layout: { control: "inline-radio", options: ["stacked", "inline"] },
    emptyValue: { control: "text", description: "Texto para valor vazio" },
    minColumnWidth: { control: "text", description: "Largura mínima de cada coluna antes de reduzir (CSS)" },
    itemCount: { name: "itens", control: { type: "range", min: 1, max: 8 }, description: "Só na história" },
    withEmpty: { name: "com valor vazio", control: "boolean", description: "Só na história: troca um valor por `null`" },
    items: { control: false },
  },
  args: { columns: 3, layout: "stacked", emptyValue: "—", minColumnWidth: "180px", itemCount: 8, withEmpty: false, items: ITEMS },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ itemCount, withEmpty, items: _items, ...args }) => {
    const items = ITEMS.slice(0, itemCount).map((item, index) => (withEmpty && index === 1 ? { ...item, value: null } : item));
    return <DescriptionList {...args} items={items} />;
  },
};

export const EmCartao: Story = {
  name: "Dentro de um cartão",
  render: () => (
    <Card style={{ maxWidth: 720 }}>
      <CardHeader title="Dados da inscrição" />
      <DescriptionList items={ITEMS.slice(0, 6)} />
    </Card>
  ),
};

export const LadoALado: Story = {
  name: "Rótulo e valor lado a lado",
  render: () => (
    <div style={{ maxWidth: 420 }}>
      <DescriptionList
        layout="inline"
        columns={1}
        items={[
          { label: "Responsável atual", value: "Ana Souza" },
          { label: "Procurador(a) titular", value: "Carlos Exemplo" },
          { label: "Área atual", value: "Procuradoria Judicial" },
          { label: "Prazo", value: <StatusTag tone="error">Vence hoje</StatusTag> },
        ]}
      />
    </div>
  ),
};
