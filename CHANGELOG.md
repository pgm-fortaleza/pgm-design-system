# @pgm/design-system

## 0.10.0

### Minor Changes

- `NavigationDrawerGroup`: grupo de itens que abre e fecha na gaveta de navegação, para menus longos.

  - O cabeçalho é um botão com ícone, nome e seta, com `aria-expanded` e `aria-controls`; os itens ficam num `role="group"` com o nome do cabeçalho, recuados até o texto do cabeçalho.
  - Abre sozinho quando um item de dentro está com `active`. Fechado sobre a página atual, o cabeçalho recebe o indicador de ativo.
  - Sem estado, aceita `defaultOpen`; controlado, `open` + `onOpenChange`. Funciona nas variantes `standard` e `modal` e dentro do `AppShell`.
  - Itens fechados ficam fora do teclado e da árvore de acessibilidade. A animação de abrir e fechar some com `prefers-reduced-motion`.
  - Storybook: história Com grupos.

### Patch Changes

- `Tooltip` se ajusta ao espaço disponível.

  - A dica abre na camada mais alta da página (`popover`), então não é mais cortada por `overflow` nem fica atrás de outros elementos.
  - `placement` passa a ser a preferência: sem espaço, a dica abre do lado oposto e é empurrada para dentro da tela, como `Menu`, `Select` e `RichTooltip`. O `tooltip` do `IconButton` na barra do topo agora abre para baixo.
  - A API não muda. `IconButton`, `Button` e `Pagination` recebem a correção sem mudança.
  - Storybook: história Nas bordas da tela.

## 0.9.0

### Minor Changes

- Tipografia por tamanho de tela.

  - `typescale.css` ganha as classes `pgm-compact:`, `pgm-medium:`, `pgm-expanded:` e `pgm-large:` para cada papel (`pgm-expanded:title-medium`, `pgm-expanded:body-medium--emphasized`…). Cada uma vale naquela janela e nas menores (abaixo de 600, 840, 1200 e 1600px, os limites de `--pgm-sys-window-*`), e a da janela menor ganha quando mais de uma vale. A troca é escolhida texto a texto, e os componentes não mudam.
  - Novo `@pgm/design-system/tokens/scss/mixins` com `pgm-window-down($window)` e `pgm-typescale($role, $emphasized: false)`, para os mesmos limites em SCSS. Compila no Sass 1.49 ou mais novo.
  - Storybook: seção "Tipografia por tamanho de tela" em Fundações › Tipografia e a história Por tamanho de tela, com a troca em cada janela, destaque e um campo e um botão para ver que eles não mudam.

## 0.8.0

### Minor Changes

- Gráficos da v0.8.0, em SVG e sem dependência.

  - `BarChart`: colunas agrupadas ou empilhadas (`stacked`), destaque de uma categoria (`highlight`), eixo com passos redondos, dica ao passar o mouse ou com as setas do teclado e tabela oculta com os dados para leitor de tela.
  - `LineChart`: a mesma API, com área (`area`), linha tracejada (`dashed`) e valores ausentes pulados.
  - `DonutChart`: rosca para distribuições, com texto no centro que mostra o segmento sob o mouse, legenda com percentuais e tabela oculta.
  - `BarList`: barras horizontais proporcionais, com rótulo, texto de apoio e valor; no celular a barra desce para baixo do rótulo.
  - `ChartLegend` e `formatCompactNumber`. Os gráficos usam `chartColors()` e os tokens de grade e texto, então seguem o tema e o modo escuro.

- Painéis compartilhados dos dois Ágilis em `@pgm/design-system/agilis`.

  - Novo subcaminho `@pgm/design-system/agilis`, com `style.css` próprio e tipos para TypeScript 4 (`typesVersions`). Importa `@pgm/design-system/ui` e `@pgm/design-system/format` sem duplicar os componentes.
  - `DebtCollection` (acervo da dívida ativa), `DebtNegotiations` (arrecadação mensal e negociações, com troca de ano), `DebtPrescriptions` (prescrito e a prescrever por mês) e `DebtProgress` (andamento por fase comparado a outro ano). Recebem os dados por prop com os mesmos tipos de `@types/debtDashboard.ts` dos dois Ágilis e trocam o Recharts pelos gráficos da lib. Textos em pt-BR por padrão, trocáveis por `labels`.
  - `DashboardPanel` (cartão de painel com título, subtítulo, ajuda em `RichTooltip` e ações), `DebtDashboardGrid`, `YearMenu`, `DEBT_STATE_LABELS`, `debtStateLabel()`, `recentYears()` e os nomes dos meses.
  - Gráficos: em telas estreitas, os nomes do eixo encurtam com reticências ou pulam um sim, um não, sem sobrepor; o `BarList` alinha as barras de todas as linhas.

