import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { Checkbox } from "../Checkbox";
import { ReorderableList, type ReorderableListProps } from "./ReorderableList";

interface Coluna {
  id: string;
  nome: string;
  visivel: boolean;
}

const COLUNAS: Coluna[] = [
  { id: "parte", nome: "Parte interessada", visivel: true },
  { id: "tempo", nome: "Tempo na caixa", visivel: true },
  { id: "prazo", nome: "Prazo", visivel: true },
  { id: "responsavel", nome: "Responsável atual", visivel: false },
  { id: "origem", nome: "Origem do processo", visivel: false },
  { id: "valor", nome: "Valor", visivel: false },
  { id: "audiencias", nome: "Audiências", visivel: false },
];

type Args = Pick<ReorderableListProps<Coluna>, "disabled" | "label" | "instructions"> & { comCheckbox: boolean; densidade: 0 | -1 | -2; onReorder: () => void };

const meta: Meta<Args> = {
  title: "Componentes/ReorderableList",
  component: ReorderableList as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Lista para reordenar arrastando a alça ou pelo teclado, sem dependência: na alça, espaço pega o item, as setas movem (Home e End vão para as pontas), espaço solta e Esc cancela. Cada passo é anunciado ao leitor de tela. A ordem só muda de fato no `onReorder`, ao soltar. Serve para personalizar colunas, ordenar documentos da pasta digital e a ordem do carrossel.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Nome da lista" },
    instructions: { control: "text", description: "Instruções lidas na alça" },
    disabled: { control: "boolean", description: "Trava a ordem" },
    comCheckbox: { name: "com checkbox", control: "boolean", description: "Só na história: checkbox de visibilidade em cada coluna" },
    densidade: { control: "inline-radio", options: [0, -1, -2], description: "Só na história: `data-pgm-density` no contêiner" },
    onReorder: { control: false },
  },
  args: { label: "Colunas da caixa", disabled: false, comCheckbox: true, densidade: 0, onReorder: fn() },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: function Render({ comCheckbox, densidade, onReorder, ...args }) {
    const [colunas, setColunas] = useState(COLUNAS);
    return (
      <div data-pgm-density={String(densidade)} style={{ border: "1px solid var(--pgm-sys-color-outline-variant)", borderRadius: 12, padding: "0 4px" }}>
        <ReorderableList<Coluna>
          {...args}
          items={colunas}
          getKey={(coluna) => coluna.id}
          getLabel={(coluna) => coluna.nome}
          onReorder={(next) => {
            setColunas(next);
            onReorder();
          }}
          renderItem={(coluna) =>
            comCheckbox ? (
              <Checkbox
                label={coluna.nome}
                checked={coluna.visivel}
                onChange={(event) => setColunas((lista) => lista.map((item) => (item.id === coluna.id ? { ...item, visivel: event.target.checked } : item)))}
              />
            ) : (
              <span>{coluna.nome}</span>
            )
          }
        />
      </div>
    );
  },
};
