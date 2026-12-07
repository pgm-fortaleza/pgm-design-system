import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { Callout, type CalloutProps } from "./Callout";

type Args = Omit<CalloutProps, "actions" | "onClose" | "children" | "icon"> & {
  texto: string;
  icone: string;
  semIcone: boolean;
  comAcao: boolean;
  fechavel: boolean;
  onClose: () => void;
};

const meta: Meta<Args> = {
  title: "Componentes/Callout",
  component: Callout as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Aviso dentro do conteúdo (o MD3 não tem banner): ícone, título, texto, ações e, se quiser, botão de fechar. Os tons `info`, `success`, `warning` e `error` usam os containers semânticos; `neutral` usa a superfície. Fica parado na página e não é anunciado; com `live`, vira `role=\"alert\"` (aviso e erro) ou `role=\"status\"` (os outros) para ser lido quando aparece.",
      },
    },
  },
  argTypes: {
    tone: { control: "inline-radio", options: ["neutral", "info", "success", "warning", "error"], description: "Tom" },
    title: { control: "text", description: "Título" },
    texto: { control: "text", description: "Só na história: texto do aviso (`children`)" },
    icone: { name: "ícone", control: "text", description: "Só na história: ícone do Material Symbols (`icon`; vazio usa o do tom)" },
    semIcone: { name: "sem ícone", control: "boolean", description: "Só na história: `icon={false}`" },
    comAcao: { name: "com ação", control: "boolean", description: "Só na história: botão em `actions`" },
    fechavel: { name: "fechável", control: "boolean", description: "Só na história: `onClose`" },
    closeLabel: { control: "text", description: "Nome do botão de fechar" },
    live: { control: "boolean", description: "Anuncia quando aparece" },
  },
  args: {
    tone: "info",
    title: "Fila de processamento",
    texto: "As inscrições confirmadas entram na fila e são processadas às 19h.",
    icone: "",
    semIcone: false,
    comAcao: false,
    fechavel: false,
    closeLabel: "Fechar aviso",
    live: false,
    onClose: fn(),
  },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ texto, icone, semIcone, comAcao, fechavel, onClose, ...args }) => (
    <Callout
      {...args}
      icon={semIcone ? false : icone || undefined}
      actions={comAcao ? <Button variant="text">Ver fila</Button> : undefined}
      onClose={fechavel ? onClose : undefined}
    >
      {texto}
    </Callout>
  ),
};

export const Tons: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Callout icon="inventory_2">
        <b>2 CDAs</b> selecionadas do grupo IPTU · Total <b>R$ 3.729,45</b>
      </Callout>
      <Callout tone="info" icon="lightbulb" title="Antes de gerar o boleto">
        A primeira parcela deve ser paga para efetivar a negociação.
      </Callout>
      <Callout tone="success" title="Negociação criada">A negociação 2025.000123 foi registrada.</Callout>
      <Callout tone="warning" title="Prescrição próxima">3 CDAs prescrevem nos próximos 30 dias.</Callout>
      <Callout tone="error" title="Não foi possível gerar o boleto">O serviço do banco não respondeu. Tente de novo em alguns minutos.</Callout>
    </div>
  ),
};
