import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { RangeField, type NumberRange, type RangeFieldProps } from "./RangeField";

function Controlled(props: Partial<RangeFieldProps> & { initial?: NumberRange; spy?(value: NumberRange): void }) {
  const { initial = { from: null, to: null }, spy, ...rest } = props;
  const [value, setValue] = useState<NumberRange>(initial);
  return (
    <RangeField
      label="Valores"
      {...rest}
      value={value}
      onChange={(next) => {
        setValue(next);
        spy?.(next);
      }}
    />
  );
}

describe("RangeField", () => {
  it("groups the two fields under the label", () => {
    render(<Controlled />);
    expect(screen.getByRole("group", { name: "Valores" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Valores de" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "até" })).toBeInTheDocument();
  });

  it("masks currency as cents and emits numbers", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled format="currency" spy={spy} />);
    const from = screen.getByRole("textbox", { name: "Valores de" });
    await user.type(from, "123456");
    expect(from).toHaveValue("1.234,56");
    expect(spy).toHaveBeenLastCalledWith({ from: 1234.56, to: null });
    await user.type(screen.getByRole("textbox", { name: "até" }), "500000");
    expect(spy).toHaveBeenLastCalledWith({ from: 1234.56, to: 5000 });
  });

  it("accepts decimals with comma in the number format and formats on blur", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled format="number" decimals={1} spy={spy} />);
    const from = screen.getByRole("textbox", { name: "Valores de" });
    await user.type(from, "1500,75");
    expect(from).toHaveValue("1.500,7");
    expect(spy).toHaveBeenLastCalledWith({ from: 1500.7, to: null });
    await user.tab();
    expect(from).toHaveValue("1.500,7");
  });

  it("keeps integers whole", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Controlled format="integer" spy={spy} />);
    await user.type(screen.getByRole("textbox", { name: "Valores de" }), "12,5");
    expect(spy).toHaveBeenLastCalledWith({ from: 125, to: null });
  });

  it("flags a start greater than the end", () => {
    render(<Controlled initial={{ from: 5000, to: 1200 }} format="currency" />);
    const group = screen.getByRole("group", { name: "Valores" });
    expect(group).toHaveAccessibleDescription("O valor inicial é maior que o final");
    expect(screen.getByRole("textbox", { name: "Valores de" })).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("textbox", { name: "até" })).toHaveAttribute("aria-invalid", "true");
  });

  it("flags values outside min and max", () => {
    render(<Controlled initial={{ from: 0, to: 10 }} format="integer" min={1} max={120} />);
    expect(screen.getByRole("group", { name: "Valores" })).toHaveAccessibleDescription("Use valores entre 1 e 120");
  });

  it("shows external errors and supporting text", () => {
    const { rerender } = render(<RangeField label="Valores" value={{ from: null, to: null }} onChange={() => {}} supportingText="Em reais" />);
    expect(screen.getByRole("group", { name: "Valores" })).toHaveAccessibleDescription("Em reais");
    rerender(<RangeField label="Valores" value={{ from: null, to: null }} onChange={() => {}} error="Informe o intervalo" />);
    expect(screen.getByRole("group", { name: "Valores" })).toHaveAccessibleDescription("Informe o intervalo");
  });

  it("follows value changes from outside and passes attributes to each field", () => {
    const { rerender } = render(
      <RangeField label="Valores" format="currency" value={{ from: 10, to: null }} onChange={() => {}} fromInputProps={{ "data-cy": "de" }} toInputProps={{ "data-cy": "ate" }} />,
    );
    expect(screen.getByRole("textbox", { name: "Valores de" })).toHaveAttribute("data-cy", "de");
    expect(screen.getByRole("textbox", { name: "até" })).toHaveAttribute("data-cy", "ate");
    rerender(<RangeField label="Valores" format="currency" value={{ from: 2500.5, to: 9000 }} onChange={() => {}} />);
    expect(screen.getByRole("textbox", { name: "Valores de" })).toHaveValue("2.500,50");
    expect(screen.getByRole("textbox", { name: "até" })).toHaveValue("9.000,00");
  });
});
