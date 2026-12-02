import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import { TextField, type TextFieldControlProps } from "./TextField";

describe("TextField", () => {
  it("links the label, supporting text and input", () => {
    render(<TextField label="Nome" supportingText="Como está no documento" />);
    const input = screen.getByRole("textbox", { name: "Nome" });
    expect(input).toHaveAccessibleDescription("Como está no documento");
  });

  it("marks required fields with the native attribute and a hidden asterisk", () => {
    const { container } = render(<TextField label="CPF" required />);
    expect(screen.getByRole("textbox", { name: "CPF" })).toBeRequired();
    expect(container.querySelector("label [aria-hidden='true']")).toHaveTextContent("*");
  });

  it("shows the error message instead of the supporting text", () => {
    render(<TextField label="E-mail" supportingText="Usado para avisos" error="Informe um e-mail válido" />);
    const input = screen.getByRole("textbox", { name: "E-mail" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Informe um e-mail válido");
    expect(screen.queryByText("Usado para avisos")).not.toBeInTheDocument();
  });

  it("counts characters up to maxLength", async () => {
    const user = userEvent.setup();
    render(<TextField label="Assunto" maxLength={20} />);
    expect(screen.getByText("0/20")).toBeInTheDocument();
    await user.type(screen.getByRole("textbox", { name: "Assunto" }), "Execução");
    expect(screen.getByText("8/20")).toBeInTheDocument();
  });

  it("calls onChange and works uncontrolled", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TextField label="Número" defaultValue="12" onChange={onChange} />);
    const input = screen.getByRole("textbox", { name: "Número" });
    await user.type(input, "3");
    expect(input).toHaveValue("123");
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("renders a textarea when multiline", () => {
    render(<TextField label="Observações" multiline rows={4} />);
    const textarea = screen.getByRole("textbox", { name: "Observações" });
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea).toHaveAttribute("rows", "4");
  });

  it("hands the control props to renderInput for masks", async () => {
    const user = userEvent.setup();
    const Masked = (props: TextFieldControlProps) => (
      <input {...props} data-masked="true" onChange={(event) => props.onChange(event)} />
    );
    render(<TextField label="CEP" maxLength={9} renderInput={(props) => <Masked {...props} />} />);
    const input = screen.getByRole("textbox", { name: "CEP" });
    expect(input).toHaveAttribute("data-masked", "true");
    await user.type(input, "60000");
    expect(screen.getByText("5/9")).toBeInTheDocument();
  });

  it("disables the input", () => {
    render(<TextField label="Matrícula" disabled />);
    expect(screen.getByRole("textbox", { name: "Matrícula" })).toBeDisabled();
  });

  it("works with react-hook-form register", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    function Form() {
      const { register, handleSubmit, formState } = useForm({ defaultValues: { nome: "Maria", obs: "" } });
      return (
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField label="Nome" {...register("nome", { required: "Obrigatório" })} error={formState.errors.nome?.message} />
          <TextField label="Observações" multiline {...register("obs")} />
          <button type="submit">Salvar</button>
        </form>
      );
    }
    render(<Form />);
    const nome = screen.getByRole("textbox", { name: "Nome" });
    expect(nome).toHaveValue("Maria");
    await user.clear(nome);
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    expect(await screen.findByText("Obrigatório")).toBeInTheDocument();
    await user.type(nome, "Ana");
    await user.type(screen.getByRole("textbox", { name: "Observações" }), "Sem pendências");
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    expect(onSubmit).toHaveBeenCalledWith({ nome: "Ana", obs: "Sem pendências" }, expect.anything());
  });
});
