import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { fn } from "storybook/test";
import { Avatar } from "../Avatar";
import { Search, type SearchProps, type SearchSuggestion } from "./Search";

interface Contribuinte extends SearchSuggestion {
  nome: string;
}

const PESSOAS = [
  ["Maria Exemplo da Silva", "000.111.222-33", "Rua Exemplo, 100 — Centro"],
  ["Maria Exemplo Costa", "000.555.666-77", "Rua Modelo, 45 — Aldeota"],
  ["Mariana Exemplo Lima", "000.888.999-00", "Av. Exemplo, 900 — Meireles"],
  ["João Fictício Souza", "000.222.333-44", "Rua Teste, 12 — Benfica"],
  ["Comércio Exemplo Ltda.", "00.000.000/0001-00", "Av. Modelo, 1500 — Centro"],
];

const sugestoes = (texto: string, comAvatar: boolean): Contribuinte[] => {
  const termo = texto.trim().toLowerCase();
  if (!termo) return [];
  return PESSOAS.filter(([nome, doc]) => nome.toLowerCase().includes(termo) || doc.includes(termo)).map(([nome, doc, endereco]) => ({
    key: doc,
    nome,
    label: nome,
    supportingText: `${doc.length > 14 ? "CNPJ" : "CPF"} ${doc} · ${endereco}`,
    leading: comAvatar ? <Avatar name={nome} size="small" decorative /> : undefined,
    trailing: <span className="material-symbols-rounded">north_west</span>,
  }));
};

type Args = Omit<SearchProps<Contribuinte>, "value" | "onChange" | "suggestions" | "trailing" | "leading"> & {
  comSugestoes: boolean;
  comAvatar: boolean;
  semResultado: boolean;
  textoInicial: string;
};

