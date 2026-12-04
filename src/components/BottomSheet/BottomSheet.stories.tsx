import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { BottomSheet } from "./BottomSheet";

const meta: Meta<typeof BottomSheet> = {
  title: "Componentes/BottomSheet",
  component: BottomSheet,
  parameters: {
    docs: {
      description: {
        component:
          "Painel modal que sobe do rodapé (MD3), sobre o `<dialog>` nativo: foco preso, Esc, clique no fundo e deslizar a alça para baixo fecham (a menos que `dismissible` seja falso). Sem `title`, informe `label`. Variáveis: `--pgm-bottom-sheet-max-width`, `--pgm-bottom-sheet-container-color` e `--pgm-bottom-sheet-shape`.",
      },
    },
  },
  argTypes: {
    open: { control: false, description: "Controlado pela aplicação; na história, pelo botão" },
    onClose: { control: false },
    title: { control: "text", description: "Título no topo da folha" },
    label: { control: "text", description: "Nome acessível quando não há `title`" },
    dragHandle: { control: "boolean", description: "Alça para arrastar e fechar" },
    dismissible: { control: "boolean", description: "Esc, clique no fundo e arrastar fecham" },
    children: { control: false },
  },
  args: { title: "Links úteis", label: "Links úteis", dragHandle: true, dismissible: true, onClose: fn() },
};

export default meta;

type Story = StoryObj<typeof BottomSheet>;

const links = ["Prefeitura de Fortaleza", "Diário Oficial do Município", "Portal da Transparência", "Ouvidoria"];

export const UsefulLinks: Story = {
  name: "Links úteis",
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="tonal" onClick={() => setOpen(true)}>
          Links úteis
        </Button>
        <BottomSheet
          {...args}
          open={open}
          onClose={() => {
            args.onClose();
            setOpen(false);
          }}
        >
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 4 }}>
            {links.map((label) => (
              <li key={label}>
                <a href="#link" style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", color: "var(--pgm-sys-color-on-surface)" }}>
                  {label}
                  <span aria-hidden="true" className="material-symbols-rounded">
                    open_in_new
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </BottomSheet>
      </>
    );
  },
};

export const SemTitulo: Story = {
  name: "Sem título, só ações",
  args: { title: undefined, label: "Ações do processo" },
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="tonal" onClick={() => setOpen(true)}>
          Ações
        </Button>
        <BottomSheet {...args} open={open} onClose={() => setOpen(false)}>
          <div style={{ display: "grid", gap: 8 }}>
            <Button variant="text" onClick={() => setOpen(false)}>Tramitar</Button>
            <Button variant="text" onClick={() => setOpen(false)}>Anexar documento</Button>
            <Button variant="text" onClick={() => setOpen(false)}>Arquivar</Button>
          </div>
        </BottomSheet>
      </>
    );
  },
};
