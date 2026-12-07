import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Avatar } from "../Avatar";
import { Breadcrumb } from "../Breadcrumb";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { MenuItem } from "../Menu";
import { RichTooltip } from "../RichTooltip";
import { SplitButton } from "../SplitButton";
import { StatusTag } from "../StatusTag";
import { Tabs } from "../Tabs";
import { DetailHeader, type DetailHeaderItem, type DetailHeaderProps } from "./DetailHeader";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

const CRUMBS = [
  { label: "Carteira de créditos", href: "#carteira" },
  { label: "Maria Exemplo da Silva", href: "#contribuinte" },
  { label: "CDA 24.01.003.512.07" },
];

const ITENS: DetailHeaderItem[] = [
  {
    key: "saldo",
    label: "Saldo devedor",
    emphasis: true,
    value: (
      <>
        R$ 2.118,40
        <RichTooltip title="Saldo devedor" text="Valor atual + multa punitiva atual + correção monetária + juros + multa moratória + encargos.">
          <IconButton size="extra-small" icon={symbol("info")} label="Como o saldo é calculado" />
        </RichTooltip>
      </>
    ),
  },
  { key: "exercicio", label: "Exercício", value: "2021" },
  { key: "prescricao", label: "Prescrição", value: "31/12/2026" },
  { key: "receita", label: "Tipo de receita", value: "IPTU" },
  { key: "processo", label: "Processo judicial", value: null },
];

type Args = Omit<DetailHeaderProps, "breadcrumb" | "leading" | "status" | "actions" | "items" | "children"> & {
  comTrilha: boolean;
  comAvatar: boolean;
  comStatus: boolean;
  acoes: number;
  itens: number;
  comAbas: boolean;
};

const meta: Meta<Args> = {
  title: "Componentes/DetailHeader",
  component: DetailHeader as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Cabeçalho de página de detalhe: trilha, identificação (sobretítulo, título, status e texto de apoio), ações à direita e o resumo em `items` (lista de descrição, com `emphasis` para o valor principal). `variant=\"filled\"` ou `\"outlined\"` põe tudo num cartão; `sticky` mantém o resumo visível enquanto a página rola. `children` entra no fim (ex.: `Tabs`). No celular, as ações descem e o resumo vira duas colunas.",
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Título da página (vira `h1` por padrão)" },
    headingLevel: { control: "inline-radio", options: [1, 2, 3], description: "Nível do título" },
    overline: { control: "text", description: "Sobretítulo (tipo do registro)" },
    supportingText: { control: "text", description: "Texto de apoio" },
    variant: { control: "inline-radio", options: ["plain", "filled", "outlined"], description: "Sem fundo, cartão preenchido ou com borda" },
    sticky: { control: "boolean", description: "Gruda no topo ao rolar" },
    emptyValue: { control: "text", description: "Texto de item sem valor" },
    comTrilha: { name: "com trilha", control: "boolean", description: "Só na história: `breadcrumb`" },
    comAvatar: { name: "com avatar", control: "boolean", description: "Só na história: `leading`" },
    comStatus: { name: "com status", control: "boolean", description: "Só na história: `status` (fase da CDA)" },
    acoes: { name: "ações", control: { type: "range", min: 0, max: 3 }, description: "Só na história: quantas ações" },
    itens: { name: "itens do resumo", control: { type: "range", min: 0, max: 5 }, description: "Só na história: quantos `items`" },
    comAbas: { name: "com abas", control: "boolean", description: "Só na história: `Tabs` em `children`" },
  },
  args: {
    title: "CDA 24.01.003.512.07",
    headingLevel: 1,
    overline: "Certidão de Dívida Ativa",
    supportingText: "Maria Exemplo da Silva · CPF 000.111.222-33",
    variant: "filled",
    sticky: false,
    emptyValue: "—",
    comTrilha: true,
    comAvatar: true,
    comStatus: true,
    acoes: 3,
    itens: 5,
    comAbas: false,
  },
};

