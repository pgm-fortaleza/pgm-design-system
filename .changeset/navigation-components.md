---
"@pgm/design-system": minor
---

Componentes de navegação.

- `Menu`, `MenuItem`, `MenuGroup` e `MenuDivider`: menu do MD3 na camada superior da página (Popover API), com ícone, texto de apoio, atalho, item destrutivo, itens `checkbox` e `radio`, troca de lado quando não cabe e teclado do APG (setas, Home, End, letra inicial, Esc devolve o foco). Funciona dentro do `Dialog`.
- `Tabs`: abas `primary` e `secondary`, fixas ou roláveis, com ícone, contagem em pílula, painéis opcionais (`content`) e `keepMounted`.
- `SegmentedButton`: seleção única (grupo de rádio) ou múltipla, com check na opção escolhida e densidade.
- `Breadcrumb`: caminho com `renderLink` para o link do router, página atual com `aria-current` e `maxItems` para recolher os itens do meio.
