import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { fn } from "storybook/test";
import { useState } from "react";
import { Button } from "../Button";
import { NavigationDrawer, NavigationDrawerDivider, NavigationDrawerGroup, NavigationDrawerItem, NavigationDrawerSection } from "./NavigationDrawer";

type Args = ComponentProps<typeof NavigationDrawer> & { width: number; showFooter: boolean };

const meta: Meta<Args> = {
  title: "Componentes/NavigationDrawer",
  component: NavigationDrawer,
  parameters: {
    docs: {
      description: {
        component:
          "Gaveta de navegação do MD3. `standard` fica no fluxo da página (telas largas); `modal` abre por cima com fundo escurecido, sobre o `<dialog>` nativo: foco preso, Esc, clique no fundo e deslizar para a esquerda fecham, e seguir um link também fecha. Itens com `active` recebem `aria-current=\"page\"`. Para menus longos, `NavigationDrawerGroup` junta itens num grupo que abre e fecha: abre sozinho quando tem a página atual e, fechado, destaca o cabeçalho; aceita `defaultOpen` ou `open` + `onOpenChange`. Para o React Router, passe `renderLink` (na gaveta ou no item). Variáveis: `--pgm-navigation-drawer-width`, `--pgm-navigation-drawer-container-color`, `--pgm-navigation-drawer-shape`, `--pgm-navigation-drawer-item-height` e `--pgm-navigation-drawer-active-indicator-color`.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["standard", "modal"], description: "`standard` no fluxo da página; `modal` por cima, com fundo" },
    label: { control: "text", description: "Nome acessível da navegação" },
    headline: { control: "text", description: "Título acima dos itens" },
    closeLabel: { control: "text", description: "Rótulo do botão de fechar (só no modal)" },
    open: { control: false },
    onClose: { control: false },
    header: { control: false },
    footer: { control: false },
    renderLink: { control: false },
    children: { control: false },
    width: { name: "largura (px)", control: { type: "range", min: 240, max: 400, step: 4 }, description: "`--pgm-navigation-drawer-width`" },
    showFooter: { name: "rodapé", control: "boolean", description: "Só na história: mostra o `footer`" },
  },
  args: { variant: "standard", label: "Navegação principal", headline: "", closeLabel: "Fechar menu", width: 300, showFooter: true, onClose: fn() },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: function Render({ width, showFooter, ...args }) {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("#debitos");
    const modal = args.variant === "modal";
    const drawer = (
      <NavigationDrawer
        {...args}
        headline={args.headline || undefined}
        open={open}
        onClose={() => {
          args.onClose?.();
          setOpen(false);
        }}
        style={{ ["--pgm-navigation-drawer-width" as string]: `${width}px` }}
        footer={
          showFooter ? (
            <Button variant="outlined" fullWidth icon={<span className="material-symbols-rounded">admin_panel_settings</span>} href="#atendente">
              Área do atendente
            </Button>
          ) : undefined
        }
      >
        <Items active={active} onSelect={setActive} />
      </NavigationDrawer>
    );
    if (modal) {
      return (
        <>
          <Button variant="tonal" icon={<span className="material-symbols-rounded">menu</span>} onClick={() => setOpen(true)}>
            Abrir menu
          </Button>
          {drawer}
        </>
      );
    }
    return (
      <div style={{ display: "flex", gap: 24, minHeight: 640, background: "var(--pgm-sys-color-surface-container)", padding: 8 }}>
        {drawer}
        <main style={{ flex: 1, borderRadius: 20, background: "var(--pgm-sys-color-surface)" }} />
      </div>
    );
  },
};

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

const groups = [
  { label: "Pedidos", icon: "inventory_2", items: [["#novo-pedido", "Novo pedido"], ["#acompanhar", "Acompanhar pedidos"], ["#aprovar", "Aprovar pedidos"]] },
  {
    label: "Cadastros",
    icon: "folder_open",
    items: [["#pessoas", "Pessoas"], ["#enderecos", "Endereços"], ["#documentos", "Tipos de documento"], ["#setores", "Setores"], ["#feriados", "Feriados"]],
  },
  { label: "Relatórios", icon: "bar_chart", items: [["#mensal", "Relatório mensal"], ["#anual", "Relatório anual"]] },
] as const;

export const Groups: Story = {
  name: "Com grupos",
  render: function Render() {
    const [active, setActive] = useState("#acompanhar");
    const item = (href: string, label: string, icon?: string) => (
      <NavigationDrawerItem
        key={href}
        href={href}
        icon={icon}
        active={active === href}
        onClick={(event) => {
          event.preventDefault();
          setActive(href);
        }}
      >
        {label}
      </NavigationDrawerItem>
    );
    return (
      <div style={{ display: "flex", gap: 24, minHeight: 640, background: "var(--pgm-sys-color-surface-container)", padding: 8 }}>
        <NavigationDrawer label="Navegação principal" style={{ ["--pgm-navigation-drawer-width" as string]: "300px" }}>
          {item("#inicio", "Início", "home")}
          {item("#caixa", "Caixa de entrada", "inbox")}
          {groups.map((group) => (
            <NavigationDrawerGroup key={group.label} label={group.label} icon={group.icon}>
              {group.items.map(([href, label]) => item(href, label))}
            </NavigationDrawerGroup>
          ))}
          <NavigationDrawerDivider />
          <NavigationDrawerSection label="Suporte">
            {item("#duvidas", "Dúvidas", "help")}
            {item("#contato", "Fale conosco", "chat")}
          </NavigationDrawerSection>
        </NavigationDrawer>
        <main style={{ flex: 1, borderRadius: 20, background: "var(--pgm-sys-color-surface)" }} />
      </div>
    );
  },
};
