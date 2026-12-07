import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../Button";
import { SideSheet, type SideSheetProps } from "./SideSheet";

function Filtros(props: Partial<SideSheetProps>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Filtros</button>
      <SideSheet open={open} onClose={() => setOpen(false)} title="Filtros avançados" actions={<Button>Aplicar</Button>} {...props}>
        <label>
          Assunto <input />
        </label>
      </SideSheet>
    </>
  );
}

describe("SideSheet", () => {
  it("opens as a modal dialog with title, content and actions", async () => {
    const user = userEvent.setup();
    render(<Filtros />);
    await user.click(screen.getByRole("button", { name: "Filtros" }));
    const dialog = screen.getByRole("dialog", { name: "Filtros avançados" });
    expect(dialog).toHaveAttribute("open");
    expect(screen.getByRole("heading", { level: 2, name: "Filtros avançados" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Aplicar" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Fechar" }));
    expect(dialog).not.toHaveAttribute("open");
  });

  it("closes with Esc and with the scrim, unless not dismissible", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Filtros />);
    await user.click(screen.getByRole("button", { name: "Filtros" }));
    const dialog = screen.getByRole("dialog");
    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    expect(dialog).not.toHaveAttribute("open");
    await user.click(screen.getByRole("button", { name: "Filtros" }));
    fireEvent.mouseDown(dialog);
    fireEvent.click(dialog);
    expect(dialog).not.toHaveAttribute("open");
    rerender(<Filtros dismissible={false} />);
    await user.click(screen.getByRole("button", { name: "Filtros" }));
    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    expect(dialog).toHaveAttribute("open");
    expect(screen.queryByRole("button", { name: "Fechar" })).toBeNull();
  });

  it("renders inline as a complementary region when not modal", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const onBack = vi.fn();
    const { rerender } = render(
      <SideSheet modal={false} open onClose={onClose} onBack={onBack} title="Anotações">
        Texto
      </SideSheet>,
    );
    expect(screen.getByRole("complementary", { name: "Anotações" })).toHaveTextContent("Texto");
    await user.click(screen.getByRole("button", { name: "Voltar" }));
    expect(onBack).toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Fechar" }));
    expect(onClose).toHaveBeenCalled();
    rerender(
      <SideSheet modal={false} open={false} onClose={onClose} title="Anotações">
        Texto
      </SideSheet>,
    );
    expect(screen.queryByRole("complementary")).toBeNull();
  });
});
