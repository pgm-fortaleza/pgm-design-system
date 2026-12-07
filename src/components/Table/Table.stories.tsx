import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { IconButton } from "../IconButton";
import { StatusTag } from "../StatusTag";
import { Pagination } from "./Pagination";
import { Table, type TableColumn, type TableProps } from "./Table";

interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  active: boolean;
}

const SECTORS = [
  "Atendimento",
  "Financeiro",
  "Jurídico",
  "Recursos Humanos",
  "Compras e Contratos",
  "Tecnologia",
  "Comunicação",
  "Ouvidoria",
  "Protocolo",
  "Arquivo",
  "Gabinete",
  "Administrativo",
];

const CONTACTS: Contact[] = SECTORS.map((name, index) => ({
  id: index + 1,
  name,
  email: `setor${index + 1}@example.com`,
  phone: index % 3 === 0 ? "—" : `(00) 1234-${String(5600 + index).padStart(4, "0")}`,
  active: index % 4 !== 3,
}));

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

const columns: TableColumn<Contact>[] = [
  { key: "position", header: "Ordem", render: (row) => row.id, width: "80px" },
  { key: "name", header: "Setor", render: (row) => row.name },
  { key: "phone", header: "Telefone", render: (row) => row.phone, width: "160px" },
  {
    key: "status",
    header: "Situação",
    width: "120px",
    render: (row) => <StatusTag tone={row.active ? "success" : "neutral"}>{row.active ? "Ativo" : "Inativo"}</StatusTag>,
  },
  {
    key: "actions",
    header: "Ações",
    srOnlyHeader: true,
    align: "end",
    width: "120px",
    render: (row) => (
      <span style={{ display: "inline-flex" }}>
        <IconButton tooltip label={`Editar ${row.name}`} icon={symbol("edit")} />
        <IconButton tooltip label={`Excluir ${row.name}`} icon={symbol("delete")} />
      </span>
    ),
  },
];

const compactRow = (row: Contact) => (
  <>
    <strong>{row.name}</strong>
    <span>{row.email}</span>
    <StatusTag tone={row.active ? "success" : "neutral"}>{row.active ? "Ativo" : "Inativo"}</StatusTag>
  </>
);

type Args = TableProps<Contact> & { rowCount: number; compact: boolean };

const meta: Meta<Args> = {
  title: "Componentes/Table",
  component: Table<Contact>,
  parameters: {
    docs: {
      description: {
        component:
          "Tabela para listagens. `caption` é obrigatório (fica visível só para leitores de tela). Com `renderCompactRow`, abaixo de 840px a tabela vira lista. Durante o carregamento mostra linhas-esqueleto e marca `aria-busy`. `Pagination` acompanha a tabela.",
      },
    },
  },
  argTypes: {
    caption: { control: "text", description: "Título da tabela, lido por leitores de tela" },
    loading: { control: "boolean", description: "Linhas-esqueleto e `aria-busy`" },
    loadingRows: { control: { type: "number", min: 1, max: 10 } },
    rowCount: { name: "linhas", control: { type: "range", min: 0, max: 12 }, description: "Só na história: quantas linhas de exemplo" },
    compact: { name: "lista no celular", control: "boolean", description: "Passa `renderCompactRow` (abaixo de 840px vira lista)" },
    emptyState: { control: "text", description: "Texto quando não há linhas (vira `EmptyState`)" },
    columns: { control: false },
    rows: { control: false },
    rowKey: { control: false },
    renderCompactRow: { control: false },
  },
  args: {
    caption: "Contatos",
    columns,
    rows: CONTACTS.slice(0, 5),
    rowCount: 5,
    compact: false,
    emptyState: "Nenhum contato encontrado",
    rowKey: (row: Contact) => row.id,
    loading: false,
    loadingRows: 5,
  },
  render: ({ rowCount: _rowCount, compact: _compact, ...args }) => <Table<Contact> {...args} />,
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ rowCount, compact, rows: _rows, ...args }) => (
    <Table<Contact> {...args} rows={CONTACTS.slice(0, rowCount)} renderCompactRow={compact ? compactRow : undefined} />
  ),
};

export const Carregando: Story = {
  args: { loading: true },
};

export const Vazia: Story = {
  args: {
    rows: [],
    emptyState: <p style={{ margin: 0, textAlign: "center" }}>Nenhum contato encontrado para a busca.</p>,
  },
};

export const ListaCompacta: Story = {
  name: "Lista compacta (mobile)",
  args: { renderCompactRow: compactRow },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

export const ComPaginacao: Story = {
  name: "Com paginação",
  render: function Render({ rowCount: _rowCount, compact: _compact, ...args }) {
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(5);
    return (
      <div>
        <Table {...args} rows={CONTACTS.slice((page - 1) * perPage, page * perPage)} />
        <Pagination
          page={page}
          perPage={perPage}
          total={CONTACTS.length}
          onChange={setPage}
          perPageOptions={[5, 10, 20]}
          onPerPageChange={(next, nextPage) => {
            setPerPage(next);
            setPage(nextPage);
          }}
        />
      </div>
    );
  },
};
