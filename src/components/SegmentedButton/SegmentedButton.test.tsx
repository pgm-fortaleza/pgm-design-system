import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { SegmentedButton } from "./SegmentedButton";

const scopes = [
  { value: "caixa", label: "Minha caixa" },
  { value: "area", label: "Minha área" },
  { value: "pgm", label: "Toda a PGM", disabled: true },
];

function Scope() {
  const [value, setValue] = useState<string>("caixa");
  return <SegmentedButton label="Escopo" options={scopes} value={value} onChange={setValue} />;
}

function Days() {
  const [value, setValue] = useState<string[]>(["seg"]);
  return (
    <SegmentedButton
      multiple
      label="Dias"
      options={[
        { value: "seg", label: "Seg" },
        { value: "ter", label: "Ter" },
        { value: "qua", label: "Qua" },
      ]}
      value={value}
      onChange={setValue}
    />
  );
}

describe("SegmentedButton", () => {
  it("works as a radio group for single selection", async () => {
    const user = userEvent.setup();
    render(<Scope />);
    expect(screen.getByRole("radiogroup", { name: "Escopo" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /Minha caixa/ })).toHaveAttribute("aria-checked", "true");
    await user.click(screen.getByRole("radio", { name: /Minha área/ }));
    expect(screen.getByRole("radio", { name: /Minha área/ })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: /Minha caixa/ })).toHaveAttribute("aria-checked", "false");
  });

  it("shows a check on the selected segment", () => {
    render(<Scope />);
    expect(screen.getByRole("radio", { name: /Minha caixa/ })).toHaveTextContent("check");
  });

  it("moves the selection with arrows and skips disabled options", async () => {
    const user = userEvent.setup();
    render(<Scope />);
    await user.tab();
    expect(screen.getByRole("radio", { name: /Minha caixa/ })).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: /Minha área/ })).toHaveAttribute("aria-checked", "true");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: /Minha caixa/ })).toHaveAttribute("aria-checked", "true");
  });

  it("does not select disabled options", async () => {
    const user = userEvent.setup();
    render(<Scope />);
    await user.click(screen.getByRole("radio", { name: "Toda a PGM" }));
    expect(screen.getByRole("radio", { name: "Toda a PGM" })).toHaveAttribute("aria-checked", "false");
  });

  it("toggles each option for multiple selection, keeping the option order", async () => {
    const user = userEvent.setup();
    render(<Days />);
    expect(screen.getByRole("group", { name: "Dias" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Qua" }));
    await user.click(screen.getByRole("button", { name: "Ter" }));
    expect(screen.getByRole("button", { name: /Ter/ })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: /Seg/ }));
    expect(screen.getByRole("button", { name: "Seg" })).toHaveAttribute("aria-pressed", "false");
  });
});