export default meta;

type Story = StoryObj<Args>;

const ACOES = [
  <Button key="endereco" variant="outlined" icon={symbol("edit_location")}>Atualizar endereço</Button>,
  <SplitButton key="historico" variant="outlined" icon={symbol("history")} menu={<><MenuItem>Histórico de fases</MenuItem><MenuItem>Histórico de saldo</MenuItem></>}>
    Histórico
  </SplitButton>,
  <Button key="baixar" icon={symbol("download")}>Baixar CDA</Button>,
];

function Abas() {
  const [value, setValue] = useState("dados");
  return (
    <Tabs
      value={value}
      onChange={setValue}
      items={[
        { value: "dados", label: "Dados" },
        { value: "debitos", label: "Débitos", count: 3 },
        { value: "processos", label: "Processos associados", count: 1 },
        { value: "documentos", label: "Documentos", count: 4 },
        { value: "linha", label: "Linha do tempo" },
      ]}
    />
  );
}

export const Playground: Story = {
  render: ({ comTrilha, comAvatar, comStatus, acoes, itens, comAbas, ...args }) => (
    <DetailHeader
      {...args}
      breadcrumb={comTrilha ? <Breadcrumb items={CRUMBS} /> : undefined}
      leading={comAvatar ? <Avatar name="Maria Exemplo da Silva" size="large" decorative /> : undefined}
      status={comStatus ? <StatusTag tone="warning" dot>Em aberto</StatusTag> : undefined}
      actions={acoes ? <>{ACOES.slice(3 - acoes)}</> : undefined}
      items={itens ? ITENS.slice(0, itens) : undefined}
    >
      {comAbas ? <Abas /> : undefined}
    </DetailHeader>
  ),
};

export const DadosDoProcesso: Story = {
  name: "Dados do processo (resumo fixo)",
  parameters: {
    controls: { disable: true },
    docs: { description: { story: "Com `sticky`, o resumo continua visível enquanto o conteúdo rola." } },
  },
  render: () => (
    <div style={{ height: 480, overflow: "auto", background: "var(--pgm-sys-color-surface)" }}>
      <DetailHeader
        sticky
        overline="Processo judicial"
        title="0001234-56.2026.8.06.0001"
        status={<StatusTag tone="info">Em andamento</StatusTag>}
        supportingText="Execução fiscal · 2ª Vara de Execuções Fiscais"
        actions={
          <>
            <Button variant="text" icon={symbol("label")}>Marcadores</Button>
            <SplitButton icon={symbol("send")} menu={<><MenuItem>Tramitar com prazo</MenuItem><MenuItem>Tramitar para arquivo</MenuItem></>}>
              Tramitar
            </SplitButton>
          </>
        }
        items={[
          { label: "Valor da causa", value: "R$ 18.420,00", emphasis: true },
          { label: "Responsável", value: "Procurador Exemplo" },
          { label: "Prazo", value: "15/12/2026" },
        ]}
      />
      <div style={{ padding: "16px 0", display: "grid", gap: 12 }}>
        {Array.from({ length: 12 }, (_, index) => (
          <p key={index} style={{ margin: 0 }}>Andamento fictício {index + 1}: juntada de documento.</p>
        ))}
      </div>
    </div>
  ),
};

export const Contribuinte: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <DetailHeader
      variant="outlined"
      leading={<Avatar name="Comércio Exemplo Ltda." size="large" decorative />}
      title="Comércio Exemplo Ltda."
      supportingText="CNPJ 00.000.000/0001-00 · Pessoa jurídica"
      actions={<Button variant="tonal" icon={symbol("edit")}>Editar dados</Button>}
      items={[
        { label: "CDAs ativas", value: "7" },
        { label: "Saldo total", value: "R$ 48.902,17", emphasis: true },
        { label: "Endereço", value: "Av. Modelo, 1500 — Centro" },
      ]}
    />
  ),
};
