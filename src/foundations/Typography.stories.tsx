import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import { TextField } from "../components/TextField";
import { cssValue } from "../tokens";
import style from "./styles.module.css";

const ROLES = ["display", "headline", "title", "body", "label"];
const SIZES = ["large", "medium", "small"];
const PROPS = ["font", "size", "line-height", "weight", "tracking"];

type Snapshot = { [token: string]: string };

function useTokens(globals: Record<string, unknown>) {
  const [values, setValues] = useState<Snapshot>({});

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const next: Snapshot = {};
      for (const role of ROLES) {
        for (const size of SIZES) {
          for (const prop of PROPS) {
            const name = `--pgm-sys-typescale-${role}-${size}-${prop}`;
            next[name] = cssValue(name);
          }
        }
      }
      for (const name of ["brand", "plain", "emphasized-brand", "emphasized-plain"]) {
        next[name] = cssValue(`--pgm-ref-typeface-${name}`);
      }
      setValues(next);
    });
    return () => cancelAnimationFrame(frame);
  }, [globals.theme, globals.typeface, globals.scale]);

  return values;
}

const WINDOWS = [
  { name: "large", label: "Large", edge: "1599.98px" },
  { name: "expanded", label: "Expanded", edge: "1199.98px" },
  { name: "medium", label: "Medium", edge: "839.98px" },
  { name: "compact", label: "Compact", edge: "599.98px" },
] as const;

type WindowName = (typeof WINDOWS)[number]["name"];

const ROLE_NAMES = ROLES.flatMap((role) => SIZES.map((size) => `${role}-${size}`));
const KEEP = "sem troca";

function useWindowName() {
  const read = (): WindowName | "extra-large" =>
    [...WINDOWS].reverse().find(({ edge }) => window.matchMedia(`(max-width: ${edge})`).matches)?.name ?? "extra-large";
  const [name, setName] = useState(read);

  useEffect(() => {
    const lists = WINDOWS.map(({ edge }) => window.matchMedia(`(max-width: ${edge})`));
    const update = () => setName(read());
    lists.forEach((list) => list.addEventListener("change", update));
    return () => lists.forEach((list) => list.removeEventListener("change", update));
  }, []);

  return name;
}

type ResponsiveArgs = {
  text: string;
  role: string;
  emphasized: boolean;
  showComponents: boolean;
} & Record<WindowName, string>;

function responsiveClasses({ role, emphasized, ...windows }: Pick<ResponsiveArgs, "role" | "emphasized" | WindowName>) {
  const classes = [`pgm-${role}`, emphasized && `pgm-${role}--emphasized`];
  for (const { name } of WINDOWS) {
    const next = windows[name];
    if (next === KEEP) continue;
    classes.push(`pgm-${name}:${next}`, emphasized && `pgm-${name}:${next}--emphasized`);
  }
  return classes.filter(Boolean).join(" ");
}

function ResponsiveTypography({ text, role, emphasized, showComponents, ...windows }: ResponsiveArgs) {
  const current = useWindowName();
  const className = responsiveClasses({ role, emphasized, ...windows });
  const active = WINDOWS.filter(({ name, edge }) => windows[name] !== KEEP && window.matchMedia(`(max-width: ${edge})`).matches).pop();
  const applied = active ? windows[active.name] : role;
  const changes = WINDOWS.filter(({ name }) => windows[name] !== KEEP);

  return (
    <div className={style.page}>
      <section className={style.section}>
        <p className={style.lead}>
          Janela atual: <strong>{current}</strong>, papel aplicado: <strong>{applied}</strong>. Mude a largura pelo seletor de
          viewport do Storybook ou redimensionando a janela.
        </p>
        <p className={className} style={{ margin: 0 }}>
          {text}
        </p>
        {showComponents && (
          <div className={`${className} ${style.stack}`}>
            <p style={{ margin: 0 }}>
              Os componentes dentro de um bloco com essas classes não mudam: cada um lê a própria fonte nos tokens.
            </p>
            <div style={{ display: "flex", gap: "var(--pgm-sys-space-200)", alignItems: "start", flexWrap: "wrap" }}>
              <TextField label="CPF/CNPJ" defaultValue="000.000.000-00" />
              <Button variant="tonal">Iniciar solicitação</Button>
            </div>
          </div>
        )}
        <code className={style.code}>{`<p class="${className}">…</p>`}</code>
        {changes.length > 0 && (
          <pre className={style.code} style={{ margin: 0, whiteSpace: "pre-wrap" }}>
            {[
              '@use "@pgm/design-system/tokens/scss/mixins" as *;',
              "",
              ".texto {",
              `  @include pgm-typescale(${role}${emphasized ? ", $emphasized: true" : ""});`,
              ...changes.map(
                ({ name }) =>
                  `  @include pgm-window-down(${name}) { @include pgm-typescale(${windows[name]}${emphasized ? ", $emphasized: true" : ""}); }`,
              ),
              "}",
            ].join("\n")}
          </pre>
        )}
      </section>
    </div>
  );
}

