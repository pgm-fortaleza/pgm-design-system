import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { useState } from "react";
import { SegmentedButton } from "./SegmentedButton";

const meta: Meta<typeof SegmentedButton> = {
  title: "Componentes/SegmentedButton",
  component: SegmentedButton,
  parameters: {
    docs: {
      description: {
        component:
          "Botões segmentados do MD3, de 2 a 5 opções. Seleção única funciona como grupo de rádio (setas trocam a opção); `multiple` deixa marcar várias (`aria-pressed`). A opção escolhida mostra o check no lugar do ícone. `density` (0, -1, -2) reduz a altura. Variáveis: `--pgm-segmented-button-selected-container-color`, `--pgm-segmented-button-selected-label-color` e `--pgm-segmented-button-outline-color`.",
      },
    },
  },
  argTypes: {
    multiple: { control: "boolean", description: "Permite marcar vários" },
    label: { control: "text", description: "Nome acessível do grupo" },
    options: { control: "object", description: "`value`, `label`, `icon` e `disabled` de cada segmento" },
    density: { control: "inline-radio", options: [0, -1, -2] },
    disabled: { control: "boolean" },
    value: { control: false },
    onChange: { control: false },
  },
  args: {
    multiple: false,
    label: "Escopo do painel",
    density: 0,
    disabled: false,
    onChange: fn(),
    options: [
      { value: "caixa", label: "Minha caixa" },
      { value: "area", label: "Minha área" },
      { value: "pgm", label: "Toda a PGM", icon: "public" },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof SegmentedButton>;

export const Playground: Story = {
  render: function Render(args) {
    const [single, setSingle] = useState<string | null>(args.options[0]?.value ?? null);
    const [many, setMany] = useState<string[]>([]);
    const { multiple, onChange, value: _value, ...rest } = args;
    return multiple ? (
      <SegmentedButton
        {...rest}
        key="multiple"
        multiple
        value={many}
        onChange={(value) => {
          (onChange as (value: string[]) => void)(value);
          setMany(value);
        }}
      />
    ) : (
      <SegmentedButton
        {...rest}
        key="single"
        value={single}
        onChange={(value) => {
          (onChange as (value: string) => void)(value);
          setSingle(value);
        }}
      />
    );
  },
};

function Scope({ density }: { density?: 0 | -1 | -2 }) {
  const [value, setValue] = useState<string>("caixa");
  return (
    <SegmentedButton
      label="Escopo do painel"
      density={density}
      value={value}
      onChange={setValue}
      options={[
        { value: "caixa", label: "Minha caixa" },
        { value: "area", label: "Minha área" },
        { value: "pgm", label: "Toda a PGM" },
      ]}
    />
  );
}

export const SelecaoUnica: Story = {
  name: "Seleção única",
  render: () => <Scope />,
};

export const Densidade: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
      <Scope density={0} />
      <Scope density={-1} />
      <Scope density={-2} />
    </div>
  ),
};

function Distribution() {
  const [value, setValue] = useState<string>("automatica");
  return (
    <SegmentedButton
      label="Distribuição"
      value={value}
      onChange={setValue}
      options={[
        { value: "automatica", label: "Automática", icon: "autorenew" },
        { value: "manual", label: "Manual", icon: "back_hand" },
      ]}
    />
  );
}

export const ComIcone: Story = {
  name: "Com ícone",
  render: () => <Distribution />,
};

function Days() {
  const [value, setValue] = useState<string[]>(["seg", "qua"]);
  return (
    <SegmentedButton
      multiple
      label="Dias da audiência"
      value={value}
      onChange={setValue}
      options={["seg", "ter", "qua", "qui", "sex"].map((day) => ({ value: day, label: day[0].toUpperCase() + day.slice(1) }))}
    />
  );
}

export const SelecaoMultipla: Story = {
  name: "Seleção múltipla",
  render: () => <Days />,
};

function View() {
  const [value, setValue] = useState<string>("lista");
  return (
    <SegmentedButton
      label="Visualização"
      value={value}
      onChange={setValue}
      options={[
        { value: "lista", icon: "view_list", ariaLabel: "Lista" },
        { value: "grade", icon: "grid_view", ariaLabel: "Grade" },
        { value: "calendario", icon: "calendar_month", ariaLabel: "Calendário", disabled: true },
      ]}
    />
  );
}

export const SoIcones: Story = {
  name: "Só ícones e opção desabilitada",
  render: () => <View />,
};
