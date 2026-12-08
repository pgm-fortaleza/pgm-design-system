import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { NavigationDrawer, NavigationDrawerGroup, NavigationDrawerItem } from "./NavigationDrawer";

function Menu({ current = "/" }: { current?: string }) {
  const link = (href: string, label: string) => (
    <NavigationDrawerItem href={href} active={current === href} onClick={(event) => event.preventDefault()}>
      {label}
    </NavigationDrawerItem>
  );
  return (
    <NavigationDrawer label="Navegação principal">
      {link("/", "Início")}
      <NavigationDrawerGroup label="Pedidos" icon="inventory">
        {link("/pedidos/novo", "Novo pedido")}
        {link("/pedidos/acompanhar", "Acompanhar pedidos")}
      </NavigationDrawerGroup>
      <NavigationDrawerGroup label="Relatórios" icon="bar_chart">
        {link("/relatorios/mensal", "Relatório mensal")}
      </NavigationDrawerGroup>
    </NavigationDrawer>
  );
}

const header = (name: string) => screen.getByRole("button", { name });

describe("NavigationDrawerGroup", () => {
  it("starts closed and opens and closes with a click or the keyboard", async () => {
    const user = userEvent.setup();
    render(<Menu />);
    const pedidos = header("Pedidos");
    expect(pedidos).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById(pedidos.getAttribute("aria-controls")!)).toHaveAttribute("role", "group");
    await user.click(pedidos);
    expect(pedidos).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("group", { name: "Pedidos" })).toContainElement(screen.getByRole("link", { name: "Novo pedido" }));
    pedidos.focus();
    await user.keyboard("{Enter}");
    expect(pedidos).toHaveAttribute("aria-expanded", "false");
    await user.keyboard(" ");
    expect(pedidos).toHaveAttribute("aria-expanded", "true");
  });

  it("opens by itself when it holds the current page", () => {
    render(<Menu current="/pedidos/acompanhar" />);
    expect(header("Pedidos")).toHaveAttribute("aria-expanded", "true");
    expect(header("Relatórios")).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("link", { name: "Acompanhar pedidos" })).toHaveAttribute("aria-current", "page");
  });

  it("highlights the header while closed over the current page", async () => {
    const user = userEvent.setup();
    render(<Menu current="/relatorios/mensal" />);
    const relatorios = header("Relatórios");
    expect(relatorios.className).not.toMatch(/active/);
    await user.click(relatorios);
    expect(relatorios).toHaveAttribute("aria-expanded", "false");
    expect(relatorios.className).toMatch(/active/);
  });

  it("can be controlled", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    function Controlled() {
      const [open, setOpen] = useState(true);
      return (
        <NavigationDrawer label="Navegação principal">
          <NavigationDrawerGroup
            label="Pedidos"
            open={open}
            onOpenChange={(next) => {
              onOpenChange(next);
              setOpen(next);
            }}
          >
            <NavigationDrawerItem href="/pedidos/novo">Novo pedido</NavigationDrawerItem>
          </NavigationDrawerGroup>
        </NavigationDrawer>
      );
    }
    render(<Controlled />);
    expect(header("Pedidos")).toHaveAttribute("aria-expanded", "true");
    await user.click(header("Pedidos"));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(header("Pedidos")).toHaveAttribute("aria-expanded", "false");
  });

  it("starts open with defaultOpen", () => {
    render(
      <NavigationDrawer label="Navegação principal">
        <NavigationDrawerGroup label="Pedidos" defaultOpen>
          <NavigationDrawerItem href="/pedidos/novo">Novo pedido</NavigationDrawerItem>
        </NavigationDrawerGroup>
      </NavigationDrawer>,
    );
    expect(header("Pedidos")).toHaveAttribute("aria-expanded", "true");
  });
});
