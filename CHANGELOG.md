# Changelog

## 1.1.5 — 2026-08-02

### Corrigido

- O contêiner de escala do preview agora recebe dimensões CSS válidas (px), portanto reserva a área física correspondente ao canvas escalado.
- Preview normal, “Ajustar à tela” e fullscreen centralizam o canvas pelo seu centro geométrico, sem ancoragem no canto inferior direito.
- Adicionada cobertura E2E que verifica a centralização horizontal e vertical do canvas.

### Preservado

- Exportação PNG e ZIP, `SocialCanvas`, templates, schemas, IndexedDB, JSON e Brand Pack não foram alterados.

## 1.1.4 — 2026-08-02

### Corrigido

- Exportação PNG e ZIP não herdam mais a transformação de zoom do preview.
- Canvas centralizado na área de edição e fullscreen, com respiro de 32 px.

### Validado

- Captura nativa em feed vertical, quadrado e story.

## Não lançado — documentação — 2026-07-30

- Criadas fontes canônicas de especificação, memória, regras, roadmap e manutenção.

## 1.1.3 — 2026-07-29

- Exportação completa do projeto em ZIP e testes de estabilidade.