const family = (value = "") => value.split(",")[0].replace(/['"]/g, "");

function Typography({ globals }: { globals: Record<string, unknown> }) {
  const values = useTokens(globals);

  return (
    <div className={style.page}>
      <section className={style.section}>
        <h2 className={style.heading}>Escala tipográfica</h2>
        <p className={style.lead}>
          Cada sistema tem a sua fonte: Portal e Admin usam Montserrat; os Ágilis usam Lora nos títulos e Roboto no texto
          (Roboto Serif e Google Sans Flex no Emphasized). Tema atual: {family(values.brand)} e {family(values.plain)}. O estilo <strong>Emphasized</strong>{" "}
          (<code>data-pgm-typeface="emphasized"</code>) troca fonte e peso, e o tamanho do texto pode ser ampliado para
          130%, 150% ou 200% (<code>data-pgm-text-scale</code>). Use as opções Tipografia e Texto da barra de ferramentas.
        </p>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Exemplo</th>
              <th>Token</th>
              <th>Fonte</th>
              <th>Tamanho / linha</th>
              <th>Peso</th>
              <th>Espaçamento</th>
            </tr>
          </thead>
          <tbody>
            {ROLES.flatMap((role) =>
              SIZES.map((size) => {
                const token = `--pgm-sys-typescale-${role}-${size}`;
                return (
                  <tr key={token}>
                    <td
                      style={{
                        fontFamily: `var(${token}-font)`,
                        fontSize: `var(${token}-size)`,
                        lineHeight: `var(${token}-line-height)`,
                        fontWeight: `var(${token}-weight)` as unknown as number,
                        letterSpacing: `var(${token}-tracking)`,
                      }}
                    >
                      {role} {size}
                    </td>
                    <td className={style.code}>{token}-*</td>
                    <td className={style.code}>{family(values[`${token}-font`])}</td>
                    <td className={style.code}>
                      {values[`${token}-size`]} / {values[`${token}-line-height`]}
                    </td>
                    <td className={style.code}>{values[`${token}-weight`]}</td>
                    <td className={style.code}>{values[`${token}-tracking`]}</td>
                  </tr>
                );
              }),
            )}
          </tbody>
        </table>
      </section>
      <section className={style.section}>
        <h2 className={style.heading}>Fontes de referência</h2>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Token</th>
              <th>Fonte</th>
            </tr>
          </thead>
          <tbody>
            {["brand", "plain", "emphasized-brand", "emphasized-plain"].map((name) => (
              <tr key={name}>
                <td className={style.code}>--pgm-ref-typeface-{name}</td>
                <td style={{ fontFamily: `var(--pgm-ref-typeface-${name})` }}>{family(values[name])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className={style.section}>
        <h2 className={style.heading}>Classes de tipografia</h2>
        <p className={style.lead}>
          Importe <code>@pgm/design-system/tokens/css/typescale.css</code> para usar uma classe por papel, como{" "}
          <code>pgm-title-large</code> ou <code>pgm-body-medium</code>. A classe aplica fonte, peso, tamanho, altura de
          linha e espaçamento do papel. Some <code>pgm-&lt;papel&gt;--emphasized</code> para destacar um trecho com a fonte
          e o peso do Emphasized, sem mudar o restante da página.
        </p>
        <div className={style.stack}>
          <p className="pgm-headline-small" style={{ margin: 0 }}>
            Caixa de processos
          </p>
          <p className="pgm-body-medium" style={{ margin: 0 }}>
            128 processos na caixa de entrada,{" "}
            <span className="pgm-body-medium pgm-body-medium--emphasized">12 com prazo nesta semana</span>.
          </p>
          <code className={style.code}>
            {'<p class="pgm-body-medium">… <span class="pgm-body-medium pgm-body-medium--emphasized">…</span></p>'}
          </code>
        </div>
      </section>
      <section className={style.section}>
        <h2 className={style.heading}>Tipografia por tamanho de tela</h2>
        <p className={style.lead}>
          Quando o layout pede um papel menor em telas menores (por exemplo, <code>title-large</code> que vira{" "}
          <code>title-medium</code> abaixo de 1200px), some <code>pgm-&lt;janela&gt;:&lt;papel&gt;</code>. A classe vale naquela
          janela e nas menores: <code>pgm-large:</code> abaixo de 1600px, <code>pgm-expanded:</code> abaixo de 1200px,{" "}
          <code>pgm-medium:</code> abaixo de 840px e <code>pgm-compact:</code> abaixo de 600px, os limites de{" "}
          <code>--pgm-sys-window-*</code>. Quando mais de uma vale, ganha a da janela menor. O destaque precisa ser repetido
          em cada janela (<code>pgm-expanded:title-medium--emphasized</code>).
        </p>
        <p className={style.lead}>
          A troca é escolhida texto a texto, como no Figma: o que não muda simplesmente não recebe a classe. Não redefina os
          tokens <code>--pgm-sys-typescale-*</code> num bloco da página, porque os componentes dentro dele (campos, botões)
          também mudariam. Em SCSS, use os mixins <code>pgm-window-down</code> e <code>pgm-typescale</code> de{" "}
          <code>@pgm/design-system/tokens/scss/mixins</code>. Veja a história Por tamanho de tela.
        </p>
        <div className={style.stack}>
          <p className="pgm-title-large pgm-expanded:title-medium" style={{ margin: 0 }}>
            Solicitar transação
          </p>
          <p className="pgm-body-large pgm-expanded:body-medium" style={{ margin: 0 }}>
            Informe o CPF ou o CNPJ para ver os débitos disponíveis.
          </p>
          <code className={style.code}>
            {'<h3 class="pgm-title-large pgm-expanded:title-medium">…</h3> <p class="pgm-body-large pgm-expanded:body-medium">…</p>'}
          </code>
        </div>
      </section>
    </div>
  );
}

const meta: Meta = {
  title: "Fundações/Tipografia",
  parameters: { controls: { disable: true } },
};

export default meta;

export const Escala: StoryObj = {
  name: "Escala",
  render: (_, { globals }) => <Typography globals={globals} />,
};

const roleOptions = { control: { type: "select" as const }, options: ROLE_NAMES };
const windowOptions = (label: string, edge: string) => ({
  name: `Na janela ${label} ou menor`,
  description: `Papel usado abaixo de ${edge.replace(".98px", "")}px (classe \`pgm-${label.toLowerCase()}:<papel>\`). "${KEEP}" mantém o papel da janela maior.`,
  control: { type: "select" as const },
  options: [KEEP, ...ROLE_NAMES],
});

export const PorTamanhoDeTela: StoryObj<ResponsiveArgs> = {
  name: "Por tamanho de tela",
  parameters: { controls: { disable: false } },
  argTypes: {
    text: { name: "Texto", description: "Texto de exemplo.", control: "text" },
    role: { name: "Papel", description: "Papel nas telas maiores (classe `pgm-<papel>`).", ...roleOptions },
    emphasized: {
      name: "Destaque",
      description: "Soma `--emphasized` ao papel e a cada troca de janela (fonte e peso do Emphasized).",
      control: "boolean",
    },
    large: windowOptions("Large", "1599.98px"),
    expanded: windowOptions("Expanded", "1199.98px"),
    medium: windowOptions("Medium", "839.98px"),
    compact: windowOptions("Compact", "599.98px"),
    showComponents: {
      name: "Com componentes",
      description: "Mostra um campo e um botão dentro de um bloco com as mesmas classes, para ver que eles não mudam.",
      control: "boolean",
    },
  },
  args: {
    text: "Transações tributárias individuais",
    role: "title-large",
    emphasized: false,
    large: KEEP,
    expanded: "title-medium",
    medium: KEEP,
    compact: KEEP,
    showComponents: true,
  },
  render: (args) => <ResponsiveTypography {...args} />,
};
