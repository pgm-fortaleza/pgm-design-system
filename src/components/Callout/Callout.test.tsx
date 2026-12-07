import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../Button";
import { Callout } from "./Callout";
import style from "./Callout.module.css";

describe("Callout", () => {
  it("shows the tone icon, title, text and actions", () => {
    const { container } = render(
      <Callout tone="warning" title="Fila de processamento" actions={<Button variant="text">Ver fila</Button>}>
        As inscrições são processadas às 19h.
      </Callout>,
    );
    expect(container.firstElementChild).toHaveClass(style.warning);
    expect(screen.getByText("warning")).toBeInTheDocument();
    expect(screen.getByText("Fila de processamento")).toBeInTheDocument();
    expect(screen.getByText("As inscrições são processadas às 19h.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ver fila" })).toBeInTheDocument();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("announces when live, as alert for warnings and errors and as status otherwise", () => {
    const { rerender } = render(<Callout live tone="error">Falhou</Callout>);
    expect(screen.getByRole("alert")).toHaveTextContent("Falhou");
    rerender(<Callout live tone="success">Pronto</Callout>);
    expect(screen.getByRole("status")).toHaveTextContent("Pronto");
  });

  it("closes and hides the icon on request", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Callout icon={false} onClose={onClose}>Aviso</Callout>);
    expect(screen.queryByText("info")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Fechar aviso" }));
    expect(onClose).toHaveBeenCalled();
  });
});
