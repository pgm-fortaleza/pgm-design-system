import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Timeline, TimelineGroup, TimelineItem } from "./Timeline";
import style from "./Timeline.module.css";

describe("Timeline", () => {
  it("renders items with icon, tone, title, time and supporting text", () => {
    render(
      <Timeline label="Linha do tempo da CDA">
        <TimelineItem icon="request_quote" tone="primary" title="Boleto gerado" time="10/11/2025" dateTime="2025-11-10" supportingText="Parcela 1 · R$ 318,40" />
        <TimelineItem title="Fase atualizada" />
      </Timeline>,
    );
    const list = screen.getByRole("list", { name: "Linha do tempo da CDA" });
    const items = within(list).getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveClass(style.primary);
    expect(items[0].querySelector("time")).toHaveAttribute("dateTime", "2025-11-10");
    expect(items[0]).toHaveTextContent("Parcela 1 · R$ 318,40");
  });

  it("groups items by day under headings", () => {
    render(
      <Timeline label="Andamentos">
        <TimelineGroup label="Hoje" dateTime="2026-12-07">
          <TimelineItem title="Juntada de documento" time="14:20" />
        </TimelineGroup>
        <TimelineGroup label="05/12/2026">
          <TimelineItem title="Distribuído" time="09:00" />
          <TimelineItem title="Recebido" time="08:10" />
        </TimelineGroup>
      </Timeline>,
    );
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["Hoje", "05/12/2026"]);
    expect(screen.getByRole("heading", { name: "Hoje" }).querySelector("time")).toHaveAttribute("dateTime", "2026-12-07");
    expect(screen.getAllByText(/Distribuído|Recebido|Juntada/)).toHaveLength(3);
  });
});
