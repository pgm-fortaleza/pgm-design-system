import type { Meta, StoryObj } from "@storybook/react-vite";
import style from "./styles.module.css";

const PORTAL_ICONS = [
  "account_circle", "add", "admin_panel_settings", "apps", "arrow_back", "arrow_downward", "arrow_forward",
  "arrow_upward", "attach_money", "balance", "ballot", "barcode", "bolt", "call", "campaign", "chat", "checkbook",
  "chevron_left", "chevron_right", "close", "concierge", "contact_page", "contact_phone", "contact_support",
  "content_copy", "corporate_fare", "currency_exchange", "dark_mode", "delete", "diversity_3", "domain", "download",
  "eco", "edit", "error", "event_note", "gavel", "group", "groups", "handshake", "home", "image", "info", "insights",
  "link", "local_library", "lock_reset", "login", "logout", "mail", "manage_accounts", "menu", "menu_open",
  "my_location", "newspaper", "open_in_new", "password", "person", "person_add", "person_search", "phone",
  "picture_as_pdf", "power_settings_new", "qr_code_2", "schedule", "search", "signature", "smartphone",
  "support_agent", "trending_up", "verified_user", "view_carousel", "visibility", "warning",
];

const SIZES = [20, 24, 40, 48];
const ROLES = ["display", "headline", "title", "body", "label"].flatMap((role) => ["large", "medium", "small"].map((size) => `${role}-${size}`));

interface IconProps {
  name: string;
  size: number;
  filled: boolean;
}

function Icon({ name, size, filled }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className="material-symbols-rounded"
      style={{ fontSize: size, fontVariationSettings: `"FILL" ${filled ? 1 : 0}, "opsz" ${Math.min(Math.max(size, 20), 48)}` }}
    >
      {name}
    </span>
  );
}

function Icons({ size, filled }: { size: number; filled: boolean }) {
  return (
    <div className={style.page}>
      <section className={style.section}>
        <h2 className={style.heading}>Material Symbols Rounded</h2>
        <p className={style.lead}>
          Fonte de ícones usada em todos os sistemas. O ícone é o nome em texto dentro de um elemento com a classe{" "}
          <code>material-symbols-rounded</code>; o preenchimento e o tamanho óptico mudam por{" "}
          <code>font-variation-settings</code>. Ícone decorativo leva <code>aria-hidden="true"</code>; ícone sozinho
          num botão exige <code>aria-label</code> no botão.
        </p>
        <pre className={style.code}>{`<span class="material-symbols-rounded" aria-hidden="true">search</span>`}</pre>
      </section>
      <section className={style.section}>
        <h2 className={style.heading}>Tamanho pelo papel tipográfico</h2>
        <p className={style.lead}>
          O ícone ao lado de um texto usa a altura de linha do papel desse texto e o peso indicado para ele. Use{" "}
          <code>--pgm-sys-icon-&lt;papel&gt;-size</code>, <code>-weight</code> (contorno) e <code>-weight-filled</code>{" "}
          (preenchido). Os tamanhos acompanham a ampliação do texto.
        </p>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Exemplo</th>
              <th>Token</th>
            </tr>
          </thead>
          <tbody>
            {ROLES.map((role) => (
              <tr key={role}>
                <td>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, font: `var(--pgm-sys-typescale-${role}-weight) var(--pgm-sys-typescale-${role}-size) / var(--pgm-sys-typescale-${role}-line-height) var(--pgm-sys-typescale-${role}-font)` }}>
                    <span
                      aria-hidden="true"
                      className="material-symbols-rounded"
                      style={{
                        fontSize: `var(--pgm-sys-icon-${role}-size)`,
                        fontVariationSettings: `"FILL" ${filled ? 1 : 0}, "wght" var(--pgm-sys-icon-${role}-${filled ? "weight-filled" : "weight"})`,
                      }}
                    >
                      search
                    </span>
                    {role}
                  </span>
                </td>
                <td className={style.code}>--pgm-sys-icon-{role}-*</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className={style.section}>
        <h2 className={style.heading}>Tamanhos fixos</h2>
        <div className={style.row}>
          {SIZES.map((value) => (
            <div key={value} className={style.icon}>
              <Icon name="search" size={value} filled={filled} />
              <span className={style.code}>{value}px</span>
            </div>
          ))}
        </div>
      </section>
      <section className={style.section}>
        <h2 className={style.heading}>Ícones usados no Portal</h2>
        <div className={style.icons}>
          {PORTAL_ICONS.map((name) => (
            <div key={name} className={style.icon}>
              <Icon name={name} size={size} filled={filled} />
              <span className={style.code}>{name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const meta: Meta<typeof Icons> = {
  title: "Fundações/Ícones",
  component: Icons,
  argTypes: {
    size: { name: "Tamanho", control: { type: "select" }, options: SIZES },
    filled: { name: "Preenchido", control: "boolean" },
  },
  args: { size: 24, filled: false },
};

export default meta;

export const Catalogo: StoryObj<typeof Icons> = { name: "Catálogo" };
