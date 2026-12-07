import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { MenuDivider, MenuItem } from "../Menu";
import { SplitButton, type SplitButtonProps } from "./SplitButton";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

type Args = Omit<SplitButtonProps, "menu" | "icon"> & { comIcone: boolean; label: string };

const EXTRATOS = (
  <>
    <MenuItem icon="receipt_long">Extrato completo</MenuItem>
    <MenuItem icon="list_alt">Extrato detalhado</MenuItem>
    <MenuItem icon="filter_alt">Extrato do resultado</MenuItem>
    <MenuDivider />
    <MenuItem icon="table_view">Exportar planilha</MenuItem>
  </>
);

const meta: Meta<Args> = {
  title: "Componentes/SplitButton",
  component: SplitButton as unknown as Meta<Args>["component"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Botão dividido do MD3: a ação mais comum à esquerda e, à direita, a seta que abre um `Menu` com as variações (`menu`, com `MenuItem`). Os dois lados têm a mesma variante, tom e tamanho; o lado da seta fica redondo enquanto o menu está aberto. `ref`, `className` e `data-*` vão para o grupo; use `buttonProps` e `menuButtonProps` para pôr `data-cy` em cada botão.",
      },
    },
  },
  argTypes: {
    label: { name: "texto", control: "text", description: "Só na história: texto da ação principal (`children`)" },
    comIcone: { name: "com ícone", control: "boolean", description: "Só na história: ícone na ação principal (`icon`)" },
    variant: { control: "inline-radio", options: ["filled", "tonal", "outlined", "elevated"], description: "Variante dos dois botões" },
    tone: { control: "inline-radio", options: ["default", "error"], description: "Tom (destrutivo com `error`)" },
    size: { control: "select", options: ["extra-small", "small", "medium", "large", "extra-large"], description: "Tamanho" },
    density: { control: "inline-radio", options: [0, -1, -2], description: "Densidade" },
    disabled: { control: "boolean", description: "Desabilita os dois lados" },
    menuDisabled: { control: "boolean", description: "Desabilita só o menu" },
    menuLabel: { control: "text", description: "Nome do botão da seta" },
    menuPlacement: { control: "select", options: ["bottom-end", "bottom-start", "top-end", "top-start"], description: "Onde o menu abre" },
    type: { control: "inline-radio", options: ["button", "submit", "reset"], description: "Tipo da ação principal" },
    onClick: { control: false, description: "Clique na ação principal" },
    buttonProps: { control: false, description: "Atributos extras da ação principal (`data-cy`, `form`, `name`)" },
    menuButtonProps: { control: false, description: "Atributos extras do botão da seta" },
  },
  args: {
    label: "Gerar extrato",
    comIcone: true,
    variant: "filled",
    tone: "default",
    size: "small",
    density: 0,
    disabled: false,
    menuDisabled: false,
    menuLabel: "Mais opções",
    menuPlacement: "bottom-end",
    type: "button",
    onClick: fn(),
  },
  decorators: [(Story) => <div style={{ padding: "16px 16px 240px" }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ label, comIcone, ...args }) => (
    <SplitButton {...args} icon={comIcone ? symbol("receipt_long") : undefined} menu={EXTRATOS}>
      {label}
    </SplitButton>
  ),
};

export const Variantes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
      {(["filled", "tonal", "outlined", "elevated"] as const).map((variant) => (
        <SplitButton key={variant} variant={variant} menu={EXTRATOS}>
          {variant}
        </SplitButton>
      ))}
    </div>
  ),
};

export const Tamanhos: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
      {(["extra-small", "small", "medium", "large", "extra-large"] as const).map((size) => (
        <SplitButton key={size} size={size} variant="tonal" icon={symbol("send")} menu={<MenuItem>Tramitar com prazo</MenuItem>}>
          Tramitar
        </SplitButton>
      ))}
    </div>
  ),
};

export const NoDetalheDaCDA: Story = {
  name: "No detalhe da CDA",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <SplitButton variant="outlined" icon={symbol("history")} menu={<><MenuItem>Histórico de fases</MenuItem><MenuItem>Histórico de saldo</MenuItem></>}>
        Histórico
      </SplitButton>
      <SplitButton icon={symbol("download")} menu={<><MenuItem icon="picture_as_pdf">CDA em PDF</MenuItem><MenuItem icon="description">Certidão com débitos</MenuItem></>}>
        Baixar CDA
      </SplitButton>
    </div>
  ),
};
