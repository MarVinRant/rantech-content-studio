# RanTech Content Studio v1.1

Aplicação interna, local-first e orientada por templates para criar posts, carrosséis e stories consistentes com a RanTech. A versão técnica atual é `1.1.3`; V1.2 está reservada para Product Experience.

## Executar localmente

Requisitos: Node.js 20+ e pnpm 9+.

    pnpm install
    pnpm dev

## Qualidade e build

    pnpm lint
    pnpm test
    pnpm exec playwright install chromium
    pnpm test:e2e
    pnpm build

A saída de produção fica em `dist`.

## Funcionamento

1. Crie ou abra um projeto na biblioteca.
2. Escolha formato, objetivo visual e tema.
3. Edite o conteúdo estruturado e, quando aplicável, envie uma imagem.
4. Organize as telas e revise o preview.
5. Salve localmente ou use JSON como backup.
6. Exporte a tela ativa em PNG ou o projeto completo em ZIP.

O ZIP segue a estrutura `slug-do-projeto/slug-do-projeto_01-de-05.png` e é baixado como `slug-do-projeto.zip`.

## Arquitetura

- `src/App.tsx`: coordenação de projeto, persistência e exportação.
- `src/components`: biblioteca, diálogo, editor, canvas e feedback.
- `src/models.ts` e `src/types.ts`: contratos e schemas do domínio.
- `src/db.ts`: persistência IndexedDB.
- `src/templates.tsx`: registro de templates e `SocialCanvas`.
- `src/export.ts`: captura PNG, nomenclatura e geração ZIP sem dependência externa.
- `src/styles.css` e `src/studio.css`: canvas compartilhado e interface.
- `tests/e2e`: regressão dos fluxos reais no navegador.

Preview, PNG e ZIP usam a mesma árvore `SocialCanvas`. Não há backend, autenticação, IA externa ou publicação social.

## Templates

Capa editorial, educacional, checklist, processo/roadmap, oferta, comparação, case, mockup, diagrama simples e CTA/encerramento.

## Limitações

- Imagens são armazenadas como Data URLs e limitadas a 8 MB.
- ZIP usa armazenamento sem compressão interna; PNG já é um formato comprimido e isso evita dependência adicional.
- Crop usa ponto focal e `cover`.
- Segoe UI depende da instalação do sistema e fallbacks nativos.
- Evidências são avisos editoriais, não verificação automática.

## Evolução

As Sprints 1, 2 e 3 compõem V1.1. Consulte `TECHNICAL_DECISIONS.md` antes de iniciar V1.2 Product Experience.

## Documentação canônica

- `PRODUCT_RULES.md`: invariantes.
- `PRODUCT_SPECIFICATION.md`: escopo vigente.
- `STATUS.md`: estado e pendências.
- `ROADMAP.md`: direção futura não comprometida.
- `PROJECT_MEMORY.md`: decisões entre Sprints.
- `TECHNICAL_DECISIONS.md`: engenharia.
- `CHANGELOG.md` e `RELEASE_NOTES.md`: histórico e impacto.
- `AGENTS.md`: manutenção assistida.

Documentos V1.0 em `../docs` são fundacionais ou históricos.
---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Regras](PRODUCT_RULES.md) · [Status](STATUS.md) · [Roadmap](ROADMAP.md) · [Decisões técnicas](TECHNICAL_DECISIONS.md)