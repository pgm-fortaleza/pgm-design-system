import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import { Select, type SelectItem } from "./Select";

interface Flow {
  id: number;
  nome: string;
  ativo?: boolean;
}

const flows: Flow[] = [
  { id: 1, nome: "Judicial" },
  { id: 2, nome: "Administrativo" },
  { id: 3, nome: "Execução fiscal" },
  { id: 4, nome: "Arquivado", ativo: false },
];

const byFlow = {
  getOptionLabel: (flow: Flow) => flow.nome,
  getOptionValue: (flow: Flow) => String(flow.id),
  isOptionDisabled: (flow: Flow) => flow.ativo === false,
};

function Single(props: { searchable?: boolean; spy?(value: Flow | null): void; clearable?: boolean; options?: SelectItem<Flow>[] }) {
  const [value, setValue] = useState<Flow | null>(null);
  return (
    <Select
      label="Fluxo"
      options={props.options ?? flows}
      {...byFlow}
      searchable={props.searchable}
      clearable={props.clearable}
      value={value}
      onChange={(next) => {
        setValue(next);
        props.spy?.(next);
      }}
    />
  );
}

function Multiple(props: { maxChips?: number; searchable?: boolean }) {
  const [value, setValue] = useState<Flow[]>([flows[0]]);
  return (
    <Select multiple label="Fluxos" options={flows} {...byFlow} value={value} onChange={setValue} maxChips={props.maxChips} searchable={props.searchable} name="fluxos" />
  );
}

