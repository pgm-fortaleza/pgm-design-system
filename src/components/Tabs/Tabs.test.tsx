import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Tabs, type TabItem } from "./Tabs";

const boxes: TabItem[] = [
  { value: "entrada", label: "Caixa de entrada", count: 1280 },
  { value: "saida", label: "Saída", count: 42 },
  { value: "compartilhados", label: "Compartilhados", disabled: true },
  { value: "arquivados", label: "Arquivados" },
];

function Box({ items = boxes, keepMounted = false }: { items?: TabItem[]; keepMounted?: boolean }) {
  const [value, setValue] = useState(items[0].value);
  return <Tabs label="Caixas" items={items} value={value} onChange={setValue} keepMounted={keepMounted} scrollable />;
}

const withPanels: TabItem[] = [
  { value: "resumo", label: "Resumo", content: <p>Conteúdo do resumo</p> },
  { value: "partes", label: "Partes", content: <p>Conteúdo das partes</p> },
];

describe("Tabs", () => {
  it("renders a tablist with the selected tab and its count", () => {
    render(<Box />);
    expect(screen.getByRole("tablist", { name: "Caixas" })).toBeInTheDocument();
    const selected = screen.getByRole("tab", { selected: true });
    expect(selected).toHaveTextContent("Caixa de entrada1.280");
    expect(selected).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("tab", { name: /Saída/ })).toHaveAttribute("tabindex", "-1");
  });

  it("selects on click", async () => {
    const user = userEvent.setup();
    render(<Box />);
    await user.click(screen.getByRole("tab", { name: /Saída/ }));
    expect(screen.getByRole("tab", { name: /Saída/ })).toHaveAttribute("aria-selected", "true");
  });

  it("moves and selects with arrows, skipping disabled tabs", async () => {
    const user = userEvent.setup();
    render(<Box />);
    await user.click(screen.getByRole("tab", { name: /Caixa de entrada/ }));
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: /Saída/ })).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Arquivados" })).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: /Caixa de entrada/ })).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "Arquivados" })).toHaveFocus();
  });

  it("ignores clicks on disabled tabs", async () => {
    const user = userEvent.setup();
    render(<Box />);
    await user.click(screen.getByRole("tab", { name: "Compartilhados" }));
    expect(screen.getByRole("tab", { name: /Caixa de entrada/ })).toHaveAttribute("aria-selected", "true");
  });

  it("links tabs and panels and shows only the selected panel", async () => {
    const user = userEvent.setup();
    render(<Box items={withPanels} />);
    const panel = screen.getByRole("tabpanel", { name: "Resumo" });
    expect(panel).toHaveTextContent("Conteúdo do resumo");
    expect(screen.getByRole("tab", { name: "Resumo" })).toHaveAttribute("aria-controls", panel.id);
    expect(screen.queryByText("Conteúdo das partes")).not.toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Partes" }));
    expect(screen.getByRole("tabpanel", { name: "Partes" })).toHaveTextContent("Conteúdo das partes");
  });

  it("keeps hidden panels mounted when asked", () => {
    render(<Box items={withPanels} keepMounted />);
    expect(screen.getByText("Conteúdo das partes").closest('[role="tabpanel"]')).toHaveAttribute("hidden");
  });

  it("omits panels for navigation tabs", () => {
    render(<Box />);
    expect(screen.queryByRole("tabpanel")).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { selected: true })).not.toHaveAttribute("aria-controls");
  });
});
