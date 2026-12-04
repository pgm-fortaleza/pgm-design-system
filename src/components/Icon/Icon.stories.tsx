import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { Chip } from "../Chip";
import { IconButton } from "../IconButton";
import { TextField } from "../TextField";
import { Icon, type IconRole } from "./Icon";

const ROLES: IconRole[] = ["display", "headline", "title", "body", "label"].flatMap((role) =>
  ["large", "medium", "small"].map((size) => `${role}-${size}` as IconRole),
);

const COMMON = [
  "search", "add", "edit", "delete", "close", "check", "menu", "more_vert", "filter_list", "sort", "download",
  "upload", "attach_file", "print", "visibility", "info", "warning", "error", "check_circle", "event", "schedule",
  "gavel", "balance", "description", "folder", "inbox", "send", "person", "groups", "payments", "receipt_long",
  "account_balance", "notifications", "settings", "logout", "star", "bookmark", "label", "flag", "history",
];

const meta: Meta<typeof Icon> = {
  title: "Componentes/Icon",
  component: Icon,
  parameters: {
    docs: {
      description: {
        component:
          "Ícone Material Symbols Rounded. A página precisa carregar a fonte (`Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-25..200`). Sem `size`, tem 24px fora dos componentes e, dentro deles (botão, chip, campo, menu, abas), herda o tamanho do encaixe. `size` aceita pixels ou um papel tipográfico (`body-large` etc.), que acompanha a ampliação do texto. Decorativo por padrão (`aria-hidden`); com `label`, vira imagem com nome acessível. Não é traduzido pelo navegador (`translate=\"no\"`). Variáveis: `--pgm-icon-size` e `--pgm-icon-color`.",
      },
    },
  },
  argTypes: {
    name: { control: "select", options: COMMON, description: "Nome do símbolo em https://fonts.google.com/icons" },
    filled: { control: "select", options: [undefined, false, true], description: "Sem valor, herda do contexto" },
    size: { control: "select", options: [undefined, 16, 20, 24, 32, 40, 48, ...ROLES] },
    weight: { control: "select", options: [undefined, 100, 200, 300, 400, 500, 600, 700] },
    grade: { control: "inline-radio", options: [undefined, -25, 0, 200] },
    label: { control: "text", description: "Nome acessível. Sem ele, o ícone é decorativo." },
    className: { control: false },
    style: { control: "object" },
  },
  args: { name: "gavel", size: 48 },
};

export default meta;

type Story = StoryObj<typeof Icon>;

export const Playground: Story = {};

export const Galeria: Story = {
  name: "Galeria",
  render: (args) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(112px, 1fr))", gap: 16 }}>
      {COMMON.map((name) => (
        <div key={name} style={{ display: "grid", justifyItems: "center", gap: 8, padding: 12 }}>
          <Icon {...args} name={name} size={args.size ?? 32} />
          <code style={{ fontSize: 12 }}>{name}</code>
        </div>
      ))}
    </div>
  ),
};

export const Tamanhos: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 24, alignItems: "end", flexWrap: "wrap" }}>
      {[20, 24, 40, 48].map((size) => (
        <div key={size} style={{ display: "grid", justifyItems: "center", gap: 8 }}>
          <Icon {...args} size={size} />
          <code>{size}px</code>
        </div>
      ))}
    </div>
  ),
};

export const PapelTipografico: Story = {
  name: "Pelo papel tipográfico",
  parameters: {
    docs: {
      description: {
        story: "Ao lado de texto, use o papel do texto: o ícone fica com a altura de linha e o peso indicados e cresce junto com a ampliação do texto (barra de ferramentas \"Texto\").",
      },
    },
  },
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      {ROLES.map((role) => (
        <div key={role} className={`pgm-${role}`} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Icon {...args} size={role} />
          <span>{role}</span>
        </div>
      ))}
    </div>
  ),
};

export const PreenchimentoEPeso: Story = {
  name: "Preenchimento, peso e grau",
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {[false, true].map((filled) => (
        <div key={String(filled)} style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          <code style={{ width: 96 }}>{filled ? "filled" : "contorno"}</code>
          {([100, 300, 400, 500, 700] as const).map((weight) => (
            <Icon key={weight} {...args} filled={filled} weight={weight} size={40} />
          ))}
          {([-25, 0, 200] as const).map((grade) => (
            <Icon key={grade} {...args} filled={filled} grade={grade} size={40} />
          ))}
        </div>
      ))}
    </div>
  ),
};

export const DentroDeComponentes: Story = {
  name: "Dentro de componentes",
  parameters: {
    docs: {
      description: {
        story: "`Button` e `IconButton` recebem o elemento: sem `size`, o `Icon` herda o tamanho do encaixe. `Chip`, `TextField`, `Select`, `Menu`, `Tabs`, `SegmentedButton`, `NavigationDrawer` e `EmptyState` recebem só o nome do símbolo.",
      },
    },
  },
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      <Button icon={<Icon name="add" />}>Novo processo</Button>
      <Button variant="tonal" size="large" icon={<Icon name="download" />}>Baixar</Button>
      <IconButton label="Buscar" icon={<Icon name="search" />} />
      <Chip icon="event">Agendar audiência</Chip>
      <TextField label="Buscar processo" leadingIcon="search" />
    </div>
  ),
};

export const Acessivel: Story = {
  name: "Com nome acessível",
  args: { name: "warning", label: "Prazo vencido", size: 24, style: { "--pgm-icon-color": "var(--pgm-sys-color-error)" } as never },
  render: (args) => (
    <p style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <Icon {...args} />
      Processo 0012345-67.2026.8.06.0001
    </p>
  ),
};
