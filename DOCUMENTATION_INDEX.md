# Índice geral da documentação — RanTech Content Studio

> Fonte de entrada oficial do projeto. Última consolidação: 30/07/2026. Versão técnica documentada: `1.1.3`.

## Comece aqui

O RanTech Content Studio é uma ferramenta interna, local-first, para criar posts, carrosséis e stories por meio de templates governados pela identidade RanTech. A aplicação usa React, TypeScript e Vite, persiste projetos em IndexedDB e exporta PNG, ZIP e JSON sem backend.

Para entender o projeto por completo, leia nesta ordem:

1. [README](README.md) — execução, funcionamento e mapa técnico.
2. [Product Rules](PRODUCT_RULES.md) — regras que nenhuma implementação pode violar.
3. [Product Specification](PRODUCT_SPECIFICATION.md) — escopo e comportamento real da V1.1.3.
4. [Project Memory](PROJECT_MEMORY.md) — evolução e decisões preservadas.
5. [Status](STATUS.md) — estado entregue e pendências conhecidas.
6. [Technical Decisions](TECHNICAL_DECISIONS.md) — arquitetura, exportação, performance e riscos.
7. [Roadmap](ROADMAP.md) — V1.1.4, V1.2 e V2.
8. [AGENTS](AGENTS.md) — protocolo para desenvolvedores e IAs.

Tempo estimado da trilha principal: 20–30 minutos.

## Verdade atual em um minuto

- Release: V1.1, formada pelas Sprints 1, 2 e 3.
- Versão técnica: `1.1.3`; V1.2 está reservada para Product Experience.
- Produto: interno, de rota única, local-first e sem serviços remotos.
- Domínio: Post, Carrossel e Story; três formatos; dez templates; 1–10 telas.
- Persistência: IndexedDB, schema de projeto `1`; JSON para portabilidade.
- Exportação: PNG da tela ativa e ZIP do projeto, ambos derivados de `SocialCanvas`.
- Marca: ativos oficiais em `public/brand`; logos antigos são proibidos.
- Qualidade: TypeScript estrito, ESLint, Vitest, Testing Library e Playwright.
- Pendências: encoding de Comparação, painéis responsivos, E2E com versão obsoleta, cobertura e screenshots residuais.
- Próximo passo: patch corretivo V1.1.4; depois V1.2 Product Experience.

## Hierarquia de autoridade

Quando dois documentos parecerem divergir, use esta ordem:

1. [Product Rules](PRODUCT_RULES.md) — invariantes e restrições permanentes.
2. [Product Specification](PRODUCT_SPECIFICATION.md) — comportamento vigente aprovado.
3. [Status](STATUS.md) — situação operacional mais recente.
4. [Technical Decisions](TECHNICAL_DECISIONS.md) — implementação e riscos.
5. [Roadmap](ROADMAP.md) — intenção futura; não autoriza desenvolvimento.
6. [Project Memory](PROJECT_MEMORY.md) — contexto histórico consolidado.
7. [Changelog](CHANGELOG.md) e [Release Notes](RELEASE_NOTES.md) — fatos de releases anteriores.
8. Documentos V1.0 e de Sprint — registros históricos ou fundacionais.

O código confirma o comportamento existente, mas não altera regras de produto por si só. Qualquer divergência nova deve ser registrada no [Status](STATUS.md) antes de ser resolvida.

## Catálogo completo

### Documentos canônicos e operacionais

| Documento | Papel | Quando atualizar |
| --- | --- | --- |
| [README](README.md) | Onboarding e operação local | Mudança de execução, estrutura ou fluxo principal |
| [Product Rules](PRODUCT_RULES.md) | Invariantes do produto e da marca | Apenas com decisão explícita de produto |
| [Product Specification](PRODUCT_SPECIFICATION.md) | Escopo e comportamento vigente | Funcionalidade aprovada ou comportamento alterado |
| [Project Memory](PROJECT_MEMORY.md) | Contexto e decisões duráveis | Encerramento de Sprint ou decisão irreversível |
| [Status](STATUS.md) | Release atual, saúde e pendências | Toda auditoria, correção ou mudança operacional |
| [Technical Decisions](TECHNICAL_DECISIONS.md) | Arquitetura, trade-offs e riscos | Decisão técnica com efeito futuro |
| [Roadmap](ROADMAP.md) | Sequência de evolução | Priorização aprovada; nunca como prova de entrega |
| [Backlog](BACKLOG.md) | Prioridades P0–P3 e discovery | Priorização, mudança de estado ou entrada em Sprint |
| [Changelog](CHANGELOG.md) | Histórico técnico por versão | Toda release ou patch implementado |
| [Release Notes](RELEASE_NOTES.md) | Impacto da release ao usuário | Encerramento de release |
| [AGENTS](AGENTS.md) | Protocolo de manutenção | Mudança de governança ou qualidade |

