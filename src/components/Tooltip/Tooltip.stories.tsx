import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { Tooltip } from "./Tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "Componentes/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Dica curta que aparece ao passar o mouse ou focar o elemento, e some com Esc. `placement` é a preferência: sem espaço, a dica abre do lado oposto e é empurrada para dentro da tela, e fica acima de tudo, sem ser cortada por `overflow`. O texto é ligado ao elemento por `aria-describedby`; com `describes={false}` (quando a dica só repete o nome do elemento, como no `IconButton`), fica fora da árvore de acessibilidade para não ser lida duas vezes.",
      },
    },
  },
  argTypes: {
    placement: { control: "select", options: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end"] },
    text: { control: "text" },
    describes: { control: "boolean" },
  },
  args: {
    text: "Baixa o comprovante em PDF",
    placement: "top",
    children: <Button variant="tonal">Baixar comprovante</Button>,
  },
  decorators: [(Story) => <div style={{ padding: "64px 160px" }}><Story /></div>],
};

export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Playground: Story = {};

export const Posicoes: Story = {
  name: "Posições",
  render: (args) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, auto)", gap: "80px 24px" }}>
      {(["top-start", "top", "top-end", "bottom-start", "bottom", "bottom-end"] as const).map((placement) => (
        <Tooltip key={placement} {...args} placement={placement} text={`Posição ${placement}`}>
          <Button variant="outlined">{placement}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};

export const TextoLongo: Story = {
  name: "Texto longo",
  args: {
    text: "O comprovante fica disponível por 30 dias depois do pagamento e pode ser baixado quantas vezes for preciso.",
    children: <Button variant="text">Saiba mais</Button>,
  },
};

export const NasBordas: Story = {
  name: "Nas bordas da tela",
  parameters: { layout: "fullscreen" },
  render: () => {
    const corner = (position: Record<string, number>) => ({ position: "absolute" as const, ...position });
    const icon = <span className="material-symbols-rounded">dark_mode</span>;
    return (
      <div style={{ position: "fixed", inset: 0, overflow: "hidden" }}>
        <span style={corner({ top: 8, left: 8 })}>
          <IconButton label="Topo à esquerda" tooltip icon={icon} />
        </span>
        <span style={corner({ top: 8, right: 8 })}>
          <IconButton label="Topo à direita, abre para baixo" tooltip icon={icon} />
        </span>
        <span style={corner({ bottom: 8, left: 8 })}>
          <IconButton label="Embaixo à esquerda" tooltip="bottom" icon={icon} />
        </span>
        <span style={corner({ bottom: 8, right: 8 })}>
          <IconButton label="Embaixo à direita, abre para cima" tooltip="bottom" icon={icon} />
        </span>
      </div>
    );
  },
};