const meta: Meta<Args> = {
  title: "Componentes/Search",
  component: Search as unknown as Meta<Args>["component"],
  parameters: {
    docs: {
      description: {
        component:
          "Barra de busca do MD3 com sugestões enquanto digita (combobox com lista). Setas navegam, Enter escolhe a sugestão ativa ou envia a busca (`onSubmit`), Esc fecha a lista e, na segunda vez, limpa o texto. O botão de limpar aparece quando há texto. As sugestões abrem na camada do topo, sem serem cortadas por tabelas ou cartões. A busca no servidor e o atraso entre teclas ficam com a tela: ela troca `suggestions` e liga `loading`. `ref` vai para o campo; `className` e `data-*` vão para o grupo, e `inputProps` leva atributos ao campo.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Nome do campo para leitores de tela" },
    placeholder: { control: "text", description: "Texto de exemplo" },
    textoInicial: { name: "texto inicial", control: "text", description: "Só na história: valor inicial (`value`)" },
    comSugestoes: { name: "com sugestões", control: "boolean", description: "Só na história: filtra contribuintes fictícios (`suggestions`)" },
    comAvatar: { name: "com avatar", control: "boolean", description: "Só na história: avatar em cada sugestão (`leading` da sugestão)" },
    semResultado: { name: "sem resultado", control: "boolean", description: "Só na história: nenhuma sugestão encontrada" },
    loading: { control: "boolean", description: "Mostra que a busca está carregando" },
    loadingText: { control: "text", description: "Texto do carregamento" },
    emptyText: { control: "text", description: "Texto quando não há sugestões" },
    supportingText: { control: "text", description: "Texto de apoio abaixo da barra" },
    suggestionsLabel: { control: "text", description: "Nome da lista de sugestões" },
    clearLabel: { control: "text", description: "Nome do botão de limpar" },
    size: { control: "inline-radio", options: ["medium", "small"], description: "Altura: 56 px (padrão) ou 48 px (barra do topo)" },
    fullWidth: { control: "boolean", description: "Ocupa toda a largura" },
    disabled: { control: "boolean", description: "Desabilita" },
    name: { control: "text", description: "Nome do campo no formulário" },
    onSubmit: { control: false, description: "Enter sem sugestão ativa" },
    onSuggestionSelect: { control: false, description: "Sugestão escolhida" },
    inputProps: { control: false, description: "Atributos extras do campo (`data-cy`, `maxLength`)" },
  },
  args: {
    label: "Buscar contribuinte",
    placeholder: "Pesquise por nome, CPF ou CNPJ",
    textoInicial: "",
    comSugestoes: true,
    comAvatar: true,
    semResultado: false,
    loading: false,
    loadingText: "Buscando…",
    emptyText: "Nenhum contribuinte encontrado",
    supportingText: "",
    suggestionsLabel: "Sugestões",
    clearLabel: "Limpar busca",
    size: "medium",
    fullWidth: true,
    disabled: false,
    onSubmit: fn(),
    onSuggestionSelect: fn(),
  },
  decorators: [(Story) => <div style={{ maxWidth: 720, minHeight: 420 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: function Render({ comSugestoes, comAvatar, semResultado, textoInicial, supportingText, ...args }) {
    const [value, setValue] = useState(textoInicial);
    useEffect(() => setValue(textoInicial), [textoInicial]);
    const suggestions = comSugestoes ? (semResultado ? [] : sugestoes(value, comAvatar)) : undefined;
    return (
      <Search<Contribuinte>
        {...args}
        value={value}
        onChange={setValue}
        suggestions={suggestions}
        supportingText={supportingText || undefined}
        onSuggestionSelect={(item) => {
          setValue(item.nome);
          args.onSuggestionSelect?.(item);
        }}
      />
    );
  },
};

export const AreaDoContribuinte: Story = {
  name: "Área do contribuinte",
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [value, setValue] = useState("");
    const [loading, setLoading] = useState(false);
    const [suggestions, setSuggestions] = useState<Contribuinte[]>([]);
    useEffect(() => {
      if (!value.trim()) {
        setSuggestions([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      const timer = setTimeout(() => {
        setSuggestions(sugestoes(value, true));
        setLoading(false);
      }, 600);
      return () => clearTimeout(timer);
    }, [value]);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center", paddingTop: 24 }}>
        <Search<Contribuinte>
          label="Buscar contribuinte"
          placeholder="Pesquise por nome, CPF ou CNPJ"
          value={value}
          onChange={setValue}
          suggestions={suggestions}
          loading={loading}
          emptyText="Nenhum contribuinte encontrado"
          supportingText="Dúvidas sobre a Área do contribuinte? Veja a FAQ."
          fullWidth
          onSuggestionSelect={(item) => setValue(item.nome)}
        />
      </div>
    );
  },
};

export const NaBarraDoTopo: Story = {
  name: "Na barra do topo",
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [value, setValue] = useState("");
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 16px", background: "var(--pgm-sys-color-surface-container)", borderRadius: 12 }}>
        <strong style={{ flex: "0 0 auto" }}>Ágilis</strong>
        <Search<Contribuinte>
          size="small"
          label="Buscar contribuinte, CDA ou inscrição"
          placeholder="Buscar contribuinte, CDA ou inscrição"
          value={value}
          onChange={setValue}
          suggestions={sugestoes(value, false)}
          style={{ margin: "0 auto", width: "min(520px, 60%)" }}
          onSuggestionSelect={(item) => setValue(item.nome)}
        />
      </div>
    );
  },
};

export const SemSugestoes: Story = {
  name: "Sem sugestões (FAQ)",
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [value, setValue] = useState("boleto");
    const [busca, setBusca] = useState("");
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Search label="Buscar na FAQ" placeholder="Digite sua dúvida" value={value} onChange={setValue} onSubmit={setBusca} fullWidth />
        <p style={{ margin: 0 }}>{busca ? `Resultados para "${busca}"` : "Tecle Enter para buscar."}</p>
      </div>
    );
  },
};
