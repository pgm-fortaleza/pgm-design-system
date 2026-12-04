---
"@pgm/design-system": minor
---

Fundação da v0.5.0 para os dois Ágilis.

- `typesVersions` no pacote: `@pgm/design-system/ui`, `/format` e `/tokens` funcionam com TypeScript 4 e `moduleResolution: "node"` (Create React App).
- Novo subcaminho `@pgm/design-system/format`: dinheiro, número, percentual, compacto, data e hora, CPF, CNPJ (inclusive o alfanumérico), telefone e CEP, com máscaras de digitação, leitura e validação dos dígitos verificadores.
- Novo componente `Icon` (Material Symbols Rounded): tamanho em pixels ou pelo papel tipográfico, preenchimento, peso e grau; decorativo por padrão, com `label` vira imagem; herda o tamanho dentro dos componentes.
- Cores categóricas `categorical-1` a `categorical-9` (cor, container e texto sobre elas), iguais em todos os temas, com contraste conferido; nova família `chart-teal`.
- Todos os componentes repassam `ref`, `className`, `style` e atributos (`data-cy`, `aria-*`). Passaram a repassar: Badge, BottomSheet, Breadcrumb, DatePicker, DateRangePicker, Dialog, Menu, MenuLinkItem, NavigationDrawer, NavigationDrawerItem, NavigationDrawerSection, NavigationRail, Pagination, SegmentedButton, Select, Skeleton, Snackbar, StatusTag, Table e Tabs. Nos campos, `style` agora vai para o contêiner, junto com `className`.
- `ref` do `TextField` aceita `HTMLInputElement` ou `HTMLTextAreaElement`.
- `onClick` e `onMouseDown` passados ao `BottomSheet` e à `NavigationDrawer` modal não são mais descartados.
- Storybook: controles completos em todos os componentes, página Utilitários › Formatação e cores categóricas em Fundações › Cores.
