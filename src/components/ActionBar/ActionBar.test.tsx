import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AppShell } from "../AppShell";
import { Button } from "../Button";
import { ActionBar } from "./ActionBar";

describe("ActionBar", () => {
  it("shows the summary, the actions and the clear button", async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    render(<ActionBar title="2 CDAs selecionadas" supportingText="Grupo IPTU" onClear={onClear} actions={<Button>Gerar boleto</Button>} />);
    const region = screen.getByRole("region", { name: "Ações da seleção" });
    expect(region).toHaveTextContent("2 CDAs selecionadas");
    expect(screen.getByText("2 CDAs selecionadas")).toHaveAttribute("aria-live", "polite");
    await user.click(screen.getByRole("button", { name: "Desmarcar todos" }));
    expect(onClear).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Gerar boleto" })).toBeInTheDocument();
  });

  it("hides when closed", () => {
    render(<ActionBar open={false} title="Nada" />);
    expect(screen.queryByRole("region")).toBeNull();
  });

  it("bleeds to the edges of the app shell content", () => {
    render(
      <AppShell compact={false}>
        <ActionBar title="3 processos selecionados" />
      </AppShell>,
    );
    expect(screen.getByRole("region", { name: "Ações da seleção" }).className).toMatch(/bleed/);
  });
});
