import { render } from "@testing-library/react";
import { createRef, type ReactElement, type Ref } from "react";
import { describe, expect, it } from "vitest";
import * as ui from ".";

const noop = () => {};
const PROPS = { className: "pgm-alvo", style: { marginTop: "7px" }, "data-cy": "alvo" } as const;

type Kind = "root" | "control" | "group";
type Case = [name: string, kind: Kind, build: (ref: Ref<never>) => ReactElement];

const anchor = { current: document.createElement("button") };

const CASES: Case[] = [
  ["ActionBar", "root", (ref) => <ui.ActionBar ref={ref} title="2 selecionados" {...PROPS} />],
  ["TableContainer", "root", (ref) => <ui.TableContainer ref={ref} caption="Processos" {...PROPS}><tbody /></ui.TableContainer>],
  ["TableToolbar", "root", (ref) => <ui.TableToolbar ref={ref} {...PROPS} />],
  ["TableHead", "root", (ref) => <table><ui.TableHead ref={ref} {...PROPS} /></table>],
  ["TableBody", "root", (ref) => <table><ui.TableBody ref={ref} {...PROPS} /></table>],
  ["TableFooter", "root", (ref) => <table><ui.TableFooter ref={ref} {...PROPS} /></table>],
  ["TableRow", "root", (ref) => <table><tbody><ui.TableRow ref={ref} {...PROPS} /></tbody></table>],
  ["TableCell", "root", (ref) => <table><tbody><tr><ui.TableCell ref={ref} {...PROPS}>1</ui.TableCell></tr></tbody></table>],
  ["TableCheckboxCell", "root", (ref) => <table><tbody><tr><ui.TableCheckboxCell ref={ref} label="Selecionar" checked={false} onChange={noop} {...PROPS} /></tr></tbody></table>],
  ["AppShell", "root", (ref) => <ui.AppShell ref={ref} compact={false} {...PROPS}>Conteúdo</ui.AppShell>],
  ["AppShellMenuButton", "root", (ref) => <ui.AppShell compact navigation={<ui.NavigationDrawerItem href="/">Início</ui.NavigationDrawerItem>} topBar={<ui.AppShellMenuButton ref={ref} {...PROPS} />}>Conteúdo</ui.AppShell>],
  ["Card", "root", (ref) => <ui.Card ref={ref} {...PROPS}>Conteúdo</ui.Card>],
  ["CardHeader", "root", (ref) => <ui.CardHeader ref={ref} title="Dados" {...PROPS} />],
  ["CardActions", "root", (ref) => <ui.CardActions ref={ref} {...PROPS} />],
  ["DescriptionList", "root", (ref) => <ui.DescriptionList ref={ref} items={[{ label: "Exercício", value: "2026" }]} {...PROPS} />],
  ["FAB", "root", (ref) => <ui.FAB ref={ref} icon="add" label="Novo" extended {...PROPS} />],
  ["FormGrid", "root", (ref) => <ui.FormGrid ref={ref} {...PROPS} />],
  ["FormGridItem", "root", (ref) => <ui.FormGrid><ui.FormGridItem ref={ref} span={6} {...PROPS} /></ui.FormGrid>],
  ["FormSection", "root", (ref) => <ui.FormSection ref={ref} title="Endereço" {...PROPS} />],
  ["List", "root", (ref) => <ui.List ref={ref} {...PROPS}><ui.ListItem>Item</ui.ListItem></ui.List>],
  ["ListItem", "root", (ref) => <ui.List><ui.ListItem ref={ref} {...PROPS}>Item</ui.ListItem></ui.List>],
  ["Avatar", "root", (ref) => <ui.Avatar ref={ref} name="Maria da Silva" {...PROPS} />],
  ["Badge", "root", (ref) => <ui.Badge ref={ref} count={3} {...PROPS} />],
  ["BottomSheet", "root", (ref) => <ui.BottomSheet ref={ref} open onClose={noop} label="Filtros" {...PROPS}>Conteúdo</ui.BottomSheet>],
  ["Breadcrumb", "root", (ref) => <ui.Breadcrumb ref={ref} items={[{ label: "Início", href: "/" }, { label: "Processos" }]} {...PROPS} />],
  ["Button", "root", (ref) => <ui.Button ref={ref} {...PROPS}>Salvar</ui.Button>],
  ["Checkbox", "control", (ref) => <ui.Checkbox ref={ref} label="Sigiloso" {...PROPS} />],
  ["Chip", "root", (ref) => <ui.Chip ref={ref} {...PROPS}>Audiência</ui.Chip>],
  ["CircularProgress", "root", (ref) => <ui.CircularProgress ref={ref} label="Carregando" {...PROPS} />],
  ["DatePicker", "control", (ref) => <ui.DatePicker ref={ref} label="Data" value={null} onChange={noop} {...PROPS} />],
  ["DateRangePicker", "control", (ref) => <ui.DateRangePicker ref={ref} label="Período" value={{ start: null, end: null }} onChange={noop} {...PROPS} />],
  ["DetailHeader", "root", (ref) => <ui.DetailHeader ref={ref} title="CDA 24.01.003.512.07" {...PROPS} />],
  ["MetricCard", "root", (ref) => <ui.MetricCard ref={ref} label="Acervo" value="R$ 4,8 bi" {...PROPS} />],
  ["RichTooltip", "root", (ref) => <ui.RichTooltip ref={ref} text="Explica o cálculo" {...PROPS}><button type="button">Saldo</button></ui.RichTooltip>],
  ["Search", "group", (ref) => <ui.Search ref={ref} label="Buscar" value="" onChange={noop} {...PROPS} />],
  ["SplitButton", "root", (ref) => <ui.SplitButton ref={ref} menu={<ui.MenuItem>Detalhado</ui.MenuItem>} {...PROPS}>Gerar extrato</ui.SplitButton>],
  ["Accordion", "root", (ref) => <ui.Accordion ref={ref} {...PROPS}><ui.ExpandableSection value="a" title="A" /></ui.Accordion>],
  ["Callout", "root", (ref) => <ui.Callout ref={ref} {...PROPS}>Aviso</ui.Callout>],
  ["ExpandableSection", "root", (ref) => <ui.ExpandableSection ref={ref} title="IPTU" {...PROPS} />],
  ["FileItem", "root", (ref) => <ui.FileItem ref={ref} name="termo.pdf" {...PROPS} />],
  ["FileUpload", "group", (ref) => <ui.FileUpload ref={ref} onFilesAdd={noop} {...PROPS} />],
  ["Stepper", "root", (ref) => <ui.Stepper ref={ref} steps={[{ label: "A" }, { label: "B" }]} active={0} {...PROPS} />],
  ["Timeline", "root", (ref) => <ui.Timeline ref={ref} {...PROPS}><ui.TimelineItem title="A" /></ui.Timeline>],
  ["TimelineGroup", "root", (ref) => <ui.Timeline><ui.TimelineGroup ref={ref} label="Hoje" {...PROPS}><ui.TimelineItem title="A" /></ui.TimelineGroup></ui.Timeline>],
  ["TimelineItem", "root", (ref) => <ui.Timeline><ui.TimelineItem ref={ref} title="A" {...PROPS} /></ui.Timeline>],
  ["Carousel", "root", (ref) => <ui.Carousel ref={ref} label="Novidades" {...PROPS}><ui.CarouselItem>A</ui.CarouselItem></ui.Carousel>],
  ["CarouselItem", "root", (ref) => <ui.Carousel label="Novidades"><ui.CarouselItem ref={ref} {...PROPS}>A</ui.CarouselItem></ui.Carousel>],
  ["ReorderableList", "root", (ref) => <ui.ReorderableList ref={ref} items={["a"]} getKey={(i: string) => i} getLabel={(i: string) => i} renderItem={(i: string) => i} onReorder={noop} {...PROPS} />],
  ["SideSheet", "root", (ref) => <ui.SideSheet ref={ref} open onClose={noop} title="Filtros" {...PROPS} />],
  ["TaskProgress", "root", (ref) => <ui.TaskProgress ref={ref} title="Tramitando" total={2} completed={1} {...PROPS} />],
  ["PrintPage", "root", (ref) => <ui.PrintPage ref={ref} {...PROPS}>Extrato</ui.PrintPage>],
  ["PrintPageBreak", "root", (ref) => <ui.PrintPageBreak ref={ref} {...PROPS} />],
  ["PrintSection", "root", (ref) => <ui.PrintSection ref={ref} {...PROPS}>A</ui.PrintSection>],
  ["BarChart", "root", (ref) => <ui.BarChart ref={ref} label="A" categories={["Jan"]} series={[{ key: "a", label: "A", data: [1] }]} {...PROPS} />],
  ["BarList", "root", (ref) => <ui.BarList ref={ref} items={[{ key: "a", label: "A", value: 1 }]} {...PROPS} />],
  ["ChartLegend", "root", (ref) => <ui.ChartLegend ref={ref} items={[{ label: "A", color: "red" }]} {...PROPS} />],
  ["DonutChart", "root", (ref) => <ui.DonutChart ref={ref} label="A" segments={[{ key: "a", label: "A", value: 1 }]} {...PROPS} />],
  ["LineChart", "root", (ref) => <ui.LineChart ref={ref} label="A" categories={["Jan"]} series={[{ key: "a", label: "A", data: [1] }]} {...PROPS} />],
  ["Dialog", "root", (ref) => <ui.Dialog ref={ref} open onClose={noop} title="Excluir" {...PROPS}>Conteúdo</ui.Dialog>],
  ["EmptyState", "root", (ref) => <ui.EmptyState ref={ref} title="Nada por aqui" {...PROPS} />],
  ["Icon", "root", (ref) => <ui.Icon ref={ref} name="search" {...PROPS} />],
  ["IconButton", "root", (ref) => <ui.IconButton ref={ref} icon="search" label="Buscar" {...PROPS} />],
  ["LinearProgress", "root", (ref) => <ui.LinearProgress ref={ref} label="Carregando" {...PROPS} />],
  ["Menu", "root", (ref) => <ui.Menu ref={ref} open onClose={noop} anchor={anchor} {...PROPS}><ui.MenuItem>Editar</ui.MenuItem></ui.Menu>],
  ["MenuItem", "root", (ref) => <ui.Menu open onClose={noop} anchor={anchor}><ui.MenuItem ref={ref} {...PROPS}>Editar</ui.MenuItem></ui.Menu>],
  ["MenuLinkItem", "root", (ref) => <ui.Menu open onClose={noop} anchor={anchor}><ui.MenuLinkItem ref={ref} href="/a" {...PROPS}>Abrir</ui.MenuLinkItem></ui.Menu>],
  ["NavigationDrawer", "root", (ref) => <ui.NavigationDrawer ref={ref} label="Menu" {...PROPS}><ui.NavigationDrawerItem href="/">Início</ui.NavigationDrawerItem></ui.NavigationDrawer>],
  ["NavigationDrawerItem", "root", (ref) => <ui.NavigationDrawer label="Menu"><ui.NavigationDrawerItem ref={ref} href="/" {...PROPS}>Início</ui.NavigationDrawerItem></ui.NavigationDrawer>],
  ["NavigationDrawerGroup", "root", (ref) => <ui.NavigationDrawer label="Menu"><ui.NavigationDrawerGroup ref={ref} label="Grupo" {...PROPS}><ui.NavigationDrawerItem href="/">Início</ui.NavigationDrawerItem></ui.NavigationDrawerGroup></ui.NavigationDrawer>],
  ["NavigationDrawerSection", "root", (ref) => <ui.NavigationDrawer label="Menu"><ui.NavigationDrawerSection ref={ref} label="Seção" {...PROPS}><ui.NavigationDrawerItem href="/">Início</ui.NavigationDrawerItem></ui.NavigationDrawerSection></ui.NavigationDrawer>],
  ["NavigationRail", "root", (ref) => <ui.NavigationRail ref={ref} label="Menu" sections={[{ key: "s", label: "Seção", items: [{ key: "i", label: "Início", href: "/", icon: "home" }] }]} {...PROPS} />],
  ["Pagination", "root", (ref) => <ui.Pagination ref={ref} page={1} perPage={10} total={30} onChange={noop} {...PROPS} />],
  ["Pill", "root", (ref) => <ui.Pill ref={ref} selected={false} onChange={noop} {...PROPS}>Urgente</ui.Pill>],
  ["Radio", "control", (ref) => <ui.Radio ref={ref} label="Sim" value="s" {...PROPS} />],
  ["RadioGroup", "group", (ref) => <ui.RadioGroup ref={ref} label="Tipo" name="tipo" options={[{ value: "a", label: "A" }]} {...PROPS} />],
  ["RangeField", "group", (ref) => <ui.RangeField ref={ref} label="Valores" value={{ from: null, to: null }} onChange={noop} {...PROPS} />],
  ["SegmentedButton", "root", (ref) => <ui.SegmentedButton ref={ref} label="Escopo" value="a" onChange={noop} options={[{ value: "a", label: "A" }, { value: "b", label: "B" }]} {...PROPS} />],
  ["Select", "control", (ref) => <ui.Select ref={ref} label="Assunto" value={null} onChange={noop} options={["A", "B"]} {...PROPS} />],
  ["Skeleton", "root", (ref) => <ui.Skeleton ref={ref} {...PROPS} />],
  ["Snackbar", "root", (ref) => <ui.Snackbar ref={ref} message="Salvo" onClose={noop} {...PROPS} />],
  ["StatusTag", "root", (ref) => <ui.StatusTag ref={ref} {...PROPS}>Ativo</ui.StatusTag>],
  ["Switch", "control", (ref) => <ui.Switch ref={ref} label="Avisos" {...PROPS} />],
  ["Table", "root", (ref) => <ui.Table ref={ref} caption="Processos" columns={[{ key: "n", header: "Número", render: (row: { n: string }) => row.n }]} rows={[{ n: "1" }]} rowKey={(row) => row.n} {...PROPS} />],
  ["Tabs", "root", (ref) => <ui.Tabs ref={ref} items={[{ value: "a", label: "A", content: "Conteúdo" }]} value="a" onChange={noop} {...PROPS} />],
  ["TextField", "control", (ref) => <ui.TextField ref={ref} label="Nome" {...PROPS} />],
  ["TopAppBar", "root", (ref) => <ui.TopAppBar ref={ref} title="Portal" {...PROPS} />],
];

