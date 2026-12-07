import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { useRef, useState } from "react";
import { Menu, MenuItem } from "../Menu";
import { Chip } from "./Chip";

const meta: Meta<typeof Chip> = {
  title: "Componentes/Chip",
  component: Chip,
  parameters: {
    docs: {
      description: {
        component:
          "Chips do MD3. `assist` dispara uma ação (com ícone); `filter` liga e desliga um filtro (`aria-pressed`, check quando selecionado) ou, com `menu`, abre um `Menu` de opções; `input` representa um valor digitado ou escolhido, com botão de remover (Backspace e Delete também removem); `suggestion` oferece um texto pronto. `elevated` troca a borda por sombra. Variáveis: `--pgm-chip-container-color`, `--pgm-chip-label-color`, `--pgm-chip-outline-color`, `--pgm-chip-selected-container-color`, `--pgm-chip-selected-label-color`, `--pgm-chip-shape` e `--pgm-chip-icon-size`. `color` (1 a 9) usa as cores categóricas, para marcadores e lotes.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["assist", "filter", "input", "suggestion"] },
    children: { control: "text" },
    icon: { control: "select", options: [undefined, "event", "gavel", "person", "attach_file", "filter_list"], description: "Nome do símbolo à esquerda" },
    selected: { control: "select", options: [undefined, false, true], description: "Só para `filter`" },
    elevated: { control: "boolean" },
    menu: { control: "boolean", description: "Seta de menu à direita (filtro que abre opções)" },
    removeLabel: { control: "text", description: "Rótulo do botão de remover (`input`)" },
    color: { control: "select", options: [undefined, 1, 2, 3, 4, 5, 6, 7, 8, 9], description: "Cor categórica (1 a 9): ponto da cor e, selecionado ou `input`, fundo do container" },
    disabled: { control: "boolean" },
    onClick: { control: false },
    onSelectedChange: { control: false },
    onRemove: { control: false },
  },
  args: { children: "Agendar audiência", icon: "event", variant: "assist", elevated: false, menu: false, disabled: false, removeLabel: "Remover", onClick: fn(), onSelectedChange: fn(), onRemove: fn() },
};

export default meta;

type Story = StoryObj<typeof Chip>;

export const Playground: Story = {};

export const Assistencia: Story = {
  name: "Assistência",
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Chip icon="event">Agendar audiência</Chip>
      <Chip icon="picture_as_pdf">Abrir pasta digital</Chip>
      <Chip icon="share" elevated>
        Compartilhar
      </Chip>
      <Chip icon="lock" disabled>
        Sigiloso
      </Chip>
    </div>
  ),
};

function Filters() {
  const [selected, setSelected] = useState<string[]>(["prazo"]);
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [flow, setFlow] = useState<string | null>(null);
  const toggle = (value: string) => (on: boolean) => setSelected((current) => (on ? [...current, value] : current.filter((item) => item !== value)));
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, minHeight: 240 }}>
      <Chip variant="filter" selected={selected.includes("prazo")} onSelectedChange={toggle("prazo")}>
        Prazo nesta semana
      </Chip>
      <Chip variant="filter" selected={selected.includes("urgente")} onSelectedChange={toggle("urgente")}>
        Urgentes
      </Chip>
      <Chip ref={anchor} variant="filter" menu selected={flow !== null} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {flow ? `Fluxo: ${flow}` : "Fluxo"}
      </Chip>
      <Menu open={open} onClose={() => setOpen(false)} anchor={anchor} label="Fluxo">
        {["Judicial", "Administrativo", "Execução fiscal"].map((item) => (
          <MenuItem key={item} type="radio" checked={flow === item} onSelect={() => setFlow(item)}>
            {item}
          </MenuItem>
        ))}
        <MenuItem type="radio" checked={flow === null} onSelect={() => setFlow(null)}>
          Todos os fluxos
        </MenuItem>
      </Menu>
    </div>
  );
}

export const Filtro: Story = {
  render: () => <Filters />,
};

function Inputs() {
  const [values, setValues] = useState(["Execução fiscal", "IPTU", "Maria Fictícia da Silva"]);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {values.map((value) => (
        <Chip key={value} variant="input" onRemove={() => setValues((current) => current.filter((item) => item !== value))}>
          {value}
        </Chip>
      ))}
      {values.length === 0 && <span className="pgm-body-medium">Todos removidos.</span>}
    </div>
  );
}

export const Entrada: Story = {
  render: () => <Inputs />,
};

export const Sugestao: Story = {
  name: "Sugestão",
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Chip variant="suggestion">Junte-se aos autos</Chip>
      <Chip variant="suggestion">Intime-se a parte</Chip>
      <Chip variant="suggestion">Arquive-se</Chip>
    </div>
  ),
};

export const CorCategorica: Story = {
  name: "Cor categórica",
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [selected, setSelected] = useState<number[]>([1, 3]);
    const marcadores = ["Urgente", "Aguardando parte", "Revisar cálculo", "Audiência marcada", "Sigiloso", "Prioridade legal", "Reunião", "Arquivo", "Outros"];
    return (
      <div style={{ display: "grid", gap: 16 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {marcadores.map((nome, index) => {
            const color = (index + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
            const on = selected.includes(color);
            return (
              <Chip key={nome} variant="filter" color={color} selected={on} onSelectedChange={(next) => setSelected((list) => (next ? [...list, color] : list.filter((n) => n !== color)))}>
                {nome}
              </Chip>
            );
          })}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <Chip variant="input" color={2} onRemove={() => {}}>Lote 2025.014</Chip>
          <Chip variant="input" color={5} onRemove={() => {}}>Lote 2025.015</Chip>
          <Chip variant="assist" color={8}>Arquivo</Chip>
        </div>
      </div>
    );
  },
};
