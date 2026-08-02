# Project Memory — RanTech Content Studio

Memória curta das decisões que não devem depender de conversas. Detalhes técnicos ficam em `TECHNICAL_DECISIONS.md`; entregas, em `CHANGELOG.md`.

## Linha do tempo

- V1.0: MVP local-first com templates, IndexedDB, JSON e PNG.
- Sprint 1: biblioteca e editor reorganizados; implementação consolidada em `App.tsx` e `studio.css`.
- Sprint 2: Brand Pack oficial, temas e componentes visuais integrados.
- Sprint 3: estabilidade, testes, nomenclatura PNG e ZIP local.
- Sprints 1, 2 e 3 formam V1.1. Sprint 2 nunca constituiu V1.2.
- V1.1.4: PNG/ZIP desvinculados da escala do editor, sem margens técnicas.`r`n- V1.1.5: contêiner escalado com dimensões CSS válidas; canvas centralizado de fato com respiro de 32 px.
- Versão vigente: `1.1.5`. V1.2 está reservada para Product Experience.

## Decisões permanentes

- React, TypeScript e Vite; rota única e processamento no navegador.
- IndexedDB; Zod nas fronteiras explícitas.
- `SocialCanvas` como fonte de preview e exportação.
- PNG por `html-to-image`; ZIP Store próprio; Lucide para ícones.
- Brand Pack oficial em `public/brand`.
- Segoe UI com fallbacks é a tipografia implementada.

## Estado auditado em 02/08/2026

- Código, interface e documentação indicam `1.1.5`.
- A captura neutraliza a transformação visual apenas no clone de exportação.
- A área de preview e fullscreen se recentraliza após mudança de zoom, tela ou modo.
- Existe mojibake em “Comparação” em `templates.tsx`.
- Painéis responsivos não reabrem devido à regra CSS.
- Quatorze PNGs permanecem em `tests/e2e` sem referência ativa.
- Cobertura percentual não é medida.

São fatos conhecidos, não autorização para mudança automática.

---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Regras](PRODUCT_RULES.md) · [Status](STATUS.md) · [Roadmap](ROADMAP.md) · [Decisões técnicas](TECHNICAL_DECISIONS.md)