describe("repasse de ref, className, style e atributos", () => {
  it("cobre todos os componentes exportados", () => {
    const exported = Object.entries(ui)
      .filter(([name, value]) => /^[A-Z]/.test(name) && (typeof value === "function" || typeof value === "object"))
      .map(([name]) => name);
    const covered = new Set(CASES.map(([name]) => name));
    const ignored = new Set(["CATEGORICAL_COLORS", "CHART_COLOR_FAMILIES", "LEGACY_CATEGORICAL_VARIABLES", "MenuDivider", "MenuGroup", "NavigationDrawerDivider", "SnackbarProvider", "Tooltip"]);
    expect(exported.filter((name) => !covered.has(name) && !ignored.has(name))).toEqual([]);
  });

  it.each(CASES)("%s", (_, kind, build) => {
    const ref = createRef<HTMLElement>();
    const { baseElement } = render(build(ref as Ref<never>));
    const target = baseElement.querySelector<HTMLElement>('[data-cy="alvo"]');
    const styled = baseElement.querySelector<HTMLElement>(".pgm-alvo");

    expect(ref.current).toBeInstanceOf(HTMLElement);
    expect(target).not.toBeNull();
    expect(styled).not.toBeNull();
    expect(styled!.style.marginTop).toBe("7px");

    if (kind === "root") {
      expect(target).toBe(ref.current);
      expect(styled).toBe(ref.current);
    } else if (kind === "control") {
      expect(ref.current!.matches("input, button, textarea, [role=combobox]")).toBe(true);
      expect(target).toBe(ref.current);
    } else {
      expect(ref.current!.matches("input")).toBe(true);
      expect(target).toBe(styled);
    }
  });
});

describe("tipos de ref", () => {
  it("TextField aceita ref de input e de textarea", () => {
    const input = createRef<HTMLInputElement>();
    const area = createRef<HTMLTextAreaElement>();
    render(
      <>
        <ui.TextField ref={input} label="Nome" />
        <ui.TextField ref={area} label="Observação" multiline />
      </>,
    );
    expect(input.current).toBeInstanceOf(HTMLInputElement);
    expect(area.current).toBeInstanceOf(HTMLTextAreaElement);
  });
});
