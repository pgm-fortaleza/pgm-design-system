import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { NavigationDrawer, NavigationDrawerDivider, NavigationDrawerItem, NavigationDrawerSection, type NavigationDrawerLinkProps } from "./NavigationDrawer";

const items = (
  <>
    <NavigationDrawerItem href="/" icon="home" active>
      Início
    </NavigationDrawerItem>
    <NavigationDrawerSection label="Serviços">
      <NavigationDrawerItem href="/consultar/debitos" icon="mintmark" badge="24">
        Consultar débitos
      </NavigationDrawerItem>
      <NavigationDrawerItem href="https://exemplo.gov.br" target="_blank" rel="noopener noreferrer">
        Biblioteca
      </NavigationDrawerItem>
    </NavigationDrawerSection>
    <NavigationDrawerDivider />
    <NavigationDrawerItem href="/contatos">Contatos</NavigationDrawerItem>
  </>
);

function Modal({ onNavigate = () => {} }: { onNavigate?(): void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Abrir menu
      </button>
      <NavigationDrawer
        variant="modal"
        label="Navegação principal"
        closeLabel="Fechar menu"
        open={open}
        onClose={() => setOpen(false)}
        footer={<button type="button">Área do atendente</button>}
        renderLink={({ children, ...props }: NavigationDrawerLinkProps) => (
          <a
            {...props}
            onClick={(event) => {
              props.onClick?.(event);
              event.preventDefault();
              onNavigate();
            }}
          >
            {children}
          </a>
        )}
      >
        {items}
      </NavigationDrawer>
    </>
  );
}

describe("NavigationDrawer", () => {
  it("renders a standard drawer with sections and the current page", () => {
    render(<NavigationDrawer label="Navegação do Admin">{items}</NavigationDrawer>);
    const nav = screen.getByRole("navigation", { name: "Navegação do Admin" });
    expect(nav).toBeVisible();
    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("group", { name: "Serviços" })).toContainElement(screen.getByRole("link", { name: /Consultar débitos/ }));
    expect(screen.getByRole("link", { name: /Consultar débitos/ })).toHaveTextContent("24");
    expect(screen.getByRole("link", { name: "Biblioteca" })).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });

  it("opens the modal drawer as a dialog", async () => {
    render(<Modal />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    expect(screen.getByRole("dialog", { name: "Navegação principal" })).toHaveAttribute("open");
    expect(screen.getByRole("button", { name: "Área do atendente" })).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("closes with the close button and restores the page scroll", async () => {
    render(<Modal />);
    await userEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    await userEvent.click(screen.getByRole("button", { name: "Fechar menu" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
  });

  it("closes after following a link", async () => {
    const onNavigate = vi.fn();
    render(<Modal onNavigate={onNavigate} />);
    await userEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    await userEvent.click(screen.getByRole("link", { name: "Contatos" }));
    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes with Esc and with a swipe to the left", async () => {
    render(<Modal />);
    await userEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    const dialog = screen.getByRole("dialog");
    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    const reopened = screen.getByRole("dialog");
    fireEvent.touchStart(reopened, { touches: [{ clientX: 200, clientY: 10 }] });
    fireEvent.touchMove(reopened, { touches: [{ clientX: 100, clientY: 12 }] });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes when the scrim is clicked", async () => {
    render(<Modal />);
    await userEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    const dialog = screen.getByRole("dialog");
    fireEvent.mouseDown(dialog);
    fireEvent.click(dialog);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
