import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Dialog } from "../Dialog";
import { TextField } from "../TextField";
import { DatePicker, DateRangePicker, type DateRange } from "./DatePicker";

const meta: Meta = {
  title: "Componentes/DatePicker",
  parameters: {
    docs: {
      description: {
        component:
          "Campos de data do MD3: digitação com máscara (`dd/mm/aaaa`) e calendário colado ao campo; em telas de toque, o calendário abre em diálogo. `withTime` junta data e hora no mesmo campo (`dd/mm/aaaa hh:mm`), com o calendário e a entrada de hora no mesmo painel; o valor fica em `aaaa-mm-ddThh:mm`, igual ao `datetime-local`. `DateRangePicker` escolhe início e fim. Regras de dias proibidos: `min`, `max`, `disabledWeekdays` (0 = domingo … 6 = sábado), `disabledDates` (lista de `aaaa-mm-dd`, como feriados) e `isDateDisabled(data)` para regras do app. Hora: `minTime`, `maxTime` e `minuteStep`. Período: `minDays` e `maxDays`. Data digitada fora das regras mostra o erro e não é enviada. Use com o `Controller` do react-hook-form. Variáveis: as do `TextField`, mais `--pgm-date-picker-container-color`, `--pgm-date-picker-shape` e `--pgm-date-picker-selected-container-color`.",
      },
    },
  },
  decorators: [(Story, context) => <div style={{ maxWidth: context.parameters.fieldWidth ?? (context.args.withTime && context.args.range ? 440 : 360), minHeight: 560 }}>{Story()}</div>],
};

export default meta;

type Story = StoryObj;

const FERIADOS_2026 = ["2026-12-08", "2026-12-25", "2026-12-31"];

interface PlaygroundArgs {
  range: boolean;
  label: string;
  withTime: boolean;
  minuteStep: number;
  minTime: string;
  maxTime: string;
  min: string;
  max: string;
  weekdaysOnly: boolean;
  holidays: boolean;
  minDays: number;
  maxDays: number;
  required: boolean;
  disabled: boolean;
  readOnly: boolean;
  error: string;
  supportingText: string;
  density: 0 | -1 | -2;
}

function PlaygroundPicker({ range, weekdaysOnly, holidays, error, minDays, maxDays, withTime, minuteStep, minTime, maxTime, ...args }: PlaygroundArgs) {
  const [day, setDay] = useState<string | null>(null);
  const [period, setPeriod] = useState<DateRange>({ start: null, end: null });
  const common = {
    ...args,
    min: args.min || undefined,
    max: args.max || undefined,
    error: error || undefined,
    disabledWeekdays: weekdaysOnly ? [0, 6] : undefined,
    disabledDates: holidays ? FERIADOS_2026 : undefined,
  };
  return (
    <div style={{ display: "grid", gap: 8 }}>
      {range ? (
        <DateRangePicker
          key={`range-${withTime}`}
          {...common}
          withTime={withTime}
          minuteStep={minuteStep}
          minDays={minDays || undefined}
          maxDays={maxDays || undefined}
          value={period}
          onChange={setPeriod}
        />
      ) : (
        <DatePicker
          key={`day-${withTime}`}
          {...common}
          withTime={withTime}
          minuteStep={minuteStep}
          minTime={minTime || undefined}
          maxTime={maxTime || undefined}
          value={day}
          onChange={setDay}
        />
      )}
      <span className="pgm-body-small">Valor: {range ? JSON.stringify(period) : (day ?? "vazio")}</span>
    </div>
  );
}

export const Playground: StoryObj<PlaygroundArgs> = {
  argTypes: {
    range: { name: "período", control: "boolean", description: "`DateRangePicker` em vez de `DatePicker`" },
    label: { control: "text" },
    withTime: { control: "boolean", description: "Data e hora. No período, o início e o fim ganham hora (`dd/mm/aaaa hh:mm – dd/mm/aaaa hh:mm`)" },
    minuteStep: { control: { type: "number", min: 1, max: 60 }, description: "Passo dos minutos (com hora)" },
    minTime: { control: "text", description: "Hora mínima, `HH:mm`" },
    maxTime: { control: "text", description: "Hora máxima, `HH:mm`" },
    min: { control: "text", description: "Data mínima, `aaaa-mm-dd`" },
    max: { control: "text", description: "Data máxima, `aaaa-mm-dd`" },
    weekdaysOnly: { name: "só dias úteis", control: "boolean", description: "`disabledWeekdays={[0, 6]}`" },
    holidays: { name: "sem feriados", control: "boolean", description: "`disabledDates` com os feriados de dezembro" },
    minDays: { control: { type: "number", min: 0 }, description: "Período mínimo, em dias (só período)" },
    maxDays: { control: { type: "number", min: 0 }, description: "Período máximo, em dias (só período)" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
    error: { control: "text", description: "Texto de erro" },
    supportingText: { control: "text" },
    density: { control: "inline-radio", options: [0, -1, -2] },
  },
  args: {
    range: false,
    label: "Data da audiência",
    withTime: false,
    minuteStep: 15,
    minTime: "",
    maxTime: "",
    min: "",
    max: "",
    weekdaysOnly: false,
    holidays: false,
    minDays: 0,
    maxDays: 0,
    required: false,
    disabled: false,
    readOnly: false,
    error: "",
    supportingText: "",
    density: 0,
  },
  render: (args) => <PlaygroundPicker {...args} />,
};

function Simples() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <DatePicker label="Data de nascimento" value={value} onChange={setValue} max="2026-12-02" />
      <span className="pgm-body-small">Valor: {value ?? "vazio"}</span>
    </div>
  );
}

