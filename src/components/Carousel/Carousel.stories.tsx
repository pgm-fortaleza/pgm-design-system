import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { Dialog } from "../Dialog";
import { Carousel, CarouselItem, type CarouselProps } from "./Carousel";

const NOVIDADES = [
  { titulo: "Nova caixa de processos", texto: "Filtros em chips, busca com sugestões e seleção de todos os resultados.", icone: "inbox", cor: "var(--pgm-sys-color-primary-container)" },
  { titulo: "Assinatura em lote", texto: "Assine vários documentos de uma vez e acompanhe o progresso no canto da tela.", icone: "signature", cor: "var(--pgm-sys-color-secondary-container)" },
  { titulo: "Painel semanal", texto: "Indicadores da sua unidade com comparação à semana anterior.", icone: "monitoring", cor: "var(--pgm-sys-color-tertiary-container)" },
  { titulo: "Modo escuro", texto: "Ative pelo menu do usuário. A preferência fica salva no navegador.", icone: "dark_mode", cor: "var(--pgm-sys-color-surface-container-highest)" },
];

const slide = (item: (typeof NOVIDADES)[number]) => (
  <CarouselItem key={item.titulo} style={{ background: item.cor, padding: 24, minHeight: 200 }}>
    <span className="material-symbols-rounded" aria-hidden="true" style={{ fontSize: 40 }}>{item.icone}</span>
    <h3 style={{ margin: "12px 0 4px" }}>{item.titulo}</h3>
    <p style={{ margin: 0 }}>{item.texto}</p>
  </CarouselItem>
);

type Args = Omit<CarouselProps, "children" | "index"> & { quantidade: number };

const meta: Meta<Args> = {
  title: "Componentes/Carousel",
  component: Carousel as unknown as Meta<Args>["component"],
  subcomponents: { CarouselItem: CarouselItem as ComponentType<unknown> },
  parameters: {
    docs: {
      description: {
        component:
          "Carrossel do MD3 com rolagem nativa (encaixe por item), sem dependência, no lugar do `react-elastic-carousel`. Botões anterior e próximo, indicador por pontos e setas do teclado. Cada `CarouselItem` é um slide com nome \"1 de 4\"; os que não estão à mostra ficam fora do foco e do leitor de tela. `itemWidth` menor que 100% mostra o próximo item espiando (multi-browse). Não troca sozinho.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Nome do carrossel" },
    quantidade: { control: { type: "range", min: 1, max: 4 }, description: "Só na história: quantos slides" },
    itemWidth: { control: "text", description: "Largura de cada item (padrão 100%)" },
    gap: { control: "text", description: "Espaço entre itens" },
    showControls: { control: "boolean", description: "Botões anterior e próximo" },
    showIndicator: { control: "boolean", description: "Pontos" },
    previousLabel: { control: "text", description: "Nome do botão anterior" },
    nextLabel: { control: "text", description: "Nome do botão próximo" },
    onIndexChange: { control: false },
  },
  args: {
    label: "Novidades",
    quantidade: 4,
    itemWidth: "100%",
    gap: "8px",
    showControls: true,
    showIndicator: true,
    previousLabel: "Anterior",
    nextLabel: "Próximo",
    onIndexChange: fn(),
  },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ quantidade, ...args }) => <Carousel {...args}>{NOVIDADES.slice(0, quantidade).map(slide)}</Carousel>,
};

export const MultiBrowse: Story = {
  name: "Com o próximo espiando",
  args: { itemWidth: "80%" },
  render: Playground.render,
};

export const NovidadesNoDialogo: Story = {
  name: "Novidades no diálogo",
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Ver novidades</Button>
        <Dialog open={open} onClose={() => setOpen(false)} title="Novidades do Ágilis" actions={<Button onClick={() => setOpen(false)}>Entendi</Button>}>
          <Carousel label="Novidades">{NOVIDADES.map(slide)}</Carousel>
        </Dialog>
      </>
    );
  },
};
