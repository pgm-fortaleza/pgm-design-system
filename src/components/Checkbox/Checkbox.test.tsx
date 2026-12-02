import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import { Radio, RadioGroup } from "../RadioGroup";
import { Switch } from "../Switch";
import { Checkbox } from "./Checkbox";

describe("Checkbox", () => {
  it("toggles by clicking the label", async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Processo sigiloso" />);
    const box = screen.getByRole("checkbox", { name: "Processo sigiloso" });
    await user.click(screen.getByText("Processo sigiloso"));
    expect(box).toBeChecked();
  });

  it("sets the indeterminate state", () => {
    const { rerender } = render(<Checkbox label="Selecionar todos" indeterminate readOnly />);
    expect(screen.getByRole("checkbox")).toHaveProperty("indeterminate", true);
    rerender(<Checkbox label="Selecionar todos" readOnly />);
    expect(screen.getByRole("checkbox")).toHaveProperty("indeterminate", false);
  });

  it("marks errors and disabled state", () => {
    render(<Checkbox label="Aceito os termos" error disabled />);
    const box = screen.getByRole("checkbox", { name: "Aceito os termos" });
    expect(box).toHaveAttribute("aria-invalid", "true");
    expect(box).toBeDisabled();
  });
});

describe("RadioGroup", () => {
  const options = [
    { value: "pf", label: "Pessoa física" },
    { value: "pj", label: "Pessoa jurídica" },
    { value: "orgao", label: "Órgão público", disabled: true },
  ];

  it("groups the options under a legend", () => {
    render(<RadioGroup label="Tipo de parte" name="tipo" options={options} defaultValue="pf" supportingText="Como consta no cadastro" />);
    const group = screen.getByRole("group", { name: "Tipo de parte" });
    expect(group).toHaveAccessibleDescription("Como consta no cadastro");
    expect(screen.getByRole("radio", { name: "Pessoa física" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Órgão público" })).toBeDisabled();
  });

  it("reports the chosen value", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<RadioGroup label="Tipo de parte" name="tipo" options={options} onValueChange={onValueChange} />);
    await user.click(screen.getByRole("radio", { name: "Pessoa jurídica" }));
    expect(onValueChange).toHaveBeenCalledWith("pj");
  });

  it("follows a controlled value", () => {
    const { rerender } = render(<RadioGroup label="Tipo" name="tipo" options={options} value="pf" onValueChange={() => {}} />);
    rerender(<RadioGroup label="Tipo" name="tipo" options={options} value="pj" onValueChange={() => {}} />);
    expect(screen.getByRole("radio", { name: "Pessoa jurídica" })).toBeChecked();
  });

  it("shows the error message", () => {
    render(<RadioGroup label="Tipo" name="tipo" options={options} error="Escolha o tipo" />);
    expect(screen.getByRole("group", { name: "Tipo" })).toHaveAccessibleDescription("Escolha o tipo");
  });

  it("renders a standalone radio", () => {
    render(<Radio name="x" value="a" label="Opção A" />);
    expect(screen.getByRole("radio", { name: "Opção A" })).toBeInTheDocument();
  });
});

describe("Switch", () => {
  it("exposes the switch role and toggles", async () => {
    const user = userEvent.setup();
    render(<Switch label="Receber avisos por e-mail" icons />);
    const toggle = screen.getByRole("switch", { name: "Receber avisos por e-mail" });
    expect(toggle).not.toBeChecked();
    await user.click(toggle);
    expect(toggle).toBeChecked();
  });

  it("toggles with the keyboard", async () => {
    const user = userEvent.setup();
    render(<Switch label="Modo escuro" />);
    await user.tab();
    await user.keyboard(" ");
    expect(screen.getByRole("switch", { name: "Modo escuro" })).toBeChecked();
  });
});

describe("selection controls with react-hook-form", () => {
  it("registers checkbox, radio group and switch", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    function Form() {
      const { register, handleSubmit } = useForm({ defaultValues: { sigiloso: false, tipo: "pf", avisos: true } });
      return (
        <form onSubmit={handleSubmit(onSubmit)}>
          <Checkbox label="Sigiloso" {...register("sigiloso")} />
          <RadioGroup
            label="Tipo"
            options={[
              { value: "pf", label: "Física" },
              { value: "pj", label: "Jurídica" },
            ]}
            {...register("tipo")}
          />
          <Switch label="Avisos" {...register("avisos")} />
          <button type="submit">Salvar</button>
        </form>
      );
    }
    render(<Form />);
    expect(screen.getByRole("radio", { name: "Física" })).toBeChecked();
    expect(screen.getByRole("switch", { name: "Avisos" })).toBeChecked();
    await user.click(screen.getByRole("checkbox", { name: "Sigiloso" }));
    await user.click(screen.getByRole("radio", { name: "Jurídica" }));
    await user.click(screen.getByRole("switch", { name: "Avisos" }));
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    expect(onSubmit).toHaveBeenCalledWith({ sigiloso: true, tipo: "pj", avisos: false }, expect.anything());
  });
});
