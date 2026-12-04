import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import { Avatar } from "../Avatar";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { Menu, MenuLinkItem } from "../Menu";
import { NavigationDrawer, NavigationDrawerItem } from "../NavigationDrawer";
import { TopAppBar } from "./TopAppBar";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

const meta: Meta<typeof TopAppBar> = {
  title: "Componentes/TopAppBar",
  component: TopAppBar,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Barra superior do MD3 (`small` ou `center-aligned`), com `leading` (botão de menu), `title`, conteúdo no meio (`children`, por exemplo a navegação horizontal) e `actions`. Com `sticky`, fica presa no topo e troca para a cor de rolagem quando a página rola (ou passe `scrolled` para controlar). Variáveis: `--pgm-top-app-bar-height`, `--pgm-top-app-bar-container-color`, `--pgm-top-app-bar-scrolled-container-color`, `--pgm-top-app-bar-headline-color`, `--pgm-top-app-bar-icon-color`, `--pgm-top-app-bar-leading-icon-color`, `--pgm-top-app-bar-content-justify` e `--pgm-top-app-bar-z-index`.",
      },
    },
  },
  args: { title: "Portal Admin" },
};

export default meta;

type Story = StoryObj<typeof TopAppBar>;

export const Small: Story = {
  name: "Pequena",
  render: (args) => (
    <TopAppBar
      {...args}
      leading={<IconButton label="Abrir menu" icon={symbol("menu")} />}
      actions={
        <>
          <IconButton label="Buscar" icon={symbol("search")} />
          <IconButton label="Conta" icon={<Avatar name="Maria da Silva" size="small" decorative />} />
        </>
      }
    />
  ),
};

export const CenterAligned: Story = {
  name: "Título centralizado",
  args: { variant: "center-aligned", title: "Detalhes do processo" },
  render: (args) => (
    <TopAppBar
      {...args}
      leading={<IconButton label="Voltar" icon={symbol("arrow_back")} />}
      actions={<IconButton label="Mais opções" icon={symbol("more_vert")} />}
    />
  ),
};

function DropdownLink({ label, links }: { label: string; links: { href: string; icon: string; label: string }[] }) {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button ref={anchor} variant="text" aria-haspopup="menu" aria-expanded={open} trailingIcon={symbol("arrow_drop_down")} onClick={() => setOpen((value) => !value)}>
        {label}
      </Button>
      <Menu open={open} onClose={() => setOpen(false)} anchor={anchor} label={label}>
        {links.map((link) => (
          <MenuLinkItem key={link.href} href={link.href} icon={link.icon}>
            {link.label}
          </MenuLinkItem>
        ))}
      </Menu>
    </>
  );
}

export const PublicPortal: Story = {
  name: "Portal com navegação",
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ height: 900 }}>
        <TopAppBar
          sticky
          leading={<IconButton label="Abrir menu" icon={symbol("menu")} onClick={() => setOpen(true)} />}
          title="PGM Fortaleza"
          actions={<IconButton label="Área do atendente" icon={symbol("admin_panel_settings")} />}
        >
          <Button variant="text" href="#inicio">
            Início
          </Button>
          <DropdownLink
            label="Serviços"
            links={[
              { href: "#debitos", icon: "mintmark", label: "Consultar débitos" },
              { href: "#parcelamentos", icon: "checkbook", label: "Consultar parcelamentos" },
              { href: "#servicos", icon: "info", label: "Ver todos" },
            ]}
          />
          <DropdownLink
            label="Institucional"
            links={[
              { href: "#pgm", icon: "corporate_fare", label: "A PGM" },
              { href: "#noticias", icon: "newspaper", label: "Notícias" },
            ]}
          />
          <Button variant="text" href="#contatos">
            Contatos
          </Button>
        </TopAppBar>
        <NavigationDrawer variant="modal" label="Navegação principal" closeLabel="Fechar menu" open={open} onClose={() => setOpen(false)}>
          <NavigationDrawerItem href="#inicio" icon="home" active>
            Início
          </NavigationDrawerItem>
          <NavigationDrawerItem href="#debitos" icon="mintmark">
            Consultar débitos
          </NavigationDrawerItem>
        </NavigationDrawer>
        <p style={{ padding: 24, color: "var(--pgm-sys-color-on-surface-variant)" }}>Role a página para ver a barra mudar de cor.</p>
      </div>
    );
  },
};
