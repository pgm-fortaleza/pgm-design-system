import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Breadcrumb } from "./Breadcrumb";

const path = [
  { label: "Início", href: "/" },
  { label: "Caixa de processos", href: "/procedure_box" },
  { label: "Judicial nº 0001234-56.2025", href: "/procedure/1" },
  { label: "Andamentos", href: "/procedure/1/andamentos" },
  { label: "Tramitar" },
];

describe("Breadcrumb", () => {
  it("renders a labelled navigation with links and the current page", () => {
    render(<Breadcrumb items={path.slice(0, 3)} />);
    expect(screen.getByRole("navigation", { name: "Você está em" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute("href", "/");
    const current = screen.getByText("Judicial nº 0001234-56.2025");
    expect(current).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("link", { name: "Judicial nº 0001234-56.2025" })).not.toBeInTheDocument();
  });

  it("uses the router link from renderLink", () => {
    render(
      <Breadcrumb
        items={path.slice(0, 2)}
        renderLink={(item, props) => <a {...props} data-router="true" href={`#${props.href}`} />}
      />,
    );
    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute("data-router", "true");
  });

  it("collapses the middle items and expands on request", async () => {
    const user = userEvent.setup();
    render(<Breadcrumb items={path} maxItems={3} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.queryByRole("link", { name: "Caixa de processos" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Mostrar o caminho completo" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
    expect(screen.getByRole("link", { name: "Caixa de processos" })).toHaveFocus();
  });

  it("hides separators from assistive technology", () => {
    const { container } = render(<Breadcrumb items={path.slice(0, 2)} />);
    expect(container.querySelector(".separator")).toHaveAttribute("aria-hidden", "true");
  });
});
