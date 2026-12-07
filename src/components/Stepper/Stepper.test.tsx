import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Stepper } from "./Stepper";

const STEPS = [{ label: "Simular" }, { label: "Documentos", optional: true }, { label: "Boletos" }];

describe("Stepper", () => {
  it("marks completed, current and upcoming steps", () => {
    render(<Stepper steps={STEPS} active={1} />);
    expect(screen.getByRole("navigation", { name: "Etapas" })).toBeInTheDocument();
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Simular (concluída)");
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(items[1]).toHaveTextContent("Documentos (atual)");
    expect(items[1]).toHaveTextContent("Opcional");
    expect(items[2]).not.toHaveAttribute("aria-current");
    expect(items[2]).toHaveTextContent("3");
  });

  it("lets the user go back to completed steps and to steps with errors", async () => {
    const user = userEvent.setup();
    const onStepClick = vi.fn();
    render(<Stepper steps={[STEPS[0], STEPS[1], { label: "Boletos", error: true }]} active={1} onStepClick={onStepClick} />);
    await user.click(screen.getByRole("button", { name: /Simular/ }));
    expect(onStepClick).toHaveBeenCalledWith(0);
    expect(screen.queryByRole("button", { name: /Documentos/ })).toBeNull();
    await user.click(screen.getByRole("button", { name: /Boletos.*com erro/ }));
    expect(onStepClick).toHaveBeenCalledWith(2);
  });

  it("supports vertical orientation and custom progress text", () => {
    render(<Stepper steps={STEPS} active={2} orientation="vertical" formatProgress={(c, t) => `Passo ${c}/${t}`} />);
    expect(screen.getByText("Passo 3/3")).toBeInTheDocument();
  });
});
