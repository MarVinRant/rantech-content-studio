# Changelog

## 1.1.4 — 2026-08-02

### Corrigido

- Exportação PNG e ZIP não herdam mais a transformação de zoom do preview.
- Canvas centralizado na área de edição e fullscreen, com respiro de 32 px.
- “Ajustar à tela” reserva o espaço do canvas e o reposiciona ao trocar tela ou zoom.
- Teste E2E de versão alinhado à versão visível do produto.

### Validado

- Captura nativa em feed vertical, quadrado e story.
- Centralização do palco e padding de 32 px.

### Preservado

- Schemas, IndexedDB, JSON, templates, Brand Pack, nomes de arquivo e estrutura ZIP.

## Não lançado — documentação — 2026-07-30

- Criadas fontes canônicas de especificação, memória, regras, roadmap e manutenção.
- Registradas divergências entre código, testes e documentos.
- Nenhuma funcionalidade ou versão de código foi alterada.

## 1.1.3 — 2026-07-29

### Adicionado

- Exportação completa do projeto em ZIP.
- Testes de PNG, Light, ZIP, templates, exclusão e exportações por formato.
- Configuração ESLint compatível com ESLint 9.
- `TECHNICAL_DECISIONS.md` com bundle, performance e pontos de extensão.

### Corrigido

- Superfície de segurança da exportação Light agora corresponde ao preview.
- Nomenclatura PNG padronizada como `slug_01-de-05.png`.
- Restauração da tela ativa após exportação em lote.

### Removido

- `@hookform/resolvers` e `react-hook-form`, sem uso no código.
- Dependências e logs desnecessários: nenhum log de debug permanece.

### Preservado

- Project, Slide, Zod, IndexedDB, templates, SocialCanvas, upload, JSON e projetos legados.

## 1.1.2 — 2026-07-29

Sprint 2 Brand System Integration incorporada à linha V1.1.
---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Regras](PRODUCT_RULES.md) · [Status](STATUS.md) · [Roadmap](ROADMAP.md) · [Decisões técnicas](TECHNICAL_DECISIONS.md)