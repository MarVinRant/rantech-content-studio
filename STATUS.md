# Status — RanTech Content Studio

## Versão atual

v1.1.5 — Hotfix de centralização real do preview concluído em 02/08/2026.

As Sprints 1, 2 e 3 compõem a release V1.1. V1.2 permanece reservada para Product Experience.

## Estado entregue

- PNG individual e ZIP exportam a composição no tamanho nativo do formato, sem herdar o zoom do editor.
- Preview, modo “Ajustar à tela” e fullscreen centralizam o canvas pelo centro geométrico, com respiro de 32 px.
- Exportação Light continua alinhada ao preview.
- Nomes de arquivo, schemas, IndexedDB, JSON, templates e Brand Pack foram preservados.
- A validação cobre dimensões nativas dos três formatos e centralização do palco.

## Pendências conhecidas

- Encoding incorreto de “Comparação” em `src/templates.tsx`.
- Painéis não reabrem abaixo de 1050 px; ações secundárias somem abaixo de 720 px.
- Há 14 PNGs gerados e não referenciados em `tests/e2e`.
- Não há cobertura percentual nem regressão visual com baseline.

## Próximo marco

Planejamento da V1.2 Product Experience, com os itens P0 registrados em `BACKLOG.md`.

---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Regras](PRODUCT_RULES.md) · [Status](STATUS.md) · [Roadmap](ROADMAP.md) · [Decisões técnicas](TECHNICAL_DECISIONS.md)
