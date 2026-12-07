import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { Chip } from "../Chip";
import { Menu, MenuItem } from "../Menu";
import { TextField } from "../TextField";
import { IconButton } from "../IconButton";
import { StatusTag } from "../StatusTag";
import { Pagination } from "./Pagination";
import { Table, type TableColumn, type TableKey, type TableProps } from "./Table";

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

type Args = TableProps<Contact> & {
  rowCount: number;
  compact: boolean;
  selectable: boolean;
  allResults: boolean;
  withTotals: boolean;
  withToolbar: boolean;
  withPagination: boolean;
  clickable: boolean;
};

const meta: Meta<Args> = {
  title: "Componentes/Table",
  component: Table<Contact>,
  parameters: {
    docs: {
      description: {
        component:
          "Tabela para listagens. `caption` é obrigatório (fica visível só para leitores de tela). Com `renderCompactRow`, abaixo de 840px a tabela vira lista. Durante o carregamento mostra linhas-esqueleto e marca `aria-busy`. Seleção: `selectedKeys` e `onSelectionChange` põem checkbox em cada linha e no cabeçalho (todos da página, com estado misto) e um menu com \"Todos os N resultados\" (`allResultsSelected`, `onAllResultsSelectedChange`, `totalCount`), \"Todos da página\" e \"Nenhum\"; `isRowSelectable` bloqueia linhas. `totals` desenha a linha de total no rodapé, `toolbar` fica acima (busca, ordenar, exportar) e `footer` abaixo (`Pagination`). `onRowClick` torna a linha clicável (Enter e espaço também), sem disparar nos botões e links de dentro. `rowProps(row)` leva atributos para cada `<tr>`, como `data-cy`. Para tabelas montadas à mão, use as primitivas (`TableContainer`, `TableHead`, `TableRow`, `TableCell`…).",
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
    selectable: { name: "seleção", control: "boolean", description: "Passa `selectedKeys` e `onSelectionChange`" },
    allResults: { name: "todos os resultados", control: "boolean", description: "Passa `onAllResultsSelectedChange` e `totalCount` (opção no menu de seleção)" },
    withTotals: { name: "linha de total", control: "boolean", description: "Passa `totals`" },
    withToolbar: { name: "ferramentas", control: "boolean", description: "Passa `toolbar` com busca, ordenação e exportar" },
    withPagination: { name: "paginação", control: "boolean", description: "Passa `footer` com `Pagination`" },
    clickable: { name: "linha clicável", control: "boolean", description: "Passa `onRowClick`" },
    density: { control: "inline-radio", options: [0, -1, -2], description: "Altura das linhas: 52, 44 ou 36px" },
    onRowClick: { control: false },
    onSelectionChange: { control: false },
    onAllResultsSelectedChange: { control: false },
    selectedKeys: { control: false },
    rowProps: { control: false },
    toolbar: { control: false },
    footer: { control: false },
    totals: { control: false },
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
    selectable: false,
    allResults: false,
    withTotals: false,
    withToolbar: false,
    withPagination: false,
    clickable: false,
    density: 0,
    onRowClick: fn(),
    onSelectionChange: fn(),
  },
  render: ({ rowCount: _rowCount, compact: _compact, ...args }) => <Table<Contact> {...args} />,
};

export default meta;

type Story = StoryObj<Args>;

function Ferramentas() {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [order, setOrder] = useState("Nome (A–Z)");
  return (
    <>
      <TextField label="Buscar setor" leadingIcon="search" density={-2} style={{ flex: "1 1 220px" }} />
      <Chip ref={anchor} icon="sort" menu onClick={() => setOpen((value) => !value)}>
        {`Ordenar: ${order}`}
      </Chip>
      <Menu open={open} onClose={() => setOpen(false)} anchor={anchor} label="Ordenar">
        {["Nome (A–Z)", "Nome (Z–A)", "Situação"].map((item) => (
          <MenuItem key={item} type="radio" checked={item === order} onSelect={() => setOrder(item)}>
            {item}
          </MenuItem>
        ))}
      </Menu>
      <Button variant="outlined" icon={symbol("download")}>
        Exportar
      </Button>
    </>
  );
}

export const Playground: Story = {
  render: function Render({
    rowCount,
    compact,
    rows: _rows,
    selectable,
    allResults,
    withTotals,
    withToolbar,
    withPagination,
    clickable,
    onRowClick,
    onSelectionChange,
    ...args
  }) {
    const [keys, setKeys] = useState<TableKey[]>([]);
    const [all, setAll] = useState(false);
    const [page, setPage] = useState(1);
    const rows = CONTACTS.slice(0, rowCount);
    return (
      <Table<Contact>
        {...args}
        rows={rows}
        renderCompactRow={compact ? compactRow : undefined}
        selectedKeys={selectable ? keys : undefined}
        onSelectionChange={
          selectable
            ? (next) => {
                setKeys(next);
                onSelectionChange?.(next);
              }
            : undefined
        }
        getRowLabel={(row) => `Selecionar ${row.name}`}
        allResultsSelected={selectable && allResults ? all : undefined}
        onAllResultsSelectedChange={selectable && allResults ? setAll : undefined}
        totalCount={selectable && allResults ? 128 : undefined}
        totals={withTotals ? { name: `${rows.length} setores`, status: `${rows.filter((row) => row.active).length} ativos` } : undefined}
        toolbar={withToolbar ? <Ferramentas /> : undefined}
        footer={withPagination ? <Pagination page={page} perPage={5} total={128} onChange={setPage} /> : undefined}
        onRowClick={clickable ? onRowClick : undefined}
      />
    );
  },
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

interface Cda {
  id: number;
  numero: string;
  contribuinte: string;
  receita: string;
  saldo: number;
  paga?: boolean;
}

const CDAS: Cda[] = [
  { id: 1, numero: "2025.000101", contribuinte: "Maria Fictícia da Silva", receita: "IPTU", saldo: 1250 },
  { id: 2, numero: "2025.000102", contribuinte: "João Exemplo Pereira", receita: "ISS", saldo: 8400 },
  { id: 3, numero: "2025.000103", contribuinte: "Empresa Modelo Ltda.", receita: "Taxa de licença", saldo: 310, paga: true },
  { id: 4, numero: "2025.000104", contribuinte: "Comércio Fictício S.A.", receita: "IPTU", saldo: 2479.45 },
];

const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const cdaColumns: TableColumn<Cda>[] = [
  { key: "numero", header: "CDA", render: (row) => row.numero },
  { key: "contribuinte", header: "Contribuinte", render: (row) => row.contribuinte },
  { key: "receita", header: "Receita", render: (row) => row.receita },
  {
    key: "situacao",
    header: "Situação",
    render: (row) => <StatusTag tone={row.paga ? "success" : "warning"}>{row.paga ? "Paga" : "Em aberto"}</StatusTag>,
  },
  { key: "saldo", header: "Saldo", numeric: true, render: (row) => money(row.saldo) },
];

export const Selecao: Story = {
  name: "Seleção",
  parameters: {
    docs: {
      description: {
        story:
          "Checkbox no cabeçalho marca todos da página (com estado misto); a seta ao lado abre \"Todos os 128 resultados\", \"Todos da página\" e \"Nenhum\". CDA paga não pode ser marcada (`isRowSelectable`). Com \"todos os resultados\" marcado, desmarcar uma linha volta para a seleção da página.",
      },
    },
  },
  render: function Render() {
    const [keys, setKeys] = useState<TableKey[]>([1]);
    const [all, setAll] = useState(false);
    const total = all ? 128 : keys.length;
    return (
      <div style={{ display: "grid", gap: 8 }}>
        <Table<Cda>
          caption="CDAs do contribuinte"
          columns={cdaColumns}
          rows={CDAS}
          rowKey={(row) => row.id}
          selectedKeys={keys}
          onSelectionChange={setKeys}
          allResultsSelected={all}
          onAllResultsSelectedChange={setAll}
          totalCount={128}
          isRowSelectable={(row) => !row.paga}
          getRowLabel={(row) => `Selecionar CDA ${row.numero}`}
          renderCompactRow={(row) => (
            <>
              <strong>CDA {row.numero}</strong>
              <span>{row.contribuinte}</span>
              <span>{money(row.saldo)}</span>
            </>
          )}
        />
        <span className="pgm-body-small">
          {total} selecionada(s){all ? " (todos os resultados)" : ""}: {all ? "—" : keys.join(", ")}
        </span>
      </div>
    );
  },
};

export const ComTotal: Story = {
  name: "Linha de total",
  render: () => (
    <Table<Cda>
      caption="Débitos"
      columns={cdaColumns}
      rows={CDAS}
      rowKey={(row) => row.id}
      totals={{ saldo: money(CDAS.reduce((sum, row) => sum + row.saldo, 0)) }}
      renderCompactRow={(row) => (
        <>
          <strong>CDA {row.numero}</strong>
          <span>{money(row.saldo)}</span>
        </>
      )}
    />
  ),
};

export const LinhaClicavel: Story = {
  name: "Linha clicável",
  parameters: {
    docs: {
      description: {
        story: "`onRowClick` abre o detalhe ao clicar na linha ou com Enter; os botões de dentro da linha continuam com a própria ação.",
      },
    },
  },
  render: function Render() {
    const [aberta, setAberta] = useState<string | null>(null);
    const comAcao: TableColumn<Cda>[] = [
      ...cdaColumns,
      {
        key: "acoes",
        header: "Ações",
        srOnlyHeader: true,
        align: "end",
        render: (row) => <IconButton tooltip label={`Baixar extrato da CDA ${row.numero}`} icon={symbol("download")} />,
      },
    ];
    return (
      <div style={{ display: "grid", gap: 8 }}>
        <Table<Cda> caption="CDAs" columns={comAcao} rows={CDAS} rowKey={(row) => row.id} onRowClick={(row) => setAberta(row.numero)} />
        <span className="pgm-body-small">Detalhe aberto: {aberta ?? "nenhum"}</span>
      </div>
    );
  },
};

export const Densidade: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      {([0, -1, -2] as const).map((density) => (
        <Table<Cda> key={density} caption={`Densidade ${density}`} columns={cdaColumns} rows={CDAS.slice(0, 2)} rowKey={(row) => row.id} density={density} />
      ))}
    </div>
  ),
};
