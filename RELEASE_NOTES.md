# Release Notes — v1.1.4

Patch de estabilidade para eliminar o recorte manual após exportação e tornar a edição visualmente previsível.

## Corrigido

- PNG individual e arquivos dentro do ZIP passam a sair no tamanho nativo do formato, sem a escala reduzida do editor.
- O canvas permanece centralizado na área de edição, com 32 px de respiro superior e inferior.
- “Ajustar à tela”, alteração de zoom, troca de tela e fullscreen recalculam a posição do canvas.

## Compatibilidade

Nenhum schema, projeto existente, template, ativo de marca, JSON, nomenclatura de arquivo ou estrutura ZIP foi alterado.

## Limitações conhecidas

- O rótulo Comparação ainda possui problema de encoding.
- Painéis laterais continuam com limitação responsiva abaixo de 1050 px.
- Não há cobertura percentual ou regressão visual por baseline.

## Próximo passo

A V1.2 permanece reservada para Product Experience, conforme `ROADMAP.md` e `BACKLOG.md`.

---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Status](STATUS.md) · [Changelog](CHANGELOG.md)
