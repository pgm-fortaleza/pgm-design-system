import type { Meta, StoryObj } from "@storybook/react-vite";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import ptLocale from "@fullcalendar/core/locales/pt-br";
import type { EventInput } from "@fullcalendar/core";
import "./fullcalendar.css";

const MOTIVOS = [
  { nome: "Audiência", cor: 1 },
  { nome: "Intimação", cor: 3 },
  { nome: "Citação", cor: 5 },
  { nome: "Petição", cor: 6 },
  { nome: "Despacho", cor: 8 },
];

function eventos(base: Date): EventInput[] {
  const dia = (offset: number, hora: number, minuto = 0) => {
    const data = new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset, hora, minuto);
    return data.toISOString();
  };
  return [
    { title: "Audiência de conciliação", start: dia(0, 14, 30), end: dia(0, 15, 30), classNames: ["pgm-fc-categorical-1"] },
    { title: "Prazo de contestação", start: dia(0, 9), classNames: ["pgm-fc-categorical-3"] },
    { title: "Citação · 0001234-56", start: dia(1, 10), classNames: ["pgm-fc-categorical-5"] },
    { title: "Petição intermediária", start: dia(2, 16), classNames: ["pgm-fc-categorical-6"] },
    { title: "Despacho saneador", start: dia(3, 11), classNames: ["pgm-fc-categorical-8"] },
    { title: "Audiência de instrução", start: dia(5, 9, 30), end: dia(5, 11), classNames: ["pgm-fc-categorical-1"] },
    { title: "Intimação eletrônica", start: dia(-2, 8), classNames: ["pgm-fc-categorical-3"] },
    { title: "Prazo recursal", start: dia(-4, 0), allDay: true, classNames: ["pgm-fc-categorical-6"] },
    { title: "Recesso forense", start: dia(8, 0), end: dia(11, 0), allDay: true },
    ...Array.from({ length: 4 }, (_, index) => ({ title: `Intimação ${index + 1}`, start: dia(1, 13 + index), classNames: ["pgm-fc-categorical-3"] })),
  ];
}

interface Args {
  view: "dayGridMonth" | "timeGridWeek" | "listWeek";
  dayMaxEvents: number;
  weekends: boolean;
  nowIndicator: boolean;
}

const meta: Meta<Args> = {
  title: "Utilitários/FullCalendar",
  parameters: {
    docs: {
      description: {
        component:
          "Tema do FullCalendar 6 com os tokens da lib, para a agenda do Ágilis Processos (mês, semana e lista). Importe `@pgm/design-system/vendor/fullcalendar.css` depois do FullCalendar; ele segue o tema e o modo escuro do contêiner. A cor do evento vem da classe `pgm-fc-categorical-1` a `pgm-fc-categorical-9` em `classNames` (ou da variável `--pgm-fc-event-color`); sem classe, usa a cor primária. Use `locale` pt-br do próprio FullCalendar.",
      },
    },
  },
  argTypes: {
    view: { control: "inline-radio", options: ["dayGridMonth", "timeGridWeek", "listWeek"], description: "Visão inicial (`initialView`)" },
    dayMaxEvents: { control: { type: "range", min: 1, max: 6 }, description: "Eventos por dia antes do \"+ mais\"" },
    weekends: { control: "boolean", description: "Mostra sábado e domingo" },
    nowIndicator: { control: "boolean", description: "Linha da hora atual na semana" },
  },
  args: { view: "dayGridMonth", dayMaxEvents: 3, weekends: true, nowIndicator: true },
};

export default meta;

type Story = StoryObj<Args>;

export const Agenda: Story = {
  render: ({ view, dayMaxEvents, weekends, nowIndicator }) => (
    <div style={{ display: "grid", gap: 12, maxWidth: 1000 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {MOTIVOS.map((motivo) => (
          <span key={motivo.nome} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: `var(--pgm-sys-color-categorical-${motivo.cor})` }} />
            {motivo.nome}
          </span>
        ))}
      </div>
      <FullCalendar
        key={view}
        plugins={[dayGridPlugin, timeGridPlugin, listPlugin]}
        initialView={view}
        locale={ptLocale}
        headerToolbar={{ left: "prev,next today", center: "title", right: "dayGridMonth,timeGridWeek,listWeek" }}
        buttonText={{ today: "Hoje", month: "Mês", week: "Semana", list: "Lista" }}
        events={eventos(new Date())}
        dayMaxEvents={dayMaxEvents}
        weekends={weekends}
        nowIndicator={nowIndicator}
        height="auto"
      />
    </div>
  ),
};
