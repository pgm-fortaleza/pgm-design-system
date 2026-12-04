---
"@pgm/design-system": minor
---

Componentes de estrutura da v0.5.0.

- `AppShell` e `AppShellMenuButton`: esqueleto dos Ágilis e do Portal Admin, com barra superior, gaveta de navegação de 280px (fixa nas telas largas e modal abaixo de `compactBreakpoint`), conteúdo com canto de 28px, link "Pular para o conteúdo" e o hook `useAppShell()`.
- `FAB`: botão de ação flutuante em três tamanhos e sete cores, estendido ou só com ícone (com tooltip), fixo no canto com `position="fixed"`.
- `Card`, `CardHeader` e `CardActions`: cartão `outlined`, `filled` ou `elevated`, clicável com `onClick` ou `href` e selecionável.
- `List` e `ListItem`: lista com ícone em círculo, avatar ou checkbox à esquerda, texto de apoio, meta, ações à direita, não lido e selecionado, com a área principal como botão ou link.
- `DescriptionList`: pares rótulo-valor em grade que reduz as colunas sozinha, empilhados ou lado a lado, com valor vazio padrão.
- `FormGrid`, `FormGridItem` e `FormSection`: grade de 12 colunas que responde à largura do próprio formulário e seções com título, descrição e ações.
- Ícone em `<span class="material-symbols-rounded">` não força mais o tamanho de outros filhos dos encaixes de `Button`, `IconButton`, `Avatar` e `Dialog` (um `Avatar` dentro de um `IconButton` ficava com as iniciais grandes demais).
