import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { List, ListItem } from "../List";
import { Select } from "../Select";
import { TextField } from "../TextField";
import { SideSheet, type SideSheetProps } from "./SideSheet";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

type Args = Omit<SideSheetProps, "open" | "onClose" | "actions" | "onBack" | "headerActions" | "children"> & {
  comAcoes: boolean;
  comVoltar: boolean;
  comAcaoNoTopo: boolean;
  onClose: () => void;
};

function Filtros() {
  const [assunto, setAssunto] = useState<string | null>(null);
  return (
    <div style={{ display: "grid", gap: 16, paddingTop: 8 }}>
      <TextField label="Número do processo" />
      <Select label="Assunto" value={assunto} onChange={setAssunto} options={["Execução fiscal", "Mandado de segurança", "Ação anulatória"]} />
      <TextField label="Parte interessada" />
    </div>
  );
}

const meta: Meta<Args> = {
  title: "Componentes/SideSheet",
  component: SideSheet as unknown as Meta<Args>["component"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Folha lateral do MD3 para filtros avançados, notificações, anotações e detalhes. Modal (padrão): abre sobre a tela com véu, prende o foco, fecha com Esc, com o véu, com o botão Fechar ou deslizando para o lado. Com `modal={false}`, vira uma região ao lado do conteúdo (`aside`), sem véu, para a tela montar lado a lado. Cabeçalho com voltar (`onBack`), título e ações; rodapé com `actions`. Abre à direita (`side=\"end\"`) ou à esquerda.",
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Título" },
    label: { control: "text", description: "Nome quando não há título" },
    modal: { control: "boolean", description: "Modal com véu ou ao lado do conteúdo" },
    side: { control: "inline-radio", options: ["end", "start"], description: "Lado" },
    width: { control: "text", description: "Largura (padrão 400px)" },
    dismissible: { control: "boolean", description: "Fecha com Esc e com o véu" },
    closeLabel: { control: "text", description: "Nome do botão Fechar" },
    backLabel: { control: "text", description: "Nome do botão Voltar" },
    comAcoes: { name: "com ações", control: "boolean", description: "Só na história: `actions` no rodapé" },
    comVoltar: { name: "com voltar", control: "boolean", description: "Só na história: `onBack`" },
    comAcaoNoTopo: { name: "com ação no topo", control: "boolean", description: "Só na história: `headerActions`" },
    onClose: { control: false },
  },
  args: {
    title: "Filtros avançados",
    modal: true,
    side: "end",
    width: "400px",
    dismissible: true,
    closeLabel: "Fechar",
    backLabel: "Voltar",
    comAcoes: true,
    comVoltar: false,
    comAcaoNoTopo: false,
    onClose: fn(),
  },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: function Render({ comAcoes, comVoltar, comAcaoNoTopo, onClose, ...args }) {
    const [open, setOpen] = useState(true);
    useEffect(() => setOpen(true), [args.modal]);
    const close = () => {
      setOpen(false);
      onClose();
    };
    const sheet = (
      <SideSheet
        {...args}
        open={open}
        onClose={close}
        onBack={comVoltar ? () => {} : undefined}
        headerActions={comAcaoNoTopo ? <IconButton icon={symbol("restart_alt")} label="Limpar filtros" /> : undefined}
        actions={comAcoes ? <><Button onClick={close}>Aplicar</Button><Button variant="outlined" onClick={close}>Cancelar</Button></> : undefined}
      >
        <Filtros />
      </SideSheet>
    );
    return (
      <div style={{ display: "flex", minHeight: 560, flexDirection: args.side === "start" ? "row-reverse" : "row" }}>
        <div style={{ flex: 1, padding: 24 }}>
          <Button variant="outlined" icon={symbol("tune")} onClick={() => setOpen(true)}>Filtros</Button>
          <p>Caixa de processos com 128 resultados fictícios.</p>
        </div>
        {sheet}
      </div>
    );
  },
};

export const AoLado: Story = {
  name: "Ao lado do conteúdo",
  args: { modal: false, title: "Anotações", comAcoes: false },
  render: Playground.render,
};

export const Notificacoes: Story = {
  name: "Notificações",
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [open, setOpen] = useState(true);
    return (
      <div style={{ minHeight: 560, padding: 24 }}>
        <IconButton icon={symbol("notifications")} label="Notificações" onClick={() => setOpen(true)} />
        <SideSheet open={open} onClose={() => setOpen(false)} title="Notificações" headerActions={<Button variant="text" size="extra-small">Marcar todas como lidas</Button>}>
          <List>
            <ListItem leadingIcon="inbox" supportingText="0001234-56.2025 · de Beatriz Modelo" meta="há 10 min">Processo recebido</ListItem>
            <ListItem leadingIcon="event" supportingText="Contestação vence amanhã" meta="há 1 h">Prazo próximo</ListItem>
            <ListItem leadingIcon="signature" supportingText="Petição inicial.pdf" meta="ontem">Documento assinado</ListItem>
          </List>
        </SideSheet>
      </div>
    );
  },
};
