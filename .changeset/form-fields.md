---
"@pgm/design-system": minor
---

Campos de formulário e chips.

- `TextField`: campo outlined do MD3 com rótulo flutuante, ícones, `trailing` para ações (mostrar senha, limpar), prefixo e sufixo, texto de apoio, erro, contador (`maxLength`), `multiline` com crescimento até `maxRows`, densidade e `renderInput` para máscaras. Funciona com o `register` do react-hook-form.
- `Checkbox` (com `indeterminate` e erro), `RadioGroup` e `Radio` (fieldset com legenda, horizontal ou vertical, erro) e `Switch` (com ícones e rótulo antes ou depois), todos sobre os inputs nativos e compatíveis com o `register`.
- `Chip`: `assist`, `filter` (com `menu` para abrir um `Menu`), `input` (remover pelo botão, Backspace ou Delete) e `suggestion`, com `elevated`.
- `Pill` passa a ser o `Chip variant="filter"` com a API antiga, mantido como nome obsoleto.
