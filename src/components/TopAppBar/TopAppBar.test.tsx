import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TopAppBar } from "./TopAppBar";

describe("TopAppBar", () => {
  it("renders the leading button, title, content and actions in order", () => {
    render(
      <TopAppBar
        leading={<button type="button">Abrir menu</button>}
        title="Portal Admin"
        actions={<button type="button">Conta</button>}
      >
        <a href="/servicos">Serviços</a>
      </TopAppBar>,
    );
    const bar = screen.getByRole("banner");
    expect(bar).toHaveTextContent("Abrir menuPortal AdminServiçosConta");
    expect(bar).not.toHaveAttribute("data-scrolled");
  });

  it("marks the bar as scrolled when the page scrolls", () => {
    render(<TopAppBar sticky title="Portal" />);
    const bar = screen.getByRole("banner");
    expect(bar).not.toHaveAttribute("data-scrolled");
    act(() => {
      Object.defineProperty(window, "scrollY", { value: 120, configurable: true });
      window.dispatchEvent(new Event("scroll"));
    });
    expect(bar).toHaveAttribute("data-scrolled", "true");
    act(() => {
      Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
      window.dispatchEvent(new Event("scroll"));
    });
    expect(bar).not.toHaveAttribute("data-scrolled");
  });

  it("accepts a controlled scrolled state", () => {
    render(<TopAppBar title="Portal" scrolled />);
    expect(screen.getByRole("banner")).toHaveAttribute("data-scrolled", "true");
  });
});
