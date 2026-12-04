import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { Table } from "../Table";
import { EmptyState } from "./EmptyState";

const meta: Meta<typeof EmptyState> = {
  title: "Componentes/EmptyState",
  component: EmptyState,
  parameters: {
    docs: {
      description: {
        component:
          "Mensagem para lista, busca ou tela sem conteúdo. O MD3 não tem esse componente; ele usa só os tokens: ícone (Material Symbols Rounded), título em `title-medium`, descrição em `body-medium` e uma ação opcional. A `Table` usa o `EmptyState` quando recebe um texto em `emptyState`.",
      },
    },
  },
  argTypes: {
    icon: { control: "select", options: [undefined, "inbox", "search_off", "newspaper", "folder_open", "event_busy", "cloud_off"], description: "Nome do símbolo" },
    title: { control: "text" },
    description: { control: "text" },
    action: { control: "select", options: ["nenhuma", "botão"], mapping: { nenhuma: undefined, botão: "BUTTON" }, description: "Botão de ação" },
  },
  args: {
    icon: "inbox",
    title: "Nenhum processo na caixa",
    description: "Os processos tramitados para você aparecem aqui.",
    action: "nenhuma" as never,
  },
};

export default meta;

type Story = StoryObj<typeof EmptyState>;

export const Playground: Story = {
  render: ({ action, ...args }) => (
    <EmptyState {...args} action={action ? <Button icon={<span className="material-symbols-rounded">add</span>}>Novo processo</Button> : undefined} />
  ),
};

export const ComAcao: Story = {
  name: "Com ação",
  args: {
    icon: "newspaper",
    title: "Nenhuma notícia cadastrada",
    description: "As notícias publicadas aparecem na página inicial do Portal.",
    action: <Button icon={<span className="material-symbols-rounded">add</span>}>Nova notícia</Button>,
  },
};

export const SemResultados: Story = {
  name: "Busca sem resultados",
  args: {
    icon: "search_off",
    title: "Nenhum resultado para “execução fiscal 2019”",
    description: "Confira a grafia ou tente outros termos.",
    action: <Button variant="outlined">Limpar filtros</Button>,
  },
};

export const SoTitulo: Story = {
  name: "Só título",
  args: { icon: undefined, description: undefined, title: "Nada por aqui" },
};

export const NaTabela: Story = {
  name: "Na tabela",
  render: () => (
    <Table
      caption="Contatos"
      columns={[
        { key: "setor", header: "Setor", render: (row: { setor: string }) => row.setor },
        { key: "email", header: "E-mail", render: () => "" },
      ]}
      rows={[]}
      rowKey={(row) => row.setor}
      emptyState={<EmptyState icon="contacts" title="Nenhum contato cadastrado" description="Cadastre o primeiro setor para ele aparecer em Contatos." />}
    />
  ),
};
