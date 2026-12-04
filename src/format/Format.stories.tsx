import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { TextField } from "../components/TextField";
import * as format from ".";

type FormatterName =
  | "formatCurrency"
  | "maskCurrency"
  | "parseCurrency"
  | "formatNumber"
  | "formatPercent"
  | "formatCompact"
  | "formatDate"
  | "formatTime"
  | "formatMonthYear"
  | "maskDate"
  | "maskDateTime"
  | "parseDate"
  | "toIsoDate"
  | "formatCpf"
  | "formatCnpj"
  | "formatCpfCnpj"
  | "isValidCpf"
  | "isValidCnpj"
  | "isValidCpfCnpj"
  | "formatPhone"
  | "formatCep";

const EXAMPLES: Record<FormatterName, string> = {
  formatCurrency: "1234567.8",
  maskCurrency: "123456",
  parseCurrency: "R$ 1.234,56",
  formatNumber: "1234.567",
  formatPercent: "12.5",
  formatCompact: "3400000",
  formatDate: "2026-12-04T14:30:00",
  formatTime: "2026-12-04T14:30:00",
  formatMonthYear: "2026-12-04",
  maskDate: "04122026",
  maskDateTime: "041220261430",
  parseDate: "31/02/2026",
  toIsoDate: "04/12/2026",
  formatCpf: "52998224725",
  formatCnpj: "12abc34501de35",
  formatCpfCnpj: "11222333000181",
  isValidCpf: "529.982.247-25",
  isValidCnpj: "12.ABC.345/01DE-35",
  isValidCpfCnpj: "11.222.333/0001-80",
  formatPhone: "85991234567",
  formatCep: "60060390",
};

interface PlaygroundProps {
  formatter: FormatterName;
  input: string;
  withTime: boolean;
  fallback: string;
  maximumFractionDigits: number;
}

function show(value: unknown) {
  if (value instanceof Date) return value.toString();
  if (value === null) return "null";
  if (typeof value === "string") return `"${value}"`;
  return String(value);
}

function run({ formatter, input, withTime, fallback, maximumFractionDigits }: PlaygroundProps) {
  const options = { withTime, fallback: fallback || undefined, maximumFractionDigits };
  const fn = format[formatter] as (value: string, options?: object) => unknown;
  return fn(input, options);
}

function Playground(props: PlaygroundProps) {
  const result = run(props);
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 560 }}>
      <pre style={{ margin: 0, padding: 16, borderRadius: 12, background: "var(--pgm-sys-color-surface-container)", overflowX: "auto" }}>
        {`import { ${props.formatter} } from "@pgm/design-system/format";\n\n${props.formatter}(${show(props.input)})\n// → ${show(result)}`}
      </pre>
    </div>
  );
}

const meta: Meta<typeof Playground> = {
  title: "Utilitários/Formatação",
  component: Playground,
  parameters: {
    docs: {
      description: {
        component:
          "`@pgm/design-system/format`: formatação em pt-BR sem dependências. Valor inválido ou vazio devolve `\"\"` (ou o `fallback`), nunca lança erro. Data no formato `aaaa-mm-dd` é lida como dia local, sem deslocar o fuso. CNPJ aceita o formato alfanumérico da Receita Federal. As máscaras (`mask*` e `formatCpf`, `formatCnpj`, `formatPhone`, `formatCep`) funcionam enquanto o usuário digita.",
      },
    },
  },
  argTypes: {
    formatter: { name: "função", control: "select", options: Object.keys(EXAMPLES) },
    input: { name: "entrada", control: "text" },
    withTime: { control: "boolean", description: "Só para `formatDate`" },
    fallback: { control: "text", description: "Texto para valor vazio ou inválido" },
    maximumFractionDigits: { control: { type: "number", min: 0, max: 6 }, description: "Números e dinheiro" },
  },
  args: { formatter: "formatCurrency", input: EXAMPLES.formatCurrency, withTime: false, fallback: "", maximumFractionDigits: 2 },
};

export default meta;

type Story = StoryObj<typeof Playground>;

export const Experimentar: Story = {};

export const Referencia: Story = {
  name: "Referência",
  parameters: { controls: { disable: true } },
  render: () => (
    <table style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          {["Função", "Entrada", "Saída"].map((title) => (
            <th key={title} style={{ textAlign: "start", padding: 8, borderBottom: "1px solid var(--pgm-sys-color-outline-variant)" }}>
              {title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {(Object.keys(EXAMPLES) as FormatterName[]).map((name) => (
          <tr key={name}>
            <td style={{ padding: 8 }}>
              <code>{name}</code>
            </td>
            <td style={{ padding: 8 }}>
              <code>{show(EXAMPLES[name])}</code>
            </td>
            <td style={{ padding: 8 }}>
              <code>{show(run({ formatter: name, input: EXAMPLES[name], withTime: name === "formatDate", fallback: "", maximumFractionDigits: 2 }))}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

function MaskedFields() {
  const [money, setMoney] = useState("");
  const [document, setDocument] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const documentError = document && format.normalizeDocument(document).length >= 11 && !format.isValidCpfCnpj(document);

  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 360 }}>
      <TextField label="Valor" inputMode="numeric" value={money} onChange={(event) => setMoney(format.maskCurrency(event.target.value))} />
      <TextField
        label="CPF ou CNPJ"
        value={document}
        error={documentError ? "Dígito verificador não confere" : undefined}
        onChange={(event) => setDocument(format.formatCpfCnpj(event.target.value))}
      />
      <TextField label="Telefone" inputMode="tel" value={phone} onChange={(event) => setPhone(format.formatPhone(event.target.value))} />
      <TextField label="Data" inputMode="numeric" value={date} onChange={(event) => setDate(format.maskDate(event.target.value))} />
    </div>
  );
}

export const Mascaras: Story = {
  name: "Máscaras em campos",
  parameters: { controls: { disable: true } },
  render: () => <MaskedFields />,
};
