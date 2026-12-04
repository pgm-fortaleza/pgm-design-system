import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType } from "react";
import { Button } from "../Button";
import { DatePicker } from "../DatePicker";
import { SegmentedButton } from "../SegmentedButton";
import { Select } from "../Select";
import { TextField } from "../TextField";
import { FormGrid, FormGridItem, FormSection, type FormGridSpan, type FormSectionVariant } from "./FormGrid";

type Args = {
  variant: FormSectionVariant;
  title: string;
  description: string;
  showAction: boolean;
  firstSpan: FormGridSpan;
  firstSpanMedium: FormGridSpan;
  width: number;
};

const SPANS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const meta: Meta<Args> = {
  title: "Componentes/FormGrid",
  component: FormGrid as unknown as ComponentType<Args>,
  subcomponents: { FormGridItem: FormGridItem as ComponentType<unknown>, FormSection: FormSection as ComponentType<unknown> },
  parameters: {
    docs: {
      description: {
        component:
          "Grade de 12 colunas dos formulários (24px entre linhas, 16px entre colunas). Cada campo vai num `FormGridItem` com `span` (largura a partir de 840px do formulário), `spanMedium` (600 a 839px; sem ele, quem tem até 6 colunas fica com 6 e o resto com 12) e `start` opcional. Abaixo de 600px, todos ocupam a linha inteira. A grade responde à largura do próprio formulário (container query), então funciona igual dentro de diálogo, painel lateral ou página. `FormSection` agrupa campos com título, descrição e ações, em cartão (`card`) ou sem borda (`plain`). Variáveis: `--pgm-form-grid-row-gap`, `--pgm-form-grid-column-gap`, `--pgm-form-section-padding`, `--pgm-form-section-container-color`, `--pgm-form-section-outline-color` e `--pgm-form-section-shape`.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["card", "plain"], description: "`FormSection` `variant`" },
    title: { name: "título", control: "text", description: "`FormSection` `title`" },
    description: { name: "descrição", control: "text", description: "`FormSection` `description`" },
    showAction: { name: "ação no cabeçalho", control: "boolean", description: "`FormSection` `actions`" },
    firstSpan: { name: "span do 1º campo", control: "select", options: SPANS, description: "`span` do CPF" },
    firstSpanMedium: { name: "spanMedium do 1º campo", control: "select", options: SPANS },
    width: { name: "largura (px)", control: { type: "range", min: 320, max: 1200, step: 20 }, description: "Só na história: largura do formulário, para ver a grade responder" },
  },
  args: {
    variant: "card",
    title: "Dados básicos",
    description: "Como constam no documento de identificação",
    showAction: false,
    firstSpan: 4,
    firstSpanMedium: 6,
    width: 960,
  },
};

export default meta;

type Story = StoryObj<Args>;

const Grid = ({ firstSpan = 4, firstSpanMedium = 6 }: { firstSpan?: FormGridSpan; firstSpanMedium?: FormGridSpan }) => (
  <FormGrid>
    <FormGridItem span={firstSpan} spanMedium={firstSpanMedium}>
      <TextField label="CPF" required defaultValue="529.982.247-25" />
    </FormGridItem>
    <FormGridItem span={8}>
      <TextField label="Nome completo" required defaultValue="Maria Fictícia da Silva" />
    </FormGridItem>
    <FormGridItem span={4}>
      <DatePicker label="Data de nascimento" value={null} onChange={() => undefined} />
    </FormGridItem>
    <FormGridItem span={4}>
      <Select label="Estado civil" value={null} onChange={() => undefined} options={["Solteira", "Casada", "Divorciada", "Viúva"]} />
    </FormGridItem>
    <FormGridItem span={4}>
      <TextField label="Telefone" defaultValue="(85) 99123-4567" />
    </FormGridItem>
    <FormGridItem span={12}>
      <TextField label="Observações" multiline rows={2} />
    </FormGridItem>
  </FormGrid>
);

export const Playground: Story = {
  render: ({ variant, title, description, showAction, firstSpan, firstSpanMedium, width }) => (
    <div style={{ width, maxWidth: "100%", resize: "horizontal", overflow: "auto" }}>
      <FormSection
        variant={variant}
        title={title || undefined}
        description={description || undefined}
        actions={showAction ? <Button variant="text">Buscar na Receita</Button> : undefined}
      >
        <Grid firstSpan={firstSpan} firstSpanMedium={firstSpanMedium} />
      </FormSection>
    </div>
  ),
};

function Cadastro() {
  return (
    <form style={{ display: "grid", gap: 24, maxWidth: 1000 }} onSubmit={(event) => event.preventDefault()}>
      <FormSection title="Tipo de pessoa">
        <SegmentedButton
          label="Tipo de pessoa"
          value="pf"
          onChange={() => undefined}
          options={[
            { value: "pf", label: "Pessoa física" },
            { value: "pj", label: "Pessoa jurídica" },
          ]}
        />
      </FormSection>
      <FormSection title="Dados básicos" description="Como constam no documento de identificação">
        <Grid />
      </FormSection>
      <FormSection title="Endereço" actions={<Button variant="text">Buscar pelo CEP</Button>}>
        <FormGrid>
          <FormGridItem span={3} spanMedium={4}>
            <TextField label="CEP" defaultValue="60060-390" />
          </FormGridItem>
          <FormGridItem span={7} spanMedium={8}>
            <TextField label="Logradouro" defaultValue="Rua Exemplo" />
          </FormGridItem>
          <FormGridItem span={2} spanMedium={4}>
            <TextField label="Número" defaultValue="100" />
          </FormGridItem>
          <FormGridItem span={6} spanMedium={8}>
            <TextField label="Bairro" defaultValue="Centro" />
          </FormGridItem>
          <FormGridItem span={6}>
            <TextField label="Complemento" />
          </FormGridItem>
        </FormGrid>
      </FormSection>
    </form>
  );
}

export const CadastroDeContribuinte: Story = {
  name: "Cadastro em seções",
  render: () => <Cadastro />,
};
