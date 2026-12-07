import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, Chip, DetailHeader, MetricCard } from "@pgm/design-system/ui";
import { DebtCollection } from "./DebtCollection";
import { DebtDashboardGrid } from "./DebtDashboard";
import { DebtNegotiations } from "./DebtNegotiations";
import { DebtPrescriptions } from "./DebtPrescriptions";
import { DebtProgress } from "./DebtProgress";
import { DEBT_AMOUNT, NEGOTIATIONS, PER_MONTH, PRESCRIPTIONS, PROGRESS } from "./fixtures";

interface Args {
  loading: boolean;
  semDados: boolean;
  mesAtual: number;
}

const meta: Meta<Args> = {
  title: "Ágilis/Painéis da dívida",
  parameters: {
    docs: {
      description: {
        component:
          "Os quatro painéis da dívida ativa do início dos dois Ágilis, em `@pgm/design-system/agilis` (importe também `@pgm/design-system/agilis/style.css`). Recebem os dados por prop, com os mesmos tipos de `@types/debtDashboard.ts` dos dois sistemas, e avisam a troca de ano por `onYearChange` e `onPreviousYearChange`; a busca na API fica com cada Ágilis. Os textos têm padrão em pt-BR e podem ser trocados por `labels`. Montados com `Card`, `RichTooltip`, `Chip` com menu, `BarChart`, `LineChart` e `BarList` da lib, no lugar do Recharts.",
      },
    },
  },
  argTypes: {
    loading: { control: "boolean", description: "Só na história: `loading` em todos os painéis" },
    semDados: { name: "sem dados", control: "boolean", description: "Só na história: dados ainda não carregados (`undefined`)" },
    mesAtual: { name: "mês atual", control: { type: "range", min: 1, max: 12 }, description: "Só na história: `today` das prescrições" },
  },
  args: { loading: false, semDados: false, mesAtual: 11 },
  decorators: [(Story) => <div style={{ maxWidth: 1200 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const PainelCompleto: Story = {
  name: "Painel completo",
  parameters: { layout: "fullscreen" },
  render: function Render({ loading, semDados, mesAtual }) {
    const [year, setYear] = useState(2026);
    const [previousYear, setPreviousYear] = useState(2025);
    const dados = !semDados;
    return (
      <div style={{ display: "grid", gap: 16, padding: 24 }}>
        <DetailHeader
          title="Olá, Ana"
          supportingText="Última atualização: hoje às 07:00"
          actions={
            <>
              <Chip variant="filter" menu>Todos os tributos</Chip>
              <Chip variant="filter" menu>Todas as áreas da PGM</Chip>
              <Button icon={<span className="material-symbols-rounded">account_balance_wallet</span>}>Acessar carteira de créditos</Button>
            </>
          }
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          <MetricCard loading={loading} label="Acervo da dívida ativa" value="R$ 4,82 bi" delta="+3,2% vs. 2025" supportingText="Soma dos saldos das CDAs ativas" />
          <MetricCard loading={loading} label="Arrecadado em 2026" value="R$ 286,4 mi" delta="+11,8% vs. 2025" />
          <MetricCard loading={loading} label="Parcelamentos ativos" value="R$ 312,7 mi" supportingText="Promessas em dia" />
          <MetricCard loading={loading} label="Negociações em atraso" value="R$ 41,3 mi" delta="-4,1% no mês" sentiment="positive" />
        </div>
        <DebtDashboardGrid>
          <DebtNegotiations
            loading={loading}
            year={year}
            onYearChange={setYear}
            negotiations={dados ? NEGOTIATIONS : undefined}
            perMonth={dados ? { ...PER_MONTH, year } : undefined}
          />
          <DebtCollection loading={loading} data={dados ? DEBT_AMOUNT : undefined} year={2026} />
          <DebtProgress loading={loading} data={dados ? PROGRESS : undefined} currentYear={2026} previousYear={previousYear} onPreviousYearChange={setPreviousYear} />
          <DebtPrescriptions loading={loading} data={dados ? PRESCRIPTIONS : undefined} today={new Date(2026, mesAtual - 1, 7)} />
        </DebtDashboardGrid>
      </div>
    );
  },
};

export const Acervo: Story = {
  render: ({ loading, semDados }) => <div style={{ maxWidth: 560 }}><DebtCollection loading={loading} data={semDados ? undefined : DEBT_AMOUNT} year={2026} /></div>,
};

export const Negociacao: Story = {
  name: "Negociação",
  render: function Render({ loading, semDados }) {
    const [year, setYear] = useState(2026);
    return (
      <div style={{ maxWidth: 640 }}>
        <DebtNegotiations loading={loading} year={year} onYearChange={setYear} negotiations={semDados ? undefined : NEGOTIATIONS} perMonth={semDados ? undefined : PER_MONTH} />
      </div>
    );
  },
};

export const Andamento: Story = {
  render: function Render({ loading, semDados }) {
    const [previousYear, setPreviousYear] = useState(2025);
    return (
      <div style={{ maxWidth: 640 }}>
        <DebtProgress loading={loading} data={semDados ? undefined : PROGRESS} currentYear={2026} previousYear={previousYear} onPreviousYearChange={setPreviousYear} />
      </div>
    );
  },
};

export const Prescricoes: Story = {
  name: "Prescrições",
  render: ({ loading, semDados, mesAtual }) => (
    <div style={{ maxWidth: 640 }}>
      <DebtPrescriptions loading={loading} data={semDados ? undefined : PRESCRIPTIONS} today={new Date(2026, mesAtual - 1, 7)} />
    </div>
  ),
};
