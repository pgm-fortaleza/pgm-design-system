import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { fn } from "storybook/test";
import { FormGrid, FormGridItem } from "../FormGrid";
import { RangeField, type NumberRange, type RangeFieldProps } from "./RangeField";

type Args = Omit<RangeFieldProps, "value" | "min" | "max" | "error"> & {
  inicial: string;
  final: string;
  minimo: string;
  maximo: string;
  erro: string;
};

const number = (text: string) => (text.trim() === "" ? null : Number(text));

const meta: Meta<Args> = {
  title: "Componentes/RangeField",
  component: RangeField as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Par de campos “de / até” para intervalos de valores, como “Valores de R$ 0,00 até R$ 0,00” nos filtros de relatórios. Fica num `<fieldset>` com o `label` como legenda (só para leitores de tela); os campos mostram `fromLabel` (padrão “<label> de”) e `toLabel` (padrão “até”). `format` define a máscara: `currency` (R$ com centavos), `number` (decimais com vírgula) ou `integer`. O valor é `{ from, to }` em número, ou `null` quando vazio. Início maior que o fim, ou fora de `min`/`max`, marca os dois campos com erro. O `ref` vai para o primeiro campo; `fromInputProps` e `toInputProps` levam atributos para cada campo, como `data-cy`.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Nome do intervalo (legenda do grupo)" },
    format: { control: "inline-radio", options: ["currency", "number", "integer"], description: "Máscara dos dois campos" },
    decimals: { control: { type: "number", min: 0, max: 4 }, description: "Casas decimais no formato `number`" },
    fromLabel: { control: "text", description: "Rótulo do primeiro campo" },
    toLabel: { control: "text", description: "Rótulo do segundo campo" },
    inicial: { name: "valor inicial", control: "text", description: "`value.from` (número; vazio = null)" },
    final: { name: "valor final", control: "text", description: "`value.to` (número; vazio = null)" },
    minimo: { name: "min", control: "text", description: "Menor valor aceito" },
    maximo: { name: "max", control: "text", description: "Maior valor aceito" },
    erro: { name: "error", control: "text", description: "Mensagem de erro vinda do formulário" },
    supportingText: { control: "text", description: "Texto de apoio abaixo dos dois campos" },
    invalidText: { control: "text", description: "Mensagem quando o início é maior que o fim" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    density: { control: "inline-radio", options: [0, -1, -2] },
    onChange: { control: false },
    fromInputProps: { control: false },
    toInputProps: { control: false },
  },
  args: {
    label: "Valores",
    format: "currency",
    decimals: 2,
    inicial: "",
    final: "",
    minimo: "",
    maximo: "",
    erro: "",
    supportingText: "",
    invalidText: "O valor inicial é maior que o final",
    required: false,
    disabled: false,
    density: 0,
    onChange: fn(),
  },
  decorators: [(Story) => <div style={{ maxWidth: 520 }}>{Story()}</div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: function Render({ inicial, final, minimo, maximo, erro, onChange, fromLabel, toLabel, ...args }) {
    const [value, setValue] = useState<NumberRange>({ from: number(inicial), to: number(final) });
    useEffect(() => setValue({ from: number(inicial), to: number(final) }), [inicial, final]);
    return (
      <div style={{ display: "grid", gap: 8 }}>
        <RangeField
          {...args}
          fromLabel={fromLabel || undefined}
          toLabel={toLabel || undefined}
          min={number(minimo) ?? undefined}
          max={number(maximo) ?? undefined}
          error={erro || undefined}
          supportingText={args.supportingText || undefined}
          value={value}
          onChange={(next) => {
            setValue(next);
            onChange(next);
          }}
        />
        <span className="pgm-body-small">Valor: {JSON.stringify(value)}</span>
      </div>
    );
  },
};

export const NoFiltro: Story = {
  name: "No filtro de relatório",
  parameters: {
    docs: {
      description: {
        story: "Dentro de um `FormGrid`, o intervalo ocupa duas colunas e cada campo divide o espaço; em telas estreitas, os campos empilham.",
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 960 }}>{Story()}</div>],
  render: function Render() {
    const [valores, setValores] = useState<NumberRange>({ from: 1000, to: null });
    const [parcelas, setParcelas] = useState<NumberRange>({ from: null, to: null });
    return (
      <FormGrid>
        <FormGridItem span={6}>
          <RangeField label="Valores" format="currency" value={valores} onChange={setValores} fromInputProps={{ "data-cy": "valor-de" }} toInputProps={{ "data-cy": "valor-ate" }} />
        </FormGridItem>
        <FormGridItem span={6}>
          <RangeField label="Parcelas" format="integer" value={parcelas} onChange={setParcelas} min={1} max={120} />
        </FormGridItem>
      </FormGrid>
    );
  },
};

export const Invertido: Story = {
  name: "Início maior que o fim",
  render: function Render() {
    const [value, setValue] = useState<NumberRange>({ from: 5000, to: 1200.5 });
    return <RangeField label="Valores" format="currency" value={value} onChange={setValue} />;
  },
};
