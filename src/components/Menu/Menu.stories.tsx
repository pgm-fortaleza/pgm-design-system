import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState, type ReactNode } from "react";
import { Button } from "../Button";
import { Dialog } from "../Dialog";
import { IconButton } from "../IconButton";
import { Menu, MenuDivider, MenuGroup, MenuItem, MenuLinkItem, type MenuPlacement } from "./Menu";

const meta: Meta<typeof Menu> = {
  title: "Componentes/Menu",
  component: Menu,
  parameters: {
    docs: {
      description: {
        component:
          "Menu do MD3, aberto a partir de um botão (`anchor`). Fica na camada superior da página (Popover API), então funciona dentro de `Dialog` e de tabelas com rolagem, e muda de lado quando não cabe. Teclado: setas, Home, End, letra inicial, Enter e Esc (o foco volta para o botão). Itens `checkbox` mantêm o menu aberto; os demais fecham ao escolher. Variáveis: `--pgm-menu-container-color`, `--pgm-menu-shape`, `--pgm-menu-min-width`, `--pgm-menu-max-width` e `--pgm-menu-item-label-color`.",
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Menu>;

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

function WithAnchor({
  trigger,
  placement,
  children,
}: {
  trigger(props: { ref: React.RefObject<HTMLButtonElement>; open: boolean; toggle(): void }): ReactNode;
  placement?: MenuPlacement;
  children: ReactNode;
}) {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      {trigger({ ref: anchor, open, toggle: () => setOpen((value) => !value) })}
      <Menu open={open} onClose={() => setOpen(false)} anchor={anchor} placement={placement} label="Ações do processo">
        {children}
      </Menu>
    </>
  );
}

const actions = (
  <>
    <MenuItem icon="send" shortcut="Ctrl+T">
      Tramitar
    </MenuItem>
    <MenuItem icon="share">Compartilhar</MenuItem>
    <MenuItem icon="sell" supportingText="Prazo, audiência ou urgência">
      Marcadores
    </MenuItem>
    <MenuItem icon="archive" disabled>
      Arquivar
    </MenuItem>
    <MenuDivider />
    <MenuItem icon="delete" destructive>
      Excluir
    </MenuItem>
  </>
);

export const Acoes: Story = {
  name: "Ações",
  render: () => (
    <div style={{ minHeight: 360 }}>
      <WithAnchor
        trigger={({ ref, open, toggle }) => (
          <Button ref={ref} variant="outlined" trailingIcon={symbol("arrow_drop_down")} aria-haspopup="menu" aria-expanded={open} onClick={toggle}>
            Andamentos
          </Button>
        )}
      >
        {actions}
      </WithAnchor>
    </div>
  ),
};

export const MaisOpcoes: Story = {
  name: "Mais opções",
  render: () => (
    <div style={{ display: "flex", justifyContent: "flex-end", minHeight: 360 }}>
      <WithAnchor
        placement="bottom-end"
        trigger={({ ref, open, toggle }) => (
          <IconButton ref={ref} icon={symbol("more_vert")} label="Mais opções" aria-haspopup="menu" aria-expanded={open} onClick={toggle} />
        )}
      >
        {actions}
      </WithAnchor>
    </div>
  ),
};

function SortMenu() {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [order, setOrder] = useState("prazo");
  const [show, setShow] = useState<string[]>(["urgentes"]);
  const toggle = (value: string) => setShow((current) => (current.includes(value) ? current.filter((item) => item !== value) : [...current, value]));
  const orders: Record<string, string> = { prazo: "Prazo mais próximo", recentes: "Mais recentes", antigos: "Mais antigos" };

  return (
    <div style={{ minHeight: 420 }}>
      <Button ref={anchor} variant="text" icon={symbol("sort")} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {orders[order]}
      </Button>
      <Menu open={open} onClose={() => setOpen(false)} anchor={anchor} label="Ordenar e filtrar">
        <MenuGroup label="Ordenar por">
          {Object.entries(orders).map(([value, text]) => (
            <MenuItem key={value} type="radio" checked={order === value} onSelect={() => setOrder(value)}>
              {text}
            </MenuItem>
          ))}
        </MenuGroup>
        <MenuGroup label="Mostrar">
          <MenuItem type="checkbox" checked={show.includes("urgentes")} onSelect={() => toggle("urgentes")}>
            Urgentes
          </MenuItem>
          <MenuItem type="checkbox" checked={show.includes("sigilosos")} onSelect={() => toggle("sigilosos")}>
            Sigilosos
          </MenuItem>
        </MenuGroup>
      </Menu>
    </div>
  );
}

export const OrdenarEFiltrar: Story = {
  name: "Ordenar e filtrar",
  render: () => <SortMenu />,
};

function InDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir diálogo</Button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Tramitar processo" actions={<Button onClick={() => setOpen(false)}>Concluir</Button>}>
        <p className="pgm-body-medium">O menu abre por cima do diálogo e o Esc fecha só o menu.</p>
        <WithAnchor
          trigger={({ ref, open: menuOpen, toggle }) => (
            <Button ref={ref} variant="outlined" trailingIcon={symbol("arrow_drop_down")} aria-haspopup="menu" aria-expanded={menuOpen} onClick={toggle}>
              Destino
            </Button>
          )}
        >
          <MenuItem>Procuradoria Judicial</MenuItem>
          <MenuItem>Procuradoria Fiscal</MenuItem>
          <MenuItem>Unidade de Cadastro de Processos</MenuItem>
        </WithAnchor>
      </Dialog>
    </>
  );
}

export const DentroDeDialogo: Story = {
  name: "Dentro de diálogo",
  render: () => <InDialog />,
};

export const Links: Story = {
  name: "Itens como link",
  parameters: {
    docs: {
      description: {
        story:
          "`MenuLinkItem` é um `<a role=\"menuitem\">`: abre com Enter ou espaço, fecha o menu ao navegar e aceita `target`/`rel`. Para o React Router, passe `renderLink` no `Menu` (vale para todos os itens) ou no item.",
      },
    },
  },
  render: () => (
    <div style={{ minHeight: 360 }}>
      <WithAnchor
        trigger={({ ref, open, toggle }) => (
          <Button ref={ref} variant="text" trailingIcon={symbol("arrow_drop_down")} aria-haspopup="menu" aria-expanded={open} onClick={toggle}>
            Serviços
          </Button>
        )}
      >
        <MenuLinkItem href="#debitos" icon="mintmark">
          Consultar débitos
        </MenuLinkItem>
        <MenuLinkItem href="#parcelamentos" icon="checkbook">
          Consultar parcelamentos
        </MenuLinkItem>
        <MenuLinkItem href="https://exemplo.gov.br" target="_blank" rel="noopener noreferrer" icon="local_library" trailingIcon="open_in_new">
          Biblioteca digital
        </MenuLinkItem>
        <MenuDivider />
        <MenuLinkItem href="#servicos" icon="info">
          Ver todos os serviços
        </MenuLinkItem>
      </WithAnchor>
    </div>
  ),
};
