import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FAB } from "./FAB";

const icon = <span>add</span>;

describe("FAB", () => {
  it("uses the label as the accessible name when it shows only the icon", () => {
    render(<FAB icon={icon} label="Novo processo" />);
    expect(screen.getByRole("button", { name: "Novo processo" })).toBeInTheDocument();
  });

  it("shows the label when extended", () => {
    const onClick = vi.fn();
    render(<FAB icon={icon} label="Novo requerimento" extended onClick={onClick} />);
    const fab = screen.getByRole("button", { name: "Novo requerimento" });
    expect(fab.className).toMatch(/extended/);
    fireEvent.click(fab);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders a link with href and blocks it when disabled", () => {
    const { rerender } = render(<FAB icon={icon} label="Nova citação" href="/citacoes/nova" />);
    expect(screen.getByRole("link", { name: "Nova citação" })).toHaveAttribute("href", "/citacoes/nova");
    rerender(<FAB icon={icon} label="Nova citação" href="/citacoes/nova" disabled />);
    expect(screen.getByRole("link", { name: "Nova citação" })).not.toHaveAttribute("href");
  });

  it("fixes itself to the corner with position fixed", () => {
    render(<FAB icon={icon} label="Novo" position="fixed" />);
    expect(screen.getByRole("button").className).toMatch(/fixed/);
  });
});
