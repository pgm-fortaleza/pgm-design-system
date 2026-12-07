import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ReactNode } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { Dialog, type DialogProps } from "./Dialog";

const ICONS = {
  nenhum: undefined,
  delete: <span className="material-symbols-rounded">delete</span>,
  warning: <span className="material-symbols-rounded">warning</span>,
  schedule: <span className="material-symbols-rounded">schedule</span>,
  info: <span className="material-symbols-rounded">info</span>,
};

const meta: Meta<typeof Dialog> = {
  title: "Componentes/Dialog",
  component: Dialog,
  parameters: {
    docs: {
      description: {
        component:
          "Janela de diálogo modal sobre o `<dialog>` nativo (`showModal`): foco preso dentro da janela, fundo inerte, Esc e clique fora fecham (a menos que `dismissible` seja falso) e o foco volta para quem abriu.",
      },
    },
  },
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["small", "medium", "large", "fullscreen"],
      description: "Largura máxima: 400, 560 ou 760px. `fullscreen` ocupa a tela toda, com o X no início da barra e o conteúdo rolando entre a barra e as ações.",
    },
    dismissible: { control: "boolean", description: "Esc e clique no fundo fecham" },
    title: { control: "text" },
    closeLabel: { control: "text", description: "Rótulo do botão X; vazio esconde o botão" },
    icon: { control: "select", options: ["nenhum", "delete", "warning", "schedule", "info"], mapping: ICONS, description: "Ícone acima do título (diálogo básico)" },
    children: { control: "text", description: "Conteúdo" },
    open: { control: false },
    onClose: { control: false },
    actions: { control: false },
    headerActions: { control: false },
    classNames: { control: false },
  },
  args: {
    title: "Excluir item",
    closeLabel: "Fechar",
    size: "small",
    dismissible: true,
    children: "O item sai da lista e não pode ser recuperado.",
    onClose: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof Dialog>;

interface TriggerProps extends Omit<DialogProps, "open" | "actions"> {
  trigger: string;
  renderActions?(close: () => void): ReactNode;
}

function WithTrigger({ trigger, renderActions, ...args }: TriggerProps) {
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
    args.onClose();
  };

  return (
    <>
      <Button variant="tonal" onClick={() => setOpen(true)}>
        {trigger}
      </Button>
      <Dialog
        {...args}
        open={open}
        onClose={close}
        actions={
          renderActions ? (
            renderActions(close)
          ) : (
            <>
              <Button variant="text" onClick={close}>Cancelar</Button>
              <Button tone="error" onClick={close}>Excluir</Button>
            </>
          )
        }
      />
    </>
  );
}

export const Playground: Story = {
  render: ({ children, ...args }) => (
    <WithTrigger {...args} trigger="Abrir diálogo">
      <p style={{ margin: 0 }}>{children}</p>
    </WithTrigger>
  ),
};

export const Confirmacao: Story = {
  name: "Confirmação",
  render: (args) => (
    <WithTrigger {...args} trigger="Excluir item">
      <p style={{ margin: 0 }}>O item sai da listagem. Esta ação não pode ser desfeita.</p>
    </WithTrigger>
  ),
};

export const ComIcone: Story = {
  name: "Com ícone",
  args: {
    title: "Sessão expirada",
    icon: <span className="material-symbols-rounded">schedule</span>,
    closeLabel: undefined,
    dismissible: false,
  },
  render: (args) => (
    <WithTrigger
      {...args}
      trigger="Simular sessão expirada"
      renderActions={(close) => <Button onClick={close}>Entrar novamente</Button>}
    >
      <p style={{ margin: 0 }}>Por segurança, sua sessão foi encerrada. Entre novamente para continuar.</p>
    </WithTrigger>
  ),
};

export const Formulario: Story = {
  name: "Formulário",
  args: { title: "Novo período", size: "medium" },
  render: (args) => (
    <WithTrigger
      {...args}
      trigger="Cadastrar período"
      renderActions={(close) => (
        <>
          <Button variant="text" onClick={close}>Cancelar</Button>
          <Button onClick={close}>Salvar</Button>
        </>
      )}
    >
      <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        Mês de referência
        <input type="month" style={{ font: "inherit", padding: 8 }} />
      </label>
    </WithTrigger>
  ),
};

export const ConteudoLongo: Story = {
  name: "Conteúdo longo",
  args: { title: "Termos de uso", size: "large" },
  render: (args) => (
    <WithTrigger {...args} trigger="Ler termos" renderActions={(close) => <Button onClick={close}>Li e concordo</Button>}>
      {Array.from({ length: 12 }, (_, index) => (
        <p key={index} style={{ margin: 0 }}>
          {index + 1}. Este serviço disponibiliza consultas e emissão de documentos. As informações exibidas têm caráter
          informativo e não substituem documentos oficiais.
        </p>
      ))}
    </WithTrigger>
  ),
};

export const TelaCheia: Story = {
  name: "Tela cheia",
  parameters: {
    docs: {
      description: {
        story:
          "`size=\"fullscreen\"` para visualizar ou elaborar documentos. O conteúdo ocupa toda a altura livre, então um `iframe` com `height: 100%` preenche a área.",
      },
    },
  },
  args: { title: "Petição inicial.pdf", size: "fullscreen", closeLabel: "Fechar" },
  render: (args) => (
    <WithTrigger
      {...args}
      trigger="Visualizar documento"
      headerActions={
        <Button variant="text" icon={<span className="material-symbols-rounded">download</span>}>
          Baixar
        </Button>
      }
      renderActions={(close) => (
        <>
          <Button variant="text" onClick={close}>Fechar</Button>
          <Button onClick={close}>Assinar</Button>
        </>
      )}
    >
      <div
        style={{
          flex: 1,
          display: "grid",
          placeItems: "center",
          minHeight: 480,
          borderRadius: 12,
          background: "var(--pgm-sys-color-surface-container)",
          color: "var(--pgm-sys-color-on-surface-variant)",
        }}
      >
        Área do visualizador (iframe do PDF)
      </div>
    </WithTrigger>
  ),
};
