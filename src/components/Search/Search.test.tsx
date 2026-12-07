import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Search, type SearchProps, type SearchSuggestion } from "./Search";

interface Person extends SearchSuggestion {
  document: string;
}

const PEOPLE: Person[] = [
  { key: 1, label: "Maria Exemplo da Silva", supportingText: "CPF 000.111.222-33", document: "00011122233" },
  { key: 2, label: "Maria Exemplo Costa", supportingText: "CPF 000.555.666-77", document: "00055566677", disabled: true },
  { key: 3, label: "Mariana Exemplo Lima", supportingText: "CPF 000.888.999-00", document: "00088899900" },
];

function Harness(props: Partial<SearchProps<Person>>) {
  const [value, setValue] = useState("");
  const suggestions = value ? PEOPLE.filter((person) => String(person.label).toLowerCase().includes(value.toLowerCase())) : [];
  return <Search<Person> label="Buscar contribuinte" value={value} onChange={setValue} suggestions={suggestions} {...props} />;
}

describe("Search", () => {
  it("shows suggestions while typing and selects one with the keyboard", async () => {
    const user = userEvent.setup();
    const onSuggestionSelect = vi.fn();
    render(<Harness onSuggestionSelect={onSuggestionSelect} />);
    const input = screen.getByRole("combobox", { name: "Buscar contribuinte" });
    expect(screen.getByRole("search")).toBeInTheDocument();
    expect(input).toHaveAttribute("aria-expanded", "false");

    await user.type(input, "mari");
    expect(input).toHaveAttribute("aria-expanded", "true");
    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(3);

    await user.keyboard("{ArrowDown}");
    expect(input).toHaveAttribute("aria-activedescendant", options[0].id);
    await user.keyboard("{ArrowDown}");
    expect(input).toHaveAttribute("aria-activedescendant", options[2].id);
    await user.keyboard("{ArrowDown}");
    expect(input).toHaveAttribute("aria-activedescendant", options[0].id);
    await user.keyboard("{ArrowUp}{Enter}");
    expect(onSuggestionSelect).toHaveBeenCalledWith(expect.objectContaining({ document: "00088899900" }));
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("selects a suggestion with the mouse and ignores disabled ones", async () => {
    const user = userEvent.setup();
    const onSuggestionSelect = vi.fn();
    render(<Harness onSuggestionSelect={onSuggestionSelect} />);
    await user.type(screen.getByRole("combobox"), "maria");
    await user.click(screen.getByRole("option", { name: /Maria Exemplo Costa/ }));
    expect(onSuggestionSelect).not.toHaveBeenCalled();
    await user.click(screen.getByRole("option", { name: /Maria Exemplo da Silva/ }));
    expect(onSuggestionSelect).toHaveBeenCalledWith(expect.objectContaining({ key: 1 }));
  });

  it("submits with Enter when no suggestion is active", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<Harness onSubmit={onSubmit} />);
    await user.type(screen.getByRole("combobox"), "000.111{Enter}");
    expect(onSubmit).toHaveBeenCalledWith("000.111");
  });

  it("closes with Escape, then clears the text with a second Escape", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const input = screen.getByRole("combobox");
    await user.type(input, "mari");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(input).toHaveValue("mari");
    await user.keyboard("{Escape}");
    expect(input).toHaveValue("");
  });

  it("clears with the clear button and keeps the focus", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const input = screen.getByRole("combobox");
    await user.type(input, "mari");
    await user.click(screen.getByRole("button", { name: "Limpar busca" }));
    expect(input).toHaveValue("");
    expect(input).toHaveFocus();
    expect(screen.queryByRole("button", { name: "Limpar busca" })).toBeNull();
  });

  it("shows the loading and empty states", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Search label="Buscar" value="xyz" onChange={() => {}} suggestions={[]} loading />);
    await user.click(screen.getByRole("combobox"));
    expect(screen.getAllByText("Buscando…").length).toBeGreaterThan(0);
    rerender(<Search label="Buscar" value="xyz" onChange={() => {}} suggestions={[]} emptyText="Nenhum contribuinte encontrado" />);
    expect(screen.getByRole("status")).toHaveTextContent("Nenhum contribuinte encontrado");
  });

  it("works as a plain search field without suggestions", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<Search label="Buscar na FAQ" value="boleto" onChange={() => {}} onSubmit={onSubmit} supportingText="Pesquise por tema" />);
    const input = screen.getByRole("combobox", { name: "Buscar na FAQ" });
    expect(input).not.toHaveAttribute("aria-expanded");
    expect(input).toHaveAccessibleDescription("Pesquise por tema");
    await user.click(input);
    await user.keyboard("{Enter}");
    expect(onSubmit).toHaveBeenCalledWith("boleto");
  });

  it("closes when the focus leaves", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Harness />
        <button type="button">Depois</button>
      </>,
    );
    await user.type(screen.getByRole("combobox"), "mari");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Depois" }));
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});
