import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Card, CardActions, CardHeader } from "./Card";

describe("Card", () => {
  it("is a plain container by default", () => {
    const { container } = render(<Card>Conteúdo</Card>);
    expect(container.firstElementChild?.tagName).toBe("DIV");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("becomes a button with onClick and reports selection", () => {
    const onClick = vi.fn();
    render(
      <Card onClick={onClick} selected>
        Execução fiscal
      </Card>,
    );
    const card = screen.getByRole("button", { name: "Execução fiscal" });
    expect(card).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(card);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("becomes a link with href and blocks it when disabled", () => {
    const { rerender } = render(<Card href="/processos/1">Processo</Card>);
    expect(screen.getByRole("link", { name: "Processo" })).toHaveAttribute("href", "/processos/1");
    rerender(
      <Card href="/processos/1" disabled>
        Processo
      </Card>,
    );
    const link = screen.getByRole("link", { name: "Processo" });
    expect(link).not.toHaveAttribute("href");
    expect(link).toHaveAttribute("aria-disabled", "true");
  });

  it("disables the button card", () => {
    render(
      <Card onClick={() => undefined} disabled>
        Indisponível
      </Card>,
    );
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("renders the header with heading level, subtitle and actions", () => {
    render(
      <Card>
        <CardHeader title="Dados do contribuinte" subtitle="Atualizado ontem" headingLevel={2} actions={<button type="button">Editar</button>} />
        <CardActions>
          <button type="button">Salvar</button>
        </CardActions>
      </Card>,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Dados do contribuinte" })).toBeInTheDocument();
    expect(screen.getByText("Atualizado ontem")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Editar" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Salvar" }).parentElement).toHaveAttribute("data-align", "end");
  });
});
