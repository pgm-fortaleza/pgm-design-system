import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { StatusTag } from "../StatusTag";
import { Accordion, ExpandableSection, type ExpandableSectionProps } from "./ExpandableSection";

const symbol = (name: string) => <span className="material-symbols-rounded">{name}</span>;

type Args = Omit<ExpandableSectionProps, "meta" | "actions" | "leading" | "children" | "expanded"> & {
  comMeta: boolean;
  comAcoes: boolean;
  conteudo: string;
};

const meta: Meta<Args> = {
  title: "Componentes/ExpandableSection",
  component: ExpandableSection as unknown as Meta<Args>["component"],
  subcomponents: { Accordion: Accordion as ComponentType<unknown> },
  parameters: {
    docs: {
      description: {
        component:
          "Seção que expande: o título é um botão dentro de um `h3` (`headingLevel`) com `aria-expanded`, e o conteúdo vira uma região ligada a ele. `meta` (ex.: \"2 selecionadas\") e `actions` (ex.: menu ⋮) ficam à direita, fora do botão. O conteúdo só é montado aberto, ou sempre com `keepMounted`; `flush` tira o espaçamento (para tabelas). `Accordion` agrupa as seções pelo `value`: `multiple={false}` deixa uma aberta por vez, e `expanded`/`onExpandedChange` permitem \"Expandir todas\".",
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Título" },
    supportingText: { control: "text", description: "Texto de apoio" },
    conteudo: { name: "conteúdo", control: "text", description: "Só na história: conteúdo (`children`)" },
    comMeta: { name: "com meta", control: "boolean", description: "Só na história: etiqueta em `meta`" },
    comAcoes: { name: "com ações", control: "boolean", description: "Só na história: menu em `actions`" },
    defaultExpanded: { control: "boolean", description: "Começa aberta" },
    variant: { control: "inline-radio", options: ["outlined", "filled", "plain"], description: "Com borda, preenchida ou só com divisória" },
    iconPosition: { control: "inline-radio", options: ["start", "end"], description: "Lado da seta" },
    headingLevel: { control: "inline-radio", options: [2, 3, 4, 5, 6], description: "Nível do título" },
    disabled: { control: "boolean", description: "Desabilita" },
    keepMounted: { control: "boolean", description: "Mantém o conteúdo montado quando fechada" },
    flush: { control: "boolean", description: "Conteúdo sem espaçamento" },
    onExpandedChange: { control: false, description: "Avisa quando abre ou fecha" },
  },
  args: {
    title: "IPTU",
    supportingText: "4 CDAs · Total R$ 7.518,34",
    conteudo: "Tabela das CDAs do grupo.",
    comMeta: true,
    comAcoes: true,
    defaultExpanded: true,
    variant: "outlined",
    iconPosition: "start",
    headingLevel: 3,
    disabled: false,
    keepMounted: false,
    flush: false,
    onExpandedChange: fn(),
  },
  decorators: [(Story) => <div style={{ maxWidth: 720 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ comMeta, comAcoes, conteudo, ...args }) => (
    <ExpandableSection
      {...args}
      key={String(args.defaultExpanded)}
      meta={comMeta ? <StatusTag tone="info">2 selecionadas</StatusTag> : undefined}
      actions={comAcoes ? <IconButton icon={symbol("more_vert")} label="Ações do grupo IPTU" /> : undefined}
    >
      {conteudo}
    </ExpandableSection>
  ),
};

const GRUPOS = [
  { value: "iptu", title: "IPTU", sub: "4 CDAs · Total R$ 7.518,34" },
  { value: "iss", title: "ISS", sub: "5 CDAs · Total R$ 8.902,07" },
  { value: "multa", title: "Multa administrativa", sub: "2 CDAs · Total R$ 1.982,20" },
];

export const GruposPorReceita: Story = {
  name: "Grupos por tipo de receita",
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [expanded, setExpanded] = useState<string[]>(["iptu"]);
    const all = expanded.length === GRUPOS.length;
    return (
      <div style={{ display: "grid", gap: 12 }}>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Button variant="text" size="extra-small" onClick={() => setExpanded(all ? [] : GRUPOS.map((g) => g.value))}>
            {all ? "Recolher todas" : "Expandir todas"}
          </Button>
        </div>
        <Accordion expanded={expanded} onExpandedChange={setExpanded}>
          {GRUPOS.map((grupo) => (
            <ExpandableSection
              key={grupo.value}
              value={grupo.value}
              title={grupo.title}
              supportingText={grupo.sub}
              actions={<IconButton icon={symbol("more_vert")} label={`Ações do grupo ${grupo.title}`} />}
            >
              CDAs do grupo {grupo.title}.
            </ExpandableSection>
          ))}
        </Accordion>
      </div>
    );
  },
};

export const Faq: Story = {
  name: "FAQ (uma por vez)",
  parameters: { controls: { disable: true } },
  render: () => (
    <Accordion multiple={false}>
      <ExpandableSection value="boleto" variant="plain" iconPosition="end" title="Como emitir a segunda via do boleto?">
        Acesse a Área do contribuinte, busque pelo CPF ou CNPJ e escolha a CDA.
      </ExpandableSection>
      <ExpandableSection value="parcelar" variant="plain" iconPosition="end" title="Posso parcelar uma CDA ajuizada?">
        Sim. O parcelamento suspende a execução enquanto as parcelas estiverem em dia.
      </ExpandableSection>
      <ExpandableSection value="prazo" variant="plain" iconPosition="end" title="Quanto tempo leva para baixar a CDA após o pagamento?">
        Até três dias úteis depois da compensação bancária.
      </ExpandableSection>
    </Accordion>
  ),
};
