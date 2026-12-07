---
"@pgm/design-system": minor
---

Tabelas e barra de ações da v0.6.0.

- `Table` com seleção (`selectedKeys`, `onSelectionChange`, `isRowSelectable`, `getRowLabel`): checkbox em cada linha e no cabeçalho (todos da página, com estado misto) e menu com "Todos os N resultados" (`allResultsSelected`, `onAllResultsSelectedChange`, `totalCount`), "Todos da página" e "Nenhum". A lista compacta do celular também seleciona.
- `Table` com linha de total (`totals`, `totalsLabel`), área de ferramentas (`toolbar`), rodapé (`footer`, para a `Pagination`), linha clicável (`onRowClick`, com Enter e espaço, sem disparar nos controles de dentro), densidade (`density`), coluna numérica (`numeric`) e atributos por linha (`rowProps`, para `data-cy`).
- Primitivas para tabelas montadas à mão: `TableContainer`, `TableToolbar`, `TableHead`, `TableBody`, `TableFooter`, `TableRow` (`selected`, `total`, `onActivate`), `TableCell` e `TableCheckboxCell`.
- `ActionBar`: barra de ações da seleção no rodapé, com resumo lido quando muda, texto de apoio, "Desmarcar todos" (`onClear`) e ações; `sticky` (encosta nas bordas do conteúdo do `AppShell`), `fixed` ou `static`.
- `useAppShell()` passa a informar `inside`; o conteúdo do `AppShell` expõe `--pgm-app-shell-bleed-inline` e `--pgm-app-shell-bleed-bottom`.
