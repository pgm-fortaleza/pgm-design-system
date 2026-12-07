import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { AppShell } from "../AppShell";
import { Button } from "../Button";
import { NavigationDrawerItem } from "../NavigationDrawer";
import { Table, type TableColumn, type TableKey } from "../Table";
import { TopAppBar } from "../TopAppBar";
import { ActionBar, type ActionBarProps } from "./ActionBar";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

type Args = Omit<ActionBarProps, "actions"> & { acoes: number };

const ACOES = [
  <Button key="extrato" variant="outlined" icon={symbol("receipt_long")}>Gerar extrato</Button>,
  <Button key="simular" variant="tonal" icon={symbol("calculate")}>Simular parcelamento</Button>,
  <Button key="negociar" variant="tonal" icon={symbol("handshake")}>Gerar negociação</Button>,
  <Button key="boleto" icon={symbol("request_quote")}>Gerar boleto à vista</Button>,
];

const meta: Meta<Args> = {
  title: "Componentes/ActionBar",
  component: ActionBar as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Barra de ações da seleção, fixa no rodapé: resumo (`title`, lido quando muda), texto de apoio, botão de desmarcar (`onClear`) e ações. `position=\"sticky\"` (padrão) gruda no fim da área rolável; dentro do `AppShell` ela encosta nas bordas do conteúdo. `fixed` cobre a largura da tela; `static` vira um cartão no fluxo. Some com `open={false}`.",
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Resumo da seleção (contagem e total)" },
    supportingText: { control: "text", description: "Texto de apoio" },
    acoes: { name: "ações", control: { type: "range", min: 0, max: 4 }, description: "Só na história: quantos botões" },
    position: { control: "inline-radio", options: ["sticky", "fixed", "static"], description: "Como a barra se prende" },
    open: { control: "boolean", description: "Mostra a barra" },
    clearLabel: { control: "text", description: "Texto do botão de desmarcar" },
    label: { control: "text", description: "Nome da região para leitores de tela" },
    bleed: { control: "select", options: [undefined, true, false], description: "Encosta nas bordas do conteúdo do `AppShell` (padrão: automático)" },
    onClear: { control: false },
  },
  args: {
    title: "2 CDAs selecionadas · R$ 3.729,45",
    supportingText: "Grupo IPTU",
    acoes: 4,
    position: "static",
    open: true,
    clearLabel: "Desmarcar todos",
    label: "Ações da seleção",
    onClear: fn(),
  },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ acoes, ...args }) => <ActionBar {...args} actions={acoes ? <>{ACOES.slice(4 - acoes)}</> : undefined} />,
};

interface Processo {
  id: number;
  numero: string;
  fluxo: string;
}

const PROCESSOS: Processo[] = Array.from({ length: 14 }, (_, index) => ({
  id: index + 1,
  numero: `0000${index + 1}-12.2025.8.06.0001`,
  fluxo: index % 2 ? "Execução fiscal" : "Judicial",
}));

const columns: TableColumn<Processo>[] = [
  { key: "numero", header: "Processo", render: (row) => row.numero },
  { key: "fluxo", header: "Fluxo", render: (row) => row.fluxo },
];

export const NaTela: Story = {
  name: "Na tela com seleção",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story: "Dentro do `AppShell`: a barra aparece quando há seleção, gruda no fim da tela enquanto a lista rola e encosta nas bordas do conteúdo.",
      },
    },
  },
  render: function Render() {
    const [keys, setKeys] = useState<TableKey[]>([1, 2, 3]);
    return (
      <div style={{ height: 640, overflow: "auto" }}>
        <AppShell
          topBar={<TopAppBar title="Ágilis Processos" />}
          navigation={<NavigationDrawerItem href="#caixa" icon="inbox" active>Caixa de processos</NavigationDrawerItem>}
        >
          <Table<Processo>
            caption="Caixa de processos"
            columns={columns}
            rows={PROCESSOS}
            rowKey={(row) => row.id}
            selectedKeys={keys}
            onSelectionChange={setKeys}
            getRowLabel={(row) => `Selecionar ${row.numero}`}
          />
          <ActionBar
            open={keys.length > 0}
            title={`${keys.length} ${keys.length === 1 ? "processo selecionado" : "processos selecionados"}`}
            supportingText="Fluxos Judicial e Execução fiscal"
            onClear={() => setKeys([])}
            actions={
              <>
                <Button variant="text" icon={symbol("label")}>Marcadores</Button>
                <Button variant="outlined" icon={symbol("call_split")}>Distribuir</Button>
                <Button icon={symbol("send")}>Tramitar</Button>
              </>
            }
          />
        </AppShell>
      </div>
    );
  },
};
