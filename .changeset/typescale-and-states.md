---
"@pgm/design-system": minor
---

Classes de tipografia, indicadores de progresso e estado vazio.

- `tokens/css/typescale.css`: classes `pgm-<papel>` e `pgm-<papel>--emphasized` para os 15 papéis do MD3, com os mesmos nomes usados no Portal.
- `LinearProgress` e `CircularProgress`: determinado (`value` de 0 a 100) e indeterminado, com intervalo entre indicador e trilha e marcador de fim do MD3, e variáveis `--pgm-progress-*`.
- `EmptyState`: ícone, título, descrição e ação. A `Table` usa o `EmptyState` quando `emptyState` é um texto.
- Testes com Vitest e Testing Library (`npm test`), também no CI.
