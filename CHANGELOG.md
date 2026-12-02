# @pgm/design-system

## 0.2.0

### Minor Changes

- Tokens alinhados ao Figma do design (card r11781) e botões do Portal (r11782).

  - Cores: paletas do Figma para Portal, Portal Admin (tema novo `admin`), Processos e Dívida, com modo claro e escuro em todos. Cores de gráfico `--pgm-sys-color-chart-*`; `info`, `success` e `warning` passam a ser azul, verde e amarelo dos gráficos. `scrim` com 32% de opacidade.
  - Tipografia: Lora e Roboto nos Ágilis, Montserrat no Portal e no Admin; pesos 400/500 (Emphasized 500/700) e espaçamento entre letras do MD3; `data-pgm-typeface="emphasized"` e `data-pgm-text-scale="130|150|200"`.
  - Ícones: Material Symbols Rounded e `--pgm-sys-icon-<papel>-size|weight|weight-filled`.
  - Espaçamento `--pgm-sys-space-*` (33 valores). `--pgm-sys-spacing-*` vira apelido obsoleto.
  - Cantos `large-increased`, `extra-large-increased` e `extra-extra-large`; elevação `level5`; opacidades de estado, movimento expressivo, janelas e área de toque.
  - Button: tamanhos `extra-small` e `extra-large`, `density`, Toggle (`selected`), `softDisabled`, `tooltip` e variáveis `--pgm-button-*`.
  - IconButton: cinco tamanhos, `width`, `shape`, `density`, Toggle, `softDisabled` e variáveis `--pgm-icon-button-*`.
  - Dialog: `classNames` por parte e repasse de atributos para o `<dialog>`.
  - Estilos dos componentes na camada `@layer pgm.components`.
