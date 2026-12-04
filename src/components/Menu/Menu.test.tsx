import type React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Menu, MenuDivider, MenuGroup, MenuItem, MenuLinkItem, type MenuLinkRenderProps } from "./Menu";

function Actions({ onEdit = () => {}, onDelete = () => {} }: { onEdit?(): void; onDelete?(): void }) {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button ref={anchor} type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        Ações
      </button>
      <Menu open={open} onClose={() => setOpen(false)} anchor={anchor} label="Ações do processo">
        <MenuItem icon="edit" onSelect={onEdit}>
          Editar
        </MenuItem>
        <MenuItem icon="send" disabled>
          Tramitar
        </MenuItem>
        <MenuItem icon="archive">Arquivar</MenuItem>
        <MenuDivider />
        <MenuItem icon="delete" destructive onSelect={onDelete}>
          Excluir
        </MenuItem>
      </Menu>
      <button type="button">Fora</button>
    </>
  );
}

function Sort() {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(true);
  const [order, setOrder] = useState("recentes");
  const [urgent, setUrgent] = useState(false);
  return (
    <>
      <button ref={anchor} type="button">
        Ordenar
      </button>
      <Menu open={open} onClose={() => setOpen(false)} anchor={anchor}>
        <MenuGroup label="Ordenar por">
          {["recentes", "antigos", "prazo"].map((value) => (
            <MenuItem key={value} type="radio" checked={order === value} onSelect={() => setOrder(value)}>
              {value}
            </MenuItem>
          ))}
        </MenuGroup>
        <MenuGroup label="Mostrar">
          <MenuItem type="checkbox" checked={urgent} onSelect={() => setUrgent((value) => !value)}>
            Só urgentes
          </MenuItem>
        </MenuGroup>
      </Menu>
    </>
  );
}

