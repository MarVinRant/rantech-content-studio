# RanTech Content Studio

> Uma ferramenta criada para transformar a estratégia de conteúdo da RanTech em uma operação visual consistente, rápida e reutilizável.

[Acessar a aplicação](https://rantech-content-studio.vercel.app) · [Documentação do produto](DOCUMENTATION_INDEX.md) · [Roadmap](ROADMAP.md)

![Biblioteca do RanTech Content Studio](docs/screenshots/sprint2-after-library.png)

## Por que este projeto existe

O RanTech Content Studio nasceu em um momento muito específico da minha jornada: depois de estruturar a marca, os processos e os produtos da RanTech, chegou a hora de colocar a empresa no mercado, produzir conteúdo e conversar com clientes reais.

Eu precisava criar posts, carrosséis e stories com consistência, mas não queria depender de um processo manual diferente a cada publicação. Em vez de adaptar a identidade da marca a uma ferramenta genérica, decidi construir uma ferramenta própria, guiada pelos templates e pelas regras visuais da RanTech.

Este projeto representa essa transição: sair apenas do planejamento e transformar uma necessidade real do negócio em um produto funcional.

## O que é o Content Studio

O Content Studio é uma aplicação web local-first para criar peças sociais estruturadas. O usuário escolhe o formato, o objetivo visual e o tema; a ferramenta cuida da composição e mantém o resultado alinhado à marca.

Atualmente, ele permite:

- criar posts, carrosséis e stories;
- trabalhar com formatos para feed vertical, feed quadrado e story;
- utilizar dez famílias de templates;
- alternar entre os temas Navy e Light;
- editar conteúdo estruturado e utilizar imagens próprias;
- organizar projetos em uma biblioteca local;
- salvar os dados no navegador por meio de IndexedDB;
- importar e exportar projetos em JSON;
- exportar uma tela em PNG ou um carrossel completo em ZIP.

## Uma ferramenta que também é um case

O Content Studio não foi desenvolvido apenas como exercício técnico. Ele já está sendo usado para criar os conteúdos da própria RanTech.

Isso permite validar o produto em uma situação real: cada publicação revela o que funciona, o que pode ser simplificado e quais melhorias realmente merecem entrar no roadmap. Em vez de evoluir somente com hipóteses, a próxima versão será orientada pelo uso.

![Editor do RanTech Content Studio](docs/screenshots/sprint2-after-editor.png)

## Decisões de produto

Algumas escolhas definem a identidade do projeto:

- **Local-first:** os projetos permanecem no navegador, sem exigir conta ou backend.
- **Estrutura antes de liberdade total:** os templates ajudam a preservar clareza e consistência.
- **Uma única fonte visual:** preview, PNG e ZIP usam o mesmo `SocialCanvas`.
- **Marca como sistema:** cores, componentes, logos e regras editoriais fazem parte do produto.
- **Evolução incremental:** novas funcionalidades só avançam quando possuem escopo, critérios e validação.

## Tecnologias

- React 19
- TypeScript
- Vite
- Zod
- IndexedDB
- html-to-image
- Vitest e Testing Library
- Playwright
- ESLint
- Vercel

## Qualidade e arquitetura

A versão atual possui TypeScript em modo estrito, lint, testes de unidade, testes de componentes, fluxos E2E e build de produção validado.

A arquitetura preserva contratos importantes:

- `SocialCanvas` é compartilhado pelo preview e pelas exportações;
- entradas JSON são validadas com Zod;
- projetos existentes mantêm compatibilidade com o schema atual;
- persistência, templates e exportação permanecem separados;
- não existe dependência de backend, autenticação ou IA na versão atual.

## Estado atual

O produto está na versão técnica `1.1.4` e já se encontra publicado para uso e validação.

Esta versão é funcional, mas ainda possui pendências conhecidas documentadas em [STATUS.md](STATUS.md), incluindo correções de encoding e responsividade previstas para o patch `1.1.4`. A intenção é mostrar o projeto como ele realmente é: um produto utilizável, com engenharia organizada e evolução transparente.

## Próximos passos

O foco imediato é usar a ferramenta na rotina de conteúdo da RanTech e concluir o patch corretivo `1.1.4`.

Depois disso, a V1.2 será dedicada à experiência do produto, com itens em avaliação como:

- autosave e indicação de alterações;
- experiência responsiva com drawers e menu mobile;
- thumbnails reais na biblioteca;
- progresso e cancelamento de exportações;
- melhorias de acessibilidade;
- testes de regressão visual;
- organização interna para facilitar novas evoluções.

Backend, colaboração, sincronização em nuvem e inteligência artificial pertencem a uma etapa futura e ainda não fazem parte do produto entregue.

## Executar localmente

Requisitos: Node.js 20+ e pnpm 9+.

```bash
pnpm install
pnpm dev
```

### Verificações de qualidade

```bash
pnpm lint
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
```

A saída de produção é gerada em `dist/`.

## Documentação

O projeto possui uma documentação própria para preservar decisões e permitir que desenvolvedores ou agentes de IA retomem o contexto sem depender do histórico de conversas.

- [Índice geral](DOCUMENTATION_INDEX.md)
- [Especificação do produto](PRODUCT_SPECIFICATION.md)
- [Regras do produto](PRODUCT_RULES.md)
- [Memória do projeto](PROJECT_MEMORY.md)
- [Status atual](STATUS.md)
- [Decisões técnicas](TECHNICAL_DECISIONS.md)
- [Roadmap](ROADMAP.md)
- [Backlog](BACKLOG.md)

## Sobre a RanTech

A RanTech desenvolve soluções digitais para ajudar empresas a conquistar mais clientes e recuperar tempo para focar no que realmente importa.

O Content Studio é um dos primeiros produtos desse ecossistema — e também uma demonstração prática de como uma necessidade interna pode se transformar em software.

---

Desenvolvido por Marcos Rantigueri como parte da construção da RanTech.
