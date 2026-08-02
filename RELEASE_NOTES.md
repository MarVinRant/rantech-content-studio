# Release Notes — v1.1.5

Hotfix de preview: corrige a centralização real do canvas no editor.

## Corrigido

- O canvas escalado passa a ocupar suas dimensões reais no layout, em vez de ser posicionado a partir de uma área de tamanho zero.
- A peça fica centralizada horizontal e verticalmente no preview, com respiro de 32 px, em todos os formatos e níveis de zoom.
- “Ajustar à tela” e fullscreen preservam o mesmo comportamento.

## Compatibilidade

PNG, ZIP, schemas, projetos existentes, IndexedDB, JSON, templates, ativos de marca e nomes de arquivo permanecem inalterados.

## Validação

- Build TypeScript/Vite concluído.
- 7 testes E2E aprovados, incluindo a nova verificação de centro geométrico do canvas.

## Próximo passo

A V1.2 segue reservada para Product Experience.

---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Status](STATUS.md) · [Changelog](CHANGELOG.md)