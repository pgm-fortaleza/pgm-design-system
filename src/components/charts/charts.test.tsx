import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BarChart, LineChart } from "./CartesianChart";
import { BarList } from "./BarList";
import { ChartLegend } from "./ChartLegend";
import { DonutChart } from "./DonutChart";
import { niceScale } from "./scale";

const MESES = ["Jan", "Fev", "Mar"];
const brl = (value: number) => `R$ ${value}`;

describe("escala", () => {
  it("rounds the top of the axis to a nice number", () => {
    expect(niceScale(0)).toEqual({ top: 1, ticks: [0, 0.5, 1] });
    expect(niceScale(31.2)).toEqual({ top: 40, ticks: [0, 10, 20, 30, 40] });
    expect(niceScale(3.6).ticks).toEqual([0, 1, 2, 3, 4]);
    expect(niceScale(2_300_000).ticks).toEqual([0, 1_000_000, 2_000_000, 3_000_000]);
  });
});

describe("BarChart", () => {
  it("draws one bar per value and exposes the data as a table", () => {
    const { container } = render(
      <BarChart
        label="Arrecadação mensal"
        categories={MESES}
        series={[
          { key: "2025", label: "2025", data: [18, 21, 25] },
          { key: "2024", label: "2024", data: [16, null, 20] },
        ]}
        formatValue={brl}
        formatCategory={(category) => `${category} de 2025`}
      />,
    );
    expect(screen.getByRole("img", { name: "Arrecadação mensal" })).toBeInTheDocument();
    expect(container.querySelectorAll("svg path")).toHaveLength(5);
    const table = screen.getByRole("table", { name: "Arrecadação mensal" });
    const rows = within(table).getAllByRole("row");
    expect(rows[0]).toHaveTextContent("20252024");
    expect(rows[2]).toHaveTextContent("Fev de 2025R$ 21—");
    expect(screen.getByText("2024", { selector: "li span" })).toBeInTheDocument();
  });

  it("shows the tooltip with the keyboard and the pointer", () => {
    const { container } = render(<BarChart label="Arrecadação" categories={MESES} series={[{ key: "a", label: "Pago", data: [1, 2, 3] }]} formatValue={brl} />);
    const plot = screen.getByRole("img");
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    expect(container.querySelector("[aria-hidden='true'] span")?.textContent).toBe("Jan");
    fireEvent.keyDown(plot, { key: "End" });
    expect(plot).toHaveTextContent("R$ 3");
    fireEvent.keyDown(plot, { key: "Escape" });
    expect(plot).not.toHaveTextContent("R$ 3");
    const targets = container.querySelectorAll("svg rect[fill='transparent']");
    fireEvent.mouseEnter(targets[1]);
    expect(plot).toHaveTextContent("Fev");
    fireEvent.mouseLeave(plot);
    expect(plot).not.toHaveTextContent("R$ 2");
  });

  it("stacks, highlights and handles loading and empty data", () => {
    const { container, rerender } = render(
      <BarChart label="Prescrições" stacked highlight={1} categories={MESES} series={[{ key: "a", label: "A", data: [1, 2, 3] }, { key: "b", label: "B", data: [1, 1, 1] }]} />,
    );
    expect(container.querySelectorAll("svg path")).toHaveLength(6);
    expect(screen.getByText("Fev", { selector: "text" }).getAttribute("class")).toMatch(/highlight/);
    rerender(<BarChart label="Prescrições" loading categories={MESES} series={[]} />);
    expect(screen.queryByRole("img")).toBeNull();
    rerender(<BarChart label="Prescrições" categories={MESES} series={[{ key: "a", label: "A", data: [null, null, null] }]} emptyText="Nada a mostrar" />);
    expect(screen.getByText("Nada a mostrar")).toBeInTheDocument();
  });
});

