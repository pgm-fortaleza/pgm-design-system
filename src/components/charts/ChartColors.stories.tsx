import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { TextField } from "../TextField";
import {
  CATEGORICAL_COLORS,
  CHART_COLOR_FAMILIES,
  LEGACY_CATEGORICAL_VARIABLES,
  categoricalColor,
  categoricalFromLegacy,
  chartColors,
  chartTheme,
  type ChartColorFamily,
  type ChartColorVariant,
} from "./colors";

interface Args {
  quantidade: number;
  variant: ChartColorVariant;
  resolve: boolean;
  familias: ChartColorFamily[];
}

const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"];
const SERIES = [
  [18, 21, 25, 22, 27, 24],
  [16, 18, 20, 21, 22, 20],
  [8, 9, 12, 10, 11, 13],
  [5, 6, 4, 7, 6, 8],
  [3, 4, 5, 4, 3, 5],
  [12, 10, 9, 11, 14, 13],
  [7, 8, 6, 9, 10, 8],
  [4, 3, 5, 6, 4, 3],
  [2, 3, 2, 4, 3, 2],
];
const NOMES = ["IPTU", "ISS", "Taxas", "Multas", "ITBI", "Contribuição", "Outros", "Honorários", "Custas"];

function Barras({ colors }: { colors: string[] }) {
  const theme = chartTheme();
  const width = 560;
  const height = 220;
  const pad = 32;
  const group = (width - pad) / MESES.length;
  const bar = Math.max(2, (group - 12) / colors.length);
  const max = 30;
  return (
    <svg viewBox={`0 -12 ${width} ${height + 36}`} width="100%" role="img" aria-label="Arrecadação fictícia por tipo de receita">
      {[0, 10, 20, 30].map((tick) => {
        const y = height - (tick / max) * height;
        return (
          <g key={tick}>
            <line x1={pad} x2={width} y1={y} y2={y} stroke={theme.grid} />
            <text x={pad - 6} y={y + 4} textAnchor="end" fontSize="11" fill={theme.mutedText}>{tick}</text>
          </g>
        );
      })}
      {MESES.map((mes, m) => (
        <g key={mes}>
          {colors.map((color, s) => {
            const value = SERIES[s % SERIES.length][m];
            const h = (value / max) * height;
            return <rect key={s} x={pad + m * group + 6 + s * bar} y={height - h} width={bar - 1} height={h} rx={2} fill={color} />;
          })}
          <text x={pad + m * group + group / 2} y={height + 16} textAnchor="middle" fontSize="11" fill={theme.mutedText}>{mes}</text>
        </g>
      ))}
    </svg>
  );
}

const meta: Meta<Args> = {
  title: "Utilitários/Cores de gráfico",
  parameters: {
    docs: {
      description: {
        component:
          "`chartColors(n)` devolve `n` cores de série na ordem que mais separa as vizinhas (azul, laranja, verde-azulado, rosa, verde, roxo, amarelo, vermelho, cinza) e repete depois de nove. Por padrão vêm como `var(--pgm-sys-color-chart-…)`, que acompanham tema e modo escuro em SVG e CSS; com `{ resolve: true }` (ou um elemento) vêm os valores calculados, para bibliotecas que desenham em canvas. `chartTheme()` dá texto, eixo, grade e tooltip. `categoricalColor(n)` dá os quatro papéis de uma cor categórica, e `categoricalFromLegacy()` traduz o `var(--primary5)` gravado no banco pelos Ágilis.",
      },
    },
  },
  argTypes: {
    quantidade: { control: { type: "range", min: 1, max: 12 }, description: "Quantas séries (`count`)" },
    variant: { control: "inline-radio", options: ["solid", "container", "on-solid", "on-container"], description: "Papel da cor" },
    resolve: { control: "boolean", description: "Devolve o valor calculado em vez da variável" },
    familias: { name: "famílias", control: "check", options: CHART_COLOR_FAMILIES as ChartColorFamily[], description: "Restringe as famílias (`families`)" },
  },
  args: { quantidade: 4, variant: "solid", resolve: false, familias: [] },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ quantidade, variant, resolve, familias }) => {
    const colors = chartColors(quantidade, { variant, resolve, families: familias });
    return (
      <div style={{ display: "grid", gap: 16, maxWidth: 640 }}>
        <Barras colors={colors} />
        <ul style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", margin: 0, padding: 0, listStyle: "none" }}>
          {colors.map((color, index) => (
            <li key={index} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: color }} />
              <span>{NOMES[index % NOMES.length]}</span>
              <code style={{ fontSize: 11, color: "var(--pgm-sys-color-on-surface-variant)" }}>{color}</code>
            </li>
          ))}
        </ul>
      </div>
    );
  },
};

export const Categoricas: Story = {
  name: "Cores categóricas e valor antigo",
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [valor, setValor] = useState("var(--warning5)");
    const numero = categoricalFromLegacy(valor);
    return (
      <div style={{ display: "grid", gap: 16, maxWidth: 640 }}>
        <TextField label="Valor gravado no banco" value={valor} onChange={(event) => setValor(event.target.value)} supportingText={numero ? `categoricalFromLegacy → ${numero}` : "Valor não reconhecido (null)"} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 8 }}>
          {CATEGORICAL_COLORS.map((n) => {
            const cor = categoricalColor(n);
            return (
              <div key={n} style={{ padding: 12, borderRadius: 12, background: cor.container, color: cor.onContainer, outline: n === numero ? `3px solid ${cor.color}` : undefined }}>
                <strong>{cor.token}</strong>
                <div style={{ fontSize: 12 }}>antigo: var(--{LEGACY_CATEGORICAL_VARIABLES[n - 1]})</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  },
};
