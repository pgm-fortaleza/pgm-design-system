import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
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
