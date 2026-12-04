import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../Button";
import { NavigationDrawer, NavigationDrawerDivider, NavigationDrawerItem, NavigationDrawerSection } from "./NavigationDrawer";

const meta: Meta<typeof NavigationDrawer> = {
  title: "Componentes/NavigationDrawer",
  component: NavigationDrawer,
  parameters: {
    docs: {
      description: {
        component:
          "Gaveta de navegação do MD3. `standard` fica no fluxo da página (telas largas); `modal` abre por cima com fundo escurecido, sobre o `<dialog>` nativo: foco preso, Esc, clique no fundo e deslizar para a esquerda fecham, e seguir um link também fecha. Itens com `active` recebem `aria-current=\"page\"`. Para o React Router, passe `renderLink` (na gaveta ou no item). Variáveis: `--pgm-navigation-drawer-width`, `--pgm-navigation-drawer-container-color`, `--pgm-navigation-drawer-shape`, `--pgm-navigation-drawer-item-height` e `--pgm-navigation-drawer-active-indicator-color`.",
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof NavigationDrawer>;

const services = [
  { href: "#debitos", icon: "mintmark", label: "Consultar débitos" },
  { href: "#parcelamentos", icon: "checkbook", label: "Consultar parcelamentos" },
  { href: "#protestos", icon: "currency_exchange", label: "Consultar protestos" },
  { href: "#assinatura", icon: "signature", label: "Validar assinatura" },
];

const institutional = [
  { href: "#pgm", icon: "corporate_fare", label: "A PGM" },
  { href: "#quem-e-quem", icon: "groups_2", label: "Quem é quem" },
  { href: "#noticias", icon: "newspaper", label: "Notícias" },
  { href: "#transparencia", icon: "table_eye", label: "Transparência" },
];

function Items({ active, onSelect }: { active: string; onSelect(href: string): void }) {
  const item = ({ href, icon, label }: { href: string; icon: string; label: string }) => (
    <NavigationDrawerItem
      key={href}
      href={href}
      icon={icon}
      active={active === href}
      onClick={(event) => {
        event.preventDefault();
        onSelect(href);
      }}
    >
      {label}
    </NavigationDrawerItem>
  );

  return (
    <>
      {item({ href: "#inicio", icon: "home", label: "Início" })}
      <NavigationDrawerSection label="Serviços">{services.map(item)}</NavigationDrawerSection>
      <NavigationDrawerSection label="Institucional">{institutional.map(item)}</NavigationDrawerSection>
      <NavigationDrawerDivider />
      {item({ href: "#duvidas", icon: "contact_support", label: "Dúvidas" })}
      {item({ href: "#contatos", icon: "contact_page", label: "Contatos" })}
    </>
  );
}

export const Standard: Story = {
  name: "Padrão",
  render: function Render() {
    const [active, setActive] = useState("#debitos");
    return (
      <div style={{ display: "flex", gap: 24, minHeight: 640, background: "var(--pgm-sys-color-surface-container)", padding: 8 }}>
        <NavigationDrawer label="Navegação principal" style={{ ["--pgm-navigation-drawer-width" as string]: "300px" }}>
          <Items active={active} onSelect={setActive} />
        </NavigationDrawer>
        <main style={{ flex: 1, borderRadius: 20, background: "var(--pgm-sys-color-surface)" }} />
      </div>
    );
  },
};

export const Modal: Story = {
  name: "Modal",
  render: function Render() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("#inicio");
    return (
      <>
        <Button variant="tonal" icon={<span className="material-symbols-rounded">menu</span>} onClick={() => setOpen(true)}>
          Abrir menu
        </Button>
        <NavigationDrawer
          variant="modal"
          label="Navegação principal"
          closeLabel="Fechar menu"
          open={open}
          onClose={() => setOpen(false)}
          footer={
            <Button variant="outlined" fullWidth icon={<span className="material-symbols-rounded">admin_panel_settings</span>} href="#atendente">
              Área do atendente
            </Button>
          }
        >
          <Items active={active} onSelect={setActive} />
        </NavigationDrawer>
      </>
    );
  },
};

export const Badges: Story = {
  name: "Com contadores",
  render: () => (
    <NavigationDrawer label="Caixa de processos" headline="Processos" style={{ ["--pgm-navigation-drawer-width" as string]: "320px" }}>
      <NavigationDrawerItem href="#entrada" icon="inbox" active badge="24">
        Caixa de entrada
      </NavigationDrawerItem>
      <NavigationDrawerItem href="#prazos" icon="schedule" badge="3">
        Prazos da semana
      </NavigationDrawerItem>
      <NavigationDrawerItem href="#arquivados" icon="archive">
        Arquivados
      </NavigationDrawerItem>
    </NavigationDrawer>
  ),
};
