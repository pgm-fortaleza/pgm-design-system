import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "../Button";
import { DetailHeader } from "./DetailHeader";
import style from "./DetailHeader.module.css";

describe("DetailHeader", () => {
  it("renders the heading, status, actions and summary items", () => {
    render(
      <DetailHeader
        overline="Certidão de Dívida Ativa"
        title="24.01.003.512.07"
        status={<span>Em aberto</span>}
        supportingText="Maria Exemplo da Silva · CPF 000.111.222-33"
        actions={<Button>Baixar CDA</Button>}
        items={[
          { label: "Saldo devedor", value: "R$ 2.118,40", emphasis: true },
          { label: "Prescrição", value: "31/12/2026" },
          { label: "Processo", value: null },
        ]}
      />,
    );
    const heading = screen.getByRole("heading", { level: 1, name: "24.01.003.512.07" });
    expect(heading).toBeInTheDocument();
    expect(screen.getByText("Em aberto")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Baixar CDA" })).toBeInTheDocument();
    const list = screen.getByRole("banner").querySelector("dl")!;
    const terms = within(list).getAllByRole("term").map((term) => term.textContent);
    expect(terms).toEqual(["Saldo devedor", "Prescrição", "Processo"]);
    expect(screen.getByText("R$ 2.118,40")).toHaveClass(style.emphasis);
    expect(within(list).getByText("—")).toBeInTheDocument();
  });

  it("changes the heading level and the variant", () => {
    render(<DetailHeader title="Maria Exemplo" headingLevel={2} variant="filled" sticky />);
    expect(screen.getByRole("heading", { level: 2, name: "Maria Exemplo" })).toBeInTheDocument();
    const header = screen.getByRole("heading").closest("header")!;
    expect(header).toHaveClass(style.filled);
    expect(header).toHaveClass(style.sticky);
  });

  it("omits the summary when there are no items", () => {
    const { container } = render(<DetailHeader title="Processo 0001234-56.2026.8.06.0001" />);
    expect(container.querySelector("dl")).toBeNull();
  });
});