describe("Menu", () => {
  it("opens with the first enabled item focused", async () => {
    const user = userEvent.setup();
    render(<Actions />);
    await user.click(screen.getByRole("button", { name: "Ações" }));
    expect(screen.getByRole("menu", { name: "Ações do processo" })).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Editar" })).toHaveFocus();
  });

  it("moves with arrows, skips disabled items and wraps", async () => {
    const user = userEvent.setup();
    render(<Actions />);
    await user.click(screen.getByRole("button", { name: "Ações" }));
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "Arquivar" })).toHaveFocus();
    await user.keyboard("{ArrowDown}{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "Editar" })).toHaveFocus();
    await user.keyboard("{End}");
    expect(screen.getByRole("menuitem", { name: "Excluir" })).toHaveFocus();
    await user.keyboard("{Home}");
    expect(screen.getByRole("menuitem", { name: "Editar" })).toHaveFocus();
  });

  it("jumps to the item that starts with the typed letter", async () => {
    const user = userEvent.setup();
    render(<Actions />);
    await user.click(screen.getByRole("button", { name: "Ações" }));
    await user.keyboard("e");
    expect(screen.getByRole("menuitem", { name: "Excluir" })).toHaveFocus();
  });

  it("selects, closes and returns focus to the anchor", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(<Actions onDelete={onDelete} />);
    await user.click(screen.getByRole("button", { name: "Ações" }));
    await user.click(screen.getByRole("menuitem", { name: "Excluir" }));
    expect(onDelete).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ações" })).toHaveFocus();
  });

  it("selects with Enter", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    render(<Actions onEdit={onEdit} />);
    await user.click(screen.getByRole("button", { name: "Ações" }));
    await user.keyboard("{Enter}");
    expect(onEdit).toHaveBeenCalledOnce();
  });

  it("ignores disabled items", async () => {
    const user = userEvent.setup();
    render(<Actions />);
    await user.click(screen.getByRole("button", { name: "Ações" }));
    const item = screen.getByRole("menuitem", { name: "Tramitar" });
    expect(item).toHaveAttribute("aria-disabled", "true");
    await user.click(item);
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("closes with Escape and returns focus", async () => {
    const user = userEvent.setup();
    render(<Actions />);
    await user.click(screen.getByRole("button", { name: "Ações" }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ações" })).toHaveFocus();
  });

  it("closes on a click outside", async () => {
    const user = userEvent.setup();
    render(<Actions />);
    await user.click(screen.getByRole("button", { name: "Ações" }));
    await user.click(screen.getByRole("button", { name: "Fora" }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("toggles closed when the anchor is clicked again", async () => {
    const user = userEvent.setup();
    render(<Actions />);
    const anchor = screen.getByRole("button", { name: "Ações" });
    await user.click(anchor);
    await user.click(anchor);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("marks radio and checkbox items and keeps checkbox menus open", async () => {
    const user = userEvent.setup();
    render(<Sort />);
    expect(screen.getByRole("group", { name: "Ordenar por" })).toBeInTheDocument();
    expect(screen.getByRole("menuitemradio", { name: /recentes/ })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menuitemradio", { name: /recentes/ })).toHaveFocus();
    await user.click(screen.getByRole("menuitemcheckbox", { name: /Só urgentes/ }));
    expect(screen.getByRole("menuitemcheckbox", { name: /Só urgentes/ })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menu")).toBeInTheDocument();
    await user.click(screen.getByRole("menuitemradio", { name: /prazo/ }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});

function Services({ renderLink }: { renderLink?(props: MenuLinkRenderProps): React.ReactNode }) {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button ref={anchor} type="button" onClick={() => setOpen(true)}>
        Serviços
      </button>
      <Menu open={open} onClose={() => setOpen(false)} anchor={anchor} label="Serviços" renderLink={renderLink}>
        <MenuLinkItem href="/consultar/debitos" icon="mintmark" onClick={(event) => event.preventDefault()}>
          Consultar débitos
        </MenuLinkItem>
        <MenuLinkItem href="/biblioteca" target="_blank" rel="noopener noreferrer" trailingIcon="open_in_new">
          Biblioteca
        </MenuLinkItem>
        <MenuLinkItem href="/arquivo" disabled>
          Arquivo
        </MenuLinkItem>
      </Menu>
    </>
  );
}

describe("MenuLinkItem", () => {
  it("renders links as menu items", async () => {
    render(<Services />);
    await userEvent.click(screen.getByRole("button", { name: "Serviços" }));
    const link = screen.getByRole("menuitem", { name: "Biblioteca" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "/biblioteca");
    expect(link).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("menuitem", { name: "Consultar débitos" })).toHaveFocus();
  });

  it("uses the router link from the menu", async () => {
    const renderLink = vi.fn(({ href, children, ...props }: MenuLinkRenderProps) => (
      <a {...props} href={`#${href}`} data-router="true">
        {children}
      </a>
    ));
    render(<Services renderLink={renderLink} />);
    await userEvent.click(screen.getByRole("button", { name: "Serviços" }));
    expect(screen.getByRole("menuitem", { name: "Biblioteca" })).toHaveAttribute("data-router", "true");
    expect(renderLink).toHaveBeenCalledTimes(3);
  });

  it("closes the menu when a link is followed", async () => {
    render(<Services renderLink={({ children, ...props }) => <a {...props} onClick={(event) => { props.onClick?.(event); event.preventDefault(); }}>{children}</a>} />);
    await userEvent.click(screen.getByRole("button", { name: "Serviços" }));
    await userEvent.click(screen.getByRole("menuitem", { name: "Biblioteca" }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("follows the link with the space key", async () => {
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    function One() {
      const anchor = useRef<HTMLButtonElement>(null);
      return (
        <>
          <button ref={anchor} type="button">
            Abrir
          </button>
          <Menu open onClose={() => {}} anchor={anchor}>
            <MenuLinkItem href="/noticias" onClick={onClick}>
              Notícias
            </MenuLinkItem>
          </Menu>
        </>
      );
    }
    render(<One />);
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not follow a disabled link", async () => {
    render(<Services />);
    await userEvent.click(screen.getByRole("button", { name: "Serviços" }));
    const link = screen.getByRole("menuitem", { name: "Arquivo" });
    expect(link).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(link);
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });
});
