# Status — RanTech Content Studio

## Versão atual

v1.1.3 — Sprint 3 Technical Refinement & Stability concluída em 29/07/2026. Estado documental auditado em 30/07/2026.

As Sprints 1, 2 e 3 compõem V1.1. V1.2 permanece reservada para Product Experience.

## Estado entregue

- Exportação Light alinhada ao preview.
- PNG individual e ZIP de projeto validados na Sprint 3.
- Nomes de arquivo padronizados.
- ESLint, TypeScript, Vitest, Testing Library, Playwright e build foram aprovados no encerramento da Sprint 3.
- Dez famílias de template cobertas por teste.
- Dependências sem uso removidas; auditoria de produção sem vulnerabilidades conhecidas.
- Arquitetura local-first e persistência preservadas.

## Pendências conhecidas

- Encoding incorreto de “Comparação” em `src/templates.tsx`.
- Painéis não reabrem abaixo de 1050 px; ações secundárias somem abaixo de 720 px.
- O E2E espera `v1.2.0`, mas produto e `package.json` estão em `1.1.3`.
- Há 14 PNGs gerados e não referenciados em `tests/e2e`.
- Não há cobertura percentual nem regressão visual com baseline.

Não se deve afirmar que a suíte E2E atual está integralmente verde enquanto a asserção de versão estiver incompatível.

## Próximo marco

Patch V1.1.4, seguido do planejamento da V1.2 Product Experience. Consulte `ROADMAP.md`.
---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Regras](PRODUCT_RULES.md) · [Status](STATUS.md) · [Roadmap](ROADMAP.md) · [Decisões técnicas](TECHNICAL_DECISIONS.md)