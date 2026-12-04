import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ComponentType } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { DescriptionList } from "../DescriptionList";
import { IconButton } from "../IconButton";
import { StatusTag } from "../StatusTag";
import { Card, CardActions, CardHeader, type CardPadding, type CardVariant } from "./Card";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

type Args = {
  variant: CardVariant;
  padding: CardPadding;
  selected: boolean;
  disabled: boolean;
  onClick(): void;
  interaction: "nenhuma" | "botão" | "link";
  title: string;
  subtitle: string;
  headerIcon: string | undefined;
  showActions: boolean;
};

const meta: Meta<Args> = {
  title: "Componentes/Card",
  component: Card as unknown as ComponentType<Args>,
  parameters: {
    docs: {
      description: {
        component:
          "Cartão do MD3 em três variantes: `outlined` (padrão, superfície mais clara com contorno), `filled` e `elevated`. Com `onClick` vira botão e com `href` vira link, com camada de estado e foco; nesses casos não coloque outros botões ou links dentro. `selected` marca o cartão escolhido (fluxo do novo processo). `CardHeader` traz título, subtítulo, ícone e ações; `CardActions` alinha os botões do rodapé. Variáveis: `--pgm-card-container-color`, `--pgm-card-outline-color`, `--pgm-card-shape`, `--pgm-card-padding` e `--pgm-card-shadow`.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["outlined", "filled", "elevated"] },
    padding: { control: "inline-radio", options: ["normal", "compact", "none"], description: "20px, 16px ou sem espaço (conteúdo encostado, como uma tabela)" },
    interaction: { name: "interação", control: "inline-radio", options: ["nenhuma", "botão", "link"], description: "Só na história: passa `onClick` ou `href`" },
    selected: { control: "boolean", description: "Cartão escolhido (com `onClick` ou `href`)" },
    disabled: { control: "boolean" },
    title: { name: "título", control: "text", description: "`CardHeader` `title`" },
    subtitle: { name: "subtítulo", control: "text", description: "`CardHeader` `subtitle`" },
    headerIcon: { name: "ícone", control: "select", options: [undefined, "person", "home", "gavel", "account_balance"], description: "`CardHeader` `icon`" },
    showActions: { name: "ações no rodapé", control: "boolean", description: "Só na história: `CardActions`" },
    onClick: { control: false },
  },
  args: {
    variant: "outlined",
    padding: "normal",
    interaction: "nenhuma",
    selected: false,
    disabled: false,
    title: "Dados do contribuinte",
    subtitle: "Atualizado em 03/12/2026",
    headerIcon: "person",
    showActions: true,
    onClick: fn(),
  },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ interaction, title, subtitle, headerIcon, showActions, onClick, ...args }) => {
    const body = (
      <>
        <CardHeader title={title} subtitle={subtitle || undefined} icon={headerIcon} />
        <DescriptionList
          columns={2}
          items={[
            { label: "CPF", value: "529.982.247-25" },
            { label: "Situação", value: <StatusTag tone="success">Regular</StatusTag> },
          ]}
        />
        {showActions && interaction === "nenhuma" && (
          <CardActions>
            <Button variant="text">Ver histórico</Button>
            <Button variant="tonal">Editar</Button>
          </CardActions>
        )}
      </>
    );
    const props = { ...args, style: { maxWidth: 420 } };
    if (interaction === "botão") return <Card {...props} onClick={onClick}>{body}</Card>;
    if (interaction === "link") return <Card {...props} href="#contribuinte">{body}</Card>;
    return <Card {...props}>{body}</Card>;
  },
};

export const Variantes: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
      {(["outlined", "filled", "elevated"] as const).map((variant) => (
        <Card key={variant} variant={variant}>
          <p className="pgm-label-large" style={{ margin: 0 }}>Acervo da dívida ativa</p>
          <p className="pgm-headline-small" style={{ margin: "8px 0 0" }}>R$ 4,8 bi</p>
          <p className="pgm-body-small" style={{ margin: 0 }}>{variant}</p>
        </Card>
      ))}
    </div>
  ),
};

function FlowChooser() {
  const [flow, setFlow] = useState("judicial");
  const flows = [
    { value: "judicial", icon: "gavel", title: "Judicial", text: "Ações em que o Município é parte" },
    { value: "administrativo", icon: "description", title: "Administrativo", text: "Pareceres, consultas e processos internos" },
    { value: "fiscal", icon: "account_balance", title: "Execução fiscal", text: "Cobrança da dívida ativa" },
  ];
  return (
    <div role="group" aria-label="Fluxo do processo" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
      {flows.map((item) => (
        <Card key={item.value} onClick={() => setFlow(item.value)} selected={flow === item.value}>
          <CardHeader icon={item.icon} title={item.title} subtitle={item.text} />
        </Card>
      ))}
    </div>
  );
}

export const Selecionaveis: Story = {
  name: "Cartões clicáveis (escolher o fluxo)",
  render: () => <FlowChooser />,
};

export const SemEspaco: Story = {
  name: "Sem espaço interno",
  render: () => (
    <Card padding="none" style={{ maxWidth: 480 }}>
      <img alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='480' height='160'%3E%3Crect width='480' height='160' fill='%23cfd8dc'/%3E%3C/svg%3E" style={{ display: "block", width: "100%" }} />
      <div style={{ padding: 20 }}>
        <CardHeader
          title="Pauta de audiências"
          subtitle="Semana de 07 a 11/12/2026"
          actions={<IconButton label="Mais opções" icon={symbol("more_vert")} />}
        />
      </div>
    </Card>
  ),
};
