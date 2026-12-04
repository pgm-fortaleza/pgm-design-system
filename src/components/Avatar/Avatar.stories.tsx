import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar";

const meta: Meta<typeof Avatar> = {
  title: "Componentes/Avatar",
  component: Avatar,
  parameters: {
    docs: {
      description: {
        component:
          "Foto ou iniciais de uma pessoa. Sem foto (ou se ela não carregar), mostra as iniciais do primeiro e do último nome, ignorando \"da\", \"de\", \"dos\" etc.; sem nome, mostra o ícone de pessoa. Use `decorative` quando o nome já aparece ao lado. Variáveis: `--pgm-avatar-container-color`, `--pgm-avatar-label-color` e `--pgm-avatar-shape`.",
      },
    },
  },
  args: { name: "Maria da Silva", size: "medium" },
  argTypes: { size: { control: "inline-radio", options: ["extra-small", "small", "medium", "large"] } },
};

export default meta;

type Story = StoryObj<typeof Avatar>;

export const Playground: Story = {};

export const Sizes: Story = {
  name: "Tamanhos",
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Avatar name="Maria da Silva" size="extra-small" />
      <Avatar name="Maria da Silva" size="small" />
      <Avatar name="Maria da Silva" size="medium" />
      <Avatar name="Maria da Silva" size="large" />
      <Avatar size="medium" />
    </div>
  ),
};
