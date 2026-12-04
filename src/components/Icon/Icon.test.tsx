import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Icon } from "./Icon";

describe("Icon", () => {
  it("é decorativo por padrão e não é traduzido", () => {
    const { container } = render(<Icon name="search" />);
    const icon = container.querySelector("span")!;
    expect(icon).toHaveTextContent("search");
    expect(icon).toHaveAttribute("aria-hidden", "true");
    expect(icon).toHaveAttribute("translate", "no");
    expect(icon.style.fontSize).toBe("");
    expect(icon.style.fontVariationSettings).toBe("");
  });

  it("vira imagem com nome acessível quando recebe label", () => {
    render(<Icon name="warning" label="Prazo vencido" />);
    const icon = screen.getByRole("img", { name: "Prazo vencido" });
    expect(icon).not.toHaveAttribute("aria-hidden");
  });

  it("aplica tamanho, preenchimento, peso e grau", () => {
    const { container } = render(<Icon name="star" size={40} filled weight={600} grade={-25} />);
    const icon = container.querySelector("span")!;
    expect(icon.style.fontSize).toBe("40px");
    expect(icon.style.fontVariationSettings).toBe('"FILL" 1, "wght" 600, "GRAD" -25');
  });

  it("acompanha o papel tipográfico", () => {
    const { container } = render(<Icon name="info" size="body-large" filled />);
    const icon = container.querySelector("span")!;
    expect(icon.style.fontSize).toBe("var(--pgm-sys-icon-body-large-size)");
    expect(icon.style.fontVariationSettings).toContain("var(--pgm-sys-icon-body-large-weight-filled)");
  });

  it("repassa ref, classe, estilo e atributos", () => {
    const ref = createRef<HTMLSpanElement>();
    const { container } = render(<Icon ref={ref} name="add" className="extra" style={{ color: "red" }} data-cy="icone" />);
    const icon = container.querySelector("span")!;
    expect(ref.current).toBe(icon);
    expect(icon).toHaveClass("extra");
    expect(icon.style.color).toBe("red");
    expect(icon).toHaveAttribute("data-cy", "icone");
  });
});