## 0.7.0

### Minor Changes

- Fluxos e conteúdo da v0.7.0.

  - `FileUpload`: área para arrastar ou botão "selecione no computador" (ou só o botão, com `variant="button"`). Confere `accept`, `maxSize` e `maxFiles` e chama `onFilesAdd` com os aceitos; os recusados vão para `onReject` e aparecem na tela, lidos pelo leitor de tela. A lista (`files`) é controlada pela tela, com tamanho, envio com progresso, erro com "enviar de novo", visualizar, remover e um campo extra por arquivo. `ref` e `inputProps` vão para o `<input type="file">`.
  - `FileItem` (arquivo sozinho) e os utilitários `formatFileSize`, `acceptsFile`, `fileIcon` e `validateFiles`.
  - `Stepper`: etapas horizontais ou verticais, com concluída, atual (`aria-current="step"`), com erro e opcional; `onStepClick` volta às concluídas. No celular, o horizontal mostra só a etapa atual e "Etapa 2 de 3".
  - `Timeline`, `TimelineGroup` e `TimelineItem`: linha do tempo com ícone e tom, título, hora (`<time>`), texto de apoio, conteúdo e ações; agrupada por dia com título e densidade.
  - `ExpandableSection` e `Accordion`: seção que expande com título em heading, `meta` e `actions` fora do botão, variantes `outlined`, `filled` e `plain`, seta no início ou no fim, `keepMounted` e `flush`. O `Accordion` controla várias seções (uma por vez com `multiple={false}`, ou todas com `expanded`).
  - `Callout`: aviso dentro do conteúdo com tom (`neutral`, `info`, `success`, `warning`, `error`), ícone, título, texto, ações e fechar; com `live` é anunciado.

- Superfícies e listas da v0.7.0.

  - `SideSheet`: folha lateral do MD3. Modal (véu, foco preso, Esc, clique no véu, botão Fechar e deslizar para o lado) ou ao lado do conteúdo (`modal={false}`, como `aside`). Voltar (`onBack`), título, ações no cabeçalho e no rodapé, lado (`end`/`start`) e largura.
  - `TaskProgress`: cartão de progresso de tarefa em lote, no canto da tela ou no fluxo, com título lido quando muda, resumo "8 de 12 concluídos · 1 com erro", barra, itens com estado e "tentar de novo", cancelar e fechar ao terminar. Aceita só contagens.
  - `ReorderableList`: lista para reordenar arrastando a alça ou pelo teclado (espaço pega, setas movem, espaço solta, Esc cancela), com cada passo anunciado e a nova ordem em `onReorder`. Sem dependência.
  - `Carousel` e `CarouselItem`: carrossel com rolagem nativa e encaixe por item, anterior e próximo, indicador por pontos, setas do teclado, slides nomeados "1 de 4" e os fora de vista inertes; `itemWidth` menor que 100% mostra o próximo espiando.
  - `Dialog`, `BottomSheet`, `NavigationDrawer` modal e `SideSheet` abrem e fecham pelo atributo `open` quando o navegador não tem `showModal` (o jsdom do Jest 27 dos Ágilis), em vez de quebrar.

- Impressão, cores de gráfico e calendário da v0.7.0.

  - `PrintPage`: página A4 para extratos e simulações. Na tela mostra a folha; na impressão define `@page` (orientação e margem), repete cabeçalho e rodapé em cada folha, imprime só ela (`isolate`) e força o modo claro do tema em volta. `PrintSection` evita quebrar um bloco e `PrintPageBreak` força nova folha; `screenOnlyClassName` e `printOnlyClassName` escondem o que não vai para o papel. O total de uma `Table` dentro dela sai só no fim, sem repetir em cada folha.
  - `chartColors()`, `chartColor()` e `chartTheme()`: cores de série na ordem que mais separa as vizinhas, como `var(--…)` ou resolvidas (`resolve`) para gráficos em canvas, e as cores de texto, eixo, grade e tooltip.
  - `categoricalColor()`, `isCategoricalColor()` e `categoricalFromLegacy()`: os papéis de cada cor categórica e a tradução do `var(--primary5)` gravado no banco pelos Ágilis para o número da cor.
  - `Chip` com `color` (1 a 9): ponto da cor categórica e, selecionado ou `input`, fundo do container. Na variante `input`, `style` passa a ir para o contêiner, junto com `className`.
  - `@pgm/design-system/vendor/fullcalendar.css`: tema do FullCalendar 6 com os tokens (mês, semana e lista, claro e escuro), com cor do evento pelas classes `pgm-fc-categorical-1` a `pgm-fc-categorical-9`.

