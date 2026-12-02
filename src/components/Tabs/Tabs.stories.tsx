import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Tabs, type TabItem, type TabsProps } from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Componentes/Tabs",
  component: Tabs,
  parameters: {
    docs: {
      description: {
        component:
          "Abas do MD3. `primary` no topo da página (indicador do tamanho do texto, ícone acima do rótulo) e `secondary` dentro de uma área (indicador da largura da aba). `count` mostra a contagem ao lado do rótulo. Fixas dividem a largura; `scrollable` rola na horizontal e leva a aba escolhida para a área visível. Sem `content` nos itens, as abas só navegam (como as caixas do Processos) e o conteúdo fica com a página. Teclado: setas, Home e End trocam de aba. Variáveis: `--pgm-tabs-active-indicator-color`, `--pgm-tabs-active-label-color`, `--pgm-tabs-label-color`, `--pgm-tabs-divider-color` e `--pgm-tabs-container-color`.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary"] },
    scrollable: { control: "boolean" },
  },
};

export default meta;

type Story = StoryObj<typeof Tabs>;

function Controlled({ items, ...props }: Omit<TabsProps, "value" | "onChange">) {
  const [value, setValue] = useState(items[0].value);
  return <Tabs {...props} items={items} value={value} onChange={setValue} />;
}

const boxes: TabItem[] = [
  { value: "entrada", label: "Caixa de entrada", count: 128 },
  { value: "saida", label: "Saída", count: 42 },
  { value: "compartilhados", label: "Compartilhados", count: 9 },
  { value: "citacoes", label: "Citações/Intimações", count: 17 },
  { value: "arquivados", label: "Arquivados" },
];

const detail: TabItem[] = [
  { value: "resumo", label: "Resumo", content: <p className="pgm-body-medium">Execução de título extrajudicial · Município de Fortaleza.</p> },
  { value: "partes", label: "Partes", content: <p className="pgm-body-medium">Polo ativo: Município de Fortaleza. Polo passivo: Maria Fictícia da Silva.</p> },
  { value: "documentos", label: "Documentos", content: <p className="pgm-body-medium">12 documentos na pasta digital.</p> },
  { value: "prazos", label: "Prazos", disabled: true, content: <p /> },
];

export const Playground: Story = {
  args: { label: "Detalhe do processo", variant: "primary", scrollable: false, items: detail },
  render: (args) => <Controlled {...args} />,
};

export const CaixasComContagem: Story = {
  name: "Caixas com contagem",
  render: () => (
    <div style={{ maxWidth: 720 }}>
      <Controlled label="Caixas" items={boxes} scrollable />
    </div>
  ),
};

export const ComIcone: Story = {
  name: "Com ícone",
  render: () => (
    <Controlled
      label="Painel"
      items={[
        { value: "inicio", label: "Início", icon: "home" },
        { value: "agenda", label: "Agenda", icon: "calendar_month" },
        { value: "relatorios", label: "Relatórios", icon: "bar_chart" },
      ]}
    />
  ),
};

export const Secundarias: Story = {
  name: "Secundárias",
  render: () => <Controlled label="Detalhe do processo" variant="secondary" items={detail} />,
};

export const NoCelular: Story = {
  name: "Roláveis no celular",
  render: () => (
    <div style={{ width: 360, border: "1px dashed var(--pgm-sys-color-outline-variant)" }}>
      <Controlled label="Caixas" items={boxes} scrollable />
    </div>
  ),
};
