import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Table } from "../Table";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("shows title, description and action", () => {
    render(
      <EmptyState
        icon="inbox"
        title="Nenhum processo na caixa"
        description="Os processos tramitados para você aparecem aqui."
        action={<button type="button">Novo processo</button>}
      />,
    );
    expect(screen.getByText("Nenhum processo na caixa")).toBeInTheDocument();
    expect(screen.getByText("Os processos tramitados para você aparecem aqui.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Novo processo" })).toBeInTheDocument();
  });

  it("hides the icon from assistive technology", () => {
    const { container } = render(<EmptyState icon="search_off" title="Nenhum resultado" />);
    const icon = container.querySelector(".material-symbols-rounded");
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon).toHaveTextContent("search_off");
  });

  it("renders without icon and description", () => {
    const { container } = render(<EmptyState title="Nada por aqui" />);
    expect(container.querySelectorAll("p")).toHaveLength(1);
    expect(container.querySelector(".material-symbols-rounded")).toBeNull();
  });
});

describe("Table empty state", () => {
  const columns = [{ key: "nome", header: "Nome", render: (row: { nome: string }) => row.nome }];

  it("wraps a text empty state in EmptyState", () => {
    const { container } = render(
      <Table caption="Contatos" columns={columns} rows={[]} rowKey={(row) => row.nome} emptyState="Nenhum contato cadastrado" />,
    );
    expect(screen.getByText("Nenhum contato cadastrado")).toHaveClass("title");
    expect(container.querySelector(".emptyState")).not.toBeNull();
  });

  it("keeps a custom empty state as is", () => {
    render(
      <Table
        caption="Contatos"
        columns={columns}
        rows={[]}
        rowKey={(row) => row.nome}
        emptyState={<EmptyState icon="contacts" title="Sem contatos" description="Cadastre o primeiro contato." />}
      />,
    );
    expect(screen.getByText("Cadastre o primeiro contato.")).toBeInTheDocument();
  });
});
