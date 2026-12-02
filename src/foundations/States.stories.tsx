import type { Meta, StoryObj } from "@storybook/react-vite";
import { base } from "../tokens";
import style from "./styles.module.css";

const STATES = ["hover", "pressed", "focus", "dragged", "disabled", "disabled-container", "disabled-outline"];
const SPEEDS = ["fast", "default", "slow"];
const WINDOWS = ["compact", "medium", "expanded", "large", "extra-large"];

const value = (name: string) => String(base[`pgm-sys-${name}`]);

function States() {
  return (
    <div className={style.page}>
      <section className={style.section}>
        <h2 className={style.heading}>Camadas de estado</h2>
        <p className={style.lead}>
          Opacidade da camada de cor que aparece sobre o componente em cada estado. Desabilitado usa on-surface com essas
          opacidades no conteúdo, no fundo e no contorno.
        </p>
        <div className={style.row}>
          {STATES.map((state) => (
            <div key={state} className={style.section}>
              <div
                className={style.box}
                style={{
                  background: `color-mix(in srgb, var(--pgm-sys-color-on-surface) calc(var(--pgm-sys-state-${state}-opacity) * 100%), var(--pgm-sys-color-surface))`,
                }}
              >
                {Number(value(`state-${state}-opacity`)) * 100}%
              </div>
              <span className={style.code}>--pgm-sys-state-{state}-opacity</span>
            </div>
          ))}
        </div>
      </section>
      <section className={style.section}>
        <h2 className={style.heading}>Movimento expressivo</h2>
        <p className={style.lead}>
          Curvas e durações do MD3 Expressive. <em>Spatial</em> move ou muda forma e tamanho; <em>effects</em> muda cor e
          opacidade, sem passar do ponto.
        </p>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Token</th>
              <th>Curva</th>
              <th>Duração</th>
            </tr>
          </thead>
          <tbody>
            {SPEEDS.flatMap((speed) =>
              ["spatial", "effects"].map((kind) => {
                const name = `motion-expressive-${speed}-${kind}`;
                return (
                  <tr key={name}>
                    <td className={style.code}>--pgm-sys-{name}-easing | -duration</td>
                    <td className={style.code}>{value(`${name}-easing`)}</td>
                    <td className={style.code}>{value(`${name}-duration`)}</td>
                  </tr>
                );
              }),
            )}
          </tbody>
        </table>
      </section>
      <section className={style.section}>
        <h2 className={style.heading}>Janelas e área de toque</h2>
        <p className={style.lead}>
          Classes de largura de janela do MD3, com colunas, margens e espaço entre colunas. Media queries não leem variáveis
          CSS: use os valores no SCSS (<code>tokens/scss/_base.scss</code>) ou no JS (<code>@pgm/design-system/tokens</code>).
          Alvo mínimo de toque: {value("target-touch")} (toque) e {value("target-pointer")} (mouse).
        </p>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Janela</th>
              <th>Largura</th>
              <th>Colunas</th>
              <th>Margem</th>
              <th>Entre colunas</th>
            </tr>
          </thead>
          <tbody>
            {WINDOWS.map((name) => (
              <tr key={name}>
                <td className={style.code}>--pgm-sys-window-{name}-*</td>
                <td className={style.code}>
                  {value(`window-${name}-min-width`)} a {value(`window-${name}-max-width`)}
                </td>
                <td className={style.code}>{value(`window-${name}-columns`)}</td>
                <td className={style.code}>{value(`window-${name}-margin`)}</td>
                <td className={style.code}>{value(`window-${name}-gutter`)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const meta: Meta = {
  title: "Fundações/Estados e movimento",
  parameters: { controls: { disable: true } },
};

export default meta;

export const Estados: StoryObj = { name: "Estados, movimento e janelas", render: () => <States /> };
