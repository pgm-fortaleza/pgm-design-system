import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { fn } from "storybook/test";
import { Pagination, type PaginationProps } from "./Pagination";

type Args = PaginationProps & { opcoesPorPagina: string };

const meta: Meta<Args> = {
  title: "Componentes/Pagination",
  component: Pagination as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Paginação de listagens: faixa exibida (“21–40 de 137”), primeira, anterior, próxima e última página. Com `perPageOptions` e `onPerPageChange`, mostra o seletor de itens por página; `onPerPageChange` recebe a nova quantidade e a página que mantém visível o primeiro item da faixa atual. Some quando tudo cabe numa página.",
      },
    },
  },
  argTypes: {
    page: { control: { type: "number", min: 1 }, description: "Página atual (começa em 1)" },
    perPage: { control: { type: "number", min: 1 }, description: "Itens por página" },
    total: { control: { type: "number", min: 0 }, description: "Total de itens" },
    showFirstLast: { control: "boolean", description: "Mostra os botões de primeira e última página" },
    opcoesPorPagina: {
      name: "perPageOptions",
      control: "text",
      description: "Opções do seletor, separadas por vírgula. Vazio esconde o seletor.",
    },
    disabled: { control: "boolean", description: "Desativa a navegação, por exemplo durante o carregamento" },
    label: { control: "text", description: "Rótulo do `<nav>` para leitores de tela" },
    perPageLabel: { control: "text", description: "Texto do seletor de itens por página" },
    firstLabel: { control: "text" },
    previousLabel: { control: "text" },
    nextLabel: { control: "text" },
    lastLabel: { control: "text" },
    onChange: { control: false },
    onPerPageChange: { control: false },
    perPageOptions: { table: { disable: true } },
    formatRange: { control: false },
  },
  args: {
    page: 2,
    perPage: 20,
    total: 137,
    showFirstLast: true,
    opcoesPorPagina: "20, 30, 50",
    disabled: false,
    label: "Paginação",
    perPageLabel: "Itens por página",
    onChange: fn(),
    onPerPageChange: fn(),
  },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: function Render({ opcoesPorPagina, page: initialPage, perPage: initialPerPage, onChange, onPerPageChange, ...args }) {
    const [page, setPage] = useState(initialPage);
    const [perPage, setPerPage] = useState(initialPerPage);
    useEffect(() => setPage(initialPage), [initialPage]);
    useEffect(() => setPerPage(initialPerPage), [initialPerPage]);
    const options = opcoesPorPagina
      .split(",")
      .map((item) => Number(item.trim()))
      .filter((item) => Number.isFinite(item) && item > 0);
    return (
      <Pagination
        {...args}
        page={page}
        perPage={perPage}
        perPageOptions={options.length ? options : undefined}
        onChange={(next) => {
          setPage(next);
          onChange(next);
        }}
        onPerPageChange={(next, nextPage) => {
          setPerPage(next);
          setPage(nextPage);
          onPerPageChange?.(next, nextPage);
        }}
      />
    );
  },
};

export const Simples: Story = {
  args: { opcoesPorPagina: "", showFirstLast: false },
  render: Playground.render,
};
