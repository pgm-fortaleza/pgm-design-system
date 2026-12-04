import type { Meta, StoryObj } from "@storybook/react-vite";
import { Breadcrumb } from "./Breadcrumb";

const meta: Meta<typeof Breadcrumb> = {
  title: "Componentes/Breadcrumb",
  component: Breadcrumb,
  parameters: {
    docs: {
      description: {
        component:
          "Caminho até a página atual. O MD3 não tem esse componente; ele usa só os tokens (`body-medium`, `on-surface-variant` nos links e `on-surface` na página atual). O último item é a página atual (`aria-current=\"page\"`) e não tem link. Use `renderLink` para o `Link` do router e `maxItems` para recolher os itens do meio. Variáveis: `--pgm-breadcrumb-link-color`, `--pgm-breadcrumb-link-hover-color` e `--pgm-breadcrumb-current-color`.",
      },
    },
  },
  argTypes: {
    items: { control: "object", description: "Itens do caminho; o último é a página atual" },
    maxItems: { control: { type: "number", min: 2, max: 8 }, description: "Acima disso, recolhe o meio em \"…\"" },
    label: { control: "text", description: "Nome acessível da navegação" },
    expandLabel: { control: "text", description: "Rótulo do botão \"…\"" },
    renderLink: { control: false },
  },
  args: {
    label: "Você está em",
    expandLabel: "Mostrar o caminho completo",
    items: [
      { label: "Início", href: "#inicio" },
      { label: "Caixa de processos", href: "#caixa" },
      { label: "Judicial nº 0001234-56.2025" },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof Breadcrumb>;

export const Playground: Story = {};

export const Recolhido: Story = {
  args: {
    maxItems: 3,
    items: [
      { label: "Início", href: "#inicio" },
      { label: "Caixa de processos", href: "#caixa" },
      { label: "Judicial nº 0001234-56.2025", href: "#processo" },
      { label: "Andamentos", href: "#andamentos" },
      { label: "Tramitar" },
    ],
  },
};

export const ComRouter: Story = {
  name: "Com o Link do router",
  args: {
    renderLink: (item, props) => <a {...props} href={props.href} data-router-link="" />,
  },
};
