import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { DEBT_AMOUNT, NEGOTIATIONS, PER_MONTH, PRESCRIPTIONS, PROGRESS } from "./fixtures";
import * as agilis from ".";

const { DebtCollection, DebtNegotiations, DebtPrescriptions, DebtProgress, DebtDashboardGrid, recentYears, debtStateLabel } = agilis;

describe("DebtCollection", () => {
  it("shows the total and each phase with value and share", () => {
    render(<DebtCollection data={DEBT_AMOUNT} year={2026} />);
    expect(screen.getByRole("heading", { name: "Acervo da dívida ativa" })).toBeInTheDocument();
    expect(screen.getByText("01/01/2026 até hoje")).toBeInTheDocument();
    expect(screen.getByText("R$ 4.820.000.000,00")).toBeInTheDocument();
    const items = screen.getAllByRole("listitem");
    expect(items[2]).toHaveTextContent("Inscrito em dívida");
    expect(items[2]).toHaveTextContent("79,36% do acervo");
    expect(screen.getByRole("button", { name: "Sobre acervo da dívida ativa" })).toBeInTheDocument();
  });

  it("shows placeholders while loading", () => {
    const { container } = render(<DebtCollection loading />);
    expect(container.firstElementChild).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByText(/R\$/)).toBeNull();
  });
});

describe("DebtNegotiations", () => {
  it("shows the yearly total, the monthly chart and the negotiation bars", () => {
    render(<DebtNegotiations year={2026} negotiations={NEGOTIATIONS} perMonth={PER_MONTH} />);
    expect(screen.getByText("Total arrecadado em 2026")).toBeInTheDocument();
    expect(screen.getAllByText("R$ 286.400.000,00").length).toBeGreaterThan(0);
    const table = screen.getByRole("table", { name: "Arrecadação mensal da dívida ativa em 2026" });
    expect(within(table).getByText("dezembro de 2026").closest("tr")).toHaveTextContent("—");
    expect(screen.getByText("Parcelamentos ativos (promessas)").closest("li")).toHaveTextContent("R$ 312.700.000,00");
  });

  it("changes the year from the menu", async () => {
    const user = userEvent.setup();
    const onYearChange = vi.fn();
    render(<DebtNegotiations year={2026} years={recentYears(3, 2026)} onYearChange={onYearChange} negotiations={NEGOTIATIONS} perMonth={PER_MONTH} />);
    await user.click(screen.getByRole("button", { name: "Ano da arrecadação: 2026" }));
    await user.click(screen.getByRole("menuitemradio", { name: "2024" }));
    expect(onYearChange).toHaveBeenCalledWith(2024);
  });
});

describe("DebtPrescriptions", () => {
  it("plots prescribed values only up to the current month", () => {
    render(<DebtPrescriptions data={PRESCRIPTIONS} today={new Date(2026, 2, 15)} />);
    expect(screen.getByText("A prescrever até o fim de 2026")).toBeInTheDocument();
    const table = screen.getByRole("table", { name: "Prescrições por mês em 2026" });
    const rows = within(table).getAllByRole("row");
    expect(rows[3]).toHaveTextContent("março de 2026R$ 2.600.000,00R$ 2.900.000,00");
    expect(rows[4]).toHaveTextContent("abril de 2026—R$ 3.600.000,00");
  });
});

describe("DebtProgress", () => {
  it("compares each phase with the chosen year", async () => {
    const user = userEvent.setup();
    const onPreviousYearChange = vi.fn();
    render(<DebtProgress data={PROGRESS} currentYear={2026} previousYear={2025} onPreviousYearChange={onPreviousYearChange} />);
    const table = screen.getByRole("table", { name: "Andamento dos créditos por fase em 2026 e 2025" });
    expect(within(table).getAllByRole("columnheader").map((cell) => cell.textContent)).toEqual([" ", "2025", "2026"]);
    expect(within(table).getByText("Ajuizado").closest("tr")).toHaveTextContent("R$ 120.000.000,00R$ 97.500.000,00");
    await user.click(screen.getByRole("button", { name: "Ano de comparação: 2025" }));
    await user.click(screen.getByRole("menuitemradio", { name: "2022" }));
    expect(onPreviousYearChange).toHaveBeenCalledWith(2022);
  });
});

describe("utilitários e repasse", () => {
  it("translates states and lists recent years", () => {
    expect(debtStateLabel("legal_action")).toBe("Ajuizado");
    expect(debtStateLabel("novo_estado")).toBe("novo_estado");
    expect(recentYears(3, 2026)).toEqual([2026, 2025, 2024]);
  });

  it.each([
    ["DebtCollection", (ref: never) => <DebtCollection ref={ref} data={DEBT_AMOUNT} className="alvo" data-cy="alvo" />],
    ["DebtNegotiations", (ref: never) => <DebtNegotiations ref={ref} year={2026} className="alvo" data-cy="alvo" />],
    ["DebtPrescriptions", (ref: never) => <DebtPrescriptions ref={ref} className="alvo" data-cy="alvo" />],
    ["DebtProgress", (ref: never) => <DebtProgress ref={ref} previousYear={2025} className="alvo" data-cy="alvo" />],
    ["DebtDashboardGrid", (ref: never) => <DebtDashboardGrid ref={ref} className="alvo" data-cy="alvo">x</DebtDashboardGrid>],
  ])("%s repassa ref, className e data-cy para a raiz", (_, build) => {
    const ref = createRef<HTMLElement>();
    const { container } = render(build(ref as never));
    const root = container.firstElementChild;
    expect(ref.current).toBe(root);
    expect(root).toHaveClass("alvo");
    expect(root).toHaveAttribute("data-cy", "alvo");
  });
});
