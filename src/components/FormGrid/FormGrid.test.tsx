import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FormGrid, FormGridItem, FormSection } from "./FormGrid";

describe("FormGrid", () => {
  it("passes the spans to the items, with a medium span derived from the large one", () => {
    render(
      <FormGrid>
        <FormGridItem span={4} data-testid="cpf" />
        <FormGridItem span={8} data-testid="nome" />
        <FormGridItem span={3} spanMedium={4} start={4} data-testid="cep" />
      </FormGrid>,
    );
    expect(screen.getByTestId("cpf").style.getPropertyValue("--_span")).toBe("4");
    expect(screen.getByTestId("cpf").style.getPropertyValue("--_span-medium")).toBe("6");
    expect(screen.getByTestId("nome").style.getPropertyValue("--_span-medium")).toBe("12");
    expect(screen.getByTestId("cep").style.getPropertyValue("--_span-medium")).toBe("4");
    expect(screen.getByTestId("cep").style.getPropertyValue("--_start")).toBe("4");
  });

  it("names the section by its title", () => {
    render(
      <FormSection title="Endereço" description="Onde o contribuinte recebe as notificações" actions={<button type="button">Buscar CEP</button>}>
        <FormGrid />
      </FormSection>,
    );
    const section = screen.getByRole("region", { name: "Endereço" });
    expect(section).toHaveTextContent("Onde o contribuinte recebe as notificações");
    expect(screen.getByRole("heading", { level: 2, name: "Endereço" })).toBeInTheDocument();
  });
});