## 0.6.0

### Minor Changes

- Tabelas e barra de ações da v0.6.0.

  - `Table` com seleção (`selectedKeys`, `onSelectionChange`, `isRowSelectable`, `getRowLabel`): checkbox em cada linha e no cabeçalho (todos da página, com estado misto) e menu com "Todos os N resultados" (`allResultsSelected`, `onAllResultsSelectedChange`, `totalCount`), "Todos da página" e "Nenhum". A lista compacta do celular também seleciona.
  - `Table` com linha de total (`totals`, `totalsLabel`), área de ferramentas (`toolbar`), rodapé (`footer`, para a `Pagination`), linha clicável (`onRowClick`, com Enter e espaço, sem disparar nos controles de dentro), densidade (`density`), coluna numérica (`numeric`) e atributos por linha (`rowProps`, para `data-cy`).
  - Primitivas para tabelas montadas à mão: `TableContainer`, `TableToolbar`, `TableHead`, `TableBody`, `TableFooter`, `TableRow` (`selected`, `total`, `onActivate`), `TableCell` e `TableCheckboxCell`.
  - `ActionBar`: barra de ações da seleção no rodapé, com resumo lido quando muda, texto de apoio, "Desmarcar todos" (`onClear`) e ações; `sticky` (encosta nas bordas do conteúdo do `AppShell`), `fixed` ou `static`.
  - `useAppShell()` passa a informar `inside`; o conteúdo do `AppShell` expõe `--pgm-app-shell-bleed-inline` e `--pgm-app-shell-bleed-bottom`.

- Busca, botão dividido, dica rica, cabeçalho de detalhe e indicador da v0.6.0.

  - `Search`: barra de busca do MD3 com sugestões enquanto digita (combobox com lista na camada do topo). Setas navegam, Enter escolhe a sugestão ativa ou envia (`onSubmit`), Esc fecha e, na segunda vez, limpa; botão de limpar, carregamento (`loading`), texto sem resultado (`emptyText`), texto de apoio, `leading` e `trailing`, tamanhos de 56 e 48 px e `inputProps`. Sugestões com `label`, `supportingText`, `leading`, `trailing` e `disabled`, tipadas por genérico.
  - `SplitButton`: ação principal e seta que abre um `Menu` com as variações, nas variantes `filled`, `tonal`, `outlined` e `elevated`, com tom, tamanho e densidade do `Button`; `menuDisabled`, `buttonProps` e `menuButtonProps` (para `data-cy`).
  - `RichTooltip`: dica com título, texto e ações. Sem ações abre ao passar o mouse ou focar e descreve o elemento; com ações (ou `persistent`) abre no clique como diálogo não modal. Pode ser controlada (`open`, `onOpenChange`).
  - `DetailHeader`: cabeçalho de página de detalhe com trilha, sobretítulo, título, status, texto de apoio, avatar, ações e resumo em lista de descrição (`items`, com `emphasis` no valor principal); `plain`, `filled` ou `outlined`, e `sticky` para o resumo ficar visível.
  - `MetricCard`: indicador com rótulo, valor, variação com seta (direção pelo sinal ou por `trend`, cor invertida com `sentiment`, lida como "Alta", "Queda" ou "Estável"), texto de apoio, ícone, ação no canto, conteúdo extra e carregamento.
  - `ButtonDensity` passa a ser exportado.

## 0.5.1

### Patch Changes

- Inclui o `dist/format` na tag de release. A v0.5.0 saiu sem ele, então `@pgm/design-system/format` não resolvia quando instalado por `github:pgm-fortaleza/pgm-design-system#v0.5.0`. O release agora versiona todas as pastas de `dist/` listadas em `files` no `package.json` e falha se alguma não for gerada pelo build.

## 0.5.0

### Minor Changes

