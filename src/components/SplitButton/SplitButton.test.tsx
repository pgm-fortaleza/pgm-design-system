import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MenuItem } from "../Menu";
import { SplitButton } from "./SplitButton";

const menu = (onSelect: () => void) => (
  <>
    <MenuItem onSelect={onSelect}>Extrato detalhado</MenuItem>
    <MenuItem>Extrato em planilha</MenuItem>
  </>
);

describe("SplitButton", () => {
  it("runs the main action and opens the menu from the trailing button", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const onSelect = vi.fn();
    render(<SplitButton onClick={onClick} menu={menu(onSelect)}>Gerar extrato</SplitButton>);

    await user.click(screen.getByRole("button", { name: "Gerar extrato" }));
    expect(onClick).toHaveBeenCalledTimes(1);

    const trigger = screen.getByRole("button", { name: "Mais opções" });
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("menuitem", { name: "Extrato detalhado" }));
    expect(onSelect).toHaveBeenCalled();
    expect(screen.queryByRole("menu")).toBeNull();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("closes the menu with Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    render(<SplitButton menu={menu(() => {})}>Gerar extrato</SplitButton>);
    const trigger = screen.getByRole("button", { name: "Mais opções" });
    await user.click(trigger);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("disables both parts, or only the menu", () => {
    const { rerender } = render(<SplitButton disabled menu={menu(() => {})}>Gerar extrato</SplitButton>);
    expect(screen.getByRole("button", { name: "Gerar extrato" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Mais opções" })).toBeDisabled();
    rerender(<SplitButton menuDisabled menu={menu(() => {})}>Gerar extrato</SplitButton>);
    expect(screen.getByRole("button", { name: "Gerar extrato" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Mais opções" })).toBeDisabled();
  });

  it("passes data attributes to each button and a custom menu label", () => {
    render(
      <SplitButton menuLabel="Outros extratos" buttonProps={{ "data-cy": "principal" }} menuButtonProps={{ "data-cy": "menu" }} menu={menu(() => {})}>
        Gerar extrato
      </SplitButton>,
    );
    expect(screen.getByRole("button", { name: "Gerar extrato" })).toHaveAttribute("data-cy", "principal");
    expect(screen.getByRole("button", { name: "Outros extratos" })).toHaveAttribute("data-cy", "menu");
  });
});
