import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Table, type TableColumn, type TableKey, type TableProps } from "./Table";

interface Cda {
  id: number;
  numero: string;
  saldo: number;
  paga?: boolean;
}

const CDAS: Cda[] = [
  { id: 1, numero: "CDA 2025.000101", saldo: 1250 },
  { id: 2, numero: "CDA 2025.000102", saldo: 8400 },
  { id: 3, numero: "CDA 2025.000103", saldo: 310, paga: true },
];

const columns: TableColumn<Cda>[] = [
  { key: "numero", header: "CDA", render: (row) => row.numero },
  { key: "saldo", header: "Saldo", numeric: true, render: (row) => row.saldo.toFixed(2) },
];

function Selectable(props: Partial<TableProps<Cda>> & { spy?(keys: TableKey[]): void; allSpy?(all: boolean): void; withAll?: boolean }) {
  const { spy, allSpy, withAll, ...rest } = props;
  const [keys, setKeys] = useState<TableKey[]>([]);
  const [all, setAll] = useState(false);
  return (
    <Table
      caption="CDAs"
      columns={columns}
      rows={CDAS}
      rowKey={(row) => row.id}
      getRowLabel={(row) => `Selecionar ${row.numero}`}
      isRowSelectable={(row) => !row.paga}
      selectedKeys={keys}
      onSelectionChange={(next) => {
        setKeys(next);
        spy?.(next);
      }}
      allResultsSelected={withAll ? all : undefined}
      onAllResultsSelectedChange={
        withAll
          ? (next) => {
              setAll(next);
              allSpy?.(next);
            }
          : undefined
      }
      totalCount={128}
      {...rest}
    />
  );
}

const table = () => screen.getByRole("table", { name: "CDAs" });

describe("Table selection", () => {
  it("selects rows and marks them", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Selectable spy={spy} />);
    await user.click(screen.getByRole("checkbox", { name: "Selecionar CDA 2025.000102" }));
    expect(spy).toHaveBeenLastCalledWith([2]);
    expect(screen.getByRole("checkbox", { name: "Selecionar CDA 2025.000102" }).closest("tr")).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("checkbox", { name: "Selecionar CDA 2025.000103" })).toBeDisabled();
  });

  it("toggles the selectable rows of the page from the header and shows the mixed state", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Selectable spy={spy} />);
    const header = screen.getByRole("checkbox", { name: "Selecionar todos da página" });
    await user.click(screen.getByRole("checkbox", { name: "Selecionar CDA 2025.000101" }));
    expect((header as HTMLInputElement).indeterminate).toBe(true);
    await user.click(header);
    expect(spy).toHaveBeenLastCalledWith([1, 2]);
    expect(header).toBeChecked();
    await user.click(header);
    expect(spy).toHaveBeenLastCalledWith([]);
  });

  it("offers all results, all of the page and none in the menu", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    const allSpy = vi.fn();
    render(<Selectable spy={spy} allSpy={allSpy} withAll />);
    await user.click(screen.getByRole("button", { name: "Opções de seleção" }));
    await user.click(screen.getByRole("menuitemradio", { name: "Todos os 128 resultados" }));
    expect(allSpy).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("checkbox", { name: "Selecionar CDA 2025.000101" })).toBeChecked();
    await user.click(screen.getByRole("checkbox", { name: "Selecionar CDA 2025.000101" }));
    expect(allSpy).toHaveBeenLastCalledWith(false);
    expect(spy).toHaveBeenLastCalledWith([2]);
    await user.click(screen.getByRole("button", { name: "Opções de seleção" }));
    await user.click(screen.getByRole("menuitemradio", { name: "Nenhum" }));
    expect(spy).toHaveBeenLastCalledWith([]);
    await user.click(screen.getByRole("button", { name: "Opções de seleção" }));
    await user.click(screen.getByRole("menuitemradio", { name: "Todos da página" }));
    expect(spy).toHaveBeenLastCalledWith([1, 2]);
  });
});

describe("Table", () => {
  it("renders a total row in the footer", () => {
    render(<Table caption="CDAs" columns={columns} rows={CDAS} rowKey={(row) => row.id} totals={{ saldo: "9.960,00" }} />);
    const footer = table().querySelector("tfoot")!;
    expect(within(footer).getByRole("rowheader", { name: "Total" })).toBeInTheDocument();
    expect(within(footer).getByText("9.960,00")).toHaveClass(/alignEnd/);
  });

  it("activates rows by click and keyboard, ignoring inner controls", async () => {
    const user = userEvent.setup();
    const onRowClick = vi.fn();
    const withButton: TableColumn<Cda>[] = [...columns, { key: "acao", header: "Ações", render: (row) => <button type="button">Abrir {row.id}</button> }];
    render(<Table caption="CDAs" columns={withButton} rows={CDAS} rowKey={(row) => row.id} onRowClick={onRowClick} />);
    const row = screen.getByText("CDA 2025.000101").closest("tr")!;
    await user.click(screen.getByText("CDA 2025.000101"));
    expect(onRowClick).toHaveBeenCalledWith(CDAS[0], expect.anything());
    await user.click(screen.getByRole("button", { name: "Abrir 1" }));
    expect(onRowClick).toHaveBeenCalledTimes(1);
    row.focus();
    await user.keyboard("{Enter}");
    expect(onRowClick).toHaveBeenCalledTimes(2);
  });

  it("passes attributes to each row, density to the container and renders the toolbar and footer", () => {
    const { container } = render(
      <Table
        caption="CDAs"
        columns={columns}
        rows={CDAS}
        rowKey={(row) => row.id}
        density={-2}
        rowProps={(row) => ({ "data-cy": `cda-${row.id}` })}
        toolbar={<span>Ferramentas</span>}
        footer={<span>Paginação</span>}
      />,
    );
    expect(container.querySelector('[data-cy="cda-2"]')!.tagName).toBe("TR");
    expect(container.firstElementChild).toHaveAttribute("data-pgm-density", "-2");
    expect(screen.getByText("Ferramentas")).toBeInTheDocument();
    expect(screen.getByText("Paginação")).toBeInTheDocument();
  });

  it("selects from the compact list", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Selectable spy={spy} renderCompactRow={(row, state) => <span>{row.numero}{state.selected ? " (selecionada)" : ""}</span>} />);
    const list = screen.getByRole("list", { name: "CDAs" });
    await user.click(within(list).getByRole("checkbox", { name: "Selecionar CDA 2025.000102" }));
    expect(spy).toHaveBeenLastCalledWith([2]);
    expect(within(list).getByText("CDA 2025.000102 (selecionada)")).toBeInTheDocument();
  });
});
