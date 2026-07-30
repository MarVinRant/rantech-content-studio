# AGENTS — RanTech Content Studio

Aplica-se a todo o diretório `content-studio`.

## Antes de alterar

- Leia `PRODUCT_RULES.md`, `PRODUCT_SPECIFICATION.md`, `STATUS.md` e `TECHNICAL_DECISIONS.md`.
- Roadmap e Backlog não autorizam implementação; um item precisa de escopo e critérios aprovados.
- Preserve alterações e não modifique `public/brand` sem ativo oficial.

## Invariantes

- Manter `SocialCanvas` compartilhado por preview, PNG e ZIP.
- Preservar `StudioProject`, `Slide`, schema `1`, IndexedDB e legados, salvo migração aprovada.
- Não introduzir backend, IA, login, analytics ou publicação fora de escopo.
- Não inventar resultados ou cases.
- Não criar módulos oficiais com nomes de Sprint ou versão.
- Não duplicar rasterização ou templates.

## Qualidade para código

    pnpm lint
    pnpm test
    pnpm build
    pnpm test:e2e

Não declarar cobertura percentual sem relatório de ferramenta.

## Documentação e versão

- `package.json` é a versão técnica; interface, testes e documentos devem concordar.
- Changelog registra fatos; Status, riscos; Roadmap, intenção.
- Decisões duráveis vão para `PROJECT_MEMORY.md` ou `TECHNICAL_DECISIONS.md`.
- Toda documentação deve ser UTF-8.
---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Regras](PRODUCT_RULES.md) · [Status](STATUS.md) · [Roadmap](ROADMAP.md) · [Decisões técnicas](TECHNICAL_DECISIONS.md)