import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { RichTooltip } from "./RichTooltip";

describe("RichTooltip", () => {
  it("describes the trigger on focus and hover, and hides with Escape", async () => {
    const user = userEvent.setup();
    render(
      <RichTooltip title="Saldo devedor" text="Valor atual + multa + correção + juros.">
        <IconButton icon="info" label="Como o saldo é calculado" />
      </RichTooltip>,
    );
    const trigger = screen.getByRole("button", { name: "Como o saldo é calculado" });
    expect(screen.queryByRole("tooltip")).toBeNull();
    await user.tab();
    const tooltip = screen.getByRole("tooltip");
    expect(tooltip).toHaveTextContent("Saldo devedor");
    expect(trigger.getAttribute("aria-describedby")).toContain(tooltip.id);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("closes a moment after the pointer leaves", async () => {
    vi.useFakeTimers();
    try {
      render(
        <RichTooltip text="Explica o cálculo">
          <Button>Saldo</Button>
        </RichTooltip>,
      );
      const anchor = screen.getByRole("button", { name: "Saldo" }).parentElement!;
      act(() => {
        anchor.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
      });
      expect(screen.getByRole("tooltip")).toBeInTheDocument();
      act(() => {
        anchor.dispatchEvent(new MouseEvent("mouseout", { bubbles: true, relatedTarget: document.body }));
      });
      expect(screen.getByRole("tooltip")).toBeInTheDocument();
      act(() => {
        vi.advanceTimersByTime(200);
      });
      expect(screen.queryByRole("tooltip")).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("opens on click as a dialog when it has actions", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <>
        <RichTooltip
          title="Saldo devedor"
          text="Valor atual + multa + correção + juros."
          actions={<Button variant="text">Ver padrão de cálculo</Button>}
          onOpenChange={onOpenChange}
        >
          <IconButton icon="info" label="Como o saldo é calculado" />
        </RichTooltip>
        <button type="button">Fora</button>
      </>,
    );
    const trigger = screen.getByRole("button", { name: "Como o saldo é calculado" });
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
    await user.hover(trigger);
    expect(screen.queryByRole("dialog")).toBeNull();
    await user.click(trigger);
    expect(screen.getByRole("dialog", { name: "Saldo devedor" })).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    await user.tab();
    expect(screen.getByRole("button", { name: "Ver padrão de cálculo" })).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger).toHaveFocus();
    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: "Fora" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("can be controlled", () => {
    const { rerender } = render(
      <RichTooltip open text="Fixo" persistent label="Ajuda">
        <Button>Ajuda</Button>
      </RichTooltip>,
    );
    expect(screen.getByRole("dialog", { name: "Ajuda" })).toHaveTextContent("Fixo");
    rerender(
      <RichTooltip open={false} text="Fixo" persistent label="Ajuda">
        <Button>Ajuda</Button>
      </RichTooltip>,
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
