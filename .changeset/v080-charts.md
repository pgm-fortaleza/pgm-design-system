---
"@pgm/design-system": minor
---

Gráficos da v0.8.0, em SVG e sem dependência.

- `BarChart`: colunas agrupadas ou empilhadas (`stacked`), destaque de uma categoria (`highlight`), eixo com passos redondos, dica ao passar o mouse ou com as setas do teclado e tabela oculta com os dados para leitor de tela.
- `LineChart`: a mesma API, com área (`area`), linha tracejada (`dashed`) e valores ausentes pulados.
- `DonutChart`: rosca para distribuições, com texto no centro que mostra o segmento sob o mouse, legenda com percentuais e tabela oculta.
- `BarList`: barras horizontais proporcionais, com rótulo, texto de apoio e valor; no celular a barra desce para baixo do rótulo.
- `ChartLegend` e `formatCompactNumber`. Os gráficos usam `chartColors()` e os tokens de grade e texto, então seguem o tema e o modo escuro.
