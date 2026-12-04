import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType } from "react";
import { fn } from "storybook/test";
import { Avatar } from "../Avatar";
import { Checkbox } from "../Checkbox";
import { IconButton } from "../IconButton";
import { Switch } from "../Switch";
import { List, ListItem, type ListItemTone } from "./List";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

type Args = {
  dividers: boolean;
  density: 0 | -1 | -2;
  headline: string;
  supportingText: string;
  overline: string;
  leadingKind: "nenhum" | "ícone" | "avatar" | "checkbox";
  leadingIcon: string;
  leadingTone: ListItemTone;
  meta: string;
  trailingKind: "nenhum" | "botão" | "switch";
  interaction: "nenhuma" | "botão" | "link";
  highlighted: boolean;
  selected: boolean;
  disabled: boolean;
  onClick(): void;
};

const meta: Meta<Args> = {
  title: "Componentes/List",
  component: List as unknown as ComponentType<Args>,
  subcomponents: { ListItem: ListItem as ComponentType<unknown> },
  parameters: {
    docs: {
      description: {
        component:
          "Lista do MD3 para notificações, endereços, contatos, documentos e partes. Cada `ListItem` tem título (`children`), `supportingText`, `overline`, um elemento à esquerda (`leadingIcon` num círculo com `leadingTone`, ou qualquer `leading`, como `Avatar` ou `Checkbox`), `meta` (hora, contagem) e `trailing` (ações). Com `onClick` ou `href`, a área principal vira botão ou link, e as ações em `trailing` continuam separadas. `highlighted` marca não lido; `selected`, o item escolhido. Para o React Router, passe `renderLink` na lista ou no item. Variáveis: `--pgm-list-divider-color`, `--pgm-list-item-container-color` e `--pgm-list-item-height`.",
      },
    },
  },
  argTypes: {
    dividers: { control: "boolean", description: "Linha entre os itens" },
    density: { control: "inline-radio", options: [0, -1, -2] },
    headline: { name: "título", control: "text", description: "`children` do item" },
    supportingText: { control: "text" },
    overline: { control: "text", description: "Texto pequeno acima do título" },
    leadingKind: { name: "à esquerda", control: "inline-radio", options: ["nenhum", "ícone", "avatar", "checkbox"] },
    leadingIcon: { control: "select", options: ["request_quote", "task_alt", "description", "home", "call", "gavel"] },
    leadingTone: { control: "inline-radio", options: ["secondary", "primary", "tertiary", "error", "neutral"] },
    meta: { control: "text", description: "Texto à direita (hora, contagem)" },
    trailingKind: { name: "à direita", control: "inline-radio", options: ["nenhum", "botão", "switch"], description: "`trailing`" },
    interaction: { name: "interação", control: "inline-radio", options: ["nenhuma", "botão", "link"], description: "`onClick` ou `href`" },
    highlighted: { control: "boolean", description: "Não lido" },
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
    onClick: { control: false },
  },
  args: {
    dividers: true,
    density: 0,
    headline: "Boleto da parcela 3 gerado",
    supportingText: "Negociação 2025.000123",
    overline: "",
    leadingKind: "ícone",
    leadingIcon: "request_quote",
    leadingTone: "secondary",
    meta: "há 2 h",
    trailingKind: "nenhum",
    interaction: "botão",
    highlighted: true,
    selected: false,
    disabled: false,
    onClick: fn(),
  },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ dividers, density, headline, leadingKind, trailingKind, interaction, onClick, overline, supportingText, meta: metaText, ...item }) => {
    const leading =
      leadingKind === "avatar" ? <Avatar name="Maria Fictícia da Silva" size="medium" decorative /> : leadingKind === "checkbox" ? <Checkbox aria-label="Selecionar" /> : undefined;
    const trailing =
      trailingKind === "botão" ? <IconButton label="Mais opções" icon={symbol("more_vert")} /> : trailingKind === "switch" ? <Switch aria-label="Ativar" defaultChecked /> : undefined;
    const common = {
      ...item,
      leading,
      leadingIcon: leadingKind === "ícone" ? item.leadingIcon : undefined,
      trailing,
      overline: overline || undefined,
      supportingText: supportingText || undefined,
      meta: metaText || undefined,
      onClick: interaction === "botão" ? onClick : undefined,
      href: interaction === "link" ? "#notificacao" : undefined,
    };
    return (
      <div style={{ maxWidth: 480 }}>
        <List dividers={dividers} density={density} aria-label="Notificações">
          <ListItem {...common}>{headline}</ListItem>
          <ListItem {...common} highlighted={false} selected={false} leadingIcon={leadingKind === "ícone" ? "task_alt" : undefined} leadingTone="primary" supportingText="REQ 2025.004512" meta="ontem">
            Requerimento aprovado
          </ListItem>
          <ListItem {...common} highlighted={false} selected={false} leadingIcon={leadingKind === "ícone" ? "warning" : undefined} leadingTone="error" supportingText="CDA 24.01.003.512.07" meta="03/12">
            Prazo de protesto vence amanhã
          </ListItem>
        </List>
      </div>
    );
  },
};

export const Contatos: Story = {
  render: () => (
    <div style={{ maxWidth: 480 }}>
      <List aria-label="Contatos do contribuinte">
        <ListItem leadingIcon="call" leadingTone="neutral" overline="Celular" trailing={<IconButton label="Editar telefone" icon={symbol("edit")} />}>
          (85) 99123-4567
        </ListItem>
        <ListItem leadingIcon="mail" leadingTone="neutral" overline="E-mail" trailing={<IconButton label="Editar e-mail" icon={symbol("edit")} />}>
          maria.ficticia@example.com
        </ListItem>
        <ListItem leadingIcon="home" leadingTone="neutral" overline="Endereço" supportingText="Fortaleza – CE · 60060-390" trailing={<IconButton label="Editar endereço" icon={symbol("edit")} />}>
          Rua Exemplo, 100, apto. 201
        </ListItem>
      </List>
    </div>
  ),
};

export const Partes: Story = {
  name: "Partes com avatar",
  render: () => (
    <div style={{ maxWidth: 480 }}>
      <List dividers={false} aria-label="Partes do processo">
        <ListItem leading={<Avatar name="Município de Fortaleza" decorative />} supportingText="Polo ativo">
          Município de Fortaleza
        </ListItem>
        <ListItem leading={<Avatar name="Maria Fictícia da Silva" decorative />} supportingText="Polo passivo · CPF 529.982.247-25">
          Maria Fictícia da Silva
        </ListItem>
      </List>
    </div>
  ),
};
