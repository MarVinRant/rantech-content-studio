# Release Notes — v1.1.3

A Sprint 3 encerrou a implementação da linha V1.1 com foco em estabilidade e preparação para V1.2 Product Experience.

## Destaques

- Preview e PNG Light usam a mesma superfície.
- Carrosséis e stories podem ser baixados em ZIP.
- Arquivos seguem nomenclatura previsível.
- Foram adicionados testes para as dez famílias e fluxos críticos.
- Lint e auditoria de dependências entraram no processo.

## Performance

O ZIP foi implementado sem dependência de runtime. O incremento medido foi inferior a 1 kB gzip. Não houve divisão de código porque o produto possui rota única e bundle principal pequeno.

## Limitações

- ZIP armazena PNGs sem recompressão e acumula capturas em memória.
- Imagens continuam como Data URLs no IndexedDB.
- A captura depende do navegador e das fontes do sistema.
- O domínio aceita 1–10 telas para qualquer tipo; limites específicos não são impostos.
- Não há cobertura percentual nem comparação visual por baseline.
- Não existem IA, backend, autenticação, analytics ou publicação social.

## Pendências pós-release

- Encoding incorreto no rótulo Comparação.
- Painéis não reabrem corretamente abaixo de 1050 px.
- Um E2E espera `v1.2.0`, em desacordo com `1.1.3`.

São candidatas a V1.1.4 e não representam novas funcionalidades.

## V1.2

Product Experience deve respeitar `PRODUCT_RULES.md`, `ROADMAP.md` e `TECHNICAL_DECISIONS.md`, preservando o núcleo local-first.
---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Regras](PRODUCT_RULES.md) · [Status](STATUS.md) · [Roadmap](ROADMAP.md) · [Decisões técnicas](TECHNICAL_DECISIONS.md)