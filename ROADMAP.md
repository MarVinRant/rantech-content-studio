# Roadmap — RanTech Content Studio

Orientativo, auditado em 30/07/2026. Itens futuros dependem de aprovação de Sprint.

## V1.1 — Foundation

Concluída pelas Sprints 1, 2 e 3: biblioteca, editor, Brand Pack, temas, templates, IndexedDB, JSON, PNG, ZIP, fullscreen, zoom e testes.

### Patch V1.1.5 — concluído em 02/08/2026

- Concluídos: captura nativa PNG/ZIP, centralização do canvas, margem de 32 px e expectativa E2E de versão.
- Permanecem para manutenção futura: encoding de Comparação, painéis responsivos, screenshots residuais em `tests/e2e` e bloqueio de interações durante ZIP.

Não deve adicionar funcionalidades.

## V1.2 — Product Experience

- Autosave e proteção contra saída.
- Drawers responsivos e menu mobile.
- Thumbnails reais na biblioteca.
- Progresso e cancelamento de exportações.
- Acessibilidade automatizada e foco gerenciado.
- Regressão visual com baseline.
- Validação do IndexedDB e preparação de migrations.
- Separação da orquestração do editor e exportação.
- Fonte única de versão e E2E contra produção.

## V2 — Plataforma

- Backend, cloud sync, autenticação, equipes e permissões.
- Colaboração, histórico remoto, filas e exportação no servidor.
- IA, analytics, agendamento e publicação social mediante especificação.
- Múltiplas marcas, se houver decisão estratégica.

## Backlog priorizado

As prioridades P0–P3, dependências e gates de entrada em Sprint estão em [BACKLOG.md](BACKLOG.md). Prioridade não altera automaticamente a alocação por release.

## Não planejado

Editor livre irrestrito tipo Canva e mudanças que enfraqueçam a governança da marca.
---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Regras](PRODUCT_RULES.md) · [Status](STATUS.md) · [Roadmap](ROADMAP.md) · [Decisões técnicas](TECHNICAL_DECISIONS.md)