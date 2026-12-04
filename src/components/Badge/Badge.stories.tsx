import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "../IconButton";
import { Badge } from "./Badge";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

const meta: Meta<typeof Badge> = {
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
  args: { count: 4, max: 999 },
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Playground: Story = {
  render: (args) => (
    <Badge {...args} label={args.count ? `${args.count} notificações novas` : undefined}>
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
