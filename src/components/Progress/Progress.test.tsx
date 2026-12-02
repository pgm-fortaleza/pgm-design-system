import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CircularProgress } from "./CircularProgress";
import { LinearProgress } from "./LinearProgress";

describe("LinearProgress", () => {
  it("announces the determinate value", () => {
    render(<LinearProgress label="Enviando arquivo" value={40} />);
    const bar = screen.getByRole("progressbar", { name: "Enviando arquivo" });
    expect(bar).toHaveAttribute("aria-valuenow", "40");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
    expect(bar.style.getPropertyValue("--_value")).toBe("40%");
    expect(bar.style.getPropertyValue("--_track-start")).toBe("calc(40% + 4px)");
  });

  it("clamps values outside 0 to 100", () => {
    const { rerender } = render(<LinearProgress label="Carregando" value={140} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    rerender(<LinearProgress label="Carregando" value={-10} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });

  it("starts the track at the edge when empty", () => {
    render(<LinearProgress label="Aguardando" value={0} />);
    expect(screen.getByRole("progressbar").style.getPropertyValue("--_track-start")).toBe("0px");
  });

  it("omits the value when indeterminate", () => {
    render(<LinearProgress label="Carregando processos" />);
    const bar = screen.getByRole("progressbar", { name: "Carregando processos" });
    expect(bar).not.toHaveAttribute("aria-valuenow");
    expect(bar).toHaveClass("indeterminate");
  });

  it("accepts aria-labelledby instead of label", () => {
    render(
      <>
        <span id="titulo">Importando planilha</span>
        <LinearProgress aria-labelledby="titulo" value={10} />
      </>,
    );
    expect(screen.getByRole("progressbar", { name: "Importando planilha" })).toBeInTheDocument();
  });
});

describe("CircularProgress", () => {
  it("announces the determinate value", () => {
    render(<CircularProgress label="Gerando relatório" value={75} />);
    expect(screen.getByRole("progressbar", { name: "Gerando relatório" })).toHaveAttribute("aria-valuenow", "75");
  });

  it("draws indicator and track with a gap", () => {
    const { container } = render(<CircularProgress label="Gerando relatório" value={50} />);
    expect(container.querySelectorAll("circle")).toHaveLength(2);
  });

  it("draws only the indicator when complete", () => {
    const { container } = render(<CircularProgress label="Concluído" value={100} />);
    const circles = container.querySelectorAll("circle");
    expect(circles).toHaveLength(1);
    expect(circles[0]).toHaveAttribute("stroke-dasharray", "100 0");
  });

  it("spins without a value", () => {
    render(<CircularProgress label="Carregando" size={24} />);
    const spinner = screen.getByRole("progressbar", { name: "Carregando" });
    expect(spinner).not.toHaveAttribute("aria-valuenow");
    expect(spinner.style.getPropertyValue("--_size")).toBe("24px");
  });
});
