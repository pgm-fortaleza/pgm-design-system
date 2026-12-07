import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MetricCard } from "./MetricCard";
import style from "./MetricCard.module.css";

describe("MetricCard", () => {
  it("shows the label, value, delta and supporting text", () => {
    render(<MetricCard label="Acervo da dívida ativa" value="R$ 4,82 bi" delta="+3,2% vs. 2024" supportingText="Soma dos saldos" />);
    expect(screen.getByText("Acervo da dívida ativa")).toBeInTheDocument();
    expect(screen.getByText("R$ 4,82 bi")).toBeInTheDocument();
    const delta = screen.getByText(/3,2% vs. 2024/);
    expect(delta).toHaveTextContent("Alta: +3,2% vs. 2024");
    expect(delta).toHaveClass(style.positive);
    expect(screen.getByText("Soma dos saldos")).toBeInTheDocument();
  });

  it("infers a fall from a leading minus and lets the sentiment be inverted", () => {
    const { rerender } = render(<MetricCard label="Negociações em atraso" value="1.932" delta="-4,1% no mês" />);
    expect(screen.getByText(/4,1% no mês/)).toHaveTextContent("Queda: -4,1% no mês");
    expect(screen.getByText(/4,1% no mês/)).toHaveClass(style.negative);
    rerender(<MetricCard label="Negociações em atraso" value="1.932" delta="-4,1% no mês" sentiment="positive" />);
    expect(screen.getByText(/4,1% no mês/)).toHaveClass(style.positive);
    rerender(<MetricCard label="Prazo médio" value="12 dias" delta="0 dias" />);
    expect(screen.getByText(/0 dias/)).toHaveTextContent("Estável: 0 dias");
  });

  it("shows placeholders while loading", () => {
    const { container } = render(<MetricCard label="Arrecadado" value="R$ 286,4 mi" delta="+11,8%" loading />);
    expect(container.firstElementChild).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByText("R$ 286,4 mi")).toBeNull();
    expect(screen.queryByText(/11,8%/)).toBeNull();
  });

  it("renders the icon, the action and extra content", () => {
    render(
      <MetricCard label="Parcelamentos" value="12.480" icon="handshake" action={<button type="button">Detalhes</button>}>
        <p>Gráfico</p>
      </MetricCard>,
    );
    expect(screen.getByText("handshake")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Detalhes" })).toBeInTheDocument();
    expect(screen.getByText("Gráfico")).toBeInTheDocument();
  });
});
