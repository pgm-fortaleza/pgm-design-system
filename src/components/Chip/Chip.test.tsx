import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Pill } from "../Pill";
import { Chip } from "./Chip";

describe("Chip", () => {
  it("renders an assist chip as a button", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Chip icon="event" onClick={onClick}>
        Agendar audiência
      </Chip>,
    );
    await user.click(screen.getByRole("button", { name: "Agendar audiência" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("toggles a filter chip and shows the check", async () => {
    const user = userEvent.setup();
    function Filter() {
      const [selected, setSelected] = useState(false);
      return (
        <Chip variant="filter" selected={selected} onSelectedChange={setSelected}>
          Urgentes
        </Chip>
      );
    }
    render(<Filter />);
    const chip = screen.getByRole("button", { name: "Urgentes" });
    expect(chip).toHaveAttribute("aria-pressed", "false");
    await user.click(chip);
    expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(chip).toHaveTextContent("check");
  });

  it("opens a menu instead of toggling when it has a menu", async () => {
    const user = userEvent.setup();
    const onSelectedChange = vi.fn();
    const onClick = vi.fn();
    render(
      <Chip variant="filter" menu selected onSelectedChange={onSelectedChange} onClick={onClick}>
        Fluxo: Judicial
      </Chip>,
    );
    const chip = screen.getByRole("button", { name: "Fluxo: Judicial" });
    expect(chip).toHaveAttribute("aria-haspopup", "menu");
    expect(chip).not.toHaveAttribute("aria-pressed");
    await user.click(chip);
    expect(onClick).toHaveBeenCalledOnce();
    expect(onSelectedChange).not.toHaveBeenCalled();
  });

  it("removes an input chip with its button or the keyboard", async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(
      <Chip variant="input" onRemove={onRemove}>
        Execução fiscal
      </Chip>,
    );
    await user.click(screen.getByRole("button", { name: "Remover Execução fiscal" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
    screen.getByRole("button", { name: "Execução fiscal" }).focus();
    await user.keyboard("{Backspace}");
    expect(onRemove).toHaveBeenCalledTimes(2);
  });

  it("does not act when disabled", async () => {
    const user = userEvent.setup();
    const onSelectedChange = vi.fn();
    render(
      <Chip variant="filter" disabled onSelectedChange={onSelectedChange}>
        Arquivados
      </Chip>,
    );
    await user.click(screen.getByRole("button", { name: "Arquivados" }));
    expect(onSelectedChange).not.toHaveBeenCalled();
  });
});

describe("Pill", () => {
  it("keeps the old API on top of the filter chip", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Pill selected={false} onChange={onChange}>
        Em aberto
      </Pill>,
    );
    await user.click(screen.getByRole("button", { name: "Em aberto" }));
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe("Chip com cor categórica", () => {
  it("shows a dot with the color and fills when selected", () => {
    const { rerender } = render(
      <Chip variant="filter" color={3}>
        Urgente
      </Chip>,
    );
    const chip = screen.getByRole("button", { name: "Urgente" });
    expect(chip.style.getPropertyValue("--_cat")).toBe("var(--pgm-sys-color-categorical-3)");
    expect(chip.querySelector("span[aria-hidden='true']:not(.material-symbols-rounded)")).not.toBeNull();
    rerender(
      <Chip variant="filter" color={3} selected>
        Urgente
      </Chip>,
    );
    expect(screen.getByText("check")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Urgente" }).style.getPropertyValue("--_cat-container")).toBe("var(--pgm-sys-color-categorical-3-container)");
  });

  it("colors an input chip and keeps the caller style", () => {
    const { container } = render(
      <Chip variant="input" color={6} style={{ marginTop: "4px" }} onRemove={() => {}}>
        Lote 12
      </Chip>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue("--_on-cat-container")).toBe("var(--pgm-sys-color-on-categorical-6-container)");
    expect(root.style.marginTop).toBe("4px");
  });
});
