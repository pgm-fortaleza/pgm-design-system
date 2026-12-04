import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NavigationDrawerItem } from "../NavigationDrawer";
import { TopAppBar } from "../TopAppBar";
import { AppShell, AppShellMenuButton } from "./AppShell";

const navigation = (
  <>
    <NavigationDrawerItem href="#caixa" icon="inbox" active>
      Caixa
    </NavigationDrawerItem>
    <NavigationDrawerItem href="#agenda" icon="event">
      Agenda
    </NavigationDrawerItem>
  </>
);

describe("AppShell", () => {
  it("shows the standard drawer and hides the menu button on wide screens", () => {
    render(
      <AppShell compact={false} topBar={<TopAppBar title="Ágilis" leading={<AppShellMenuButton />} />} navigation={navigation}>
        <h1>Caixa de processos</h1>
      </AppShell>,
    );
    expect(screen.getByRole("navigation", { name: "Navegação principal" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Abrir menu" })).toBeNull();
    expect(screen.getByRole("main")).toHaveTextContent("Caixa de processos");
    expect(document.querySelector("dialog")).toBeNull();
  });

  it("opens the modal drawer from the menu button on compact screens and closes it on navigation", () => {
    render(
      <AppShell compact topBar={<TopAppBar title="Ágilis" leading={<AppShellMenuButton />} />} navigation={navigation}>
        Conteúdo
      </AppShell>,
    );
    const button = screen.getByRole("button", { name: "Abrir menu" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button);
    expect(document.querySelector("dialog")).toHaveAttribute("open");
    expect(button).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("link", { name: "Agenda" }));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("links the skip link to the main content", () => {
    render(<AppShell skipLinkLabel="Ir para o conteúdo">Conteúdo</AppShell>);
    const skip = screen.getByRole("link", { name: "Ir para o conteúdo" });
    expect(skip.getAttribute("href")).toBe(`#${screen.getByRole("main").id}`);
  });

  it("accepts a controlled drawer state", () => {
    const changes: boolean[] = [];
    render(
      <AppShell compact navigationOpen navigation={navigation} onNavigationOpenChange={(open) => changes.push(open)} topBar={<AppShellMenuButton />}>
        Conteúdo
      </AppShell>,
    );
    expect(document.querySelector("dialog")).toHaveAttribute("open");
    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    expect(changes).toEqual([false]);
  });
});
