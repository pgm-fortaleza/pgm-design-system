import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { DescriptionList } from "../DescriptionList";
import { Table, type TableColumn } from "../Table";
import { PrintPage, PrintPageBreak, PrintSection, screenOnlyClassName, type PrintPageProps } from "./PrintPage";

interface Cda {
  cda: string;
  exercicio: string;
  receita: string;
  saldo: string;
}

const CDAS: Cda[] = Array.from({ length: 14 }, (_, index) => ({
  cda: `24.01.003.${String(512 + index).padStart(3, "0")}.07`,
  exercicio: String(2019 + (index % 6)),
  receita: index % 3 ? "IPTU" : "Taxa de lixo",
  saldo: `R$ ${(318.4 + index * 97.35).toFixed(2).replace(".", ",")}`,
}));

const columns: TableColumn<Cda>[] = [
  { key: "cda", header: "CDA", render: (row) => row.cda },
  { key: "exercicio", header: "Exercício", render: (row) => row.exercicio },
  { key: "receita", header: "Tipo de receita", render: (row) => row.receita },
  { key: "saldo", header: "Saldo devedor", numeric: true, render: (row) => row.saldo },
];

type Args = Omit<PrintPageProps, "header" | "footer" | "children"> & { comCabecalho: boolean; comRodape: boolean; comQuebra: boolean };

const meta: Meta<Args> = {
  title: "Componentes/PrintPage",
  component: PrintPage as unknown as Meta<Args>["component"],
  subcomponents: { PrintSection: PrintSection as ComponentType<unknown>, PrintPageBreak: PrintPageBreak as ComponentType<unknown> },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Página A4 para extratos e simulações. Na tela, mostra a folha (`preview`); na impressão, define `@page` (tamanho, orientação e margem), repete o cabeçalho e o rodapé em cada folha e, com `isolate`, imprime só ela. Força o modo claro do tema em volta (`data-pgm-mode=\"light\"`), mesmo com o app no escuro. `PrintSection` evita quebrar um bloco no meio; `PrintPageBreak` força nova folha. `screenOnlyClassName` esconde algo na impressão (como o botão Imprimir).",
      },
    },
  },
  argTypes: {
    orientation: { control: "inline-radio", options: ["portrait", "landscape"], description: "Retrato ou paisagem" },
    margin: { control: "text", description: "Margem da folha (CSS)" },
    preview: { control: "boolean", description: "Mostra como folha na tela" },
    isolate: { control: "boolean", description: "Na impressão, imprime só a página" },
    theme: { control: "select", options: [undefined, "portal", "admin", "processos", "divida"], description: "Tema (padrão: o do contêiner)" },
    comCabecalho: { name: "com cabeçalho", control: "boolean", description: "Só na história: `header`" },
    comRodape: { name: "com rodapé", control: "boolean", description: "Só na história: `footer`" },
    comQuebra: { name: "com quebra", control: "boolean", description: "Só na história: `PrintPageBreak` antes do resumo" },
  },
  args: { orientation: "portrait", margin: "15mm", preview: true, isolate: true, comCabecalho: true, comRodape: true, comQuebra: false },
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ comCabecalho, comRodape, comQuebra, ...args }) => (
    <div style={{ padding: 24, background: "var(--pgm-sys-color-surface-container)", display: "grid", gap: 16 }}>
      <div className={screenOnlyClassName} style={{ display: "flex", justifyContent: "center" }}>
        <Button icon={<span className="material-symbols-rounded">print</span>} onClick={() => window.print()}>
          Imprimir
        </Button>
      </div>
      <PrintPage
        {...args}
        header={
          comCabecalho ? (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: "2px solid var(--pgm-sys-color-primary)", paddingBottom: 8 }}>
              <div>
                <strong style={{ fontSize: 18 }}>Procuradoria Geral do Município</strong>
                <div>Extrato do contribuinte</div>
              </div>
              <span>07/12/2026</span>
            </div>
          ) : undefined
        }
        footer={comRodape ? "Documento fictício emitido pelo Ágilis Dívida. Os valores são atualizados até a data de emissão." : undefined}
      >
        <PrintSection>
          <DescriptionList
            columns={2}
            items={[
              { label: "Contribuinte", value: "Maria Exemplo da Silva" },
              { label: "CPF", value: "000.111.222-33" },
              { label: "Endereço", value: "Rua Exemplo, 100 — Centro" },
              { label: "CDAs em aberto", value: "14" },
            ]}
          />
        </PrintSection>
        <PrintSection avoidBreak={false}>
          <Table caption="CDAs do contribuinte" columns={columns} rows={CDAS} rowKey={(row) => row.cda} totals={{ saldo: "R$ 13.317,85" }} />
        </PrintSection>
        {comQuebra && <PrintPageBreak />}
        <PrintSection>
          <strong>Resumo</strong>
          <p>Saldo total de R$ 13.317,85 em 14 CDAs. Para parcelar, procure a Área do contribuinte.</p>
        </PrintSection>
      </PrintPage>
    </div>
  ),
};

export const Paisagem: Story = {
  args: { orientation: "landscape", margin: "10mm" },
  render: Playground.render,
};
