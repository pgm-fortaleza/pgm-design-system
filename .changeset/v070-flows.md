---
"@pgm/design-system": minor
---

Fluxos e conteúdo da v0.7.0.

- `FileUpload`: área para arrastar ou botão "selecione no computador" (ou só o botão, com `variant="button"`). Confere `accept`, `maxSize` e `maxFiles` e chama `onFilesAdd` com os aceitos; os recusados vão para `onReject` e aparecem na tela, lidos pelo leitor de tela. A lista (`files`) é controlada pela tela, com tamanho, envio com progresso, erro com "enviar de novo", visualizar, remover e um campo extra por arquivo. `ref` e `inputProps` vão para o `<input type="file">`.
- `FileItem` (arquivo sozinho) e os utilitários `formatFileSize`, `acceptsFile`, `fileIcon` e `validateFiles`.
- `Stepper`: etapas horizontais ou verticais, com concluída, atual (`aria-current="step"`), com erro e opcional; `onStepClick` volta às concluídas. No celular, o horizontal mostra só a etapa atual e "Etapa 2 de 3".
- `Timeline`, `TimelineGroup` e `TimelineItem`: linha do tempo com ícone e tom, título, hora (`<time>`), texto de apoio, conteúdo e ações; agrupada por dia com título e densidade.
- `ExpandableSection` e `Accordion`: seção que expande com título em heading, `meta` e `actions` fora do botão, variantes `outlined`, `filled` e `plain`, seta no início ou no fim, `keepMounted` e `flush`. O `Accordion` controla várias seções (uma por vez com `multiple={false}`, ou todas com `expanded`).
- `Callout`: aviso dentro do conteúdo com tom (`neutral`, `info`, `success`, `warning`, `error`), ícone, título, texto, ações e fechar; com `live` é anunciado.
