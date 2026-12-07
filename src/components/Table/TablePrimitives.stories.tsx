import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { StatusTag } from "../StatusTag";
import { Pagination } from "./Pagination";
import {
  TableBody,
  TableCell,
  TableCheckboxCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableRow,
  TableToolbar,
  type TableContainerProps,
} from "./primitives";

interface Parcela {
  numero: number;
  vencimento: string;
  valor: number;
  paga: boolean;
}

const PARCELAS: Parcela[] = [
  { numero: 1, vencimento: "10/01/2026", valor: 412.5, paga: true },
  { numero: 2, vencimento: "10/02/2026", valor: 412.5, paga: true },
  { numero: 3, vencimento: "10/03/2026", valor: 412.5, paga: false },
  { numero: 4, vencimento: "10/04/2026", valor: 412.5, paga: false },
];

const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

type Args = Pick<TableContainerProps, "caption" | "showCaption" | "density"> & {
  selecao: boolean;
  total: boolean;
  ferramentas: boolean;
  onRowActivate(numero: number): void;
};

const meta: Meta<Args> = {
  title: "Componentes/Table/Primitivas",
  parameters: {
    docs: {
      description: {
        component:
          "Peças para montar tabelas à mão com o mesmo visual da `Table`: `TableContainer` (cartão, `caption`, `toolbar`, `footer`, `afterTable` e `density`), `TableToolbar`, `TableHead`, `TableBody`, `TableFooter`, `TableRow` (`selected`, `total`, `onActivate` para linha clicável), `TableCell` (`align`, `numeric`, `header`, `width`, `srOnly`; vira `<th>` no cabeçalho) e `TableCheckboxCell`. Servem de adaptador para as tabelas escritas à mão dos Ágilis, preservando cada `data-cy`.",
      },
    },
  },
  argTypes: {
    caption: { control: "text", description: "Título da tabela" },
    showCaption: { control: "boolean", description: "Mostra o título acima da tabela (padrão: só para leitores de tela)" },
    density: { control: "inline-radio", options: [0, -1, -2], description: "Altura das linhas" },
    selecao: { name: "seleção", control: "boolean", description: "Coluna de `TableCheckboxCell`" },
    total: { name: "linha de total", control: "boolean", description: "`TableFooter` com `TableRow total`" },
    ferramentas: { name: "ferramentas e paginação", control: "boolean", description: "`toolbar` e `footer`" },
    onRowActivate: { control: false },
  },
  args: {
    caption: "Parcelas do acordo",
    showCaption: true,
    density: 0,
    selecao: true,
    total: true,
    ferramentas: false,
    onRowActivate: fn(),
  },
};

export default meta;

export const Playground: StoryObj<Args> = {
  render: function Render({ selecao, total, ferramentas, onRowActivate, ...args }) {
    const [marcadas, setMarcadas] = useState<number[]>([3]);
    const abertas = PARCELAS.filter((parcela) => !parcela.paga).map((parcela) => parcela.numero);
    const todas = abertas.every((numero) => marcadas.includes(numero));
    return (
      <TableContainer
        {...args}
        toolbar={ferramentas ? <TableToolbar><span className="pgm-body-medium">Acordo 2025/0042 · 4 parcelas</span></TableToolbar> : undefined}
        footer={ferramentas ? <Pagination page={1} perPage={4} total={12} onChange={() => {}} /> : undefined}
      >
        <TableHead>
          <TableRow>
            {selecao && (
              <TableCheckboxCell
                label="Selecionar parcelas em aberto"
                checked={todas}
                indeterminate={!todas && marcadas.length > 0}
                onChange={(checked) => setMarcadas(checked ? abertas : [])}
              />
            )}
            <TableCell width="96px">Parcela</TableCell>
            <TableCell>Vencimento</TableCell>
            <TableCell>Situação</TableCell>
            <TableCell numeric>Valor</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {PARCELAS.map((parcela) => (
            <TableRow
              key={parcela.numero}
              data-cy={`parcela-${parcela.numero}`}
              selected={selecao ? marcadas.includes(parcela.numero) : undefined}
              onActivate={() => onRowActivate(parcela.numero)}
            >
              {selecao && (
                <TableCheckboxCell
                  label={`Selecionar parcela ${parcela.numero}`}
                  checked={marcadas.includes(parcela.numero)}
                  disabled={parcela.paga}
                  onChange={(checked) =>
                    setMarcadas((atual) => (checked ? [...atual, parcela.numero] : atual.filter((numero) => numero !== parcela.numero)))
                  }
                />
              )}
              <TableCell header scope="row">{`${parcela.numero}/4`}</TableCell>
              <TableCell>{parcela.vencimento}</TableCell>
              <TableCell>
                <StatusTag tone={parcela.paga ? "success" : "warning"}>{parcela.paga ? "Paga" : "Em aberto"}</StatusTag>
              </TableCell>
              <TableCell numeric>{money(parcela.valor)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        {total && (
          <TableFooter>
            <TableRow total>
              {selecao && <TableCell />}
              <TableCell header scope="row" colSpan={3}>
                Total do acordo
              </TableCell>
              <TableCell numeric>{money(PARCELAS.reduce((soma, parcela) => soma + parcela.valor, 0))}</TableCell>
            </TableRow>
          </TableFooter>
        )}
      </TableContainer>
    );
  },
};
