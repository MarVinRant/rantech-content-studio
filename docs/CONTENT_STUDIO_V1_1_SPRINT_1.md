# RanTech Content Studio v1.1 — Sprint 1

## Objetivo

Reorganizar a experiência do Content Studio sem alterar o núcleo de geração, persistência e exportação. O foco foi tornar criação, localização e edição de projetos mais claras, reduzir a densidade do editor e preparar a interface para a evolução da marca.

## Entregas

- Biblioteca com busca, filtros por tipo, ordenação e cartões informativos.
- Ações de abrir, duplicar, renomear e excluir projetos.
- Criação guiada com nome obrigatório, tipo, formato, objetivo/template e tema.
- Editor com preview central e painéis laterais recolhíveis.
- Controles de zoom, ajuste à tela, 100% e tela cheia com saída por `Escape`.
- Campos condicionais ao template, textos de ajuda, contadores e validação.
- Indicadores de estado salvo/alterado e notificações de ações.
- Gestão de slides com adição, duplicação, reordenação e exclusão protegida.
- Recolhimento automático dos painéis em telas menores.

## Compatibilidade preservada

- Modelos `Project` e `Slide` e validação Zod.
- IndexedDB e leitura de projetos legados.
- Registro atual de templates e árvore React do preview.
- Upload de imagem e ponto focal.
- Exportações JSON, PNG, carrossel e story.

## Brand Pack recebido

O guia V2 e suas onze pranchas foram avaliados apenas como referência para a próxima etapa. A Sprint 1 não troca logos, tipografia ou tokens visuais. A integração futura deverá respeitar as assinaturas oficiais, a área de proteção, os tamanhos mínimos e a proibição de distorção, gradiente, sombra e recoloração do símbolo.

## Fora desta sprint

Brand Pack V2 em produção, IA externa, backend, autenticação, publicação social, ZIP e correção específica de exportação no tema claro.

## Validação

- TypeScript e build de produção: aprovados.
- Vitest e Testing Library: 2 arquivos, 4 testes aprovados.
- Playwright: 3 cenários aprovados, cobrindo fluxo de criação, painéis, zoom, tela cheia, campos condicionais, persistência, busca, filtro, duplicação e projeto legado.
- O comando de lint permanece bloqueado pela ausência de `eslint.config.*` compatível com ESLint 9, condição preexistente e sem impacto no build.

## Próxima etapa recomendada

Na Sprint 2, inventariar e integrar os vetores oficiais do Brand Pack, criar tokens, definir a política tipográfica e selecionar automaticamente a assinatura correta por fundo. A validação deve incluir testes visuais das exportações sem redesenhar ou manipular o símbolo.
## Consolidação pós-Sprint

A implementação temporária foi promovida à estrutura oficial antes da Sprint 2.

### Arquivos renomeados e removidos

- `src/AppV11.tsx` foi consolidado em `src/App.tsx` e removido.
- `src/AppV11.test.tsx` foi substituído por `src/App.test.tsx`.
- `src/sprint1.css` foi consolidado em `src/studio.css` e removido.
- O conteúdo antigo e sem uso de `src/App.tsx` foi substituído pela implementação validada.

### Componentes extraídos

- `components/library/ProjectLibrary.tsx`: busca, filtros, ordenação, cartões e ações da biblioteca.
- `components/project/NewProjectDialog.tsx`: fluxo guiado de criação.
- `components/editor/ContentPanel.tsx`: campos editoriais e upload.
- `components/editor/CanvasWorkspace.tsx`: preview, zoom e tela cheia.
- `components/editor/SlidesPanel.tsx`: navegação, ações e revisão das telas.
- `components/editor/CanvasToolbar.tsx`: controles do canvas.
- `components/feedback/Toasts.tsx`: feedback não bloqueante.
- `studioConfig.ts`: rótulos estáveis compartilhados, sem duplicar schemas ou serviços.

### Estilos

`styles.css` passou a conter somente tokens, reset, regras globais e o canvas compartilhado. `studio.css` contém a interface da aplicação. Regras antigas do shell anterior foram removidas. A ocorrência de `.canvas-scaler.manual` é um modificador explícito do `.canvas-scaler` compartilhado, não uma sobreposição acidental.

### Decisões e compatibilidade

`main.tsx` agora importa `App` de `App.tsx`. Modelos `Project` e `Slide`, schemas Zod, IndexedDB, templates, `SocialCanvas`, exportação, upload e contratos públicos permaneceram inalterados. Não houve mudança de schema nem migração do banco.

Foram executados TypeScript/build, Vitest, Testing Library e Playwright. Os testes confirmaram criação, projeto legado, persistência após recarregar, gestão de slides, zoom, tela cheia, JSON, PNG, story, upload, ponto focal, pesquisa, filtros e ordenação.
---

[Índice geral](../DOCUMENTATION_INDEX.md) · [Memória do projeto](../PROJECT_MEMORY.md) · [Changelog](../CHANGELOG.md) · [Status atual](../STATUS.md)