describe("Select", () => {
  it("opens a listbox from a select-only combobox", async () => {
    const user = userEvent.setup();
    render(<Single />);
    const combo = screen.getByRole("combobox", { name: "Fluxo" });
    expect(combo).toHaveAttribute("aria-expanded", "false");
    await user.click(combo);
    expect(combo).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("listbox", { name: "Fluxo" })).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(4);
    expect(screen.getByRole("option", { name: "Arquivado" })).toHaveAttribute("aria-disabled", "true");
  });

  it("chooses with the keyboard and skips disabled options", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Single spy={spy} />);
    const combo = screen.getByRole("combobox", { name: "Fluxo" });
    combo.focus();
    await user.keyboard("{ArrowDown}");
    expect(combo).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "Judicial" }).id);
    await user.keyboard("{ArrowUp}");
    expect(combo).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "Execução fiscal" }).id);
    await user.keyboard("{Enter}");
    expect(spy).toHaveBeenLastCalledWith(flows[2]);
    expect(combo).toHaveTextContent("Execução fiscal");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("jumps to the option that starts with the typed letter", async () => {
    const user = userEvent.setup();
    render(<Single />);
    const combo = screen.getByRole("combobox", { name: "Fluxo" });
    combo.focus();
    await user.keyboard("e");
    expect(combo).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "Execução fiscal" }).id);
  });

  it("closes with Escape without choosing", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Single spy={spy} />);
    await user.click(screen.getByRole("combobox", { name: "Fluxo" }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(spy).not.toHaveBeenCalled();
  });

  it("filters locally when searchable", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Single searchable spy={spy} />);
    const input = screen.getByRole("combobox", { name: "Fluxo" });
    await user.type(input, "execucao");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    await user.keyboard("{Enter}");
    expect(spy).toHaveBeenLastCalledWith(flows[2]);
    expect(input).toHaveValue("Execução fiscal");
    await user.clear(input);
    await user.type(input, "xyz");
    expect(screen.getByRole("status")).toHaveTextContent("Nenhuma opção encontrada");
  });

  it("loads options from the API with debounce and ignores stale answers", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const loadOptions = vi.fn((query: string) => Promise.resolve(flows.filter((flow) => flow.nome.toLowerCase().includes(query.toLowerCase()))));
    function Async() {
      const [value, setValue] = useState<Flow | null>(null);
      return <Select label="Processo" {...byFlow} loadOptions={loadOptions} minQueryLength={2} value={value} onChange={setValue} />;
    }
    render(<Async />);
    const input = screen.getByRole("combobox", { name: "Processo" });
    await user.type(input, "j");
    expect(screen.getByRole("status")).toHaveTextContent("Digite pelo menos 2 caracteres");
    await user.type(input, "ud");
    expect(loadOptions).not.toHaveBeenCalled();
    await act(async () => {
      vi.advanceTimersByTime(300);
    });
    expect(loadOptions).toHaveBeenCalledTimes(1);
    expect(loadOptions).toHaveBeenLastCalledWith("jud");
    expect(await screen.findByRole("option", { name: "Judicial" })).toBeInTheDocument();
    vi.useRealTimers();
  });

  it("clears the value", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<Single clearable spy={spy} />);
    await user.click(screen.getByRole("combobox", { name: "Fluxo" }));
    await user.click(screen.getByRole("option", { name: "Judicial" }));
    await user.click(screen.getByRole("button", { name: "Limpar seleção" }));
    expect(spy).toHaveBeenLastCalledWith(null);
  });

  it("renders groups with labels", async () => {
    const user = userEvent.setup();
    render(
      <Single
        options={[
          { label: "Judiciais", options: [flows[0], flows[2]] },
          { label: "Internos", options: [flows[1]] },
        ]}
      />,
    );
    await user.click(screen.getByRole("combobox", { name: "Fluxo" }));
    const group = screen.getByRole("group", { name: "Judiciais" });
    expect(within(group).getAllByRole("option")).toHaveLength(2);
    expect(screen.getByRole("group", { name: "Internos" })).toBeInTheDocument();
  });

  it("selects several options, keeps the list open and shows chips", async () => {
    const user = userEvent.setup();
    const { container } = render(<Multiple />);
    await user.click(screen.getByRole("combobox", { name: "Fluxos" }));
    const listbox = screen.getByRole("listbox");
    expect(listbox).toHaveAttribute("aria-multiselectable", "true");
    expect(screen.getByRole("option", { name: "Judicial" })).toHaveAttribute("aria-selected", "true");
    await user.click(screen.getByRole("option", { name: "Administrativo" }));
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Remover Administrativo" })).toBeInTheDocument();
    expect(Array.from(container.querySelectorAll('input[type="hidden"][name="fluxos"]')).map((input) => (input as HTMLInputElement).value)).toEqual(["1", "2"]);
    await user.click(screen.getByRole("option", { name: "Judicial" }));
    expect(screen.queryByRole("button", { name: "Remover Judicial" })).not.toBeInTheDocument();
  });

  it("removes chips and limits how many are shown", async () => {
    const user = userEvent.setup();
    function Many() {
      const [value, setValue] = useState<Flow[]>(flows.slice(0, 3));
      return <Select multiple label="Fluxos" options={flows} {...byFlow} value={value} onChange={setValue} maxChips={2} />;
    }
    render(<Many />);
    expect(screen.getByText("+1")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Remover Judicial" }));
    expect(screen.queryByText("+1")).not.toBeInTheDocument();
  });

  it("removes the last chip with Backspace when searching", async () => {
    const user = userEvent.setup();
    render(<Multiple searchable />);
    const input = screen.getByRole("combobox", { name: "Fluxos" });
    await user.click(input);
    await user.keyboard("{Backspace}");
    expect(screen.queryByRole("button", { name: "Remover Judicial" })).not.toBeInTheDocument();
  });

  it("works with react-hook-form Controller", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    function Form() {
      const { control, handleSubmit } = useForm<{ fluxo: Flow | null }>({ defaultValues: { fluxo: null } });
      return (
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            control={control}
            name="fluxo"
            rules={{ required: "Escolha o fluxo" }}
            render={({ field, fieldState }) => (
              <Select label="Fluxo" options={flows} {...byFlow} value={field.value} onChange={field.onChange} onBlur={field.onBlur} ref={field.ref} error={fieldState.error?.message} />
            )}
          />
          <button type="submit">Salvar</button>
        </form>
      );
    }
    render(<Form />);
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    expect(await screen.findByText("Escolha o fluxo")).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Fluxo" })).toHaveFocus();
    await user.keyboard("{ArrowDown}{Enter}");
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    expect(onSubmit).toHaveBeenCalledWith({ fluxo: flows[0] }, expect.anything());
  });
});
