---
"@pgm/design-system": minor
---

Superfícies e listas da v0.7.0.

- `SideSheet`: folha lateral do MD3. Modal (véu, foco preso, Esc, clique no véu, botão Fechar e deslizar para o lado) ou ao lado do conteúdo (`modal={false}`, como `aside`). Voltar (`onBack`), título, ações no cabeçalho e no rodapé, lado (`end`/`start`) e largura.
- `TaskProgress`: cartão de progresso de tarefa em lote, no canto da tela ou no fluxo, com título lido quando muda, resumo "8 de 12 concluídos · 1 com erro", barra, itens com estado e "tentar de novo", cancelar e fechar ao terminar. Aceita só contagens.
- `ReorderableList`: lista para reordenar arrastando a alça ou pelo teclado (espaço pega, setas movem, espaço solta, Esc cancela), com cada passo anunciado e a nova ordem em `onReorder`. Sem dependência.
- `Carousel` e `CarouselItem`: carrossel com rolagem nativa e encaixe por item, anterior e próximo, indicador por pontos, setas do teclado, slides nomeados "1 de 4" e os fora de vista inertes; `itemWidth` menor que 100% mostra o próximo espiando.
- `Dialog`, `BottomSheet`, `NavigationDrawer` modal e `SideSheet` abrem e fecham pelo atributo `open` quando o navegador não tem `showModal` (o jsdom do Jest 27 dos Ágilis), em vez de quebrar.
