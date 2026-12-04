import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ComponentProps } from "react";
import { Avatar } from "../Avatar";
import { Badge } from "../Badge";
import { Breadcrumb } from "../Breadcrumb";
import { Button } from "../Button";
import { Card, CardHeader } from "../Card";
import { IconButton } from "../IconButton";
import { NavigationDrawerDivider, NavigationDrawerItem, NavigationDrawerSection } from "../NavigationDrawer";
import { Skeleton } from "../Skeleton";
import { TopAppBar } from "../TopAppBar";
import { AppShell, AppShellMenuButton } from "./AppShell";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

type Args = ComponentProps<typeof AppShell> & { compactMode: "automático" | "largo" | "compacto"; showNavigation: boolean; navigationWidth: number };

function Navigation() {
  const [active, setActive] = useState("#carteira");
  const item = (href: string, icon: string, label: string, badge?: string) => (
    <NavigationDrawerItem
      key={href}
      href={href}
      icon={icon}
      badge={badge}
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
    <>
      {item("#inicio", "home", "Início")}
      <NavigationDrawerSection label="Dívida ativa">
        {item("#carteira", "account_balance_wallet", "Carteira de créditos")}
        {item("#contribuinte", "person_search", "Contribuinte")}
        {item("#requerimento", "assignment_add", "Requerimentos", "12")}
        {item("#protesto", "gavel", "Protesto")}
        {item("#ajuizamento", "balance", "Ajuizamento")}
      </NavigationDrawerSection>
      <NavigationDrawerDivider />
      {item("#relatorios", "bar_chart", "Relatórios")}
      {item("#configuracoes", "settings", "Configurações")}
    </>
  );
}

const Page = () => (
  <>
    <Breadcrumb items={[{ label: "Dívida ativa", href: "#divida" }, { label: "Carteira de créditos" }]} />
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 16, margin: "8px 0 24px" }}>
      <div style={{ flex: "1 1 320px" }}>
        <h1 className="pgm-headline-small" style={{ margin: 0 }}>Carteira de créditos</h1>
        <p className="pgm-body-medium" style={{ margin: "4px 0 0", color: "var(--pgm-sys-color-on-surface-variant)" }}>
          Créditos inscritos em dívida ativa, por fase.
        </p>
      </div>
      <Button variant="outlined">Exportar</Button>
      <Button icon={symbol("add")}>Nova inscrição</Button>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
      {["Acervo", "Em negociação", "Protestado"].map((title) => (
        <Card key={title}>
          <CardHeader title={title} />
          <Skeleton width="60%" />
        </Card>
      ))}
    </div>
    <Card style={{ marginTop: 24 }}>
      {Array.from({ length: 8 }, (_, index) => (
        <Skeleton key={index} />
      ))}
    </Card>
  </>
);

const meta: Meta<Args> = {
  title: "Componentes/AppShell",
  component: AppShell,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Esqueleto da aplicação dos Ágilis e do Portal Admin: barra superior (`topBar`, normalmente um `TopAppBar`), gaveta de navegação de 280px (`navigation`, os `NavigationDrawerItem`) e conteúdo em superfície clara com canto de 28px e margem de 32px. Abaixo de `compactBreakpoint` (840px), a gaveta vira modal: coloque `<AppShellMenuButton />` no `leading` da barra, que só aparece nesse modo e abre a gaveta; seguir um link fecha. `useAppShell()` dá `compact`, `navigationOpen` e as funções de abrir e fechar a qualquer componente dentro. Tem link \"Pular para o conteúdo\" para teclado. Variáveis: `--pgm-app-shell-navigation-width`, `--pgm-app-shell-container-color`, `--pgm-app-shell-content-color`, `--pgm-app-shell-content-shape`, `--pgm-app-shell-content-padding`, `--pgm-app-shell-compact-content-padding`, `--pgm-app-shell-min-height` e `--pgm-app-shell-top-bar-z-index`.",
      },
    },
  },
  argTypes: {
    compactMode: { name: "modo", control: "inline-radio", options: ["automático", "largo", "compacto"], description: "`compact`: automático segue `compactBreakpoint`" },
    compactBreakpoint: { control: { type: "number", min: 600, max: 1440, step: 20 }, description: "Largura em que a gaveta vira modal" },
    showNavigation: { name: "com navegação", control: "boolean", description: "Só na história: sem `navigation`, o conteúdo ocupa a largura toda" },
    navigationWidth: { name: "largura da gaveta (px)", control: { type: "range", min: 240, max: 360, step: 4 }, description: "`--pgm-app-shell-navigation-width`" },
    navigationLabel: { control: "text" },
    navigationHeadline: { control: "text" },
    closeNavigationLabel: { control: "text" },
    skipLinkLabel: { control: "text" },
    topBar: { control: false },
    navigation: { control: false },
    navigationHeader: { control: false },
    navigationFooter: { control: false },
    renderLink: { control: false },
    compact: { control: false },
    navigationOpen: { control: false },
    onNavigationOpenChange: { control: false },
    children: { control: false },
  },
  args: {
    compactMode: "automático",
    compactBreakpoint: 840,
    showNavigation: true,
    navigationWidth: 280,
    navigationLabel: "Navegação principal",
    navigationHeadline: "",
    closeNavigationLabel: "Fechar menu",
    skipLinkLabel: "Pular para o conteúdo",
  },
};

export default meta;

type Story = StoryObj<Args>;

const topBar = (
  <TopAppBar
    title="Ágilis Dívida"
    leading={<AppShellMenuButton />}
    actions={
      <>
        <IconButton label="Buscar" icon={symbol("search")} />
        <Badge count={3} label="3 notificações novas">
          <IconButton label="Notificações" icon={symbol("notifications")} />
        </Badge>
        <IconButton label="Conta" icon={<Avatar name="Maria Fictícia da Silva" size="small" decorative />} />
      </>
    }
  />
);

export const Playground: Story = {
  render: ({ compactMode, showNavigation, navigationWidth, navigationHeadline, style, ...args }) => (
    <AppShell
      {...args}
      key={compactMode}
      compact={compactMode === "automático" ? undefined : compactMode === "compacto"}
      navigationHeadline={navigationHeadline || undefined}
      topBar={topBar}
      navigation={showNavigation ? <Navigation /> : undefined}
      style={{ ...style, ["--pgm-app-shell-navigation-width" as string]: `${navigationWidth}px` }}
    >
      <Page />
    </AppShell>
  ),
};

export const NoCelular: Story = {
  name: "No celular",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render: () => (
    <AppShell topBar={topBar} navigation={<Navigation />}>
      <Page />
    </AppShell>
  ),
};
