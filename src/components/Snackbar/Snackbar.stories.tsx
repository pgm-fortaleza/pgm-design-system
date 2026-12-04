import type { Meta, StoryObj } from "@storybook/react-vite";
import { useCallback, useState } from "react";
import { Button } from "../Button";
import { Snackbar, SnackbarProvider, useSnackbar } from "./Snackbar";

const meta: Meta<typeof Snackbar> = {
  title: "Componentes/Snackbar",
  component: Snackbar,
  parameters: {
    docs: {
      description: {
        component:
          "Aviso rápido no rodapé da tela, que some sozinho depois de `duration` ms (4 s, ou 8 s quando tem ação). A região `role=\"status\"` fica sempre montada, para o leitor de tela anunciar cada mensagem nova. Para vários avisos na aplicação, envolva-a em `SnackbarProvider` e chame `useSnackbar().show(...)`: os avisos entram em fila e aparecem um de cada vez, com ação opcional (\"Desfazer\") e botão de fechar (`closeLabel`).",
      },
    },
  },
  argTypes: {
    message: { control: "text" },
    duration: { control: { type: "number", min: 1000, step: 500 } },
  },
  args: {
    message: "Contato salvo.",
    duration: 4000,
  },
};

export default meta;

type Story = StoryObj<typeof Snackbar>;

export const Playground: Story = {
  render: function Render(args) {
    const [message, setMessage] = useState<string | null>(null);
    const close = useCallback(() => setMessage(null), []);
    return (
      <>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button variant="tonal" onClick={() => setMessage(args.message ?? "Contato salvo.")}>Mostrar aviso</Button>
          <Button variant="outlined" onClick={() => setMessage("Notícia publicada no portal.")}>Publicar notícia</Button>
          <Button variant="outlined" onClick={() => setMessage("Não foi possível salvar. Tente novamente.")}>Simular erro</Button>
        </div>
        <Snackbar message={message} duration={args.duration} onClose={close} />
      </>
    );
  },
};

function Actions() {
  const snackbar = useSnackbar();
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Button variant="tonal" onClick={() => snackbar.show("Contato salvo.")}>
        Salvar contato
      </Button>
      <Button
        variant="outlined"
        onClick={() => snackbar.show({ message: "Notícia excluída.", action: { label: "Desfazer", onClick: () => snackbar.show("Notícia restaurada.") } })}
      >
        Excluir notícia
      </Button>
      <Button
        variant="outlined"
        onClick={() => {
          snackbar.show("Planilha enviada.");
          snackbar.show("Processando 25 linhas.");
        }}
      >
        Dois avisos seguidos
      </Button>
    </div>
  );
}

export const Fila: Story = {
  name: "Fila com ação",
  render: () => (
    <SnackbarProvider closeLabel="Fechar aviso">
      <Actions />
    </SnackbarProvider>
  ),
};
