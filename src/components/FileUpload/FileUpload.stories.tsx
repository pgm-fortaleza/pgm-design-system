import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useRef, useState } from "react";
import { fn } from "storybook/test";
import { Select } from "../Select";
import { FileItem } from "./FileItem";
import { FileUpload, type FileUploadItem, type FileUploadProps } from "./FileUpload";

type Args = Omit<FileUploadProps, "onFilesAdd" | "files" | "onRemove" | "onPreview" | "onRetry" | "error" | "maxSize"> & {
  maxSizeMb: number;
  comTipo: boolean;
  simularEnvio: boolean;
  erro: string;
  onPreview: () => void;
};

const TIPOS = ["Termo de reconhecimento", "Documento de identificação", "Procuração", "Comprovante de endereço"];

const INICIAIS: FileUploadItem[] = [{ key: "termo", name: "termo-assinado.pdf", size: 820 * 1024, type: "application/pdf", meta: "820 KB · agora" }];

const meta: Meta<Args> = {
  title: "Componentes/FileUpload",
  component: FileUpload as unknown as Meta<Args>["component"],
  subcomponents: { FileItem: FileItem as ComponentType<unknown> },
  parameters: {
    docs: {
      description: {
        component:
          "Envio de arquivos: área para arrastar ou o botão \"selecione no computador\" (ou só o botão, com `variant=\"button\"`). Confere `accept`, `maxSize` e `maxFiles` antes de chamar `onFilesAdd` com os aceitos; os recusados vão para `onReject` e aparecem em vermelho, lidos pelo leitor de tela. A lista (`files`) é controlada pela tela e mostra tamanho, envio com progresso, erro com \"enviar de novo\", visualizar e remover, e um campo extra por arquivo (`extra`, ex.: tipo de documento). O envio ao servidor fica com a tela. `ref` e `inputProps` vão para o `<input type=\"file\">` (para `cy.selectFile`); `className` e `data-*`, para o grupo. `FileItem` também serve sozinho.",
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Título do grupo" },
    variant: { control: "inline-radio", options: ["dropzone", "button"], description: "Área de arrastar ou só botão" },
    accept: { control: "text", description: "Tipos aceitos (extensões, tipos MIME ou `image/*`)" },
    multiple: { control: "boolean", description: "Vários arquivos" },
    maxSizeMb: { name: "tamanho máximo (MB)", control: { type: "number", min: 0 }, description: "Só na história: `maxSize` em MB (0 = sem limite)" },
    maxFiles: { control: { type: "number", min: 1 }, description: "Quantidade máxima" },
    supportingText: { control: "text", description: "Texto de apoio (tipos e tamanho)" },
    erro: { control: "text", description: "Só na história: mensagem de erro (`error`)" },
    dropText: { control: "text", description: "Texto da área" },
    browseText: { control: "text", description: "Texto do botão de seleção" },
    buttonLabel: { control: "text", description: "Texto do botão na variante `button`" },
    icon: { control: "text", description: "Ícone da área" },
    disabled: { control: "boolean", description: "Desabilita" },
    required: { control: "boolean", description: "Obrigatório" },
    comTipo: { name: "com tipo de documento", control: "boolean", description: "Só na história: `Select` em `extra`" },
    simularEnvio: { name: "simular envio", control: "boolean", description: "Só na história: mostra progresso e falha aleatória" },
    onReject: { control: false, description: "Arquivos recusados" },
    onPreview: { control: false, description: "Visualizar arquivo" },
    messages: { control: false, description: "Mensagens de recusa" },
    fileLabels: { control: false, description: "Nomes dos botões de cada arquivo" },
    inputProps: { control: false, description: "Atributos extras do `<input type=\"file\">`" },
  },
  args: {
    label: "Anexar documentos",
    variant: "dropzone",
    accept: ".pdf,image/*",
    multiple: true,
    maxSizeMb: 400,
    maxFiles: 5,
    supportingText: "PDF ou imagem de até 400 MB",
    erro: "",
    browseText: "selecione no computador",
    icon: "upload_file",
    disabled: false,
    required: false,
    comTipo: true,
    simularEnvio: true,
    onReject: fn(),
    onPreview: fn(),
  },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}><Story /></div>],
};

