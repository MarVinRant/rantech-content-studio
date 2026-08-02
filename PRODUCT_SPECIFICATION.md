# Product Specification — RanTech Content Studio

## Estado

Fonte vigente do produto em `v1.1.5`, atualizada em 02/08/2026. O comportamento confirmado no código prevalece até uma mudança aprovada.

## Visão

Ferramenta interna, local-first e orientada por templates para a equipe RanTech criar peças sociais consistentes, sem editor livre, backend ou IA externa.

## Capacidades atuais

- Biblioteca com busca, filtro, ordenação, abertura, duplicação, renomeação e exclusão.
- Post, Carrossel e Story em 1080 × 1350, 1080 × 1080 e 1080 × 1920.
- Dez famílias: capa, educacional, checklist, processo/roadmap, oferta, comparação, case, mockup, diagrama e CTA.
- Tema Navy ou Light por tela, conteúdo estruturado e upload quando aplicável.
- Entre 1 e 10 telas por projeto; não há mínimos diferentes por tipo.
- Zoom, ajuste à tela e fullscreen com canvas centralizado e respiro mínimo de 32 px.
- IndexedDB, JSON, PNG e ZIP.
- PNG e ZIP exportam nas dimensões nativas do formato, sem herdar a escala visual do editor.

## Contratos

- Preview, PNG e ZIP usam a mesma árvore `SocialCanvas`.
- Importações JSON passam pelo schema Zod.
- Projetos de schema `1` permanecem legíveis.
- Não inventar números, resultados, depoimentos ou cases.
- Não distorcer ou substituir ativos oficiais.
- O produto permanece local-first até decisão formal de plataforma.

## Fora da V1.1

IA, backend, login, cloud sync, colaboração, analytics, agendamento, publicação social, vídeo, editor tipo Canva e múltiplas marcas.

## Limitações confirmadas

- A regra editorial de carrossel com 5–10 telas e story com 1–4 não é aplicada; todos aceitam 1–10.
- Registros do IndexedDB não são revalidados por Zod.
- Imagens são Data URLs e o ZIP acumula capturas em memória.
- Segoe UI depende do sistema e de fallbacks.
- Não há cobertura percentual; o teste visual não compara baselines.
- Painéis não reabrem corretamente abaixo de 1050 px.
- Ações secundárias ficam indisponíveis abaixo de 720 px.
- O rótulo Comparação contém encoding incorreto em `src/templates.tsx`.

## Encerramento da V1.1

A V1.1.4 corrigiu a captura nativa; a V1.1.5 corrigiu o posicionamento real do canvas. Permanecem como manutenção futura encoding e responsividade dos painéis.

---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Regras](PRODUCT_RULES.md) · [Status](STATUS.md) · [Roadmap](ROADMAP.md) · [Decisões técnicas](TECHNICAL_DECISIONS.md)
