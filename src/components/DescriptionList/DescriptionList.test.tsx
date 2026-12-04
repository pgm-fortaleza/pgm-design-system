import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DescriptionList } from "./DescriptionList";

describe("DescriptionList", () => {
  it("pairs each label with its value", () => {
    const { container } = render(
      <DescriptionList
        items={[
          { label: "Responsável", value: "Maria Exemplo da Silva" },
          { label: "Tipo de receita", value: "IPTU" },
        ]}
      />,
    );
    const terms = container.querySelectorAll("dt");
    const details = container.querySelectorAll("dd");
    expect(Array.from(terms, (term) => term.textContent)).toEqual(["Responsável", "Tipo de receita"]);
    expect(Array.from(details, (detail) => detail.textContent)).toEqual(["Maria Exemplo da Silva", "IPTU"]);
  });

  it("shows the empty value for missing data but keeps zero", () => {
    render(
      <DescriptionList
        emptyValue="Não informado"
        items={[
          { label: "Telefone", value: null },
          { label: "E-mail", value: "" },
          { label: "Parcelas em atraso", value: 0 },
        ]}
      />,
    );
    expect(screen.getAllByText("Não informado")).toHaveLength(2);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("sets the number of columns and the full-width items", () => {
    const { container } = render(
      <DescriptionList columns={1} layout="inline" items={[{ label: "Observação", value: "Texto longo", fullWidth: true }]} />,
    );
    const list = container.querySelector("dl")!;
    expect(list.style.getPropertyValue("--_columns")).toBe("1");
    expect(list.firstElementChild?.className).toMatch(/full/);
  });
});
