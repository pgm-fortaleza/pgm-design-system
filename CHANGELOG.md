# @pgm/design-system

## 0.4.1

### Patch Changes

- Corrige o calendário do `DatePicker` e do `DateRangePicker` aberto sem fundo, sem espaçamento interno e sem rolagem. A regra base dos componentes flutuantes (`popover`) passou a ter especificidade zero (`:where`), então o estilo de cada componente (calendário, `Menu`, lista do `Select`) vence sempre, qualquer que seja a ordem do CSS no pacote. Antes, o calendário perdia para a regra base porque ela vinha depois no `style.css`; o `Menu` e o `Select` só funcionavam pela ordem.

## 0.4.0

### Minor Changes

- Adiciona `TopAppBar`, `NavigationDrawer` (padrão e modal), `BottomSheet`, `MenuLinkItem` (item de menu como link, com `renderLink` no `Menu`), `SnackbarProvider` com `useSnackbar` (fila, ação e botão de fechar), `Avatar` e `Badge`.

  Corrige a animação do `Button` e do `IconButton` redondos ao pressionar: o canto redondo agora é metade da altura, então a forma passa direto de pílula para o canto pressionado, sem ir e voltar.

  Corrige o recorte da borda dos campos: o `legend` zera `float`, `width` e `margin` herdados de resets como o do Bootstrap, usa o mesmo espaçamento de letras do rótulo e compensa a largura da borda, ficando com 4px de folga de cada lado do rótulo com borda de 1px ou 2px.

## 0.3.1

### Patch Changes

- Campo em foco mantém o contorno de foco com o ponteiro em cima.

  - `TextField`, `Select`, `DatePicker` e `DateRangePicker`: o hover deixava o contorno na cor de hover (`on-surface`, ou `on-error-container` no erro) enquanto o campo estava em foco. Agora o foco vence o hover, como no MD3.

## 0.3.0

### Minor Changes

- Campos de formulário e chips.

  - `TextField`: campo outlined do MD3 com rótulo flutuante, ícones, `trailing` para ações (mostrar senha, limpar), prefixo e sufixo, texto de apoio, erro, contador (`maxLength`), `multiline` com crescimento até `maxRows`, densidade e `renderInput` para máscaras. Funciona com o `register` do react-hook-form.
  - `Checkbox` (com `indeterminate` e erro), `RadioGroup` e `Radio` (fieldset com legenda, horizontal ou vertical, erro) e `Switch` (com ícones e rótulo antes ou depois), todos sobre os inputs nativos e compatíveis com o `register`.
  - `Chip`: `assist`, `filter` (com `menu` para abrir um `Menu`), `input` (remover pelo botão, Backspace ou Delete) e `suggestion`, com `elevated`.
  - `Pill` passa a ser o `Chip variant="filter"` com a API antiga, mantido como nome obsoleto.

- Componentes de navegação.

  - `Menu`, `MenuItem`, `MenuGroup` e `MenuDivider`: menu do MD3 na camada superior da página (Popover API), com ícone, texto de apoio, atalho, item destrutivo, itens `checkbox` e `radio`, troca de lado quando não cabe e teclado do APG (setas, Home, End, letra inicial, Esc devolve o foco). Funciona dentro do `Dialog`.
  - `Tabs`: abas `primary` e `secondary`, fixas ou roláveis, com ícone, contagem em pílula, painéis opcionais (`content`) e `keepMounted`.
  - `SegmentedButton`: seleção única (grupo de rádio) ou múltipla, com check na opção escolhida e densidade.
  - `Breadcrumb`: caminho com `renderLink` para o link do router, página atual com `aria-current` e `maxItems` para recolher os itens do meio.

- Select e campos de data.

  - `Select`: menu suspenso do MD3 com quatro modos, no lugar das variantes de cada sistema: único; com busca (`searchable` filtra local, `loadOptions` busca na API com espera de digitação e `minQueryLength`); múltiplo (`multiple`, checkbox nos itens, chips no campo e `maxChips`); e com grupos (`{ label, options }`). Recebe o objeto da API com `getOptionLabel`, `getOptionValue`, `getOptionDescription` e `isOptionDisabled`; `clearable`; teclado do combobox do APG; `name` grava campos ocultos.
  - `DatePicker`: digitação com máscara e calendário (colado ao campo; em diálogo nas telas de toque), escolha de ano, teclado do APG (setas, Home, End, PageUp e PageDown) e valor em `aaaa-mm-dd`. `withTime` junta data e hora no mesmo campo (`dd/mm/aaaa hh:mm`, valor `aaaa-mm-ddThh:mm`), com `minTime`, `maxTime` e `minuteStep`.
  - `DateRangePicker`: início e fim no mesmo campo e no calendário, com `minDays` e `maxDays`.
  - Regras de dias proibidos nos dois: `min`, `max`, `disabledWeekdays`, `disabledDates` e `isDateDisabled`. Data digitada fora das regras mostra o erro e não é enviada.

- Classes de tipografia, indicadores de progresso e estado vazio.

  - `tokens/css/typescale.css`: classes `pgm-<papel>` e `pgm-<papel>--emphasized` para os 15 papéis do MD3, com os mesmos nomes usados no Portal.
  - `LinearProgress` e `CircularProgress`: determinado (`value` de 0 a 100) e indeterminado, com intervalo entre indicador e trilha e marcador de fim do MD3, e variáveis `--pgm-progress-*`.
  - `EmptyState`: ícone, título, descrição e ação. A `Table` usa o `EmptyState` quando `emptyState` é um texto.
  - Testes com Vitest e Testing Library (`npm test`), também no CI.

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
