import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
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
};

export default meta;

type Story = StoryObj<typeof BottomSheet>;

const links = ["Prefeitura de Fortaleza", "Diário Oficial do Município", "Portal da Transparência", "Ouvidoria"];

export const UsefulLinks: Story = {
  name: "Links úteis",
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="tonal" onClick={() => setOpen(true)}>
          Links úteis
        </Button>
        <BottomSheet open={open} onClose={() => setOpen(false)} title="Links úteis">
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