- Fundação da v0.5.0 para os dois Ágilis.

  - `typesVersions` no pacote: `@pgm/design-system/ui`, `/format` e `/tokens` funcionam com TypeScript 4 e `moduleResolution: "node"` (Create React App).
  - Novo subcaminho `@pgm/design-system/format`: dinheiro, número, percentual, compacto, data e hora, CPF, CNPJ (inclusive o alfanumérico), telefone e CEP, com máscaras de digitação, leitura e validação dos dígitos verificadores.
  - Novo componente `Icon` (Material Symbols Rounded): tamanho em pixels ou pelo papel tipográfico, preenchimento, peso e grau; decorativo por padrão, com `label` vira imagem; herda o tamanho dentro dos componentes.
  - Cores categóricas `categorical-1` a `categorical-9` (cor, container e texto sobre elas), iguais em todos os temas, com contraste conferido; nova família `chart-teal`.
  - Todos os componentes repassam `ref`, `className`, `style` e atributos (`data-cy`, `aria-*`). Passaram a repassar: Badge, BottomSheet, Breadcrumb, DatePicker, DateRangePicker, Dialog, Menu, MenuLinkItem, NavigationDrawer, NavigationDrawerItem, NavigationDrawerSection, NavigationRail, Pagination, SegmentedButton, Select, Skeleton, Snackbar, StatusTag, Table e Tabs. Nos campos, `style` agora vai para o contêiner, junto com `className`.
  - `ref` do `TextField` aceita `HTMLInputElement` ou `HTMLTextAreaElement`.
  - `onClick` e `onMouseDown` passados ao `BottomSheet` e à `NavigationDrawer` modal não são mais descartados.
  - Storybook: controles completos em todos os componentes, página Utilitários › Formatação e cores categóricas em Fundações › Cores.

- Componentes de estrutura da v0.5.0.

  - `AppShell` e `AppShellMenuButton`: esqueleto dos Ágilis e do Portal Admin, com barra superior, gaveta de navegação de 280px (fixa nas telas largas e modal abaixo de `compactBreakpoint`), conteúdo com canto de 28px, link "Pular para o conteúdo" e o hook `useAppShell()`.
  - `FAB`: botão de ação flutuante em três tamanhos e sete cores, estendido ou só com ícone (com tooltip), fixo no canto com `position="fixed"`.
  - `Card`, `CardHeader` e `CardActions`: cartão `outlined`, `filled` ou `elevated`, clicável com `onClick` ou `href` e selecionável.
  - `List` e `ListItem`: lista com ícone em círculo, avatar ou checkbox à esquerda, texto de apoio, meta, ações à direita, não lido e selecionado, com a área principal como botão ou link.
  - `DescriptionList`: pares rótulo-valor em grade que reduz as colunas sozinha, empilhados ou lado a lado, com valor vazio padrão.
  - `FormGrid`, `FormGridItem` e `FormSection`: grade de 12 colunas que responde à largura do próprio formulário e seções com título, descrição e ações.
  - Ícone em `<span class="material-symbols-rounded">` não força mais o tamanho de outros filhos dos encaixes de `Button`, `IconButton`, `Avatar` e `Dialog` (um `Avatar` dentro de um `IconButton` ficava com as iniciais grandes demais).

- Ajustes nos componentes da v0.5.0.

  - `Button` com `tone="error"` para ações destrutivas, nas cinco variantes.
  - `Dialog` com `size="fullscreen"`: ocupa a tela toda, com o X no início da barra, ações de cabeçalho no fim e o conteúdo rolando entre a barra e as ações (um `iframe` com `height: 100%` preenche a área).
  - `Pagination` com primeira e última página (`showFirstLast`, ligado por padrão) e seletor de itens por página (`perPageOptions` e `onPerPageChange`, que recebe a nova quantidade e a página que mantém visível o primeiro item da faixa).
  - `DateRangePicker` com `withTime`: início e fim com data e hora (`dd/mm/aaaa hh:mm – dd/mm/aaaa hh:mm`), escolhidos no calendário com os dois horários antes do OK; `defaultStartTime` (00:00) e `defaultEndTime` (23:59) quando não há hora.
  - `Select` com `creatable` e `onCreateOption` ("Criar …" quando o texto digitado não existe, aceitando Promise) e com `optionActions` (menu ⋮ em cada opção; seta para a direita abre pelo teclado, seta para a esquerda ou Esc volta à lista).
  - `RangeField`: par "de / até" para intervalos de valores em `currency`, `number` ou `integer`, com erro quando o início passa do fim ou sai de `min`/`max`.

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
