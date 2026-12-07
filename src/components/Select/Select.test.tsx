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

function Creatable(props: { onCreate(text: string): Flow | Promise<Flow> | void; multiple?: boolean }) {
  const [options, setOptions] = useState<Flow[]>(flows);
  const [value, setValue] = useState<Flow | null>(null);
  return (
    <Select
      label="Marcador"
      creatable
      options={options}
      {...byFlow}
      value={value}
      onChange={setValue}
      onCreateOption={(text) => {
        const created = props.onCreate(text);
        const add = (flow: Flow | void) => {
          if (flow) setOptions((current) => [...current, flow]);
          return flow;
        };
        return created instanceof Promise ? created.then(add) : add(created);
      }}
    />
  );
}

describe("Select creatable", () => {
  it("offers to create a missing option and selects what onCreateOption returns", async () => {
    const user = userEvent.setup();
    const onCreate = vi.fn((nome: string) => ({ id: 9, nome }));
    render(<Creatable onCreate={onCreate} />);
    const combo = screen.getByRole("combobox", { name: "Marcador" });
    await user.type(combo, "Sigiloso");
    const create = screen.getByRole("option", { name: 'Criar "Sigiloso"' });
    expect(create).toBeInTheDocument();
    await user.keyboard("{Enter}");
    expect(onCreate).toHaveBeenCalledWith("Sigiloso");
    expect(combo).toHaveValue("Sigiloso");
    expect(combo).toHaveAttribute("aria-expanded", "false");
  });

  it("hides the create option when the text matches an option, ignoring case and accents", async () => {
    const user = userEvent.setup();
    render(<Creatable onCreate={() => undefined} />);
    await user.type(screen.getByRole("combobox", { name: "Marcador" }), "execucao fiscal");
    expect(screen.queryByRole("option", { name: /Criar/ })).toBeNull();
    expect(screen.getByRole("option", { name: "Execução fiscal" })).toBeInTheDocument();
  });

  it("waits for an async creation", async () => {
    const user = userEvent.setup();
    let resolve: (flow: Flow) => void = () => {};
    const onCreate = vi.fn(() => new Promise<Flow>((done) => (resolve = done)));
    render(<Creatable onCreate={onCreate} />);
    const combo = screen.getByRole("combobox", { name: "Marcador" });
    await user.type(combo, "Recurso");
    await user.click(screen.getByRole("option", { name: 'Criar "Recurso"' }));
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
    await act(async () => resolve({ id: 10, nome: "Recurso" }));
    expect(combo).toHaveValue("Recurso");
  });
});

function WithActions(props: { onEdit(flow: Flow): void; onDelete(flow: Flow): void }) {
  const [value, setValue] = useState<Flow | null>(null);
  return (
    <Select
      label="Modelo"
      options={flows}
      {...byFlow}
      value={value}
      onChange={setValue}
      optionActions={(flow) =>
        flow.id === 2
          ? [
              { label: "Editar", icon: "edit", onSelect: props.onEdit },
              { label: "Excluir", icon: "delete", destructive: true, onSelect: props.onDelete },
            ]
          : []
      }
    />
  );
}

describe("Select optionActions", () => {
  it("opens the actions of the active option with ArrowRight and runs one", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(<WithActions onEdit={() => {}} onDelete={onDelete} />);
    const combo = screen.getByRole("combobox", { name: "Modelo" });
    await user.click(combo);
    await user.keyboard("{ArrowDown}");
    const option = screen.getByRole("option", { name: "Administrativo" });
    expect(combo).toHaveAttribute("aria-activedescendant", option.id);
    expect(option).toHaveAccessibleDescription("Seta para a direita abre as ações da opção");
    await user.keyboard("{ArrowRight}");
    const menu = screen.getByRole("menu", { name: "Ações de Administrativo" });
    expect(within(menu).getByRole("menuitem", { name: "Editar" })).toHaveFocus();
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onDelete).toHaveBeenCalledWith(flows[1]);
    expect(screen.queryByRole("menu")).toBeNull();
    expect(combo).toHaveAttribute("aria-expanded", "false");
    expect(combo).toHaveFocus();
  });

  it("goes back to the list with ArrowLeft or Escape", async () => {
    const user = userEvent.setup();
    render(<WithActions onEdit={() => {}} onDelete={() => {}} />);
    const combo = screen.getByRole("combobox", { name: "Modelo" });
    await user.click(combo);
    await user.keyboard("{ArrowDown}{ArrowRight}");
    expect(screen.getByRole("menu")).toBeInTheDocument();
    await user.keyboard("{ArrowLeft}");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(combo).toHaveAttribute("aria-expanded", "true");
    expect(combo).toHaveFocus();
    await user.keyboard("{ArrowRight}{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(combo).toHaveAttribute("aria-expanded", "true");
  });

  it("opens the actions by clicking the trigger without choosing the option", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    render(<WithActions onEdit={onEdit} onDelete={() => {}} />);
    const combo = screen.getByRole("combobox", { name: "Modelo" });
    await user.click(combo);
    const option = screen.getByRole("option", { name: "Administrativo" });
    await user.click(option.querySelector<HTMLElement>("[title]")!);
    await user.click(screen.getByRole("menuitem", { name: "Editar" }));
    expect(onEdit).toHaveBeenCalledWith(flows[1]);
    expect(combo).toHaveTextContent("");
  });

  it("does not show the trigger for options without actions", async () => {
    const user = userEvent.setup();
    render(<WithActions onEdit={() => {}} onDelete={() => {}} />);
    await user.click(screen.getByRole("combobox", { name: "Modelo" }));
    expect(screen.getByRole("option", { name: "Judicial" }).querySelector("[title]")).toBeNull();
    expect(screen.getByRole("option", { name: "Judicial" })).not.toHaveAttribute("aria-describedby");
  });
});
