import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { Snackbar } from "../Snackbar";
import { Select } from "./Select";

const meta: Meta = {
  title: "Componentes/Select",
  parameters: {
    docs: {
      description: {
        component:
          "Select do MD3 (menu suspenso exposto) com quatro modos: único, com busca (`searchable` filtra local; `loadOptions` busca na API com espera de digitação e `minQueryLength`), múltiplo (`multiple`: checkbox nos itens e chips no campo, `maxChips` mostra \"+N\") e com grupos (`options` aceita `{ label, options }`). Recebe o objeto da API como está: `getOptionLabel`, `getOptionValue`, `getOptionDescription` e `isOptionDisabled`. Teclado do combobox do APG: setas, Home, End, Enter, Esc e letra inicial. `creatable` com `onCreateOption` oferece \"Criar …\" quando o texto digitado não existe; `optionActions` põe um menu ⋮ em cada opção (seta para a direita abre pelo teclado, seta para a esquerda ou Esc volta à lista). Use com o `Controller` do react-hook-form. Variáveis: as do `TextField`, mais `--pgm-select-menu-container-color` e `--pgm-select-menu-shape`.",
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 420, minHeight: 420 }}>{Story()}</div>],
};

export default meta;

type Story = StoryObj;

interface PlaygroundArgs {
  label: string;
  multiple: boolean;
  searchable: boolean;
  clearable: boolean;
  disabled: boolean;
  required: boolean;
  error: string;
  supportingText: string;
  placeholder: string;
  leadingIcon: string | undefined;
  density: 0 | -1 | -2;
  maxChips: number;
  withDescription: boolean;
  creatable: boolean;
  withActions: boolean;
  onAction(acao: string, opcao: string): void;
}

function PlaygroundSelect({ multiple, withDescription, error, leadingIcon, creatable, withActions, onAction, ...args }: PlaygroundArgs) {
  const [one, setOne] = useState<Unidade | null>(null);
  const [many, setMany] = useState<Unidade[]>([]);
  const [options, setOptions] = useState(UNIDADES);
  const common = {
    ...args,
    ...porUnidade,
    error: error || undefined,
    leadingIcon: leadingIcon || undefined,
    getOptionDescription: withDescription ? porUnidade.getOptionDescription : undefined,
    options,
    creatable,
    onCreateOption: (nome: string) => {
      const nova = { id: Date.now(), sigla: "NOVA", nome };
      setOptions((atual) => [...atual, nova]);
      return nova;
    },
    optionActions: withActions
      ? (unidade: Unidade) => [
          { label: "Editar", icon: "edit", onSelect: () => onAction("Editar", unidade.nome) },
          {
            label: "Excluir",
            icon: "delete",
            destructive: true,
            onSelect: () => {
              onAction("Excluir", unidade.nome);
              setOptions((atual) => atual.filter((item) => item.id !== unidade.id));
            },
          },
        ]
      : undefined,
  };
  return multiple ? (
    <Select key="multiple" {...common} multiple value={many} onChange={setMany} />
  ) : (
    <Select key="single" {...common} value={one} onChange={setOne} />
  );
}

