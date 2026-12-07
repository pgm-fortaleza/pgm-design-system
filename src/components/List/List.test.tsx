import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { List, ListItem } from "./List";

describe("List", () => {
  it("renders items with supporting text, meta and trailing content", () => {
    render(
      <List aria-label="Notificações">
        <ListItem leadingIcon="request_quote" supportingText="Negociação 2025.000123" meta="há 2 h" trailing={<button type="button">Marcar como lida</button>} highlighted>
          Boleto da parcela 3 gerado
        </ListItem>
      </List>,
    );
    const list = screen.getByRole("list", { name: "Notificações" });
    expect(list.querySelectorAll("li")).toHaveLength(1);
    expect(screen.getByText("Negociação 2025.000123")).toBeInTheDocument();
    expect(screen.getByText("há 2 h")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Marcar como lida" })).toBeInTheDocument();
  });

  it("makes the main area a button with onClick, separate from trailing actions", () => {
    const onClick = vi.fn();
    const onRemove = vi.fn();
    render(
      <List>
        <ListItem onClick={onClick} trailing={<button type="button" onClick={onRemove}>Remover</button>}>
          Petição inicial.pdf
        </ListItem>
      </List>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Petição inicial.pdf" }));
    fireEvent.click(screen.getByRole("button", { name: "Remover" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("renders links through the list renderLink and drops the link when disabled", () => {
    const { rerender } = render(
      <List renderLink={({ children, ...props }) => <a {...props} data-router="">{children}</a>}>
        <ListItem href="/contribuintes/1" selected>
          Maria Fictícia
        </ListItem>
      </List>,
    );
    const link = screen.getByRole("link", { name: "Maria Fictícia" });
    expect(link).toHaveAttribute("data-router");
    expect(link).toHaveAttribute("aria-current", "true");
    rerender(
      <List>
        <ListItem href="/contribuintes/1" disabled>
          Maria Fictícia
        </ListItem>
      </List>,
    );
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByRole("listitem")).toHaveAttribute("aria-disabled", "true");
  });
});
