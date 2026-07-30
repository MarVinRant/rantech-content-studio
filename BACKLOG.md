# Backlog — RanTech Content Studio

> Backlog oficial de produto. Prioridade indica ordem relativa de descoberta e decisão; não representa release, Sprint, prazo ou autorização automática para implementação.

## Convenções

- `P0`: necessário para a próxima evolução segura do produto.
- `P1`: elevação de qualidade e diferenciação da experiência.
- `P2`: iniciativas avançadas que exigem especificação, validação de valor e revisão de arquitetura.
- `P3`: evolução de plataforma, dados e operação multiusuário.
- `[ ]`: não iniciado.
- Um item somente muda de estado com evidência registrada em `STATUS.md` e `CHANGELOG.md`.

## P0 — Qualidade e Product Experience

- [ ] WCAG
- [ ] Testes visuais
- [ ] Product Experience

### Gate de definição

- WCAG: definir nível-alvo, critérios automatizados e auditoria manual.
- Testes visuais: definir baselines, navegadores, viewports e tolerância de diferenças.
- Product Experience: converter o escopo V1.2 do `ROADMAP.md` em especificação e critérios de aceite antes da implementação.

## P1 — Premium Design System

- [ ] Biblioteca Premium
- [ ] Componentes Premium
- [ ] Motion
- [ ] Tokens

### Dependências

Tokens devem preceder ou acompanhar Componentes Premium e Biblioteca Premium. Motion deve respeitar `prefers-reduced-motion`, acessibilidade e performance.

## P2 — Inteligência assistida

- [ ] IA
- [ ] Prompt Engine
- [ ] Brand Analyzer
- [ ] Claudete

### Restrições

Esses itens não pertencem ao escopo atual. Exigem especificação própria, política de dados, critérios de qualidade, custo, segurança e revisão das regras que hoje proíbem integração de IA não aprovada.

“Claudete” permanece registrado como codinome sem definição funcional. Não inferir persona, arquitetura ou capacidade até existir Product Specification aprovada.

## P3 — Plataforma e dados

- [ ] Cloud
- [ ] Multiusuário
- [ ] Supabase
- [ ] Analytics

### Dependências

Cloud, Multiusuário, Supabase e Analytics exigem decisão de plataforma, autenticação, modelo de autorização, privacidade, observabilidade, migração do local-first e estratégia de compatibilidade com projetos existentes.

## Relação com releases

- V1.1.4: patch corretivo; não absorve este backlog como nova funcionalidade.
- V1.2 Product Experience: candidata natural para os itens P0 e para itens P1 explicitamente aprovados.
- V2: candidata para P2 e P3 após discovery e decisão arquitetural.

## Regras de entrada em Sprint

Um item só pode entrar em Sprint quando possuir:

1. problema e usuário afetado;
2. resultado esperado;
3. escopo e fora de escopo;
4. critérios de aceite;
5. dependências e riscos;
6. impacto em dados, acessibilidade, performance e marca;
7. plano de testes;
8. decisão de versão.

---

[Índice geral](DOCUMENTATION_INDEX.md) · [Especificação](PRODUCT_SPECIFICATION.md) · [Regras](PRODUCT_RULES.md) · [Status](STATUS.md) · [Roadmap](ROADMAP.md)