export const Data: Story = {
  render: () => <Simples />,
};

function DiasUteis() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <DatePicker
      label="Data da audiência"
      value={value}
      onChange={setValue}
      min="2026-12-02"
      max="2027-06-30"
      disabledWeekdays={[0, 6]}
      disabledDates={FERIADOS_2026}
      supportingText="Só dias úteis, sem feriados, a partir de hoje"
    />
  );
}

export const DiasProibidos: Story = {
  name: "Dias proibidos",
  render: () => <DiasUteis />,
};

function Prazo() {
  const [value, setValue] = useState<string | null>("2026-12-04T17:00");
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <DatePicker
        label="Prazo"
        withTime
        value={value}
        onChange={setValue}
        min="2026-12-02"
        disabledWeekdays={[0, 6]}
        disabledDates={FERIADOS_2026}
        minTime="08:00"
        maxTime="18:00"
        minuteStep={15}
        supportingText="Dias úteis, das 08:00 às 18:00"
      />
      <span className="pgm-body-small">Valor: {value ?? "vazio"}</span>
    </div>
  );
}

export const DataEHora: Story = {
  name: "Data e hora",
  render: () => <Prazo />,
};

function Periodo() {
  const [value, setValue] = useState<DateRange>({ start: "2026-12-01", end: "2026-12-15" });
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <DateRangePicker label="Período" value={value} onChange={setValue} maxDays={31} supportingText="Até 31 dias" />
      <span className="pgm-body-small">
        Valor: {value.start ?? "vazio"} até {value.end ?? "vazio"}
      </span>
    </div>
  );
}

export const PeriodoDeDatas: Story = {
  name: "Período",
  render: () => <Periodo />,
};

function PeriodoComHoraDemo() {
  const [value, setValue] = useState<DateRange>({ start: "2026-12-01T08:00", end: "2026-12-05T18:00" });
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <DateRangePicker
        label="Período de exibição"
        withTime
        minuteStep={5}
        value={value}
        onChange={setValue}
        supportingText="O aviso aparece entre o início e o fim"
      />
      <span className="pgm-body-small">
        Valor: {value.start ?? "vazio"} até {value.end ?? "vazio"}
      </span>
    </div>
  );
}

export const PeriodoComHora: Story = {
  name: "Período com hora",
  parameters: {
    fieldWidth: 440,
    docs: {
      description: {
        story:
          "`withTime` no `DateRangePicker`: escolha o início e o fim no calendário e ajuste os dois horários antes do OK. Sem hora informada, o início abre em `defaultStartTime` (00:00) e o fim em `defaultEndTime` (23:59). O valor vai em `aaaa-mm-ddThh:mm`.",
      },
    },
  },
  render: () => <PeriodoComHoraDemo />,
};

export const Estados: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <DatePicker label="Obrigatório" required value={null} onChange={() => {}} />
      <DatePicker label="Com erro" value={null} onChange={() => {}} error="Informe a data do protocolo" />
      <DatePicker label="Desabilitado" value="2026-12-02" onChange={() => {}} disabled />
      <DatePicker label="Somente leitura" value="2026-12-02T10:30" withTime onChange={() => {}} readOnly />
    </div>
  ),
};

export const DentroDeDialogo: Story = {
  name: "Dentro de diálogo",
  parameters: {
    docs: {
      description: {
        story: "O calendário abre por cima do conteúdo do diálogo, com fundo, espaçamento e rolagem próprios.",
      },
    },
  },
  render: function Render() {
    const [start, setStart] = useState<string | null>("2026-11-18T13:22");
    const [end, setEnd] = useState<string | null>("2026-11-18T13:24");
    return (
      <Dialog open onClose={() => {}} title="Editar aviso" closeLabel="Fechar" size="medium">
        <div style={{ display: "grid", gap: 16 }}>
          <TextField label="Título" defaultValue="Novidade no portal" />
          <TextField label="Mensagem" multiline rows={4} defaultValue="Informamos que estamos realizando testes controlados em ambiente de produção." />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <DatePicker label="Início" withTime value={start} onChange={setStart} />
            <DatePicker label="Fim" withTime value={end} onChange={setEnd} />
          </div>
        </div>
      </Dialog>
    );
  },
};
