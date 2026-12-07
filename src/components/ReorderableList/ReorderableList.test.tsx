import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { ReorderableList } from "./ReorderableList";

const COLUNAS = ["Parte interessada", "Tempo na caixa", "Prazo"];

function Colunas({ onReorder }: { onReorder?(items: string[]): void }) {
  const [items, setItems] = useState(COLUNAS);
  return (
    <ReorderableList
      label="Colunas"
      items={items}
      getKey={(item) => item}
      getLabel={(item) => item}
      renderItem={(item) => <span>{item}</span>}
      onReorder={(next) => {
        setItems(next);
        onReorder?.(next);
      }}
    />
  );
}

const order = () => screen.getAllByRole("listitem").map((item) => item.textContent?.replace("drag_indicator", ""));

describe("ReorderableList", () => {
  it("moves an item with the keyboard and announces each step", async () => {
    const user = userEvent.setup();
    const onReorder = vi.fn();
    render(<Colunas onReorder={onReorder} />);
    const handle = screen.getByRole("button", { name: "Mover Parte interessada" });
    expect(handle).toHaveAccessibleDescription(/espaço para pegar/);
    handle.focus();
    await user.keyboard(" ");
    expect(screen.getByRole("status")).toHaveTextContent("Parte interessada levantado. Posição 1 de 3.");
    await user.keyboard("{ArrowDown}{ArrowDown}");
    expect(order()).toEqual(["Tempo na caixa", "Prazo", "Parte interessada"]);
    expect(onReorder).not.toHaveBeenCalled();
    await user.keyboard(" ");
    expect(onReorder).toHaveBeenCalledWith(["Tempo na caixa", "Prazo", "Parte interessada"]);
    expect(screen.getByRole("status")).toHaveTextContent("Parte interessada solto na posição 3 de 3.");
  });

  it("cancels with Escape and restores the order", async () => {
    const user = userEvent.setup();
    const onReorder = vi.fn();
    render(<Colunas onReorder={onReorder} />);
    screen.getByRole("button", { name: "Mover Prazo" }).focus();
    await user.keyboard(" {ArrowUp}");
    expect(order()).toEqual(["Parte interessada", "Prazo", "Tempo na caixa"]);
    await user.keyboard("{Escape}");
    expect(order()).toEqual(COLUNAS);
    expect(onReorder).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Movimento cancelado");
  });

  it("reorders by dragging the handle", () => {
    const onReorder = vi.fn();
    render(<Colunas onReorder={onReorder} />);
    const rows = screen.getAllByRole("listitem");
    rows.forEach((row, index) => {
      row.getBoundingClientRect = () => ({ top: index * 56, height: 56, bottom: index * 56 + 56, left: 0, right: 300, width: 300, x: 0, y: index * 56, toJSON: () => ({}) });
    });
    const handle = screen.getByRole("button", { name: "Mover Parte interessada" });
    fireEvent.pointerDown(handle, { button: 0, pointerId: 1, clientY: 20 });
    expect(rows[0].className).toMatch(/lifted/);
    fireEvent.pointerMove(window, { pointerId: 1, clientY: 150 });
    expect(order()).toEqual(["Tempo na caixa", "Prazo", "Parte interessada"]);
    fireEvent.pointerUp(window, { pointerId: 1, clientY: 150 });
    expect(onReorder).toHaveBeenCalledWith(["Tempo na caixa", "Prazo", "Parte interessada"]);
    expect(screen.getAllByRole("listitem").some((row) => /lifted/.test(row.className))).toBe(false);
  });

  it("cancels a drag with Escape and keeps working afterwards", () => {
    const onReorder = vi.fn();
    render(<Colunas onReorder={onReorder} />);
    const rows = screen.getAllByRole("listitem");
    rows.forEach((row, index) => {
      row.getBoundingClientRect = () => ({ top: index * 56, height: 56, bottom: index * 56 + 56, left: 0, right: 300, width: 300, x: 0, y: index * 56, toJSON: () => ({}) });
    });
    fireEvent.pointerDown(screen.getByRole("button", { name: "Mover Prazo" }), { button: 0, pointerId: 1, clientY: 130 });
    fireEvent.pointerMove(window, { pointerId: 1, clientY: 10 });
    fireEvent.keyDown(window, { key: "Escape" });
    expect(order()).toEqual(COLUNAS);
    fireEvent.pointerUp(window, { pointerId: 1 });
    expect(onReorder).not.toHaveBeenCalled();
    fireEvent.pointerDown(screen.getByRole("button", { name: "Mover Prazo" }), { button: 0, pointerId: 2, clientY: 130 });
    fireEvent.pointerMove(window, { pointerId: 2, clientY: 10 });
    fireEvent.pointerUp(window, { pointerId: 2 });
    expect(onReorder).toHaveBeenCalledWith(["Prazo", "Parte interessada", "Tempo na caixa"]);
  });
});