export const Playground: StoryObj<PlaygroundArgs> = {
  argTypes: {
    label: { control: "text" },
    multiple: { control: "boolean", description: "Vários valores, com chips no campo" },
    searchable: { control: "boolean", description: "Digita para filtrar" },
    clearable: { control: "boolean", description: "Botão para limpar" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    error: { control: "text", description: "Texto de erro" },
    supportingText: { control: "text" },
    placeholder: { control: "text" },
    leadingIcon: { control: "select", options: [undefined, "search", "account_balance", "apartment"] },
    density: { control: "inline-radio", options: [0, -1, -2] },
    maxChips: { control: { type: "number", min: 1, max: 5 }, description: "Só no múltiplo: acima disso mostra \"+N\"" },
    withDescription: { name: "com descrição", control: "boolean", description: "Usa `getOptionDescription` (a sigla)" },
    creatable: { control: "boolean", description: "Oferece \"Criar …\" quando o texto digitado não existe (`onCreateOption`); liga a digitação" },
    withActions: { name: "optionActions", control: "boolean", description: "Menu ⋮ com Editar e Excluir em cada opção" },
    onAction: { table: { disable: true } },
  },
  args: {
    label: "Unidade de destino",
    multiple: false,
    searchable: false,
    clearable: true,
    disabled: false,
    required: false,
    error: "",
    supportingText: "Para onde o processo vai",
    placeholder: "",
    density: 0,
    maxChips: 2,
    withDescription: true,
    creatable: false,
    withActions: false,
    onAction: fn(),
  },
  render: (args) => <PlaygroundSelect {...args} />,
};

interface Unidade {
  id: number;
  sigla: string;
  nome: string;
  inativa?: boolean;
}

const UNIDADES: Unidade[] = [
  { id: 1, sigla: "PJ", nome: "Procuradoria Judicial" },
  { id: 2, sigla: "PF", nome: "Procuradoria Fiscal" },
  { id: 3, sigla: "PA", nome: "Procuradoria Administrativa" },
  { id: 4, sigla: "UCP", nome: "Unidade de Cadastro de Processos" },
  { id: 5, sigla: "PMA", nome: "Procuradoria do Meio Ambiente", inativa: true },
];

const porUnidade = {
  getOptionLabel: (unidade: Unidade) => unidade.nome,
  getOptionValue: (unidade: Unidade) => String(unidade.id),
  getOptionDescription: (unidade: Unidade) => unidade.sigla,
  isOptionDisabled: (unidade: Unidade) => Boolean(unidade.inativa),
};

function Unico() {
  const [value, setValue] = useState<Unidade | null>(null);
  return <Select label="Unidade de destino" options={UNIDADES} {...porUnidade} value={value} onChange={setValue} clearable supportingText="Para onde o processo vai" />;
}

export const SelecaoUnica: Story = {
  name: "Único",
  render: () => <Unico />,
};

function ComBusca() {
  const [value, setValue] = useState<Unidade | null>(UNIDADES[1]);
  return <Select label="Unidade" options={UNIDADES} {...porUnidade} searchable value={value} onChange={setValue} leadingIcon="search" />;
}

export const BuscaLocal: Story = {
  name: "Com busca",
  render: () => <ComBusca />,
};

interface Parte {
  documento: string;
  nome: string;
}

const PARTES: Parte[] = [
  { documento: "123.456.789-00", nome: "Maria Fictícia da Silva" },
  { documento: "987.654.321-00", nome: "João Exemplo Pereira" },
  { documento: "12.345.678/0001-90", nome: "Empresa Modelo Ltda." },
  { documento: "11.222.333/0001-44", nome: "Comércio Fictício S.A." },
];

const buscarPartes = (texto: string) =>
  new Promise<Parte[]>((resolve) => setTimeout(() => resolve(PARTES.filter((parte) => parte.nome.toLowerCase().includes(texto.toLowerCase()))), 600));

function NaApi() {
  const [value, setValue] = useState<Parte | null>(null);
  return (
    <Select
      label="Parte"
      loadOptions={buscarPartes}
      minQueryLength={2}
      getOptionLabel={(parte) => parte.nome}
      getOptionValue={(parte) => parte.documento}
      getOptionDescription={(parte) => parte.documento}
      value={value}
      onChange={setValue}
      supportingText="Busca na API depois de 2 letras"
    />
  );
}

export const BuscaNaApi: Story = {
  name: "Busca na API",
  render: () => <NaApi />,
};

const MARCADORES = ["Urgente", "Audiência", "Prazo fatal", "Sigiloso", "Idoso", "Recurso"].map((nome) => ({ value: nome.toLowerCase(), label: nome }));

function Multiplo() {
  const [value, setValue] = useState([MARCADORES[0], MARCADORES[2]]);
  return <Select multiple label="Marcadores" options={MARCADORES} value={value} onChange={setValue} maxChips={3} name="marcadores" />;
}

export const SelecaoMultipla: Story = {
  name: "Múltiplo",
  render: () => <Multiplo />,
};

function MultiploComBusca() {
  const [value, setValue] = useState<typeof MARCADORES>([]);
  return <Select multiple searchable label="Filtrar por marcador" options={MARCADORES} value={value} onChange={setValue} placeholder="Digite para filtrar" />;
}

export const MultiploBusca: Story = {
  name: "Múltiplo com busca",
  render: () => <MultiploComBusca />,
};

const GRUPOS = [
  { label: "Judicial", options: [{ value: "execucao", label: "Execução fiscal" }, { value: "acao", label: "Ação ordinária" }] },
  { label: "Administrativo", options: [{ value: "parecer", label: "Parecer" }, { value: "consulta", label: "Consulta" }] },
  { label: "Dívida ativa", options: [{ value: "inscricao", label: "Inscrição" }, { value: "protesto", label: "Protesto" }] },
];

function Grupos() {
  const [value, setValue] = useState<(typeof GRUPOS)[number]["options"][number] | null>(null);
  return <Select label="Assunto" options={GRUPOS} value={value} onChange={setValue} />;
}

export const ComGrupos: Story = {
  name: "Com grupos",
  render: () => <Grupos />,
};

interface Marcador {
  id: string;
  nome: string;
}

const criarMarcador = (nome: string) =>
  new Promise<Marcador>((resolve) => setTimeout(() => resolve({ id: nome.toLowerCase(), nome }), 500));

function CriacaoRapida() {
  const [options, setOptions] = useState<Marcador[]>(MARCADORES.map((item) => ({ id: item.value, nome: item.label })));
  const [value, setValue] = useState<Marcador[]>([]);
  return (
    <Select
      multiple
      creatable
      label="Marcadores"
      options={options}
      getOptionLabel={(item) => item.nome}
      getOptionValue={(item) => item.id}
      value={value}
      onChange={setValue}
      onCreateOption={async (nome) => {
        const novo = await criarMarcador(nome);
        setOptions((atual) => [...atual, novo]);
        return novo;
      }}
      supportingText="Digite um nome que não existe para criar"
    />
  );
}

export const Criavel: Story = {
  name: "Com criação rápida",
  parameters: {
    docs: {
      description: {
        story:
          "`creatable` com `onCreateOption`: a última opção vira \"Criar …\" quando nada tem exatamente o texto digitado. `onCreateOption` pode devolver a opção criada (ou uma Promise dela) para já selecioná-la; enquanto a Promise não termina, a lista mostra o progresso.",
      },
    },
  },
  render: () => <CriacaoRapida />,
};

interface Modelo {
  id: number;
  nome: string;
  proprio: boolean;
}

function AcoesPorOpcao() {
  const [modelos, setModelos] = useState<Modelo[]>([
    { id: 1, nome: "Contestação padrão", proprio: false },
    { id: 2, nome: "Manifestação sobre cálculos", proprio: false },
    { id: 3, nome: "Minha contestação de IPTU", proprio: true },
    { id: 4, nome: "Meu recurso de apelação", proprio: true },
  ]);
  const [value, setValue] = useState<Modelo | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  return (
    <>
      <Select
        label="Modelo"
        options={[
          { label: "Modelos da unidade", options: modelos.filter((item) => !item.proprio) },
          { label: "Meus modelos", options: modelos.filter((item) => item.proprio) },
        ]}
        getOptionLabel={(item) => item.nome}
        getOptionValue={(item) => String(item.id)}
        value={value}
        onChange={setValue}
        optionActions={(item) =>
          item.proprio
            ? [
                { label: "Editar", icon: "edit", onSelect: (modelo) => setAviso(`Editar "${modelo.nome}"`) },
                {
                  label: "Excluir",
                  icon: "delete",
                  destructive: true,
                  onSelect: (modelo) => {
                    setModelos((atual) => atual.filter((outro) => outro.id !== modelo.id));
                    setAviso(`"${modelo.nome}" excluído`);
                  },
                },
              ]
            : []
        }
        supportingText="Os seus modelos têm Editar e Excluir no menu ⋮"
      />
      <Snackbar message={aviso} onClose={() => setAviso(null)} />
    </>
  );
}

export const AcoesNaOpcao: Story = {
  name: "Ações por opção",
  parameters: {
    docs: {
      description: {
        story:
          "`optionActions(opção)` devolve as ações daquela opção (lista vazia esconde o ⋮). Pelo teclado: seta para a direita abre o menu da opção ativa, seta para a esquerda ou Esc volta à lista. Escolher uma ação fecha a lista.",
      },
    },
  },
  render: () => <AcoesPorOpcao />,
};

export const Estados: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <Select label="Obrigatório" required options={UNIDADES} {...porUnidade} value={null} onChange={() => {}} />
      <Select label="Com erro" options={UNIDADES} {...porUnidade} value={null} onChange={() => {}} error="Escolha a unidade" />
      <Select label="Desabilitado" options={UNIDADES} {...porUnidade} value={UNIDADES[0]} onChange={() => {}} disabled />
    </div>
  ),
};
