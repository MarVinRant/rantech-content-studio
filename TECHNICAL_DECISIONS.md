# Decisões Técnicas

## Estado da arquitetura

A Sprint 3 preservou `StudioProject`, `Slide`, schemas Zod, IndexedDB, registro de templates e `SocialCanvas`. Nenhuma migração foi introduzida.

## Exportação

`captureNode` é a fronteira de rasterização. PNG e ZIP reutilizam essa função e a árvore do preview. O fundo é `#071827` para Navy e `#f7f9fc` para Light.

`imageFilename` gera os nomes. O ZIP é local, com Store, CRC32 e nomes UTF-8. PNG já é comprimido; Deflate adicionaria custo sem ganho material relevante.

## Performance e bundle

- Antes da Sprint 3: 308,38 kB JavaScript bruto / 95,01 kB gzip.
- Depois: 311,07 kB bruto / 95,89 kB gzip no build medido.
- Custo aproximado do ZIP: +2,69 kB bruto / +0,88 kB gzip.
- Nenhuma dependência de runtime foi adicionada.
- `ProjectLibrary` usa filtragem e ordenação memoizadas.
- A exportação renderiza uma tela por frame. As capturas permanecem acumuladas até criar o ZIP; o pico de memória cresce com o número e tamanho das telas, hoje limitado a dez.
- Lazy loading não foi aplicado porque existe uma única rota e bundle principal pequeno.

## Dependências

`@hookform/resolvers` e `react-hook-form` foram removidos por não possuírem imports. A auditoria de produção da Sprint 3 não encontrou vulnerabilidades conhecidas.

## Tratamento de erros

Falhas de IndexedDB, JSON, PNG e ZIP geram mensagens recuperáveis. A tela ativa é restaurada em `finally` após ZIP. Não há logs de debug em produção.

## Acessibilidade

Há foco visível, labels, nomes acessíveis, Escape no fullscreen e movimento reduzido. Auditoria WCAG automatizada e foco gerenciado completo permanecem para V1.2.

## Pontos de extensão para V1.2

- Componentes visuais: `src/components`.
- Famílias: `TemplateFamily`, schema, defaults e `TEMPLATE_LABELS`.
- Exportadores: operar sobre `CapturedImage`, sem duplicar rasterização.
- Serviços remotos: camada separada de `db.ts`.
- Estado global: somente quando múltiplos consumidores justificarem.

## Riscos conhecidos

- Captura depende de canvas, downloads e fontes do navegador.
- Data URLs aumentam o IndexedDB.
- ZIP sem compressão não reduz PNGs e acumula capturas em memória.
- Registros do IndexedDB não são revalidados por Zod.
- O ZIP depende da troca do slide ativo e de `requestAnimationFrame`.
- A versão existe no `package.json`, no rodapé e em testes; deve permanecer sincronizada.
---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Regras](PRODUCT_RULES.md) · [Status](STATUS.md) · [Roadmap](ROADMAP.md) · [Decisões técnicas](TECHNICAL_DECISIONS.md)
## Patch V1.1.4 — captura e viewport

A transformação CSS de zoom pertence ao editor e não ao artefato final. `captureNode` neutraliza `transform` apenas no clone criado por `html-to-image`; `SocialCanvas` continua sendo a mesma árvore para preview, PNG e ZIP.

O palco do editor e o fullscreen usam centralização flexível, padding de 32 px e recentralização da área rolável quando a tela, o zoom ou o modo fullscreen mudam. O cálculo de “Ajustar à tela” reserva esse respiro vertical.