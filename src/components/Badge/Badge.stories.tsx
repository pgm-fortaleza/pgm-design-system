import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { IconButton } from "../IconButton";
import { Badge } from "./Badge";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

type Args = ComponentProps<typeof Badge> & { anchor: "ícone" | "nenhum" };

const meta: Meta<Args> = {
  title: "Componentes/Badge",
  component: Badge,
  parameters: {
    docs: {
      description: {
        component:
          "Selo de contagem ou ponto de novidade (MD3). Com `children`, fica preso no canto do ícone. Acima de `max` (999) mostra \"999+\". Zero não aparece, a menos que `showZero`. Informe `label` com o texto completo para o leitor de tela (\"4 notificações novas\"). Variáveis: `--pgm-badge-color`, `--pgm-badge-label-color`, `--pgm-badge-offset-x` e `--pgm-badge-offset-y`.",
      },
    },
  },
  argTypes: {
    count: { control: { type: "number", min: 0 }, description: "Número exibido. Sem `count` e com `dot`, mostra só o ponto." },
    max: { control: { type: "number", min: 1 }, description: "Acima disso, mostra \"max+\"" },
    dot: { control: "boolean", description: "Ponto pequeno, sem número" },
    showZero: { control: "boolean", description: "Mostra o selo com zero" },
    label: { control: "text", description: "Texto completo para o leitor de tela" },
    anchor: {
      name: "ancorado em",
      control: "inline-radio",
      options: ["ícone", "nenhum"],
      description: "Só na história: com `children`, o selo fica preso no canto",
    },
  },
  args: { count: 4, max: 999, dot: false, showZero: false, label: "4 notificações novas", anchor: "ícone" },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ anchor, ...args }) =>
    anchor === "nenhum" ? (
      <Badge {...args} />
    ) : (
      <Badge {...args}>
        <IconButton label="Notificações" icon={symbol("notifications")} />
      </Badge>
    ),
};

export const Variants: Story = {
  name: "Variações",
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <Badge dot label="Novidades">
        <IconButton label="Mensagens" icon={symbol("mail")} />
      </Badge>
      <Badge count={8} label="8 prazos vencendo">
        <IconButton label="Prazos" icon={symbol("schedule")} />
      </Badge>
      <Badge count={1500} label="Mais de 999 processos">
        <IconButton label="Processos" icon={symbol("inbox")} />
      </Badge>
      <Badge count={24} />
    </div>
  ),
};