### História da implementação

| Documento | Status | Conteúdo |
| --- | --- | --- |
| [Sprint 1 — Content Studio V1.1](docs/CONTENT_STUDIO_V1_1_SPRINT_1.md) | Histórico | Reorganização da UX e consolidação de `App.tsx`, componentes e estilos |
| [Implementação V1.0](../docs/CONTENT_STUDIO_IMPLEMENTATION.md) | Histórico | Primeiro estado funcional, métricas e pendências daquele momento |
| [MVP Scope V1.0](../docs/MVP_SCOPE.md) | Fundação histórica | Objetivos e critérios que originaram o MVP |
| [Arquitetura recomendada V1.0](../docs/PROJECT_ARCHITECTURE.md) | Proposta histórica | Arquitetura originalmente recomendada; não representa literalmente a árvore atual |

### Marca, conteúdo e referências

| Documento | Status | Conteúdo |
| --- | --- | --- |
| [RanTech Brand DNA](../docs/RANTECH_BRAND_DNA.md) | Fundação de marca | Missão, público, tom, atributos e regras editoriais; detalhes antigos de ativo/tipografia não superam o Brand Pack vigente |
| [Social Design System V1.0](../docs/SOCIAL_DESIGN_SYSTEM.md) | Fundação visual | Grid, composição, conteúdo, templates e critérios visuais; tokens atuais devem ser confirmados no código/Brand Pack |
| [Reference Analysis](../docs/REFERENCE_ANALYSIS.md) | Referencial | Inventário e princípios extraídos das referências, sem autorização para cópia |
| [Reference Index](../foundation/reference-index.json) | Catálogo técnico | Metadados de cada referência analisada |
| [Screenshots da Sprint 2](docs/screenshots/) | Evidência visual | Comparativos antes/depois; não constituem teste visual automatizado |

## Trilhas por papel

### Product Manager

[Product Rules](PRODUCT_RULES.md) → [Product Specification](PRODUCT_SPECIFICATION.md) → [Status](STATUS.md) → [Roadmap](ROADMAP.md) → [Backlog](BACKLOG.md) → [Release Notes](RELEASE_NOTES.md).

### Desenvolvedor

[README](README.md) → [AGENTS](AGENTS.md) → [Product Rules](PRODUCT_RULES.md) → [Product Specification](PRODUCT_SPECIFICATION.md) → [Technical Decisions](TECHNICAL_DECISIONS.md) → [Status](STATUS.md).

### Designer ou responsável por conteúdo

[Product Rules](PRODUCT_RULES.md) → [Brand DNA](../docs/RANTECH_BRAND_DNA.md) → [Social Design System](../docs/SOCIAL_DESIGN_SYSTEM.md) → [Reference Analysis](../docs/REFERENCE_ANALYSIS.md) → [Product Specification](PRODUCT_SPECIFICATION.md).

### IA ou agente automatizado

[AGENTS](AGENTS.md) → [Product Rules](PRODUCT_RULES.md) → [Product Specification](PRODUCT_SPECIFICATION.md) → [Status](STATUS.md) → [Technical Decisions](TECHNICAL_DECISIONS.md) → somente então o código relevante.

## Mapa técnico rápido

```text
src/App.tsx                 coordenação do editor e projetos
src/components/             biblioteca, criação, editor e feedback
src/types.ts                tipos do domínio e dimensões
src/models.ts               schemas Zod e defaults
src/db.ts                   IndexedDB
src/templates.tsx           templates e SocialCanvas
src/export.ts               PNG, nomes e ZIP
src/styles.css              tokens, base e canvas
src/studio.css              shell da aplicação
public/brand/               Brand Pack oficial
tests/e2e/                  fluxos reais no navegador
```

## Política de manutenção documental

- Mudança de escopo exige Product Specification e Status.
- Mudança de regra exige Product Rules e decisão explícita.
- Mudança técnica durável exige Technical Decisions.
- Entrega exige Changelog, Release Notes e sincronização da versão.
- Planejamento pertence ao Roadmap; prioridades e discovery pertencem ao Backlog. Nenhum dos dois deve ser descrito como entregue.
- Documento histórico nunca deve ser apagado para esconder uma decisão; deve ser rotulado e ligado ao sucessor.
- Todo Markdown deve permanecer em UTF-8 e conter link para este índice.