export default meta;

type Story = StoryObj<Args>;

export const Playground: Story = {
  render: function Render({ maxSizeMb, comTipo, simularEnvio, erro, onPreview, ...args }) {
    const [files, setFiles] = useState<FileUploadItem[]>(args.variant === "button" ? [] : INICIAIS);
    const [tipos, setTipos] = useState<Record<string, string | null>>({ termo: TIPOS[0] });
    const timers = useRef<ReturnType<typeof setInterval>[]>([]);
    useEffect(() => () => timers.current.forEach(clearInterval), []);

    const enviar = (key: string) => {
      const timer = setInterval(() => {
        setFiles((list) =>
          list.map((item) => {
            if (item.key !== key || item.status !== "uploading") return item;
            const progress = (item.progress ?? 0) + 20;
            if (progress < 100) return { ...item, progress };
            clearInterval(timer);
            return item.name.includes("falha")
              ? { ...item, status: "error", progress: undefined, error: "Falha na conexão" }
              : { ...item, status: "done", progress: undefined, meta: undefined };
          }),
        );
      }, 400);
      timers.current.push(timer);
    };

    return (
      <FileUpload
        {...args}
        maxSize={maxSizeMb ? maxSizeMb * 1024 * 1024 : undefined}
        error={erro || undefined}
        files={files.map((item) => ({
          ...item,
          extra: comTipo && item.status !== "uploading" ? (
            <Select
              label="Tipo de documento"
              density={-2}
              value={tipos[String(item.key)] ?? null}
              onChange={(value: string | null) => setTipos((current) => ({ ...current, [String(item.key)]: value }))}
              options={TIPOS}
            />
          ) : undefined,
        }))}
        onFilesAdd={(added) => {
          const novos = added.map((file, index) => ({
            key: `${file.name}-${Date.now()}-${index}`,
            name: file.name,
            size: file.size,
            type: file.type,
            status: simularEnvio ? ("uploading" as const) : ("done" as const),
            progress: simularEnvio ? 0 : undefined,
          }));
          setFiles((list) => [...list, ...novos]);
          if (simularEnvio) novos.forEach((item) => enviar(item.key));
        }}
        onRemove={(item) => setFiles((list) => list.filter((file) => file.key !== item.key))}
        onPreview={onPreview}
        onRetry={(item) => {
          setFiles((list) => list.map((file) => (file.key === item.key ? { ...file, name: file.name.replace("falha", "ok"), status: "uploading", progress: 0, error: undefined } : file)));
          enviar(String(item.key));
        }}
      />
    );
  },
};

export const Estados: Story = {
  name: "Estados do arquivo",
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      <FileItem name="termo-assinado.pdf" size={820 * 1024} meta="820 KB · agora" onPreview={() => {}} onRemove={() => {}} />
      <FileItem name="chaves-lote-01.xlsx" status="uploading" progress={64} onRemove={() => {}} />
      <FileItem name="chaves-lote-02.xlsx" status="done" meta="Pronto" onRemove={() => {}} />
      <FileItem name="identidade.png" status="error" error="Falha na conexão" onRetry={() => {}} onRemove={() => {}} />
      <FileItem name="procuracao.docx" size={48 * 1024} href="#procuracao" />
    </div>
  ),
};

export const SoBotao: Story = {
  name: "Só botão",
  args: { variant: "button", multiple: false, maxFiles: 1, supportingText: "Certificado A1 (.pfx)", accept: ".pfx", comTipo: false, simularEnvio: false, label: "" },
  render: Playground.render,
};