describe("LineChart", () => {
  it("draws a line, an optional area and points", () => {
    const { container } = render(
      <LineChart
        label="Prescrições"
        categories={MESES}
        series={[
          { key: "p", label: "Prescrito", data: [3, 2, 1], area: true },
          { key: "i", label: "Iria prescrever", data: [4, 3, 2], dashed: true },
        ]}
      />,
    );
    expect(container.querySelectorAll("svg circle")).toHaveLength(6);
    expect(container.querySelector("path[stroke-dasharray='6 5']")).not.toBeNull();
    expect(container.querySelectorAll("svg path")).toHaveLength(3);
  });
});

describe("DonutChart", () => {
  it("shows segments, center text, legend with percentages and a table", () => {
    const { container } = render(
      <DonutChart
        label="Andamento dos créditos"
        centerValue="R$ 4,82 bi"
        centerLabel="acervo"
        segments={[
          { key: "aberto", label: "Em aberto", value: 75 },
          { key: "ajuizado", label: "Ajuizado", value: 25 },
        ]}
      />,
    );
    expect(container.querySelectorAll("circle")).toHaveLength(2);
    expect(screen.getByText("R$ 4,82 bi")).toBeInTheDocument();
    expect(screen.getByText("75%", { selector: "li span" })).toBeInTheDocument();
    expect(screen.getByRole("table", { name: "Andamento dos créditos" })).toHaveTextContent("Ajuizado2525%");
    fireEvent.mouseEnter(container.querySelectorAll("circle")[1]);
    expect(screen.getAllByText("Ajuizado").length).toBeGreaterThan(1);
  });

  it("shows the empty text when everything is zero", () => {
    render(<DonutChart label="Vazio" segments={[{ key: "a", label: "A", value: 0 }]} />);
    expect(screen.getByText("Sem dados no período")).toBeInTheDocument();
  });
});

describe("BarList e ChartLegend", () => {
  it("sizes each bar against the largest value", () => {
    const { container } = render(
      <BarList
        items={[
          { key: "total", label: "Total de negociações", value: 400, displayValue: "R$ 400" },
          { key: "atraso", label: "Em atraso", value: 100, color: "var(--pgm-sys-color-warning)" },
        ]}
      />,
    );
    const fills = container.querySelectorAll<HTMLElement>("[aria-hidden='true'] > span");
    expect(fills[0].style.width).toBe("100%");
    expect(fills[1].style.width).toBe("25%");
    expect(screen.getByText("R$ 400")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
  });

  it("renders legend items with value", () => {
    render(<ChartLegend items={[{ label: "2025", color: "red", value: "R$ 1" }]} />);
    expect(screen.getByRole("listitem")).toHaveTextContent("2025R$ 1");
  });
});

describe("rótulos do eixo em telas estreitas", () => {
  it("shortens long labels and skips short ones that do not fit", () => {
    const original = Element.prototype.getBoundingClientRect;
    Element.prototype.getBoundingClientRect = function rect() {
      return { width: 260, height: 240, top: 0, left: 0, right: 260, bottom: 240, x: 0, y: 0, toJSON: () => ({}) };
    };
    try {
      const { container, unmount } = render(
        <BarChart label="Fases" categories={["Protestado", "Ajuizado", "Cancelado", "Prescrito", "Quitado"]} series={[{ key: "a", label: "A", data: [1, 2, 3, 4, 5] }]} />,
      );
      const labels = Array.from(container.querySelectorAll("text")).map((node) => node.textContent).filter((text) => text && /[a-z]/i.test(text));
      expect(labels.every((text) => text!.endsWith("…"))).toBe(true);
      expect(screen.getByRole("table")).toHaveTextContent("Protestado");
      unmount();
      const months = render(<BarChart label="Meses" highlight={10} categories={["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]} series={[{ key: "a", label: "A", data: Array(12).fill(1) }]} />);
      const shown = Array.from(months.container.querySelectorAll("text")).map((node) => node.textContent).filter((text) => text && /^[A-Z][a-z]{2}$/.test(text));
      expect(shown.length).toBeLessThan(12);
      expect(shown).toContain("Nov");
    } finally {
      Element.prototype.getBoundingClientRect = original;
    }
  });
});
